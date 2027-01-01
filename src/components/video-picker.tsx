"use client";

import type { QuestionSource } from "@api/contract";
import { Alert, Button, FileButton, Group, Stack, Text } from "@mantine/core";
import { useRef, useState, type ReactElement } from "react";
import { useTranslation } from "react-i18next";

import classes from "@/components/admin.module.css";
import { errorText } from "@/lib/admin-api";
import { useMediaHome } from "@/lib/media-home";

const MAX_BYTES = 60_000_000;

/** `90` devient « 1:30 ». */
const clockTime = (seconds: number): string =>
  `${String(Math.floor(seconds / 60))}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** L'extrait que l'admin envoie, et l'endroit où il commence. */
export function VideoPicker({
  source,
  onPick,
}: {
  source: QuestionSource | null;
  onPick: (source: QuestionSource | null) => void;
}): ReactElement {
  const { t } = useTranslation();
  const home = useMediaHome();
  const [isBusy, setIsBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reset = useRef<() => void>(null);

  async function send(file: File | null): Promise<void> {
    if (!file) return;
    setProblem(null);
    if (file.size > MAX_BYTES) {
      setProblem(t("Cette vidéo dépasse 60 Mo. Coupe-la avant de l'envoyer."));
    } else {
      setIsBusy(true);
      try {
        const id = await home.upload(file);
        onPick({ kind: "video", file: id, start: 0 });
      } catch (error) {
        setProblem(errorText(error));
      }
      setIsBusy(false);
    }
    // Pour pouvoir reprendre le même fichier.
    reset.current?.();
  }

  if (source?.kind === "video") {
    return (
      <Stack gap="sm">
        {}
        <video
          ref={video}
          className={classes["large"]}
          src={home.preview(source)}
          controls
          playsInline
          onLoadedMetadata={({ currentTarget }): void => {
            currentTarget.currentTime = source.start;
          }}
        />
        <Group justify="space-between">
          <Text>
            {t("L'extrait commence à {{time}}", {
              time: clockTime(source.start),
            })}
          </Text>
          <Group gap="xs">
            <Button
              variant="light"
              onClick={(): void =>
                onPick({ ...source, start: video.current?.currentTime ?? 0 })
              }
            >
              {t("Commencer ici")}
            </Button>
            <Button variant="default" onClick={(): void => onPick(null)}>
              {t("Changer")}
            </Button>
          </Group>
        </Group>
      </Stack>
    );
  }
  return (
    <Stack gap="sm">
      {problem !== null && <Alert color="red">{problem}</Alert>}
      <Text c="dimmed">
        {t(
          "En MP4 ou en WebM, jusqu'à 60 Mo. Évite les passages où le titre s'affiche.",
        )}
      </Text>
      <FileButton
        resetRef={reset}
        accept="video/mp4,video/webm"
        onChange={(file): void => void send(file)}
      >
        {(props) => (
          <Button {...props} variant="default" loading={isBusy}>
            {t("Envoyer ma vidéo")}
          </Button>
        )}
      </FileButton>
    </Stack>
  );
}
