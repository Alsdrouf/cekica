"use client";

import { ANSWER_LENGTH, COLORS, type MediaKind } from "@api/contract";
import {
  Alert,
  Button,
  FileButton,
  Group,
  Modal,
  Paper,
  Stack,
  Switch,
  TagsInput,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useRef, useState, type ReactElement } from "react";
import { useTranslation } from "react-i18next";

import classes from "@/components/admin.module.css";
import { ColorRow } from "@/components/color-row";
import { CreateQuestion, sourceOf } from "@/components/create-question";
import { ListenButton } from "@/components/listen-button";
import { useMediaHome } from "@/lib/media-home";
import {
  countItems,
  newKey,
  newTheme,
  type OwnItem,
  type OwnTheme,
} from "@/lib/own-mods";
import { shrinkPhoto } from "@/lib/shrink";

const QUESTIONS: Readonly<Record<MediaKind, string>> = {
  image: "C'est quoi, ça ?",
  audio: "C'est quoi, cette musique ?",
  video: "Ça vient d'où ?",
  geo: "C'est où ?",
  real: "C'est réel ?",
  quiz: "Quelle est la bonne réponse ?",
};
const PAGE = 50;
/** « IMG_2041 » ou « 20240817_153000 » : pas une réponse. */
const CAMERA_NAME =
  /^(?:img|dsc|dscn|pxl|photo|image|whatsapp)?[\s_-]*[\d\s_-]*$/i;

const nameIn = (file: File): string =>
  file.name
    .replace(/\.[^.]+$/, "")
    .replace(/[_\s]+/g, " ")
    .trim()
    .slice(0, ANSWER_LENGTH);

