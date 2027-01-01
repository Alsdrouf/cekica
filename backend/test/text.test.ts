import assert from "node:assert/strict";
import { test } from "node:test";

import type { Question } from "../src/questions/question.js";
import { firstLetters, judge, placeNames } from "../src/questions/text.js";
import { points } from "../src/rooms/score.js";

const question = (
  answer: string,
  aliases: string[] = [],
  isPerson = false,
): Question => ({
  in: {
    id: "film",
    parent: null,
    root: "film",
    path: ["Films"],
    paths: {},
    kind: isPerson ? "image" : "audio",
    question: "",
    color: "red",
    isWhole: !isPerson,
    choices: null,
    isClosed: false,
    isPlayable: true,
    modName: null,
  },
  hints: [],
  words: {},
  answer,
  aliases,
  theme: "film",
  origin: "us",
  id: "q",
  wrong: [],
  prompt: null,
  year: null,
  group: "",
  source: { kind: "audio", track: 1, title: "", artist: "" },
});

void test("accepte les accents oubliés, les fautes et les articles", () => {
  assert.equal(judge(question("Amélie Poulain"), "amelie poulin"), "right");
  assert.equal(judge(question("Le Roi Lion"), "roi lion"), "right");
  assert.equal(judge(question("Zinédine Zidane", [], true), "ZIDANE"), "right");
});

void test("ne confond pas les numéros", () => {
  assert.notEqual(judge(question("GTA IV", ["gta 4"]), "gta 5"), "right");
});

void test("dit quand on chauffe", () => {
  assert.equal(judge(question("Interstellar"), "interstelar"), "right");
  assert.equal(judge(question("Interstellar"), "intersteal"), "close");
  assert.equal(judge(question("Interstellar"), "shrek"), "wrong");
});

void test("cache les lettres", () => {
  assert.equal(firstLetters("L'été à Paris 2"), "L'é__ à P____ 2");
});

void test("raccourcit le nom d'un lieu", () => {
  assert.deepEqual(placeNames("Château de Chambord, Loir-et-Cher"), [
    "Château de Chambord",
    "Chambord",
    "Château de Chambord, Loir-et-Cher",
  ]);
  assert.deepEqual(placeNames("Lac d'Annecy"), ["Lac d'Annecy", "Annecy"]);
  assert.deepEqual(placeNames("Mont Blanc"), ["Mont Blanc"]);
});

void test("compte les points", () => {
  const base = {
    timeLeft: 1,
    streak: 1,
    isDoubling: false,
    isFinal: false,
    hasBuzzed: false,
    distance: null,
    steps: null,
  };
  assert.equal(points({ ...base, isRight: true }), 1000);
  assert.equal(points({ ...base, isRight: true, timeLeft: 0, streak: 3 }), 600);
  assert.equal(
    points({ ...base, isRight: true, isDoubling: true, isFinal: true }),
    4000,
  );
  assert.equal(points({ ...base, isRight: false }), 0);
  assert.equal(points({ ...base, isRight: false, isDoubling: true }), -300);
  assert.equal(points({ ...base, isRight: false, hasBuzzed: true }), -200);
  // Sur une carte, la vitesse ne compte pas, et un point un peu loin rapporte aussi.
  const place = { ...base, timeLeft: 0 };
  assert.equal(points({ ...place, isRight: true, distance: 0 }), 1000);
  assert.equal(points({ ...place, isRight: false, distance: 0.2 }), 300);
  assert.equal(
    points({ ...place, isRight: false, distance: 0.2, isDoubling: true }),
    -300,
  );
});
