import {
  CATEGORIES,
  KINDS,
  pathOf,
  type Language,
  type MediaKind,
  type Theme,
  type ThemeLook,
} from "@api/contract";
import type { TFunction } from "i18next";

/** « Musique · Jeux vidéo » : un même nom sert à une musique et à une photo. */
export const packName = (
  t: TFunction,
  { kind, label }: Pick<ThemeLook, "kind" | "label">,
): string => `${t(CATEGORIES[kind].label)} · ${label}`;

/** Son dernier nom, sans ceux des thèmes qui le contiennent. */
export const nameOf = (theme: Theme, language: Language): string =>
  pathOf(theme, language).at(-1) ?? "";

/** Les thèmes où il y a des questions, rangés par thème du haut, pour les menus. */
export function themeMenu(
  themes: readonly Theme[],
  language: Language,
  t: TFunction,
  kinds: readonly MediaKind[] = KINDS,
  isOpen = false,
): { group: string; items: { value: string; label: string }[] }[] {
  const groups = new Map<string, { value: string; label: string }[]>();
  for (const theme of themes) {
    const { id, kind, modName, isPlayable, isClosed } = theme;
    if (!kinds.includes(kind) || !isPlayable || (isOpen && isClosed)) continue;
    const [label = "", ...rest] = pathOf(theme, language);
    const group =
      packName(t, { kind, label }) + (modName === null ? "" : ` (${modName})`);
    const items = groups.get(group) ?? [];
    items.push({ value: id, label: rest.join(" · ") || label });
    groups.set(group, items);
  }
  return [...groups].map(([group, items]) => ({ group, items }));
}
