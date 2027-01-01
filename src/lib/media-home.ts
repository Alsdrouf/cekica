"use client";

import type { PhotoResult, QuestionSource, TrackSearch } from "@api/contract";
import { createContext, use } from "react";

import { admin, fileUrl, previewUrl } from "@/lib/admin-api";

/** Où vont les fichiers d'une question : sur le serveur, ou seulement dans le navigateur. */
export type MediaHome = {
  /** Garde le fichier et renvoie son nom. */
  upload: (file: Blob) => Promise<string>;
  photos: (text: string) => Promise<PhotoResult[]>;
  /** Null : sans le serveur, Deezer ne répond pas au navigateur. */
  tracks: ((text: string) => Promise<TrackSearch>) | null;
  /** Vide quand on ne peut pas l'écouter ici. */
  preview: (
    source: Exclude<QuestionSource, { kind: "logo" | "quiz" }>,
  ) => string;
  /** `isKnown` : la carte d'un mod, et pas un fichier envoyé. */
  map: (map: string, isKnown: boolean) => string;
};

const SERVER: MediaHome = {
  upload: admin.upload,
  photos: admin.photos,
  tracks: admin.tracks,
  preview: previewUrl,
  map: (map, isKnown) => (isKnown ? `/api/maps/${map}` : fileUrl(map)),
};

export const MediaHomeContext = createContext<MediaHome>(SERVER);
export const useMediaHome = (): MediaHome => use(MediaHomeContext);
