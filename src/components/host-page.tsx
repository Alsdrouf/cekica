"use client";

import type { RoomView } from "@api/contract";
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
import { useTranslation } from "react-i18next";

import classes from "@/components/game.module.css";
import { HostJudging } from "@/components/host-judging";
import { HostLobby } from "@/components/host-lobby";
import { HostPodium } from "@/components/host-podium";
import { HostRound } from "@/components/host-round";
import { Reactions } from "@/components/reactions";
import { TopBar } from "@/components/top-bar";
import { connect, leave, savedSeat, send, useGame } from "@/lib/game-store";
import { tell } from "@/lib/i18n";
import { packName } from "@/lib/themes";
import { followGame } from "@/lib/game-sounds";
import { unlockOnTouch, unlockSound, useIsAudible } from "@/lib/sound";

/** Le grand écran : une télé ou un ordinateur que tout le monde voit. */
export function HostPage(): ReactElement {
  const { t } = useTranslation();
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
            <Text c="dimmed">{t("Ouverture du salon…")}</Text>
          </Stack>
        ) : (
          <Stack align="center">
            <Text>{tell(t, problem)}</Text>
            <Button onClick={(): void => connect({ type: "host" })}>
              {t("Ouvrir un nouveau salon")}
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
            {t("Activer le son")}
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
              {room.isPaused ? t("Reprendre") : t("Pause")}
            </Button>
            <Button
              size="compact-md"
              variant="default"
              onClick={(): void => send({ type: "next" })}
              disabled={!["question", "reveal", "judging"].includes(room.phase)}
            >
              {t("Suivant")}
            </Button>
          </>
        )}
        <Button
          size="compact-md"
          variant="subtle"
          color="gray"
          onClick={leaving.open}
        >
          {t("Quitter")}
        </Button>
      </TopBar>
      {!isOnline && (
        <Alert color="orange">{t("Connexion perdue, nouvel essai…")}</Alert>
      )}
      {problem !== null && <Alert color="red">{tell(t, problem)}</Alert>}
      <Screen room={room} />
      <Reactions />
      <Modal
        opened={isLeaving}
        onClose={leaving.close}
        title={isPlaying ? t("Arrêter la partie ?") : t("Fermer le salon ?")}
        centered
      >
        <Text>
          {isPlaying
            ? t("Les scores seront perdus. Les joueurs restent dans le salon.")
            : t("Le code ne marchera plus.")}
        </Text>
        <Group justify="flex-end" mt="lg">
          <Button variant="default" onClick={leaving.close}>
            {t("Annuler")}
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
            {isPlaying ? t("Arrêter la partie") : t("Fermer le salon")}
          </Button>
        </Group>
      </Modal>
    </main>
  );
}

function Place({ room }: { room: RoomView }): string {
  const { t } = useTranslation();
  if (room.phase === "lobby") return t("Salon");
  if (room.phase === "podium") return t("Podium");
  if (room.phase === "judging") {
    return t("Correction {{round}} sur {{rounds}}", {
      round: room.round,
      rounds: room.rounds,
    });
  }
  const label = room.question ? ` · ${packName(t, room.question.theme)}` : "";
  return room.round === 0
    ? t("C'est parti")
    : t("Manche {{round}} sur {{rounds}}", {
        round: room.round,
        rounds: room.rounds,
      }) + label;
}

function Screen({ room }: { room: RoomView }): ReactElement {
  if (room.phase === "lobby") return <HostLobby room={room} />;
  if (room.phase === "podium") return <HostPodium room={room} />;
  if (room.phase === "judging") return <HostJudging room={room} />;
  return <HostRound room={room} />;
}
