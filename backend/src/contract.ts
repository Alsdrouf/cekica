/** Ce que le serveur et les pages partagent. */

export const APP_NAME = "Cékiça";

export const PACK_IDS = ["stars", "film", "serie", "jeu", "tube"] as const;
export type PackId = (typeof PACK_IDS)[number];
export type MediaKind = "image" | "audio";

type Pack = {
  label: string;
  description: string;
  question: string;
  kind: MediaKind;
  /** Une couleur de Mantine. */
  color: string;
};

export const PACKS: Readonly<Record<PackId, Pack>> = {
  stars: {
    label: "Stars pixelisées",
    description: "La photo devient nette petit à petit",
    question: "C'est qui, ça ?",
    kind: "image",
    color: "yellow",
  },
  film: {
    label: "Musiques de film",
    description: "Blind test cinéma",
    question: "C'est quel film ?",
    kind: "audio",
    color: "red",
  },
  serie: {
    label: "Séries et animés",
    description: "Blind test génériques",
    question: "C'est quelle série ?",
    kind: "audio",
    color: "grape",
  },
  jeu: {
    label: "Jeux vidéo",
    description: "Blind test manette en main",
    question: "C'est quel jeu ?",
    kind: "audio",
    color: "green",
  },
  tube: {
    label: "Gros tubes",
    description: "Trouve l'artiste",
    question: "C'est quel artiste ?",
    kind: "audio",
    color: "cyan",
  },
};

export const ORIGINS = ["fr", "us", "jp", "world"] as const;
export type Origin = (typeof ORIGINS)[number];

export const ORIGIN_LABELS: Readonly<Record<Origin, string>> = {
  fr: "Français",
  us: "Américain",
  jp: "Japonais",
  world: "Reste du monde",
};

export const THEME_IDS = [
  "cinema",
  "musique",
  "media",
  "foot",
  "sport",
  "histoire",
  "tech",
  "maison",
  "film",
  "anim",
  "serie",
  "anime",
  "enfance",
  "jeurecent",
  "jeuretro",
  "variete",
  "pop",
  "rock",
  "rap",
] as const;
export type ThemeId = (typeof THEME_IDS)[number];

/** Les parties d'un pack, que l'hôte peut choisir une par une. */
export const THEMES: Readonly<
  Record<ThemeId, { pack: PackId; label: string }>
> = {
  cinema: { pack: "stars", label: "Cinéma" },
  musique: { pack: "stars", label: "Musique" },
  media: { pack: "stars", label: "Télé et web" },
  foot: { pack: "stars", label: "Foot" },
  sport: { pack: "stars", label: "Autres sports" },
  histoire: { pack: "stars", label: "Politique et histoire" },
  tech: { pack: "stars", label: "Tech et business" },
  maison: { pack: "stars", label: "Fait maison" },
  film: { pack: "film", label: "Films" },
  anim: { pack: "film", label: "Films d'animation" },
  serie: { pack: "serie", label: "Séries" },
  anime: { pack: "serie", label: "Animés" },
  enfance: { pack: "serie", label: "Dessins animés" },
  jeurecent: { pack: "jeu", label: "Depuis 2004" },
  jeuretro: { pack: "jeu", label: "Rétro, avant 2004" },
  variete: { pack: "tube", label: "Variété" },
  pop: { pack: "tube", label: "Pop et dance" },
  rock: { pack: "tube", label: "Rock" },
  rap: { pack: "tube", label: "Rap" },
};

/** D'où vient l'image ou le son. `file` : envoyé par l'admin. */
export type QuestionSource =
  | { kind: "image"; url: string }
  | { kind: "image"; file: string }
  | { kind: "audio"; track: number; title: string; artist: string }
  | { kind: "audio"; file: string; title: string; artist: string };

/** Ce que l'admin remplit. */
export type QuestionDraft = {
  theme: ThemeId;
  origin: Origin;
  answer: string;
  /** Autres réponses acceptées quand on tape au clavier. */
  aliases: string[];
  /** Mauvais choix imposés. Le jeu trouve ceux qui manquent. */
  wrong: string[];
  /** À la place de « C'est qui, ça ? ». */
  prompt: string | null;
  source: QuestionSource;
};

export type AdminQuestion = QuestionDraft & {
  id: string;
  isCustom: boolean;
  isHidden: boolean;
};

/** `answer` : le nom de la page, null quand c'est celui d'un fichier. */
export type PhotoResult = { title: string; answer: string | null; url: string };
export type TrackResult = {
  track: number;
  title: string;
  artist: string;
  album: string;
};

/** `video` : ce que YouTube dit du lien donné. */
export type TrackSearch = {
  video: { title: string; author: string } | null;
  tracks: TrackResult[];
};

export const ANSWER_LENGTH = 60;
/** À envoyer avec chaque changement, pour qu'un autre site ne puisse pas en faire. */
export const ADMIN_HEADER = "x-cekica";

/** Combien de questions il y a pour un thème et une origine. */
export type CatalogEntry = { theme: ThemeId; origin: Origin; count: number };

