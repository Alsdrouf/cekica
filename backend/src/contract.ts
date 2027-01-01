/** Ce que le serveur et les pages partagent. */

export const APP_NAME = "Cékiça";

export const KINDS = ["image", "audio", "video", "geo", "real"] as const;
export type MediaKind = (typeof KINDS)[number];

/** Les grandes catégories, selon ce qu'il faut reconnaître. */
export const CATEGORIES: Readonly<
  Record<MediaKind, { label: string; description: string }>
> = {
  image: {
    label: "Photo",
    description: "Pixelisée, puis de plus en plus nette",
  },
  audio: { label: "Musique", description: "30 secondes pour reconnaître" },
  video: { label: "Vidéo", description: "Un court extrait" },
  geo: {
    label: "Géoguesser",
    description: "Une vue du jeu, et un point à poser sur sa carte",
  },
  real: { label: "Est-ce réel ?", description: "Des images à démasquer" },
};

export const PACK_IDS = [
  "film",
  "serie",
  "jeu",
  "tube",
  "stars",
  "photojeu",
  "photoserie",
  "videofilm",
  "videoserie",
  "carte",
  "ia",
  "logo",
] as const;
export type PackId = (typeof PACK_IDS)[number];

type Pack = {
  kind: MediaKind;
  label: string;
  question: string;
  /** Une couleur de Mantine. */
  color: string;
  /** Montrer toute l'image. Sinon elle est coupée en carré autour du visage. */
  isWhole?: boolean;
};

