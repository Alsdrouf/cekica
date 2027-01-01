"use client";

import {
  ORIGIN_LABELS,
  THEMES,
  themeMenu,
  type AdminQuestion,
} from "@api/contract";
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

import classes from "@/components/admin.module.css";
import { ImageViewer } from "@/components/image-viewer";
import { ListenButton } from "@/components/listen-button";
import { admin, errorText, mediaUrl } from "@/lib/admin-api";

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
  editing,
  onEdit,
  onChanged,
  onProblem,
}: {
  questions: AdminQuestion[];
  editing: AdminQuestion | null;
  onEdit: (question: AdminQuestion) => void;
  onChanged: () => Promise<void>;
  onProblem: (problem: string) => void;
}): ReactElement {
  const [shown, setShown] = useState<Shown>("mine");
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE);
  const [viewing, setViewing] = useState<string | null>(null);
  const [removing, setRemoving] = useState<AdminQuestion | null>(null);

  const count = (which: Shown): string =>
    String(questions.filter(isShown[which]).length);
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
        Dans le jeu
      </Title>
      <Stack gap="sm" mt="md">
        <SegmentedControl
          aria-label="Questions à montrer"
          value={shown}
          data={[
            { value: "mine", label: `À moi (${count("mine")})` },
            { value: "all", label: `Toutes (${count("all")})` },
            { value: "hidden", label: `Masquées (${count("hidden")})` },
          ]}
          onChange={(next): void => {
            setShown(next);
            setLimit(PAGE);
          }}
        />
        <Group grow>
          <TextInput
            aria-label="Chercher une réponse"
            placeholder="Chercher une réponse"
            type="search"
            value={search}
            onChange={(event): void => {
              setSearch(event.currentTarget.value);
              setLimit(PAGE);
            }}
          />
          <Select
            aria-label="Thème"
            placeholder="Tous les thèmes"
            clearable
            data={themeMenu()}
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
          {EMPTY[wanted === "" && theme === null ? shown : "all"]}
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
              {source.kind === "audio" ? (
                <ListenButton url={mediaUrl(question)} />
              ) : (
                <UnstyledButton
                  aria-label={`Agrandir ${answer}`}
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
                  {THEMES[question.theme].label} ·{" "}
                  {ORIGIN_LABELS[question.origin]}
                  {isHidden && " · Masquée"}
                </Text>
              </div>
              <Group gap={4} wrap="nowrap">
                {isCustom && (
                  <Button
                    size="compact-md"
                    variant="subtle"
                    disabled={editing?.id === id}
                    aria-label={`Modifier ${answer}`}
                    onClick={(): void => onEdit(question)}
                  >
                    Modifier
                  </Button>
                )}
                <Button
                  size="compact-md"
                  variant="subtle"
                  color="gray"
                  aria-label={`${isHidden ? "Remettre" : "Masquer"} ${answer}`}
                  onClick={(): void => void change(admin.hide(id, !isHidden))}
                >
                  {isHidden ? "Remettre" : "Masquer"}
                </Button>
                {isCustom && (
                  <Button
                    size="compact-md"
                    variant="subtle"
                    color="red"
                    disabled={editing?.id === id}
                    aria-label={`Supprimer ${answer}`}
                    onClick={(): void => setRemoving(question)}
                  >
                    Supprimer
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
          Voir la suite ({found.length - limit})
        </Button>
      )}
      <ImageViewer
        images={found.filter(({ source }) => source.kind !== "audio")}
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
        title="Supprimer la question ?"
        centered
      >
        <Text>
          « {removing?.answer} » et son fichier seront effacés pour de bon. Pour
          la retirer un moment, masque-la plutôt.
        </Text>
        <Group justify="flex-end" mt="lg">
          <Button variant="default" onClick={(): void => setRemoving(null)}>
            Annuler
          </Button>
          <Button
            color="red"
            onClick={(): void => {
              if (removing) void change(admin.remove(removing.id));
              setRemoving(null);
            }}
          >
            Supprimer
          </Button>
        </Group>
      </Modal>
    </Paper>
  );
}
