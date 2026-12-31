import {
  BadGatewayException,
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Header,
  HttpCode,
  HttpException,
  NotFoundException,
  Param,
  PayloadTooLargeException,
  Post,
  Put,
  Query,
  Req,
  StreamableFile,
  UseGuards,
} from "@nestjs/common";
import type { Request } from "express";

import type {
  AdminQuestion,
  PhotoResult,
  QuestionDraft,
  TrackSearch,
} from "../contract.js";
import { LibraryService } from "../library/library.service.js";
import { MediaService } from "../questions/media.service.js";
import { QuestionsService } from "../questions/questions.service.js";
import { AdminGuard, SameSiteGuard } from "./admin.guard.js";
import {
  draftSchema,
  hideSchema,
  parse,
  previewSchema,
  searchSchema,
} from "./drafts.js";
import { searchPhotos, searchTracks } from "./search.js";

const MAX_BYTES = 6_000_000;

@Controller("admin")
@UseGuards(SameSiteGuard, AdminGuard)
export class AdminController {
  readonly #library: LibraryService;
  readonly #questions: QuestionsService;
  readonly #media: MediaService;

  constructor(
    library: LibraryService,
    questions: QuestionsService,
    media: MediaService,
  ) {
    this.#library = library;
    this.#questions = questions;
    this.#media = media;
  }

  @Get("questions")
  list(): AdminQuestion[] {
    return this.#questions.list();
  }

  @Post("questions")
  add(@Body() body: unknown): { id: string } {
    const id = this.#library.add(this.#readDraft(body));
    this.#questions.refresh();
    return { id };
  }

  @Put("questions/:id")
  @HttpCode(204)
  replace(@Param("id") id: string, @Body() body: unknown): void {
    if (!this.#library.replace(id, this.#readDraft(body))) {
      throw new NotFoundException("Cette question n'existe plus.");
    }
    this.#questions.refresh();
  }

  @Delete("questions/:id")
  @HttpCode(204)
  remove(@Param("id") id: string): void {
    if (!this.#library.remove(id)) {
      throw new NotFoundException("Cette question n'existe plus.");
    }
    this.#questions.refresh();
  }

  @Put("questions/:id/hidden")
  @HttpCode(204)
  hide(@Param("id") id: string, @Body() body: unknown): void {
    const { isHidden } = parse(hideSchema, body);
    if (!this.#questions.list().some((question) => question.id === id)) {
      throw new NotFoundException("Cette question n'existe plus.");
    }
    this.#library.hide(id, isHidden);
    this.#questions.refresh();
  }

  /** Le fichier est tout le corps de la requête. Lu ici, donc après la vérification. */
  @Post("files")
  async upload(@Req() request: Request): Promise<{ id: string }> {
    const parts: Buffer[] = [];
    let size = 0;
    for await (const part of request as AsyncIterable<Buffer>) {
      size += part.length;
      if (size > MAX_BYTES) {
        throw new PayloadTooLargeException("Ce fichier est trop gros.");
      }
      parts.push(part);
    }
    const bytes: Buffer = Buffer.concat(parts);
    const type = readType(bytes);
    if (type === null) {
      throw new BadRequestException("Ce n'est ni une photo ni un son.");
    }
    return { id: this.#library.saveFile({ type, bytes }) };
  }

  @Get("photos")
  photos(@Query() query: unknown): Promise<PhotoResult[]> {
    return orUnreachable(
      "Wikipédia",
      searchPhotos(parse(searchSchema, query).q),
    );
  }

  @Get("tracks")
  tracks(@Query() query: unknown): Promise<TrackSearch> {
    return orUnreachable("Deezer", searchTracks(parse(searchSchema, query).q));
  }

  @Get("preview")
  @Header("Cache-Control", "private, max-age=3600")
  async preview(@Query() query: unknown): Promise<StreamableFile> {
    const source = parse(previewSchema, query);
    const { type, bytes } =
      "file" in source
        ? this.#findFile(source.file)
        : await orUnreachable("Le site d'origine", this.#media.read(source));
    return new StreamableFile(bytes, { type, length: bytes.length });
  }

  #findFile(id: string): { type: string; bytes: Buffer } {
    const file = this.#library.file(id);
    if (!file) throw new NotFoundException("Ce fichier n'existe plus.");
    return file;
  }

  #readDraft(body: unknown): QuestionDraft {
    const draft = parse(draftSchema, body);
    const { source } = draft;
    if (
      "file" in source &&
      !this.#findFile(source.file).type.startsWith(`${source.kind}/`)
    ) {
      throw new BadRequestException("Ce fichier n'est pas du bon genre.");
    }
    return draft;
  }
}

/**
 * La page réduit les photos en JPEG et coupe les sons en WAV avant de les envoyer : on
 * n'accepte rien d'autre, et on regarde le contenu plutôt que ce que l'envoi annonce.
 */
function readType(bytes: Buffer): "image/jpeg" | "audio/wav" | null {
  if (bytes.subarray(0, 3).toString("hex") === "ffd8ff") return "image/jpeg";
  const isWave =
    bytes.toString("latin1", 0, 4) === "RIFF" &&
    bytes.toString("latin1", 8, 12) === "WAVE";
  return isWave ? "audio/wav" : null;
}

async function orUnreachable<T>(name: string, asked: Promise<T>): Promise<T> {
  try {
    return await asked;
  } catch (error) {
    if (error instanceof HttpException) throw error;
    throw new BadGatewayException(`${name} ne répond pas. Réessaie.`);
  }
}
