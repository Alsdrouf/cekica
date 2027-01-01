/** Cherche des photos sur Wikipédia et Commons, sans passer par le serveur. */
import type { PhotoResult } from "@api/contract";

type Page = {
  index?: number;
  title: string;
  thumbnail?: { source: string };
  imageinfo?: { thumburl?: string; mime?: string }[];
};
const WIDTH = "960";

async function ask(
  host: string,
  text: string,
  more: Record<string, string>,
): Promise<Page[]> {
  const search = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    // Sans compte : Wikipédia répond alors à n'importe quel site.
    origin: "*",
    generator: "search",
    gsrsearch: text,
    ...more,
  });
  const response = await fetch(
    `https://${host}/w/api.php?${search.toString()}`,
  );
  if (!response.ok) throw new Error(`Réponse ${String(response.status)}`);
  const { query } = (await response.json()) as { query?: { pages?: Page[] } };
  return (query?.pages ?? []).toSorted(
    (a, b) => (a.index ?? 0) - (b.index ?? 0),
  );
}

const withoutQuery = (url: string): string => url.split("?")[0] ?? url;

export async function searchWiki(text: string): Promise<PhotoResult[]> {
  const [pages, files] = await Promise.all([
    ask("fr.wikipedia.org", text, {
      gsrlimit: "8",
      prop: "pageimages",
      piprop: "thumbnail",
      pithumbsize: WIDTH,
      pilimit: "8",
    }).catch((): never => {
      throw new Error("Wikipédia ne répond pas. Réessaie.");
    }),
    // En plus : tant pis si Commons ne répond pas.
    ask("commons.wikimedia.org", `${text} filetype:bitmap`, {
      gsrnamespace: "6",
      gsrlimit: "16",
      prop: "imageinfo",
      iiprop: "url|mime",
      iiurlwidth: WIDTH,
    }).catch((): Page[] => []),
  ]);
  const found = [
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
