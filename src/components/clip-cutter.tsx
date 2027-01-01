"use client";

import { Alert, Button, Group, Slider, Stack, Text } from "@mantine/core";
import { useEffect, useMemo, useState, type ReactElement } from "react";
import { useTranslation } from "react-i18next";

import classes from "@/components/admin.module.css";
import { ListenButton } from "@/components/listen-button";
import { errorText } from "@/lib/admin-api";
import { stopListening } from "@/lib/listen";
import { CLIP_SECONDS, cutSound, readPeaks } from "@/lib/shrink";

const BARS = 80;

const clock = (seconds: number): string =>
  `${String(Math.floor(seconds / 60))}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** Choisit les 30 secondes à garder. */
export function ClipCutter({
  file,
  sound,
  onCut,
  onCancel,
}: {
  file: File;
  sound: AudioBuffer;
  onCut: (clip: Blob) => Promise<void>;
  onCancel: () => void;
}): ReactElement {
  const { t } = useTranslation();
  const [from, setFrom] = useState(0);
  const [url, setUrl] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const peaks = useMemo(() => readPeaks(sound, BARS), [sound]);
  const last = Math.max(0, Math.floor(sound.duration - CLIP_SECONDS));
  const until = Math.min(sound.duration, from + CLIP_SECONDS);

  // Ce qu'on écoute est exactement ce que le jeu jouera.
  useEffect((): (() => void) => {
    let made: string | null = null;
    const timer = setTimeout((): void => {
      made = URL.createObjectURL(cutSound(sound, from));
      setUrl(made);
    }, 200);
    return (): void => {
      clearTimeout(timer);
      if (made !== null) URL.revokeObjectURL(made);
    };
  }, [sound, from]);

  async function keep(): Promise<void> {
    stopListening();
    setIsBusy(true);
    try {
      await onCut(cutSound(sound, from));
    } catch (error) {
      setProblem(errorText(error));
      setIsBusy(false);
    }
  }

  return (
    <Stack gap="sm">
      <Text fw={600} truncate>
        {file.name}
      </Text>
      <div className={classes["wave"]} aria-hidden>
        {peaks.map((peak, index) => {
          const at = (index / BARS) * sound.duration;
          return (
            <span
              key={index}
              data-kept={(at >= from && at < until) || undefined}
              style={{ height: `${String(Math.max(6, peak * 100))}%` }}
            />
          );
        })}
      </div>
      {last > 0 && (
        <Slider
          aria-label={t("Début de l'extrait")}
          thumbSize={24}
          min={0}
          max={last}
          value={from}
          label={clock}
          onChange={(next): void => {
            stopListening();
            setFrom(next);
          }}
        />
      )}
      <Group wrap="nowrap">
        {url !== null && <ListenButton url={url} />}
        <Text size="sm" c="dimmed">
          {t("De {{from}} à {{until}}", {
            from: clock(from),
            until: clock(until),
          })}
        </Text>
      </Group>
      {problem !== null && <Alert color="red">{problem}</Alert>}
      <Group>
        <Button loading={isBusy} onClick={(): void => void keep()}>
          {t("Garder cet extrait")}
        </Button>
        <Button
          variant="default"
          onClick={(): void => {
            stopListening();
            onCancel();
          }}
        >
          {t("Annuler")}
        </Button>
      </Group>
    </Stack>
  );
}
