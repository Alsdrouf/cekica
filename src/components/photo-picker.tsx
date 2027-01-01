"use client";

import type { PhotoResult, QuestionSource } from "@api/contract";
import {
  Alert,
  Button,
  FileButton,
  Group,
  Stack,
  Text,
  UnstyledButton,
} from "@mantine/core";
import { useRef, useState, type ReactElement } from "react";
import { useTranslation } from "react-i18next";

import classes from "@/components/admin.module.css";
import { SearchField } from "@/components/search-field";
import { errorText } from "@/lib/admin-api";
import { useMediaHome } from "@/lib/media-home";
import { shrinkPhoto } from "@/lib/shrink";

export function PhotoPicker({
  source,
  onPick,
}: {
  source: Exclude<QuestionSource, { kind: "logo" | "quiz" }> | null;
  onPick: (source: QuestionSource | null, names: string[]) => void;
}): ReactElement {
  const { t } = useTranslation();
  const home = useMediaHome();
  const [found, setFound] = useState<PhotoResult[] | null>(null);
  const [asked, setAsked] = useState("");
  const [busy, setBusy] = useState<"search" | "file" | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const reset = useRef<() => void>(null);

  async function search(text: string): Promise<void> {
    setBusy("search");
    setProblem(null);
    try {
      setFound(await home.photos(text));
      setAsked(text);
    } catch (error) {
      setProblem(errorText(error));
    }
    setBusy(null);
  }

  async function send(file: File | null): Promise<void> {
    if (!file) return;
    setBusy("file");
    setProblem(null);
    try {
      const id = await home.upload(await shrinkPhoto(file));
      onPick({ kind: "image", file: id }, []);
    } catch (error) {
      setProblem(errorText(error));
    }
    // Pour pouvoir reprendre le même fichier.
    reset.current?.();
    setBusy(null);
  }

  if (source) {
    return (
      <Group align="flex-end" wrap="nowrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={classes["picked"]}
          src={home.preview(source)}
          alt={t("La photo choisie")}
        />
        <Button variant="default" onClick={(): void => onPick(null, [])}>
          {t("Changer")}
        </Button>
      </Group>
    );
  }
  return (
    <Stack gap="sm">
      <SearchField
        label={t("Chercher quelqu'un, ou n'importe quoi")}
        placeholder={t("Omar Sy, tour de Pise…")}
        isBusy={busy === "search"}
        onSearch={(text): void => void search(text)}
      />
      {problem !== null && <Alert color="red">{problem}</Alert>}
      {found?.length === 0 && (
        <Text c="dimmed">
          {t("Rien pour « {{asked}} » sur Wikipédia. Envoie plutôt ta photo.", {
            asked,
          })}
        </Text>
      )}
      {found && found.length > 0 && (
        <div className={classes["photos"]}>
          {found.map((photo): ReactElement => (
            <UnstyledButton
              key={photo.url}
              className={classes["photo"] ?? ""}
              title={photo.title}
              onClick={(): void =>
                onPick({ kind: "image", url: photo.url }, [
                  photo.answer ?? asked,
                ])
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={home.preview({ kind: "image", url: photo.url })}
                alt=""
                loading="lazy"
                // Une photo que Wikimedia refuse ne se chargerait pas non plus en partie.
                onError={(): void =>
                  setFound(found.filter(({ url }) => url !== photo.url))
                }
              />
              <span>{photo.answer ?? photo.title}</span>
            </UnstyledButton>
          ))}
        </div>
      )}
      <Group gap="sm">
        <Text c="dimmed">{t("ou")}</Text>
        <FileButton
          resetRef={reset}
          accept="image/*"
          onChange={(file): void => void send(file)}
        >
          {(props) => (
            <Button {...props} variant="default" loading={busy === "file"}>
              {t("Envoyer ma photo")}
            </Button>
          )}
        </FileButton>
      </Group>
    </Stack>
  );
}
