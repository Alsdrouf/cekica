import assert from "node:assert/strict";
import { mkdir, mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";

import { strToU8, zipSync } from "fflate";

import { LibraryService } from "../src/library/library.service.js";
import { unpack } from "../src/mods/install.js";
import { openMods } from "../src/mods/mods.service.js";

const root = await mkdtemp(join(tmpdir(), "cekica-install-"));
after(() => rm(root, { recursive: true, force: true }));

const json = (value: object): Uint8Array => strToU8(JSON.stringify(value));
const about = (version: string): Uint8Array =>
  json({ format: 1, name: "Mes amis", version });
const theme = json({
  name: "Photos",
  items: [{ answer: "Ana", url: "https://upload.wikimedia.org/ana.jpg" }],
});

void test("installe un mod, le remplace, puis le supprime", async () => {
  const dataDir = join(root, "storage");
  const modsDir = join(root, "mods");
  await mkdir(join(modsDir, "pris"), { recursive: true });
  const config = {
    port: 0,
    lanAddress: null,
    dataDir,
    modsDir,
    adminCode: null,
  };
  const library = new LibraryService(config);
  const mods = await openMods(library, config);
  const find = (): ReturnType<typeof mods.list>[number] | undefined =>
    mods.list().find(({ id }) => id === "mes-amis");

  for (const version of ["1", "2"]) {
    const id = await mods.install(
      zipSync({
        "Mes amis/mod.json": about(version),
        "Mes amis/pictures/photos/theme.json": theme,
        "Mes amis/virus.exe": strToU8("non"),
      }),
    );
    assert.equal(id, "mes-amis");
    assert.equal(find()?.version, version);
    assert.equal(find()?.isInstalled, true);
    assert.equal(find()?.counts.image, 1);
  }
  assert.deepEqual(await readdir(join(dataDir, "mods")), ["mes-amis"]);
  assert.deepEqual((await readdir(join(dataDir, "mods", "mes-amis"))).sort(), [
    "mod.json",
    "pictures",
  ]);

  // Un mod cassé ne remplace pas le bon.
  await assert.rejects(
    mods.install(zipSync({ "mes-amis/mod.json": json({ format: 9 }) })),
  );
  await assert.rejects(mods.install(zipSync({ "pris/mod.json": about("1") })));
  await assert.rejects(mods.install(zipSync({ "base/mod.json": about("1") })));
  assert.equal(find()?.version, "2");

  assert.equal(await mods.uninstall("base"), false);
  assert.equal(await mods.uninstall("mes-amis"), true);
  assert.equal(find(), undefined);
  library.onModuleDestroy();
});

void test("n'ouvre que de vrais mods, sans sortir de leur dossier", () => {
  assert.throws(() => unpack(strToU8("pas un zip")), /\.zip/);
  assert.throws(
    () => unpack(zipSync({ "a/b/mod.json": about("1") })),
    /mod\.json/,
  );
  const { files } = unpack(
    zipSync({
      "m/mod.json": about("1"),
      "m/../../dehors.json": about("1"),
      "/m/racine.json": about("1"),
      "m/C:/disque.json": about("1"),
      "m/.cache.json": about("1"),
      "m/a\\b.json": about("1"),
    }),
  );
  assert.deepEqual([...files.keys()], ["mod.json"]);
});

void test("refuse un petit zip qui cache trop de choses", () => {
  const big = zipSync({
    "m/mod.json": about("1"),
    ...Object.fromEntries(
      Array.from({ length: 5001 }, (_, index) => [
        `m/${String(index)}.json`,
        new Uint8Array(0),
      ]),
    ),
  });
  assert.throws(() => unpack(big), /trop gros/);
});
