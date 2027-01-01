"use client";

import {
  ANSWER_LENGTH,
  ORIGIN_LABELS,
  ORIGINS,
  PROMPT_LENGTH,
  hasOrigin,
  type Origin,
  type QuestionSource,
} from "@api/contract";
import {
  ActionIcon,
  Button,
  CloseIcon,
  Collapse,
  Group,
  NumberInput,
  Paper,
  SegmentedControl,
  Select,
  Stack,
  TagsInput,
  Text,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useState, type ReactElement, type SyntheticEvent } from "react";
import { useTranslation } from "react-i18next";

import { PhotoPicker } from "@/components/photo-picker";
import { PlacePicker } from "@/components/place-picker";
import { SoundPicker } from "@/components/sound-picker";
import { VideoPicker } from "@/components/video-picker";
import { stopListening } from "@/lib/listen";
import {
  newKey,
  type Hint,
  type OwnItem,
  type OwnMap,
  type OwnTheme,
} from "@/lib/own-mods";

type Maps = Record<string, OwnMap>;
/** Une carte est connue des sélecteurs par son fichier ou son adresse. */
const mapImage = ({ file, url }: OwnMap): string => file ?? url ?? "";

/** La question telle que les sélecteurs de l'admin la comprennent. Null s'ils ne savent pas. */
export function sourceOf(
  item: OwnItem,
  { kind, maps }: OwnTheme,
): QuestionSource | null {
  const { file, url, deezer, title = "", artist = "", start = 0 } = item;
  if (kind === "quiz") return { kind };
  if (kind === "audio") {
    if (deezer !== undefined) {
      return { kind, track: deezer, title, artist };
    }
    return file === undefined ? null : { kind, file, title, artist };
  }
  const from =
    file !== undefined ? { file } : url !== undefined ? { url } : null;
  if (!from) return null;
  if (kind === "video") return { kind, ...from, start };
  if (kind !== "geo") return { kind: "image", ...from };
  const map = item.map === undefined ? undefined : maps[item.map];
  if (!map || item.x === undefined || item.y === undefined) return null;
  return {
    kind,
    ...from,
    map: mapImage(map),
    mapName: map.name,
    ratio: map.ratio ?? 1,
    x: item.x,
    y: item.y,
  };
}

/** Dans l'autre sens : les champs à écrire, et les cartes du thème. */
function fieldsOf(
  source: QuestionSource,
  maps: Maps,
): { fields: Partial<OwnItem>; maps: Maps } {
  const from: Partial<OwnItem> =
    "file" in source
      ? { file: source.file }
      : "url" in source
        ? { url: source.url }
        : {};
  switch (source.kind) {
    case "audio": {
      const { title, artist } = source;
      const track = "track" in source ? { deezer: source.track } : {};
      return { fields: { ...from, ...track, title, artist }, maps };
    }
    case "video":
      return { fields: { ...from, start: source.start }, maps };
    case "geo": {
      const { map: image, mapName: name, ratio, x, y } = source;
      const known = Object.entries(maps).find(
        ([, map]) => mapImage(map) === image,
      )?.[0];
      const map = known ?? `carte-${newKey().slice(0, 6)}`;
      const next =
        known === undefined
          ? { ...maps, [map]: { name, file: image, ratio } }
          : maps;
      return { fields: { ...from, map, x, y }, maps: next };
    }
    default:
      return { fields: from, maps };
  }
}

