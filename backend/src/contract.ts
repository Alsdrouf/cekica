/** Ce que le serveur et les pages partagent. */

export const APP_NAME = "Cékiça";

export const KINDS = [
  "image",
  "audio",
  "video",
  "geo",
  "real",
  "quiz",
] as const;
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
    description: "Une photo, et un point à poser sur la carte",
  },
  real: { label: "Est-ce réel ?", description: "Des images à démasquer" },
  quiz: { label: "Quiz", description: "Une question, sans image ni son" },
};

/** Les langues du site. Un mod peut traduire ses textes dans chacune. */
export const LANGUAGES = ["fr", "en"] as const;
export type Language = (typeof LANGUAGES)[number];

export const ORIGINS = ["fr", "us", "jp", "world"] as const;
export type Origin = (typeof ORIGINS)[number];

export const ORIGIN_LABELS: Readonly<Record<Origin, string>> = {
  fr: "Français",
  us: "Américain",
  jp: "Japonais",
  world: "Reste du monde",
};

/** De la première à la dernière année. Null : pas de limite de ce côté. */
export type Years = readonly [from: number | null, to: number | null];
export const ALL_YEARS: Years = [null, null];

/** Sans année, une question passe toujours. */
export const isInYears = (year: number | null, [from, to]: Years): boolean =>
  year === null ||
  ((from === null || year >= from) && (to === null || year <= to));

export const AI_CHOICES = ["Vraie photo", "Image IA"] as const;

/** Les couleurs de Mantine qu'un thème peut prendre. */
export const COLORS = [
  "red",
  "pink",
  "grape",
  "violet",
  "indigo",
  "blue",
  "cyan",
  "teal",
  "green",
  "lime",
  "yellow",
  "orange",
  "gray",
] as const;
export type Color = (typeof COLORS)[number];

/**
 * Un thème d'un mod. Il peut en contenir d'autres, autant qu'on veut. L'hôte choisit un
 * par un ceux qui ont des questions.
 */
export type Theme = {
  id: string;
  parent: string | null;
  /** Le thème tout en haut, lui-même s'il n'a pas de parent. */
  root: string;
  /** Les noms, du thème tout en haut jusqu'à lui. */
  path: string[];
  kind: MediaKind;
  question: string;
  color: Color;
  /** Montrer toute l'image. Sinon elle est coupée en carré autour du visage. */
  isWhole: boolean;
  /** Toujours les mêmes réponses, même quand on joue au clavier. */
  choices: string[] | null;
  /** L'admin ne peut pas en ajouter. */
  isClosed: boolean;
  /** Faux pour un thème qui ne sert qu'à en ranger d'autres. */
  isPlayable: boolean;
  /** Ses lieux sont dans un jeu, dont on peut chercher le nom. */
  isGame?: boolean;
  /** Null pour le jeu de base et les questions de l'admin. */
  modName: string | null;
  /** Les mêmes noms dans les langues où le mod les traduit. */
  paths: Partial<Record<Language, string[]>>;
};

/** Les noms d'un thème dans cette langue, ou tels que le mod les écrit. */
export const pathOf = (
  { path, paths }: Pick<Theme, "path" | "paths">,
  language: Language,
): string[] => paths[language] ?? path;

/** Ce qu'on en voit pendant une manche. Jamais le sous-thème : il aiderait trop. */
export type ThemeLook = Pick<Theme, "kind" | "color" | "isWhole"> & {
  label: string;
};

/** Ce que l'admin doit fournir pour ce genre de thème. */
export const sourceKindOf = (kind: MediaKind): Exclude<MediaKind, "real"> =>
  kind === "real" ? "image" : kind;

/** Où vont les questions de l'admin quand aucun mod n'a de place pour elles. */
export const homeTheme = (kind: MediaKind): string => `maison/${kind}`;

/** Une carte d'un mod, où l'admin peut placer ses propres questions. */
export type MapChoice = { id: string; name: string };

/** Ce que les menus de la page d'admin proposent. */
export type AdminChoices = { themes: Theme[]; maps: MapChoice[] };

