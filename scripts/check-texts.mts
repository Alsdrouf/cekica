/**
 * Vérifie que chaque texte du site a sa traduction dans src/locales/en.json, et qu'aucune
 * ne reste d'un texte disparu. Le français sert de clé, donc il n'a pas de fichier.
 */
import { readdir, readFile } from "node:fs/promises";

import ts from "typescript";

import { CATEGORIES, ORIGIN_LABELS, TEAMS } from "../backend/src/contract.ts";

const ROOT = new URL("../", import.meta.url);
const english = JSON.parse(
  await readFile(new URL("src/locales/en.json", ROOT), "utf8"),
) as Record<string, string>;

const texts = new Set<string>([
  ...Object.values(CATEGORIES).flatMap(({ label, description }) => [
    label,
    description,
  ]),
  ...Object.values(ORIGIN_LABELS),
  ...TEAMS.map(({ name }) => name),
]);
/** Une constante du site, traduite là où elle est montrée. */
const isSentence = (text: string): boolean =>
  // Un tracé SVG commence aussi par une majuscule.
  !/^M-?\d/.test(text) && /^[«\p{Lu}].*(?:[éèêàçù' ]|e$|es$)/u.test(text);

async function readTexts(folder: string, only = /\.tsx?$/): Promise<void> {
  const files = await readdir(new URL(folder, ROOT), { recursive: true });
  for (const file of files.filter((name) => only.test(name))) {
    const path = `${folder}${file.replaceAll("\\", "/")}`;
    const source = ts.createSourceFile(
      path,
      await readFile(new URL(path, ROOT), "utf8"),
      ts.ScriptTarget.Latest,
      true,
    );
    const visit = (node: ts.Node): void => {
      if (ts.isStringLiteralLike(node)) {
        const { parent } = node;
        const called =
          ts.isCallExpression(parent) || ts.isNewExpression(parent)
            ? parent.expression.getText()
            : "";
        const isShown =
          called === "t" ||
          /refuse|refine|(?:Exception|Error)$/.test(called) ||
          ts.isReturnStatement(parent) ||
          (ts.isPropertyAssignment(parent) &&
            ["text", "title", "label", "description"].includes(
              parent.name.getText(),
            )) ||
          (folder === "src/" && !ts.isImportDeclaration(parent));
        const isLabel =
          ts.isPropertyAssignment(parent) &&
          ["label", "text"].includes(parent.name.getText());
        if (isShown && (called === "t" || isLabel || isSentence(node.text))) {
          texts.add(node.text);
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
  }
}
await readTexts("src/");
await readTexts("backend/src/admin/");
await readTexts("backend/src/rooms/");
// Les autres ne parlent qu'à celui qui écrit un mod à la main.
await readTexts("backend/src/mods/", /^(?:install|mods\.service)\.ts$/);

// L'en-tête d'un fichier WAV, et ce que la page dit avant de connaître la langue.
for (const text of [
  "",
  "WAVEfmt ",
  "Fichier supprimé",
  "Héberger",
  "Quiz pixelisé et blind test entre amis, avec vos téléphones comme manettes",
]) {
  texts.delete(text);
}

const missing = [...texts].filter((text) => !(text in english));
const extra = Object.keys(english).filter((text) => !texts.has(text));
for (const text of missing) console.error(`À traduire : ${text}`);
for (const text of extra) console.error(`Ne sert plus : ${text}`);
if (missing.length + extra.length > 0) process.exitCode = 1;
