"use client";

import { ORIGIN_LABELS, type AdminQuestion } from "@api/contract";
import { Button, Group, Modal, Text } from "@mantine/core";
import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";

import classes from "@/components/admin.module.css";
import { mediaUrl } from "@/lib/admin-api";

/** Une image ou une vidéo en grand, et de quoi trier toute la liste sans refermer. */
export function ImageViewer({
  images,
  themeName,
  shown,
  onShow,
  onHide,
  onClose,
}: {
  images: readonly AdminQuestion[];
  themeName: (id: string) => string;
  /** L'identifiant de la question à montrer. */
  shown: string | null;
  onShow: (id: string) => void;
  onHide: (question: AdminQuestion) => void;
  onClose: () => void;
}): ReactElement {
  const { t } = useTranslation();
  const index = images.findIndex(({ id }) => id === shown);
  const question = images[index];
  const step = (by: number): ReactElement => {
    const next = images[index + by];
    return (
      <Button
        variant="default"
        disabled={!next}
        onClick={(): void => {
          if (next) onShow(next.id);
        }}
      >
        {by < 0 ? t("Précédente") : t("Suivante")}
      </Button>
    );
  };
  return (
    <Modal
      opened={question !== undefined}
      onClose={onClose}
      title={question?.answer}
      size="xl"
      centered
    >
      {question && (
        <>
          {question.source.kind === "video" ? (
            <video
              key={question.id}
              className={classes["large"]}
              src={`${mediaUrl(question)}#t=${String(question.source.start)}`}
              controls
              autoPlay
              playsInline
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className={classes["large"]}
              src={mediaUrl(question)}
              alt={question.answer}
            />
          )}
          <Text c="dimmed" mt="sm">
            {themeName(question.theme)} · {t(ORIGIN_LABELS[question.origin])}
            {question.isHidden && ` · ${t("Masquée")}`} ·{" "}
            {t("{{place}} sur {{total}}", {
              place: index + 1,
              total: images.length,
            })}
          </Text>
          <Group justify="space-between" mt="md">
            <Group gap="xs">
              {step(-1)}
              {step(1)}
            </Group>
            <Button
              variant="light"
              color={question.isHidden ? "blue" : "red"}
              onClick={(): void => onHide(question)}
            >
              {question.isHidden ? t("Remettre dans le jeu") : t("Masquer")}
            </Button>
          </Group>
        </>
      )}
    </Modal>
  );
}
