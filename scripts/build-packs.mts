/** Cherche chaque ligne de people.mts et music.mts sur Wikipédia ou Deezer, et écrit backend/data/packs.json. */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";

import { THEMES } from "../backend/src/contract.ts";
import type { PackedQuestion } from "../backend/src/questions/question.ts";
import { music } from "./music.mts";
import { people } from "./people.mts";

type Page = { title: string; thumbnail?: { source: string } };
type Hop = { from: string; to: string };
type WikiAnswer = {
  query: { pages: Page[]; normalized?: Hop[]; redirects?: Hop[] };
};
type Track = {
  id: number;
  title: string;
  title_short: string;
  preview: string;
  artist: { name: string };
  album: { title: string };
};

const HEADERS = { "User-Agent": "CekicaPartyGame/1.0" };
const COVERS =
  /karaok|tribute|made famous|8.?bit|lullab|remix|instrumental version/i;
const questions: PackedQuestion[] = [];

const plain = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const letters = (text: string): string => plain(text).replace(/[^a-z0-9]/g, "");
const rows = (text: string): string[][] =>
  text
    .split("\n")
    .filter(Boolean)
    .map((line) => line.split("|").map((part) => part.trim()));
const list = (text = ""): string[] =>
  text
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

/** Les réponses déjà reçues, pour ne pas tout redemander après une correction. */
const CACHE = new URL("../node_modules/.cache/cekica.json", import.meta.url);
const cache = new Map<string, unknown>(
  await readFile(CACHE, "utf8").then(
    (text) => JSON.parse(text) as [string, unknown][],
    () => [],
  ),
);

async function get(url: string, pause: number): Promise<unknown> {
  if (cache.has(url)) return cache.get(url);
  for (let attempt = 1; attempt <= 5; attempt++) {
    await wait(pause);
    const answer = await fetch(url, { headers: HEADERS });
    if (answer.ok) {
      const body = (await answer.json()) as { error?: { code: number } };
      // Deezer répond 200 même quand il refuse : 4, c'est trop de requêtes.
      if (body.error?.code !== 4) {
        cache.set(url, body);
        return body;
      }
    } else if (answer.status !== 429) {
      throw new Error(`${String(answer.status)} pour ${url}`);
    }
    const seconds = Number(answer.headers.get("retry-after")) || 10 * attempt;
    console.warn(`Trop de requêtes, pause de ${String(seconds)} s`);
    await wait(seconds * 1000);
  }
  throw new Error(`Toujours refusé : ${url}`);
}

async function saveCache(): Promise<void> {
  await mkdir(new URL(".", CACHE), { recursive: true });
  await writeFile(CACHE, JSON.stringify([...cache]));
}

for (const { theme, origin, list: text } of music) {
  await saveCache();
  const { pack } = THEMES[theme];
  for (const [answer = "", others, search = "", check = ""] of rows(text)) {
    const aliases = list(others);
    const track = await (pack === "tube"
      ? findTrack(
          search.startsWith("#") ? search : `${answer} ${search}`,
          ({ title, artist }) =>
            [answer, ...aliases].some((name) =>
              letters(artist.name).includes(letters(name)),
            ) && letters(title).includes(letters(search).slice(0, 8)),
        )
      : findTrack(search, ({ title, album, artist }) =>
          plain(`${title} ${album.title} ${artist.name}`).includes(
            plain(check),
          ),
        ));
    if (track) {
      questions.push({
        pack,
        theme,
        origin,
        answer,
        aliases,
        group: theme,
        source: {
          kind: "audio",
          track: track.id,
          title: track.title_short,
          artist: track.artist.name,
        },
      });
      // À relire : un bon titre peut cacher une mauvaise reprise.
      console.log(
        [theme, answer, track.title, track.artist.name, track.album.title].join(
          " | ",
        ),
      );
    } else console.warn("SANS EXTRAIT :", theme, answer);
  }
}

await saveCache();

const everyone = people.flatMap(({ list: text, ...kind }) =>
  rows(text).map(([answer = "", aliases, page]) => ({
    answer,
    aliases: list(aliases),
    ...kind,
    page: page ?? answer,
  })),
);
for (let start = 0; start < everyone.length; start += 40) {
  const part = everyone.slice(start, start + 40);
  const search = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    redirects: "1",
    prop: "pageimages",
    piprop: "thumbnail",
    pithumbsize: "600",
    pilimit: "50",
    titles: part.map(({ page }) => page).join("|"),
  });
  const { query } = (await get(
    `https://fr.wikipedia.org/w/api.php?${search.toString()}`,
    2000,
  )) as WikiAnswer;
  const hops = [...(query.normalized ?? []), ...(query.redirects ?? [])];
  for (const { page, ...rest } of part) {
    const title = hops.reduce(
      (now, { from, to }) => (from === now ? to : now),
      page,
    );
    const url = query.pages
      .find((found) => found.title === title)
      ?.thumbnail?.source.split("?")[0];
    if (url) {
      questions.push({
        pack: "stars",
        ...rest,
        source: { kind: "image", url },
      });
    } else console.warn("SANS IMAGE :", page);
  }
}

async function findTrack(
  search: string,
  isRight: (track: Track) => boolean,
): Promise<Track | undefined> {
  if (search.startsWith("#")) {
    const track = (await get(
      `https://api.deezer.com/track/${search.slice(1)}`,
      150,
    )) as Track;
    return track.preview ? track : undefined;
  }
  const { data = [] } = (await get(
    `https://api.deezer.com/search?limit=15&q=${encodeURIComponent(search)}`,
    150,
  )) as { data?: Track[] };
  const found = data.filter((track) => track.preview && isRight(track));
  return (
    found.find(
      ({ title, album, artist }) =>
        !COVERS.test(`${title} ${album.title} ${artist.name}`),
    ) ?? found[0]
  );
}

await saveCache();
await writeFile(
  new URL("../backend/data/packs.json", import.meta.url),
  `${JSON.stringify(questions, null, 1)}\n`,
);
console.log(`${String(questions.length)} questions`);
