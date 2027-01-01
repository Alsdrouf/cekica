import { randomInt } from "node:crypto";

import sharp from "sharp";

import type { LogoTwist } from "../contract.js";

const SIDE = 900;
const CELL = SIDE / 2;
const MARGIN = 0.14;
/** A, B, C et D en tracés : le conteneur Docker n'a aucune police. */
const LETTERS = [
  "M24 45L33 21L42 45M27 37H39",
  "M26 21V45H34A6 6 0 0 0 34 33H26H33A6 6 0 0 0 33 21Z",
  "M42 25A11 12 0 1 0 42 41",
  "M25 21V45H30A12 12 0 0 0 30 21Z",
] as const;

/** Applique les remplacements l'un après l'autre. */
function apply(svg: string, twist: LogoTwist): string {
  return twist.reduce((now, [find, put]) => {
    if (!now.includes(find)) throw new Error("Le logo d'origine a changé");
    return now.replaceAll(find, put);
  }, svg);
}

/** Le logo au milieu d'un carré blanc. */
async function draw(svg: string, side: number): Promise<Buffer> {
  const inner = Math.round(side * (1 - 2 * MARGIN));
  const logo = await sharp(Buffer.from(svg), { density: 300 })
    .resize(inner, inner, { fit: "contain", background: "#fff0" })
    .png()
    .toBuffer();
  return sharp({
    create: { width: side, height: side, channels: 3, background: "#fff" },
  })
    .composite([{ input: logo }])
    .png()
    .toBuffer();
}

/**
 * Sans retouche le vrai logo, avec une seule un faux. Avec trois, le vrai et les faux
 * mélangés, et `place` dit où est le vrai.
 */
export async function drawLogo(
  svg: string,
  twists: readonly LogoTwist[],
): Promise<{ bytes: Buffer; place: number | null }> {
  if (twists.length < 3) {
    return {
      bytes: await draw(apply(svg, twists[0] ?? []), SIDE),
      place: null,
    };
  }
  const place = randomInt(LETTERS.length);
  const versions = twists.slice(0, 3).map((twist) => apply(svg, twist));
  versions.splice(place, 0, svg);
  const cells = await Promise.all(
    versions.map(async (version, index) => {
      const left = (index % 2) * CELL;
      const top = Math.floor(index / 2) * CELL;
      const letter = `<svg width="60" height="60"><rect x="10" y="10" width="46" height="46" rx="8" fill="#1a1b1e"/><path d="${LETTERS[index] ?? ""}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
      return [
        { input: await draw(version, CELL), left, top },
        { input: Buffer.from(letter), left, top },
      ];
    }),
  );
  const lines = `<svg width="${String(SIDE)}" height="${String(SIDE)}"><path d="M${String(CELL)} 0V${String(SIDE)}M0 ${String(CELL)}H${String(SIDE)}" stroke="#1a1b1e" stroke-width="6"/></svg>`;
  const bytes = await sharp({
    create: { width: SIDE, height: SIDE, channels: 3, background: "#fff" },
  })
    .composite([
      ...cells.flat(),
      { input: Buffer.from(lines), left: 0, top: 0 },
    ])
    .png()
    .toBuffer();
  return { bytes, place };
}
