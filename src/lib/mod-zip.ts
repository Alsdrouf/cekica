/** Un mod fabriqué ici, vers un .zip que l'admin installe, et l'inverse. */
import {
  COLORS,
  KINDS,
  MOD_FOLDERS,
  ORIGINS,
  type MediaKind,
} from "@api/contract";
import { strFromU8, strToU8, unzipSync, zipSync, type Zippable } from "fflate";

import {
  newKey,
  newMod,
  newTheme,
  saveFile,
  saveMod,
  type OwnItem,
  type OwnMap,
  type OwnMod,
  type OwnTheme,
} from "@/lib/own-mods";

const TYPES: Readonly<Record<string, string>> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  webp: "image/webp",
  avif: "image/avif",
  wav: "audio/wav",
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
  ogg: "audio/ogg",
  flac: "audio/flac",
  mp4: "video/mp4",
  webm: "video/webm",
};
const endingOf = ({ type }: Blob): string =>
  Object.entries(TYPES).find(([, name]) => name === type)?.[0] ?? "bin";
const typeOf = (path: string): string =>
  TYPES[path.split(".").at(-1)?.toLowerCase() ?? ""] ?? "";

/** « Jeux vidéo ! » devient « jeux-video », comme sur le serveur. */
const slugOf = (name: string): string =>
  name
    .normalize("NFD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);

/** Le premier nom libre, qui n'est alors plus libre. */
function take(wanted: string, taken: Set<string>): string {
  let name = wanted;
  for (let number = 2; taken.has(name); number++) {
    name = `${wanted}-${String(number)}`;
  }
  taken.add(name);
  return name;
}

/** Sans les champs vides, que le jeu refuserait. */
const filled = (fields: object): object =>
  Object.fromEntries(
    Object.entries(fields).filter(
      ([, value]: [string, unknown]) =>
        value !== undefined &&
        value !== "" &&
        value !== false &&
        !(Array.isArray(value) && value.length === 0),
    ),
  );

export const fileNameOf = ({ folder, name }: OwnMod): string =>
  folder ?? (slugOf(name) || "mon-mod");

/** `read` : un fichier gardé dans ce navigateur. */
export async function toZip(
  mod: OwnMod,
  read: (name: string) => Blob | undefined,
): Promise<Blob> {
  const home = fileNameOf(mod);
  const zip: Zippable = {};
  const json = (path: string, value: object): void => {
    zip[`${home}/${path}`] = strToU8(`${JSON.stringify(value, null, 2)}\n`);
  };
  const { name, version, authors, url, description } = mod;
  json("mod.json", {
    format: 1,
    name,
    version: version.trim() || "1.0.0",
    ...filled({ authors, url: url.trim(), description: description.trim() }),
  });
  for (const [language, words] of Object.entries(mod.locales)) {
    if (words) json(`locales/${language}.json`, words);
  }

  async function write(
    themes: readonly OwnTheme[],
    parent: string,
  ): Promise<void> {
    const folders = new Set<string>();
    for (const [order, theme] of themes.entries()) {
      const wanted = theme.folder ?? (slugOf(theme.name) || "theme");
      const folder = `${parent}/${take(wanted, folders)}`;
      const files = new Set<string>();
      const keep = async (
        file: string,
        wantedName: string,
      ): Promise<string | undefined> => {
        const blob = read(file);
        if (!blob) return undefined;
        const ending = endingOf(blob);
        const path = `${take(slugOf(wantedName) || "fichier", files)}.${ending}`;
        // Une photo, un son ou une vidéo ne se compresse pas plus.
        zip[`${home}/${folder}/${path}`] = [
          new Uint8Array(await blob.arrayBuffer()),
          { level: 0 },
        ];
        return path;
      };

      const used = new Set(theme.items.map(({ map }) => map));
      const maps: Record<string, object> = {};
      for (const [id, map] of Object.entries(theme.maps)) {
        if (!used.has(id)) continue;
        const file =
          map.file === undefined
            ? undefined
            : await keep(map.file, `carte ${map.name}`);
        maps[id] = filled({ ...map, file });
      }
      const items: object[] = [];
      for (const { rest, ...item } of theme.items) {
        // Une photo ajoutée avec les autres, et pas encore nommée.
        if (item.answer.trim() === "") continue;
        const file =
          item.file === undefined
            ? undefined
            : await keep(item.file, item.answer);
        items.push({ ...rest, ...filled({ ...item, key: undefined, file }) });
      }
      const { question, color, people, fixedChoices } = theme;
      json(`${folder}/theme.json`, {
        ...theme.rest,
        name: theme.name.trim() || "Sans nom",
        order,
        ...filled({ question: question?.trim(), color, people, fixedChoices }),
        ...(Object.keys(maps).length > 0 && { maps }),
        items,
      });
      await write(theme.themes, folder);
    }
  }
  for (const kind of KINDS) {
    await write(
      mod.themes.filter((theme) => theme.kind === kind),
      MOD_FOLDERS[kind],
    );
  }
  return new Blob([zipSync(zip, { level: 6 })], {
    type: "application/zip",
  });
}

// --- Dans l'autre sens

type Fields = Record<string, unknown>;
const isFields = (value: unknown): value is Fields =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const text = (value: unknown): string | undefined =>
  typeof value === "string" && value !== "" ? value : undefined;
const number = (value: unknown): number | undefined =>
  typeof value === "number" ? value : undefined;
const textList = (value: unknown): string[] | undefined =>
  Array.isArray(value)
    ? value.filter((one) => typeof one === "string")
    : undefined;
/** Sans les champs absents, que `exactOptionalPropertyTypes` refuse. */
const known = <T extends object>(
  fields: T,
): { [K in keyof T]?: Exclude<T[K], undefined> } =>
  Object.fromEntries(
    Object.entries(fields).filter(([, value]) => value !== undefined),
  ) as { [K in keyof T]?: Exclude<T[K], undefined> };

/** Les champs d'une question que cette page sait changer. */
const KNOWN: ReadonlySet<string> = new Set([
  "answer",
  "aliases",
  "choices",
  "hints",
  "question",
  "detail",
  "year",
  "origin",
  "file",
  "url",
  "deezer",
  "title",
  "artist",
  "start",
  "map",
  "x",
  "y",
]);

/** Lit le .zip, garde ses fichiers ici, et renvoie le mod prêt à changer. */
export async function fromZip(zip: Blob): Promise<OwnMod> {
  let content: Record<string, Uint8Array>;
  try {
    content = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  } catch {
    throw new Error("Ce fichier n'est pas un .zip.");
  }
  const about = Object.keys(content)
    .filter((path) => /^(?:[^/]+\/)?mod\.json$/.test(path))
    .sort((a, b) => a.length - b.length)[0];
  if (about === undefined) {
    throw new Error("Il n'y a pas de mod.json dans ce .zip.");
  }
  const home = about.slice(0, -"mod.json".length);
  const json = (path: string): Fields => {
    const bytes = content[home + path];
    let value: unknown;
    try {
      value = bytes && JSON.parse(strFromU8(bytes).replace(/^\uFEFF/, ""));
    } catch {
      value = null;
    }
    return isFields(value) ? value : {};
  };

  const fields = json("mod.json");
  const mod: OwnMod = {
    ...newMod(text(fields["name"]) ?? "Mod"),
    folder: home.slice(0, -1) || null,
    version: text(fields["version"]) ?? "1.0.0",
    authors: textList(fields["authors"]) ?? [],
    description: text(fields["description"]) ?? "",
    url: text(fields["url"]) ?? "",
    locales: Object.fromEntries(
      ["fr", "en"]
        .filter((language) => content[`${home}locales/${language}.json`])
        .map((language) => [language, json(`locales/${language}.json`)]),
    ),
  };

  /** Un fichier rangé à côté de theme.json. */
  async function keep(
    folder: string,
    path: unknown,
  ): Promise<string | undefined> {
    const name = text(path)?.replace(/^\.\//, "");
    const bytes = name && content[`${home}${folder}/${name}`];
    if (!name || !bytes) return undefined;
    return saveFile(
      mod.key,
      new Blob([bytes as Uint8Array<ArrayBuffer>], { type: typeOf(name) }),
    );
  }

  async function readItem(
    raw: unknown,
    folder: string,
    maps: Record<string, OwnMap>,
  ): Promise<OwnItem | null> {
    if (!isFields(raw)) return null;
    const { answer, aliases, choices, hints, question, detail, year } = raw;
    const { origin, file, url, deezer, title, artist } = raw;
    const { start, map, x, y } = raw;
    const rest = Object.fromEntries(
      Object.entries(raw).filter(([name]) => !KNOWN.has(name)),
    );
    const name = text(answer);
    if (name === undefined) return null;
    return {
      key: newKey(),
      answer: name,
      ...known({
        aliases: textList(aliases),
        choices: textList(choices),
        hints: Array.isArray(hints)
          ? hints.flatMap((hint: unknown) =>
              isFields(hint) &&
              typeof hint["at"] === "number" &&
              typeof hint["text"] === "string"
                ? [{ at: hint["at"], text: hint["text"] }]
                : [],
            )
          : undefined,
        question: text(question),
        detail: text(detail),
        year: number(year),
        origin: ORIGINS.find((one) => one === origin),
        file: await keep(folder, file),
        url: text(url),
        deezer: number(deezer),
        title: text(title),
        artist: text(artist),
        start: number(start),
        // « map » est inutile quand le thème n'a qu'une carte.
        map: text(map) ?? Object.keys(maps)[0],
        x: number(x),
        y: number(y),
      }),
      rest,
    };
  }

  async function readTheme(
    raw: Fields,
    kind: MediaKind,
    folder: string,
    slug: string | null,
    inherited: Record<string, OwnMap>,
  ): Promise<OwnTheme> {
    const { name, question, color, people, fixedChoices, maps, ...rest } = raw;
    const { items, themes, ...others } = rest;
    const own: Record<string, OwnMap> = { ...inherited };
    for (const [id, map] of Object.entries(isFields(maps) ? maps : {})) {
      if (!isFields(map)) continue;
      own[id] = {
        name: text(map["name"]) ?? id,
        ...known({
          file: await keep(folder, map["file"]),
          url: text(map["url"]),
          ratio: number(map["ratio"]),
          near: number(map["near"]),
          games: textList(map["games"]),
        }),
      };
    }
    const theme: OwnTheme = {
      ...newTheme(kind, text(name) ?? "Sans nom"),
      folder: slug,
      ...known({
        question: text(question),
        color: COLORS.find((one) => one === color),
        people: people === true ? true : undefined,
        fixedChoices: textList(fixedChoices),
      }),
      maps: own,
      rest: others,
    };
    for (const item of Array.isArray(items) ? items : []) {
      const read = await readItem(item, folder, own);
      if (read) theme.items.push(read);
    }
    for (const inside of Array.isArray(themes) ? themes : []) {
      if (!isFields(inside)) continue;
      theme.themes.push(await readTheme(inside, kind, folder, null, own));
    }
    theme.themes.push(...(await readFolders(folder, kind, own)));
    return theme;
  }

  /** Les dossiers qui ont un theme.json, dans l'ordre choisi. */
  async function readFolders(
    parent: string,
    kind: MediaKind,
    maps: Record<string, OwnMap>,
  ): Promise<OwnTheme[]> {
    const start = `${home}${parent}/`;
    const found = Object.keys(content)
      .filter((path) => path.startsWith(start))
      .map((path) => path.slice(start.length))
      .filter((path) => /^[^/._][^/]*\/theme\.json$/.test(path))
      .map((path) => {
        const slug = path.slice(0, -"/theme.json".length);
        return { slug, raw: json(`${parent}/${path}`) };
      })
      .sort(
        (a, b) =>
          (number(a.raw["order"]) ?? 1e9) - (number(b.raw["order"]) ?? 1e9),
      );
    const themes: OwnTheme[] = [];
    for (const { slug, raw } of found) {
      themes.push(await readTheme(raw, kind, `${parent}/${slug}`, slug, maps));
    }
    return themes;
  }

  for (const kind of KINDS) {
    mod.themes.push(...(await readFolders(MOD_FOLDERS[kind], kind, {})));
  }
  await saveMod(mod);
  return mod;
}
