import assert from "node:assert/strict";
import { test } from "node:test";

import { IN_MEMORY } from "../src/config.js";
import {
  countQuestions,
  hasOrigin,
  ORIGINS,
  PERIODS,
} from "../src/contract.js";
import { LibraryService } from "../src/library/library.service.js";
import { openMods } from "../src/mods/mods.service.js";
import { QuestionsService } from "../src/questions/questions.service.js";

const config = {
  port: 0,
  lanAddress: null,
  dataDir: IN_MEMORY,
  modsDir: "",
  adminCode: null,
};
const library = new LibraryService(config);
const mods = await openMods(library, config);
const service = new QuestionsService(library, mods);
/** Le thème du jeu de base dont le dossier a ce nom. */
function named(name: string): string {
  const theme = mods.themes.findLast(({ id }) => id.endsWith(`/${name}`));
  assert.ok(theme, name);
  return theme.id;
}
const everything = {
  themes: mods.themes.map(({ id }) => id),
  origins: [...ORIGINS],
  periods: [...PERIODS],
  language: "fr" as const,
};

void test("ne donne que les origines et les thèmes choisis", () => {
  const settings = {
    themes: [named("film"), named("rap")],
    origins: ["fr"],
    periods: [...PERIODS],
  } satisfies Parameters<QuestionsService["deal"]>[0];
  const deck = service.deal(settings, new Set());
  assert.ok(deck.length > 0);
  assert.equal(deck.length, countQuestions(service.catalog, settings));
  for (const { theme, origin } of deck) {
    assert.equal(origin, "fr");
    assert.ok(settings.themes.includes(theme));
  }
});

void test("garde les questions déjà vues pour la fin", () => {
  const settings = { ...everything, themes: [named("tech")] };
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
    themes: [named("film"), named("jaquette"), named("tech")],
    origins: [...ORIGINS],
    periods: [1980 as const],
  };
  const deck = service.deal(settings, new Set());
  assert.equal(deck.length, countQuestions(service.catalog, settings));
  assert.ok(deck.some(({ theme }) => theme === named("film")));
  assert.ok(deck.some(({ theme }) => theme === named("jaquette")));
  for (const { theme, period } of deck) {
    // Une star n'a pas de période : elle passe toujours.
    assert.equal(period, theme === named("tech") ? null : 1980);
  }
});

void test("en 100 % français, les mauvais choix sont français aussi", () => {
  const all = service
    .deal(everything, new Set())
    .filter((question) => hasOrigin(question.in.kind));
  for (const question of all) {
    const choices = service.choices(question, everything);
    assert.equal(new Set(choices).size, 4, question.answer);
    assert.ok(choices.includes(question.answer));
  }
  const french = all.filter(({ origin }) => origin === "fr");
  for (const question of french) {
    // Avec deux séries françaises en tout, il faut bien en prendre d'ailleurs.
    const same = french.filter(
      ({ in: theme }) =>
        theme.root === question.in.root &&
        theme.question === question.in.question,
    );
    if (new Set(same.map(({ answer }) => answer)).size < 8) continue;
    for (const choice of service.choices(question, {
      origins: ["fr"],
      periods: [...PERIODS],
      language: "fr",
    })) {
      assert.ok(
        all.some(
          ({ answer, in: theme, origin }) =>
            answer === choice &&
            theme.root === question.in.root &&
            origin === "fr",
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
    themes: ["maison/image"],
    origins: ["fr" as const],
    periods: [...PERIODS],
  };
  assert.equal(countQuestions(service.catalog, settings), 1);
  const [question] = service.deal(settings, new Set());
  assert.ok(question);
  const choices = service.choices(question, {
    origins: ["fr"],
    periods: [...PERIODS],
    language: "fr",
  });
  assert.equal(new Set(choices).size, 4);
  for (const expected of ["Tata Odette", "Tonton Marcel", "Le chien"]) {
    assert.ok(choices.includes(expected));
  }

  library.hide(id, true);
  service.refresh();
  assert.equal(service.deal(settings, new Set()).length, 0);
});

void test("garde les questions de l'admin rangées avec les noms d'avant", () => {
  const draft = {
    origin: "fr" as const,
    answer: "Chez nous",
    aliases: [],
    wrong: [],
    prompt: null,
    source: {
      kind: "image" as const,
      url: "https://upload.wikimedia.org/a.jpg",
    },
  };
  const ids = ["maison", "foot", "ia", "base/pictures/parti/foot"].map(
    (theme) => library.add({ ...draft, theme }),
  );
  service.refresh();
  const themes = ids.map((id) => service.find(id)?.theme);
  assert.deepEqual(themes, [
    "maison/image",
    "base/pictures/stars/foot",
    "base/real-or-fake/ia",
    "maison/image",
  ]);
  mods.enable("base", false);
  assert.equal(service.find(ids[1] ?? "")?.theme, "maison/image");
  assert.equal(service.find(ids[2] ?? "")?.theme, "maison/real");
  assert.ok(service.catalog.every(({ theme }) => theme.startsWith("maison/")));
  mods.enable("base", true);
  assert.equal(service.find(ids[1] ?? "")?.theme, "base/pictures/stars/foot");
});
