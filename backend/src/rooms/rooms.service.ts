import { randomInt } from "node:crypto";

import { Injectable, type OnModuleDestroy } from "@nestjs/common";

import { CODE_LENGTH } from "../contract.js";
import { MediaService } from "../questions/media.service.js";
import { QuestionsService } from "../questions/questions.service.js";
import { Room } from "./room.js";

/** Sans voyelles, pour ne pas écrire de mots, ni lettres qui se ressemblent. */
const LETTERS = "BCDFGHJKLMNPQRSTVWXZ";
const MAX_ROOMS = 500;
const KEEP_EMPTY_MS = 10 * 60_000;
const CLEAN_EVERY_MS = 60_000;

/** Les parties en cours. Elles ne vivent qu'en mémoire. */
@Injectable()
export class RoomsService implements OnModuleDestroy {
  readonly #questions: QuestionsService;
  readonly #media: MediaService;
  readonly #rooms = new Map<string, Room>();
  readonly #cleaning: NodeJS.Timeout = setInterval((): void => {
    this.#clean();
  }, CLEAN_EVERY_MS);

  constructor(questions: QuestionsService, media: MediaService) {
    this.#questions = questions;
    this.#media = media;
    questions.onChange((): void => {
      for (const room of this.#rooms.values()) room.updateThemes();
    });
  }

  find(code: string): Room | undefined {
    return this.#rooms.get(code);
  }

  findByHostKey(key: string): Room | undefined {
    return this.#rooms.values().find(({ hostKey }) => hostKey === key);
  }

  /** Null quand il y en a déjà trop. */
  create(): Room | null {
    if (this.#rooms.size >= MAX_ROOMS) return null;
    let code: string;
    do {
      code = Array.from(
        { length: CODE_LENGTH },
        () => LETTERS[randomInt(LETTERS.length)],
      ).join("");
    } while (this.#rooms.has(code));
    const room = new Room(code, this.#questions, this.#media);
    this.#rooms.set(code, room);
    return room;
  }

  onModuleDestroy(): void {
    clearInterval(this.#cleaning);
    for (const room of this.#rooms.values()) room.close();
  }

  #clean(): void {
    for (const [code, room] of this.#rooms) {
      if (room.emptySince === null) continue;
      if (Date.now() - room.emptySince < KEEP_EMPTY_MS) continue;
      room.close();
      this.#rooms.delete(code);
    }
  }
}