export const ROUND_COUNTS = [5, 10, 15, 20, 30] as const;
export const ROUND_SECONDS = [10, 15, 20, 30] as const;
export const ANSWER_MODES = ["choices", "typed"] as const;
/** 0 : chacun pour soi. */
export const TEAM_COUNTS = [0, 2, 3, 4] as const;
/** Le nom et une couleur de Mantine. */
export const TEAMS = [
  { name: "Homards", color: "red" },
  { name: "Dauphins", color: "blue" },
  { name: "Geckos", color: "green" },
  { name: "Pieuvres", color: "grape" },
] as const;
export const REACTIONS = ["😂", "🔥", "😱", "👏", "💀", "🧠"] as const;
export const NAME_LENGTH = 14;
export const CODE_LENGTH = 4;
/** Perdu quand on a joué « Quitte ou double » pour rien. */
export const DOUBLE_LOSS = 300;
/** Perdu quand on a buzzé pour rien. */
export const BUZZ_LOSS = 200;

export type Settings = {
  /** Un pack est joué dès qu'un de ses thèmes est là. */
  themes: ThemeId[];
  origins: Origin[];
  rounds: number;
  seconds: number;
  answers: (typeof ANSWER_MODES)[number];
  /** Le premier qui buzze répond, les autres attendent. */
  buzzer: boolean;
  /** Combien d'équipes, 0 pour jouer chacun pour soi. */
  teams: number;
  /** Image et son aussi sur les téléphones, pour jouer à distance. */
  onPhones: boolean;
};

/** Combien de questions ces réglages laissent. */
export function countQuestions(
  catalog: readonly CatalogEntry[],
  { themes, origins }: Pick<Settings, "themes" | "origins">,
): number {
  return catalog
    .filter(
      ({ theme, origin }) => themes.includes(theme) && origins.includes(origin),
    )
    .reduce((sum, { count }) => sum + count, 0);
}

export type Phase =
  "lobby" | "loading" | "intro" | "question" | "reveal" | "podium";

export type PlayerView = {
  id: string;
  name: string;
  avatar: number;
  score: number;
  /** Gagné ou perdu à la dernière manche. */
  delta: number;
  streak: number;
  rank: number;
  hasAnswered: boolean;
  wasRight: boolean;
  isDoubling: boolean;
  isConnected: boolean;
  /** Sa place dans TEAMS. */
  team: number | null;
  /** S'est trompé au buzzer, lui ou quelqu'un de son équipe. */
  isOut: boolean;
};

export type TeamView = {
  team: number;
  score: number;
  delta: number;
  rank: number;
};

/** Celui qui a buzzé. L'image et la musique attendent sa réponse. */
export type BuzzView = {
  playerId: string;
  /** Millisecondes. */
  left: number;
  total: number;
};

export type QuestionView = {
  pack: PackId;
  prompt: string;
  media: string;
  choices: string[] | null;
  /** Choix déjà tentés au buzzer, et faux. */
  out: number[];
};

export type AnswerView = {
  text: string;
  /** Titre et interprète, pour les musiques. */
  detail: string | null;
  choice: number | null;
  /** Combien de joueurs ont pris chaque choix. */
  picks: number[];
};

export type Award = { title: string; text: string; playerId: string };

/** Ce que seul ce joueur voit. */
export type MeView = {
  id: string;
  choice: number | null;
  /** Tapé en dernier, quand ce n'était pas ça. */
  miss: { text: string; isClose: boolean } | null;
  hasDouble: boolean;
  hasHint: boolean;
  /** Choix écartés par l'indice. */
  removed: number[];
  /** « H____ P_____ », quand on tape la réponse. */
  letters: string | null;
};

export type RoomView = {
  code: string;
  phase: Phase;
  settings: Settings;
  round: number;
  rounds: number;
  /** Millisecondes. */
  left: number;
  total: number;
  isPaused: boolean;
  players: PlayerView[];
  /** Les équipes, la première d'abord. Vide si on joue chacun pour soi. */
  teams: TeamView[];
  buzz: BuzzView | null;
  question: QuestionView | null;
  answer: AnswerView | null;
  awards: Award[];
  me: MeView | null;
};

export type ServerMessage =
  | { type: "room"; room: RoomView }
  /** `lan` : l'adresse de cette machine sur le Wi-Fi, si elle est connue. */
  | {
      type: "hosting";
      key: string;
      lan: string | null;
      catalog: CatalogEntry[];
    }
  /** L'admin vient de changer les questions. */
  | { type: "catalog"; catalog: CatalogEntry[] }
  | { type: "joined"; key: string }
  | { type: "reaction"; playerId: string; reaction: number }
  /** `isFinal` : la partie n'existe plus, ou on en est sorti. */
  | { type: "problem"; text: string; isFinal: boolean };

export type ClientMessage =
  | { type: "host"; key?: string | undefined }
  | {
      type: "join";
      code: string;
      name: string;
      avatar: number;
      key?: string | undefined;
    }
  /** Pour l'hôte. */
  | { type: "settings"; settings: Settings }
  | { type: "start" }
  | { type: "next" }
  | { type: "pause" }
  | { type: "lobby" }
  | { type: "kick"; playerId: string }
  | { type: "shuffle" }
  /** Pour les joueurs. */
  | { type: "choose"; choice: number }
  | { type: "guess"; text: string }
  | { type: "team"; team: number }
  | { type: "buzz" }
  | { type: "double" }
  | { type: "hint" }
  | { type: "react"; reaction: number }
  | { type: "leave" };
