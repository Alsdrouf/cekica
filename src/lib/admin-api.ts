import {
  ADMIN_HEADER,
  MOD_FILE,
  type AdminChoices,
  type AdminQuestion,
  type ModView,
  type PhotoResult,
  type QuestionDraft,
  type QuestionSource,
  type TrackSearch,
} from "@api/contract";
import i18next from "i18next";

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
  choices: (): Promise<AdminChoices> => read(call("GET", "choices")),
  mods: (): Promise<ModView[]> => read(call("GET", "mods")),
  /** Relit le dossier des mods sur le serveur. */
  reloadMods: (): Promise<ModView[]> => read(call("POST", "mods")),
  enableMod: async (id: string, isEnabled: boolean): Promise<void> => {
    await call("PUT", `mods/${enc(id)}`, { isEnabled });
  },
  installMod: async (zip: Blob): Promise<void> => {
    await call("POST", "mods/installed", zip);
  },
  uninstallMod: async (id: string): Promise<void> => {
    await call("DELETE", `mods/installed/${enc(id)}`);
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
  source: Exclude<QuestionSource, { kind: "logo" | "quiz" }>,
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

/** Le jeu dessine lui-même les logos, et garde les fichiers des mods. */
export const mediaUrl = ({ id, source }: AdminQuestion): string =>
  source.kind === "logo" ||
  source.kind === "quiz" ||
  ("file" in source && source.file.startsWith(MOD_FILE))
    ? `/api/admin/questions/${enc(id)}/media`
    : previewUrl(source);

/** Dans la langue de la page. */
export const errorText = (error: unknown): string =>
  i18next.t(
    error instanceof Error ? error.message : "Ça n'a pas marché. Réessaie.",
  );
