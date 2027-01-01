import {
  ADMIN_HEADER,
  type AdminQuestion,
  type PhotoResult,
  type QuestionDraft,
  type QuestionSource,
  type TrackSearch,
} from "@api/contract";

/** `status` 401 : la session est finie. */
export class AdminError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function call(
  method: "GET" | "POST" | "PUT" | "DELETE",
  path: string,
  body?: Blob | object,
): Promise<Response> {
  const isFile = body instanceof Blob;
  let response: Response;
  try {
    response = await fetch(`/api/admin/${path}`, {
      method,
      headers: {
        [ADMIN_HEADER]: "1",
        ...(body && {
          "content-type": isFile
            ? "application/octet-stream"
            : "application/json",
        }),
      },
      ...(body && { body: isFile ? body : JSON.stringify(body) }),
    });
  } catch {
    throw new AdminError("Le serveur ne répond pas.", 0);
  }
  if (response.ok) return response;
  const problem = (await response.json().catch(() => null)) as {
    message?: unknown;
  } | null;
  throw new AdminError(
    typeof problem?.message === "string"
      ? problem.message
      : "Ça n'a pas marché. Réessaie.",
    response.status,
  );
}

const read = async <T>(response: Promise<Response>): Promise<T> =>
  (await (await response).json()) as T;

const enc = encodeURIComponent;

export const admin = {
  isOpen: async (): Promise<boolean> =>
    (await read<{ isOpen: boolean }>(call("GET", "session"))).isOpen,
  signIn: async (code: string): Promise<void> => {
    await call("POST", "session", { code });
  },
  signOut: async (): Promise<void> => {
    await call("DELETE", "session");
  },
  list: (): Promise<AdminQuestion[]> => read(call("GET", "questions")),
  add: async (draft: QuestionDraft): Promise<void> => {
    await call("POST", "questions", draft);
  },
  replace: async (id: string, draft: QuestionDraft): Promise<void> => {
    await call("PUT", `questions/${enc(id)}`, draft);
  },
  remove: async (id: string): Promise<void> => {
    await call("DELETE", `questions/${enc(id)}`);
  },
  hide: async (id: string, isHidden: boolean): Promise<void> => {
    await call("PUT", `questions/${enc(id)}/hidden`, { isHidden });
  },
  /** Renvoie l'identifiant du fichier. */
  upload: async (file: Blob): Promise<string> =>
    (await read<{ id: string }>(call("POST", "files", file))).id,
  photos: (text: string): Promise<PhotoResult[]> =>
    read(call("GET", `photos?q=${enc(text)}`)),
  tracks: (text: string): Promise<TrackSearch> =>
    read(call("GET", `tracks?q=${enc(text)}`)),
} as const;

/** L'image, le son ou la vidéo d'une question, par le serveur. */
export function previewUrl(
  source: Exclude<QuestionSource, { kind: "logo" }>,
): string {
  if ("file" in source) return fileUrl(source.file);
  switch (source.kind) {
    case "audio":
      return `/api/admin/preview?track=${String(source.track)}`;
    case "video":
      return `/api/admin/preview?video=${enc(source.url)}`;
    default:
      return `/api/admin/preview?url=${enc(source.url)}`;
  }
}

export const fileUrl = (file: string): string =>
  `/api/admin/preview?file=${enc(file)}`;

/** Le jeu dessine lui-même les logos. */
export const mediaUrl = ({ id, source }: AdminQuestion): string =>
  source.kind === "logo"
    ? `/api/admin/questions/${enc(id)}/media`
    : previewUrl(source);

export const errorText = (error: unknown): string =>
  error instanceof Error ? error.message : "Ça n'a pas marché. Réessaie.";
