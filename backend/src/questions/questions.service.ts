import { randomInt } from "node:crypto";

import { Injectable } from "@nestjs/common";

import {
  hasOrigin,
  isInYears,
  isAllowed,
  type AdminQuestion,
  type CatalogEntry,
  type Filters,
  type Settings,
  type Theme,
} from "../contract.js";
import {
  LibraryService,
  type StoredQuestion,
} from "../library/library.service.js";
import { ModsService } from "../mods/mods.service.js";
import { translate, type Question } from "./question.js";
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

/**
 * Un personnage ne va pas parmi des noms de séries. Deux mods qui posent la même question
 * peuvent se prêter leurs réponses, mais seulement s'il n'y en a pas assez au plus près.
 */
const isSameGame = ({ in: a }: Question, { in: b }: Question): boolean =>
  a.kind === b.kind && a.question === b.question;

/** Ce que les réglages regardent. */
const entryOf = ({
  theme,
  origin,
  year,
  in: { kind },
}: Question): Omit<CatalogEntry, "count"> => ({
  theme,
  origin: hasOrigin(kind) ? origin : null,
  year,
});

/** Une image de ces thèmes ne va pas avec les photos à reconnaître. */
const REAL_THEME = /^(?:ia|maison\/real|[^/]+\/real-or-fake\/.+)$/;

/** Les questions des mods et celles de l'admin. */
/** Une de chaque pile, puis la suivante, tant qu'il en reste. */
const inTurns = (piles: readonly Question[][]): Question[] =>
  Array.from(
    { length: Math.max(0, ...piles.map((pile) => pile.length)) },
    (_, index) => piles.flatMap((pile) => pile[index] ?? []),
  ).flat();

@Injectable()
export class QuestionsService {
  readonly #library: LibraryService;
  readonly #mods: ModsService;
  readonly #listeners = new Set<() => void>();
  #packs: readonly Question[] = [];
  #custom: Question[] = [];
  #hidden: ReadonlySet<string> = new Set();
  /** Celles qui peuvent tomber. */
  #all: Question[] = [];
  #catalog: CatalogEntry[] = [];

  constructor(library: LibraryService, mods: ModsService) {
    this.#library = library;
    this.#mods = mods;
    mods.onChange((): void => this.refresh());
    this.refresh();
  }

  get catalog(): CatalogEntry[] {
    return this.#catalog;
  }

  get themes(): Theme[] {
    return this.#mods.themes;
  }

  onChange(listener: () => void): void {
    this.#listeners.add(listener);
  }

  /** À appeler quand l'admin a changé une question. */
  refresh(): void {
    this.#packs = this.#mods.questions;
    this.#custom = this.#library
      .questions()
      .map((stored) => this.#fromLibrary(stored));
    this.#hidden = this.#library.hidden();
    this.#all = [...this.#custom, ...this.#packs].filter(
      ({ id }) => !this.#hidden.has(id),
    );
    const counts = new Map<string, CatalogEntry>();
    for (const question of this.#all) {
      const entry = entryOf(question);
      const key = JSON.stringify(Object.values(entry));
      const counted = counts.get(key);
      if (counted) counted.count++;
      else counts.set(key, { ...entry, count: 1 });
    }
    this.#catalog = [...counts.values()];
    for (const listener of this.#listeners) listener();
  }

  #fromLibrary(stored: StoredQuestion): Question {
    const { kind } = stored.source;
    const isReal = kind === "logo" || REAL_THEME.test(stored.theme);
    const theme = this.#mods.themeFor(stored.theme, isReal ? "real" : kind);
    // Son mod a pu changer de réponses depuis.
    const isStuck = theme.choices?.includes(stored.answer) === false;
    const { source } = stored;
    const games =
      source.kind === "geo" ? this.#mods.map(source.map)?.games : undefined;
    return {
      ...stored,
      source: source.kind === "geo" && games ? { ...source, games } : source,
      theme: theme.id,
      in: isStuck ? { ...theme, choices: null } : theme,
      group: theme.id,
      year: null,
      hints: [],
      words: {},
    };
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
   * Toutes les questions que ces réglages laissent, un thème après l'autre pour varier.
   * Celles déjà vues viennent à la fin de leur thème. Une réponse ne revient qu'une fois
   * toutes les autres passées : la musique d'un jeu ne suit pas sa jaquette.
   */
  deal(settings: Filters, seen: ReadonlySet<string>): Question[] {
    const allowed: Question[] = this.#all.filter((question) =>
      isAllowed(entryOf(question), settings),
    );
    const piles: Question[][] = shuffle([
      ...Map.groupBy(allowed, (question) => question.in.root).values(),
    ]).map((questions): Question[] => {
      const pile: Question[] = shuffle(questions);
      // Sans ça, un jeu de vingt lieux ne sortirait jamais à côté d'un de cinq cents.
      const isPlace = pile[0]?.in.kind === "geo";
      const order = (part: Question[]): Question[] =>
        isPlace
          ? inTurns([...Map.groupBy(part, ({ theme }) => theme).values()])
          : part;
      return [
        ...order(pile.filter(({ id }) => !seen.has(id))),
        ...order(pile.filter(({ id }) => seen.has(id))),
      ];
    });
    const deck = inTurns(piles);
    const answers = new Set<string>();
    const firsts = new Set(
      deck.filter(({ id, in: theme, answer }) => {
        // « Image IA » est une réponse à la moitié des questions, et 12 à plusieurs calculs.
        const name = theme.choices || theme.kind === "quiz" ? id : answer;
        const isNew = !answers.has(name);
        answers.add(name);
        return isNew;
      }),
    );
    return [...firsts, ...deck.filter((question) => !firsts.has(question))];
  }

  /**
   * La bonne réponse et trois mauvaises, mélangées, dans la langue de la partie. Une seule star américaine parmi des
   * Français se devinerait : on cherche d'abord au plus près.
   */
  choices(
    question: Question,
    {
      origins,
      years,
      language,
    }: Omit<Filters, "themes"> & Pick<Settings, "language">,
  ): string[] {
    const say = ({ words }: Question, text: string): string =>
      translate(words, language, text);
    const fixed = question.in.choices;
    if (fixed) return fixed.map((choice) => say(question, choice));
    const others: Question[] = shuffle(
      this.#all.filter((other) => isSameGame(question, other)),
    );
    // Dans une partie « années 80 », un tube de 2020 se verrait aussi.
    const isNear = ({ year }: Question): boolean => isInYears(year, years);
    others.sort((a, b) => Number(isNear(b)) - Number(isNear(a)));
    const wrong: Named[] = [];
    const right: Named = {
      ...question,
      answer: say(question, question.answer),
    };
    for (const other of [
      ...shuffle(question.wrong).map((answer) => ({
        ...question,
        answer,
        aliases: [],
      })),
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
      ...others.filter(
        ({ in: theme, origin }) =>
          theme.root === question.in.root && origins.includes(origin),
      ),
      ...others.filter(({ group }) => group === question.group),
      ...others.filter(({ theme }) => theme === question.theme),
      ...others.filter(({ in: theme }) => theme.root === question.in.root),
      ...others,
      // S'il a presque tout masqué, il faut quand même quatre choix.
      ...shuffle(this.#packs.filter((other) => isSameGame(question, other))),
    ]) {
      if (wrong.length === 3) break;
      const answer = say(other, other.answer);
      const next: Named = { answer, aliases: [other.answer, ...other.aliases] };
      if ([right, ...wrong].some((taken) => areAlike(taken, next))) continue;
      wrong.push(next);
    }
    return shuffle([right, ...wrong].map(({ answer }) => answer));
  }
}
