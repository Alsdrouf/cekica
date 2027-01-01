import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";

import { Inject, Injectable, type OnModuleDestroy } from "@nestjs/common";

import { IN_MEMORY, type Config } from "../config.js";
import type { QuestionDraft } from "../contract.js";
import { CONFIG } from "../tokens.js";

export type StoredFile = { type: string; bytes: Buffer };
export type StoredQuestion = QuestionDraft & { id: string };

const DAY_MS = 24 * 60 * 60_000;

/** Ce que l'admin ajoute, dans un seul fichier SQLite, photos et sons compris. */
@Injectable()
export class LibraryService implements OnModuleDestroy {
  readonly #db: DatabaseSync;

  constructor(@Inject(CONFIG) { dataDir }: Config) {
    if (dataDir !== IN_MEMORY) mkdirSync(dataDir, { recursive: true });
    this.#db = new DatabaseSync(
      dataDir === IN_MEMORY ? IN_MEMORY : join(dataDir, "cekica.db"),
    );
    this.#db.exec(`
      CREATE TABLE IF NOT EXISTS questions (
        id TEXT PRIMARY KEY, body TEXT NOT NULL, created_at INTEGER NOT NULL
      ) STRICT;
      CREATE TABLE IF NOT EXISTS files (
        id TEXT PRIMARY KEY, type TEXT NOT NULL, bytes BLOB NOT NULL,
        created_at INTEGER NOT NULL
      ) STRICT;
      CREATE TABLE IF NOT EXISTS hidden (id TEXT PRIMARY KEY) STRICT;
      CREATE TABLE IF NOT EXISTS disabled_mods (id TEXT PRIMARY KEY) STRICT;
      CREATE TABLE IF NOT EXISTS sessions (
        hash TEXT PRIMARY KEY, expires_at INTEGER NOT NULL
      ) STRICT;
      CREATE TABLE IF NOT EXISTS notes (
        name TEXT PRIMARY KEY, value TEXT NOT NULL
      ) STRICT;
    `);
    // Envoyés sans que la question soit enregistrée ensuite.
    this.#dropLostFiles(Date.now() - DAY_MS);
  }

  onModuleDestroy(): void {
    this.#db.close();
  }

  // --- Questions

  questions(): StoredQuestion[] {
    return this.#db
      .prepare("SELECT id, body FROM questions ORDER BY created_at DESC")
      .all()
      .map(({ id, body }) => ({
        ...(JSON.parse(String(body)) as QuestionDraft),
        id: String(id),
      }));
  }

  add(draft: QuestionDraft): string {
    const id = randomUUID();
    this.#db
      .prepare("INSERT INTO questions (id, body, created_at) VALUES (?, ?, ?)")
      .run(id, JSON.stringify(draft), Date.now());
    return id;
  }

  /** Faux si elle n'existe plus. */
  replace(id: string, draft: QuestionDraft): boolean {
    const { changes } = this.#db
      .prepare("UPDATE questions SET body = ? WHERE id = ?")
      .run(JSON.stringify(draft), id);
    this.#dropLostFiles(Date.now() - DAY_MS);
    return Number(changes) > 0;
  }

  remove(id: string): boolean {
    const { changes } = this.#db
      .prepare("DELETE FROM questions WHERE id = ?")
      .run(id);
    this.#db.prepare("DELETE FROM hidden WHERE id = ?").run(id);
    this.#dropLostFiles(Date.now() - DAY_MS);
    return Number(changes) > 0;
  }

  hidden(): Set<string> {
    return new Set(
      this.#db
        .prepare("SELECT id FROM hidden")
        .all()
        .map(({ id }) => String(id)),
    );
  }

  hide(id: string, isHidden: boolean): void {
    this.#db
      .prepare(
        isHidden
          ? "INSERT OR IGNORE INTO hidden (id) VALUES (?)"
          : "DELETE FROM hidden WHERE id = ?",
      )
      .run(id);
  }

  // --- Mods

  /** Ceux que l'admin a coupés. Un nouveau mod est donc allumé. */
  disabledMods(): Set<string> {
    return new Set(
      this.#db
        .prepare("SELECT id FROM disabled_mods")
        .all()
        .map(({ id }) => String(id)),
    );
  }

  enableMod(id: string, isEnabled: boolean): void {
    this.#db
      .prepare(
        isEnabled
          ? "DELETE FROM disabled_mods WHERE id = ?"
          : "INSERT OR IGNORE INTO disabled_mods (id) VALUES (?)",
      )
      .run(id);
  }

  // --- Fichiers

  file(id: string): StoredFile | undefined {
    const row = this.#db
      .prepare("SELECT type, bytes FROM files WHERE id = ?")
      .get(id);
    return (
      row && {
        type: String(row["type"]),
        bytes: Buffer.from(row["bytes"] as Uint8Array),
      }
    );
  }

  /** Une carte envoyée par l'admin, si une question s'en sert encore. */
  map(id: string): Buffer | undefined {
    const isUsed = this.#db
      .prepare(
        "SELECT 1 FROM questions WHERE json_extract(body, '$.source.map') = ?",
      )
      .get(id);
    return isUsed && this.file(id)?.bytes;
  }

  saveFile({ type, bytes }: StoredFile): string {
    const id = randomUUID();
    this.#db
      .prepare(
        "INSERT INTO files (id, type, bytes, created_at) VALUES (?, ?, ?, ?)",
      )
      .run(id, type, bytes, Date.now());
    return id;
  }

  #dropLostFiles(before: number): void {
    this.#db
      .prepare(
        `DELETE FROM files WHERE created_at < ? AND id NOT IN (
           SELECT json_extract(body, '$.source.file') FROM questions
           WHERE json_extract(body, '$.source.file') IS NOT NULL
         ) AND id NOT IN (
           SELECT json_extract(body, '$.source.map') FROM questions
           WHERE json_extract(body, '$.source.map') IS NOT NULL
         )`,
      )
      .run(before);
  }

  // --- Accès admin

  note(name: string): string | undefined {
    const row = this.#db
      .prepare("SELECT value FROM notes WHERE name = ?")
      .get(name);
    return row && String(row["value"]);
  }

  saveNote(name: string, value: string): void {
    this.#db
      .prepare("INSERT OR REPLACE INTO notes (name, value) VALUES (?, ?)")
      .run(name, value);
  }

  openSession(hash: string, expiresAt: number): void {
    this.#db
      .prepare("DELETE FROM sessions WHERE expires_at < ?")
      .run(Date.now());
    this.#db
      .prepare("INSERT INTO sessions (hash, expires_at) VALUES (?, ?)")
      .run(hash, expiresAt);
  }

  hasSession(hash: string): boolean {
    return (
      this.#db
        .prepare("SELECT 1 FROM sessions WHERE hash = ? AND expires_at > ?")
        .get(hash, Date.now()) !== undefined
    );
  }

  closeSession(hash: string): void {
    this.#db.prepare("DELETE FROM sessions WHERE hash = ?").run(hash);
  }
}
