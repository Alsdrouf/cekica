"use client";

import type { RoomView } from "@api/contract";
import { Button, Group, Paper, SimpleGrid, Text } from "@mantine/core";
import type { ReactElement } from "react";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";

import classes from "@/components/game.module.css";
import { Leaderboard } from "@/components/leaderboard";
import { PixelAvatar } from "@/components/pixel-avatar";
import { teamColor, teamName } from "@/components/team-badge";
import { tell } from "@/lib/i18n";
import { send } from "@/lib/game-store";

const CONFETTI = 60;
const COLORS = ["red", "yellow", "green", "cyan", "grape", "blue"] as const;

/** Des carrés, bien sûr. */
function Confetti(): ReactElement {
  return (
    <div className={classes["confetti"]} aria-hidden>
      {Array.from({ length: CONFETTI }, (_, index) => (
        <span
          key={index}
          style={{
            left: `${String((index * 61) % 100)}%`,
            backgroundColor: `var(--mantine-color-${COLORS[index % COLORS.length] ?? "blue"}-5)`,
            animationDelay: `${String(2 + ((index * 37) % 40) / 10)}s`,
            animationDuration: `${String(2.5 + (index % 5) / 2)}s`,
          }}
        />
      ))}
    </div>
  );
}

/** Une marche : un joueur, ou toute une équipe. */
type Winner = {
  id: string;
  name: string;
  avatars: number[];
  rank: number;
  score: number;
  color: string | null;
};

function winners(t: TFunction, { players, teams }: RoomView): Winner[] {
  if (teams.length === 0) {
    return players.map(({ id, name, avatar, rank, score }) => ({
      id,
      name,
      avatars: [avatar],
      rank,
      score,
      color: null,
    }));
  }
  return teams.map(({ team, rank, score }) => ({
    id: String(team),
    name: t(teamName(team)),
    avatars: players
      .filter((player) => player.team === team)
      .map(({ avatar }) => avatar),
    rank,
    score,
    color: teamColor(team),
  }));
}

export function HostPodium({ room }: { room: RoomView }): ReactElement {
  const { t } = useTranslation();
  const { players, awards, teams } = room;
  const [first, second, third] = winners(t, room);
  // Le premier au milieu.
  const steps = [second, first, third];
  return (
    <>
      <Confetti />
      <Paper withBorder className={classes["podium"] ?? ""}>
        {steps.map((winner, index) =>
          winner ? (
            <div
              key={winner.id}
              className={classes["step"]}
              data-place={[2, 1, 3][index]}
            >
              <div className={classes["crew"]}>
                {winner.avatars.map((avatar, place) => (
                  <PixelAvatar
                    key={place}
                    seed={avatar}
                    size={
                      winner.avatars.length > 1
                        ? "clamp(32px, 6vh, 60px)"
                        : "clamp(56px, 12vh, 120px)"
                    }
                  />
                ))}
              </div>
              <Text fw={700} size="xl" truncate maw="100%">
                {winner.name}
              </Text>
              <div
                className={classes["block"]}
                style={
                  winner.color === null
                    ? undefined
                    : {
                        background: `var(--mantine-color-${winner.color}-filled)`,
                      }
                }
              >
                <span>{winner.rank}</span>
                <Text fw={600}>
                  {t("{{score}} points", { score: winner.score })}
                </Text>
              </div>
            </div>
          ) : null,
        )}
      </Paper>
      {awards.length > 0 && (
        <SimpleGrid cols={{ base: 1, sm: awards.length }}>
          {awards.map(({ title, text, values, playerId }): ReactElement => {
            const player = players.find(({ id }) => id === playerId);
            return (
              <Paper withBorder p="md" key={title}>
                <Group wrap="nowrap">
                  {player && <PixelAvatar seed={player.avatar} size={44} />}
                  <div>
                    <Text fw={700}>{t(title)}</Text>
                    <Text size="sm" c="dimmed">
                      {player?.name},{" "}
                      {tell(t, { text, ...(values && { values }) })}
                    </Text>
                  </div>
                </Group>
              </Paper>
            );
          })}
        </SimpleGrid>
      )}
      {(players.length > 3 || teams.length > 0) && (
        <Paper withBorder p="md">
          <Leaderboard room={room} />
        </Paper>
      )}
      <Group grow>
        <Button
          size="lg"
          variant="default"
          onClick={(): void => send({ type: "lobby" })}
        >
          {t("Changer les réglages")}
        </Button>
        <Button
          size="lg"
          disabled={players.length === 0}
          onClick={(): void => send({ type: "start" })}
        >
          {t("Rejouer")}
        </Button>
      </Group>
    </>
  );
}
