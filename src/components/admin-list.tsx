"use client";

import { ORIGIN_LABELS, type AdminQuestion, type Theme } from "@api/contract";
import {
  Button,
  Group,
  Modal,
  Paper,
  SegmentedControl,
  Select,
  Stack,
  Text,
  TextInput,
  Title,
  UnstyledButton,
} from "@mantine/core";
import { useState, type ReactElement } from "react";
import { useTranslation } from "react-i18next";

import classes from "@/components/admin.module.css";
import { ImageViewer } from "@/components/image-viewer";
import { ListenButton } from "@/components/listen-button";
import { admin, errorText, mediaUrl } from "@/lib/admin-api";
import { useLanguage } from "@/lib/i18n";
import { nameOf, themeMenu } from "@/lib/themes";

type Shown = "mine" | "all" | "hidden";
const PAGE = 30;

const plain = (text: string): string =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const isShown: Readonly<Record<Shown, (question: AdminQuestion) => boolean>> = {
  mine: ({ isCustom }) => isCustom,
  all: () => true,
  hidden: ({ isHidden }) => isHidden,
};

const EMPTY: Readonly<Record<Shown, string>> = {
  mine: "Rien pour l'instant. Ajoute ta première question avec le formulaire.",
  all: "Aucune question ne correspond.",
  hidden: "Rien de masqué. Une question masquée ne tombe plus en partie.",
};

