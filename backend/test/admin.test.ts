import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { after, before, test } from "node:test";

import { startApp, type RunningApp } from "../src/app.js";
import { IN_MEMORY } from "../src/config.js";
import {
  ADMIN_HEADER,
  type AdminChoices,
  type AdminQuestion,
  type ModView,
  type QuestionDraft,
} from "../src/contract.js";

const CODE = "code-de-test";
const PHOTO = Buffer.from("ffd8ffe000104a464946", "hex");
const SOUND = Buffer.from("RIFF\0\0\0\0WAVEfmt ");

const DRAFT: QuestionDraft = {
  theme: "maison/image",
  origin: "fr",
  answer: "Tata Odette",
  aliases: ["Odette"],
  wrong: ["Tonton Marcel"],
  prompt: "C'est qui sur la photo ?",
  source: {
    kind: "image",
    url: "https://upload.wikimedia.org/odette.jpg",
  },
};

let app: RunningApp;
let cookie = "";

before(async () => {
  app = await startApp({
    port: 0,
    lanAddress: null,
    dataDir: IN_MEMORY,
    modsDir: "",
    adminCode: CODE,
  });
});
after(() => app.close());

function ask(
  method: string,
  path: string,
  body?: unknown,
  headers: Record<string, string> = {},
): Promise<Response> {
  const { port } = app.server.address() as AddressInfo;
  const isFile = Buffer.isBuffer(body);
  return fetch(`http://127.0.0.1:${String(port)}/api/admin/${path}`, {
    method,
    headers: {
      cookie,
      [ADMIN_HEADER]: "1",
      "content-type": isFile ? "application/octet-stream" : "application/json",
      ...headers,
    },
    ...(body !== undefined && {
      body: isFile ? new Uint8Array(body) : JSON.stringify(body),
    }),
  });
}

const custom = async (): Promise<AdminQuestion[]> =>
  ((await (await ask("GET", "questions")).json()) as AdminQuestion[]).filter(
    ({ isCustom }) => isCustom,
  );

void test("tout est fermé sans le code", async () => {
  for (const [method, path] of [
    ["GET", "questions"],
    ["POST", "questions"],
    ["PUT", "questions/x"],
    ["DELETE", "questions/x"],
    ["PUT", "questions/x/hidden"],
    ["POST", "files"],
    ["GET", "photos?q=a"],
    ["GET", "tracks?q=a"],
    ["GET", "preview?track=1"],
    ["GET", "choices"],
    ["GET", "mods"],
    ["POST", "mods"],
    ["PUT", "mods/base"],
    ["POST", "mods/installed"],
    ["DELETE", "mods/installed/base"],
  ] as const) {
    const { status } = await ask(
      method,
      path,
      method === "GET" ? undefined : {},
    );
    assert.equal(status, 401, `${method} ${path}`);
  }
  const wrong = await ask("POST", "session", { code: "pas le bon" });
  assert.equal(wrong.status, 401);
  assert.equal(wrong.headers.get("set-cookie"), null);
});

void test("ouvre avec le code, et pas depuis un autre site", async () => {
  const { status, headers } = await ask("POST", "session", { code: CODE });
  assert.equal(status, 204);
  const set = headers.get("set-cookie") ?? "";
  assert.match(set, /HttpOnly/);
  assert.match(set, /SameSite=Strict/);
  cookie = set.split(";")[0] ?? "";
  assert.equal((await ask("GET", "questions")).status, 200);

  const { port } = app.server.address() as AddressInfo;
  const foreign = await fetch(
    `http://127.0.0.1:${String(port)}/api/admin/questions`,
    { method: "POST", headers: { cookie }, body: "{}" },
  );
  assert.equal(foreign.status, 403);
});

void test("ajoute, change, masque et supprime une question", async () => {
  const added = await ask("POST", "questions", DRAFT);
  assert.equal(added.status, 201);
  const { id } = (await added.json()) as { id: string };
  assert.deepEqual(await custom(), [
    { ...DRAFT, id, isCustom: true, isHidden: false },
  ]);

  const changed = { ...DRAFT, answer: "Tata Odile" };
  assert.equal((await ask("PUT", `questions/${id}`, changed)).status, 204);
  await ask("PUT", `questions/${id}/hidden`, { isHidden: true });
  const [question] = await custom();
  assert.equal(question?.answer, "Tata Odile");
  assert.equal(question.isHidden, true);

  assert.equal((await ask("DELETE", `questions/${id}`)).status, 204);
  assert.equal((await ask("DELETE", `questions/${id}`)).status, 404);
  assert.deepEqual(await custom(), []);
});