/** Le dossier de chaque catégorie dans un mod. */
export const MOD_FOLDERS: Readonly<Record<MediaKind, string>> = {
  image: "pictures",
  audio: "music",
  video: "videos",
  geo: "geoguesser",
  real: "real-or-fake",
  quiz: "quiz",
};

/** Un mod, sur la page d'admin. */
export type ModView = {
  /** Le nom de son dossier. */
  id: string;
  name: string;
  version: string;
  authors: string[];
  description: string | null;
  /** Sa description dans les langues où il la traduit. */
  descriptions: Partial<Record<Language, string>>;
  /** Seulement montrée : le jeu n'y va jamais. */
  url: string | null;
  isEnabled: boolean;
  /** Combien de questions dans chaque catégorie. */
  counts: Record<MediaKind, number>;
  /** Ce qui a été laissé de côté, et pourquoi. */
  problems: string[];
  /** Il peut y en avoir plus que dans `problems`. */
  problemCount: number;
  languages: Language[];
  /** Installé depuis la page d'admin, donc elle peut aussi le supprimer. */
  isInstalled: boolean;
};

/** Un point d'une carte, de 0 à 1 depuis le coin en haut à gauche. */
export type Spot = { x: number; y: number };

export type GeoPlace = Spot & {
  /** Une carte d'un mod, ou l'identifiant de celle que l'admin a envoyée. */
  map: string;
  mapName: string;
  /** Hauteur de la carte divisée par sa largeur. */
  ratio: number;
  /** À quelle part de la largeur un point compte comme trouvé. Absent : NEAR. */
  near?: number;
  /** Le nom du jeu à deviner avant de voir la carte, puis les autres qu'on accepte. */
  games?: readonly string[];
};

/** Une retouche : chaque texte trouvé dans le SVG est remplacé par l'autre. */
export type LogoTwist = readonly (readonly [find: string, put: string])[];

/** Devant le nom d'un fichier rangé dans un mod, et pas envoyé par l'admin. */
export const MOD_FILE = "mod:";

/** D'où vient l'image ou le son. `file` : envoyé par l'admin, ou rangé dans un mod. */
export type QuestionSource =
  /** `detail` : ce qu'on apprend avec la réponse. */
  | { kind: "image"; url: string; detail?: string }
  | { kind: "image"; file: string; detail?: string }
  | { kind: "audio"; track: number; title: string; artist: string }
  | { kind: "audio"; file: string; title: string; artist: string }
  /** `start` : la seconde où l'extrait commence. */
  | { kind: "video"; url: string; start: number; detail?: string }
  | { kind: "video"; file: string; start: number; detail?: string }
  | ({ kind: "geo"; url: string } & GeoPlace)
  | ({ kind: "geo"; file: string } & GeoPlace)
  /** `twists` : aucune retouche pour le vrai, une pour un faux, trois pour en montrer quatre. */
  | { kind: "logo"; url: string; brand: string; twists: readonly LogoTwist[] }
  /** Tout est dans la question. */
  | { kind: "quiz"; detail?: string };

