"use client";

import type { AdminChoices, AdminQuestion } from "@api/contract";
import {
  Alert,
  Button,
  Center,
  Container,
  Loader,
  Paper,
  PasswordInput,
  SegmentedControl,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import {
  useCallback,
  useEffect,
  useState,
  type ReactElement,
  type SyntheticEvent,
} from "react";
import { useTranslation } from "react-i18next";

import { AdminForm } from "@/components/admin-form";
import { AdminMods } from "@/components/admin-mods";
import { AdminList } from "@/components/admin-list";
import classes from "@/components/admin.module.css";
import { TopBar } from "@/components/top-bar";
import { admin, AdminError, errorText } from "@/lib/admin-api";
import { stopListening } from "@/lib/listen";

type Access = "checking" | "closed" | "open";

export function AdminPage(): ReactElement {
  const { t } = useTranslation();
  const [access, setAccess] = useState<Access>("checking");
  const [questions, setQuestions] = useState<AdminQuestion[] | null>(null);
  const [choices, setChoices] = useState<AdminChoices | null>(null);
  const [tab, setTab] = useState<"questions" | "mods">("questions");
  const [editing, setEditing] = useState<AdminQuestion | null>(null);
  const [problem, setProblem] = useState<string | null>(null);

  const refresh = useCallback(async (): Promise<void> => {
    try {
      const [list, next] = await Promise.all([admin.list(), admin.choices()]);
      setQuestions(list);
      setChoices(next);
      setAccess("open");
      setProblem(null);
    } catch (error) {
      if (error instanceof AdminError && error.status === 401) {
        setAccess("closed");
      } else setProblem(errorText(error));
    }
  }, []);

  useEffect((): (() => void) => {
    void admin
      .isOpen()
      .then((isOpen) => (isOpen ? refresh() : setAccess("closed")))
      .catch((error: unknown) => setProblem(errorText(error)));
    return stopListening;
  }, [refresh]);

  return (
    <Container component="main" size={1280} py={{ base: "xs", sm: "lg" }}>
      <Stack gap="md">
        <TopBar place={t("Mes questions")}>
          {access === "open" && (
            <Button
              size="compact-md"
              variant="subtle"
              color="gray"
              onClick={(): void => {
                void admin
                  .signOut()
                  .then(() => setAccess("closed"))
                  .catch((error: unknown) => setProblem(errorText(error)));
              }}
            >
              {t("Se déconnecter")}
            </Button>
          )}
        </TopBar>
        {problem !== null && <Alert color="red">{problem}</Alert>}
        {access === "closed" && <SignIn onOpen={refresh} />}
        {access === "checking" && problem === null && (
          <Center py="xl">
            <Loader />
          </Center>
        )}
        {access === "open" && (
          <SegmentedControl
            size="md"
            w="100%"
            maw={420}
            mx="auto"
            aria-label={t("Partie de la page")}
            value={tab}
            data={[
              { value: "questions", label: t("Mes questions") },
              { value: "mods", label: t("Mods") },
            ]}
            onChange={setTab}
          />
        )}
        {access === "open" && tab === "mods" && (
          <AdminMods onChanged={refresh} />
        )}
        {access === "open" && tab === "questions" && questions && choices && (
          <div className={classes["columns"]}>
            <AdminForm
              // Un formulaire neuf pour chaque question qu'on modifie.
              key={editing?.id ?? "new"}
              editing={editing}
              choices={choices}
              onSaved={async (): Promise<void> => {
                setEditing(null);
                await refresh();
              }}
              onCancel={(): void => setEditing(null)}
            />
            <AdminList
              questions={questions}
              themes={choices.themes}
              editing={editing}
              onEdit={(question): void => {
                setEditing(question);
                scrollTo({ top: 0, behavior: "smooth" });
              }}
              onChanged={refresh}
              onProblem={setProblem}
            />
          </div>
        )}
      </Stack>
    </Container>
  );
}

function SignIn({ onOpen }: { onOpen: () => Promise<void> }): ReactElement {
  const { t } = useTranslation();
  const [code, setCode] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  async function open(event: SyntheticEvent): Promise<void> {
    event.preventDefault();
    setIsBusy(true);
    setProblem(null);
    try {
      await admin.signIn(code);
      await onOpen();
    } catch (error) {
      setProblem(errorText(error));
    }
    setIsBusy(false);
  }

  return (
    <Paper
      withBorder
      p={{ base: "lg", sm: "xl" }}
      w="100%"
      maw={460}
      mx="auto"
      component="form"
      onSubmit={(event: SyntheticEvent): void => void open(event)}
    >
      <Stack gap="md">
        <Title order={1} size="h2">
          {t("Ajouter mes questions")}
        </Title>
        <PasswordInput
          label={t("Code admin")}
          description={t(
            "Le serveur l'affiche quand il démarre. Avec Docker, il est dans « docker compose logs api ».",
          )}
          size="md"
          value={code}
          autoComplete="current-password"
          error={problem}
          onChange={(event): void => setCode(event.currentTarget.value)}
        />
        <Button type="submit" size="lg" loading={isBusy} disabled={!code}>
          {t("Ouvrir")}
        </Button>
        <Text size="sm" c="dimmed">
          {t("Les joueurs n'en ont pas besoin.")}
        </Text>
      </Stack>
    </Paper>
  );
}
