"use client";

import {
  ANSWER_LENGTH,
  ORIGIN_LABELS,
  ORIGINS,
  PROMPT_LENGTH,
  hasOrigin,
  homeTheme,
  type AdminChoices,
  type AdminQuestion,
  type MediaKind,
  type Origin,
  type QuestionSource,
} from "@api/contract";
import {
  Alert,
  Button,
  Collapse,
  Group,
  Paper,
  SegmentedControl,
  Select,
  Stack,
  TagsInput,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useState, type ReactElement, type SyntheticEvent } from "react";
import { useTranslation } from "react-i18next";

import classes from "@/components/admin.module.css";
import { PhotoPicker } from "@/components/photo-picker";
import { PlacePicker } from "@/components/place-picker";
import { SoundPicker } from "@/components/sound-picker";
import { VideoPicker } from "@/components/video-picker";
import { admin, errorText } from "@/lib/admin-api";
import { useLanguage } from "@/lib/i18n";
import { themeMenu } from "@/lib/themes";
import { stopListening } from "@/lib/listen";

export function AdminForm({
  editing,
  choices,
  onSaved,
  onCancel,
}: {
  /** Null pour une nouvelle question. */
  editing: AdminQuestion | null;
  choices: AdminChoices;
  onSaved: () => Promise<void>;
  onCancel: () => void;
}): ReactElement {
  const { t } = useTranslation();
  const [theme, setTheme] = useState(editing?.theme ?? homeTheme("image"));
  const [origin, setOrigin] = useState<Origin>(editing?.origin ?? "fr");
  const [source, setSource] = useState<QuestionSource | null>(
    editing?.source ?? null,
  );
  const [answer, setAnswer] = useState(editing?.answer ?? "");
  const [aliases, setAliases] = useState<string[]>(editing?.aliases ?? []);
  const [wrong, setWrong] = useState<string[]>(editing?.wrong ?? []);
  const [prompt, setPrompt] = useState(editing?.prompt ?? "");
  const [ideas, setIdeas] = useState<string[]>([]);
  const [isBusy, setIsBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  /** Combien viennent d'être ajoutées. */
  const [count, setCount] = useState(0);
  const [added, setAdded] = useState<string | null>(null);
  const [hasMore, more] = useDisclosure(
    aliases.length > 0 || wrong.length > 0 || prompt !== "",
  );
  const { language } = useLanguage();
  const chosen =
    choices.themes.find(({ id }) => id === theme) ??
    // Son mod vient d'être coupé.
    choices.themes.find(({ id }) => id === homeTheme("image"));
  const kind: MediaKind = chosen?.kind ?? "image";
  const usual = chosen?.question ?? "";
  const fixed = chosen?.choices;
  const isQuiz = kind === "quiz";
  const isReady =
    source !== null &&
    answer.trim() !== "" &&
    (!isQuiz || (prompt.trim() !== "" && (fixed || wrong.length === 3)));

  /**
   * `names` : ce que la réponse pourrait être, le plus probable d'abord. Absent quand
   * seuls le titre ou l'interprète changent.
   */
  function choose(next: QuestionSource | null, names?: string[]): void {
    setSource(next);
    setAdded(null);
    // Vraie photo ou image IA : le nom de l'image n'est pas la réponse.
    if (!names || fixed) return;
    setIdeas(names);
    const [likely] = names;
    // Ne remplace jamais ce qui est tapé à la main.
    const isUntouched = answer === "" || ideas.includes(answer);
    if (!isUntouched) return;
    setAnswer(
      next && next.kind !== "audio" && likely !== undefined
        ? likely.slice(0, ANSWER_LENGTH)
        : "",
    );
  }

  async function save(event: SyntheticEvent): Promise<void> {
    event.preventDefault();
    if (!source || !isReady) return;
    stopListening();
    setIsBusy(true);
    setProblem(null);
    const draft = {
      theme,
      origin,
      answer: answer.trim(),
      aliases,
      wrong,
      prompt: prompt.trim() || null,
      source,
    };
    try {
      if (editing) await admin.replace(editing.id, draft);
      else await admin.add(draft);
      // Le thème, l'origine et la question restent, pour en ajouter plusieurs de suite.
      setAdded(draft.answer);
      setCount(count + 1);
      setSource(isQuiz ? source : null);
      if (isQuiz) {
        setPrompt("");
        setWrong([]);
      }
      setAnswer("");
      setAliases([]);
      setIdeas([]);
      await onSaved();
    } catch (error) {
      setProblem(errorText(error));
    }
    setIsBusy(false);
  }

  return (
    <Paper
      withBorder
      p="lg"
      component="form"
      className={classes["form"] ?? ""}
      onSubmit={(event: SyntheticEvent): void => void save(event)}
    >
      <Stack gap="lg">
        <Title order={1} size="h3">
          {editing ? t("Modifier la question") : t("Nouvelle question")}
        </Title>
        {added !== null && (
          <Alert color="green">
            {t("« {{answer}} » est ajoutée. Elle peut déjà tomber en partie.", {
              answer: added,
            })}
          </Alert>
        )}
        <SegmentedControl
          fullWidth
          size="md"
          aria-label={t("Genre de question")}
          value={kind}
          data={[
            { value: "image", label: t("Image") },
            { value: "audio", label: t("Son") },
            { value: "video", label: t("Vidéo") },
            { value: "geo", label: t("Carte") },
            { value: "real", label: t("IA ou pas") },
            { value: "quiz", label: t("Quiz") },
          ]}
          onChange={(next): void => {
            stopListening();
            setTheme(homeTheme(next));
            setSource(next === "quiz" ? { kind: "quiz" } : null);
            setPrompt("");
            setAnswer("");
            setIdeas([]);
          }}
        />
        {isQuiz ? (
          <Textarea
            label={t("La question")}
            placeholder={t("Combien de cœurs a une pieuvre ?")}
            size="md"
            autosize
            minRows={2}
            value={prompt}
            maxLength={PROMPT_LENGTH}
            onChange={(event): void => setPrompt(event.currentTarget.value)}
          />
        ) : kind === "audio" ? (
          <SoundPicker source={source} onPick={choose} />
        ) : kind === "video" ? (
          <VideoPicker source={source} onPick={choose} />
        ) : kind === "geo" ? (
          <PlacePicker
            // Repart de zéro après chaque ajout.
            key={count}
            source={source}
            maps={choices.maps}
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
        <Group grow>
          <Select
            label={t("Thème")}
            size="md"
            data={themeMenu(choices.themes, language, t, [kind], true)}
            value={chosen?.id ?? null}
            allowDeselect={false}
            onChange={(next): void => {
              if (next) setTheme(next);
            }}
          />
          {hasOrigin(kind) && (
            <Select
              label={t("Origine")}
              size="md"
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
          )}
        </Group>
        {fixed ? (
          <SegmentedControl
            fullWidth
            size="md"
            aria-label={t("La bonne réponse")}
            value={answer}
            data={[...fixed]}
            onChange={setAnswer}
          />
        ) : (
          <div>
            <TextInput
              label={t("La bonne réponse")}
              description={
                !isQuiz &&
                t("Ce que les joueurs verront avec « {{question}} »", {
                  question: prompt.trim() || usual,
                })
              }
              size="md"
              value={answer}
              maxLength={ANSWER_LENGTH}
              onChange={(event): void => setAnswer(event.currentTarget.value)}
            />
            {kind === "audio" && ideas.length > 0 && (
              <Group gap="xs" mt="xs">
                {ideas.map((idea) => (
                  <Button
                    key={idea}
                    size="compact-sm"
                    variant="default"
                    maw="100%"
                    onClick={(): void =>
                      setAnswer(idea.slice(0, ANSWER_LENGTH))
                    }
                  >
                    {idea}
                  </Button>
                ))}
              </Group>
            )}
          </div>
        )}
        {!fixed && isQuiz && (
          <TagsInput
            label={t("Mauvais choix")}
            description={t("Il en faut trois, avec Entrée entre chaque.")}
            size="md"
            value={wrong}
            maxTags={3}
            maxLength={ANSWER_LENGTH}
            acceptValueOnBlur
            onChange={setWrong}
          />
        )}
        {!fixed && kind !== "geo" && (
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
                {!isQuiz && (
                  <>
                    <TextInput
                      label={t("Une autre question")}
                      description={t("Par exemple « C'est quelle ville ? »")}
                      placeholder={usual}
                      value={prompt}
                      maxLength={ANSWER_LENGTH}
                      onChange={(event): void =>
                        setPrompt(event.currentTarget.value)
                      }
                    />
                    <TagsInput
                      label={t("Mauvais choix")}
                      description={t(
                        "Jusqu'à trois, avec Entrée entre chaque. Le jeu trouve ceux qui manquent.",
                      )}
                      value={wrong}
                      maxTags={3}
                      maxLength={ANSWER_LENGTH}
                      acceptValueOnBlur
                      onChange={setWrong}
                    />
                  </>
                )}
                <TagsInput
                  label={t("Autres réponses acceptées")}
                  description={t(
                    "Quand on répond au clavier : un surnom, un sigle…",
                  )}
                  value={aliases}
                  maxTags={12}
                  maxLength={ANSWER_LENGTH}
                  acceptValueOnBlur
                  onChange={setAliases}
                />
              </Stack>
            </Collapse>
          </div>
        )}
        {problem !== null && <Alert color="red">{problem}</Alert>}
        <Group grow>
          {editing && (
            <Button size="lg" variant="default" onClick={onCancel}>
              {t("Annuler")}
            </Button>
          )}
          <Button type="submit" size="lg" loading={isBusy} disabled={!isReady}>
            {editing ? t("Enregistrer") : t("Ajouter la question")}
          </Button>
        </Group>
      </Stack>
    </Paper>
  );
}
