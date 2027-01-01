"use client";

import {
  ANSWER_LENGTH,
  ORIGIN_LABELS,
  ORIGINS,
  THEMES,
  hasOrigin,
  kindOf,
  questionOf,
  themeMenu,
  type AdminQuestion,
  type MediaKind,
  type Origin,
  type QuestionSource,
  type ThemeId,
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
  TextInput,
  Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useState, type ReactElement, type SyntheticEvent } from "react";

import classes from "@/components/admin.module.css";
import { PhotoPicker } from "@/components/photo-picker";
import { PlacePicker } from "@/components/place-picker";
import { SoundPicker } from "@/components/sound-picker";
import { VideoPicker } from "@/components/video-picker";
import { admin, errorText } from "@/lib/admin-api";
import { stopListening } from "@/lib/listen";

const FIRST_THEME: Readonly<Record<MediaKind, ThemeId>> = {
  image: "maison",
  audio: "film",
  video: "videomaison",
  geo: "cartemaison",
  real: "ia",
};

export function AdminForm({
  editing,
  onSaved,
  onCancel,
}: {
  /** Null pour une nouvelle question. */
  editing: AdminQuestion | null;
  onSaved: () => Promise<void>;
  onCancel: () => void;
}): ReactElement {
  const [theme, setTheme] = useState<ThemeId>(editing?.theme ?? "maison");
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
  const kind = kindOf(theme);
  const usual = questionOf(theme);
  const fixed = THEMES[theme].choices;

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
    if (!source || answer.trim() === "") return;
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
      setSource(null);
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
          {editing ? "Modifier la question" : "Nouvelle question"}
        </Title>
        {added !== null && (
          <Alert color="green">
            « {added} » est ajoutée. Elle peut déjà tomber en partie.
          </Alert>
        )}
        <SegmentedControl
          fullWidth
          size="md"
          aria-label="Genre de question"
          value={kind}
          data={[
            { value: "image", label: "Image" },
            { value: "audio", label: "Son" },
            { value: "video", label: "Vidéo" },
            { value: "geo", label: "Carte" },
            { value: "real", label: "IA ou pas" },
          ]}
          onChange={(next): void => {
            stopListening();
            setTheme(FIRST_THEME[next]);
            setSource(null);
            setAnswer("");
            setIdeas([]);
          }}
        />
        {kind === "audio" ? (
          <SoundPicker source={source} onPick={choose} />
        ) : kind === "video" ? (
          <VideoPicker source={source} onPick={choose} />
        ) : kind === "geo" ? (
          <PlacePicker
            // Repart de zéro après chaque ajout.
            key={count}
            source={source}
            onPick={choose}
          />
        ) : (
          <PhotoPicker
            source={source?.kind === "logo" ? null : source}
            onPick={choose}
          />
        )}
        <Group grow>
          <Select
            label="Thème"
            size="md"
            data={themeMenu([kind], true)}
            value={theme}
            allowDeselect={false}
            onChange={(next): void => {
              if (next) setTheme(next);
            }}
          />
          {hasOrigin(theme) && (
            <Select
              label="Origine"
              size="md"
              data={ORIGINS.map((value) => ({
                value,
                label: ORIGIN_LABELS[value],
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
            aria-label="La bonne réponse"
            value={answer}
            data={[...fixed]}
            onChange={setAnswer}
          />
        ) : (
          <div>
            <TextInput
              label="La bonne réponse"
              description={`Ce que les joueurs verront avec « ${prompt.trim() || usual} »`}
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
        {!fixed && kind !== "geo" && (
          <div>
            <Button
              variant="subtle"
              size="compact-md"
              aria-expanded={hasMore}
              onClick={more.toggle}
            >
              {hasMore ? "Moins d'options" : "Plus d'options"}
            </Button>
            <Collapse expanded={hasMore}>
              <Stack gap="md" pt="md">
                <TextInput
                  label="Une autre question"
                  description="Par exemple « C'est quelle ville ? »"
                  placeholder={usual}
                  value={prompt}
                  maxLength={ANSWER_LENGTH}
                  onChange={(event): void =>
                    setPrompt(event.currentTarget.value)
                  }
                />
                <TagsInput
                  label="Mauvais choix"
                  description="Jusqu'à trois, avec Entrée entre chaque. Le jeu trouve ceux qui manquent."
                  value={wrong}
                  maxTags={3}
                  maxLength={ANSWER_LENGTH}
                  acceptValueOnBlur
                  onChange={setWrong}
                />
                <TagsInput
                  label="Autres réponses acceptées"
                  description="Quand on répond au clavier : un surnom, un sigle…"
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
              Annuler
            </Button>
          )}
          <Button
            type="submit"
            size="lg"
            loading={isBusy}
            disabled={!source || answer.trim() === ""}
          >
            {editing ? "Enregistrer" : "Ajouter la question"}
          </Button>
        </Group>
      </Stack>
    </Paper>
  );
}
