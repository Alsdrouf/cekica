"use client";

import { Button, TextInput } from "@mantine/core";
import { useState, type KeyboardEvent, type ReactElement } from "react";
import { useTranslation } from "react-i18next";

/** Un champ et son bouton. Pas un formulaire : il est déjà dans un autre. */
export function SearchField({
  label,
  placeholder,
  isBusy,
  onSearch,
}: {
  label: string;
  placeholder: string;
  isBusy: boolean;
  onSearch: (text: string) => void;
}): ReactElement {
  const { t } = useTranslation();
  const [text, setText] = useState("");
  const isReady = text.trim() !== "";
  const search = (): void => {
    if (isReady) onSearch(text.trim());
  };
  return (
    <TextInput
      label={label}
      placeholder={placeholder}
      type="search"
      size="md"
      value={text}
      maxLength={300}
      onChange={(event): void => setText(event.currentTarget.value)}
      onKeyDown={(event: KeyboardEvent): void => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        search();
      }}
      rightSectionWidth={106}
      rightSection={
        <Button
          size="compact-md"
          loading={isBusy}
          disabled={!isReady}
          onClick={search}
        >
          {t("Chercher")}
        </Button>
      }
    />
  );
}
