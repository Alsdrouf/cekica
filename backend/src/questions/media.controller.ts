import {
  Controller,
  Get,
  NotFoundException,
  Param,
  StreamableFile,
} from "@nestjs/common";

import { MediaService } from "./media.service.js";

@Controller("media")
export class MediaController {
  readonly #media: MediaService;

  constructor(media: MediaService) {
    this.#media = media;
  }

  @Get(":id")
  get(@Param("id") id: string): StreamableFile {
    const media = this.#media.find(id);
    if (!media) throw new NotFoundException();
    return new StreamableFile(media.bytes, {
      type: media.type,
      length: media.bytes.length,
    });
  }
}