export function AdminList({
  questions,
  themes,
  editing,
  onEdit,
  onChanged,
  onProblem,
}: {
  questions: AdminQuestion[];
  themes: Theme[];
  editing: AdminQuestion | null;
  onEdit: (question: AdminQuestion) => void;
  onChanged: () => Promise<void>;
  onProblem: (problem: string) => void;
}): ReactElement {
  const { t } = useTranslation();
  const [shown, setShown] = useState<Shown>("mine");
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE);
  const [viewing, setViewing] = useState<string | null>(null);
  const [removing, setRemoving] = useState<AdminQuestion | null>(null);

  const count = (which: Shown): string =>
    String(questions.filter(isShown[which]).length);
  const { language } = useLanguage();
  const names = new Map(
    themes.map((theme) => [theme.id, nameOf(theme, language)]),
  );
  const themeName = (id: string): string => names.get(id) ?? "";
  const wanted = plain(search.trim());
  const found = questions.filter(
    (question) =>
      isShown[shown](question) &&
      (theme === null || question.theme === theme) &&
      [question.answer, ...question.aliases].some((name) =>
        plain(name).includes(wanted),
      ),
  );

  async function change(action: Promise<void>): Promise<void> {
    try {
      await action;
      await onChanged();
    } catch (error) {
      onProblem(errorText(error));
    }
  }

  return (
    <Paper withBorder p="lg">
      <Title order={2} size="h3">
        {t("Dans le jeu")}
      </Title>
      <Stack gap="sm" mt="md">
        <SegmentedControl
          aria-label={t("Questions à montrer")}
          value={shown}
          data={[
            {
              value: "mine",
              label: t("À moi ({{total}})", { total: count("mine") }),
            },
            {
              value: "all",
              label: t("Toutes ({{total}})", { total: count("all") }),
            },
            {
              value: "hidden",
              label: t("Masquées ({{total}})", { total: count("hidden") }),
            },
          ]}
          onChange={(next): void => {
            setShown(next);
            setLimit(PAGE);
          }}
        />
        <Group grow>
          <TextInput
            aria-label={t("Chercher une réponse")}
            placeholder={t("Chercher une réponse")}
            type="search"
            value={search}
            onChange={(event): void => {
              setSearch(event.currentTarget.value);
              setLimit(PAGE);
            }}
          />
          <Select
            aria-label={t("Thème")}
            placeholder={t("Tous les thèmes")}
            clearable
            data={themeMenu(themes, language, t)}
            value={theme}
            onChange={(next): void => {
              setTheme(next);
              setLimit(PAGE);
            }}
          />
        </Group>
      </Stack>
      {found.length === 0 && (
        <Text c="dimmed" mt="lg">
          {t(EMPTY[wanted === "" && theme === null ? shown : "all"])}
        </Text>
      )}
      <div className={classes["list"]}>
        {found.slice(0, limit).map((question): ReactElement => {
          const { id, answer, source, isCustom, isHidden } = question;
          return (
            <div
              key={id}
              className={classes["item"]}
              data-hidden={isHidden || undefined}
            >
              {source.kind === "quiz" ? (
                <span className={classes["film"]}>?</span>
              ) : source.kind === "audio" ? (
                <ListenButton url={mediaUrl(question)} />
              ) : (
                <UnstyledButton
                  aria-label={t("Agrandir {{answer}}", { answer })}
                  onClick={(): void => setViewing(id)}
                >
                  {source.kind === "video" ? (
                    <span className={classes["film"]}>▶</span>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={mediaUrl(question)} alt="" loading="lazy" />
                  )}
                </UnstyledButton>
              )}
              <div className={classes["words"]}>
                <Text fw={600} truncate title={answer}>
                  {answer}
                </Text>
                <Text size="sm" c="dimmed" truncate>
                  {source.kind === "quiz"
                    ? question.prompt
                    : `${themeName(question.theme)} · ${t(ORIGIN_LABELS[question.origin])}`}
                  {isHidden && ` · ${t("Masquée")}`}
                </Text>
              </div>
              <Group gap={4} wrap="nowrap">
                {isCustom && (
                  <Button
                    size="compact-md"
                    variant="subtle"
                    disabled={editing?.id === id}
                    aria-label={t("Modifier {{answer}}", { answer })}
                    onClick={(): void => onEdit(question)}
                  >
                    {t("Modifier")}
                  </Button>
                )}
                <Button
                  size="compact-md"
                  variant="subtle"
                  color="gray"
                  aria-label={
                    isHidden
                      ? t("Remettre {{answer}}", { answer })
                      : t("Masquer {{answer}}", { answer })
                  }
                  onClick={(): void => void change(admin.hide(id, !isHidden))}
                >
                  {isHidden ? t("Remettre") : t("Masquer")}
                </Button>
                {isCustom && (
                  <Button
                    size="compact-md"
                    variant="subtle"
                    color="red"
                    disabled={editing?.id === id}
                    aria-label={t("Supprimer {{answer}}", { answer })}
                    onClick={(): void => setRemoving(question)}
                  >
                    {t("Supprimer")}
                  </Button>
                )}
              </Group>
            </div>
          );
        })}
      </div>
      {found.length > limit && (
        <Button
          variant="default"
          fullWidth
          mt="md"
          onClick={(): void => setLimit(limit + PAGE)}
        >
          {t("Voir la suite ({{total}})", { total: found.length - limit })}
        </Button>
      )}
      <ImageViewer
        images={found.filter(
          ({ source: { kind } }) => kind !== "audio" && kind !== "quiz",
        )}
        themeName={themeName}
        shown={viewing}
        onShow={setViewing}
        onHide={({ id, isHidden }): void =>
          void change(admin.hide(id, !isHidden))
        }
        onClose={(): void => setViewing(null)}
      />
      <Modal
        opened={removing !== null}
        onClose={(): void => setRemoving(null)}
        title={t("Supprimer la question ?")}
        centered
      >
        <Text>
          {t(
            "« {{answer}} » et son fichier seront effacés pour de bon. Pour la retirer un moment, masque-la plutôt.",
            { answer: removing?.answer },
          )}
        </Text>
        <Group justify="flex-end" mt="lg">
          <Button variant="default" onClick={(): void => setRemoving(null)}>
            {t("Annuler")}
          </Button>
          <Button
            color="red"
            onClick={(): void => {
              if (removing) void change(admin.remove(removing.id));
              setRemoving(null);
            }}
          >
            {t("Supprimer")}
          </Button>
        </Group>
      </Modal>
    </Paper>
  );
}
