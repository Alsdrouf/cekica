import {
  BadGatewayException,
  Controller,
  Get,
  Header,
  NotFoundException,
  Param,
  StreamableFile,
} from "@nestjs/common";

import { MapsService } from "./maps.service.js";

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
    return new StreamableFile(map, { type: "image/jpeg", length: map.length });
  }
}
