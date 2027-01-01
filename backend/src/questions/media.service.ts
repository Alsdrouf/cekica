import { randomUUID } from "node:crypto";

import { Injectable } from "@nestjs/common";

import { MOD_FILE, type MapTiles, type QuestionSource } from "../contract.js";
import { LibraryService } from "../library/library.service.js";
import { ModsService } from "../mods/mods.service.js";
import { drawLogo } from "./logos.js";
import { MapsService } from "./maps.service.js";
import type { Question } from "./question.js";
import { request, requestKnown } from "./request.js";

export type Media = { type: string; bytes: Buffer };
/** `answer` : quand elle dépend du tirage, comme la place du vrai logo. */
export type LoadedMedia = {
  media: string;
  answer?: string;
  tiles: MapTiles | null;
};

const MAX_BYTES = 12_000_000;
/**
 * Le début d'une bande-annonce suffit : elle se lit sans la fin. Un clip de 30 secondes
 * en haute définition tient juste dedans.
 */
const VIDEO_BYTES = 23_000_000;
const VIDEO_TIMEOUT_MS = 30_000;

/**
 * Garde les images et les extraits en mémoire, sous un nom au hasard : l'adresse
 * d'origine donnerait la réponse à qui regarde le réseau de son navigateur.
 */
@Injectable()
export class MediaService {
  readonly #library: LibraryService;
  readonly #mods: ModsService;
  readonly #maps: MapsService;
  readonly #media = new Map<string, Media>();

  constructor(library: LibraryService, mods: ModsService, maps: MapsService) {
    this.#library = library;
    this.#mods = mods;
    this.#maps = maps;
  }

  find(id: string): Media | undefined {
    return this.#media.get(id);
  }

  forget(id: string): void {
    this.#media.delete(id);
  }

  async load(question: Question): Promise<LoadedMedia> {
    const { source } = question;
    if (source.kind === "quiz") return { media: "", tiles: null };
    const [{ type, bytes, answer }, tiles] = await Promise.all([
      this.draw(question),
      // La carte doit être prête avant la manche.
      source.kind === "geo" ? this.#findMap(source.map) : null,
    ]);
    const media: string = randomUUID();
    this.#media.set(media, { type, bytes });
    return { media, tiles, ...(answer !== undefined && { answer }) };
  }

  async draw({
    source,
    in: theme,
  }: Question): Promise<Media & { answer?: string }> {
    if (source.kind === "quiz") throw new Error("Rien à montrer");
    if (source.kind !== "logo") return this.read(source);
    const svg = await (await requestKnown(source.url, "image")).text();
    const { bytes, place } = await drawLogo(svg, source.twists);
    const media: Media = { type: "image/png", bytes };
    const answer = place === null ? null : theme.choices?.[place];
    return answer ? { ...media, answer } : media;
  }

  async read(
    source: Exclude<QuestionSource, { kind: "logo" | "quiz" }>,
  ): Promise<Media> {
    if ("file" in source) {
      if (source.file.startsWith(MOD_FILE)) {
        return this.#mods.read(
          source.file,
          source.kind === "geo" ? "image" : source.kind,
        );
      }
      const file = this.#library.file(source.file);
      if (!file) throw new Error("Fichier supprimé");
      return file;
    }
    if (source.kind === "video") return readVideo(source.url);
    const response =
      source.kind === "audio"
        ? await request(await findPreview(source.track))
        : await requestKnown(source.url, "image");
    const type = response.headers.get("content-type") ?? "";
    const wanted = source.kind === "audio" ? "audio/" : "image/";
    // Un SVG peut contenir du code.
    if (!type.startsWith(wanted) || type.startsWith("image/svg")) {
      throw new Error(`Type inattendu : ${type}`);
    }
    const bytes: Buffer = Buffer.from(await response.arrayBuffer());
    if (bytes.length > MAX_BYTES) throw new Error("Fichier trop gros");
    return { type, bytes };
  }

  async #findMap(id: string): Promise<MapTiles | null> {
    const map = await this.#maps.find(id);
    if (!map) throw new Error("Carte supprimée");
    return map.tiles;
  }
}

async function readVideo(url: string): Promise<Media> {
  const response = await requestKnown(url, "video", {
    timeout: VIDEO_TIMEOUT_MS,
    headers: { Range: `bytes=0-${String(VIDEO_BYTES - 1)}` },
  });
  const type = response.headers.get("content-type") ?? "";
  if (!type.startsWith("video/")) throw new Error(`Type inattendu : ${type}`);
  // Le site a ignoré la demande et envoie tout.
  if (
    response.status !== 206 &&
    Number(response.headers.get("content-length")) > VIDEO_BYTES
  ) {
    throw new Error("Vidéo trop grosse");
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  // « video/x-m4v » n'est pas connu de tous les navigateurs.
  return { type: "video/mp4", bytes };
}

/** Les adresses des extraits Deezer expirent, il en faut une fraîche à chaque fois. */
async function findPreview(track: number): Promise<string> {
  const response = await request(
    `https://api.deezer.com/track/${String(track)}`,
  );
  const { preview } = (await response.json()) as { preview?: string };
  if (!preview) throw new Error("Pas d'extrait");
  return preview;
}
