import { rm } from "node:fs/promises";
import { basename, join } from "node:path";

import { AI_CHOICES, KINDS, homeTheme } from "../contract.js";
import type { MapChoice, MediaKind, ModView, Theme } from "../contract.js";
import { IN_MEMORY, type Config } from "../config.js";
import { LibraryService } from "../library/library.service.js";
import type { Question } from "../questions/question.js";
import { readModFile, type FileKind } from "./files.js";
import { idOf, install, unpack } from "./install.js";
import {
  BASE_ID,
  foldersIn,
  loadMod,
  type LoadedMod,
  type ModMap,
} from "./loader.js";

/** Le même chemin depuis src/ et dist/src/, car npm lance tout depuis backend/. */
const BASE_DIR = join("mods", BASE_ID);

const HOME_QUESTIONS: Readonly<Record<MediaKind, string>> = {
  image: "C'est qui, ça ?",
  audio: "C'est quoi, cette musique ?",
  video: "Ça vient d'où ?",
  geo: "C'est où ?",
  real: "Vraie photo ou image IA ?",
  quiz: "Quelle est la bonne réponse ?",
};

/** Un thème par catégorie pour les questions de l'admin, même sans aucun mod. */
const HOME_THEMES: readonly Theme[] = KINDS.map((kind): Theme => ({
  id: homeTheme(kind),
  parent: null,
  root: homeTheme(kind),
  path: ["Fait maison"],
  paths: { en: ["Homemade"] },
  kind,
  question: HOME_QUESTIONS[kind],
  color: "pink",
  isWhole: kind !== "image",
  choices: kind === "real" ? [...AI_CHOICES] : null,
  isClosed: false,
  isPlayable: true,
  modName: null,
}));

/** Avant les mods, les thèmes avaient un nom court, que les questions de l'admin gardent. */
const OLD_HOMES: ReadonlyMap<string, string> = new Map([
  ["maison", homeTheme("image")],
  ["videomaison", homeTheme("video")],
  ["cartemaison", homeTheme("geo")],
]);

/** Le jeu de base, ceux du dossier des mods, et ceux que l'admin a installés. */
export class ModsService {
  readonly #library: LibraryService;
  readonly #folder: string;
  /** À côté des questions de l'admin. Null pour les tests. */
  readonly #installed: string | null;
  #installedIds: ReadonlySet<string> = new Set();
  readonly #listeners = new Set<() => void>();
  #mods: LoadedMod[] = [];
  #disabled: ReadonlySet<string> = new Set();
  #themes = new Map<string, Theme>();
  #maps = new Map<string, ModMap>();
  #loading: Promise<void> | null = null;

  constructor(
    library: LibraryService,
    { modsDir, dataDir }: Pick<Config, "modsDir" | "dataDir">,
  ) {
    this.#library = library;
    this.#folder = modsDir;
    this.#installed = dataDir === IN_MEMORY ? null : join(dataDir, "mods");
  }

