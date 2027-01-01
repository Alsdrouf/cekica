import { isKnownSite } from "../mods/sites.js";

const HEADERS = { "User-Agent": "CekicaPartyGame/1.0" };
const TIMEOUT_MS = 8000;
const MAX_HOPS = 4;
type Options = { timeout?: number; headers?: Record<string, string> };

export async function request(
  url: string,
  { timeout = TIMEOUT_MS, headers = {} }: Options = {},
): Promise<Response> {
  const response = await fetch(url, {
    headers: { ...HEADERS, ...headers },
    signal: AbortSignal.timeout(timeout),
  });
  if (!response.ok) throw new Error(`Réponse ${String(response.status)}`);
  return response;
}

/**
 * Pour une adresse écrite dans un mod : seulement les sites autorisés, même quand l'un
 * d'eux renvoie ailleurs.
 */
export async function requestKnown(
  url: string,
  kind: "image" | "video",
  { timeout = TIMEOUT_MS, headers = {} }: Options = {},
): Promise<Response> {
  const signal = AbortSignal.timeout(timeout);
  let next = url;
  for (let hop = 0; hop < MAX_HOPS; hop++) {
    if (!isKnownSite(next, kind)) throw new Error("Site non autorisé");
    const response = await fetch(next, {
      headers: { ...HEADERS, ...headers },
      redirect: "manual",
      signal,
    });
    if (response.ok) return response;
    const place = response.headers.get("location");
    if (response.status < 300 || response.status >= 400 || place === null) {
      throw new Error(`Réponse ${String(response.status)}`);
    }
    next = new URL(place, next).href;
  }
  throw new Error("Trop de redirections");
}
