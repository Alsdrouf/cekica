import { createHash } from "node:crypto";
import { readFile, readdir, stat } from "node:fs/promises";
import { basename, join } from "node:path";

import type { z } from "zod";

import {
  ANSWER_LENGTH,
  KINDS,
  LANGUAGES,
  MOD_FILE,
  hasOrigin,
  type Color,
  type Language,
  type MediaKind,
  type ModView,
  type QuestionSource,
  type Theme,
} from "../contract.js";
import type { Question, Words } from "../questions/question.js";
import { normalize } from "../questions/text.js";
import { checkFile, locate, type FileKind, type ModFile } from "./files.js";
import {
  FOLDERS,
  explain,
  itemSchema,
  localeSchema,
  modSchema,
  themeSchema,
  type ItemEntry,
  type ThemeEntry,
} from "./format.js";
import { isKnownSite } from "./sites.js";

export const BASE_ID = "base";
export type ModMap = {
  id: string;
  name: string;
  ratio: number;
  near: number;
  /** Le nom du jeu, puis les autres qu'on accepte. */
  games?: readonly string[];
  /** Change avec l'image, pour ne pas garder l'ancienne. */
  version: string;
} & ({ url: string } | { file: ModFile });
export type LoadedMod = {
  view: Omit<ModView, "isEnabled" | "isInstalled">;
  themes: Theme[];
  questions: Question[];
  maps: ModMap[];
  /** Les fichiers que ses questions montrent, par leur `source.file`. */
  files: Map<string, ModFile>;
};

/** Ce qu'un thème donne à ceux qu'il contient. */
type Parent = {
  theme: Theme;
  question: string | null;
  maps: ReadonlyMap<string, ModMap>;
};
type Found = { slug: string; home: string; entry: ThemeEntry };

const MAX_JSON_BYTES = 20_000_000;
const MAX_DEPTH = 6;
const MAX_THEMES = 500;
const MAX_PROBLEMS = 50;
const AT_ONCE = 32;
const LOCALES = "locales";

const DEFAULTS: Readonly<
  Record<MediaKind, { question: string; color: Color }>
> = {
  image: { question: "C'est quoi, ça ?", color: "yellow" },
  audio: { question: "C'est quoi, cette musique ?", color: "cyan" },
  video: { question: "Ça vient d'où ?", color: "red" },
  geo: { question: "C'est où ?", color: "teal" },
  real: { question: "C'est réel ?", color: "indigo" },
  quiz: { question: "Quelle est la bonne réponse ?", color: "violet" },
};

const hash = (text: string): string =>
  createHash("sha256").update(text).digest("base64url").slice(0, 16);