  /** Relit tous les dossiers. Deux demandes à la fois n'en font qu'une. */
  load(): Promise<void> {
    this.#loading ??= this.#read().finally(() => {
      this.#loading = null;
    });
    return this.#loading;
  }

  onChange(listener: () => void): void {
    this.#listeners.add(listener);
  }

  list(): ModView[] {
    return this.#mods.map(({ view }) => ({
      ...view,
      isEnabled: !this.#disabled.has(view.id),
      isInstalled: this.#installedIds.has(view.id),
    }));
  }

  /** Ajoute le mod de ce .zip, ou remplace celui du même nom. Renvoie son identifiant. */
  async install(bytes: Uint8Array): Promise<string> {
    const home = this.#installed;
    if (home === null) throw new Error("Ce serveur ne garde pas les mods.");
    const unpacked = unpack(bytes);
    const id = idOf(unpacked);
    const isTaken =
      id === BASE_ID ||
      id === "maison" ||
      (this.#mods.some(({ view }) => view.id === id) &&
        !this.#installedIds.has(id));
    if (isTaken) {
      throw new Error("Il y a déjà un mod de ce nom dans le dossier « mods ».");
    }
    await install(home, id, unpacked.files, async (folder) => {
      const { view } = await loadMod(folder);
      if (view.version === "") throw new Error(view.problems[0]);
    });
    await this.load();
    return id;
  }

  /** Faux si ce n'est pas un mod installé d'ici. */
  async uninstall(id: string): Promise<boolean> {
    if (this.#installed === null || !this.#installedIds.has(id)) return false;
    await rm(join(this.#installed, id), { recursive: true, force: true });
    this.#library.enableMod(id, true);
    await this.load();
    return true;
  }

  /** Faux si ce mod n'existe pas. */
  enable(id: string, isEnabled: boolean): boolean {
    if (!this.#mods.some(({ view }) => view.id === id)) return false;
    this.#library.enableMod(id, isEnabled);
    this.#refresh();
    return true;
  }

  /** Les thèmes des mods allumés, et ceux de l'admin. */
  get themes(): Theme[] {
    return [...this.#themes.values()];
  }

  get questions(): Question[] {
    return this.#enabled.flatMap(({ questions }) => questions);
  }

  get mapChoices(): MapChoice[] {
    return this.#enabled.flatMap(({ maps }) =>
      maps.map(({ id, name }) => ({ id, name })),
    );
  }

  /**
   * Le thème d'une question de l'admin. Quand son mod est coupé ou parti, elle reste
   * jouable dans « Fait maison ».
   */
  themeFor(id: string, kind: MediaKind): Theme {
    const found =
      this.#themes.get(OLD_HOMES.get(id) ?? id) ??
      (id.includes("/") ? undefined : this.#oldTheme(id));
    if (found?.isPlayable && found.kind === kind) return found;
    const home = HOME_THEMES.find((theme) => theme.kind === kind);
    if (!home) throw new Error(`Pas de thème pour ${kind}`);
    return home;
  }

  /** Aussi celles des mods coupés : une question de l'admin peut s'en servir. */
  map(id: string): ModMap | undefined {
    return this.#maps.get(id);
  }

  /** Un fichier d'un mod, par son nom dans la question. */
  async read(
    name: string,
    kind: FileKind,
  ): Promise<{ type: string; bytes: Buffer }> {
    for (const { files } of this.#mods) {
      const file = files.get(name);
      if (file) return readModFile(file, kind);
    }
    throw new Error("Fichier supprimé");
  }

  get #enabled(): LoadedMod[] {
    return this.#mods.filter(({ view }) => !this.#disabled.has(view.id));
  }

  /** « film » est devenu « base/music/film/film ». */
  #oldTheme(name: string): Theme | undefined {
    return this.themes.findLast(
      ({ id, isPlayable }) =>
        isPlayable && id.startsWith(`${BASE_ID}/`) && id.endsWith(`/${name}`),
    );
  }

  async #read(): Promise<void> {
    const inside = async (home: string | null): Promise<string[]> =>
      home === null
        ? []
        : (await foldersIn(home).catch((): string[] => [])).map((folder) =>
            join(home, folder),
          );
    const added = await inside(this.#folder);
    const installed = await inside(this.#installed);
    const installedIds = new Set<string>();
    const mods: LoadedMod[] = [await loadMod(BASE_DIR)];
    for (const folder of [...added, ...installed]) {
      const mod = await loadMod(folder);
      const { id } = mod.view;
      // Deux dossiers ne peuvent pas se faire passer l'un pour l'autre.
      if (id === "maison" || mods.some(({ view }) => view.id === id)) {
        mods.push({
          view: {
            ...mod.view,
            id: `${id}-${String(mods.length)}`,
            problems: [
              `Le dossier « ${basename(folder)} » doit changer de nom : il est déjà pris.`,
            ],
            problemCount: 1,
            counts: { image: 0, audio: 0, video: 0, geo: 0, real: 0, quiz: 0 },
          },
          themes: [],
          questions: [],
          maps: [],
          files: new Map(),
        });
      } else {
        mods.push(mod);
        if (installed.includes(folder)) installedIds.add(id);
      }
    }
    this.#installedIds = installedIds;
    this.#mods = mods;
    this.#maps = new Map(
      mods.flatMap(({ maps }) => maps.map((map) => [map.id, map])),
    );
    this.#refresh();
  }

  #refresh(): void {
    this.#disabled = this.#library.disabledMods();
    this.#themes = new Map(
      [...this.#enabled.flatMap(({ themes }) => themes), ...HOME_THEMES].map(
        (theme) => [theme.id, theme],
      ),
    );
    for (const listener of this.#listeners) listener();
  }
}

/** Nest attend que tout soit lu avant d'ouvrir. */
export async function openMods(
  library: LibraryService,
  config: Pick<Config, "modsDir" | "dataDir">,
): Promise<ModsService> {
  const mods = new ModsService(library, config);
  await mods.load();
  return mods;
}
