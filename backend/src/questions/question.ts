import type { Language, QuestionDraft, Theme } from "../contract.js";

/** `at` : à quel pourcentage du temps l'indice se montre. */
export type Hint = { at: number; text: string };

/** Pour chaque langue, le texte d'origine et sa traduction. */
export type Words = Partial<Record<Language, ReadonlyMap<string, string>>>;

export type Question = QuestionDraft & {
  id: string;
  in: Theme;
  /** Les mauvais choix viennent du même groupe, pour que ce soit crédible. */
  group: string;
  /** Seulement pour les musiques et les jeux. */
  year: number | null;
  hints: Hint[];
  words: Words;
};

/** Le texte dans cette langue, ou tel quel si le mod ne le traduit pas. */
/** Les textes du serveur, pour un thème sans question et les questions de l'admin. */
const OWN_WORDS: Words = {
  en: new Map([
    ["C'est quoi, ça ?", "What's this?"],
    ["C'est quoi, cette musique ?", "What's this music?"],
    ["Ça vient d'où ?", "Where is this from?"],
    ["C'est où ?", "Where is this?"],
    ["C'est quel jeu ?", "Which game is this?"],
    ["C'est quoi, cet endroit ?", "What's this place?"],
    ["Quelle est la bonne réponse ?", "What's the right answer?"],
    ["C'est réel ?", "Is this real?"],
    ["C'est qui, ça ?", "Who's this?"],
    ["Vraie photo ou image IA ?", "Real photo or AI image?"],
    ["Vraie photo", "Real photo"],
    ["Image IA", "AI image"],
  ]),
};

export const translate = (
  words: Words,
  language: Language,
  text: string,
): string =>
  words[language]?.get(text) ?? OWN_WORDS[language]?.get(text) ?? text;
