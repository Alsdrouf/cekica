"use client";

import { CODE_LENGTH, NAME_LENGTH } from "@api/contract";
import {
  Alert,
  Button,
  Container,
  Group,
  Paper,
  Stack,
  Text,
  TextInput,
  Title,
  UnstyledButton,
} from "@mantine/core";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  useEffect,
  useState,
  type ChangeEvent,
  type ReactElement,
  type SyntheticEvent,
} from "react";

import classes from "@/components/game.module.css";
import { PixelAvatar } from "@/components/pixel-avatar";
import { PlayerGame } from "@/components/player-game";
import { TopBar } from "@/components/top-bar";
import { followGame } from "@/lib/game-sounds";
import { connect, savedSeat, useGame } from "@/lib/game-store";
import { randomAvatar, useProfile } from "@/lib/profile";
import { unlockOnTouch, unlockSound } from "@/lib/sound";

/** L'accueil, qui devient la manette une fois entré dans une partie. */
export function PlayerPage(): ReactElement {
  const room = useGame(({ room }) => room);
  const role = useGame(({ role }) => role);

  useEffect((): (() => void) => {
    const seat = savedSeat("player");
    if (seat) connect(seat);
    const stops: readonly (() => void)[] = [
      followGame("player"),
      unlockOnTouch(),
    ];
    return (): void => {
      for (const stop of stops) stop();
    };
  }, []);

  return room && role === "player" ? <PlayerGame room={room} /> : <Home />;
}

function Home(): ReactElement {
  return (
    <Container component="main" size={960} py={{ base: "xs", sm: "lg" }}>
      <Stack gap="md">
        <TopBar />
        <div className={classes["home"]}>
          <JoinForm />
          <Paper withBorder p={{ base: "lg", sm: "xl" }}>
            <Stack h="100%" justify="space-between" gap="lg">
              <div>
                <Title order={2}>Tu as le grand écran ?</Title>
                <Text c="dimmed" mt="xs">
                  Ouvre le salon sur la télé ou l&apos;ordi. Les autres
                  rejoignent avec leur téléphone, sans rien installer.
                </Text>
              </div>
              <Button
                component={Link}
                href="/host"
                size="lg"
                variant="default"
                fullWidth
                // Un clic ici suffit pour que le salon ait du son.
                onClick={unlockSound}
              >
                Héberger une partie
              </Button>
            </Stack>
          </Paper>
        </div>
      </Stack>
    </Container>
  );
}

function JoinForm(): ReactElement {
  const invitation: string = useSearchParams().get("code") ?? "";
  const [code, setCode] = useState<string>(
    invitation.toUpperCase().slice(0, CODE_LENGTH),
  );
  const { name, avatar } = useProfile();
  const problem = useGame(({ problem }) => problem);
  const isJoining: boolean = useGame(({ role }) => role === "player");
  const isReady: boolean = code.length === CODE_LENGTH && name.trim() !== "";

  function join(event: SyntheticEvent): void {
    event.preventDefault();
    if (!isReady) return;
    unlockSound();
    connect({ type: "join", code, name: name.trim(), avatar });
  }

  return (
    <Paper
      withBorder
      p={{ base: "lg", sm: "xl" }}
      component="form"
      onSubmit={join}
    >
      <Stack gap="md">
        <Title order={1}>Rejoindre</Title>
        <TextInput
          label="Code de la partie"
          placeholder="ABCD"
          size="xl"
          value={code}
          onChange={(event: ChangeEvent<HTMLInputElement>): void =>
            setCode(
              event.currentTarget.value
                .toUpperCase()
                .replace(/[^A-Z]/g, "")
                .slice(0, CODE_LENGTH),
            )
          }
          autoCapitalize="characters"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          classNames={{ input: classes["codeInput"] ?? "" }}
        />
        <Group align="flex-end" wrap="nowrap">
          <UnstyledButton
            className={classes["reroll"] ?? ""}
            aria-label="Changer de tête"
            title="Changer de tête"
            onClick={(): void => {
              useProfile.setState({ avatar: randomAvatar() });
            }}
          >
            <PixelAvatar seed={avatar} size={48} />
          </UnstyledButton>
          <TextInput
            label="Ton pseudo"
            description="Touche la bestiole pour en changer"
            size="md"
            value={name}
            maxLength={NAME_LENGTH}
            autoComplete="nickname"
            style={{ flex: 1 }}
            onChange={(event: ChangeEvent<HTMLInputElement>): void => {
              useProfile.setState({ name: event.currentTarget.value });
            }}
          />
        </Group>
        {problem !== null && <Alert color="red">{problem}</Alert>}
        <Button type="submit" size="lg" disabled={!isReady} loading={isJoining}>
          Entrer dans la partie
        </Button>
      </Stack>
    </Paper>
  );
}
