/** Les thèmes du jeu de base, que build-packs.mts écrit en dossiers. */
import {
  AI_CHOICES,
  type Color,
  type MediaKind,
  type Origin,
} from "../backend/src/contract.ts";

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
  "videoclip",
  "videojeu",
  "monde",
  "france",
  "carte",
  "ia",
  "logo",
  "maths",
  "culture",
] as const;
export type PackId = (typeof PACK_IDS)[number];

type Pack = {
  kind: MediaKind;
  label: string;
  question: string;
  color: Color;
  /** Des visages : voir « people » dans mods/README.md. */
  people?: boolean;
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
    people: true,
  },
  photojeu: {
    kind: "image",
    label: "Jeux vidéo",
    question: "C'est quel jeu ?",
    color: "green",
  },
  photoserie: {
    kind: "image",
    label: "Séries et animés",
    question: "C'est quelle série ?",
    color: "grape",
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
  videoclip: {
    kind: "video",
    label: "Clips",
    question: "C'est quel artiste ?",
    color: "cyan",
  },
  videojeu: {
    kind: "video",
    label: "Bandes-annonces de jeux",
    question: "C'est quel jeu ?",
    color: "green",
  },
  monde: {
    kind: "geo",
    label: "Le monde",
    question: "C'est où ?",
    color: "blue",
  },
  france: {
    kind: "geo",
    label: "La France",
    question: "C'est où ?",
    color: "indigo",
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
  maths: {
    kind: "quiz",
    label: "Maths",
    question: "Combien ça fait ?",
    color: "blue",
  },
  culture: {
    kind: "quiz",
    label: "Culture générale",
    question: "Quelle est la bonne réponse ?",
    color: "violet",
  },
};

export const THEME_IDS = [
  "cinema",
  "musique",
  "media",
  "foot",
  "sport",
  "histoire",
  "tech",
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
  "clipvariete",
  "clippop",
  "cliprock",
  "cliprap",
  "videojeu",
  "mondemonument",
  "mondenature",
  "mondeville",
  "francemonument",
  "francenature",
  "franceville",
  "eldenring",
  "apex",
  "zelda",
  "gta",
  "fallout",
  "seaofthieves",
  "clairobscur",
  "ia",
  "fauxlogo",
  "bonlogo",
  "calcul",
  "probleme",
  "quizhistoire",
  "quizgeo",
  "quizcapitale",
  "quizscience",
  "quizanimaux",
  "quizarts",
  "quizsport",
  "quizecran",
  "quizquotidien",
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

/** Les parties d'un pack, que l'hôte peut choisir une par une. */
export const THEMES: Readonly<Record<ThemeId, Theme>> = {
  cinema: { pack: "stars", label: "Cinéma" },
  musique: { pack: "stars", label: "Musique" },
  media: { pack: "stars", label: "Télé et web" },
  foot: { pack: "stars", label: "Foot" },
  sport: { pack: "stars", label: "Autres sports" },
  histoire: { pack: "stars", label: "Politique et histoire" },
  tech: { pack: "stars", label: "Tech et business" },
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
  clipvariete: { pack: "videoclip", label: "Variété" },
  clippop: { pack: "videoclip", label: "Pop et dance" },
  cliprock: { pack: "videoclip", label: "Rock" },
  cliprap: { pack: "videoclip", label: "Rap" },
  videojeu: { pack: "videojeu", label: "Bandes-annonces de jeux" },
  mondemonument: { pack: "monde", label: "Monuments" },
  mondenature: { pack: "monde", label: "Nature" },
  mondeville: { pack: "monde", label: "Villes" },
  francemonument: { pack: "france", label: "Monuments" },
  francenature: { pack: "france", label: "Nature" },
  franceville: { pack: "france", label: "Villes et villages" },
  eldenring: { pack: "carte", label: "Elden Ring" },
  apex: { pack: "carte", label: "Apex Legends" },
  zelda: { pack: "carte", label: "Zelda, Breath of the Wild" },
  gta: { pack: "carte", label: "GTA" },
  fallout: { pack: "carte", label: "Fallout" },
  seaofthieves: { pack: "carte", label: "Sea of Thieves" },
  clairobscur: { pack: "carte", label: "Clair Obscur: Expedition 33" },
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
  calcul: { pack: "maths", label: "Calcul mental" },
  probleme: { pack: "maths", label: "Problèmes et logique" },
  quizhistoire: { pack: "culture", label: "Histoire" },
  quizgeo: { pack: "culture", label: "Géographie" },
  quizcapitale: { pack: "culture", label: "Capitales" },
  quizscience: { pack: "culture", label: "Sciences et espace" },
  quizanimaux: { pack: "culture", label: "Animaux et nature" },
  quizarts: { pack: "culture", label: "Arts et littérature" },
  quizsport: { pack: "culture", label: "Sport" },
  quizecran: { pack: "culture", label: "Ciné, séries et jeux" },
  quizquotidien: { pack: "culture", label: "Cuisine et quotidien" },
};

export const MAP_IDS = [
  "monde",
  "france",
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

const GTA = "https://gtwfilesie.grandtheftwiki.com";
const FALLOUT = "https://images.fallout.wiki";
const APEX = "https://apexlegends.wiki.gg/images";
/**
 * Les cartes de Géoguesser. `ratio` : hauteur sur largeur, quand elle n'est pas carrée.
 * `near` : voir mods/README.md.
 */
export const MAPS: Readonly<
  Record<
    MapId,
    {
      /** Une carte peut servir à plusieurs thèmes. */
      themes: readonly ThemeId[];
      origin: Origin;
      name: string;
      url: string;
      ratio?: number;
      near?: number;
    }
  >
> = {
  monde: {
    themes: ["mondemonument", "mondenature", "mondeville"],
    origin: "world",
    name: "Le monde",
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/World_location_map_%28equirectangular_180%29.svg/3840px-World_location_map_%28equirectangular_180%29.svg.png",
    ratio: 1919 / 3840,
    // Un millier de kilomètres.
    near: 0.03,
  },
  france: {
    themes: ["francemonument", "francenature", "franceville"],
    origin: "fr",
    name: "La France",
    url: "https://upload.wikimedia.org/wikipedia/commons/f/f7/France_relief_location_map.jpg",
    ratio: 1922 / 2000,
    // Une centaine de kilomètres.
    near: 0.08,
  },
  elden: {
    themes: ["eldenring"],
    origin: "jp",
    name: "Elden Ring",
    url: "https://eldenring.wiki.gg/images/ER_Map_Lands_Between_1.13.webp",
    ratio: 9119 / 9645,
  },
  olympus: {
    themes: ["apex"],
    origin: "us",
    name: "Apex Legends, Olympus",
    url: `${APEX}/Olympus_MU2_REV1.png`,
  },
  stormpoint: {
    themes: ["apex"],
    origin: "us",
    name: "Apex Legends, Storm Point",
    url: `${APEX}/Storm_Point_MU2.png`,
  },
  worldsedge: {
    themes: ["apex"],
    origin: "us",
    name: "Apex Legends, World's Edge",
    url: `${APEX}/World%27s_Edge_MU4.png`,
  },
  kingscanyon: {
    themes: ["apex"],
    origin: "us",
    name: "Apex Legends, Kings Canyon",
    url: `${APEX}/Kings_Canyon_MU4.png`,
    ratio: 2008 / 2048,
  },
  brokenmoon: {
    themes: ["apex"],
    origin: "us",
    name: "Apex Legends, Broken Moon",
    url: `${APEX}/Broken_Moon_MU1.png`,
  },
  edistrict: {
    themes: ["apex"],
    origin: "us",
    name: "Apex Legends, E-District",
    url: `${APEX}/E-District.png`,
  },
  botw: {
    themes: ["zelda"],
    origin: "jp",
    name: "Zelda, Breath of the Wild",
    url: "https://cdn.wikimg.net/en/zeldawiki/images/c/c6/BotW_Greater_Hyrule_Map.png",
    ratio: 2500 / 3000,
  },
  losantos: {
    themes: ["gta"],
    origin: "world",
    name: "GTA V",
    url: `${GTA}/Map-GTAV-Satellite.jpg`,
    ratio: 8075 / 5944,
  },
  sanandreas: {
    themes: ["gta"],
    origin: "world",
    name: "GTA San Andreas",
    url: `${GTA}/SanAndreas-GTASA-map.jpg`,
  },
  libertycity: {
    themes: ["gta"],
    origin: "world",
    name: "GTA IV",
    url: `${GTA}/LibertyCity-GTAIV-map.jpg`,
    ratio: 3038 / 4659,
  },
  commonwealth: {
    themes: ["fallout"],
    origin: "us",
    name: "Fallout 4",
    url: `${FALLOUT}/3/39/Fo4-pip-map.png`,
  },
  mojave: {
    themes: ["fallout"],
    origin: "us",
    name: "Fallout: New Vegas",
    url: `${FALLOUT}/1/1b/FNV_Map_Mojave_Wasteland.webp`,
  },
  seaofthieves: {
    themes: ["seaofthieves"],
    origin: "world",
    name: "Sea of Thieves",
    url: "https://seaofthieves.wiki.gg/images/World_Map.jpg",
    ratio: 4200 / 5181,
  },
  clairobscur: {
    themes: ["clairobscur"],
    origin: "fr",
    name: "Le Continent (Clair Obscur)",
    url: "https://clairobscur.wiki.gg/images/T_UI_MiniMap.jpg",
  },
};
