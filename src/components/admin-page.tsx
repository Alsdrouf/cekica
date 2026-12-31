"use client";

import type { AdminQuestion } from "@api/contract";
import {
  Alert,
  Button,
  Center,
  Container,
  Loader,
  Paper,
  PasswordInput,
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

import { AdminForm } from "@/components/admin-form";
import { AdminList } from "@/components/admin-list";
import classes from "@/components/admin.module.css";
import { TopBar } from "@/components/top-bar";
import { admin, AdminError, errorText } from "@/lib/admin-api";
import { stopListening } from "@/lib/listen";

type Access = "checking" | "closed" | "open";

export function AdminPage(): ReactElement {
  const [access, setAccess] = useState<Access>("checking");
  const [questions, setQuestions] = useState<AdminQuestion[] | null>(null);
  const [editing, setEditing] = useState<AdminQuestion | null>(null);
  const [problem, setProblem] = useState<string | null>(null);

  const refresh = useCallback(async (): Promise<void> => {
    try {
      setQuestions(await admin.list());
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
        <TopBar place="Mes questions">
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
              Se déconnecter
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
        {access === "open" && questions && (
          <div className={classes["columns"]}>
            <AdminForm
              // Un formulaire neuf pour chaque question qu'on modifie.
              key={editing?.id ?? "new"}
              editing={editing}
              onSaved={async (): Promise<void> => {
                setEditing(null);
                await refresh();
              }}
              onCancel={(): void => setEditing(null)}
            />
            <AdminList
              questions={questions}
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
          Ajouter mes questions
        </Title>
        <PasswordInput
          label="Code admin"
          description="Le serveur l'affiche quand il démarre. Avec Docker, il est dans « docker compose logs api »."
          size="md"
          value={code}
          autoComplete="current-password"
          error={problem}
          onChange={(event): void => setCode(event.currentTarget.value)}
        />
        <Button type="submit" size="lg" loading={isBusy} disabled={!code}>
          Ouvrir
        </Button>
        <Text size="sm" c="dimmed">
          Les joueurs n&apos;en ont pas besoin.
        </Text>
      </Stack>
    </Paper>
  );
}
