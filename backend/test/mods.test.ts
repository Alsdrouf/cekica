import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";

import { locate, readType } from "../src/mods/files.js";
import { loadMod, type LoadedMod } from "../src/mods/loader.js";
import { isKnownSite } from "../src/mods/sites.js";
import { translate } from "../src/questions/question.js";
import { parseMessage } from "../src/rooms/messages.js";

const PNG = Buffer.from("89504e470d0a1a0a0000000d49484452", "hex");
const root = await mkdtemp(join(tmpdir(), "cekica-"));
after(() => rm(root, { recursive: true, force: true }));

const ABOUT = { format: 1, name: "Essai", version: "1.0", authors: ["Ana"] };

/** Écrit un mod, puis le lit. */
async function load(
  name: string,
  files: Record<string, object | Buffer | string>,
): Promise<LoadedMod> {
  const home = join(root, name);
  for (const [path, content] of Object.entries({
    "mod.json": ABOUT,
    ...files,
  })) {
    await mkdir(dirname(join(home, path)), { recursive: true });
    await writeFile(
      join(home, path),
      Buffer.isBuffer(content) || typeof content === "string"
        ? content
        : JSON.stringify(content),
    );
  }
  return loadMod(home);
}

const image = (answer: string, more: object = {}): object => ({
  answer,
  url: `https://upload.wikimedia.org/${encodeURIComponent(answer)}.jpg`,
  ...more,
});

void test("lit un mod, ses sous-thèmes, ses choix et ses indices", async () => {
  const { view, themes, questions } = await load("complet", {
    "pictures/jeux/theme.json": {
      name: "Jeux",
      question: "C'est quel jeu ?",
      color: "green",
      themes: [
        {
          name: "Objets",
          themes: [{ name: "Épées", items: [image("A", { set: "lot" })] }],
        },
      ],
    },
    "pictures/jeux/lieux/theme.json": {
      name: "Lieux",
      items: [
        image("B", {
          choices: ["B", "C", "D", "E", "F"],
          hints: [
            { at: 80, text: "Fin" },
            { at: 20, text: "Début" },
          ],
        }),
        { answer: "G", file: "./media/g.png" },
      ],
    },
    "pictures/jeux/lieux/media/g.png": PNG,
  });
  assert.deepEqual(view.problems, []);
  assert.equal(view.counts.image, 3);
  assert.deepEqual(
    themes.map(({ id, path, isPlayable }) => [id, path.join(">"), isPlayable]),
    [
      ["complet/pictures/jeux", "Jeux", false],
      ["complet/pictures/jeux/objets", "Jeux>Objets", false],
      ["complet/pictures/jeux/objets/epees", "Jeux>Objets>Épées", true],
      ["complet/pictures/jeux/lieux", "Jeux>Lieux", true],
    ],
  );
  const sword = questions.find(({ answer }) => answer === "A");
  assert.equal(sword?.in.question, "C'est quel jeu ?");
  assert.equal(sword.in.color, "green");
  assert.equal(sword.in.root, "complet/pictures/jeux");
  const place = questions.find(({ answer }) => answer === "B");
  assert.deepEqual(place?.wrong, ["C", "D", "E", "F"]);
  assert.deepEqual(
    place.hints.map(({ at }) => at),
    [20, 80],
  );
});

void test("refuse tout ce qui sort du dossier du thème", async () => {
  await writeFile(join(root, "secret.png"), PNG);
  const bad = [
    "../secret.png",
    "../../../../secret.png",
    "media/../../secret.png",
    "..\\secret.png",
    join(root, "secret.png"),
    "/etc/passwd",
    "C:/Windows/win.ini",
    "file:///etc/passwd",
    "https://upload.wikimedia.org/a.png",
    "media//a.png",
    ".cache/a.png",
    "a.png\0.jpg",
    "theme.json",
    "absent.png",
    "media",
  ];
  const { view, questions } = await load("mechant", {
    "pictures/a/theme.json": {
      name: "A",
      items: bad.map((file) => ({ answer: "x", file })),
    },
    "pictures/a/media/b.png": PNG,
  });
  assert.equal(questions.length, 0);
  assert.equal(view.problemCount, bad.length);
});

void test("ne suit pas un lien qui sort du dossier", async (t) => {
  const home = join(root, "lien");
  const outside = join(root, "dehors");
  await mkdir(home, { recursive: true });
  await mkdir(outside, { recursive: true });
  await writeFile(join(outside, "a.png"), PNG);
  try {
    // « junction » se crée sans droits sous Windows.
    await symlink(outside, join(home, "media"), "junction");
  } catch {
    t.skip("Pas de lien possible ici");
    return;
  }
  await assert.rejects(
    locate({ home, path: "media/a.png" }),
    /sort du dossier/,
  );
});

