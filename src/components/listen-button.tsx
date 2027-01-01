"use client";

import { ActionIcon } from "@mantine/core";
import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";

import { listen, stopListening, useListening } from "@/lib/listen";

export function ListenButton({
  url,
  from,
  length,
}: {
  url: string;
  from?: number;
  length?: number;
}): ReactElement {
  const { t } = useTranslation();
  const isPlaying = useListening((state) => state.url === url);
  return (
    <ActionIcon
      size={44}
      variant={isPlaying ? "filled" : "default"}
      aria-label={isPlaying ? t("Arrêter") : t("Écouter")}
      onClick={(): void => {
        if (isPlaying) stopListening();
        else void listen(url, from, length);
      }}
    >
      <svg viewBox="0 0 16 16" width={16} height={16} fill="currentColor">
        {isPlaying ? <path d="M3 3h10v10H3z" /> : <path d="M4 2.5v11l9-5.5z" />}
      </svg>
    </ActionIcon>
  );
}
