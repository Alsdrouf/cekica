import { setTimeout as wait } from "node:timers/promises";

import { NotFoundException } from "@nestjs/common";

import type { PhotoResult, TrackResult, TrackSearch } from "../contract.js";
import { request } from "../questions/media.service.js";
import { describeVideo, readVideoId, searchesFor } from "./youtube.js";

type Page = {
  title: string;
  index: number;
  thumbnail?: { source: string };
  imageinfo?: { thumburl?: string; mime: string }[];
};
type Track = {
  id: number;
  title: string;
  preview: string;
  artist: { name: string };
  album: { title: string };
};

type WikiAnswer = { query?: { pages: Page[] }; error?: { info: string } };

const RETRY_AFTER_MS = 1500;
const PHOTO_WIDTH = "600";

async function searchWiki(
  site: string,
  text: string,
  options: Record<string, string>,
): Promise<Page[]> {
  const search = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    generator: "search",
    gsrsearch: text,
    ...options,
  });
  const url = `https://${site}/w/api.php?${search.toString()}`;
  // Wikipédia dit souvent « trop de monde », et ça passe la seconde d'après.
  const { query } = await askWiki(url).catch(async () => {
    await wait(RETRY_AFTER_MS);
    return askWiki(url);
  });
  return (query?.pages ?? []).toSorted((a, b) => a.index - b.index);
}

async function askWiki(url: string): Promise<WikiAnswer> {
  const response = await request(url);
  const answer = (await response.json()) as WikiAnswer;
  // Une erreur arrive aussi avec le statut 200.
  if (answer.error) throw new Error(answer.error.info);
  return answer;
}

const withoutQuery = (url: string): string => url.split("?")[0] ?? url;

/** La photo de chaque page de Wikipédia, puis d'autres photos de Wikimedia Commons. */
export async function searchPhotos(text: string): Promise<PhotoResult[]> {
  const [pages, files] = await Promise.all([
    searchWiki("fr.wikipedia.org", text, {
      gsrlimit: "8",
      prop: "pageimages",
      piprop: "thumbnail",
      pithumbsize: PHOTO_WIDTH,
      pilimit: "8",
    }),
    // En plus : tant pis si Commons ne répond pas.
    searchWiki("commons.wikimedia.org", `${text} filetype:bitmap`, {
      gsrnamespace: "6",
      gsrlimit: "16",
      prop: "imageinfo",
      iiprop: "url|mime",
      iiurlwidth: PHOTO_WIDTH,
    }).catch((): Page[] => []),
  ]);
  const found: PhotoResult[] = [
    ...pages.flatMap(({ title, thumbnail }) =>
      thumbnail
        ? [
            {
              title,
              answer: title.replace(/ \(.*\)$/, ""),
              url: withoutQuery(thumbnail.source),
            },
          ]
        : [],
    ),
    ...files.flatMap(({ title, imageinfo }) => {
      const [image] = imageinfo ?? [];
      return image?.thumburl !== undefined && image.mime === "image/jpeg"
        ? [
            {
              title: title.replace(/^[^:]+:|\.\w+$/g, ""),
              answer: null,
              url: withoutQuery(image.thumburl),
            },
          ]
        : [];
    }),
  ];
  return [...new Map(found.map((photo) => [photo.url, photo])).values()];
}

async function searchDeezer(text: string): Promise<TrackResult[]> {
  const response = await request(
    `https://api.deezer.com/search?limit=15&q=${encodeURIComponent(text)}`,
  );
  const { data = [] } = (await response.json()) as { data?: Track[] };
  return data
    .filter(({ preview }) => preview !== "")
    .map(({ id, title, artist, album }) => ({
      track: id,
      title,
      artist: artist.name,
      album: album.title,
    }));
}

/** Avec un titre, ou avec le lien d'une vidéo YouTube dont on lit le titre. */
export async function searchTracks(text: string): Promise<TrackSearch> {
  const id = readVideoId(text);
  if (id === null) return { video: null, tracks: await searchDeezer(text) };
  const video = await describeVideo(id).catch((): never => {
    throw new NotFoundException(
      "YouTube ne trouve pas cette vidéo. Elle est peut-être privée.",
    );
  });
  for (const search of searchesFor(video)) {
    const tracks = await searchDeezer(search);
    if (tracks.length > 0) return { video, tracks };
  }
  return { video, tracks: [] };
}