export const PACKS: Readonly<Record<PackId, Pack>> = {
  film: {
    kind: "audio",
    label: "Films",
    question: "C'est quel film ?",
    color: "red",
  },
  serie: {
    kind: "audio",
    label: "Séries et animés",
    question: "C'est quelle série ?",
    color: "grape",
  },
  jeu: {
    kind: "audio",
    label: "Jeux vidéo",
    question: "C'est quel jeu ?",
    color: "green",
  },
  tube: {
    kind: "audio",
    label: "Gros tubes",
    question: "C'est quel artiste ?",
    color: "cyan",
  },
  stars: {
    kind: "image",
    label: "Stars",
    question: "C'est qui, ça ?",
    color: "yellow",
  },
  photojeu: {
    kind: "image",
    label: "Jeux vidéo",
    question: "C'est quel jeu ?",
    color: "green",
    isWhole: true,
  },
  photoserie: {
    kind: "image",
    label: "Séries et animés",
    question: "C'est quelle série ?",
    color: "grape",
    isWhole: true,
  },
  videofilm: {
    kind: "video",
    label: "Films",
    question: "C'est quel film ?",
    color: "red",
  },
  videoserie: {
    kind: "video",
    label: "Séries et animés",
    question: "C'est quelle série ?",
    color: "grape",
  },
  carte: {
    kind: "geo",
    label: "Cartes de jeux",
    question: "C'est où ?",
    color: "teal",
  },
  ia: {
    kind: "real",
    label: "IA ou pas",
    question: "Vraie photo ou image IA ?",
    color: "indigo",
  },
  logo: {
    kind: "real",
    label: "Logos",
    question: "Vrai ou faux logo ?",
    color: "orange",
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

/** La première année de chaque période. Tout ce qui est plus vieux va dans la première. */
export const PERIODS = [1970, 1980, 1990, 2000, 2010, 2020] as const;
export type Period = (typeof PERIODS)[number];

export const PERIOD_LABELS: Readonly<Record<Period, string>> = {
  1970: "Avant 1980",
  1980: "Années 80",
  1990: "Années 90",
  2000: "Années 2000",
  2010: "Années 2010",
  2020: "Années 2020",
};

export const periodOf = (year: number): Period =>
  PERIODS.findLast((start) => start <= year) ?? PERIODS[0];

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
  "jaquette",
  "lieu",
  "objet",
  "affiche",
  "affichedessin",
  "perso",
  "persodessin",
  "videofilm",
  "videoanim",
  "videoserie",
  "videoanime",
  "videomaison",
  "eldenring",
  "apex",
  "zelda",
  "gta",
  "fallout",
  "seaofthieves",
  "clairobscur",
  "cartemaison",
  "ia",
  "fauxlogo",
  "bonlogo",
] as const;
export type ThemeId = (typeof THEME_IDS)[number];

type Theme = {
  pack: PackId;
  label: string;
  /** À la place de la question du pack. */
  question?: string;
  /** Toujours les mêmes réponses, même quand on joue au clavier. */
  choices?: readonly string[];
  /** L'admin ne peut pas en ajouter. */
  isClosed?: boolean;
};

export const AI_CHOICES = ["Vraie photo", "Image IA"] as const;

/** Les parties d'un pack, que l'hôte peut choisir une par une. */
export const THEMES: Readonly<Record<ThemeId, Theme>> = {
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
  jaquette: { pack: "photojeu", label: "Jaquettes" },
  lieu: { pack: "photojeu", label: "Lieux" },
  objet: { pack: "photojeu", label: "Objets" },
  affiche: { pack: "photoserie", label: "Affiches de séries" },
  affichedessin: {
    pack: "photoserie",
    label: "Affiches d'animés et dessins animés",
  },
  perso: {
    pack: "photoserie",
    label: "Personnages de séries",
    question: "C'est quel personnage ?",
  },
  persodessin: {
    pack: "photoserie",
    label: "Personnages animés",
    question: "C'est quel personnage ?",
  },
  videofilm: { pack: "videofilm", label: "Films" },
  videoanim: { pack: "videofilm", label: "Films d'animation" },
  videoserie: { pack: "videoserie", label: "Séries" },
  videoanime: { pack: "videoserie", label: "Animés et dessins animés" },
  videomaison: {
    pack: "videoserie",
    label: "Fait maison",
    question: "Ça vient d'où ?",
  },
  eldenring: { pack: "carte", label: "Elden Ring" },
  apex: { pack: "carte", label: "Apex Legends" },
  zelda: { pack: "carte", label: "Zelda, Breath of the Wild" },
  gta: { pack: "carte", label: "GTA" },
  fallout: { pack: "carte", label: "Fallout" },
  seaofthieves: { pack: "carte", label: "Sea of Thieves" },
  clairobscur: { pack: "carte", label: "Clair Obscur: Expedition 33" },
  cartemaison: { pack: "carte", label: "Fait maison" },
  ia: { pack: "ia", label: "IA ou pas", choices: AI_CHOICES },
  fauxlogo: {
    pack: "logo",
    label: "Vrai ou faux",
    choices: ["Vrai logo", "Faux logo"],
    isClosed: true,
  },
  bonlogo: {
    pack: "logo",
    label: "Trouver le bon",
    question: "Lequel est le vrai logo ?",
    choices: ["Logo A", "Logo B", "Logo C", "Logo D"],
    isClosed: true,
  },
};

/** « Musique · Jeux vidéo » : un même nom sert à une musique et à une photo. */
export const packName = (pack: PackId): string =>
  `${CATEGORIES[PACKS[pack].kind].label} · ${PACKS[pack].label}`;

export const kindOf = (theme: ThemeId): MediaKind =>
  PACKS[THEMES[theme].pack].kind;

export const questionOf = (theme: ThemeId): string =>
  THEMES[theme].question ?? PACKS[THEMES[theme].pack].question;

/** Ce que l'admin doit fournir pour ce thème. */
export function sourceKindOf(theme: ThemeId): Exclude<MediaKind, "real"> {
  const kind = kindOf(theme);
  return kind === "real" ? "image" : kind;
}

/** Les thèmes rangés par pack, pour les menus. `isOpen` : ceux que l'admin remplit. */
export const themeMenu = (
  kinds: readonly MediaKind[] = KINDS,
  isOpen = false,
): { group: string; items: { value: ThemeId; label: string }[] }[] =>
  PACK_IDS.filter((pack) => kinds.includes(PACKS[pack].kind)).map((pack) => ({
    group: packName(pack),
    items: THEME_IDS.filter(
      (theme) =>
        THEMES[theme].pack === pack && !(isOpen && THEMES[theme].isClosed),
    ).map((theme) => ({ value: theme, label: THEMES[theme].label })),
  }));

export const MAP_IDS = [
  "elden",
  "olympus",
  "stormpoint",
  "worldsedge",
  "kingscanyon",
  "brokenmoon",
  "edistrict",
  "botw",
  "losantos",
  "sanandreas",
  "libertycity",
  "commonwealth",
  "mojave",
  "seaofthieves",
  "clairobscur",
] as const;
export type MapId = (typeof MAP_IDS)[number];

export const MAP_LABELS: Readonly<Record<MapId, string>> = {
  elden: "Elden Ring",
  olympus: "Apex Legends, Olympus",
  stormpoint: "Apex Legends, Storm Point",
  worldsedge: "Apex Legends, World's Edge",
  kingscanyon: "Apex Legends, Kings Canyon",
  brokenmoon: "Apex Legends, Broken Moon",
  edistrict: "Apex Legends, E-District",
  botw: "Zelda, Breath of the Wild",
  losantos: "GTA V",
  sanandreas: "GTA San Andreas",
  libertycity: "GTA IV",
  commonwealth: "Fallout 4",
  mojave: "Fallout: New Vegas",
  seaofthieves: "Sea of Thieves",
  clairobscur: "Le Continent (Clair Obscur)",
};

/** Un point d'une carte, de 0 à 1 depuis le coin en haut à gauche. */
export type Spot = { x: number; y: number };

export type GeoPlace = Spot & {
  /** Une carte du jeu, ou l'identifiant de celle que l'admin a envoyée. */
  map: string;
  mapName: string;
  /** Hauteur de la carte divisée par sa largeur. */
  ratio: number;
};

/** Une retouche : chaque texte trouvé dans le SVG est remplacé par l'autre. */
export type LogoTwist = readonly (readonly [find: string, put: string])[];

/** D'où vient l'image ou le son. `file` : envoyé par l'admin. */
export type QuestionSource =
  /** `detail` : ce qu'on apprend avec la réponse. */
  | { kind: "image"; url: string; detail?: string }
  | { kind: "image"; file: string }
  | { kind: "audio"; track: number; title: string; artist: string }
  | { kind: "audio"; file: string; title: string; artist: string }
  /** `start` : la seconde où l'extrait commence. */
  | { kind: "video"; url: string; start: number }
  | { kind: "video"; file: string; start: number }
  | ({ kind: "geo"; url: string } & GeoPlace)
  | ({ kind: "geo"; file: string } & GeoPlace)
  /** `twists` : aucune retouche pour le vrai, une pour un faux, trois pour en montrer quatre. */
  | { kind: "logo"; url: string; brand: string; twists: readonly LogoTwist[] };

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
export type CatalogEntry = {
  theme: ThemeId;
  origin: Origin;
  /** Null quand on ne connaît pas l'année : une photo, ou une question de l'admin. */
  period: Period | null;
  count: number;
};

export const ROUND_COUNTS = [5, 10, 15, 20, 30] as const;
export const ROUND_SECONDS = [10, 15, 20, 30] as const;
/** Combien de carrés de large au début et à la fin d'une manche, du plus facile au plus dur. */
export const PIXEL_LEVELS = [
  { start: 5, end: 42 },
  { start: 2, end: 42 },
  { start: 2, end: 26 },
  { start: 1, end: 16 },
] as const;
/** `judged` : on écrit une fois, et l'hôte corrige tout à la fin. */
export const ANSWER_MODES = ["choices", "typed", "judged"] as const;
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
/** À quelle part de la largeur de la carte un point compte comme trouvé. */
export const NEAR = 0.1;
/** Le temps de lire une carte. */
export const MAP_SECONDS = 30;
/** Perdu quand on a joué « Quitte ou double » pour rien. */
export const DOUBLE_LOSS = 300;
/** Perdu quand on a buzzé pour rien. */
export const BUZZ_LOSS = 200;

export type Settings = {
  /** Un pack est joué dès qu'un de ses thèmes est là. */
  themes: ThemeId[];
  origins: Origin[];
  /** Pour les musiques et les jeux. */
  periods: Period[];
  rounds: number;
  seconds: number;
  answers: (typeof ANSWER_MODES)[number];
  /** Le premier qui buzze répond, les autres attendent. Jamais quand l'hôte corrige. */
  buzzer: boolean;
  /** Sa place dans PIXEL_LEVELS. */
  pixels: number;
  /** Combien d'équipes, 0 pour jouer chacun pour soi. */
  teams: number;
  /** Image et son aussi sur les téléphones, pour jouer à distance. */
  onPhones: boolean;
};

/** Une carte ou une image IA ne vient d'aucun pays : le choix des origines les ignore. */
export const hasOrigin = (theme: ThemeId): boolean =>
  !["geo", "real"].includes(kindOf(theme));

export type Filters = Pick<Settings, "themes" | "origins" | "periods">;

/** Vrai si ces réglages laissent passer cette question. Sans année, elle passe toujours. */
export const isAllowed = (
  { theme, origin, period }: Omit<CatalogEntry, "count">,
  { themes, origins, periods }: Filters,
): boolean =>
  themes.includes(theme) &&
  (!hasOrigin(theme) || origins.includes(origin)) &&
  (period === null || periods.includes(period));

/** Combien de questions ces réglages laissent. */
export function countQuestions(
  catalog: readonly CatalogEntry[],
  settings: Filters,
): number {
  return catalog
    .filter((entry) => isAllowed(entry, settings))
    .reduce((sum, { count }) => sum + count, 0);
}

export type Phase =
  "lobby" | "loading" | "intro" | "question" | "reveal" | "judging" | "podium";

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
  /** Ce qu'il a écrit, quand l'hôte corrige. */
  wrote: string | null;
  /** Son point sur la carte, une fois la réponse montrée. */
  pin: Spot | null;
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

/** Une grande carte est aussi découpée en carrés de ce côté, pour garder ses détails au zoom. */
export const TILE_SIZE = 1024;

/** `url` se complète par « colonne/ligne ». */
export type MapTiles = { url: string; width: number; height: number };

export type MapView = {
  url: string;
  name: string;
  ratio: number;
  /** Null si l'image entière a déjà tous les détails. */
  tiles: MapTiles | null;
};

export type QuestionView = {
  pack: PackId;
  prompt: string;
  media: string;
  /** Où commencer la vidéo, en secondes. */
  start: number;
  /** La carte où poser son point, dans Géoguesser. */
  map: MapView | null;
  /** Vrai s'il faut buzzer pour répondre. */
  isBuzzed: boolean;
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
  /** Le bon endroit sur la carte. */
  spot: Spot | null;
};

export type Award = { title: string; text: string; playerId: string };

/** Ce que seul ce joueur voit. */
/** Ce que répond quelqu'un de la même équipe. */
export type AllyView = {
  id: string;
  choice: number | null;
  /** Ce qu'il a écrit, sauf si c'est la bonne réponse : il la donnerait. */
  text: string | null;
  pin: Spot | null;
};

export type MeView = {
  id: string;
  choice: number | null;
  /** Tapé en dernier, quand ce n'était pas ça. */
  miss: { text: string; isClose: boolean } | null;
  /** Sa réponse, que l'hôte corrigera. */
  wrote: string | null;
  pin: Spot | null;
  /** À quelle part de la carte il est tombé. Null avant la réponse. */
  distance: number | null;
  hasDouble: boolean;
  hasHint: boolean;
  /** Choix écartés par l'indice. */
  removed: number[];
  /** « H____ P_____ », quand on tape la réponse. */
  letters: string | null;
  /** Ceux de son équipe qui ont déjà répondu ou essayé. */
  allies: AllyView[];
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
  /** La réponse de ce joueur est bonne, ou non. */
  | { type: "verdict"; playerId: string; isRight: boolean }
  /** Pour les joueurs. */
  | { type: "choose"; choice: number }
  | { type: "guess"; text: string }
  | { type: "team"; team: number }
  /** Son point sur la carte. Il ne peut plus en changer. */
  | ({ type: "pin" } & Spot)
  | { type: "buzz" }
  | { type: "double" }
  | { type: "hint" }
  | { type: "react"; reaction: number }
  | { type: "leave" };