export function CreateTheme({
  theme,
  onChange,
  onOpen,
}: {
  theme: OwnTheme;
  /** Null : le supprime. */
  onChange: (change: (theme: OwnTheme) => OwnTheme | null) => void;
  onOpen: (key: string) => void;
}): ReactElement {
  const { t } = useTranslation();
  const home = useMediaHome();
  const [editing, setEditing] = useState<OwnItem | null>(null);
  /** Un formulaire neuf après chaque ajout. */
  const [count, setCount] = useState(0);
  const [limit, setLimit] = useState(PAGE);
  const [subName, setSubName] = useState("");
  const [isRemoving, setIsRemoving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [unnamed, setUnnamed] = useState(0);
  const reset = useRef<() => void>(null);
  const form = useRef<HTMLDivElement>(null);
  const { kind, items, fixedChoices } = theme;
  const total = countItems([theme]);

  const edit = (part: Partial<OwnTheme>): void =>
    onChange((now) => ({ ...now, ...part }));

  /** Une question par photo, avec le nom du fichier comme réponse. */
  async function addAll(files: File[]): Promise<void> {
    setIsBusy(true);
    setProblem(null);
    const added: OwnItem[] = [];
    const failed: string[] = [];
    for (const file of files) {
      try {
        const name = nameIn(file);
        added.push({
          key: newKey(),
          answer: CAMERA_NAME.test(name) ? "" : name,
          file: await home.upload(await shrinkPhoto(file)),
        });
      } catch {
        failed.push(file.name);
      }
    }
    onChange((now) => ({ ...now, items: [...added, ...now.items] }));
    setUnnamed(added.filter(({ answer }) => answer === "").length);
    if (failed.length > 0) {
      setProblem(
        t("Ces images ne s'ouvrent pas : {{names}}", {
          names: failed.join(", "),
        }),
      );
    }
    reset.current?.();
    setIsBusy(false);
  }

  return (
    <Stack gap="md" style={{ minWidth: 0 }}>
      <Paper withBorder p="lg">
        <Stack gap="md">
          <Group align="flex-end">
            <TextInput
              label={t("Nom du thème")}
              flex="1 1 200px"
              value={theme.name}
              maxLength={60}
              onChange={(event): void =>
                edit({ name: event.currentTarget.value })
              }
            />
            {/* Un quiz a sa question sur chaque ligne, pas sur le thème. */}
            {kind !== "quiz" && (
              <TextInput
                label={t("La question")}
                flex="1 1 200px"
                placeholder={t(QUESTIONS[kind])}
                value={theme.question ?? ""}
                maxLength={ANSWER_LENGTH}
                onChange={(event): void =>
                  edit({ question: event.currentTarget.value })
                }
              />
            )}
          </Group>
          {kind === "real" && (
            <TagsInput
              label={t("Les réponses possibles")}
              description={t("De deux à six, les mêmes pour tout le thème.")}
              value={fixedChoices ?? []}
              maxTags={6}
              maxLength={ANSWER_LENGTH}
              acceptValueOnBlur
              error={
                (fixedChoices ?? []).length < 2 &&
                t("Il en faut au moins deux.")
              }
              onChange={(next): void => edit({ fixedChoices: next })}
            />
          )}
          {kind === "geo" &&
            Object.entries(theme.maps).map(([id, map]) => (
              <TagsInput
                key={id}
                label={t("Le jeu de la carte « {{map}} »", { map: map.name })}
                description={t(
                  "Facultatif. Le nom à deviner avant de voir la carte, puis ses abréviations.",
                )}
                value={map.games ?? []}
                maxLength={ANSWER_LENGTH}
                acceptValueOnBlur
                onChange={(names): void =>
                  onChange((now) => {
                    const rest = { ...(now.maps[id] ?? map) };
                    delete rest.games;
                    return {
                      ...now,
                      maps: {
                        ...now.maps,
                        // Une liste vide serait refusée en lisant le mod.
                        [id]:
                          names.length > 0 ? { ...rest, games: names } : rest,
                      },
                    };
                  })
                }
              />
            ))}
          {kind === "image" && (
            <Switch
              label={t("Ce sont des gens")}
              description={t(
                "La photo est coupée en carré, et le nom de famille suffit comme réponse.",
              )}
              checked={theme.people ?? false}
              onChange={(event): void =>
                edit({ people: event.currentTarget.checked })
              }
            />
          )}
          <Group justify="space-between">
            <ColorRow
              colors={COLORS}
              chosen={theme.color ?? "yellow"}
              onChoose={(color): void => edit({ color })}
            />
            <Button
              size="compact-md"
              variant="subtle"
              color="red"
              onClick={(): void => setIsRemoving(true)}
            >
              {t("Supprimer le thème")}
            </Button>
          </Group>
          <form
            onSubmit={(event): void => {
              event.preventDefault();
              const name = subName.trim();
              if (name === "") return;
              const inside = {
                ...newTheme(kind, name),
                // « Vrai » et « Faux » valent aussi dans ce sous-thème.
                ...(fixedChoices && { fixedChoices }),
              };
              onChange((now) => ({ ...now, themes: [...now.themes, inside] }));
              onOpen(inside.key);
            }}
          >
            <Group align="flex-end" gap="xs">
              <TextInput
                label={t("Un sous-thème")}
                placeholder={t("Facultatif")}
                size="sm"
                flex="1 1 160px"
                value={subName}
                maxLength={60}
                onChange={(event): void =>
                  setSubName(event.currentTarget.value)
                }
              />
              <Button
                type="submit"
                variant="default"
                disabled={subName.trim() === ""}
              >
                {t("Ajouter")}
              </Button>
            </Group>
          </form>
        </Stack>
      </Paper>

      <div ref={form}>
        <CreateQuestion
          key={editing?.key ?? `new-${String(count)}`}
          theme={theme}
          usual={theme.question?.trim() || t(QUESTIONS[kind])}
          editing={editing}
          onSave={(item, maps): void => {
            onChange((now) => ({
              ...now,
              maps,
              items: editing
                ? now.items.map((one) => (one.key === item.key ? item : one))
                : [item, ...now.items],
            }));
            setEditing(null);
            setCount(count + 1);
          }}
          onCancel={(): void => setEditing(null)}
        />
      </div>

      <Paper withBorder p="lg">
        <Group justify="space-between">
          <Title order={2} size="h4">
            {t("Questions ({{total}})", { total: items.length })}
          </Title>
          {kind === "image" && (
            <FileButton
              resetRef={reset}
              multiple
              accept="image/*"
              onChange={(files): void => {
                if (files.length > 0) void addAll(files);
              }}
            >
              {(props) => (
                <Button {...props} variant="default" loading={isBusy}>
                  {t("Ajouter plein de photos d'un coup")}
                </Button>
              )}
            </FileButton>
          )}
        </Group>
        {kind === "image" && (
          <Text size="sm" c="dimmed" mt={4}>
            {t(
              "Le nom de chaque fichier devient la réponse : « Tata Odette.jpg » donne « Tata Odette ».",
            )}
          </Text>
        )}
        {problem !== null && (
          <Alert color="red" mt="sm">
            {problem}
          </Alert>
        )}
        {unnamed > 0 && items.some(({ answer }) => answer === "") && (
          <Alert color="orange" mt="sm">
            {t(
              "Il manque des réponses : ces photos n'avaient qu'un numéro comme nom. Écris-les juste en dessous.",
            )}
          </Alert>
        )}
        {kind !== "geo" && !fixedChoices && tooFew(items) && (
          <Text size="sm" mt="sm">
            {t(
              "Il faut au moins quatre réponses différentes pour proposer de bons choix.",
            )}
          </Text>
        )}
        <div className={classes["list"]}>
          {items.slice(0, limit).map((item) => {
            const source = sourceOf(item, theme);
            const url =
              source && source.kind !== "logo" && source.kind !== "quiz"
                ? home.preview(source)
                : "";
            const change = (part: Partial<OwnItem>): void =>
              edit({
                items: items.map((one) =>
                  one.key === item.key ? { ...one, ...part } : one,
                ),
              });
            return (
              <div key={item.key} className={classes["item"]}>
                {kind === "audio" ? (
                  url !== "" && <ListenButton url={url} />
                ) : kind === "video" ? (
                  <span className={classes["film"]}>▶</span>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  url !== "" && <img src={url} alt="" loading="lazy" />
                )}
                {kind === "quiz" && (
                  <Text className={classes["words"] ?? ""} size="sm" truncate>
                    {item.question}
                  </Text>
                )}
                {fixedChoices ? (
                  <Text className={classes["words"] ?? ""} truncate>
                    {item.answer}
                  </Text>
                ) : (
                  <TextInput
                    className={classes["words"] ?? ""}
                    aria-label={t("La bonne réponse")}
                    placeholder={t("La bonne réponse")}
                    value={item.answer}
                    maxLength={ANSWER_LENGTH}
                    error={item.answer.trim() === ""}
                    onChange={(event): void =>
                      change({ answer: event.currentTarget.value })
                    }
                  />
                )}
                <Group gap={4} wrap="nowrap">
                  <Button
                    size="compact-md"
                    variant="subtle"
                    // Un logo retouché vient d'un .zip : cette page ne sait pas le refaire.
                    disabled={editing?.key === item.key || !source}
                    aria-label={t("Modifier {{answer}}", {
                      answer: item.answer,
                    })}
                    onClick={(): void => {
                      setEditing(item);
                      form.current?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {t("Modifier")}
                  </Button>
                  <Button
                    size="compact-md"
                    variant="subtle"
                    color="red"
                    disabled={editing?.key === item.key}
                    aria-label={t("Supprimer {{answer}}", {
                      answer: item.answer,
                    })}
                    onClick={(): void =>
                      edit({ items: items.filter((one) => one !== item) })
                    }
                  >
                    {t("Supprimer")}
                  </Button>
                </Group>
              </div>
            );
          })}
        </div>
        {items.length > limit && (
          <Button
            variant="default"
            fullWidth
            mt="md"
            onClick={(): void => setLimit(limit + PAGE)}
          >
            {t("Voir la suite ({{total}})", { total: items.length - limit })}
          </Button>
        )}
      </Paper>
      <Modal
        opened={isRemoving}
        onClose={(): void => setIsRemoving(false)}
        title={t("Supprimer ce thème ?")}
        centered
      >
        <Text>
          {t("« {{name}} » et ses {{total}} questions seront effacés.", {
            name: theme.name,
            total,
          })}
        </Text>
        <Group justify="flex-end" mt="lg">
          <Button variant="default" onClick={(): void => setIsRemoving(false)}>
            {t("Annuler")}
          </Button>
          <Button color="red" onClick={(): void => onChange(() => null)}>
            {t("Supprimer")}
          </Button>
        </Group>
      </Modal>
    </Stack>
  );
}

const tooFew = (items: readonly OwnItem[]): boolean =>
  items.length > 0 &&
  new Set(items.flatMap(({ answer, choices = [] }) => [answer, ...choices]))
    .size < 4;
