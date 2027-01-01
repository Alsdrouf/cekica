"use client";

import {
  CATEGORIES,
  KINDS,
  MOD_BYTES,
  type MediaKind,
  type QuestionSource,
} from "@api/contract";
import {
  Alert,
  Button,
  Collapse,
  Group,
  NavLink,
  Paper,
  SegmentedControl,
  Stack,
  TagsInput,
  Text,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactElement,
  type SyntheticEvent,
} from "react";
import { useTranslation } from "react-i18next";

import classes from "@/components/admin.module.css";
import { CreateTheme } from "@/components/create-theme";
import { TopBar } from "@/components/top-bar";
import { errorText } from "@/lib/admin-api";
import { stopListening } from "@/lib/listen";
import { MediaHomeContext, type MediaHome } from "@/lib/media-home";
import { fileNameOf, toZip } from "@/lib/mod-zip";
import {
  changeTheme,
  countItems,
  findTheme,
  newTheme,
  saveFile,
  saveMod,
  type OwnMod,
  type OwnTheme,
} from "@/lib/own-mods";
import { searchWiki } from "@/lib/wiki";

const SAVE_MS = 500;

/** Garde le mod peu après chaque changement, et tout de suite en partant. */
function useSaved(
  start: OwnMod,
  onProblem: (problem: string) => void,
): [OwnMod, (change: (mod: OwnMod) => OwnMod) => void, () => Promise<void>] {
  const [mod, setMod] = useState(start);
  const latest = useRef(start);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const save = useCallback(async (): Promise<void> => {
    if (timer.current === undefined) return;
    clearTimeout(timer.current);
    timer.current = undefined;
    try {
      await saveMod(latest.current);
    } catch (error) {
      onProblem(errorText(error));
    }
  }, [onProblem]);

  const change = useCallback(
    (edit: (mod: OwnMod) => OwnMod): void => {
      latest.current = { ...edit(latest.current), changedAt: Date.now() };
      setMod(latest.current);
      clearTimeout(timer.current);
      timer.current = setTimeout((): void => void save(), SAVE_MS);
    },
    [save],
  );

  useEffect((): (() => void) => {
    const leave = (): void => void save();
    addEventListener("pagehide", leave);
    document.addEventListener("visibilitychange", leave);
    return (): void => {
      removeEventListener("pagehide", leave);
      document.removeEventListener("visibilitychange", leave);
      leave();
    };
  }, [save]);
  return [mod, change, save];
}

/** L'adresse de chaque fichier, tant que le mod est ouvert. */
function useFiles(
  mod: string,
  files: Map<string, Blob>,
): { home: MediaHome; read: (name: string) => Blob | undefined } {
  const [store] = useState(() => ({
    blobs: new Map(files),
    urls: new Map<string, string>(),
  }));
  useEffect(
    (): (() => void) => (): void => {
      for (const url of store.urls.values()) URL.revokeObjectURL(url);
      store.urls.clear();
    },
    [store],
  );
  return useMemo(() => {
    const urlOf = (name: string): string => {
      // La carte d'un mod qu'on a ouvert peut venir d'un site.
      if (name.startsWith("https://")) return name;
      const known = store.urls.get(name);
      const blob = store.blobs.get(name);
      if (known !== undefined || !blob) return known ?? "";
      const url = URL.createObjectURL(blob);
      store.urls.set(name, url);
      return url;
    };
    return {
      read: (name) => store.blobs.get(name),
      home: {
        upload: async (file): Promise<string> => {
          const name = await saveFile(mod, file);
          store.blobs.set(name, file);
          return name;
        },
        photos: searchWiki,
        tracks: null,
        preview: (
          source: Exclude<QuestionSource, { kind: "logo" | "quiz" }>,
        ): string => {
          if ("file" in source) return urlOf(source.file);
          return "url" in source ? source.url : "";
        },
        map: urlOf,
      },
    };
  }, [mod, store]);
}