/** « Jeux vidéo ! » devient « jeux-video ». */
export const slugOf = (name: string): string =>
  name
    .normalize("NFD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40) ||
  // Un nom en japonais, par exemple.
  createHash("sha256").update(name).digest("hex").slice(0, 8);

const messageOf = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

/** Les vrais dossiers, sans les liens ni ceux qui commencent par « . » ou « _ ». */
export async function foldersIn(home: string): Promise<string[]> {
  return (await readdir(home, { withFileTypes: true }))
    .filter((found) => found.isDirectory() && !/^[._]/.test(found.name))
    .map(({ name }) => name)
    .sort();
}

/** Lit un mod. Ce qui ne va pas est laissé de côté, et noté dans ses problèmes. */
export const loadMod = (home: string): Promise<LoadedMod> =>
  new Loader(home).load();

class Loader {
  readonly #home: string;
  readonly #id: string;
  readonly #problems: string[] = [];
  readonly #themes = new Map<string, Theme>();
  readonly #questions = new Map<string, Question>();
  readonly #maps: ModMap[] = [];
  readonly #files = new Map<string, ModFile>();
  readonly #words: Words = {};
  #modName: string | null = null;

  constructor(home: string) {
    this.#home = home;
    this.#id = slugOf(basename(home));
  }

  get #isBase(): boolean {
    return this.#id === BASE_ID;
  }

  async load(): Promise<LoadedMod> {
    const about = await this.#about();
    if (about) {
      this.#modName = this.#isBase ? null : about.name;
      await this.#readWords();
      await this.#readCategories();
      this.#checkChoices();
    }
    const questions = [...this.#questions.values()];
    return {
      view: {
        id: this.#id,
        name: about?.name ?? basename(this.#home),
        version: about?.version ?? "",
        authors: about?.authors ?? [],
        description: about?.description ?? null,
        descriptions: this.#translateAbout(about?.description),
        url: about?.url ?? null,
        counts: Object.fromEntries(
          KINDS.map((kind) => [
            kind,
            questions.filter((question) => question.in.kind === kind).length,
          ]),
        ) as Record<MediaKind, number>,
        problems: this.#problems.slice(0, MAX_PROBLEMS),
        problemCount: this.#problems.length,
        languages: LANGUAGES.filter((language) => this.#words[language]),
      },
      themes: [...this.#themes.values()],
      questions,
      maps: this.#maps,
      files: this.#files,
    };
  }

  /** Garde l'erreur au lieu d'arrêter tout le mod. */
  async #try<T>(where: string, work: () => Promise<T>): Promise<T | null> {
    try {
      return await work();
    } catch (error) {
      this.#problems.push(`${where} : ${messageOf(error)}`);
      return null;
    }
  }

  async #json<T>(home: string, name: string, schema: z.ZodType<T>): Promise<T> {
    const path = await locate({ home, path: name });
    if ((await stat(path)).size > MAX_JSON_BYTES) {
      throw new Error("fichier trop gros");
    }
    let value: unknown;
    try {
      value = JSON.parse((await readFile(path, "utf8")).replace(/^\uFEFF/, ""));
    } catch (error) {
      throw new Error(`ce n'est pas du JSON (${messageOf(error)})`, {
        cause: error,
      });
    }
    const result = schema.safeParse(value);
    if (!result.success) throw new Error(explain(result.error));
    return result.data;
  }

  #about(): Promise<z.infer<typeof modSchema> | null> {
    return this.#try("mod.json", () =>
      this.#json(this.#home, "mod.json", modSchema),
    );
  }

  // --- Traductions

  async #readWords(): Promise<void> {
    const home = join(this.#home, LOCALES);
    const files = await readdir(home).catch((): string[] => []);
    for (const language of LANGUAGES) {
      const name = `${language}.json`;
      if (!files.includes(name)) continue;
      const words = await this.#try(`${LOCALES}/${name}`, () =>
        this.#json(home, name, localeSchema),
      );
      if (!words) continue;
      this.#words[language] = new Map(
        Object.entries(words).filter(([, translated]) => translated !== ""),
      );
    }
  }

  /** Ce que ce texte devient dans les autres langues. */
  #translations(text: string): string[] {
    return LANGUAGES.flatMap((language) => {
      const found = this.#words[language]?.get(text);
      return found === undefined || found === text
        ? []
        : [found.slice(0, ANSWER_LENGTH)];
    });
  }

  #translateAbout(text: string | undefined): ModView["descriptions"] {
    if (text === undefined) return {};
    return Object.fromEntries(
      LANGUAGES.flatMap((language) => {
        const found = this.#words[language]?.get(text);
        return found === undefined ? [] : [[language, found]];
      }),
    );
  }

  #translatePath(path: string[]): Theme["paths"] {
    return Object.fromEntries(
      (
        Object.entries(this.#words) as [Language, ReadonlyMap<string, string>][]
      ).map(([language, words]) => [
        language,
        path.map((name) => words.get(name) ?? name),
      ]),
    );
  }

  // --- Thèmes

  async #readCategories(): Promise<void> {
    for (const folder of await foldersIn(this.#home)) {
      if (folder === LOCALES) continue;
      const kind = Object.hasOwn(FOLDERS, folder) ? FOLDERS[folder] : undefined;
      if (!kind) {
        this.#problems.push(
          `${folder}/ : ce n'est pas une catégorie (${Object.keys(FOLDERS).join(", ")})`,
        );
        continue;
      }
      await this.#readFolders(join(this.#home, folder), folder, kind, null);
    }
  }

  /** Les thèmes rangés dans ce dossier, chacun avec son theme.json. */
  async #readFolders(
    home: string,
    where: string,
    kind: MediaKind,
    parent: Parent | null,
  ): Promise<void> {
    const found: Found[] = [];
    for (const folder of await foldersIn(home)) {
      const inside = join(home, folder);
      const files = await readdir(inside);
      if (!files.includes("theme.json")) {
        // Dans un thème, c'est un simple dossier d'images.
        if (!parent) {
          this.#problems.push(`${where}/${folder}/ : il manque theme.json`);
        }
        continue;
      }
      const entry = await this.#try(`${where}/${folder}/theme.json`, () =>
        this.#json(inside, "theme.json", themeSchema),
      );
      if (entry) found.push({ slug: slugOf(folder), home: inside, entry });
    }
    for (const theme of sorted(found)) {
      const next = await this.#readTheme(theme, where, kind, parent);
      if (!next) continue;
      await this.#readFolders(theme.home, `${where}/${theme.slug}`, kind, next);
    }
  }

  async #readTheme(
    { slug, home, entry }: Found,
    where: string,
    kind: MediaKind,
    parent: Parent | null,
  ): Promise<Parent | null> {
    const at = `${where}/${slug}`;
    const id = `${this.#id}/${at}`;
    const path = [...(parent?.theme.path ?? []), entry.name];
    if (this.#themes.has(id)) {
      this.#problems.push(`${at} : il y a déjà un thème avec ce nom`);
      return null;
    }
    if (path.length > MAX_DEPTH || this.#themes.size >= MAX_THEMES) {
      this.#problems.push(`${at} : trop de thèmes, ou trop profond`);
      return null;
    }
    const question = entry.question ?? parent?.question ?? null;
    const theme: Theme = {
      id,
      parent: parent?.theme.id ?? null,
      root: parent?.theme.root ?? id,
      path,
      paths: this.#translatePath(path),
      kind,
      question: question ?? DEFAULTS[kind].question,
      color: entry.color ?? parent?.theme.color ?? DEFAULTS[kind].color,
      isWhole:
        entry.people === undefined
          ? (parent?.theme.isWhole ?? true)
          : !entry.people,
      choices: entry.fixedChoices ?? null,
      isClosed: entry.closed ?? false,
      isPlayable: false,
      modName: this.#modName,
    };
    // Avant ses sous-thèmes, pour que l'ordre reste celui des menus.
    this.#themes.set(id, theme);
    const maps = new Map(parent?.maps);
    for (const [key, map] of Object.entries(entry.maps ?? {})) {
      const read = await this.#try(`${at}, carte « ${key} »`, () =>
        this.#readMap(theme, home, key, map),
      );
      if (read) maps.set(key, read);
    }
    const next: Parent = { theme, question, maps };

    const before = this.#questions.size;
    for (let from = 0; from < entry.items.length; from += AT_ONCE) {
      // Lues ensemble, rangées dans l'ordre.
      const read = await Promise.all(
        entry.items
          .slice(from, from + AT_ONCE)
          .map((item, index) =>
            this.#try(nameItem(at, item, from + index), () =>
              this.#readItem(item, next, home),
            ),
          ),
      );
      for (const question of read) {
        if (!question) continue;
        if (this.#questions.has(question.id)) {
          this.#problems.push(
            `${at}, « ${question.answer} » : déjà dans ce mod`,
          );
        } else this.#questions.set(question.id, question);
      }
    }

    if (kind === "geo" && [...maps.values()].some(({ games }) => games)) {
      theme.isGame = true;
    }
    const hasOwn = this.#questions.size > before;

    const inline: Found[] = [];
    for (const [index, raw] of entry.themes.entries()) {
      const result = themeSchema.safeParse(raw);
      if (result.success) {
        const inside = result.data;
        inline.push({ slug: slugOf(inside.name), home, entry: inside });
      } else {
        this.#problems.push(
          `${at}, sous-thème n° ${String(index + 1)} : ${explain(result.error)}`,
        );
      }
    }
    for (const inside of sorted(inline)) {
      await this.#readTheme(inside, at, kind, next);
    }
    // Vide et sans sous-thème, l'admin peut encore le remplir.
    theme.isPlayable =
      hasOwn || (inline.length === 0 && !(await hasSubThemes(home)));
    return next;
  }

  async #readMap(
    theme: Theme,
    home: string,
    key: string,
    {
      name,
      file,
      url,
      ratio,
      near,
      games,
    }: NonNullable<ThemeEntry["maps"]>[string],
  ): Promise<ModMap> {
    // Celles du jeu de base sont déjà dans les questions de l'admin sous ce nom court.
    const id = this.#isBase ? key : `${theme.id.replaceAll("/", ".")}.${key}`;
    if (this.#maps.some((map) => map.id === id)) {
      throw new Error("il y a déjà une carte avec ce nom");
    }
    let map: ModMap;
    const shape = { id, name, ratio, near, ...(games && { games }) };
    if (url !== undefined && file === undefined) {
      checkSite(url, "image");
      // Comme avant les mods, pour garder les cartes déjà prises.
      const version = createHash("sha256")
        .update(url)
        .digest("hex")
        .slice(0, 8);
      map = { ...shape, version, url };
    } else if (file !== undefined && url === undefined) {
      const inside: ModFile = { home, path: file };
      await checkFile(inside, "image");
      const { size, mtimeMs } = await stat(await locate(inside));
      const version = createHash("sha256")
        .update(`${id} ${file} ${String(size)} ${String(mtimeMs)}`)
        .digest("hex")
        .slice(0, 8);
      map = { ...shape, version, file: inside };
    } else throw new Error("il faut soit « file », soit « url »");
    this.#maps.push(map);
    return map;
  }

  // --- Questions

  async #readItem(
    raw: unknown,
    { theme, maps }: Parent,
    home: string,
  ): Promise<Question> {
    const result = itemSchema.safeParse(raw);
    if (!result.success) throw new Error(explain(result.error));
    const item = result.data;
    const { answer, choices, hints, year, set } = item;
    if (theme.choices && !theme.choices.includes(answer)) {
      throw new Error("la réponse n'est pas dans « fixedChoices »");
    }
    const source = await this.#readSource(item, theme, maps, home);
    const question: Omit<Question, "id"> = {
      in: theme,
      theme: theme.id,
      origin: item.origin,
      answer,
      aliases: [...new Set([...item.aliases, ...this.#translations(answer)])],
      wrong: choices.filter(
        (choice) => normalize(choice) !== normalize(answer),
      ),
      prompt: item.question ?? null,
      year: year === undefined || !hasOrigin(theme.kind) ? null : year,
      group: set === undefined ? theme.id : `${this.#id}:${set}`,
      hints: hints.toSorted((a, b) => a.at - b.at),
      words: this.#words,
      source,
    };
    return { ...question, id: this.#idOf(question) };
  }

  /** Le même tant que l'image ou l'extrait ne change pas, même si la liste est refaite. */
  #idOf({ in: theme, answer, prompt, source }: Omit<Question, "id">): string {
    // Un logo donne plusieurs questions, selon ses retouches.
    const origin =
      "url" in source && source.kind !== "logo"
        ? source.url
        : source.kind === "quiz"
          ? (prompt ?? "")
          : JSON.stringify(source);
    // Dans le jeu de base, l'identifiant d'avant les mods : l'admin en a peut-être masqué.
    return hash(
      this.#isBase
        ? `${theme.root.split("/").at(-1) ?? ""} ${origin}`
        : `${theme.id} ${origin} ${answer} ${prompt ?? ""}`,
    );
  }

  async #keep(theme: Theme, file: ModFile, kind: FileKind): Promise<string> {
    await checkFile(file, kind);
    const name = `${MOD_FILE}${theme.id}/${file.path}`;
    this.#files.set(name, file);
    return name;
  }

  /** Il faut une seule façon de trouver l'image ou le son, et une qui va avec la catégorie. */
  async #readSource(
    item: ItemEntry,
    theme: Theme,
    maps: ReadonlyMap<string, ModMap>,
    home: string,
  ): Promise<QuestionSource> {
    const { kind } = theme;
    const { file, url, deezer, logo, title = "", artist = "" } = item;
    const given = [file, url, deezer, logo].filter((one) => one !== undefined);
    if (kind === "quiz") {
      if (given.length > 0) {
        throw new Error("une question de quiz n'a ni image ni son");
      }
      if (item.question === undefined)
        throw new Error("il manque « question »");
      return {
        kind,
        ...(item.detail !== undefined && { detail: item.detail }),
      };
    }
    if (given.length !== 1) {
      throw new Error(
        "il faut un seul de « file », « url », « deezer » ou « logo »",
      );
    }
    if (logo !== undefined) {
      if (kind !== "real") throw new Error("« logo » va dans real-or-fake");
      if (item.brand === undefined) throw new Error("il manque « brand »");
      checkSite(logo, "image");
      const { brand, twists = [] } = item;
      return { kind: "logo", url: logo, brand, twists };
    }
    if (deezer !== undefined) {
      if (kind !== "audio") throw new Error("« deezer » va dans music");
      return { kind: "audio", track: deezer, title, artist };
    }
    if (kind === "audio") {
      if (file === undefined) {
        throw new Error("une musique vient de « file » ou de « deezer »");
      }
      const name = await this.#keep(theme, { home, path: file }, "audio");
      return { kind: "audio", file: name, title, artist };
    }
    const media = kind === "video" ? "video" : "image";
    let from: { url: string } | { file: string };
    if (url !== undefined) {
      checkSite(url, media);
      from = { url };
    } else {
      from = {
        file: await this.#keep(theme, { home, path: file ?? "" }, media),
      };
    }
    const detail = item.detail !== undefined && { detail: item.detail };
    if (kind === "video") {
      return { kind: "video", ...from, start: item.start ?? 0, ...detail };
    }
    if (kind !== "geo") return { kind: "image", ...from, ...detail };
    const { x, y } = item;
    const only = maps.size === 1 ? [...maps.values()][0] : undefined;
    const map = item.map === undefined ? only : maps.get(item.map);
    if (!map) {
      throw new Error(
        item.map === undefined
          ? "il manque « map »"
          : `la carte « ${item.map} » n'existe pas`,
      );
    }
    if (x === undefined || y === undefined) {
      throw new Error("il manque « x » et « y »");
    }
    const { id, name, ratio, near, games } = map;
    return {
      kind: "geo",
      ...from,
      map: id,
      mapName: name,
      ratio,
      near,
      ...(games && { games }),
      x,
      y,
    };
  }

  /** Prévient quand un thème n'a pas de quoi proposer quatre réponses. */
  #checkChoices(): void {
    const groups = new Map<string, { names: Set<string>; theme: Theme }>();
    for (const { in: theme, answer, wrong } of this.#questions.values()) {
      if (theme.choices || theme.kind === "geo") continue;
      const key = `${theme.kind} ${theme.question}`;
      const group = groups.get(key) ?? { names: new Set(), theme };
      for (const name of [answer, ...wrong]) group.names.add(normalize(name));
      groups.set(key, group);
    }
    for (const { names, theme } of groups.values()) {
      if (names.size >= 4) continue;
      this.#problems.push(
        `${theme.path.join(" › ")} : seulement ${String(names.size)} réponses possibles, il en faut quatre pour de bons choix`,
      );
    }
  }
}

const sorted = (themes: Found[]): Found[] =>
  themes.toSorted(
    (a, b) => (a.entry.order ?? Infinity) - (b.entry.order ?? Infinity) || 0,
  );

async function hasSubThemes(home: string): Promise<boolean> {
  for (const folder of await foldersIn(home)) {
    if ((await readdir(join(home, folder))).includes("theme.json")) return true;
  }
  return false;
}

/** « pictures/jeux, « Zelda » (n° 12) » */
function nameItem(at: string, item: unknown, index: number): string {
  const answer =
    typeof item === "object" && item !== null && "answer" in item
      ? item.answer
      : null;
  const name = typeof answer === "string" ? `« ${answer.slice(0, 60)} », ` : "";
  return `${at}, ${name}n° ${String(index + 1)}`;
}

function checkSite(url: string, kind: "image" | "video"): void {
  if (isKnownSite(url, kind)) return;
  const host = URL.canParse(url) ? new URL(url).hostname : url.slice(0, 60);
  throw new Error(`« ${host} » n'est pas un site autorisé`);
}
