import { createHash } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { Inject, Injectable } from "@nestjs/common";
import sharp from "sharp";

import { IN_MEMORY, type Config } from "../config.js";
import { MAP_IDS, TILE_SIZE, type MapId, type MapTiles } from "../contract.js";
import { LibraryService } from "../library/library.service.js";
import { CONFIG } from "../tokens.js";
import { request } from "./request.js";

const GTA = "https://gtwfilesie.grandtheftwiki.com";
const FALLOUT = "https://images.fallout.wiki";
const APEX = "https://apexlegends.wiki.gg/images";
const SOURCES: Readonly<Record<MapId, string>> = {
  elden: "https://eldenring.wiki.gg/images/ER_Map_Lands_Between_1.13.webp",
  olympus: `${APEX}/Olympus_MU2_REV1.png`,
  stormpoint: `${APEX}/Storm_Point_MU2.png`,
  worldsedge: `${APEX}/World%27s_Edge_MU4.png`,
  kingscanyon: `${APEX}/Kings_Canyon_MU4.png`,
  brokenmoon: `${APEX}/Broken_Moon_MU1.png`,
  edistrict: `${APEX}/E-District.png`,
  botw: "https://cdn.wikimg.net/en/zeldawiki/images/c/c6/BotW_Greater_Hyrule_Map.png",
  losantos: `${GTA}/Map-GTAV-Satellite.jpg`,
  sanandreas: `${GTA}/SanAndreas-GTASA-map.jpg`,
  libertycity: `${GTA}/LibertyCity-GTAIV-map.jpg`,
  commonwealth: `${FALLOUT}/3/39/Fo4-pip-map.png`,
  mojave: `${FALLOUT}/1/1b/FNV_Map_Mojave_Wasteland.webp`,
  seaofthieves: "https://seaofthieves.wiki.gg/images/World_Map.jpg",
  clairobscur: "https://clairobscur.wiki.gg/images/T_UI_MiniMap.jpg",
};
/** Assez pour voir toute la carte. Au zoom, les carrés prennent le relais. */
const WIDTH = 2400;
const TIMEOUT_MS = 60_000;
const BACKGROUND = "#1a1b1e";

type Size = { width: number; height: number };
type GameMap = { image: Buffer; tiles: MapTiles | null };

const isMapId = (id: string): id is MapId =>
  (MAP_IDS as readonly string[]).includes(id);
/** Change avec l'adresse : une nouvelle carte ne doit pas se mélanger à l'ancienne. */
const versionOf = (id: MapId): string =>
  createHash("sha256").update(SOURCES[id]).digest("hex").slice(0, 8);

/**
 * Les cartes de Géoguesser. Chacune est prise une fois sur son wiki, puis gardée à côté
 * des questions de l'admin : entière mais réduite, et en carrés à sa taille d'origine.
 */
@Injectable()
export class MapsService {
  readonly #library: LibraryService;
  readonly #folder: string | null;
  readonly #maps = new Map<MapId, Promise<GameMap>>();

  constructor(library: LibraryService, @Inject(CONFIG) { dataDir }: Config) {
    this.#library = library;
    this.#folder = dataDir === IN_MEMORY ? null : join(dataDir, "maps");
  }

  /** Undefined si cette carte n'existe pas. */
  async find(id: string): Promise<GameMap | undefined> {
    if (!isMapId(id)) {
      const image = this.#library.map(id);
      return image && { image, tiles: null };
    }
    let map = this.#maps.get(id);
    if (!map) {
      map = this.#open(id);
      this.#maps.set(id, map);
      // Un échec ne doit pas rester en mémoire.
      map.catch(() => this.#maps.delete(id));
    }
    return map;
  }

  /** Un carré de la carte à sa taille d'origine. */
  async tile(
    id: string,
    column: number,
    row: number,
  ): Promise<Buffer | undefined> {
    if (!isMapId(id) || !this.#folder || !(await this.find(id))?.tiles) {
      return undefined;
    }
    return readFile(
      join(this.#home(this.#folder, id), tileFile(column, row)),
    ).catch(() => undefined);
  }

  #home(folder: string, id: MapId): string {
    return join(folder, `${id}-${versionOf(id)}`);
  }

  async #open(id: MapId): Promise<GameMap> {
    const folder = this.#folder;
    if (!folder) return { image: await shrink(await take(id)), tiles: null };
    const home = this.#home(folder, id);
    const saved = await read(home, id).catch(() => null);
    if (saved) return saved;
    // À côté, puis renommé : un arrêt en route ne laisse pas une carte à moitié faite.
    const draft = `${home}.part`;
    await rm(draft, { recursive: true, force: true });
    await mkdir(draft, { recursive: true });
    await cut(await take(id), draft);
    await rm(home, { recursive: true, force: true });
    await rename(draft, home);
    return read(home, id);
  }
}

const tileFile = (column: number, row: number): string =>
  join("map_files", "0", `${String(column)}_${String(row)}.jpeg`);

async function read(home: string, id: MapId): Promise<GameMap> {
  const [image, size] = await Promise.all([
    readFile(join(home, "whole.jpg")),
    readFile(join(home, "size.json"), "utf8"),
  ]);
  const { width, height } = JSON.parse(size) as Size;
  const url = `/api/maps/${id}/${versionOf(id)}`;
  return { image, tiles: width > WIDTH ? { url, width, height } : null };
}

async function take(id: MapId): Promise<Buffer> {
  const response = await request(SOURCES[id], { timeout: TIMEOUT_MS });
  return Buffer.from(await response.arrayBuffer());
}

const shrink = (whole: Buffer): Promise<Buffer> =>
  sharp(whole, { limitInputPixels: false })
    .resize({ width: WIDTH, withoutEnlargement: true })
    .flatten({ background: BACKGROUND })
    .jpeg({ quality: 85 })
    .toBuffer();

async function cut(whole: Buffer, folder: string): Promise<void> {
  const { width, height } = await sharp(whole, {
    limitInputPixels: false,
  }).metadata();
  await writeFile(join(folder, "whole.jpg"), await shrink(whole));
  if (width > WIDTH) {
    await sharp(whole, { limitInputPixels: false })
      .flatten({ background: BACKGROUND })
      .jpeg({ quality: 85 })
      .tile({ size: TILE_SIZE, overlap: 0, depth: "one", layout: "dz" })
      .toFile(join(folder, "map.dz"));
  }
  await writeFile(
    join(folder, "size.json"),
    JSON.stringify({ width, height } satisfies Size),
  );
}
