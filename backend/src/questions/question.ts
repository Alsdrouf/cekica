import type { PackId, QuestionDraft } from "../contract.js";

export type Question = QuestionDraft & {
  id: string;
  pack: PackId;
  /** Les mauvais choix viennent du même groupe, pour que ce soit crédible. */
  group: string;
};

/** Une question des packs, telle que scripts/build-packs.mts l'écrit. */
export type PackedQuestion = Omit<Question, "id" | "wrong" | "prompt">;
