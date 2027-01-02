import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { after, before, test } from "node:test";

import { WebSocket } from "ws";

import { startApp, type RunningApp } from "../src/app.js";
import { IN_MEMORY } from "../src/config.js";
import type {
  ClientMessage,
  RoomView,
  ServerMessage,
  Settings,
} from "../src/contract.js";
import { ALL_YEARS } from "../src/contract.js";

const SETTINGS: Settings = {
  themes: ["base/pictures/stars/cinema"],
  language: "fr",
  origins: ["fr"],
  rounds: 5,
  seconds: 15,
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

let app: RunningApp;
const realFetch = globalThis.fetch;

/** Un téléphone ou un écran, qui se souvient de tout ce qu'il a reçu. */
class Device {
  readonly socket: WebSocket;
  readonly received: ServerMessage[] = [];

  constructor() {
    const { port } = app.server.address() as AddressInfo;
    this.socket = new WebSocket(`ws://127.0.0.1:${String(port)}/api/play`);
    this.socket.on("message", (data: Buffer) => {
      this.received.push(JSON.parse(data.toString()) as ServerMessage);
    });
  }

  async send(message: ClientMessage): Promise<void> {
    if (this.socket.readyState === WebSocket.CONNECTING) {
      await new Promise((resolve) => this.socket.once("open", resolve));
    }
    this.socket.send(JSON.stringify(message));
  }

  get room(): RoomView | undefined {
    return this.received.findLast((message) => message.type === "room")?.room;
  }

  async until(isDone: (room: RoomView) => boolean): Promise<RoomView> {
    for (let waited = 0; waited < 8000; waited += 20) {
      if (this.room && isDone(this.room)) return this.room;
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
    throw new Error(`Toujours en ${this.room?.phase ?? "attente"}`);
  }
}

before(async () => {
  // Sans Internet : toute image est un faux fichier.
  globalThis.fetch = (input): Promise<Response> =>
    typeof input === "string" && input.includes("wiki")
      ? Promise.resolve(
          new Response("image", { headers: { "content-type": "image/jpeg" } }),
        )
      : realFetch(input);
  app = await startApp({
    port: 0,
    lanAddress: "192.168.1.2",
    dataDir: IN_MEMORY,
    modsDir: "",
    adminCode: null,
  });
});

after(async () => {
  globalThis.fetch = realFetch;
  await app.close();
});

async function openRoom(): Promise<{ host: Device; code: string }> {
  const host = new Device();
  await host.send({ type: "host" });
  const { code } = await host.until(() => true);
  return { host, code };
}

async function join(code: string, name: string): Promise<Device> {
  const phone = new Device();
  await phone.send({ type: "join", code, name, avatar: 1 });
  return phone;
}

void test("joue une manche, sans donner la réponse avant la fin", async () => {
  const { host, code } = await openRoom();
  const ana = await join(code.toLowerCase(), "Ana");
  const bob = await join(code, "Bob");
  await host.until(({ players }) => players.length === 2);
  await host.send({
    type: "settings",
    settings: { ...SETTINGS, answers: "choices", onPhones: false },
  });
  await host.send({ type: "start" });
  const intro = await ana.until(({ phase }) => phase === "intro");
  assert.equal(intro.question?.choices, null);
  const asked = await ana.until(({ phase }) => phase === "question");
  assert.equal(asked.answer, null);
  assert.equal(new Set(asked.question?.choices).size, 4);
  assert.ok(!JSON.stringify(asked.question).includes("wiki"));

  await ana.send({ type: "hint" });
  const hinted = await ana.until(({ me }) => me?.removed.length === 2);
  assert.equal(hinted.me?.hasHint, false);
  // Un joueur ne peut pas passer la manche à la place de l'hôte.
  await bob.send({ type: "next" });
  await bob.send({ type: "double" });
  // Un choix écarté par l'indice ne compte pas, elle peut encore répondre.
  await ana.send({ type: "choose", choice: hinted.me.removed[0] ?? 0 });
  const kept = [0, 1, 2, 3].find(
    (choice) => !hinted.me?.removed.includes(choice),
  );
  await ana.send({ type: "choose", choice: kept ?? 0 });
  await bob.send({ type: "choose", choice: 0 });

  // Fini avant la fin du temps, car tout le monde a répondu.
  const { answer, players } = await host.until(
    ({ phase }) => phase === "reveal",
  );
  assert.ok(answer && answer.choice !== null);
  assert.ok(!hinted.me.removed.includes(answer.choice));
  for (const { wasRight, score } of players) {
    assert.equal(wasRight, score > 0);
  }
});

void test("refuse les mauvais codes et les pseudos pris", async () => {
  const { host, code } = await openRoom();
  await join(code, "Ana");
  await host.until(({ players }) => players.length === 1);
  for (const device of [await join("ZZZZ", "Bob"), await join(code, "ana")]) {
    while (device.received.length === 0) {
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
    assert.equal(device.received[0]?.type, "problem");
  }
});

void test("met en pause sans hôte, qui retrouve sa partie", async () => {
  const { host, code } = await openRoom();
  const ana = await join(code, "Ana");
  await host.until(({ players }) => players.length === 1);
  await host.send({
    type: "settings",
    settings: { ...SETTINGS, answers: "typed", onPhones: true },
  });
  await host.send({ type: "start" });
  await ana.until(({ phase }) => phase === "intro");
  const hosting = host.received.find((message) => message.type === "hosting");
  host.socket.close();
  await ana.until(({ isPaused }) => isPaused);

  const again = new Device();
  await again.send({ type: "host", key: hosting?.key });
  const room = await again.until(({ isPaused }) => !isPaused);
  assert.equal(room.code, code);
});

void test("l'hôte joue sur son écran, puis corrige", async () => {
  const { host } = await openRoom();
  await host.send({
    type: "settings",
    settings: { ...SETTINGS, rounds: 5, answers: "judged", onPhones: false },
  });
  await host.send({ type: "play", name: "Léa", avatar: 1 });
  await host.until(({ me }) => me !== null);
  await host.send({ type: "start" });
  await host.until(({ phase }) => phase === "question");
  await host.send({ type: "guess", text: "Aucune idée" });
  await host.until(({ me }) => me?.wrote === "Aucune idée");
  for (let round = 1; round <= 5; round++) {
    await host.until(
      (room) => room.phase === "question" && room.round === round,
    );
    await host.send({ type: "next" });
  }
  const { me } = await host.until(({ phase }) => phase === "judging");
  const isRight = ({ players }: RoomView): boolean | undefined =>
    players[0]?.wasRight;
  assert.equal(host.room && isRight(host.room), false);
  await host.send({ type: "verdict", playerId: me?.id ?? "", isRight: true });
  await host.until((room) => isRight(room) === true);
});
