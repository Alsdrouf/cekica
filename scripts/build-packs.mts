/**
 * Écrit le mod du jeu de base, backend/mods/base. Les lignes de people.mts et music*.mts
 * sont cherchées sur Wikipédia et Deezer ; les autres listes portent déjà leurs images.
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";

import type { Origin, QuestionSource } from "../backend/src/contract.ts";
import { earth, photoUrl, pointOn } from "./earth.mts";
import { english } from "./english.mts";
import { games } from "./games.mts";
import { moreGames } from "./games-more.mts";
import { items } from "./items.mts";
import { music } from "./music.mts";
import { moreMusic } from "./music-more.mts";
import { periodMusic } from "./music-periods.mts";
import { screenMusic } from "./music-screen.mts";
import { people } from "./people.mts";
import {
  MAP_IDS,
  MAPS,
  PACKS,
  PACK_IDS,
  THEMES,
  THEME_IDS,
  type MapId,
  type PackId,
  type ThemeId,
} from "./themes.mts";
import { places } from "./places.mts";
import { moreWorlds } from "./worlds-more.mts";
import { worlds } from "./worlds.mts";
import { COMMONS, logos, shots } from "./real.mts";
import { clips } from "./clips.mts";
import { TRAILERS, trailers } from "./trailers.mts";
import { QUIZ_ENGLISH, quiz } from "./quiz.mts";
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

type PackedQuestion = {
  pack: PackId;
  theme: ThemeId;
  origin: Origin;
  answer: string;
  aliases: string[];
  /** Les mauvais choix viennent du même groupe. */
  group: string;
  year?: number;
  prompt?: string;
  /** Les mauvais choix. Sans eux, ceux des autres questions du même groupe. */
  wrong?: readonly string[];
  source: Exclude<QuestionSource, { file: string }>;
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

for (const { theme, origin, list: text } of clips) {
  for (const [year, answer = "", others, title = "", path = ""] of rows(text)) {
    questions.push({
      pack: THEMES[theme].pack,
      theme,
      origin,
      answer,
      aliases: list(others),
      group: theme,
      ...dated(year),
      source: {
        kind: "video",
        url: `${VIDEOS}${path}`,
        start: 0,
        detail: title,
      },
    });
  }
}

for (const { origin, list: text } of trailers) {
  for (const [year, answer = "", others, start = "", id = ""] of rows(text)) {
    questions.push({
      pack: "videojeu",
      theme: "videojeu",
      origin,
      answer,
      aliases: list(others),
      group: "videojeu",
      ...dated(year),
      source: {
        kind: "video",
        url: `${TRAILERS}${id}/movie480.mp4`,
        start: Number(start),
      },
    });
  }
}

function addPlace(
  theme: ThemeId,
  map: MapId,
  answer: string,
  x: number,
  y: number,
  url: string,
): void {
  const { origin, name: mapName, ratio = 1 } = MAPS[map];
  questions.push({
    pack: THEMES[theme].pack,
    theme,
    origin,
    answer,
    aliases: [],
    group: map,
    source: { kind: "geo", url, map, mapName, ratio, x, y },
  });
}

for (const map of MAP_IDS) {
  const [theme] = MAPS[map].themes;
  if (!theme) continue;
  for (const place of places[map] ?? []) addPlace(theme, map, ...place);
}

for (const { theme, map, list: text } of earth) {
  for (const [name = "", latitude, longitude, photo = ""] of rows(text)) {
    const [x, y] = pointOn(map, Number(latitude), Number(longitude));
    addPlace(theme, map, name, x, y, photoUrl(photo));
  }
}

