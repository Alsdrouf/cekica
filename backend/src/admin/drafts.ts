import { BadRequestException } from "@nestjs/common";
import { z } from "zod";

import {
  ANSWER_LENGTH,
  MAP_IDS,
  ORIGINS,
  THEME_IDS,
  THEMES,
  sourceKindOf,
  type QuestionDraft,
} from "../contract.js";

const text = (max: number): z.ZodString =>
  z.string().trim().min(1, "Il manque un texte.").max(max);

export const signInSchema = z.object({ code: z.string().max(200) });
export const searchSchema = z.object({ q: text(300) });
export const hideSchema = z.object({ isHidden: z.boolean() });

/** Les sites où le jeu prend ses images : le serveur n'ira pas chercher n'importe quelle adresse. */
export const photoUrl = z
  .url({
    protocol: /^https$/,
    hostname:
      /^(?:(?:upload|thumb)\.wikimedia\.org|shared\.akamai\.steamstatic\.com|static\.tvmaze\.com|(?:eldenring|apexlegends)\.wiki\.gg)$/,
  })
  .max(1000);
const track = z.number().int().positive();

/** Les extraits que l'iTunes Store montre à tout le monde. */
export const videoUrl = z
  .url({ protocol: /^https$/, hostname: /^video-ssl\.itunes\.apple\.com$/ })
  .max(1000);
const start = z
  .number()
  .min(0)
  .max(3 * 3600);
const share = z.number().min(0).max(1);
const place = {
  map: z.union([z.enum(MAP_IDS), z.uuid()]),
  mapName: text(ANSWER_LENGTH),
  ratio: z.number().min(0.1).max(10),
  x: share,
  y: share,
};

const sourceSchema = z.union([
  z.object({ kind: z.literal("video"), url: videoUrl, start }),
  z.object({ kind: z.literal("video"), file: z.uuid(), start }),
  z.object({ kind: z.literal("geo"), url: photoUrl, ...place }),
  z.object({ kind: z.literal("geo"), file: z.uuid(), ...place }),
  z.object({ kind: z.literal("image"), url: photoUrl }),
  z.object({ kind: z.literal("image"), file: z.uuid() }),
  z.object({
    kind: z.literal("audio"),
    track,
    title: z.string().max(200),
    artist: z.string().max(200),
  }),
  z.object({
    kind: z.literal("audio"),
    file: z.uuid(),
    title: z.string().trim().max(200),
    artist: z.string().trim().max(200),
  }),
]);

export const draftSchema: z.ZodType<QuestionDraft> = z
  .object({
    theme: z.enum(THEME_IDS),
    origin: z.enum(ORIGINS),
    answer: text(ANSWER_LENGTH),
    aliases: z.array(text(ANSWER_LENGTH)).max(12),
    wrong: z.array(text(ANSWER_LENGTH)).max(3),
    prompt: text(ANSWER_LENGTH).nullable(),
    source: sourceSchema,
  })
  .refine(
    ({ theme, source }) =>
      sourceKindOf(theme) === source.kind && !THEMES[theme].isClosed,
    "Ce thème n'accepte pas ce genre de fichier.",
  )
  .refine(
    ({ theme, answer }) => THEMES[theme].choices?.includes(answer) ?? true,
    "Cette réponse n'est pas possible dans ce thème.",
  );

/** Ce que l'aperçu sait montrer : `?url=`, `?video=`, `?file=` ou `?track=`. */
export const previewSchema = z.union([
  z
    .object({ url: photoUrl })
    .transform(({ url }) => ({ kind: "image" as const, url })),
  z.object({ video: videoUrl }).transform(({ video }) => ({
    kind: "video" as const,
    url: video,
    start: 0,
  })),
  z.object({ file: z.uuid() }),
  z.object({ track: z.coerce.number().pipe(track) }).transform((found) => ({
    kind: "audio" as const,
    title: "",
    artist: "",
    ...found,
  })),
]);

export function parse<T>(schema: z.ZodType<T>, value: unknown): T {
  const result = schema.safeParse(value);
  if (result.success) return result.data;
  throw new BadRequestException(
    result.error.issues[0]?.message ?? "Demande invalide.",
  );
}
