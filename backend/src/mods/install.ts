import { randomUUID } from "node:crypto";
import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

import { unzipSync } from "fflate";

import { slugOf } from "./loader.js";

const MAX_FILES = 5000;
/** Une fois ouvert. Un petit zip peut cacher des gigaoctets de zéros. */
const MAX_BYTES = 400_000_000;
/** Tout le reste est laissé dans le zip : un mod ne contient pas de code. */
const KEPT =
  /\.(?:json|png|jpe?g|gif|webp|avif|mp3|m4a|ogg|flac|wav|mp4|webm)$/i;

/** Les fichiers du mod, depuis son dossier. */
type Unpacked = { folder: string | null; files: Map<string, Uint8Array> };

/** Pas de « .. », de chemin absolu, de disque Windows, ni de fichier caché. */
const isSafe = (path: string): boolean =>
  path.length <= 300 &&
  !/[:\\\p{Cc}]/u.test(path) &&
  path.split("/").every((part) => part !== "" && !/^[.\s]|[.\s]$/.test(part));

export function unpack(bytes: Uint8Array): Unpacked {
  let count = 0;
  let size = 0;
  let found: Record<string, Uint8Array>;
  try {
    found = unzipSync(bytes, {
      filter: ({ name, originalSize }) => {
        if (!KEPT.test(name) || !isSafe(name)) return false;
        count += 1;
        size += originalSize;
        if (count > MAX_FILES || size > MAX_BYTES) throw new TooBig();
        return true;
      },
    });
  } catch (error) {
    if (error instanceof TooBig) {
      throw new Error("Ce mod est trop gros une fois ouvert.", {
        cause: error,
      });
    }
    throw new Error("Ce fichier n'est pas un .zip.", { cause: error });
  }
  // À la racine du zip, ou dans un seul dossier.
  const about = Object.keys(found)
    .filter((path) => /^(?:[^/]+\/)?mod\.json$/.test(path))
    .sort((a, b) => a.length - b.length)[0];
  if (about === undefined)
    throw new Error("Il n'y a pas de mod.json dans ce .zip.");
  const home = about.slice(0, -"mod.json".length);
  return {
    folder: home === "" ? null : home.slice(0, -1),
    files: new Map(
      Object.entries(found)
        .filter(([path]) => path.startsWith(home))
        .map(([path, content]) => [path.slice(home.length), content]),
    ),
  };
}

class TooBig extends Error {}

/** Le nom du dossier, ou celui du mod si le zip n'en a pas. */
export function idOf({ folder, files }: Unpacked): string {
  if (folder !== null) return slugOf(folder);
  const about: unknown = JSON.parse(
    Buffer.from(files.get("mod.json") ?? []).toString("utf8"),
  );
  const name =
    typeof about === "object" && about !== null && "name" in about
      ? about.name
      : null;
  return slugOf(typeof name === "string" ? name : "mod");
}

/** Écrit tout à côté, le fait vérifier, puis remplace l'ancien d'un coup. */
export async function install(
  home: string,
  id: string,
  files: Unpacked["files"],
  check: (folder: string) => Promise<void>,
): Promise<void> {
  // Même nom de dossier à la fin, car le mod en tire son identifiant.
  const draft = join(home, `.${randomUUID()}`);
  const inside = join(draft, id);
  try {
    for (const [path, content] of files) {
      const place = join(inside, ...path.split("/"));
      await mkdir(dirname(place), { recursive: true });
      await writeFile(place, content);
    }
    await check(inside);
    await rm(join(home, id), { recursive: true, force: true });
    await rename(inside, join(home, id));
  } finally {
    await rm(draft, { recursive: true, force: true });
  }
}