export function CreateQuestion({
  theme,
  usual,
  editing,
  onSave,
  onCancel,
}: {
  theme: OwnTheme;
  /** La question du thème. */
  usual: string;
  /** Null pour une nouvelle question. */
  editing: OwnItem | null;
  onSave: (item: OwnItem, maps: Maps) => void;
  onCancel: () => void;
}): ReactElement {
  const { t } = useTranslation();
  const { kind, fixedChoices, maps } = theme;
  const [source, setSource] = useState<QuestionSource | null>(() =>
    editing ? sourceOf(editing, theme) : kind === "quiz" ? { kind } : null,
  );
  const [answer, setAnswer] = useState(editing?.answer ?? "");
  const [ideas, setIdeas] = useState<string[]>([]);
  const [aliases, setAliases] = useState(editing?.aliases ?? []);
  const [wrong, setWrong] = useState(editing?.choices ?? []);
  const [hints, setHints] = useState<Hint[]>(editing?.hints ?? []);
  const [question, setQuestion] = useState(editing?.question ?? "");
  const [year, setYear] = useState<number | null>(editing?.year ?? null);
  const [origin, setOrigin] = useState<Origin>(editing?.origin ?? "world");
  const [hasMore, more] = useDisclosure(
    aliases.length + wrong.length + hints.length > 0 ||
      question !== "" ||
      year !== null,
  );
  const isQuiz = kind === "quiz";
  const isReady =
    source !== null &&
    answer.trim() !== "" &&
    (!isQuiz ||
      (question.trim() !== "" && (fixedChoices || wrong.length >= 3)));

  function choose(next: QuestionSource | null, names?: string[]): void {
    setSource(next);
    if (!names || fixedChoices) return;
    setIdeas(names);
    const [likely] = names;
    // Ne remplace jamais ce qui est tapé à la main.
    if (likely === undefined || (answer !== "" && !ideas.includes(answer))) {
      return;
    }
    setAnswer(likely.slice(0, ANSWER_LENGTH));
  }

  function save(event: SyntheticEvent): void {
    event.preventDefault();
    if (!source || !isReady) return;
    stopListening();
    const { fields, maps: next } = fieldsOf(source, maps);
    onSave(
      {
        key: editing?.key ?? newKey(),
        ...(editing?.rest && { rest: editing.rest }),
        ...(editing?.detail !== undefined && { detail: editing.detail }),
        ...fields,
        answer: answer.trim(),
        aliases,
        choices: wrong,
        hints: hints
          .filter(({ text }) => text.trim() !== "")
          .toSorted((a, b) => a.at - b.at),
        question: question.trim(),
        ...(year !== null && { year }),
        ...(hasOrigin(kind) && { origin }),
      },
      next,
    );
  }

  return (
    <Paper withBorder p="lg" component="form" onSubmit={save}>
      <Stack gap="lg">
        <Title order={2} size="h4">
          {editing ? t("Modifier la question") : t("Nouvelle question")}
        </Title>
        {isQuiz ? (
          <Textarea
            label={t("La question")}
            placeholder={t("Combien de cœurs a une pieuvre ?")}
            size="md"
            autosize
            minRows={2}
            value={question}
            maxLength={PROMPT_LENGTH}
            onChange={(event): void => setQuestion(event.currentTarget.value)}
          />
        ) : kind === "audio" ? (
          <SoundPicker source={source} onPick={choose} />
        ) : kind === "video" ? (
          <VideoPicker source={source} onPick={choose} />
        ) : kind === "geo" ? (
          <PlacePicker
            source={source}
            maps={Object.values(maps).map((map) => ({
              id: mapImage(map),
              name: map.name,
            }))}
            onPick={choose}
          />
        ) : (
          <PhotoPicker
            source={
              source?.kind === "logo" || source?.kind === "quiz" ? null : source
            }
            onPick={choose}
          />
        )}
        {fixedChoices ? (
          <SegmentedControl
            fullWidth
            size="md"
            aria-label={t("La bonne réponse")}
            value={answer}
            data={fixedChoices}
            onChange={setAnswer}
          />
        ) : (
          <TextInput
            label={t("La bonne réponse")}
            description={
              !isQuiz &&
              t("Ce que les joueurs verront avec « {{question}} »", {
                question: question.trim() || usual,
              })
            }
            size="md"
            value={answer}
            maxLength={ANSWER_LENGTH}
            onChange={(event): void => setAnswer(event.currentTarget.value)}
          />
        )}
        {isQuiz && !fixedChoices && (
          <TagsInput
            label={t("Mauvais choix")}
            description={t(
              "Au moins trois, avec Entrée entre chaque. Le jeu en tire trois.",
            )}
            size="md"
            value={wrong}
            maxTags={100}
            maxLength={ANSWER_LENGTH}
            acceptValueOnBlur
            onChange={setWrong}
          />
        )}
        <div>
          <Button
            variant="subtle"
            size="compact-md"
            aria-expanded={hasMore}
            onClick={more.toggle}
          >
            {hasMore ? t("Moins d'options") : t("Plus d'options")}
          </Button>
          <Collapse expanded={hasMore}>
            <Stack gap="md" pt="md">
              {kind !== "geo" && <Hints hints={hints} onChange={setHints} />}
              {!fixedChoices && kind !== "geo" && (
                <>
                  {!isQuiz && (
                    <TagsInput
                      label={t("Mauvais choix")}
                      description={t(
                        "Autant que tu veux, avec Entrée entre chaque. Le jeu en tire trois, et trouve ceux qui manquent.",
                      )}
                      value={wrong}
                      maxTags={100}
                      maxLength={ANSWER_LENGTH}
                      acceptValueOnBlur
                      onChange={setWrong}
                    />
                  )}
                  <TagsInput
                    label={t("Autres réponses acceptées")}
                    description={t(
                      "Quand on répond au clavier : un surnom, un sigle…",
                    )}
                    value={aliases}
                    maxTags={20}
                    maxLength={ANSWER_LENGTH}
                    acceptValueOnBlur
                    onChange={setAliases}
                  />
                </>
              )}
              {!isQuiz && (
                <TextInput
                  label={t("Une autre question")}
                  description={t("Par exemple « C'est quelle ville ? »")}
                  placeholder={usual}
                  value={question}
                  maxLength={ANSWER_LENGTH}
                  onChange={(event): void =>
                    setQuestion(event.currentTarget.value)
                  }
                />
              )}
              {hasOrigin(kind) && (
                <Group grow>
                  <NumberInput
                    label={t("Année")}
                    description={t("Pour le choix des années dans le salon")}
                    value={year ?? ""}
                    min={0}
                    max={2100}
                    allowDecimal={false}
                    hideControls
                    onChange={(next): void =>
                      setYear(typeof next === "number" ? next : null)
                    }
                  />
                  <Select
                    label={t("Origine")}
                    description={t("Pour « Ça vient d'où ? » dans le salon")}
                    data={ORIGINS.map((value) => ({
                      value,
                      label: t(ORIGIN_LABELS[value]),
                    }))}
                    value={origin}
                    allowDeselect={false}
                    onChange={(next): void => {
                      if (next) setOrigin(next);
                    }}
                  />
                </Group>
              )}
            </Stack>
          </Collapse>
        </div>
        <Group grow>
          {editing && (
            <Button size="lg" variant="default" onClick={onCancel}>
              {t("Annuler")}
            </Button>
          )}
          <Button type="submit" size="lg" disabled={!isReady}>
            {editing ? t("Enregistrer") : t("Ajouter la question")}
          </Button>
        </Group>
      </Stack>
    </Paper>
  );
}

