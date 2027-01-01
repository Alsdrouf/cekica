import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { Inject, Injectable } from "@nestjs/common";
import sharp from "sharp";

import { IN_MEMORY, type Config } from "../config.js";
import { TILE_SIZE, type MapTiles } from "../contract.js";
import { LibraryService } from "../library/library.service.js";
import { readModFile } from "../mods/files.js";
import type { ModMap } from "../mods/loader.js";
import { ModsService } from "../mods/mods.service.js";
import { CONFIG } from "../tokens.js";
import { requestKnown } from "./request.js";

/** Assez pour voir toute la carte. Au zoom, les carrés prennent le relais. */
const WIDTH = 2400;
const TIMEOUT_MS = 60_000;
const MAX_PIXELS = 500_000_000;
const BACKGROUND = "#1a1b1e";

type Size = { width: number; height: number };
type GameMap = { image: Buffer; tiles: MapTiles | null };

/** Le nom de son dossier, qui sert aussi à la retrouver en mémoire. */
const keyOf = ({ id, version }: ModMap): string => `${id}-${version}`;

/**
 * Les cartes de Géoguesser. Chacune est prise une fois dans son mod ou sur son wiki, puis gardée à côté
 * des questions de l'admin : entière mais réduite, et en carrés à sa taille d'origine.
 */
@Injectable()
export class MapsService {
  readonly #library: LibraryService;
  readonly #mods: ModsService;
  readonly #folder: string | null;
  readonly #maps = new Map<string, Promise<GameMap>>();

  constructor(
    library: LibraryService,
    mods: ModsService,
    @Inject(CONFIG) { dataDir }: Config,
  ) {
    this.#library = library;
    this.#mods = mods;
    this.#folder = dataDir === IN_MEMORY ? null : join(dataDir, "maps");
  }

  /** Undefined si cette carte n'existe pas. */
  async find(id: string): Promise<GameMap | undefined> {
    const source = this.#mods.map(id);
    if (!source) {
      const image = this.#library.map(id);
      return image && { image, tiles: null };
    }
    const key = keyOf(source);
    let map = this.#maps.get(key);
    if (!map) {
      map = this.#open(source);
      this.#maps.set(key, map);
      // Un échec ne doit pas rester en mémoire.
      map.catch(() => this.#maps.delete(key));
    }
    return map;
  }

  /** Un carré de la carte à sa taille d'origine. */
  async tile(
    id: string,
    column: number,
    row: number,
  ): Promise<Buffer | undefined> {
    const source = this.#mods.map(id);
    if (!source || !this.#folder || !(await this.find(id))?.tiles) {
      return undefined;
    }
    return readFile(
      join(this.#folder, keyOf(source), tileFile(column, row)),
    ).catch(() => undefined);
  }

  async #open(source: ModMap): Promise<GameMap> {
    const folder = this.#folder;
    if (!folder)
      return { image: await shrink(await take(source)), tiles: null };
    const home = join(folder, keyOf(source));
    const saved = await read(home, source).catch(() => null);
    if (saved) return saved;
    // À côté, puis renommé : un arrêt en route ne laisse pas une carte à moitié faite.
    const draft = `${home}.part`;
    await rm(draft, { recursive: true, force: true });
    await mkdir(draft, { recursive: true });
    await cut(await take(source), draft);
    await rm(home, { recursive: true, force: true });
    await rename(draft, home);
    return read(home, source);
  }
}

const tileFile = (column: number, row: number): string =>
  join("map_files", "0", `${String(column)}_${String(row)}.jpeg`);

async function read(home: string, { id, version }: ModMap): Promise<GameMap> {
  const [image, size] = await Promise.all([
    readFile(join(home, "whole.jpg")),
    readFile(join(home, "size.json"), "utf8"),
  ]);
  const { width, height } = JSON.parse(size) as Size;
  const url = `/api/maps/${id}/${version}`;
  return { image, tiles: width > WIDTH ? { url, width, height } : null };
}

async function take(map: ModMap): Promise<Buffer> {
  if ("file" in map) return (await readModFile(map.file, "image")).bytes;
  const response = await requestKnown(map.url, "image", {
    timeout: TIMEOUT_MS,
  });
  return Buffer.from(await response.arrayBuffer());
}

const shrink = (whole: Buffer): Promise<Buffer> =>
  sharp(whole, { limitInputPixels: MAX_PIXELS })
    .resize({ width: WIDTH, withoutEnlargement: true })
    .flatten({ background: BACKGROUND })
    .jpeg({ quality: 85 })
    .toBuffer();

async function cut(whole: Buffer, folder: string): Promise<void> {
  const { width, height } = await sharp(whole, {
    limitInputPixels: MAX_PIXELS,
  }).metadata();
  await writeFile(join(folder, "whole.jpg"), await shrink(whole));
  if (width > WIDTH) {
    await sharp(whole, { limitInputPixels: MAX_PIXELS })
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
