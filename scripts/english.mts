/** L'anglais du jeu de base. Un texte absent d'ici se dit pareil dans les deux langues. */
import { readFileSync } from "node:fs";

const TABLE = JSON.parse(
  readFileSync(new URL("english.json", import.meta.url), "utf8"),
) as Record<string, string>;

/** Les phrases faites par build-packs.mts autour d'un nom ou d'une légende. */
const SENTENCES: readonly (readonly [RegExp, string])[] = [
  [/^Lequel est le vrai logo \? \((.+)\)$/, "Which is the real logo? ($1)"],
  [/^(.+) : vrai ou faux logo \?$/, "$1: real or fake logo?"],
  [/^(.+)\. Faite avec une IA$/, "$1. Made with AI"],
  [/^(.+)\. Faite avec (.+)$/, "$1. Made with $2"],
  [/^(.+)\. Photo de (\d+)$/, "$1. Photo from $2"],
];

export function english(text: string): string | undefined {
  const known = TABLE[text];
  if (known !== undefined) return known;
  for (const [pattern, sentence] of SENTENCES) {
    const [, subject] = pattern.exec(text) ?? [];
    if (subject === undefined) continue;
    return text
      .replace(pattern, sentence)
      .replace(subject, () => TABLE[subject] ?? subject);
  }
  return undefined;
}
