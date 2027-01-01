"use client";

import type { PlayerView, RoomView } from "@api/contract";
import {
  Button,
  Group,
  Paper,
  SegmentedControl,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";

import classes from "@/components/game.module.css";
import { PixelAvatar } from "@/components/pixel-avatar";
import { Stage } from "@/components/stage";
import { send } from "@/lib/game-store";

function Sheet({ player }: { player: PlayerView }): ReactElement {
  const { t } = useTranslation();
  const { id, name, avatar, wrote, wasRight, isDoubling } = player;
  return (
    <div className={classes["sheet"]}>
      <PixelAvatar seed={avatar} size={32} />
      <div className={classes["who"]}>
        <Text size="sm" c="dimmed" lh={1.2}>
          {name}
          {isDoubling && t(", quitte ou double")}
        </Text>
        <Text fw={600} lh={1.3} className={classes["wrote"] ?? ""}>
          {wrote ?? t("Pas de réponse")}
        </Text>
      </div>
      {wrote !== null && (
        <SegmentedControl
          aria-label={t("Réponse de {{name}}", { name })}
          color={wasRight ? "green.8" : "red.8"}
          value={wasRight ? "right" : "wrong"}
          data={[
            { value: "right", label: t("Valider") },
            { value: "wrong", label: t("Refuser") },
          ]}
          onChange={(value): void =>
            send({ type: "verdict", playerId: id, isRight: value === "right" })
          }
        />
      )}
    </div>
  );
}

/** Une manche après l'autre, l'hôte valide ou refuse ce que chacun a écrit. */
export function HostJudging({ room }: { room: RoomView }): ReactElement {
  const { t } = useTranslation();
  const { question, answer, players, round, rounds } = room;
  // Toujours dans le même ordre, sinon les lignes bougent sous le doigt.
  const sorted = players.toSorted((a, b) => a.name.localeCompare(b.name));
  return (
    <div className={classes["judging"]}>
      <Paper withBorder className={classes["show"] ?? ""}>
        <div className={classes["heading"]} aria-live="polite">
          <Title order={1} className={classes["question"] ?? ""}>
            {answer?.text}
          </Title>
          <Text c="dimmed" size="lg" mih="1.6em">
            {answer?.detail ??
              (question?.theme.kind === "quiz" ? null : question?.prompt)}
          </Text>
        </div>
        {question && <Stage question={question} />}
      </Paper>
      <Paper withBorder p="md" className={classes["sheets"] ?? ""}>
        <Stack gap="sm">
          <Title order={2} size="h3">
            {t("Qui a bon ?")}
          </Title>
          {sorted.map((player) => (
            <Sheet key={player.id} player={player} />
          ))}
        </Stack>
        <Group mt="lg">
          <Button
            size="lg"
            fullWidth
            onClick={(): void => send({ type: "next" })}
          >
            {round < rounds ? t("Continuer") : t("Voir le podium")}
          </Button>
        </Group>
      </Paper>
    </div>
  );
}
