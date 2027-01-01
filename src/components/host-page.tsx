"use client";

import { packName, type RoomView } from "@api/contract";
import {
  Alert,
  Button,
  Center,
  Group,
  Loader,
  Modal,
  Stack,
  Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useRouter } from "next/navigation";
import { useEffect, type ReactElement } from "react";

import classes from "@/components/game.module.css";
import { HostJudging } from "@/components/host-judging";
import { HostLobby } from "@/components/host-lobby";
import { HostPodium } from "@/components/host-podium";
import { HostRound } from "@/components/host-round";
import { Reactions } from "@/components/reactions";
import { TopBar } from "@/components/top-bar";
import { connect, leave, savedSeat, send, useGame } from "@/lib/game-store";
import { followGame } from "@/lib/game-sounds";
import { unlockOnTouch, unlockSound, useIsAudible } from "@/lib/sound";

/** Le grand écran : une télé ou un ordinateur que tout le monde voit. */
export function HostPage(): ReactElement {
  const router = useRouter();
  const { room, problem, isOnline, role } = useGame();
  const { isAudible } = useIsAudible();
  const [isLeaving, leaving] = useDisclosure(false);

  useEffect((): (() => void) => {
    connect(savedSeat("host") ?? { type: "host" });
    const stops: readonly (() => void)[] = [
      followGame("host"),
      unlockOnTouch(),
    ];
    return (): void => {
      for (const stop of stops) stop();
    };
  }, []);

  if (!room || role !== "host") {
    return (
      <Center mih="100dvh" p="md">
        {problem === null ? (
          <Stack align="center">
            <Loader />
            <Text c="dimmed">Ouverture du salon…</Text>
          </Stack>
        ) : (
          <Stack align="center">
            <Text>{problem}</Text>
            <Button onClick={(): void => connect({ type: "host" })}>
              Ouvrir un nouveau salon
            </Button>
          </Stack>
        )}
      </Center>
    );
  }

  const isPlaying: boolean = room.phase !== "lobby" && room.phase !== "podium";
  return (
    <main className={classes["screen"]} data-playing={isPlaying || undefined}>
      <TopBar place={<Place room={room} />}>
        {!isAudible && (
          <Button size="compact-md" variant="light" onClick={unlockSound}>
            Activer le son
          </Button>
        )}
        {isPlaying && (
          <>
            <Text ff="monospace" fw={700} visibleFrom="sm" px="xs">
              {room.code}
            </Text>
            <Button
              size="compact-md"
              variant="default"
              onClick={(): void => send({ type: "pause" })}
              disabled={room.phase === "loading" || room.phase === "judging"}
            >
              {room.isPaused ? "Reprendre" : "Pause"}
            </Button>
            <Button
              size="compact-md"
              variant="default"
              onClick={(): void => send({ type: "next" })}
              disabled={!["question", "reveal", "judging"].includes(room.phase)}
            >
              Suivant
            </Button>
          </>
        )}
        <Button
          size="compact-md"
          variant="subtle"
          color="gray"
          onClick={leaving.open}
        >
          Quitter
        </Button>
      </TopBar>
      {!isOnline && (
        <Alert color="orange">Connexion perdue, nouvel essai…</Alert>
      )}
      {problem !== null && <Alert color="red">{problem}</Alert>}
      <Screen room={room} />
      <Reactions />
      <Modal
        opened={isLeaving}
        onClose={leaving.close}
        title={isPlaying ? "Arrêter la partie ?" : "Fermer le salon ?"}
        centered
      >
        <Text>
          {isPlaying
            ? "Les scores seront perdus. Les joueurs restent dans le salon."
            : "Le code ne marchera plus."}
        </Text>
        <Group justify="flex-end" mt="lg">
          <Button variant="default" onClick={leaving.close}>
            Annuler
          </Button>
          <Button
            color="red"
            onClick={(): void => {
              leaving.close();
              if (isPlaying) send({ type: "lobby" });
              else {
                leave();
                router.push("/");
              }
            }}
          >
            {isPlaying ? "Arrêter la partie" : "Fermer le salon"}
          </Button>
        </Group>
      </Modal>
    </main>
  );
}

function Place({ room }: { room: RoomView }): string {
  if (room.phase === "lobby") return "Salon";
  if (room.phase === "podium") return "Podium";
  if (room.phase === "judging") {
    return `Correction ${String(room.round)} sur ${String(room.rounds)}`;
  }
  const label = room.question ? ` · ${packName(room.question.pack)}` : "";
  return room.round === 0
    ? "C'est parti"
    : `Manche ${String(room.round)} sur ${String(room.rounds)}${label}`;
}

function Screen({ room }: { room: RoomView }): ReactElement {
  if (room.phase === "lobby") return <HostLobby room={room} />;
  if (room.phase === "podium") return <HostPodium room={room} />;
  if (room.phase === "judging") return <HostJudging room={room} />;
  return <HostRound room={room} />;
}
