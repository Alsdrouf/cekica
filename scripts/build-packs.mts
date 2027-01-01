/**
 * Écrit backend/data/packs.json. Les lignes de people.mts et music*.mts sont cherchées sur
 * Wikipédia et Deezer ; les autres listes portent déjà leurs images.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";

import {
  MAP_IDS,
  MAP_LABELS,
  THEMES,
  type MapId,
  type Origin,
  type ThemeId,
} from "../backend/src/contract.ts";
import type { PackedQuestion } from "../backend/src/questions/question.ts";
import { games } from "./games.mts";
import { moreGames } from "./games-more.mts";
import { items } from "./items.mts";
import { music } from "./music.mts";
import { moreMusic } from "./music-more.mts";
import { periodMusic } from "./music-periods.mts";
import { screenMusic } from "./music-screen.mts";
import { people } from "./people.mts";
import { places } from "./places.mts";
import { worlds } from "./worlds.mts";
import { COMMONS, logos, shots } from "./real.mts";
import { characters, shows } from "./shows.mts";
import { VIDEOS, videos } from "./videos.mts";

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
/** La même chanson peut servir deux fois, mais pas dans le même pack. */
const tracks = new Set<string>();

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
/** Sans année, la question passe dans toutes les périodes. */
const dated = (year = ""): { year?: number } =>
  year ? { year: Number(year) } : {};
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