void test("n'accepte que les sites connus", () => {
  for (const url of [
    "http://upload.wikimedia.org/a.jpg",
    "https://upload.wikimedia.org.evil.test/a.jpg",
    "https://upload.wikimedia.org@evil.test/a.jpg",
    "https://upload.wikimedia.org:8443/a.jpg",
    "https://evilwiki.gg/a.png",
    "https://wiki.gg/a.png",
    "https://raw.githubusercontent.com/evil/repo/a.png",
    "https://raw.githubusercontent.com/PokeAPI/../evil/a.png",
    "https://127.0.0.1/a.png",
    "https://localhost/a.png",
    "file:///etc/passwd",
    "data:image/png;base64,AAAA",
    "",
  ]) {
    assert.equal(isKnownSite(url, "image"), false, url);
  }
  assert.ok(isKnownSite("https://terraria.wiki.gg/images/Zenith.png", "image"));
  assert.ok(!isKnownSite("https://terraria.wiki.gg/a.mp4", "video"));
});

void test("garde le reste quand une question a une erreur", async () => {
  const { view, questions } = await load("erreurs", {
    "pictures/a/theme.json": {
      name: "A",
      items: [
        image("Un"),
        image("Deux", { hint: [] }),
        { answer: "Trois" },
        { answer: "Quatre", url: "https://evil.test/a.png" },
        { answer: "Cinq", file: "faux.png" },
        image("Six", { hints: [{ at: 120, text: "Trop tard" }] }),
        image("Un"),
      ],
    },
    "pictures/a/faux.png": "<svg onload=alert(1)>",
    "pictures/casse/theme.json": "{",
    "inconnu/b/theme.json": {},
  });
  assert.equal(questions.length, 1);
  const all = view.problems.join("\n");
  for (const expected of [
    /« Deux », n° 2/,
    /« Trois », n° 3 : il faut un seul/,
    /« evil\.test » n'est pas un site autorisé/,
    /« faux\.png » n'est pas une image/,
    /« Six »/,
    /déjà dans ce mod/,
    /casse\/theme\.json : ce n'est pas du JSON/,
    /inconnu\/ : ce n'est pas une catégorie/,
  ]) {
    assert.match(all, expected);
  }
});

void test("un mod sans mod.json se montre, avec son problème", async () => {
  const { view } = await load("vide", { "mod.json": "[]" });
  assert.equal(view.name, "vide");
  assert.match(view.problems[0] ?? "", /^mod\.json/);
});

void test("lit les traductions, et les accepte comme réponses", async () => {
  const { view, themes, questions } = await load("langues", {
    "locales/en.json": { Requins: "Sharks", "Les Dents de la mer": "Jaws" },
    "locales/fr.json": "pas du json",
    "pictures/a/theme.json": {
      name: "Requins",
      items: [image("Les Dents de la mer")],
    },
  });
  assert.deepEqual(view.languages, ["en"]);
  assert.match(view.problems[0] ?? "", /^locales\/fr\.json/);
  assert.deepEqual(themes[0]?.paths, { en: ["Sharks"] });
  assert.deepEqual(questions[0]?.aliases, ["Jaws"]);
});

void test("place une question sur la carte du mod", async () => {
  const { view, maps, questions } = await load("cartes", {
    "geoguesser/ile/theme.json": {
      name: "Île",
      maps: { ile: { name: "L'île", file: "carte.png", ratio: 0.5 } },
      items: [
        image("Plage", { x: 0.1, y: 0.2 }),
        image("Port", { map: "autre", x: 0, y: 0 }),
        image("Phare"),
      ],
    },
    "geoguesser/ile/carte.png": PNG,
  });
  assert.equal(maps[0]?.id, "cartes.geoguesser.ile.ile");
  assert.equal(questions.length, 1);
  assert.equal(view.problemCount, 2);
});

void test("reconnaît un fichier à son contenu", () => {
  assert.equal(readType(PNG), "image/png");
  assert.equal(readType(Buffer.from("ID3\u0004")), "audio/mpeg");
  assert.equal(readType(Buffer.from("<svg>")), null);
  assert.equal(readType(Buffer.alloc(0)), null);
});

void test("accepte autant de boutons qu'un thème peut en avoir", () => {
  const choose = (choice: number): unknown =>
    parseMessage(JSON.stringify({ type: "choose", choice }));
  assert.ok(choose(5));
  assert.equal(choose(6), null);
});

void test("traduit la question d'un thème qui n'en a pas", () => {
  assert.equal(translate({}, "en", "C'est réel ?"), "Is this real?");
  assert.equal(translate({}, "fr", "C'est réel ?"), "C'est réel ?");
  const words = { en: new Map([["C'est où ?", "Which island?"]]) };
  assert.equal(translate(words, "en", "C'est où ?"), "Which island?");
});

void test("le jeu de base se lit sans une question sautée", async () => {
  const base = await loadMod(
    fileURLToPath(new URL("../../mods/base", import.meta.url)),
  );
  assert.deepEqual(base.view.problems, []);
});
