/** Les seuls sites où un mod peut prendre ses images et ses vidéos. */

/** Avec `/`, seulement les adresses qui commencent ainsi. */
const IMAGES: readonly string[] = [
  "upload.wikimedia.org",
  "thumb.wikimedia.org",
  "shared.akamai.steamstatic.com",
  "static.tvmaze.com",
  "raw.githubusercontent.com/libretro-thumbnails/",
  "raw.githubusercontent.com/PokeAPI/",
  // Les wikis de jeux, un par sous-domaine.
  "*.wiki.gg",
  "*.wiki.gallery",
  "images.fallout.wiki",
  "cdn.wikimg.net",
  "gtwfilesie.grandtheftwiki.com",
  "arcraiders.wiki",
  "minecraft.wiki",
  "dodo.ac",
  "wiki.teamfortress.com",
  "balatrowiki.org",
  "rimworldwiki.com",
  "cdn.wikirby.com",
  "vampire.survivors.wiki",
  "cdn.fireemblemwiki.org",
  "wiki.factorio.com",
  "oldschool.runescape.wiki",
  "wiki.warframe.com",
  "wiki.guildwars2.com",
  "ffxiv.consolegameswiki.com",
  "dragon-quest.org",
  "www.poewiki.net",
  "i1.theportalwiki.net",
];
const VIDEOS: readonly string[] = [
  "video-ssl.itunes.apple.com",
  "video.akamai.steamstatic.com",
];

const MAX_LENGTH = 1000;

function isListed({ hostname, pathname }: URL, site: string): boolean {
  if (site.startsWith("*.")) return hostname.endsWith(site.slice(1));
  const slash = site.indexOf("/");
  return slash === -1
    ? hostname === site
    : hostname === site.slice(0, slash) &&
        pathname.startsWith(site.slice(slash));
}

export function isKnownSite(address: string, kind: "image" | "video"): boolean {
  if (address.length > MAX_LENGTH || !URL.canParse(address)) return false;
  const url = new URL(address);
  return (
    url.protocol === "https:" &&
    url.port === "" &&
    url.username === "" &&
    url.password === "" &&
    (kind === "image" ? IMAGES : VIDEOS).some((site) => isListed(url, site))
  );
}
