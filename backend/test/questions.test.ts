import assert from "node:assert/strict";
import { test } from "node:test";

import { IN_MEMORY } from "../src/config.js";
import {
  countQuestions,
  hasOrigin,
  ORIGINS,
  PERIODS,
  questionOf,
  THEME_IDS,
} from "../src/contract.js";
import { LibraryService } from "../src/library/library.service.js";
import { QuestionsService } from "../src/questions/questions.service.js";

const library = new LibraryService({
  port: 0,
  lanAddress: null,
  dataDir: IN_MEMORY,
  adminCode: null,
});
const service = new QuestionsService(library);
const everything = {
  themes: [...THEME_IDS],
  origins: [...ORIGINS],
  periods: [...PERIODS],
};

void test("ne donne que les origines et les thèmes choisis", () => {
  const settings = {
    themes: ["film", "rap"],
    origins: ["fr"],
    periods: [...PERIODS],
  } satisfies Parameters<QuestionsService["deal"]>[0];
  const deck = service.deal(settings, new Set());
  assert.ok(deck.length > 0);
  assert.equal(deck.length, countQuestions(service.catalog, settings));
  for (const { theme, origin } of deck) {
    assert.equal(origin, "fr");
    assert.ok(theme === "film" || theme === "rap");
  }
});

void test("garde les questions déjà vues pour la fin", () => {
  const settings = { ...everything, themes: ["tech" as const] };
  const seen = new Set<string>(
    service
      .deal(settings, new Set())
      .slice(0, 5)
      .map(({ id }) => id),
  );
  const deck = service.deal(settings, seen);
  assert.ok(deck.slice(0, -5).every(({ id }) => !seen.has(id)));
});

void test("une période ne laisse que ses musiques et ses jeux", () => {
  const settings = {
    themes: ["film" as const, "jaquette" as const, "tech" as const],
    origins: [...ORIGINS],
    periods: [1980 as const],
  };
  const deck = service.deal(settings, new Set());
  assert.equal(deck.length, countQuestions(service.catalog, settings));
  assert.ok(deck.some(({ theme }) => theme === "film"));
  assert.ok(deck.some(({ theme }) => theme === "jaquette"));
  for (const { theme, period } of deck) {
    // Une star n'a pas de période : elle passe toujours.
    assert.equal(period, theme === "tech" ? null : 1980);
  }
});

void test("en 100 % français, les mauvais choix sont français aussi", () => {
  const all = service
    .deal(everything, new Set())
    .filter(({ theme }) => hasOrigin(theme));
  for (const question of all) {
    const choices = service.choices(question, everything);
    assert.equal(new Set(choices).size, 4, question.answer);
    assert.ok(choices.includes(question.answer));
  }
  const french = all.filter(({ origin }) => origin === "fr");
  for (const question of french) {
    // Avec deux séries françaises en tout, il faut bien en prendre d'ailleurs.
    const same = french.filter(
      ({ pack, theme }) =>
        pack === question.pack &&
        questionOf(theme) === questionOf(question.theme),
    );
    if (new Set(same.map(({ answer }) => answer)).size < 8) continue;
    for (const choice of service.choices(question, {
      origins: ["fr"],
      periods: [...PERIODS],
    })) {
      assert.ok(
        all.some(
          ({ answer, pack, origin }) =>
            answer === choice && pack === question.pack && origin === "fr",
        ),
        `${choice} proposé pour ${question.answer}`,
      );
    }
  }
});

void test("joue les questions de l'admin, avec ses mauvais choix", () => {
  let changes = 0;
  service.onChange(() => changes++);
  const id = library.add({
    theme: "maison",
    origin: "fr",
    answer: "Tata Odette",
    aliases: [],
    wrong: ["Tonton Marcel", "Le chien"],
    prompt: null,
    source: { kind: "image", url: "https://upload.wikimedia.org/odette.jpg" },
  });
  service.refresh();
  assert.equal(changes, 1);
  const settings = {
    themes: ["maison" as const],
    origins: ["fr" as const],
    periods: [...PERIODS],
  };
  assert.equal(countQuestions(service.catalog, settings), 1);
  const [question] = service.deal(settings, new Set());
  assert.ok(question);
  const choices = service.choices(question, {
    origins: ["fr"],
    periods: [...PERIODS],
  });
  assert.equal(new Set(choices).size, 4);
  for (const expected of ["Tata Odette", "Tonton Marcel", "Le chien"]) {
    assert.ok(choices.includes(expected));
  }

  library.hide(id, true);
  service.refresh();
  assert.equal(service.deal(settings, new Set()).length, 0);
});
