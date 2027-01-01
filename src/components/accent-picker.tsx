"use client";

import { Stack, Text } from "@mantine/core";
import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";

import { ColorRow } from "@/components/color-row";
import { ACCENTS, showAccent, type Accent } from "@/lib/look";
import { useAccent } from "@/lib/saved-look";

/** Changes the color of buttons, switches and links, for this browser. */
export function AccentPicker(): ReactElement {
  const { t } = useTranslation();
  const { chosen, choose } = useAccent();
  return (
    <Stack gap={6} role="group" aria-label={t("Couleur principale")}>
      <Text size="md">{t("Couleur principale")}</Text>
      <ColorRow
        colors={ACCENTS}
        chosen={chosen}
        onChoose={(accent: Accent): void => {
          choose(accent);
          showAccent(accent);
        }}
      />
    </Stack>
  );
}
