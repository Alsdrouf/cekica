import {
  BadGatewayException,
  Controller,
  Get,
  Header,
  NotFoundException,
  Param,
  ParseIntPipe,
  StreamableFile,
} from "@nestjs/common";

import { MapsService } from "./maps.service.js";

const jpeg = (bytes: Buffer): StreamableFile =>
  new StreamableFile(bytes, { type: "image/jpeg", length: bytes.length });

@Controller("maps")
export class MapsController {
  readonly #maps: MapsService;

  constructor(maps: MapsService) {
    this.#maps = maps;
  }

  @Get(":id")
  @Header("Cache-Control", "public, max-age=86400")
  async get(@Param("id") id: string): Promise<StreamableFile> {
    const map = await this.#maps.find(id).catch((): never => {
      throw new BadGatewayException("La carte ne se charge pas. Réessaie.");
    });
    if (!map) throw new NotFoundException();
    return jpeg(map.image);
  }

  @Get(":id/:version/:column/:row")
  @Header("Cache-Control", "public, max-age=31536000, immutable")
  async tile(
    @Param("id") id: string,
    @Param("column", ParseIntPipe) column: number,
    @Param("row", ParseIntPipe) row: number,
  ): Promise<StreamableFile> {
    const tile = await this.#maps.tile(id, column, row).catch(() => undefined);
    if (!tile) throw new NotFoundException();
    return jpeg(tile);
  }
}
