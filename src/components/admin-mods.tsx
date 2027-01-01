"use client";

import { CATEGORIES, KINDS, type ModView } from "@api/contract";
import {
  Alert,
  Anchor,
  Badge,
  Button,
  Center,
  Group,
  Loader,
  Paper,
  Spoiler,
  Stack,
  Switch,
  Text,
  Title,
} from "@mantine/core";
import { useEffect, useState, type ReactElement } from "react";
import { useTranslation } from "react-i18next";

import { admin, errorText } from "@/lib/admin-api";
import { useLanguage } from "@/lib/i18n";

function ModCard({
  mod,
  isBusy,
  onSwitch,
}: {
  mod: ModView;
  isBusy: boolean;
  onSwitch: (isEnabled: boolean) => void;
}): ReactElement {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const description = mod.descriptions[language] ?? mod.description;
  const { name, version, authors, url, counts, languages } = mod;
  const { problems, problemCount, isEnabled } = mod;
  const more = problemCount - problems.length;
  return (
    <Paper withBorder p="lg" opacity={isEnabled ? 1 : 0.7}>
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <div style={{ minWidth: 0 }}>
          <Group gap="xs">
            <Title order={2} size="h3">
              {name}
            </Title>
            {version && (
              <Text c="dimmed" ff="monospace">
                {version}
              </Text>
            )}
          </Group>
          {authors.length > 0 && (
            <Text size="sm" c="dimmed">
              {t("Par {{authors}}", { authors: authors.join(", ") })}
            </Text>
          )}
        </div>
        <Switch
          size="lg"
          aria-label={t("Jouer avec {{name}}", { name })}
          checked={isEnabled}
          disabled={isBusy}
          onChange={(event): void => onSwitch(event.currentTarget.checked)}
        />
      </Group>
      {description !== null && <Text mt="sm">{description}</Text>}
      {url !== null && (
        <Anchor
          href={url}
          target="_blank"
          rel="noopener noreferrer nofollow"
          style={{ overflowWrap: "anywhere" }}
        >
          {url}
        </Anchor>
      )}
      <Group gap="xs" mt="md">
        {KINDS.filter((kind) => counts[kind] > 0).map((kind) => (
          <Badge key={kind} variant="light" size="lg" tt="none">
            {t(CATEGORIES[kind].label)} {counts[kind]}
          </Badge>
        ))}
        {languages.length > 0 && (
          <Text size="sm" c="dimmed">
            {languages.join(", ").toUpperCase()}
          </Text>
        )}
      </Group>
      {problemCount > 0 && (
        <Alert
          mt="md"
          color="orange"
          title={t("À corriger dans ce mod : {{total}}", {
            total: problemCount,
          })}
        >
          <Spoiler
            maxHeight={110}
            showLabel={t("Tout voir")}
            hideLabel={t("Réduire")}
          >
            {problems.map((problem, index) => (
              <Text key={index} size="sm" style={{ overflowWrap: "anywhere" }}>
                {problem}
              </Text>
            ))}
            {more > 0 && (
              <Text size="sm">{t("Et {{more}} de plus.", { more })}</Text>
            )}
          </Spoiler>
        </Alert>
      )}
    </Paper>
  );
}

/** Les mods du serveur, à allumer ou couper un par un. */
export function AdminMods({
  onChanged,
}: {
  /** Les questions et les thèmes ne sont plus les mêmes. */
  onChanged: () => Promise<void>;
}): ReactElement {
  const { t } = useTranslation();
  const [mods, setMods] = useState<ModView[] | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  useEffect((): void => {
    admin
      .mods()
      .then(setMods, (error: unknown) => setProblem(errorText(error)));
  }, []);

  async function change(work: () => Promise<ModView[]>): Promise<void> {
    setIsBusy(true);
    setProblem(null);
    try {
      setMods(await work());
      await onChanged();
    } catch (error) {
      setProblem(errorText(error));
    }
    setIsBusy(false);
  }

  if (!mods) {
    return problem === null ? (
      <Center py="xl">
        <Loader />
      </Center>
    ) : (
      <Alert color="red">{problem}</Alert>
    );
  }
  return (
    <Stack gap="md" w="100%" maw={820} mx="auto">
      <Paper withBorder p="lg">
        <Group justify="space-between" gap="md">
          <div style={{ flex: "1 1 320px" }}>
            <Title order={1} size="h3">
              {t("Mods")}
            </Title>
            <Text c="dimmed" size="sm">
              {t(
                "Pose le dossier d'un mod dans « mods », à côté du jeu, puis relis le dossier. mods/README.md explique comment en faire un.",
              )}
            </Text>
          </div>
          <Button
            variant="default"
            loading={isBusy}
            onClick={(): void => void change(admin.reloadMods)}
          >
            {t("Relire le dossier")}
          </Button>
        </Group>
      </Paper>
      {problem !== null && <Alert color="red">{problem}</Alert>}
      {mods.map((mod) => (
        <ModCard
          key={mod.id}
          mod={mod}
          isBusy={isBusy}
          onSwitch={(isEnabled): void =>
            void change(async () => {
              await admin.enableMod(mod.id, isEnabled);
              return admin.mods();
            })
          }
        />
      ))}
    </Stack>
  );
}