export function CreateMod({
  start,
  files,
  onClose,
}: {
  start: OwnMod;
  files: Map<string, Blob>;
  onClose: () => void;
}): ReactElement {
  const { t } = useTranslation();
  const [problem, setProblem] = useState<string | null>(null);
  const [mod, change, save] = useSaved(start, setProblem);
  const { home, read } = useFiles(mod.key, files);
  const [chosen, setChosen] = useState<string | null>(
    start.themes[0]?.key ?? null,
  );
  const [isBusy, setIsBusy] = useState(false);
  const [hasMore, more] = useDisclosure(false);
  const [isAdding, adding] = useDisclosure(start.themes.length === 0);
  const theme = chosen === null ? undefined : findTheme(mod.themes, chosen);
  const total = countItems(mod.themes);

  const edit = (part: Partial<OwnMod>): void =>
    change((now) => ({ ...now, ...part }));

  async function download(): Promise<void> {
    setIsBusy(true);
    setProblem(null);
    try {
      const zip = await toZip(mod, read);
      const url = URL.createObjectURL(zip);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${fileNameOf(mod)}.zip`;
      link.click();
      // Le navigateur a besoin de l'adresse encore un moment.
      setTimeout((): void => URL.revokeObjectURL(url), 60_000);
      if (zip.size > MOD_BYTES) {
        setProblem(
          t(
            "Ce mod dépasse 150 Mo : il ne pourra pas s'installer. Enlève des vidéos, ou fais-en deux.",
          ),
        );
      }
    } catch (error) {
      setProblem(errorText(error));
    }
    setIsBusy(false);
  }

  return (
    <MediaHomeContext value={home}>
      <Stack gap="md">
        <TopBar place={t("Créer un mod")}>
          <Button
            size="compact-md"
            variant="subtle"
            color="gray"
            onClick={(): void => {
              stopListening();
              void save().then(onClose);
            }}
          >
            {t("Tous mes mods")}
          </Button>
        </TopBar>
        {problem !== null && <Alert color="red">{problem}</Alert>}
        <Paper withBorder p="lg">
          <Group align="flex-end">
            <TextInput
              label={t("Nom du mod")}
              size="md"
              flex="1 1 260px"
              value={mod.name}
              maxLength={60}
              error={mod.name.trim() === "" && t("Il lui faut un nom.")}
              onChange={(event): void =>
                edit({ name: event.currentTarget.value })
              }
            />
            <Button
              size="md"
              variant="default"
              aria-expanded={hasMore}
              onClick={more.toggle}
            >
              {t("Auteurs et description")}
            </Button>
            <Button
              size="md"
              loading={isBusy}
              disabled={total === 0 || mod.name.trim() === ""}
              onClick={(): void => void download()}
            >
              {t("Télécharger le .zip")}
            </Button>
          </Group>
          <Collapse expanded={hasMore}>
            <Stack gap="md" pt="md">
              <Group grow>
                <TagsInput
                  label={t("Auteurs")}
                  value={mod.authors}
                  maxTags={30}
                  maxLength={60}
                  acceptValueOnBlur
                  onChange={(authors): void => edit({ authors })}
                />
                <TextInput
                  label={t("Version")}
                  value={mod.version}
                  maxLength={30}
                  onChange={(event): void =>
                    edit({ version: event.currentTarget.value })
                  }
                />
              </Group>
              <Textarea
                label={t("Description")}
                autosize
                minRows={2}
                value={mod.description}
                maxLength={500}
                onChange={(event): void =>
                  edit({ description: event.currentTarget.value })
                }
              />
              <TextInput
                label={t("Lien")}
                type="url"
                placeholder="https://"
                value={mod.url}
                maxLength={300}
                error={
                  mod.url.trim() !== "" &&
                  !/^https?:\/\/[^/\s]+/.test(mod.url.trim()) &&
                  t("Il doit commencer par https://")
                }
                onChange={(event): void =>
                  edit({ url: event.currentTarget.value })
                }
              />
            </Stack>
          </Collapse>
          <Text size="sm" c="dimmed" mt="sm">
            {t(
              "Gardé ici au fur et à mesure. Pour jouer, l'admin installe le .zip dans /admin, onglet Mods.",
            )}
          </Text>
        </Paper>
        <div className={classes["editor"]}>
          <Paper withBorder p="md">
            <Group justify="space-between" mb="xs">
              <Title order={2} size="h4">
                {t("Thèmes")}
              </Title>
              <Button
                size="compact-sm"
                variant="light"
                aria-expanded={isAdding}
                onClick={adding.toggle}
              >
                {t("Ajouter")}
              </Button>
            </Group>
            <Collapse expanded={isAdding}>
              <AddTheme
                onAdd={(next): void => {
                  change((now) => ({ ...now, themes: [...now.themes, next] }));
                  setChosen(next.key);
                  adding.close();
                }}
              />
            </Collapse>
            {KINDS.map((kind) => {
              const inside = mod.themes.filter((one) => one.kind === kind);
              if (inside.length === 0) return null;
              return (
                <div key={kind}>
                  <Text size="sm" c="dimmed" mt="sm">
                    {t(CATEGORIES[kind].label)}
                  </Text>
                  <ThemeLinks
                    themes={inside}
                    chosen={chosen}
                    depth={0}
                    onChoose={setChosen}
                  />
                </div>
              );
            })}
          </Paper>
          {theme ? (
            <CreateTheme
              key={theme.key}
              theme={theme}
              onChange={(next): void =>
                change((now) => ({
                  ...now,
                  themes: changeTheme(now.themes, theme.key, next),
                }))
              }
              onOpen={setChosen}
            />
          ) : (
            <Paper withBorder p="xl">
              <Text c="dimmed">
                {t(
                  "Ajoute un thème, comme « La famille » ou « Nos chansons », puis mets des questions dedans.",
                )}
              </Text>
            </Paper>
          )}
        </div>
      </Stack>
    </MediaHomeContext>
  );
}

function ThemeLinks({
  themes,
  chosen,
  depth,
  onChoose,
}: {
  themes: readonly OwnTheme[];
  chosen: string | null;
  depth: number;
  onChoose: (key: string) => void;
}): ReactElement {
  const { t } = useTranslation();
  return (
    <>
      {themes.map(({ key, name, items, themes: inside }) => (
        <div key={key}>
          <NavLink
            component="button"
            type="button"
            active={key === chosen}
            label={name || t("Sans nom")}
            rightSection={
              <Text size="sm" c="dimmed">
                {items.length}
              </Text>
            }
            style={{ paddingInlineStart: 12 + depth * 16 }}
            onClick={(): void => onChoose(key)}
          />
          <ThemeLinks
            themes={inside}
            chosen={chosen}
            depth={depth + 1}
            onChoose={onChoose}
          />
        </div>
      ))}
    </>
  );
}

function AddTheme({
  onAdd,
}: {
  onAdd: (theme: OwnTheme) => void;
}): ReactElement {
  const { t } = useTranslation();
  const [kind, setKind] = useState<MediaKind>("image");
  const [name, setName] = useState("");
  return (
    <form
      onSubmit={(event: SyntheticEvent): void => {
        event.preventDefault();
        if (name.trim() === "") return;
        const theme = newTheme(kind, name.trim());
        onAdd(
          kind === "real"
            ? { ...theme, fixedChoices: [t("Vrai"), t("Faux")] }
            : theme,
        );
        setName("");
      }}
    >
      <Stack gap="sm" pb="sm">
        <SegmentedControl
          fullWidth
          orientation="vertical"
          aria-label={t("Catégorie")}
          value={kind}
          data={KINDS.map((value) => ({
            value,
            label: t(CATEGORIES[value].label),
          }))}
          onChange={setKind}
        />
        <TextInput
          label={t("Nom du thème")}
          placeholder={t("La famille")}
          value={name}
          maxLength={60}
          onChange={(event): void => setName(event.currentTarget.value)}
        />
        <Button type="submit" disabled={name.trim() === ""}>
          {t("Ajouter le thème")}
        </Button>
      </Stack>
    </form>
  );
}
