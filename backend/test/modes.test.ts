import assert from "node:assert/strict";
import { describe, test } from "node:test";

import type { RoomView, Settings } from "../src/contract.js";
import type { MediaService } from "../src/questions/media.service.js";
import type { Question } from "../src/questions/question.js";
import type { QuestionsService } from "../src/questions/questions.service.js";
import { Room, type Player } from "../src/rooms/room.js";

const SETTINGS: Settings = {
  themes: ["cinema"],
  origins: ["fr"],
  rounds: 5,
  seconds: 10,
  answers: "choices",
  buzzer: false,
  teams: 0,
  onPhones: false,
};

const QUESTION: Question = {
  id: "q",
  wrong: [],
  prompt: null,
  pack: "film",
  theme: "film",
  origin: "us",
  answer: "Interstellar",
  aliases: [],
  group: "film",
  source: { kind: "audio", track: 1, title: "", artist: "" },
};

/** Toujours la même question, dont la bonne réponse est la troisième. */
const questions = {
  deal: () => Array.from({ length: 9 }, () => ({ ...QUESTION })),
  choices: () => ["Rocky", "Shrek", "Interstellar", "Drive"],
} as unknown as QuestionsService;
const media = {
  load: () => Promise.resolve("x"),
  forget: () => undefined,
} as unknown as MediaService;

class Table {
  readonly room = new Room("ABCD", questions, media);
  readonly players = new Map<string, Player>();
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
      { send: () => undefined },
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
    assert.match(table.problem ?? "", /Dauphins/);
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
});
