"use client";

import type { QuestionSource, TrackSearch } from "@api/contract";
import {
  Alert,
  Button,
  FileButton,
  Group,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { useRef, useState, type ReactElement } from "react";
import { useTranslation } from "react-i18next";

import classes from "@/components/admin.module.css";
import { ClipCutter } from "@/components/clip-cutter";
import { ListenButton } from "@/components/listen-button";
import { SearchField } from "@/components/search-field";
import { errorText } from "@/lib/admin-api";
import { useMediaHome } from "@/lib/media-home";
import { stopListening } from "@/lib/listen";
import { openSound } from "@/lib/shrink";

/** « Titre (From "Film") » : la partie du milieu est souvent la réponse. */
function namesIn(title: string, artist: string, album: string): string[] {
  const plain = album
    .replace(/ [([].*$/, "")
    .replace(/[:,-]? *(?:original|bande originale|soundtrack|ost\b).*$/i, "");
  return [...new Set([plain, title, artist])].filter(Boolean);
}

export function SoundPicker({
  source,
  onPick,
}: {
  source: QuestionSource | null;
  onPick: (source: QuestionSource | null, names?: string[]) => void;
}): ReactElement {
  const { t } = useTranslation();
  const home = useMediaHome();
  const [found, setFound] = useState<TrackSearch | null>(null);
  const [busy, setBusy] = useState<"search" | "file" | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const [opened, setOpened] = useState<{
    file: File;
    sound: AudioBuffer;
  } | null>(null);
  const reset = useRef<() => void>(null);

  async function search(text: string): Promise<void> {
    stopListening();
    setBusy("search");
    setProblem(null);
    try {
      if (home.tracks) setFound(await home.tracks(text));
      else {
        const [, track] =
          /deezer\.com\/(?:\w+\/)?track\/(\d+)/.exec(text) ?? [];
        if (track === undefined) {
          throw new Error("Ce n'est pas le lien d'un morceau sur Deezer.");
        }
        onPick(
          { kind: "audio", track: Number(track), title: "", artist: "" },
          [],
        );
      }
    } catch (error) {
      setFound(null);
      setProblem(errorText(error));
    }
    setBusy(null);
  }

  async function open(file: File | null): Promise<void> {
    if (!file) return;
    stopListening();
    setBusy("file");
    setProblem(null);
    try {
      setOpened({ file, sound: await openSound(file) });
    } catch (error) {
      setProblem(errorText(error));
    }
    reset.current?.();
    setBusy(null);
  }

  async function send(clip: Blob): Promise<void> {
    const id = await home.upload(clip);
    // Le morceau que Deezer n'avait pas, avec ce que YouTube en disait.
    const video = found?.tracks.length === 0 ? found.video : null;
    const { title = "", author = "" } = video ?? {};
    const names = [title, author].filter(Boolean);
    onPick({ kind: "audio", file: id, title, artist: author }, names);
    setOpened(null);
  }

  if (source?.kind === "audio") {
    const change = (part: { title?: string; artist?: string }): void =>
      onPick({ ...source, ...part });
    return (
      <Stack gap="sm">
        <Group wrap="nowrap">
          {home.preview(source) !== "" && (
            <ListenButton url={home.preview(source)} />
          )}
          <div className={classes["words"]}>
            <Text fw={600} truncate>
              {source.title ||
                ("track" in source ? t("Extrait de Deezer") : t("Ton extrait"))}
            </Text>
            <Text size="sm" c="dimmed" truncate>
              {source.artist}
            </Text>
          </div>
          <Button
            variant="default"
            onClick={(): void => {
              stopListening();
              onPick(null, []);
            }}
          >
            {t("Changer")}
          </Button>
        </Group>
        {("file" in source || !home.tracks) && (
          <Group grow>
            <TextInput
              label={t("Titre du morceau")}
              description={t("Montré avec la réponse")}
              value={source.title}
              maxLength={200}
              onChange={(event): void =>
                change({ title: event.currentTarget.value })
              }
            />
            <TextInput
              label={t("Interprète")}
              description={t("Facultatif")}
              value={source.artist}
              maxLength={200}
              onChange={(event): void =>
                change({ artist: event.currentTarget.value })
              }
            />
          </Group>
        )}
      </Stack>
    );
  }
  if (opened) {
    return (
      <ClipCutter
        file={opened.file}
        sound={opened.sound}
        onCut={send}
        onCancel={(): void => setOpened(null)}
      />
    );
  }
  return (
    <Stack gap="sm">
      <SearchField
        label={
          home.tracks
            ? t("Chercher une musique, ou coller un lien YouTube")
            : t("Coller le lien d'un morceau sur Deezer")
        }
        placeholder={
          home.tracks
            ? t("Titre, artiste ou lien")
            : "https://www.deezer.com/track/…"
        }
        isBusy={busy === "search"}
        onSearch={(text): void => void search(text)}
      />
      {problem !== null && <Alert color="red">{problem}</Alert>}
      {found?.video && (
        <Text size="sm">
          {t("La vidéo :")} <b>{found.video.title}</b> ({found.video.author})
        </Text>
      )}
      {found?.tracks.length === 0 && (
        <Text c="dimmed">
          {t("Deezer n'a pas ce morceau. Si tu as le fichier, envoie-le.")}
        </Text>
      )}
      {found && found.tracks.length > 0 && (
        <div className={classes["tracks"]}>
          {found.tracks.map(({ track, title, artist, album }): ReactElement => {
            const next = { kind: "audio", track, title, artist } as const;
            return (
              <Group key={track} wrap="nowrap" gap="sm">
                <ListenButton url={home.preview(next)} />
                <div className={classes["words"]}>
                  <Text fw={600} truncate>
                    {title}
                  </Text>
                  <Text size="sm" c="dimmed" truncate>
                    {artist} · {album}
                  </Text>
                </div>
                <Button
                  size="compact-md"
                  variant="light"
                  aria-label={t("Prendre {{title}} de {{artist}}", {
                    title,
                    artist,
                  })}
                  onClick={(): void =>
                    onPick(next, namesIn(title, artist, album))
                  }
                >
                  {t("Prendre")}
                </Button>
              </Group>
            );
          })}
        </div>
      )}
      <Group gap="sm">
        <Text c="dimmed">{t("ou")}</Text>
        <FileButton
          resetRef={reset}
          accept="audio/*,video/mp4,.mp3,.m4a,.ogg,.wav,.flac"
          onChange={(file): void => void open(file)}
        >
          {(props) => (
            <Button {...props} variant="default" loading={busy === "file"}>
              {t("Envoyer mon fichier son")}
            </Button>
          )}
        </FileButton>
      </Group>
    </Stack>
  );
}
