import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { Inject, Injectable } from "@nestjs/common";
import sharp from "sharp";

import { IN_MEMORY, type Config } from "../config.js";
import { MAP_IDS, type MapId } from "../contract.js";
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
  mojave: `${FALLOUT}/c/c8/Wasteland_nv_1024_no_map.png`,
  seaofthieves: "https://seaofthieves.wiki.gg/images/World_Map.jpg",
  clairobscur: "https://clairobscur.wiki.gg/images/T_UI_MiniMap.jpg",
};
/** Assez pour zoomer sur un téléphone, sans remplir sa mémoire. */
const WIDTH = 2400;
const TIMEOUT_MS = 60_000;

const isMapId = (id: string): id is MapId =>
  (MAP_IDS as readonly string[]).includes(id);

/**
 * Les cartes de Géoguesser. Chacune est prise une fois sur son wiki, réduite, puis gardée
 * à côté des questions de l'admin.
 */
@Injectable()
export class MapsService {
  readonly #library: LibraryService;
  readonly #folder: string | null;
  readonly #maps = new Map<MapId, Promise<Buffer>>();

  constructor(library: LibraryService, @Inject(CONFIG) { dataDir }: Config) {
    this.#library = library;
    this.#folder = dataDir === IN_MEMORY ? null : join(dataDir, "maps");
  }

  /** Undefined si cette carte n'existe pas. */
  async find(id: string): Promise<Buffer | undefined> {
    if (!isMapId(id)) return this.#library.map(id);
    let map = this.#maps.get(id);
    if (!map) {
      map = this.#open(id);
      this.#maps.set(id, map);
      // Un échec ne doit pas rester en mémoire.
      map.catch(() => this.#maps.delete(id));
    }
    return map;
  }

  async #open(id: MapId): Promise<Buffer> {
    const file = this.#folder && join(this.#folder, `${id}.jpg`);
    const saved = file && (await readFile(file).catch(() => null));
    if (saved) return saved;
    const map = await draw(SOURCES[id]);
    if (this.#folder && file) {
      await mkdir(this.#folder, { recursive: true });
      await writeFile(file, map);
    }
    return map;
  }
}

async function draw(url: string): Promise<Buffer> {
  const response = await request(url, { timeout: TIMEOUT_MS });
  const whole = Buffer.from(await response.arrayBuffer());
  return sharp(whole, { limitInputPixels: false })
    .resize({ width: WIDTH, withoutEnlargement: true })
    .flatten({ background: "#1a1b1e" })
    .jpeg({ quality: 80 })
    .toBuffer();
}
