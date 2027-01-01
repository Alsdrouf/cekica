/** Ce qu'on peut écrire dans les fichiers d'un mod. mods/README.md l'explique. */
import { z } from "zod";

import {
  ANSWER_LENGTH,
  COLORS,
  NEAR,
  ORIGINS,
  PROMPT_LENGTH,
  type MediaKind,
  KINDS,
  MOD_FOLDERS,
} from "../contract.js";

z.config(z.locales.fr());

/** Le dossier de chaque catégorie. */
export const FOLDERS = Object.fromEntries(
  KINDS.map((kind) => [MOD_FOLDERS[kind], kind]),
) as Readonly<Record<string, MediaKind>>;

const text = (max: number): z.ZodString => z.string().trim().min(1).max(max);
const answer = text(ANSWER_LENGTH);
const share = z.number().min(0).max(1);

export const modSchema = z.strictObject({
  format: z.literal(1),
  name: text(60),
  version: text(30),
  authors: z.array(text(60)).max(30).default([]),
  url: z
    .url({ protocol: /^https?$/ })
    .max(300)
    .optional(),
  description: text(500).optional(),
});

const mapSchema = z.strictObject({
  name: answer,
  file: text(300).optional(),
  url: text(1000).optional(),
  /** Hauteur divisée par largeur. */
  ratio: z.number().min(0.1).max(10).default(1),
  /** À quelle part de la largeur un point compte comme trouvé. */
  near: z.number().min(0.005).max(0.5).default(NEAR),
  /** Le nom du jeu, puis les autres qu'on accepte. */
  games: z.array(answer).min(1).max(20).optional(),
});
export type MapEntry = z.infer<typeof mapSchema>;

const themeShape = {
  name: text(60),
  question: text(ANSWER_LENGTH).optional(),
  color: z.enum(COLORS).optional(),
  /** Des gens : l'image est coupée en carré, et le nom de famille suffit comme réponse. */
  people: z.boolean().optional(),
  /** Les seules réponses du thème, comme « Vrai » et « Faux ». */
  fixedChoices: z.array(answer).min(2).max(6).optional(),
  closed: z.boolean().optional(),
  /** Sa place parmi ses voisins, les plus petits d'abord. */
  order: z.number().optional(),
  maps: z.record(z.string().regex(/^[a-z0-9_-]{1,40}$/i), mapSchema).optional(),
  // Vérifiées une par une : une erreur ne doit pas faire perdre les autres.
  items: z.array(z.unknown()).max(20_000).default([]),
  themes: z.array(z.unknown()).max(200).default([]),
};
export const themeSchema = z.strictObject(themeShape);
export type ThemeEntry = z.infer<typeof themeSchema>;

export const itemSchema = z.strictObject({
  answer,
  aliases: z.array(answer).max(20).default([]),
  /** Les réponses proposées, avec ou sans la bonne. Vide : celles des autres questions. */
  choices: z.array(answer).max(100).default([]),
  hints: z
    .array(z.strictObject({ at: z.number().min(0).max(100), text: text(120) }))
    .max(10)
    .default([]),
  question: text(PROMPT_LENGTH).optional(),
  detail: text(200).optional(),
  year: z.int().min(0).max(2100).optional(),
  origin: z.enum(ORIGINS).default("world"),
  /** Les questions du même lot servent d'abord de mauvais choix entre elles. */
  set: text(60).optional(),

  file: text(300).optional(),
  url: text(1000).optional(),
  deezer: z.int().positive().optional(),
  logo: text(1000).optional(),

  title: z.string().trim().max(200).optional(),
  artist: z.string().trim().max(200).optional(),
  start: z
    .number()
    .min(0)
    .max(3 * 3600)
    .optional(),
  map: z.string().optional(),
  x: share.optional(),
  y: share.optional(),
  brand: answer.optional(),
  twists: z
    .array(
      z
        .array(z.tuple([z.string().min(1).max(5000), z.string().max(5000)]))
        .max(200),
    )
    .max(3)
    .optional(),
});
export type ItemEntry = z.infer<typeof itemSchema>;

/** Le texte d'origine, puis sa traduction : le format JSON d'i18next, sans sous-clés. */
export const localeSchema = z.record(z.string(), z.string().trim().max(500));

/** La première erreur, en une ligne. */
export function explain({ issues }: z.ZodError): string {
  const [issue] = issues;
  if (!issue) return "illisible";
  const place = issue.path.map(String).join(" › ");
  return place ? `${place} : ${issue.message}` : issue.message;
}
