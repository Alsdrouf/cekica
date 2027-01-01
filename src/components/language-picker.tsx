"use client";

import type { Language } from "@api/contract";
import { SegmentedControl, Stack, Text } from "@mantine/core";
import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";

import { chooseLanguage, useLanguage } from "@/lib/i18n";

/** En tracés : Windows n'a pas de drapeaux dans ses emojis. */
const FLAGS: Readonly<Record<Language, ReactElement>> = {
  fr: (
    <>
      <path fill="#fff" d="M0 0h21v14H0z" />
      <path fill="#000091" d="M0 0h7v14H0z" />
      <path fill="#e1000f" d="M14 0h7v14h-7z" />
    </>
  ),
  en: (
    <>
      <path fill="#fff" d="M0 0h21v14H0z" />
      <path
        stroke="#b22234"
        strokeWidth={1.08}
        d="M0 .54h21M0 2.7h21M0 4.85h21M0 7h21M0 9.15h21M0 11.3h21M0 13.46h21"
      />
      <path fill="#3c3b6e" d="M0 0h9.5v7.54H0z" />
      <path
        stroke="#fff"
        strokeWidth={0.9}
        strokeDasharray="0.9 1.1"
        d="M1 1.4h8M2 2.95h6.5M1 4.5h8M2 6.05h6.5"
      />
    </>
  ),
};

/** Chacune dans sa langue, pour qui s'est trompé. */
const NAMES: Readonly<Record<Language, string>> = {
  fr: "Français",
  en: "English",
};

const Flag = ({ language }: { language: Language }): ReactElement => (
  <svg
    viewBox="0 0 21 14"
    width={21}
    height={14}
    aria-hidden
    style={{ borderRadius: 2, display: "block" }}
  >
    {FLAGS[language]}
  </svg>
);

export function LanguagePicker(): ReactElement {
  const { t } = useTranslation();
  const { language } = useLanguage();
  return (
    <Stack gap={6}>
      <Text size="sm" fw={500}>
        {t("Langue")}
      </Text>
      <SegmentedControl<Language>
        fullWidth
        aria-label={t("Langue")}
        value={language}
        data={(["fr", "en"] as const).map((value) => ({
          value,
          label: (
            <span
              style={{
                display: "flex",
                gap: 8,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Flag language={value} />
              {NAMES[value]}
            </span>
          ),
        }))}
        onChange={chooseLanguage}
      />
    </Stack>
  );
}