for (const { theme, origin, list: text } of [
  ...music,
  ...moreMusic,
  ...screenMusic,
  ...periodMusic,
]) {
  await saveCache();
  const { pack } = THEMES[theme];
  for (const [year, answer = "", others, search = "", check = ""] of rows(
    text,
  )) {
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
    if (track && tracks.has(`${pack} ${String(track.id)}`)) {
      console.warn("DÉJÀ LÀ :", theme, answer, track.title);
    } else if (track) {
      tracks.add(`${pack} ${String(track.id)}`);
      questions.push({
        pack,
        theme,
        origin,
        answer,
        aliases,
        group: theme,
        ...dated(year),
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

const STEAM =
  "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/";
/** Hauteur sur largeur, pour les cartes qui ne sont pas carrées. */
const RATIOS: Partial<Record<MapId, number>> = {
  elden: 9119 / 9645,
  kingscanyon: 2008 / 2048,
  botw: 2500 / 3000,
  losantos: 8075 / 5944,
  libertycity: 3038 / 4659,
  seaofthieves: 4200 / 5181,
};
const MAP_THEMES: Readonly<Record<MapId, { theme: ThemeId; origin: Origin }>> =
  {
    elden: { theme: "eldenring", origin: "jp" },
    olympus: { theme: "apex", origin: "us" },
    stormpoint: { theme: "apex", origin: "us" },
    worldsedge: { theme: "apex", origin: "us" },
    kingscanyon: { theme: "apex", origin: "us" },
    brokenmoon: { theme: "apex", origin: "us" },
    edistrict: { theme: "apex", origin: "us" },
    botw: { theme: "zelda", origin: "jp" },
    losantos: { theme: "gta", origin: "world" },
    sanandreas: { theme: "gta", origin: "world" },
    libertycity: { theme: "gta", origin: "world" },
    commonwealth: { theme: "fallout", origin: "us" },
    mojave: { theme: "fallout", origin: "us" },
    seaofthieves: { theme: "seaofthieves", origin: "world" },
    clairobscur: { theme: "clairobscur", origin: "fr" },
  };
const coverUrl = (cover: string): string => {
  if (cover.startsWith("https:")) return cover;
  return cover.startsWith("steam:")
    ? cover.replace("steam:", STEAM)
    : `https://upload.wikimedia.org/wikipedia/${cover}`;
};
const TVMAZE = "https://static.tvmaze.com/uploads/images/original_untouched/";

function addImage(
  question: Omit<PackedQuestion, "pack" | "source">,
  url: string,
): void {
  questions.push({
    pack: THEMES[question.theme].pack,
    ...question,
    source: { kind: "image", url },
  });
}

for (const { era, origin, list: text } of [...games, ...moreGames]) {
  for (const [year, answer = "", others, cover = "", ...places] of rows(text)) {
    const game = {
      origin,
      answer,
      aliases: list(others),
      group: era,
      ...dated(year),
    };
    if (cover) {
      addImage({ theme: "jaquette", ...game }, coverUrl(cover));
    }
    for (const place of places) {
      addImage({ theme: "lieu", ...game }, `${STEAM}${place}.1920x1080.jpg`);
    }
  }
}

for (const { answer, aliases, year, origin, base, list: text } of items) {
  for (const [name = "", path = ""] of rows(text)) {
    questions.push({
      pack: "photojeu",
      theme: "objet",
      origin,
      answer,
      aliases: [...aliases],
      group: "objet",
      year,
      source: { kind: "image", url: `${base}${path}`, detail: name },
    });
  }
}

for (const { theme, origin, list: text } of shows) {
  for (const [answer = "", others, poster = ""] of rows(text)) {
    addImage(
      { theme, origin, answer, aliases: list(others), group: theme },
      `${TVMAZE}${poster}.jpg`,
    );
  }
}

for (const { theme, origin, show, list: text } of characters) {
  for (const [answer = "", others, photo = ""] of rows(text)) {
    addImage(
      { theme, origin, answer, aliases: list(others), group: show },
      `${TVMAZE}${photo}.jpg`,
    );
  }
}

for (const { theme, origin, list: text } of videos) {
  for (const [answer = "", others, start = "", path = ""] of rows(text)) {
    questions.push({
      pack: THEMES[theme].pack,
      theme,
      origin,
      answer,
      aliases: list(others),
      group: theme,
      source: { kind: "video", url: `${VIDEOS}${path}`, start: Number(start) },
    });
  }
}

function addPlace(
  map: MapId,
  answer: string,
  x: number,
  y: number,
  url: string,
): void {
  const mapName = MAP_LABELS[map];
  questions.push({
    pack: "carte",
    ...MAP_THEMES[map],
    answer,
    aliases: [],
    group: map,
    source: { kind: "geo", url, map, mapName, ratio: RATIOS[map] ?? 1, x, y },
  });
}

for (const map of MAP_IDS) {
  for (const place of places[map] ?? []) addPlace(map, ...place);
}

for (const { map, base, list: text } of worlds) {
  for (const [name = "", x, y, path = ""] of rows(text)) {
    addPlace(map, name, Number(x), Number(y), `${base}${path}`);
  }
}

for (const { answer, list: text } of shots) {
  for (const [subject = "", origin = "", path = ""] of rows(text)) {
    questions.push({
      pack: "ia",
      theme: "ia",
      origin: "world",
      answer,
      aliases: [],
      group: "ia",
      source: {
        kind: "image",
        url: `${COMMONS}${path}`,
        detail: `${subject}. ${origin}`,
      },
    });
  }
}

for (const { brand, url, twists } of logos) {
  const logo: Pick<PackedQuestion, "pack" | "origin" | "aliases" | "group"> = {
    pack: "logo",
    origin: "world",
    aliases: [],
    group: "logo",
  };
  for (const fake of [[], [twists[0]]]) {
    questions.push({
      ...logo,
      theme: "fauxlogo",
      answer: fake.length ? "Faux logo" : "Vrai logo",
      prompt: `${brand} : vrai ou faux logo ?`,
      source: { kind: "logo", url, brand, twists: fake },
    });
  }
  questions.push({
    ...logo,
    theme: "bonlogo",
    // La vraie place est tirée au sort en dessinant.
    answer: "Logo A",
    prompt: `Lequel est le vrai logo ? (${brand})`,
    source: { kind: "logo", url, brand, twists },
  });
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
