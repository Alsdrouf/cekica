import { request } from "../questions/media.service.js";

const HOSTS: ReadonlySet<string> = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtu.be",
]);
const VIDEO_ID = /^[\w-]{11}$/;

/** Ce que les chaînes ajoutent au titre, entre parenthèses ou à la fin. */
const NOISE =
  /official|officiel|video|vidéo|clip|lyrics?|paroles|audio|visuali[sz]er|remaster|\b(?:4k|hd|hq|mv)\b/i;

/** L'identifiant de la vidéo, ou null si ce n'est pas un lien YouTube. */
export function readVideoId(text: string): string | null {
  const address =
    /^(?:https?:\/\/)?((?:[\w-]+\.)*(?:youtube\.com|youtu\.be)\/.+)$/i;
  const found = address.exec(text.trim())?.[1];
  if (found === undefined || !URL.canParse(`https://${found}`)) return null;
  const { hostname, pathname, searchParams } = new URL(`https://${found}`);
  if (!HOSTS.has(hostname)) return null;
  const parts = pathname.split("/").filter(Boolean);
  const id =
    hostname === "youtu.be"
      ? parts[0]
      : (searchParams.get("v") ??
        (["shorts", "embed", "live"].includes(parts[0] ?? "")
          ? parts[1]
          : undefined));
  return id !== undefined && VIDEO_ID.test(id) ? id : null;
}

/** Le titre et la chaîne, que YouTube donne à qui veut intégrer la vidéo. */
export async function describeVideo(
  id: string,
): Promise<{ title: string; author: string }> {
  const search = new URLSearchParams({
    format: "json",
    url: `https://www.youtube.com/watch?v=${id}`,
  });
  const response = await request(
    `https://www.youtube.com/oembed?${search.toString()}`,
  );
  const { title, author_name: author } = (await response.json()) as {
    title: string;
    author_name: string;
  };
  return { title, author };
}

/** Ce qu'il faut chercher sur Deezer, du plus précis au plus large. */
export function searchesFor({
  title,
  author,
}: {
  title: string;
  author: string;
}): string[] {
  const clean = title
    .replace(/[([{【][^)\]}】]*[)\]}】]/g, (part) =>
      NOISE.test(part) ? " " : part,
    )
    .replace(
      /\b(?:official|officiel|music|lyrics?)?\s*(?:music )?(?:video|vidéo|clip|audio)\b.*$/i,
      " ",
    )
    .replace(/["“”«»|]/g, " ")
    .replace(/\s+/g, " ")
    .replace(/[\s-]+$/, "")
    .trim();
  const channel = author
    .replace(/\s*-\s*Topic$|VEVO$|\bofficiel\b|\bofficial\b/gi, "")
    .trim();
  const isComplete =
    / [-–—] /.test(clean) ||
    clean.toLowerCase().includes(channel.toLowerCase());
  const searches = isComplete ? [clean] : [`${channel} ${clean}`, clean];
  // « Artiste - Titre » se cherche mieux sans le tiret.
  return [
    ...new Set(
      searches
        .flatMap((text) => [
          text.replace(/ [-–—] /g, " "),
          withoutBrackets(text),
        ])
        .filter(Boolean),
    ),
  ];
}

const withoutBrackets = (text: string): string =>
  text
    .replace(/[([{][^)\]}]*[)\]}]/g, " ")
    .replace(/ [-–—] /g, " ")
    .replace(/\s+/g, " ")
    .trim();
