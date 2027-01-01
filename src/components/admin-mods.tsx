"use client";

import { CATEGORIES, KINDS, MOD_BYTES, type ModView } from "@api/contract";
import {
  Alert,
  Anchor,
  Badge,
  Button,
  Center,
  FileButton,
  Group,
  Loader,
  Modal,
  Paper,
  Spoiler,
  Stack,
  Switch,
  Text,
  Title,
} from "@mantine/core";
import { useEffect, useRef, useState, type ReactElement } from "react";
import { useTranslation } from "react-i18next";

import { admin, errorText } from "@/lib/admin-api";
import { useLanguage } from "@/lib/i18n";

function ModCard({
  mod,
  isBusy,
  onSwitch,
  onRemove,
}: {
  mod: ModView;
  isBusy: boolean;
  onSwitch: (isEnabled: boolean) => void;
  onRemove: () => void;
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
        {mod.isInstalled && (
          <Button
            ml="auto"
            size="compact-md"
            variant="subtle"
            color="red"
            disabled={isBusy}
            aria-label={t("Supprimer {{answer}}", { answer: name })}
            onClick={onRemove}
          >
            {t("Supprimer")}
          </Button>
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
  const [removing, setRemoving] = useState<ModView | null>(null);
  const reset = useRef<() => void>(null);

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
                "Installe le .zip d'un mod, et ses questions tombent dès la prochaine partie. Un mod du même nom est remplacé.",
              )}
            </Text>
          </div>
          <FileButton
            resetRef={reset}
            accept=".zip,application/zip"
            onChange={(file): void => {
              if (!file) return;
              void change(async () => {
                if (file.size > MOD_BYTES) {
                  throw new Error("Ce mod dépasse 150 Mo.");
                }
                await admin.installMod(file);
                return admin.mods();
              });
              // Pour pouvoir reprendre le même fichier.
              reset.current?.();
            }}
          >
            {(props) => (
              <Button {...props} size="md" loading={isBusy}>
                {t("Installer un mod")}
              </Button>
            )}
          </FileButton>
        </Group>
        <Group gap="xs" mt="sm">
          <Button
            component="a"
            href="/create"
            size="compact-md"
            variant="light"
          >
            {t("Créer un mod")}
          </Button>
          <Button
            size="compact-md"
            variant="subtle"
            disabled={isBusy}
            onClick={(): void => void change(admin.reloadMods)}
          >
            {t("Relire le dossier « mods »")}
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
          onRemove={(): void => setRemoving(mod)}
        />
      ))}
      <Modal
        opened={removing !== null}
        onClose={(): void => setRemoving(null)}
        title={t("Supprimer ce mod ?")}
        centered
      >
        <Text>
          {t(
            "« {{name}} » et ses questions quittent ce serveur. Garde son .zip si tu veux le remettre un jour.",
            { name: removing?.name },
          )}
        </Text>
        <Group justify="flex-end" mt="lg">
          <Button variant="default" onClick={(): void => setRemoving(null)}>
            {t("Annuler")}
          </Button>
          <Button
            color="red"
            onClick={(): void => {
              if (removing) {
                void change(async () => {
                  await admin.uninstallMod(removing.id);
                  return admin.mods();
                });
              }
              setRemoving(null);
            }}
          >
            {t("Supprimer")}
          </Button>
        </Group>
      </Modal>
    </Stack>
  );
}
