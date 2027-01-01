import { open, realpath } from "node:fs/promises";
import { join, sep } from "node:path";

/** Un fichier d'un mod : son chemin, toujours lu depuis le dossier de son thème. */
export type ModFile = { home: string; path: string };
export type FileKind = "image" | "audio" | "video";

const HEAD = 16;
const MAX_BYTES: Readonly<Record<FileKind, number>> = {
  image: 12_000_000,
  audio: 20_000_000,
  video: 60_000_000,
};

/**
 * Le vrai chemin du fichier, s'il est bien dans ce dossier. Un mod peut venir de n'importe
 * qui : pas d'adresse, pas de « .. », pas de chemin absolu, et pas de lien qui en sort.
 */
export async function locate({ home, path }: ModFile): Promise<string> {
  const parts = path.replace(/^\.\//, "").split("/");
  // « : » sert aux adresses, aux disques et aux flux cachés de Windows.
  if (
    /[:\\\0]/.test(path) ||
    parts.some((part) => part === "" || part.startsWith("."))
  ) {
    throw new Error(
      `« ${path} » est refusé : il faut un chemin dans le dossier du thème`,
    );
  }
  const root = await realpath(home);
  const found = await realpath(join(root, ...parts)).catch((): never => {
    throw new Error(`« ${path} » est introuvable`);
  });
  if (!found.startsWith(root + sep)) {
    throw new Error(`« ${path} » sort du dossier du thème`);
  }
  return found;
}

/** Ce que le fichier contient vraiment, quel que soit son nom. Null si le jeu ne le lit pas. */
export function readType(bytes: Buffer): string | null {
  const text = (from: number, to: number): string =>
    bytes.toString("latin1", from, to);
  const hex = bytes.toString("hex", 0, 8);
  if (hex.startsWith("ffd8ff")) return "image/jpeg";
  if (hex === "89504e470d0a1a0a") return "image/png";
  if (text(0, 4) === "GIF8") return "image/gif";
  if (text(0, 4) === "RIFF") {
    if (text(8, 12) === "WEBP") return "image/webp";
    if (text(8, 12) === "WAVE") return "audio/wav";
  }
  if (text(4, 8) === "ftyp") {
    const brand = text(8, 12);
    if (brand === "avif") return "image/avif";
    return brand.startsWith("M4A") ? "audio/mp4" : "video/mp4";
  }
  if (hex.startsWith("1a45dfa3")) return "video/webm";
  if (text(0, 4) === "OggS") return "audio/ogg";
  if (text(0, 4) === "fLaC") return "audio/flac";
  // Le son d'un MP3 commence par onze bits à 1, et le dernier cas exclut l'AAC brut.
  const [first = 0, second = 0] = bytes;
  const isMp3 =
    text(0, 3) === "ID3" ||
    (first === 0xff && (second & 0xe0) === 0xe0 && (second & 0x06) !== 0);
  return isMp3 ? "audio/mpeg" : null;
}

async function use<T>(
  file: ModFile,
  kind: FileKind,
  read: (bytes: () => Promise<Buffer>, type: string) => Promise<T>,
): Promise<T> {
  const handle = await open(await locate(file));
  try {
    const stats = await handle.stat();
    if (!stats.isFile())
      throw new Error(`« ${file.path} » n'est pas un fichier`);
    if (stats.size > MAX_BYTES[kind]) {
      throw new Error(
        `« ${file.path} » dépasse ${String(MAX_BYTES[kind] / 1_000_000)} Mo`,
      );
    }
    const head = Buffer.alloc(HEAD);
    await handle.read(head, 0, HEAD, 0);
    const type = readType(head);
    if (!type?.startsWith(`${kind}/`)) {
      const names = { image: "une image", audio: "un son", video: "une vidéo" };
      throw new Error(
        `« ${file.path} » n'est pas ${names[kind]} que le jeu sait lire`,
      );
    }
    return await read(() => handle.readFile(), type);
  } finally {
    await handle.close();
  }
}

/** Ne lit que le début, pour dire tout de suite si le fichier convient. */
export const checkFile = (file: ModFile, kind: FileKind): Promise<void> =>
  use(file, kind, () => Promise.resolve());

/** Tout est vérifié à nouveau : le fichier a pu changer depuis le chargement. */
export const readModFile = (
  file: ModFile,
  kind: FileKind,
): Promise<{ type: string; bytes: Buffer }> =>
  use(file, kind, async (bytes, type) => ({ type, bytes: await bytes() }));
