"use client";

import {
  Alert,
  Button,
  Center,
  Container,
  FileButton,
  Group,
  Loader,
  Modal,
  Paper,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import {
  useEffect,
  useRef,
  useState,
  type ReactElement,
  type SyntheticEvent,
} from "react";
import { useTranslation } from "react-i18next";

import { CreateMod } from "@/components/create-mod";
import { TopBar } from "@/components/top-bar";
import { errorText } from "@/lib/admin-api";
import { fromZip } from "@/lib/mod-zip";
import {
  countItems,
  listMods,
  newMod,
  openFiles,
  removeMod,
  saveMod,
  type OwnMod,
} from "@/lib/own-mods";

type Opened = { mod: OwnMod; files: Map<string, Blob> };

/** Fabriquer un mod sans code admin. Tout reste dans ce navigateur. */
export function CreatePage(): ReactElement {
  const { t } = useTranslation();
  const [mods, setMods] = useState<OwnMod[] | null>(null);
  const [opened, setOpened] = useState<Opened | null>(null);
  const [removing, setRemoving] = useState<OwnMod | null>(null);
  const [name, setName] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const reset = useRef<() => void>(null);

  useEffect((): void => {
    listMods().then(setMods, (error: unknown) => setProblem(errorText(error)));
  }, []);

  async function run(work: () => Promise<void>): Promise<void> {
    setIsBusy(true);
    setProblem(null);
    try {
      await work();
    } catch (error) {
      setProblem(errorText(error));
    }
    setIsBusy(false);
  }

  const open = async (mod: OwnMod): Promise<void> => {
    setOpened({ mod, files: await openFiles(mod) });
    scrollTo({ top: 0 });
  };

  if (opened) {
    return (
      <Container component="main" size={1280} py={{ base: "xs", sm: "lg" }}>
        <CreateMod
          key={opened.mod.key}
          start={opened.mod}
          files={opened.files}
          onClose={(): void => {
            setOpened(null);
            void run(async () => {
              setMods(await listMods());
            });
          }}
        />
      </Container>
    );
  }
  return (
    <Container component="main" size={820} py={{ base: "xs", sm: "lg" }}>
      <Stack gap="md">
        <TopBar place={t("Créer un mod")} />
        <Paper
          withBorder
          p={{ base: "lg", sm: "xl" }}
          component="form"
          onSubmit={(event: SyntheticEvent): void => {
            event.preventDefault();
            if (name.trim() === "") return;
            void run(async () => {
              const mod = newMod(name.trim());
              await saveMod(mod);
              await open(mod);
              setName("");
            });
          }}
        >
          <Stack gap="md">
            <div>
              <Title order={1} size="h2">
                {t("Créer un mod")}
              </Title>
              <Text c="dimmed" mt={4}>
                {t(
                  "Tes photos, tes sons, tes questions. Tout reste dans ce navigateur : télécharge le .zip à la fin, et donne-le à celui qui héberge.",
                )}
              </Text>
            </div>
            <Group align="flex-end">
              <TextInput
                label={t("Nom du mod")}
                placeholder={t("Les vacances à Biarritz")}
                size="md"
                flex="1 1 260px"
                value={name}
                maxLength={60}
                onChange={(event): void => setName(event.currentTarget.value)}
              />
              <Button
                type="submit"
                size="md"
                loading={isBusy}
                disabled={name.trim() === ""}
              >
                {t("Commencer")}
              </Button>
            </Group>
            <Group gap="sm">
              <Text c="dimmed">{t("ou")}</Text>
              <FileButton
                resetRef={reset}
                accept=".zip,application/zip"
                onChange={(file): void => {
                  if (file) void run(async () => open(await fromZip(file)));
                  // Pour pouvoir reprendre le même fichier.
                  reset.current?.();
                }}
              >
                {(props) => (
                  <Button {...props} variant="default" disabled={isBusy}>
                    {t("Ouvrir le .zip d'un mod")}
                  </Button>
                )}
              </FileButton>
            </Group>
          </Stack>
        </Paper>
        {problem !== null && <Alert color="red">{problem}</Alert>}
        {mods === null && problem === null && (
          <Center py="xl">
            <Loader />
          </Center>
        )}
        {mods?.map((mod) => (
          <Paper key={mod.key} withBorder p="lg">
            <Group justify="space-between">
              <div style={{ minWidth: 0 }}>
                <Title order={2} size="h4">
                  {mod.name || t("Sans nom")}
                </Title>
                <Text size="sm" c="dimmed">
                  {t("{{total}} questions", { total: countItems(mod.themes) })}
                </Text>
              </div>
              <Group gap="xs">
                <Button
                  variant="light"
                  disabled={isBusy}
                  aria-label={t("Modifier {{answer}}", { answer: mod.name })}
                  onClick={(): void => void run(() => open(mod))}
                >
                  {t("Modifier")}
                </Button>
                <Button
                  variant="subtle"
                  color="red"
                  disabled={isBusy}
                  aria-label={t("Supprimer {{answer}}", { answer: mod.name })}
                  onClick={(): void => setRemoving(mod)}
                >
                  {t("Supprimer")}
                </Button>
              </Group>
            </Group>
          </Paper>
        ))}
      </Stack>
      <Modal
        opened={removing !== null}
        onClose={(): void => setRemoving(null)}
        title={t("Supprimer ce mod ?")}
        centered
      >
        <Text>
          {t(
            "« {{name}} » sera effacé de ce navigateur pour de bon, sauf si tu as son .zip.",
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
                void run(async () => {
                  await removeMod(removing.key);
                  setMods(await listMods());
                });
              }
              setRemoving(null);
            }}
          >
            {t("Supprimer")}
          </Button>
        </Group>
      </Modal>
    </Container>
  );
}