/** Ce que l'admin remplit. */
export type QuestionDraft = {
  /** L'identifiant d'un thème. */
  theme: string;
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
/** Une question de quiz se lit sur le grand écran. */
export const PROMPT_LENGTH = 160;
/** Le .zip d'un mod. */
export const MOD_BYTES = 150_000_000;
/** À envoyer avec chaque changement, pour qu'un autre site ne puisse pas en faire. */
export const ADMIN_HEADER = "x-cekica";

/** Combien de questions il y a pour un thème et une origine. */
export type CatalogEntry = {
  theme: string;
  /** Null pour une carte ou une image IA, qui ne viennent d'aucun pays. */
  origin: Origin | null;
  /** Null quand on ne connaît pas l'année : une photo, ou une question de l'admin. */
  year: number | null;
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
/** « Quitte ou double » : jamais, seulement avant la question, ou aussi pendant. */
export const DOUBLE_MODES = ["off", "intro", "any"] as const;
/** Dans Géoguesser : seulement l'endroit, ou aussi le nom, avant ou après. */
export const GEO_MODES = ["spot", "name-spot", "spot-name"] as const;
export type Step = "name" | "spot";
/** Le temps de chaque étape quand il faut aussi trouver le nom. */
export const STEP_SECONDS = 60;
/** Combien d'essais pour le nom, et pour l'endroit. */
export const STEP_TRIES = 3;
/** De brûlant à froid, la distance maximale d'un essai. Au-delà du dernier, c'est glacial. */
export const HEATS = [0.03, NEAR, 0.25] as const;
/** Perdu quand on a joué « Quitte ou double » pour rien. */
export const DOUBLE_LOSS = 300;
/** Perdu quand on a buzzé pour rien. */
export const BUZZ_LOSS = 200;

export type Settings = {
  /** Seulement ceux qui ont des questions, pas ceux qui les rangent. */
  themes: string[];
  origins: Origin[];
  /** Pour les musiques et les jeux. */
  years: Years;
  /** Celle des questions et des réponses. Chaque téléphone garde la sienne pour le reste. */
  language: Language;
  rounds: number;
  seconds: number;
  answers: (typeof ANSWER_MODES)[number];
  /** Le premier qui buzze répond, les autres attendent. Jamais quand l'hôte corrige. */
  buzzer: boolean;
  /** Sur la carte d'un jeu, dont il faut alors trouver le nom. */
  geo: (typeof GEO_MODES)[number];
  /** Sur les autres cartes, où c'est le lieu qui a un nom. */
  places: (typeof GEO_MODES)[number];
  /** Sa place dans PIXEL_LEVELS. */
  pixels: number;
  /** Combien d'équipes, 0 pour jouer chacun pour soi. */
  teams: number;
  /** Image et son aussi sur les téléphones, pour jouer à distance. */
  onPhones: boolean;
  doubles: (typeof DOUBLE_MODES)[number];
  /** Le 50/50, ou l'indice quand on répond au clavier. */
  fifty: boolean;
};

/** Une carte, une image IA ou un calcul ne vient d'aucun pays : le choix des origines les ignore. */
export const hasOrigin = (kind: MediaKind): boolean =>
  kind !== "geo" && kind !== "real" && kind !== "quiz";

export type Filters = Pick<Settings, "themes" | "origins" | "years">;

/** Vrai si ces réglages laissent passer cette question. Sans année, elle passe toujours. */
export const isAllowed = (
  { theme, origin, year }: Omit<CatalogEntry, "count">,
  { themes, origins, years }: Filters,
): boolean =>
  themes.includes(theme) &&
  (origin === null || origins.includes(origin)) &&
  isInYears(year, years);

/** Combien de questions ces réglages laissent. */
export function countQuestions(
  catalog: readonly CatalogEntry[],
  settings: Filters,
): number {
  return catalog
    .filter((entry) => isAllowed(entry, settings))
    .reduce((sum, { count }) => sum + count, 0);
}

/**
 * Combien de questions chacun donne en moyenne, s'ils en donnent une chacun à leur tour tant
 * qu'il leur en reste.
 */
function inTurns(
  sizes: ReadonlyMap<string, number>,
  wanted: number,
): { taken: Map<string, number>; total: number } {
  const taken = new Map<string, number>();
  let left = wanted;
  for (let turn = 0; left > 0; turn += 1) {
    const open = [...sizes].filter(([, size]) => size > turn);
    if (open.length === 0) break;
    // Au dernier tour, le hasard choisit ceux qui passent.
    const each = Math.min(1, left / open.length);
    for (const [id] of open) taken.set(id, (taken.get(id) ?? 0) + each);
    left -= each * open.length;
  }
  return { taken, total: wanted - left };
}

/**
 * La part de la partie, de 0 à 1, que chaque thème prendra en moyenne. Le serveur prend une
 * question par thème du haut à chaque tour, quelle que soit sa taille, tant qu'il lui en reste.
 * Dedans, chaque sous-thème vient selon son nombre de questions, sauf dans Géoguesser où les jeux
 * passent aussi chacun à leur tour : on y cherche quel jeu c'est.
 */
export function sharesOf(
  catalog: readonly CatalogEntry[],
  themes: readonly (Pick<Theme, "id" | "root"> &
    Partial<Pick<Theme, "kind">>)[],
  settings: Filters & Pick<Settings, "rounds">,
): Map<string, number> {
  const roots = new Map(themes.map(({ id, root }) => [id, root]));
  const counts = new Map<string, number>();
  const sizes = new Map<string, number>();
  for (const entry of catalog) {
    const root = roots.get(entry.theme);
    if (root === undefined || !isAllowed(entry, settings)) continue;
    counts.set(entry.theme, (counts.get(entry.theme) ?? 0) + entry.count);
    sizes.set(root, (sizes.get(root) ?? 0) + entry.count);
  }
  const { taken, total } = inTurns(sizes, settings.rounds);
  const places = new Set(
    themes.flatMap(({ root, kind }) => (kind === "geo" ? [root] : [])),
  );
  return new Map(
    [...sizes].flatMap(([root, size]) => {
      const share = taken.get(root) ?? 0;
      const inside = [...counts].filter(([id]) => roots.get(id) === root);
      if (places.has(root)) {
        const games = inTurns(new Map(inside), share).taken;
        return inside.map(([id]): [string, number] => [
          id,
          (games.get(id) ?? 0) / total,
        ]);
      }
      return inside.map(([id, count]): [string, number] => [
        id,
        (share * count) / size / total,
      ]);
    }),
  );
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
  theme: ThemeLook;
  prompt: string;
  /** Ceux du mod, qui arrivent l'un après l'autre. */
  hints: string[];
  /** Vide pour un quiz. */
  media: string;
  /** Où commencer la vidéo, en secondes. */
  start: number;
  /** La carte où poser son point, dans Géoguesser. */
  map: MapView | null;
  /** L'étape, quand il faut trouver le nom et l'endroit. */
  step: Step | null;
  /** Vrai à la première des deux étapes. */
  hasNext: boolean;
  /** Le nom du jeu ou du lieu, une fois qu'on a fini de le chercher. */
  named: string | null;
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

/** Une phrase du serveur, que la page traduit : « Il n'y a personne chez les {{team}}. » */
export type Said = { text: string; values?: Record<string, string | number> };

export type Award = Said & { title: string; playerId: string };

/** Ce que répond quelqu'un de la même équipe. */
export type AllyView = {
  id: string;
  choice: number | null;
  /** Ce qu'il a écrit, sauf si c'est la bonne réponse : il la donnerait. */
  text: string | null;
  pin: Spot | null;
};

/** Ce que seul ce joueur voit. */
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
  /** Ce qui lui reste d'essais, quand ils sont comptés. */
  tries: number | null;
  /** S'il a trouvé le nom. Null tant qu'il cherche. */
  foundName: boolean | null;
  /** Son dernier essai sur la carte : sa place dans HEATS, ou après. */
  heat: number | null;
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
      themes: Theme[];
      catalog: CatalogEntry[];
    }
  /** L'admin vient de changer les questions ou les mods. */
  | { type: "catalog"; themes: Theme[]; catalog: CatalogEntry[] }
  | { type: "joined"; key: string }
  | { type: "reaction"; playerId: string; reaction: number }
  /** `isFinal` : la partie n'existe plus, ou on en est sorti. */
  | ({ type: "problem"; isFinal: boolean } & Said);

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
  /** L'hôte joue aussi, sur le grand écran. Il envoie ensuite les messages d'un joueur. */
  | { type: "play"; name: string; avatar: number }
  /** La réponse de ce joueur est bonne, ou non. */
  | { type: "verdict"; playerId: string; isRight: boolean }
  /** Pour les joueurs. */
  | { type: "choose"; choice: number }
  | { type: "guess"; text: string }
  | { type: "team"; team: number }
  /** Son point sur la carte. Il ne peut plus en changer, sauf s'il a plusieurs essais. */
  | ({ type: "pin" } & Spot)
  /** S'arrête au meilleur de ses points, sans prendre les essais qui restent. */
  | { type: "keep" }
  | { type: "buzz" }
  | { type: "double" }
  | { type: "hint" }
  | { type: "react"; reaction: number }
  | { type: "leave" };