/** Des aides qui arrivent pendant la manche. */
function Hints({
  hints,
  onChange,
}: {
  hints: Hint[];
  onChange: (hints: Hint[]) => void;
}): ReactElement {
  const { t } = useTranslation();
  const change = (at: number, part: Partial<Hint>): void =>
    onChange(
      hints.map((hint, index) => (index === at ? { ...hint, ...part } : hint)),
    );
  return (
    <Stack gap="xs">
      <div>
        <Text size="sm" fw={500}>
          {t("Indices")}
        </Text>
        <Text size="xs" c="dimmed">
          {t("50 % : il s'affiche à la moitié du temps.")}
        </Text>
      </div>
      {hints.map((hint, index) => (
        <Group key={index} gap="xs" wrap="nowrap">
          <NumberInput
            aria-label={t("À quel moment")}
            w={92}
            suffix=" %"
            min={0}
            max={100}
            allowDecimal={false}
            value={hint.at}
            onChange={(next): void =>
              change(index, { at: typeof next === "number" ? next : 0 })
            }
          />
          <TextInput
            aria-label={t("L'indice")}
            placeholder={t("Il joue de la guitare")}
            flex={1}
            value={hint.text}
            maxLength={120}
            onChange={(event): void =>
              change(index, { text: event.currentTarget.value })
            }
          />
          <ActionIcon
            size="lg"
            variant="subtle"
            color="gray"
            aria-label={t("Enlever l'indice")}
            onClick={(): void =>
              onChange(hints.filter((_, at) => at !== index))
            }
          >
            <CloseIcon size="16" />
          </ActionIcon>
        </Group>
      ))}
      {hints.length < 10 && (
        <Button
          size="compact-sm"
          variant="default"
          style={{ alignSelf: "flex-start" }}
          onClick={(): void =>
            onChange([...hints, { at: hints.length === 0 ? 50 : 75, text: "" }])
          }
        >
          {t("Ajouter un indice")}
        </Button>
      )}
    </Stack>
  );
}
