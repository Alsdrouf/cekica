import assert from "node:assert/strict";
import { describe, test } from "node:test";

import {
  ALL_YEARS,
  type RoomView,
  type Settings,
  type Theme,
} from "../src/contract.js";
import type { MediaService } from "../src/questions/media.service.js";
import type { Question } from "../src/questions/question.js";
import type { QuestionsService } from "../src/questions/questions.service.js";
import { Room, type Player } from "../src/rooms/room.js";

const SETTINGS: Settings = {
  themes: ["film"],
  language: "fr",
  origins: ["fr"],
  rounds: 5,
  seconds: 10,
  answers: "choices",
  buzzer: false,
  teams: 0,
  years: ALL_YEARS,
  pixels: 1,
  geo: "spot",
  places: "spot",
  onPhones: false,
  doubles: "any",
  fifty: true,
};

const FILM: Theme = {
  id: "film",
  parent: null,
  root: "film",
  path: ["Films"],
  paths: {},
  kind: "audio",
  question: "C'est quel film ?",
  color: "red",
  isWhole: true,
  choices: null,
  isClosed: false,
  isPlayable: true,
  modName: null,
};

const QUESTION: Question = {
  id: "q",
  wrong: [],
  prompt: null,
  year: null,
  in: FILM,
  hints: [],
  words: {},
  theme: "film",
  origin: "us",
  answer: "Interstellar",
  aliases: [],
  group: "film",
  source: { kind: "audio", track: 1, title: "", artist: "" },
};

/** Toujours la même question, dont la bonne réponse est la troisième. */
const fakeQuestions = (deck: Question[]): QuestionsService =>
  ({
    themes: [FILM],
    deal: () =>
      Array.from({ length: 9 }, (_, index) => ({
        ...(deck[index % deck.length] ?? QUESTION),
      })),
    choices: () => ["Rocky", "Shrek", "Interstellar", "Drive"],
  }) as unknown as QuestionsService;
const media = {
  load: () => Promise.resolve({ media: "x" }),
  forget: () => undefined,
} as unknown as MediaService;

class Table {
  readonly deck: Question[] = [QUESTION];
  readonly room = new Room("ABCD", fakeQuestions(this.deck), media);
  readonly players = new Map<string, Player>();
  /** Ce que chacun voit sur son téléphone. */
  readonly phones = new Map<string, RoomView>();
  view!: RoomView;
  problem: string | null = null;

  constructor(settings: Partial<Settings>, ...names: string[]) {
    this.room.connectHost({
      send: (message) => {
        if (message.type === "room") this.view = message.room;
        if (message.type === "problem") this.problem = message.text;
      },
    });
    for (const name of names) this.#join(name);
    this.room.fromHost({
      type: "settings",
      settings: { ...SETTINGS, ...settings },
    });
  }

  #join(name: string): void {
    const player = this.room.connectPlayer(
      { type: "join", code: "ABCD", name, avatar: 1 },
      {
        send: (message) => {
          if (message.type === "room") this.phones.set(name, message.room);
        },
      },
    );
    assert.ok(typeof player !== "string");
    this.players.set(name, player);
  }

  does(name: string, ...message: Parameters<Room["fromPlayer"]>[1][]): void {
    const player = this.players.get(name);
    assert.ok(player);
    for (const one of message) this.room.fromPlayer(player, one);
  }

  /** Le nom de qui a la main. */
  buzzer(): string | undefined {
    const { buzz, players } = this.view;
    return players.find(({ id }) => id === buzz?.playerId)?.name;
  }

  choices(): string[] | null | undefined {
    return this.view.question?.choices;
  }

  see(name: string): RoomView["players"][number] {
    const player = this.view.players.find((other) => other.name === name);
    assert.ok(player);
    return player;
  }

  async until(isDone: (view: RoomView) => boolean): Promise<void> {
    for (let waited = 0; waited < 12_000; waited += 10) {
      if (isDone(this.view)) return;
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    throw new Error(`Toujours en ${this.view.phase}`);
  }

  async start(): Promise<this> {
    this.room.fromHost({ type: "start" });
    await this.until(({ phase }) => phase === "question");
    return this;
  }
}

