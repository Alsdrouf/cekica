import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpException,
  Post,
  Req,
  Res,
  UnauthorizedException,
  UseGuards,
} from "@nestjs/common";
import type { CookieOptions, Request, Response } from "express";

import { AccessService, SESSION_MS } from "./access.service.js";
import { COOKIE, readToken, SameSiteGuard } from "./admin.guard.js";
import { parse, signInSchema } from "./drafts.js";

const COOKIE_OPTIONS: CookieOptions = {
  httpOnly: true,
  sameSite: "strict",
  path: "/api/admin",
};

@Controller("admin/session")
@UseGuards(SameSiteGuard)
export class SessionController {
  readonly #access: AccessService;

  constructor(access: AccessService) {
    this.#access = access;
  }

  @Get()
  check(@Req() request: Request): { isOpen: boolean } {
    return { isOpen: this.#access.isOpen(readToken(request)) };
  }

  @Post()
  @HttpCode(204)
  signIn(
    @Body() body: unknown,
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ): void {
    const result = this.#access.signIn(parse(signInSchema, body).code);
    if (result === "wrong") {
      throw new UnauthorizedException("Ce n'est pas le bon code.");
    }
    if (result === "wait") {
      throw new HttpException("Trop d'essais. Attends cinq minutes.", 429);
    }
    response.cookie(COOKIE, result.token, {
      ...COOKIE_OPTIONS,
      maxAge: SESSION_MS,
      // À la maison, le site est en http.
      secure: request.headers["x-forwarded-proto"] === "https",
    });
  }

  @Delete()
  @HttpCode(204)
  signOut(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ): void {
    this.#access.signOut(readToken(request));
    response.clearCookie(COOKIE, COOKIE_OPTIONS);
  }
}
