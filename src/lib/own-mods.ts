/** Les mods qu'on fabrique, gardés dans ce navigateur et nulle part ailleurs. */
import type { Color, MediaKind, Origin } from "@api/contract";

export type Hint = { at: number; text: string };

/** Écrit comme dans un theme.json, sauf `file` : le nom du fichier dans ce navigateur. */
export type OwnItem = {
  key: string;
  answer: string;
  aliases?: string[];
  choices?: string[];
  hints?: Hint[];
  question?: string;
  detail?: string;
  year?: number;
  origin?: Origin;
  file?: string;
  url?: string;
  deezer?: number;
  title?: string;
  artist?: string;
  start?: number;
  /** Une des cartes du thème. */
  map?: string;
  x?: number;
  y?: number;
  /** Ce que cette page ne sait pas changer, comme les retouches d'un logo. */
  rest?: Record<string, unknown>;
};
export type OwnMap = {
  name: string;
  file?: string;
  url?: string;
  ratio?: number;
  near?: number;
  /** Le nom du jeu, puis les autres qu'on accepte. */
  games?: string[];
};
export type OwnTheme = {
  key: string;
  /** Son dossier. Null : tiré de son nom en écrivant le .zip. */
  folder: string | null;
  kind: MediaKind;
  name: string;
  question?: string;
  color?: Color;
  people?: boolean;
  fixedChoices?: string[];
  maps: Record<string, OwnMap>;
  items: OwnItem[];
  themes: OwnTheme[];
  rest?: Record<string, unknown>;
};
export type OwnMod = {
  key: string;
  folder: string | null;
  name: string;
  version: string;
  authors: string[];
  description: string;
  url: string;
  themes: OwnTheme[];
  /** Les traductions du .zip qu'on a ouvert. */
  locales: Record<string, unknown>;
  changedAt: number;
};

/** crypto.randomUUID n'existe pas sur une page en http, donc pas sur le Wi-Fi. */
export const newKey = (): string =>
  [...crypto.getRandomValues(new Uint8Array(12))]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

export const newMod = (name: string): OwnMod => ({
  key: newKey(),
  folder: null,
  name,
  version: "1.0.0",
  authors: [],
  description: "",
  url: "",
  themes: [],
  locales: {},
  changedAt: Date.now(),
});

export const newTheme = (kind: MediaKind, name: string): OwnTheme => ({
  key: newKey(),
  folder: null,
  kind,
  name,
  maps: {},
  items: [],
  themes: [],
});

export const countItems = (themes: readonly OwnTheme[]): number =>
  themes.reduce(
    (sum, { items, themes: inside }) => sum + items.length + countItems(inside),
    0,
  );

export const findTheme = (
  themes: readonly OwnTheme[],
  key: string,
): OwnTheme | undefined => {
  for (const theme of themes) {
    const found = theme.key === key ? theme : findTheme(theme.themes, key);
    if (found) return found;
  }
  return undefined;
};

/** Change un thème où qu'il soit. Null : il disparaît. */
export const changeTheme = (
  themes: readonly OwnTheme[],
  key: string,
  change: (theme: OwnTheme) => OwnTheme | null,
): OwnTheme[] =>
  themes.flatMap((theme) => {
    if (theme.key === key) return change(theme) ?? [];
    return { ...theme, themes: changeTheme(theme.themes, key, change) };
  });

// --- IndexedDB

const asked = <T>(request: IDBRequest<T>): Promise<T> =>
  new Promise((resolve, reject) => {
    request.onsuccess = (): void => resolve(request.result);
    request.onerror = (): void =>
      reject(request.error ?? new Error("Le navigateur ne répond pas."));
  });

let opened: Promise<IDBDatabase> | null = null;

function open(): Promise<IDBDatabase> {
  opened ??= (async (): Promise<IDBDatabase> => {
    const request = indexedDB.open("cekica-mods", 1);
    request.onupgradeneeded = (): void => {
      request.result.createObjectStore("mods", { keyPath: "key" });
      request.result.createObjectStore("files");
    };
    return asked(request);
  })().catch((): never => {
    opened = null;
    throw new Error(
      "Ce navigateur ne veut rien garder. Essaie hors navigation privée.",
    );
  });
  return opened;
}

async function ask<T>(
  name: "mods" | "files",
  mode: IDBTransactionMode,
  work: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const transaction = (await open()).transaction(name, mode);
  const result = await asked(work(transaction.objectStore(name)));
  if (mode === "readonly") return result;
  // Un disque plein ne se voit qu'ici.
  await new Promise<void>((resolve, reject) => {
    transaction.oncomplete = (): void => resolve();
    transaction.onabort = (): void =>
      reject(new Error("Il n'y a plus de place dans ce navigateur."));
  });
  return result;
}

const filesOf = (mod: string): IDBKeyRange =>
  IDBKeyRange.bound(`${mod}/`, `${mod}/\uffff`);

export const listMods = async (): Promise<OwnMod[]> =>
  (
    await ask<OwnMod[]>(
      "mods",
      "readonly",
      (store) => store.getAll() as IDBRequest<OwnMod[]>,
    )
  ).toSorted((a, b) => b.changedAt - a.changedAt);

export const saveMod = async (mod: OwnMod): Promise<void> => {
  await ask("mods", "readwrite", (store) => store.put(mod));
};

export const removeMod = async (key: string): Promise<void> => {
  await ask("mods", "readwrite", (store) => store.delete(key));
  await ask("files", "readwrite", (store) => store.delete(filesOf(key)));
};

/** Renvoie son nom, à mettre dans `file`. */
export const saveFile = async (mod: string, file: Blob): Promise<string> => {
  const name = `${mod}/${newKey()}`;
  await ask("files", "readwrite", (store) => store.put(file, name));
  return name;
};

const usedFiles = (themes: readonly OwnTheme[]): string[] =>
  themes.flatMap(({ items, maps, themes: inside }) => [
    ...items.flatMap(({ file }) => file ?? []),
    ...Object.values(maps).flatMap(({ file }) => file ?? []),
    ...usedFiles(inside),
  ]);

/** Ses fichiers, et oublie ceux dont plus aucune question ne se sert. */
export async function openFiles({
  key,
  themes,
}: OwnMod): Promise<Map<string, Blob>> {
  const range = filesOf(key);
  const names = await ask("files", "readonly", (store) =>
    store.getAllKeys(range),
  );
  const blobs = await ask<Blob[]>(
    "files",
    "readonly",
    (store) => store.getAll(range) as IDBRequest<Blob[]>,
  );
  const used = new Set(usedFiles(themes));
  const files = new Map<string, Blob>();
  for (const [index, name] of names.entries()) {
    const blob = blobs[index];
    if (typeof name !== "string" || !blob) continue;
    if (used.has(name)) files.set(name, blob);
    else await ask("files", "readwrite", (store) => store.delete(name));
  }
  return files;
}
