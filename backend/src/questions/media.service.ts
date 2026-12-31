import { randomUUID } from "node:crypto";

import { Injectable } from "@nestjs/common";

import type { QuestionSource } from "../contract.js";
import { LibraryService } from "../library/library.service.js";
import type { Question } from "./question.js";

export type Media = { type: string; bytes: Buffer };

const HEADERS = { "User-Agent": "CekicaPartyGame/1.0" };
const TIMEOUT_MS = 8000;
const MAX_BYTES = 12_000_000;

/**
 * Garde les images et les extraits en mémoire, sous un nom au hasard : l'adresse
 * d'origine donnerait la réponse à qui regarde le réseau de son navigateur.
 */
@Injectable()
export class MediaService {
  readonly #library: LibraryService;
  readonly #media = new Map<string, Media>();

  constructor(library: LibraryService) {
    this.#library = library;
  }

  find(id: string): Media | undefined {
    return this.#media.get(id);
  }

  forget(id: string): void {
    this.#media.delete(id);
  }

  async load({ source }: Pick<Question, "source">): Promise<string> {
    const media = await this.read(source);
    const id: string = randomUUID();
    this.#media.set(id, media);
    return id;
  }

  async read(source: QuestionSource): Promise<Media> {
    if ("file" in source) {
      const file = this.#library.file(source.file);
      if (!file) throw new Error("Fichier supprimé");
      return file;
    }
    const url =
      source.kind === "image" ? source.url : await findPreview(source.track);
    const response = await request(url);
    const type = response.headers.get("content-type") ?? "";
    if (!type.startsWith(`${source.kind}/`)) {
      throw new Error(`Type inattendu : ${type}`);
    }
    const bytes: Buffer = Buffer.from(await response.arrayBuffer());
    if (bytes.length > MAX_BYTES) throw new Error("Fichier trop gros");
    return { type, bytes };
  }
}

export async function request(url: string): Promise<Response> {
  const response = await fetch(url, {
    headers: HEADERS,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`Réponse ${String(response.status)}`);
  return response;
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
