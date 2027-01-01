const HEADERS = { "User-Agent": "CekicaPartyGame/1.0" };
const TIMEOUT_MS = 8000;

export async function request(
  url: string,
  {
    timeout = TIMEOUT_MS,
    headers = {},
  }: { timeout?: number; headers?: Record<string, string> } = {},
): Promise<Response> {
  const response = await fetch(url, {
    headers: { ...HEADERS, ...headers },
    signal: AbortSignal.timeout(timeout),
  });
  if (!response.ok) throw new Error(`Réponse ${String(response.status)}`);
  return response;
}
