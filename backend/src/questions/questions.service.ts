import { createHash, randomInt } from "node:crypto";
import { readFileSync } from "node:fs";

import { Injectable } from "@nestjs/common";

import {
  ORIGINS,
  PERIODS,
  PACK_IDS,
  THEME_IDS,
  THEMES,
  isAllowed,
  periodOf,
  questionOf,
  type AdminQuestion,
  type CatalogEntry,
  type Filters,
  type PackId,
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

/** Un personnage ne va pas parmi des noms de séries. */
const isSameGame = (a: Question, b: Question): boolean =>
  a.pack === b.pack && questionOf(a.theme) === questionOf(b.theme);

/** Le même tant que l'image ou l'extrait ne change pas, même si la liste est refaite. */
function builtInId({ pack, source }: PackedQuestion): string {
  // Un logo donne plusieurs questions, selon ses retouches.
  const origin =
    "url" in source && source.kind !== "logo"
      ? source.url
      : JSON.stringify(source);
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
  ).map(({ year, ...question }) => ({
    ...question,
    period: year === undefined ? null : periodOf(year),
    id: builtInId(question),
    wrong: [],
    prompt: question.prompt ?? null,
  }));

const fromLibrary = (stored: StoredQuestion): Question => ({
  ...stored,
  pack: THEMES[stored.theme].pack,
  group: stored.theme,
  period: null,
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
      ORIGINS.flatMap((origin) =>
        [null, ...PERIODS].map((period): CatalogEntry => ({
          theme,
          origin,
          period,
          count: this.#all.filter(
            (question) =>
              question.theme === theme &&
              question.origin === origin &&
              question.period === period,
          ).length,
        })),
      ),
    ).filter(({ count }) => count > 0);
    for (const listener of this.#listeners) listener();
  }

  find(id: string): Question | undefined {
    return [...this.#custom, ...this.#packs].find(
      (question) => question.id === id,
    );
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
   * Celles déjà vues viennent à la fin de leur pack. Une réponse ne revient qu'une fois
   * toutes les autres passées : la musique d'un jeu ne suit pas sa jaquette.
   */
  deal(settings: Filters, seen: ReadonlySet<string>): Question[] {
    const allowed: Question[] = this.#all.filter((question) =>
      isAllowed(question, settings),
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
    const deck: Question[] = Array.from({ length: longest }, (_, index) =>
      piles.flatMap((pile) => pile[index] ?? []),
    ).flat();
    const answers = new Set<string>();
    const firsts = new Set(
      deck.filter(({ id, theme, answer }) => {
        // « Image IA » est une réponse à la moitié des questions.
        const name = THEMES[theme].choices ? id : answer;
        const isNew = !answers.has(name);
        answers.add(name);
        return isNew;
      }),
    );
    return [...firsts, ...deck.filter((question) => !firsts.has(question))];
  }

  /**
   * La bonne réponse et trois mauvaises, mélangées. Une seule star américaine parmi des
   * Français se devinerait : on cherche d'abord au plus près.
   */
  choices(
    question: Question,
    { origins, periods }: Omit<Filters, "themes">,
  ): string[] {
    const fixed = THEMES[question.theme].choices;
    if (fixed) return [...fixed];
    const others: Question[] = shuffle(
      this.#all.filter((other) => isSameGame(question, other)),
    );
    // Dans une partie « années 80 », un tube de 2020 se verrait aussi.
    const isInPeriod = ({ period }: Question): boolean =>
      period === null || periods.includes(period);
    others.sort((a, b) => Number(isInPeriod(b)) - Number(isInPeriod(a)));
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
      ...others.filter(
        ({ theme, origin }) =>
          theme === question.theme && origins.includes(origin),
      ),
      ...others.filter(({ origin }) => origins.includes(origin)),
      ...others.filter(({ group }) => group === question.group),
      ...others.filter(({ theme }) => theme === question.theme),
      ...others,
      // S'il a presque tout masqué, il faut quand même quatre choix.
      ...shuffle(this.#packs.filter((other) => isSameGame(question, other))),
    ]) {
      if (wrong.length === 3) break;
      if ([question, ...wrong].some((taken) => areAlike(taken, other)))
        continue;
      wrong.push(other);
    }
    return shuffle([question, ...wrong].map(({ answer }) => answer));
  }
}