for (const { map, base, list: text } of [...worlds, ...moreWorlds]) {
  const [theme] = MAPS[map].themes;
  if (!theme) continue;
  for (const [name = "", x, y, path = ""] of rows(text)) {
    addPlace(theme, map, name, Number(x), Number(y), `${base}${path}`);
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

for (const { theme, group, rows } of quiz) {
  for (const { prompt, answer, aliases, wrong } of rows) {
    questions.push({
      pack: THEMES[theme].pack,
      theme,
      origin: "world",
      answer,
      aliases: [...aliases],
      group,
      prompt,
      ...(wrong && { wrong }),
      source: { kind: "quiz" },
    });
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

// --- Le mod

const BASE = new URL("../backend/mods/base/", import.meta.url);
const CATEGORY_FOLDERS = {
  image: "pictures",
  audio: "music",
  video: "videos",
  geo: "geoguesser",
  real: "real-or-fake",
  quiz: "quiz",
} as const;

/** Une ligne par question, pour s'y retrouver dans les changements. */
function toJson(theme: Record<string, unknown>, items: object[]): string {
  const head = JSON.stringify(theme, null, 2);
  if (items.length === 0) return `${head}\n`;
  const lines = items.map((item) => `    ${JSON.stringify(item)}`).join(",\n");
  return `${head.slice(0, -2)},\n  "items": [\n${lines}\n  ]\n}\n`;
}

async function write(path: string, text: string): Promise<void> {
  const url = new URL(path, BASE);
  await mkdir(new URL(".", url), { recursive: true });
  await writeFile(url, text);
}

function toItem({
  theme,
  origin,
  answer,
  aliases,
  group,
  year,
  prompt,
  wrong,
  source,
}: PackedQuestion): object {
  const common = {
    answer,
    ...(aliases.length > 0 && { aliases }),
    ...(year !== undefined && { year }),
    ...(origin !== "world" && { origin }),
    ...(group !== theme && source.kind !== "geo" && { set: group }),
    ...(prompt !== undefined && { question: prompt }),
    ...(wrong && { choices: wrong }),
  };
  switch (source.kind) {
    case "audio": {
      const { track, title, artist } = source;
      return { ...common, deezer: track, title, artist };
    }
    case "image":
      return {
        ...common,
        url: source.url,
        ...(source.detail !== undefined && { detail: source.detail }),
      };
    case "video":
      return {
        ...common,
        url: source.url,
        start: source.start,
        ...(source.detail !== undefined && { detail: source.detail }),
      };
    case "logo": {
      const { url, brand, twists } = source;
      return { ...common, logo: url, brand, twists };
    }
    case "quiz":
      return common;
    case "geo": {
      const { url, map, x, y } = source;
      return { ...common, url, map, x, y };
    }
  }
}

/** Tout ce que les joueurs peuvent lire, pour les traductions. */
const texts = new Set<string>();
const say = (text: string): string => {
  texts.add(text);
  return text;
};

function mapsOf(
  isWanted: (map: (typeof MAPS)[MapId]) => boolean,
): Record<string, object> | undefined {
  const found = MAP_IDS.filter((id) => isWanted(MAPS[id])).map((id) => {
    const { name, url, ratio, near, games } = MAPS[id];
    return [
      id,
      {
        name: say(name),
        url,
        ...(ratio && { ratio }),
        ...(near && { near }),
        ...(games && { games }),
      },
    ] as const;
  });
  return found.length > 0 ? Object.fromEntries(found) : undefined;
}

await rm(BASE, { recursive: true, force: true });
for (const [order, pack] of PACK_IDS.entries()) {
  const { kind, label, question, color, people: isPeople } = PACKS[pack];
  const inside = THEME_IDS.filter((theme) => THEMES[theme].pack === pack);
  const home = `${CATEGORY_FOLDERS[kind]}/${pack}`;
  const shared = mapsOf(
    ({ themes }) =>
      themes.length > 1 && themes.some((theme) => inside.includes(theme)),
  );
  const root = {
    name: say(label),
    question: say(question),
    color,
    order,
    ...(isPeople && { people: true }),
    ...(shared && { maps: shared }),
  };
  for (const [place, theme] of inside.entries()) {
    const own = questions.filter((question) => question.theme === theme);
    const { label: name, question, choices, isClosed } = THEMES[theme];
    // Une carte pour plusieurs sous-thèmes se range chez leur parent.
    const maps = mapsOf(
      ({ themes }) => themes.length === 1 && themes[0] === theme,
    );
    const details = {
      ...(question !== undefined && { question: say(question) }),
      ...(choices && { fixedChoices: choices.map(say) }),
      ...(isClosed && { closed: true }),
      ...(maps && { maps }),
    };
    for (const { answer, prompt, wrong, source } of own) {
      say(answer);
      wrong?.forEach(say);
      if (prompt !== undefined) say(prompt);
      if (source.kind === "image" && source.detail) say(source.detail);
    }
    const items = own.map(toItem);
    // Un thème seul n'a pas besoin d'un sous-thème du même nom.
    if (inside.length === 1) {
      await write(`${home}/theme.json`, toJson({ ...root, ...details }, items));
      break;
    }
    if (place === 0) await write(`${home}/theme.json`, toJson(root, []));
    await write(
      `${home}/${theme}/theme.json`,
      toJson({ name: say(name), order: place, ...details }, items),
    );
  }
}
const DESCRIPTION =
  "Le jeu de base : stars, films, séries, animés, jeux vidéo, tubes et cartes.";
await write(
  "mod.json",
  toJson(
    {
      format: 1,
      name: "Cékiça",
      version: "1.0.0",
      authors: ["Alsdrouf"],
      description: DESCRIPTION,
    },
    [],
  ),
);

texts.add(DESCRIPTION);
const sorted = [...texts].sort((a, b) => a.localeCompare(b, "fr"));
// Un mot du quiz peut aussi être le nom d'un film ou d'une star, qui se traduit autrement.
for (const { theme, answer } of questions) {
  const inQuiz = QUIZ_ENGLISH.get(answer);
  if (inQuiz === undefined || PACKS[THEMES[theme].pack].kind === "quiz") {
    continue;
  }
  const usual = english(answer) ?? answer;
  if (usual !== inQuiz) {
    console.warn("DEUX SENS :", theme, answer, "|", usual, "|", inQuiz);
  }
}
const inFrench = Object.fromEntries(sorted.map((text) => [text, text]));
const inEnglish = Object.fromEntries(
  sorted.flatMap((text) => {
    const found = QUIZ_ENGLISH.get(text) ?? english(text);
    return found === undefined || found === text ? [] : [[text, found]];
  }),
);
await write("locales/fr.json", toJson(inFrench, []));
await write("locales/en.json", toJson(inEnglish, []));
console.log(
  `${String(questions.length)} questions, ${String(Object.keys(inEnglish).length)} textes en anglais`,
);
