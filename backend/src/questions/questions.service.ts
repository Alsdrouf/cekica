import { createHash, randomInt } from "node:crypto";
import { readFileSync } from "node:fs";

import { Injectable } from "@nestjs/common";

import {
  ORIGINS,
  PACK_IDS,
  THEME_IDS,
  THEMES,
  type AdminQuestion,
  type CatalogEntry,
  type Origin,
  type PackId,
  type Settings,
} from "../contract.js";
import {
  LibraryService,
  type StoredQuestion,
} from "../library/library.service.js";
import type { PackedQuestion, Question } from "./question.js";
import { normalize } from "./text.js";

export function shuffle<T>(items: readonly T[]): T[] {
  const shuffled: T[] = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j: number = randomInt(i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j] as T, shuffled[i] as T];
  }
  return shuffled;
}

/** « Rocky III » et « Rocky », ou deux GTA, ne vont pas ensemble dans les choix. */
type Named = Pick<Question, "answer" | "aliases">;

function areAlike(a: Named, b: Named): boolean {
  const names = ({ answer, aliases }: Named): string[] =>
    [answer, ...aliases].map(normalize);
  return names(a).some((x): boolean =>
    names(b).some(
      (y): boolean => x === y || x.startsWith(`${y} `) || y.startsWith(`${x} `),
    ),
  );
}

/** Le même tant que l'image ou l'extrait ne change pas, même si la liste est refaite. */
function builtInId({ pack, source }: PackedQuestion): string {
  const origin = "url" in source ? source.url : JSON.stringify(source);
  return createHash("sha256")
    .update(`${pack} ${origin}`)
    .digest("base64url")
    .slice(0, 16);
}

const readPacks = (): Question[] =>
  (
    JSON.parse(
      // Le même chemin depuis src/ et dist/src/, car npm lance tout depuis backend/.
      readFileSync("data/packs.json", "utf8"),
    ) as PackedQuestion[]
  ).map((question) => ({
    ...question,
    id: builtInId(question),
    wrong: [],
    prompt: null,
  }));

const fromLibrary = (stored: StoredQuestion): Question => ({
  ...stored,
  pack: THEMES[stored.theme].pack,
  group: stored.theme,
});

/** Les questions des packs et celles de l'admin. */
@Injectable()
export class QuestionsService {
  readonly #library: LibraryService;
  readonly #packs: readonly Question[] = readPacks();
  readonly #listeners = new Set<() => void>();
  #custom: Question[] = [];
  #hidden: ReadonlySet<string> = new Set();
  /** Celles qui peuvent tomber. */
  #all: Question[] = [];
  #catalog: CatalogEntry[] = [];

  constructor(library: LibraryService) {
    this.#library = library;
    this.refresh();
  }

  get catalog(): CatalogEntry[] {
    return this.#catalog;
  }

  onChange(listener: () => void): void {
    this.#listeners.add(listener);
  }

  /** À appeler quand l'admin a changé quelque chose. */
  refresh(): void {
    this.#custom = this.#library.questions().map(fromLibrary);
    this.#hidden = this.#library.hidden();
    this.#all = [...this.#custom, ...this.#packs].filter(
      ({ id }) => !this.#hidden.has(id),
    );
    this.#catalog = THEME_IDS.flatMap((theme) =>
      ORIGINS.map((origin): CatalogEntry => ({
        theme,
        origin,
        count: this.#all.filter(
          (question) => question.theme === theme && question.origin === origin,
        ).length,
      })),
    );
    for (const listener of this.#listeners) listener();
  }

  /** Tout, pour la page d'admin : ce qu'il a ajouté d'abord. */
  list(): AdminQuestion[] {
    const show =
      (isCustom: boolean) =>
      ({
        id,
        theme,
        origin,
        answer,
        aliases,
        wrong,
        prompt,
        source,
      }: Question): AdminQuestion => ({
        id,
        theme,
        origin,
        answer,
        aliases,
        wrong,
        prompt,
        source,
        isCustom,
        isHidden: this.#hidden.has(id),
      });
    return [...this.#custom.map(show(true)), ...this.#packs.map(show(false))];
  }

  /**
   * Toutes les questions que ces réglages laissent, un pack après l'autre pour varier.
   * Celles déjà vues viennent à la fin.
   */
  deal(
    { themes, origins }: Pick<Settings, "themes" | "origins">,
    seen: ReadonlySet<string>,
  ): Question[] {
    const allowed: Question[] = this.#all.filter(
      ({ theme, origin }) => themes.includes(theme) && origins.includes(origin),
    );
    const piles: Question[][] = shuffle(PACK_IDS).map(
      (pack: PackId): Question[] => {
        const pile: Question[] = shuffle(
          allowed.filter((question) => question.pack === pack),
        );
        return [
          ...pile.filter(({ id }) => !seen.has(id)),
          ...pile.filter(({ id }) => seen.has(id)),
        ];
      },
    );
    const longest: number = Math.max(...piles.map((pile) => pile.length));
    return Array.from({ length: longest }, (_, index) =>
      piles.flatMap((pile) => pile[index] ?? []),
    ).flat();
  }

  /**
   * La bonne réponse et trois mauvaises, mélangées. Une seule star américaine parmi des
   * Français se devinerait : on cherche d'abord au plus près.
   */
  choices(question: Question, origins: readonly Origin[]): string[] {
    const others: Question[] = shuffle(
      this.#all.filter((other) => other.pack === question.pack),
    );
    const wrong: Named[] = [];
    for (const other of [
      ...shuffle(question.wrong).map((answer) => ({ answer, aliases: [] })),
      ...others.filter(
        ({ group, origin }) =>
          group === question.group && origin === question.origin,
      ),
      ...others.filter(
        ({ group, origin }) =>
          group === question.group && origins.includes(origin),
      ),
      ...others.filter(({ group }) => group === question.group),
      ...others.filter(
        ({ theme, origin }) =>
          theme === question.theme && origins.includes(origin),
      ),
      ...others.filter(({ theme }) => theme === question.theme),
      ...others.filter(({ origin }) => origins.includes(origin)),
      ...others,
      // S'il a presque tout masqué, il faut quand même quatre choix.
      ...shuffle(this.#packs.filter(({ pack }) => pack === question.pack)),
    ]) {
      if (wrong.length === 3) break;
      if ([question, ...wrong].some((taken) => areAlike(taken, other)))
        continue;
      wrong.push(other);
    }
    return shuffle([question, ...wrong].map(({ answer }) => answer));
  }
}
