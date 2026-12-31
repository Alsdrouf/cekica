import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
  type CanActivate,
  type ExecutionContext,
} from "@nestjs/common";
import type { Request } from "express";

import { ADMIN_HEADER } from "../contract.js";
import { AccessService } from "./access.service.js";

export const COOKIE = "cekica_admin";

export function readToken({ headers }: Request): string | undefined {
  return headers.cookie
    ?.split("; ")
    .find((cookie) => cookie.startsWith(`${COOKIE}=`))
    ?.slice(COOKIE.length + 1);
}

/** Un autre site ne peut pas ajouter cet en-tête sans l'accord du serveur. */
@Injectable()
export class SameSiteGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const { method, headers } = context.switchToHttp().getRequest<Request>();
    if (method === "GET" || headers[ADMIN_HEADER] !== undefined) return true;
    throw new ForbiddenException();
  }
}

@Injectable()
export class AdminGuard implements CanActivate {
  readonly #access: AccessService;

  constructor(access: AccessService) {
    this.#access = access;
  }

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    if (this.#access.isOpen(readToken(request))) return true;
    throw new UnauthorizedException("Il faut entrer le code admin.");
  }
}
