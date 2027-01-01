"use client";

import { ActionIcon, Divider, Popover, Stack, Switch } from "@mantine/core";
import type { ChangeEvent, ReactElement } from "react";
import { useTranslation } from "react-i18next";

import { AccentPicker } from "@/components/accent-picker";
import { BackgroundPicker } from "@/components/background-picker";
import { ColorSchemeSwitch } from "@/components/color-scheme-switch";
import { LanguagePicker } from "@/components/language-picker";
import { showGlass } from "@/lib/look";
import { useGlass, useSound } from "@/lib/saved-switch";

function SlidersIcon(): ReactElement {
  return (
    <svg
      viewBox="0 0 24 24"
      width={16}
      height={16}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M4 8h8M18 8h2M4 16h2M12 16h8" />
      <circle cx={15} cy={8} r={3} />
      <circle cx={9} cy={16} r={3} />
    </svg>
  );
}

/** Le son et l'apparence du site, dans ce navigateur. */
export function SettingsMenu(): ReactElement {
  const { t } = useTranslation();
  const { glass } = useGlass();
  const { isMuted } = useSound();
  return (
    <Popover position="bottom-end" width={290} trapFocus returnFocus>
      <Popover.Target>
        <ActionIcon
          variant="default"
          radius="xl"
          size="lg"
          aria-label={t("Réglages")}
          title={t("Réglages")}
        >
          <SlidersIcon />
        </ActionIcon>
      </Popover.Target>
      <Popover.Dropdown
        aria-label={t("Réglages")}
        mah="calc(100dvh - 6rem)"
        style={{ overflowY: "auto" }}
      >
        <Stack gap="sm">
          <Switch
            size="md"
            label={t("Son")}
            checked={!isMuted}
            onChange={(event: ChangeEvent<HTMLInputElement>): void => {
              useSound.setState({ isMuted: !event.currentTarget.checked });
            }}
          />
          <LanguagePicker />
          <Divider />
          <ColorSchemeSwitch />
          <Switch
            size="md"
            label={t("Effet verre")}
            description={t("Laisse voir un peu le fond à travers les boîtes.")}
            checked={glass}
            onChange={(event: ChangeEvent<HTMLInputElement>): void => {
              const isOn = event.currentTarget.checked;
              useGlass.setState({ glass: isOn });
              showGlass(isOn);
            }}
          />
          <AccentPicker />
          <Divider />
          <BackgroundPicker />
        </Stack>
      </Popover.Dropdown>
    </Popover>
  );
}