void test("masque aussi une question du jeu", async () => {
  const all = (await (await ask("GET", "questions")).json()) as AdminQuestion[];
  const target = all.find(({ isCustom }) => !isCustom);
  assert.ok(target);
  await ask("PUT", `questions/${target.id}/hidden`, { isHidden: true });
  const next = (await (
    await ask("GET", "questions")
  ).json()) as AdminQuestion[];
  assert.deepEqual(
    next.filter(({ isHidden }) => isHidden).map(({ id }) => id),
    [target.id],
  );
  assert.equal((await ask("DELETE", `questions/${target.id}`)).status, 404);
});

void test("coupe et rallume un mod", async () => {
  const count = async (): Promise<number> =>
    ((await (await ask("GET", "questions")).json()) as AdminQuestion[]).length;
  const before = await count();
  assert.ok(before > 12_000);
  assert.equal(
    (await ask("PUT", "mods/base", { isEnabled: false })).status,
    204,
  );
  const [base] = (await (await ask("GET", "mods")).json()) as ModView[];
  assert.equal(base?.isEnabled, false);
  assert.equal(await count(), 0);
  const { themes } = (await (
    await ask("GET", "choices")
  ).json()) as AdminChoices;
  assert.ok(themes.every(({ id }) => id.startsWith("maison/")));
  // Relire le dossier ne le rallume pas.
  const again = (await (await ask("POST", "mods")).json()) as ModView[];
  assert.equal(again[0]?.isEnabled, false);
  await ask("PUT", "mods/base", { isEnabled: true });
  assert.equal(await count(), before);
  assert.equal(
    (await ask("PUT", "mods/inconnu", { isEnabled: true })).status,
    404,
  );
});

void test("garde les photos et les sons, et refuse le reste", async () => {
  const photo = await ask("POST", "files", PHOTO);
  const { id: file } = (await photo.json()) as { id: string };
  const shown = await ask("GET", `preview?file=${file}`);
  assert.equal(shown.headers.get("content-type"), "image/jpeg");
  assert.deepEqual(Buffer.from(await shown.arrayBuffer()), PHOTO);

  const image = { ...DRAFT, source: { kind: "image", file } };
  assert.equal((await ask("POST", "questions", image)).status, 201);
  const sound = await ask("POST", "files", SOUND);
  const { id: other } = (await sound.json()) as { id: string };

  for (const bad of [
    // Un son à la place d'une photo.
    { ...DRAFT, source: { kind: "image", file: other } },
    { ...DRAFT, theme: "base/music/tube/rap" },
    { ...DRAFT, answer: "  " },
    { ...DRAFT, source: { kind: "image", url: "http://127.0.0.1/x.jpg" } },
    {
      ...DRAFT,
      source: {
        kind: "image",
        url: "https://upload.wikimedia.org@evil.test/x.jpg",
      },
    },
  ]) {
    assert.equal((await ask("POST", "questions", bad)).status, 400);
  }
  const page = Buffer.from("<svg onload=alert(1)>");
  assert.equal((await ask("POST", "files", page)).status, 400);
  const huge = Buffer.concat([PHOTO, Buffer.alloc(60_000_000)]);
  assert.equal((await ask("POST", "files", huge)).status, 413);
  assert.equal(
    (await ask("GET", "preview?url=http%3A%2F%2F127.0.0.1%2F")).status,
    400,
  );
});

void test("ralentit qui essaie des codes, puis ferme", async () => {
  let status = 0;
  for (let tries = 0; tries < 12; tries++) {
    ({ status } = await ask("POST", "session", { code: String(tries) }));
  }
  assert.equal(status, 429);
  assert.equal((await ask("DELETE", "session")).status, 204);
  assert.equal((await ask("GET", "questions")).status, 401);
});
