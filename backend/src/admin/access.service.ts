import {
  createHash,
  randomBytes,
  randomInt,
  timingSafeEqual,
} from "node:crypto";

import { Inject, Injectable, Logger } from "@nestjs/common";

import type { Config } from "../config.js";
import { LibraryService } from "../library/library.service.js";
import { CONFIG } from "../tokens.js";

export const SESSION_MS = 30 * 24 * 60 * 60_000;
const MAX_FAILURES = 10;
const FAILURES_FOR_MS = 5 * 60_000;
/** Sans voyelles, pour ne pas écrire de mots, ni lettres qui se ressemblent. */
const LETTERS = "bcdfghjkmnpqrstvwxz";

const sha256 = (text: string): string =>
  createHash("sha256").update(text).digest("hex");

/** « bcdf-ghjk-mnpq » */
const randomCode = (): string =>
  Array.from({ length: 3 }, () =>
    Array.from({ length: 4 }, () => LETTERS[randomInt(LETTERS.length)]).join(
      "",
    ),
  ).join("-");

/** Un seul code pour l'admin, et des sessions qui survivent au redémarrage. */
@Injectable()
export class AccessService {
  readonly #library: LibraryService;
  readonly #code: string;
  #failures: number[] = [];

  constructor(library: LibraryService, @Inject(CONFIG) { adminCode }: Config) {
    this.#library = library;
    if (adminCode !== null) {
      this.#code = adminCode;
      return;
    }
    const saved = library.note("admin_code") ?? randomCode();
    library.saveNote("admin_code", saved);
    this.#code = saved;
    new Logger("Admin").log(`Code pour ajouter des questions : ${saved}`);
  }

  /** Le jeton de session, ou pourquoi il n'y en a pas. */
  signIn(typed: string): { token: string } | "wrong" | "wait" {
    const now = Date.now();
    this.#failures = this.#failures.filter((at) => now - at < FAILURES_FOR_MS);
    if (this.#failures.length >= MAX_FAILURES) return "wait";
    // Des empreintes de même longueur, comparées sans que la durée ne dise rien.
    const isRight = timingSafeEqual(
      Buffer.from(sha256(typed.trim())),
      Buffer.from(sha256(this.#code)),
    );
    if (!isRight) {
      this.#failures.push(now);
      return "wrong";
    }
    const token = randomBytes(32).toString("base64url");
    this.#library.openSession(this.#hash(token), now + SESSION_MS);
    return { token };
  }

  isOpen(token: string | undefined): boolean {
    return token !== undefined && this.#library.hasSession(this.#hash(token));
  }

  signOut(token: string | undefined): void {
    if (token !== undefined) this.#library.closeSession(this.#hash(token));
  }

  /** Avec le code dedans : le changer ferme toutes les sessions. */
  #hash(token: string): string {
    return sha256(`${token}:${this.#code}`);
  }
}
