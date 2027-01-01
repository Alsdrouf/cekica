import type { PackId, Period, QuestionDraft } from "../contract.js";

export type Question = QuestionDraft & {
  id: string;
  pack: PackId;
  /** Les mauvais choix viennent du même groupe, pour que ce soit crédible. */
  group: string;
  /** Seulement pour les musiques et les jeux. */
  period: Period | null;
};

/** Une question des packs, telle que scripts/build-packs.mts l'écrit. */
export type PackedQuestion = Omit<
  Question,
  "id" | "wrong" | "prompt" | "period"
> & {
  prompt?: string;
  year?: number;
};
