"use client";

import { SimpleGrid, Stack, Switch, Text, UnstyledButton } from "@mantine/core";
import { useReducedMotion } from "@mantine/hooks";
import type { ChangeEvent, ReactElement } from "react";
import { useTranslation } from "react-i18next";

import classes from "@/components/background-picker.module.css";
import { BackgroundPreview } from "@/components/background-preview";
import { ColorRow } from "@/components/color-row";
import {
  BACKGROUNDS,
  BACKGROUND_COLORS,
  showBackground,
  showBackgroundColor,
  usualBackgroundColor,
  type Background,
  type BackgroundColor,
} from "@/lib/look";
import { useAccent, useBackground, useBackgroundColor } from "@/lib/saved-look";

/** What the mouse does there, on one line, so that the menu keeps its size. */
const TEXTS: Readonly<
  Record<Background, { label: string; description: string }>
> = {
  lines: {
    label: "Lignes",
    description: "Elles évitent la souris.",
  },
  rain: { label: "Pluie", description: "Clique une goutte pour l'éclater." },
  points: {
    label: "Points reliés",
    description: "Ils se relient à la souris.",
  },
};

/** What is behind the boxes of the page. */
export function BackgroundPicker(): ReactElement {
  const { t } = useTranslation();
  const { background, isInteractive } = useBackground();
  const color = useBackgroundColor();
  const { chosen: accent } = useAccent();
  const wantsLessMotion: boolean = useReducedMotion();
  const chosen: Background = wantsLessMotion ? "lines" : background;

  function choose(value: Background): void {
    useBackground.setState({ background: value });
    showBackground(value);
  }

  return (
    <Stack gap="xs" role="group" aria-label={t("Fond")}>
      <Text size="md">{t("Fond")}</Text>
      <SimpleGrid cols={3} spacing={6}>
        {BACKGROUNDS.map((value: Background): ReactElement => (
          <UnstyledButton
            key={value}
            className={classes["tile"] ?? ""}
            aria-pressed={value === chosen}
            disabled={wantsLessMotion}
            onClick={(): void => choose(value)}
          >
            <BackgroundPreview
              background={value}
              isInteractive={isInteractive && !wantsLessMotion}
            />
            <span className={classes["label"]}>{t(TEXTS[value].label)}</span>
          </UnstyledButton>
        ))}
      </SimpleGrid>
      <div role="group" aria-label={t("Couleur du fond")}>
        <ColorRow
          colors={BACKGROUND_COLORS}
          chosen={color.chosen ?? usualBackgroundColor(chosen, accent)}
          onChoose={(value: BackgroundColor): void => {
            color.choose(value);
            showBackgroundColor(value);
          }}
        />
      </div>
      <Switch
        size="md"
        label={t("Interactif")}
        description={
          wantsLessMotion
            ? t("Désactivé, car ton appareil demande moins d'animations.")
            : t(TEXTS[chosen].description)
        }
        checked={isInteractive && !wantsLessMotion}
        disabled={wantsLessMotion}
        onChange={(event: ChangeEvent<HTMLInputElement>): void => {
          useBackground.setState({
            isInteractive: event.currentTarget.checked,
          });
        }}
      />
    </Stack>
  );
}