const BUZZ = { type: "buzz" } as const;
const choose = (choice: number): { type: "choose"; choice: number } => ({
  type: "choose",
  choice,
});

void describe("les modes", { concurrency: true }, () => {
  void test("l'hôte joue aussi, et garde son écran s'il se sort", async () => {
    const table = new Table({}, "Ana");
    const play = { type: "play", name: "Léa", avatar: 2 } as const;
    table.room.fromHost({ ...play, name: "ana" });
    assert.equal(table.problem, "Ce pseudo est déjà pris.");
    table.room.fromHost(play);
    table.problem = null;
    table.room.fromHost({ type: "kick", playerId: table.see("Léa").id });
    assert.equal(table.problem, null);
    assert.equal(table.see("Ana").name, "Ana");
    assert.equal(table.view.players.length, 1);
    table.room.fromHost(play);
    await table.start();
    table.room.fromHostPlayer(choose(2));
    const { me }: RoomView = table.view;
    assert.equal(me?.choice, 2);
    assert.equal(table.phones.get("Ana")?.me?.choice, null);
    table.does("Ana", choose(0));
    await table.until(({ phase }) => phase === "reveal");
    assert.ok(table.see("Léa").score > 0);
    table.room.fromHost({ type: "lobby" });
    assert.equal(table.view.players.length, 2);
  });

  void test("l'hôte qui recharge sa page garde sa place, que personne ne prend", () => {
    const room = new Room("ABCD", fakeQuestions([QUESTION]), media);
    let view: RoomView | undefined;
    const screen = (): Parameters<Room["connectHost"]>[0] => ({
      send: (message): void => {
        if (message.type === "room") view = message.room;
      },
    });
    const first = screen();
    room.connectHost(first);
    room.fromHost({ type: "play", name: "Léa", avatar: 2 });
    room.disconnect(first);
    const thief = room.connectPlayer(
      { type: "join", code: "ABCD", name: "Léa", avatar: 1 },
      { send: () => undefined },
    );
    assert.equal(thief, "Ce pseudo est déjà pris.");
    room.connectHost(screen());
    assert.ok(view?.me);
    assert.equal(view.me.id, view.players[0]?.id);
  });

  void test("« quitte ou double » et 50/50 suivent les réglages", async () => {
    const double = { type: "double" } as const;
    const off = new Table({ doubles: "off", fifty: false }, "Ana");
    off.room.fromHost({ type: "start" });
    await off.until(({ phase }) => phase === "intro");
    off.does("Ana", double);
    await off.until(({ phase }) => phase === "question");
    off.does("Ana", double, { type: "hint" });
    assert.equal(off.see("Ana").isDoubling, false);
    assert.deepEqual(off.phones.get("Ana")?.me?.removed, []);
    assert.equal(off.phones.get("Ana")?.me?.hasHint, false);

    const before = new Table({ doubles: "intro" }, "Ana", "Bob");
    before.room.fromHost({ type: "start" });
    await before.until(({ phase }) => phase === "intro");
    before.does("Ana", double);
    await before.until(({ phase }) => phase === "question");
    before.does("Bob", double);
    assert.equal(before.see("Ana").isDoubling, true);
    assert.equal(before.see("Bob").isDoubling, false);
  });

  void test("en équipe, on voit le vote de ses alliés et pas celui des autres", async () => {
    const table = new Table({ teams: 2 }, "Ana", "Bob", "Cleo");
    table.does("Ana", { type: "team", team: 0 });
    table.does("Bob", { type: "team", team: 0 });
    table.does("Cleo", { type: "team", team: 1 });
    await table.start();
    table.does("Ana", choose(1));
    const allies = (name: string): (number | null)[] | undefined =>
      table.phones.get(name)?.me?.allies.map(({ choice }) => choice);
    assert.deepEqual(allies("Bob"), [1]);
    assert.deepEqual(allies("Ana"), []);
    assert.deepEqual(allies("Cleo"), []);
  });

  void test("au buzzer, un seul répond et une erreur rend la main", async () => {
    const table = new Table({ buzzer: true }, "Ana", "Bob", "Cleo");
    await table.start();
    assert.equal(table.choices(), null);
    table.does("Ana", choose(2));
    assert.equal(table.see("Ana").hasAnswered, false, "sans buzzer, rien");

    table.does("Ana", BUZZ);
    table.does("Bob", BUZZ, choose(2));
    assert.equal(table.buzzer(), "Ana");
    assert.equal(table.choices()?.length, 4);
    assert.equal(table.see("Bob").hasAnswered, false);
    const { left } = table.view;
    await new Promise((resolve) => setTimeout(resolve, 120));
    table.does("Ana", choose(0));
    // Le temps de la manche n'a pas bougé pendant qu'elle répondait.
    assert.ok(Math.abs(table.view.left - left) < 40);
    assert.equal(table.buzzer(), undefined);
    assert.equal(table.see("Ana").isOut, true);
    assert.deepEqual(table.view.question?.out, [0]);

    table.does("Ana", BUZZ);
    assert.equal(table.buzzer(), undefined, "éliminée pour la manche");
    table.does("Bob", BUZZ, choose(0));
    assert.equal(table.buzzer(), "Bob", "un choix déjà raté ne se rejoue pas");
    table.does("Bob", choose(2));
    assert.equal(table.view.phase, "reveal");
    assert.ok(table.see("Bob").delta >= 900);
    assert.equal(table.see("Cleo").delta, 0);
    table.room.close();
  });

  void test("au buzzer, on perd des points, et le double ne coûte rien sans buzzer", async () => {
    const table = new Table({ buzzer: true, rounds: 5 }, "Ana", "Bob", "Cleo");
    await table.start();
    table.does("Cleo", { type: "double" });
    table.does("Ana", BUZZ, choose(2));
    assert.equal(table.see("Cleo").isDoubling, false);
    assert.equal(table.players.get("Cleo")?.hasDouble, true);
    const before = table.see("Ana").score;

    table.room.fromHost({ type: "next" });
    await table.until(
      ({ phase, round }) => round === 2 && phase === "question",
    );
    table.does("Ana", BUZZ, choose(0));
    table.room.fromHost({ type: "next" });
    assert.equal(table.see("Ana").score, before - 200);
    table.room.close();
  });

  void test("au buzzer, le temps écoulé élimine et la pause arrête tout", async () => {
    const table = new Table({ buzzer: true }, "Ana", "Bob");
    await table.start();
    table.does("Ana", BUZZ);
    table.room.fromHost({ type: "pause" });
    assert.equal(table.view.isPaused, true);
    table.does("Ana", choose(2));
    assert.equal(table.see("Ana").hasAnswered, false);
    table.room.fromHost({ type: "pause" });
    await table.until(({ buzz }) => buzz === null);
    assert.equal(table.see("Ana").isOut, true);
    assert.equal(table.view.phase, "question");
    // Celui qui part avec la main ne bloque pas la manche.
    table.does("Bob", BUZZ, { type: "leave" });
    assert.equal(table.buzzer(), undefined);
    await table.until(({ phase }) => phase === "reveal");
    table.room.close();
  });

  void test("au buzzer et au clavier, un seul essai, sauf si on chauffe", async () => {
    const table = new Table({ buzzer: true, answers: "typed" }, "Ana", "Bob");
    await table.start();
    table.does("Ana", BUZZ, { type: "guess", text: "intersteal" });
    assert.equal(table.buzzer(), "Ana");
    table.does("Ana", { type: "guess", text: "shrek" });
    assert.equal(table.buzzer(), undefined);
    table.does("Bob", BUZZ, { type: "guess", text: "interstellar" });
    assert.equal(table.view.phase, "reveal");
    table.room.close();
  });

  void test("répartit les équipes et compte la moyenne", async () => {
    const table = new Table({ teams: 2 }, "Ana", "Bob", "Cleo");
    const size = (team: number): number =>
      table.view.players.filter((player) => player.team === team).length;
    assert.deepEqual([size(0), size(1)].sort(), [1, 2]);
    table.does("Ana", { type: "team", team: 0 });
    table.does("Bob", { type: "team", team: 0 });
    table.does("Cleo", { type: "team", team: 0 });
    table.does("Cleo", { type: "team", team: 3 });
    assert.equal(size(0), 3);
    table.room.fromHost({ type: "start" });
    assert.match(table.problem ?? "", /personne/);
    table.does("Cleo", { type: "team", team: 1 });

    await table.start();
    table.does("Ana", choose(2));
    table.does("Bob", choose(0));
    table.does("Cleo", choose(2));
    await table.until(({ phase }) => phase === "reveal");
    const [first, second] = table.view.teams;
    assert.equal(first?.team, 1);
    assert.equal(first.score, table.see("Cleo").score);
    assert.equal(second?.score, Math.round(table.see("Ana").score / 2));
    table.room.close();
  });

  void test("en équipe au buzzer, une erreur élimine toute l'équipe", async () => {
    const table = new Table(
      { teams: 2, buzzer: true },
      "Ana",
      "Bob",
      "Cleo",
      "Dan",
    );
    table.does("Ana", { type: "team", team: 0 });
    table.does("Bob", { type: "team", team: 0 });
    table.does("Cleo", { type: "team", team: 1 });
    table.does("Dan", { type: "team", team: 1 });
    await table.start();
    table.does("Ana", BUZZ, choose(0));
    table.does("Bob", BUZZ);
    assert.equal(table.buzzer(), undefined);
    assert.equal(table.see("Bob").isOut, true);
    table.does("Cleo", BUZZ, choose(1));
    // Plus personne ne peut répondre.
    await table.until(({ phase }) => phase === "reveal");
    table.room.close();
  });

  void test("quand l'hôte corrige, rien n'est dit avant la fin", async () => {
    const table = new Table({ answers: "judged" }, "Ana", "Bob", "Cleo");
    for (let round = 1; round <= 5; round++) {
      table.room.fromHost({ type: round === 1 ? "start" : "pause" });
      if (round > 1) table.room.fromHost({ type: "pause" });
      await table.until(
        (view) => view.round === round && view.phase === "question",
      );
      table.does("Ana", { type: "guess", text: "interstellar" });
      table.does("Bob", { type: "guess", text: "le film de l'espace" });
      // Un seul envoi.
      table.does("Bob", { type: "guess", text: "interstellar" });
      assert.equal(table.see("Bob").wasRight, false);
      assert.equal(table.see("Ana").wasRight, false);
      assert.equal(table.see("Ana").wrote, null);
      assert.equal(table.view.answer, null);
      table.room.fromHost({ type: "next" });
    }
    assert.equal(table.view.phase, "judging");
    assert.equal(table.view.round, 1);
    assert.equal(table.see("Ana").wasRight, true);
    assert.equal(table.see("Bob").wrote, "le film de l'espace");
    assert.equal(table.see("Bob").score, 0);

    const verdict = (name: string, isRight: boolean): void =>
      table.room.fromHost({
        type: "verdict",
        playerId: table.see(name).id,
        isRight,
      });
    verdict("Bob", true);
    verdict("Ana", false);
    // Sans réponse, rien à valider.
    verdict("Cleo", true);
    table.room.fromHost({ type: "next" });
    assert.equal(table.view.round, 2);
    assert.ok(table.see("Bob").score > 0);
    assert.equal(table.see("Ana").score, 0);
    assert.equal(table.see("Cleo").score, 0);
    for (let round = 2; round <= 5; round++) {
      table.room.fromHost({ type: "next" });
    }
    assert.equal(table.view.phase, "podium");
    assert.ok(table.see("Ana").score > table.see("Bob").score);
    table.room.close();
  });

  void test("replace tout le monde quand le nombre d'équipes change", () => {
    const names = ["Ana", "Bob", "Cleo", "Dan", "Eve", "Fil"];
    const table = new Table({ teams: 4 }, ...names);
    table.room.fromHost({
      type: "settings",
      settings: { ...SETTINGS, teams: 2 },
    });
    table.room.fromHost({ type: "shuffle" });
    const sizes = [0, 1].map(
      (team) => table.view.players.filter((one) => one.team === team).length,
    );
    assert.deepEqual(sizes, [3, 3]);
    table.room.fromHost({ type: "settings", settings: SETTINGS });
    assert.ok(table.view.players.every(({ team }) => team === null));
    assert.deepEqual(table.view.teams, []);
  });

  void test("fait deviner le jeu, puis l'endroit", async () => {
    const place: Question = {
      ...QUESTION,
      in: { ...FILM, kind: "geo" },
      theme: "eldenring",
      answer: "Limgrave",
      source: {
        kind: "geo",
        url: "",
        map: "elden",
        mapName: "Elden Ring",
        ratio: 1,
        x: 0.5,
        y: 0.5,
        games: ["Elden Ring", "ER"],
      },
    };
    const table = new Table({ geo: "name-spot" }, "Ana", "Bob");
    table.deck.splice(0, 1, place);
    await table.start();
    const me = (name: string): RoomView["me"] =>
      table.phones.get(name)?.me ?? null;
    const guess = (text: string) => ({ type: "guess", text }) as const;
    assert.equal(table.view.question?.step, "name");
    // Rien ne doit trahir le jeu.
    assert.ok(!JSON.stringify(table.phones.get("Ana")).includes("Elden"));
    table.does("Ana", { type: "pin", x: 0.5, y: 0.5 }, guess("elden rign"));
    assert.equal(me("Ana")?.foundName, true);
    assert.equal(me("Ana")?.pin, null);
    table.does("Bob", guess("Skyrim"), guess("Zelda"));
    assert.equal(me("Bob")?.tries, 1);
    table.does("Bob", guess("Doom"), guess("Elden Ring"));
    assert.equal(me("Bob")?.foundName, false);
    await table.until(({ question }) => question?.step === "spot");
    assert.equal(table.view.question.map?.name, "Elden Ring");
    assert.equal(me("Ana")?.tries, 3);
    // Le meilleur des essais reste, même si le suivant est pire.
    table.does("Ana", { type: "pin", x: 0.5, y: 0.5 });
    assert.equal(me("Ana")?.heat, 0);
    table.does("Ana", { type: "pin", x: 0, y: 0 });
    assert.equal(me("Ana")?.heat, 3);
    assert.deepEqual(me("Ana")?.pin, { x: 0.5, y: 0.5 });
    assert.equal(table.see("Ana").hasAnswered, false);
    table.does("Ana", { type: "keep" });
    table.does("Bob", { type: "keep" });
    assert.equal(table.see("Ana").hasAnswered, true);
    assert.equal(table.see("Bob").hasAnswered, false);
    for (const y of [0, 0.1, 0.5])
      table.does("Bob", { type: "pin", x: 0.5, y });
    await table.until(({ phase }) => phase === "reveal");
    assert.equal(table.see("Ana").delta, 1000);
    assert.equal(table.see("Bob").delta, 300);
    table.room.close();
  });

  void test("fait poser le point d'un vrai lieu, puis le nommer", async () => {
    const place: Question = {
      ...QUESTION,
      in: { ...FILM, kind: "geo" },
      theme: "francemonument",
      answer: "Château de Chambord, Loir-et-Cher",
      source: {
        kind: "geo",
        url: "",
        map: "france",
        mapName: "La France",
        ratio: 1,
        x: 0.5,
        y: 0.5,
      },
    };
    const table = new Table({ places: "spot-name" }, "Ana", "Bob");
    table.deck.splice(0, 1, place);
    await table.start();
    const me = (name: string): RoomView["me"] =>
      table.phones.get(name)?.me ?? null;
    assert.equal(table.view.question?.step, "spot");
    assert.ok(table.view.question.map);
    assert.equal(table.view.question.named, null);
    table.does("Ana", { type: "guess", text: "Chambord" });
    table.does("Ana", { type: "pin", x: 0.5, y: 0.5 }, { type: "keep" });
    table.does("Bob", { type: "pin", x: 0, y: 0 }, { type: "keep" });
    await table.until(({ question }) => question?.step === "name");
    // Une fois gardé, le point ne bouge plus.
    table.does("Bob", { type: "pin", x: 0.5, y: 0.5 });
    assert.equal(table.view.question.map, null);
    assert.equal(me("Ana")?.foundName, null);
    table.does("Ana", { type: "guess", text: "Versailles" });
    table.does("Ana", { type: "guess", text: "chambord" });
    table.does("Bob", { type: "guess", text: "Château de Chambord" });
    await table.until(({ phase }) => phase === "reveal");
    assert.ok(table.view.question.map);
    assert.equal(table.see("Ana").wasRight, true);
    assert.equal(table.see("Ana").delta, 900);
    assert.equal(table.see("Bob").wasRight, false);
    assert.ok(table.see("Bob").delta >= 500);
    assert.deepEqual(table.see("Bob").pin, { x: 0, y: 0 });
    table.room.close();
  });

  void test("sur une carte, plus on est près, plus on marque", async () => {
    const place: Question = {
      ...QUESTION,
      in: { ...FILM, kind: "geo" },
      theme: "eldenring",
      answer: "Limgrave",
      source: {
        kind: "geo",
        url: "",
        map: "elden",
        mapName: "Elden Ring",
        ratio: 0.5,
        x: 0.5,
        y: 0.5,
      },
    };
    // Ni le buzzer ni le clavier n'ont de sens ici.
    const table = new Table(
      { buzzer: true, answers: "judged" },
      "Ana",
      "Bob",
      "Cleo",
    );
    table.deck.splice(0, 1, place);
    await table.start();
    assert.equal(table.choices(), null);
    assert.equal(table.view.question?.isBuzzed, false);
    assert.equal(table.view.question.map?.name, "Elden Ring");
    table.does("Ana", BUZZ, { type: "pin", x: 0.5, y: 0.5 });
    // Un seul essai.
    table.does("Ana", { type: "pin", x: 0, y: 0 });
    assert.equal(table.see("Ana").pin, null);
    table.does("Bob", { type: "pin", x: 0.5, y: 0.9 });
    table.does("Cleo", { type: "guess", text: "Limgrave" });
    assert.equal(table.view.phase, "question");
    table.does("Cleo", { type: "pin", x: 0, y: 0.5 });
    await table.until(({ phase }) => phase === "reveal");
    assert.deepEqual(table.view.answer?.spot, { x: 0.5, y: 0.5 });
    assert.deepEqual(table.see("Ana").pin, { x: 0.5, y: 0.5 });
    assert.equal(table.see("Ana").delta, 1000);
    // La carte est deux fois plus large que haute : 0,4 en hauteur compte pour 0,2.
    assert.equal(table.see("Bob").delta, 300);
    assert.equal(table.see("Cleo").delta, 50);
    table.room.close();
  });

  void test("les indices du mod arrivent en route, et la pause les retarde", async () => {
    const table = new Table({ seconds: 10 }, "Ana");
    table.deck[0] = {
      ...QUESTION,
      hints: [
        { at: 0, text: "Un film" },
        { at: 5, text: "Dans l'espace" },
        { at: 90, text: "Avec un trou noir" },
      ],
    };
    await table.start();
    const hints = (): string[] | undefined => table.view.question?.hints;
    assert.deepEqual(hints(), ["Un film"]);
    table.room.fromHost({ type: "pause" });
    await new Promise((resolve) => setTimeout(resolve, 700));
    assert.deepEqual(hints(), ["Un film"]);
    table.room.fromHost({ type: "pause" });
    await table.until(({ question }) => question?.hints.length === 2);
    assert.deepEqual(hints(), ["Un film", "Dans l'espace"]);
    table.room.close();
  });

  void test("joue dans la langue de la partie", async () => {
    const table = new Table({ language: "en", answers: "typed" }, "Ana");
    table.deck[0] = {
      ...QUESTION,
      answer: "Les Dents de la mer",
      aliases: ["Jaws"],
      words: {
        en: new Map([
          ["Les Dents de la mer", "Jaws"],
          ["C'est quel film ?", "Which movie is it?"],
        ]),
      },
    };
    await table.start();
    assert.equal(table.view.question?.prompt, "Which movie is it?");
    table.does("Ana", { type: "guess", text: "les dents de la mer" });
    await table.until(({ phase }) => phase === "reveal");
    assert.equal(table.view.answer?.text, "Jaws");
    assert.equal(table.see("Ana").wasRight, true);
    table.room.close();
  });
});
