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

import {
  MAP_IDS,
  type AdminQuestion,
  type PhotoResult,
  type QuestionDraft,
  type TrackSearch,
} from "../contract.js";
import { LibraryService } from "../library/library.service.js";
import type { Question } from "../questions/question.js";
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

/** Une vidéo d'une trentaine de secondes. */
const MAX_BYTES = 60_000_000;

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
    this.#findQuestion(id);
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
      throw new BadRequestException(
        "Ce n'est ni une photo, ni un son, ni une vidéo MP4 ou WebM.",
      );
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

  /** Pour les logos, que le jeu dessine lui-même. */
  @Get("questions/:id/media")
  @Header("Cache-Control", "private, max-age=3600")
  async media(@Param("id") id: string): Promise<StreamableFile> {
    const { type, bytes } = await orUnreachable(
      "Le site d'origine",
      this.#media.draw(this.#findQuestion(id)),
    );
    return new StreamableFile(bytes, { type, length: bytes.length });
  }

  #findQuestion(id: string): Question {
    const question = this.#questions.find(id);
    if (!question) throw new NotFoundException("Cette question n'existe plus.");
    return question;
  }

  #findFile(id: string): { type: string; bytes: Buffer } {
    const file = this.#library.file(id);
    if (!file) throw new NotFoundException("Ce fichier n'existe plus.");
    return file;
  }

  #checkFile(id: string, kind: string): void {
    if (!this.#findFile(id).type.startsWith(`${kind}/`)) {
      throw new BadRequestException("Ce fichier n'est pas du bon genre.");
    }
  }

  #readDraft(body: unknown): QuestionDraft {
    const draft = parse(draftSchema, body);
    const { source } = draft;
    const kind = source.kind === "geo" ? "image" : source.kind;
    if ("file" in source) this.#checkFile(source.file, kind);
    if (source.kind === "geo" && !MAP_IDS.some((id) => id === source.map)) {
      this.#checkFile(source.map, "image");
    }
    return draft;
  }
}

/**
 * La page réduit les photos en JPEG et coupe les sons en WAV avant de les envoyer. Les
 * vidéos arrivent telles quelles. On n'accepte rien d'autre, et on regarde le contenu
 * plutôt que ce que l'envoi annonce.
 */
function readType(bytes: Buffer): string | null {
  if (bytes.subarray(0, 3).toString("hex") === "ffd8ff") return "image/jpeg";
  if (bytes.toString("latin1", 4, 8) === "ftyp") return "video/mp4";
  if (bytes.subarray(0, 4).toString("hex") === "1a45dfa3") return "video/webm";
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
