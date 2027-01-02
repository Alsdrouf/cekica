import { z } from "zod";

import {
  ANSWER_MODES,
  CODE_LENGTH,
  DOUBLE_MODES,
  GEO_MODES,
  LANGUAGES,
  NAME_LENGTH,
  ORIGINS,
  PIXEL_LEVELS,
  REACTIONS,
  ROUND_COUNTS,
  ROUND_SECONDS,
  TEAM_COUNTS,
  TEAMS,
  type ClientMessage,
} from "../contract.js";

const key = z.string().max(64).optional();

const unique = <T>(values: T[]): T[] => [...new Set(values)];

const year = z.int().min(0).max(2100).nullable();

const settings = z
  .object({
    // Le salon écarte ceux qui n'existent pas.
    themes: z.array(z.string().max(300)).min(1).max(5000).transform(unique),
    origins: z.array(z.enum(ORIGINS)).min(1).transform(unique),
    years: z
      .tuple([year, year])
      .refine(([from, to]) => from === null || to === null || from <= to),
    language: z.enum(LANGUAGES),
    rounds: z.literal(ROUND_COUNTS),
    seconds: z.literal(ROUND_SECONDS),
    answers: z.enum(ANSWER_MODES),
    buzzer: z.boolean(),
    geo: z.enum(GEO_MODES),
    places: z.enum(GEO_MODES),
    pixels: z
      .int()
      .min(0)
      .max(PIXEL_LEVELS.length - 1),
    teams: z.literal(TEAM_COUNTS),
    onPhones: z.boolean(),
    doubles: z.enum(DOUBLE_MODES),
    fifty: z.boolean(),
  })
  .transform((settings) => ({
    ...settings,
    buzzer: settings.buzzer && settings.answers !== "judged",
  }));

const profile = {
  name: z
    .string()
    .trim()
    .min(1)
    // Sans couper un emoji en deux.
    .transform((name) => Array.from(name).slice(0, NAME_LENGTH).join("")),
  avatar: z.int().min(0).max(0xffff_ffff),
};

const clientMessage: z.ZodType<ClientMessage> = z.discriminatedUnion("type", [
  z.object({ type: z.literal("host"), key }),
  z.object({
    type: z.literal("join"),
    code: z.string().trim().toUpperCase().length(CODE_LENGTH),
    ...profile,
    key,
  }),
  z.object({ type: z.literal("settings"), settings }),
  z.object({ type: z.literal("start") }),
  z.object({ type: z.literal("next") }),
  z.object({ type: z.literal("pause") }),
  z.object({ type: z.literal("lobby") }),
  z.object({ type: z.literal("kick"), playerId: z.string().max(64) }),
  z.object({ type: z.literal("shuffle") }),
  z.object({ type: z.literal("play"), ...profile }),
  z.object({
    type: z.literal("verdict"),
    playerId: z.string().max(64),
    isRight: z.boolean(),
  }),
  z.object({
    type: z.literal("team"),
    team: z
      .int()
      .min(0)
      .max(TEAMS.length - 1),
  }),
  z.object({
    type: z.literal("pin"),
    x: z.number().min(0).max(1),
    y: z.number().min(0).max(1),
  }),
  z.object({ type: z.literal("keep") }),
  z.object({ type: z.literal("buzz") }),
  z.object({ type: z.literal("choose"), choice: z.int().min(0).max(5) }),
  z.object({
    type: z.literal("guess"),
    text: z.string().trim().min(1).max(60),
  }),
  z.object({ type: z.literal("double") }),
  z.object({ type: z.literal("hint") }),
  z.object({
    type: z.literal("react"),
    reaction: z
      .int()
      .min(0)
      .max(REACTIONS.length - 1),
  }),
  z.object({ type: z.literal("leave") }),
]);

/** Null pour ce que les pages n'envoient jamais. */
export function parseMessage(text: string): ClientMessage | null {
  try {
    return clientMessage.safeParse(JSON.parse(text)).data ?? null;
  } catch {
    return null;
  }
}
