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
  MOD_BYTES,
  sourceKindOf,
  type AdminChoices,
  type AdminQuestion,
  type ModView,
  type PhotoResult,
  type QuestionDraft,
  type TrackSearch,
} from "../contract.js";
import { LibraryService } from "../library/library.service.js";
import { readType } from "../mods/files.js";
import { ModsService } from "../mods/mods.service.js";
import type { Question } from "../questions/question.js";
import { MediaService } from "../questions/media.service.js";
import { QuestionsService } from "../questions/questions.service.js";
import { AdminGuard, SameSiteGuard } from "./admin.guard.js";
import {
  draftSchema,
  hideSchema,
  modSchema,
  parse,
  previewSchema,
  searchSchema,
} from "./drafts.js";
import { searchPhotos, searchTracks } from "./search.js";

/** Une vidéo d'une trentaine de secondes. */
const MAX_BYTES = 60_000_000;
/**
 * La page réduit les photos en JPEG et coupe les sons en WAV avant de les envoyer. Les
 * vidéos arrivent telles quelles.
 */
const UPLOADS: readonly string[] = [
  "image/jpeg",
  "audio/wav",
  "video/mp4",
  "video/webm",
];

@Controller("admin")
@UseGuards(SameSiteGuard, AdminGuard)
export class AdminController {
  readonly #library: LibraryService;
  readonly #questions: QuestionsService;
  readonly #media: MediaService;
  readonly #mods: ModsService;

  constructor(
    library: LibraryService,
    questions: QuestionsService,
    media: MediaService,
    mods: ModsService,
  ) {
    this.#library = library;
    this.#questions = questions;
    this.#media = media;
    this.#mods = mods;
  }

  @Get("choices")
  choices(): AdminChoices {
    return { themes: this.#mods.themes, maps: this.#mods.mapChoices };
  }

  @Get("mods")
  mods(): ModView[] {
    return this.#mods.list();
  }

  /** Relit le dossier, pour un mod qu'on vient d'y mettre. */
  @Post("mods")
  @HttpCode(200)
  async reloadMods(): Promise<ModView[]> {
    await this.#mods.load();
    return this.#mods.list();
  }

  @Put("mods/:id")
  @HttpCode(204)
  enableMod(@Param("id") id: string, @Body() body: unknown): void {
    if (!this.#mods.enable(id, parse(modSchema, body).isEnabled)) {
      throw new NotFoundException("Ce mod n'existe plus.");
    }
  }

  /** Le .zip est tout le corps de la requête. */
  @Post("mods/installed")
  async installMod(@Req() request: Request): Promise<{ id: string }> {
    const bytes = await readBody(request, MOD_BYTES);
    try {
      return { id: await this.#mods.install(bytes) };
    } catch (error) {
      throw new BadRequestException(
        error instanceof Error ? error.message : String(error),
      );
    }
  }

  @Delete("mods/installed/:id")
  @HttpCode(204)
  async uninstallMod(@Param("id") id: string): Promise<void> {
    if (!(await this.#mods.uninstall(id))) {
      throw new NotFoundException("Ce mod n'existe plus.");
    }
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
    const bytes = await readBody(request, MAX_BYTES);
    const type = readType(bytes);
    if (type === null || !UPLOADS.includes(type)) {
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
    const { source, answer } = draft;
    const theme = this.#mods.themes.find(({ id }) => id === draft.theme);
    if (
      !theme?.isPlayable ||
      theme.isClosed ||
      sourceKindOf(theme.kind) !== source.kind
    ) {
      throw new BadRequestException(
        "Ce thème n'accepte pas ce genre de fichier.",
      );
    }
    if (source.kind === "quiz" && draft.prompt === null) {
      throw new BadRequestException("Il manque la question.");
    }
    if (theme.choices && !theme.choices.includes(answer)) {
      throw new BadRequestException(
        "Cette réponse n'est pas possible dans ce thème.",
      );
    }
    const kind = source.kind === "geo" ? "image" : source.kind;
    if ("file" in source) this.#checkFile(source.file, kind);
    if (source.kind === "geo" && !this.#mods.map(source.map)) {
      this.#checkFile(source.map, "image");
    }
    return draft;
  }
}

async function readBody(request: Request, max: number): Promise<Buffer> {
  const parts: Buffer[] = [];
  let size = 0;
  for await (const part of request as AsyncIterable<Buffer>) {
    size += part.length;
    if (size > max) {
      throw new PayloadTooLargeException("Ce fichier est trop gros.");
    }
    parts.push(part);
  }
  return Buffer.concat(parts);
}

async function orUnreachable<T>(name: string, asked: Promise<T>): Promise<T> {
  try {
    return await asked;
  } catch (error) {
    if (error instanceof HttpException) throw error;
    throw new BadGatewayException(`${name} ne répond pas. Réessaie.`);
  }
}
