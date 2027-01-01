import type { PlayerView, RoomView, TeamView } from "@api/contract";
import { Text } from "@mantine/core";
import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";

import classes from "@/components/game.module.css";
import { PixelAvatar } from "@/components/pixel-avatar";
import { teamColor, teamName } from "@/components/team-badge";

const ROW_HEIGHT = 52;

/** « +850 », « −300 ». */
export const signed = (points: number): string =>
  points < 0 ? `−${String(-points)}` : `+${String(points)}`;

function Delta({ value }: { value: number }): ReactElement {
  return (
    <Text
      size="sm"
      fw={700}
      c={value > 0 ? "green" : value < 0 ? "red" : "dimmed"}
    >
      {signed(value)}
    </Text>
  );
}

function Status({
  player,
  phase,
}: {
  player: PlayerView;
  phase: RoomView["phase"];
}): ReactElement | null {
  const { t } = useTranslation();
  if (phase === "reveal") return <Delta value={player.delta} />;
  if (phase !== "question" || !(player.hasAnswered || player.isOut)) {
    return null;
  }
  return (
    <span
      className={classes["ready"]}
      data-out={player.isOut || undefined}
      aria-label={
        player.isOut ? t("Éliminé pour cette manche") : t("A répondu")
      }
    />
  );
}

function PlayerRow({
  player,
  phase,
}: {
  player: PlayerView;
  phase: RoomView["phase"];
}): ReactElement {
  const { t } = useTranslation();
  return (
    <>
      <Text size="sm" c="dimmed" w={18} ta="right">
        {player.team === null && player.rank}
      </Text>
      <PixelAvatar seed={player.avatar} size={32} />
      <div className={classes["who"]}>
        <Text fw={600} truncate lh={1.2}>
          {player.name}
        </Text>
        {(player.isDoubling || player.streak >= 2) && (
          <Text size="xs" c="orange" fw={600} lh={1.2}>
            {player.isDoubling
              ? t("Quitte ou double")
              : t("Série de {{streak}}", { streak: player.streak })}
          </Text>
        )}
      </div>
      <Status player={player} phase={phase} />
      <Text fw={700} ff="monospace">
        {player.score}
      </Text>
    </>
  );
}

function TeamRow({
  view: { team, rank, delta, score },
  phase,
}: {
  view: TeamView;
  phase: RoomView["phase"];
}): ReactElement {
  const { t } = useTranslation();
  return (
    <div
      className={classes["teamRow"]}
      style={{ background: `var(--mantine-color-${teamColor(team)}-filled)` }}
    >
      <span>{rank}</span>
      <span className={classes["who"]}>{t(teamName(team))}</span>
      {phase === "reveal" && <span>{signed(delta)}</span>}
      <span>{score}</span>
    </div>
  );
}

type Row = { id: string; player?: PlayerView; team?: TeamView };

/** Les scores, équipe par équipe s'il y en a. Les lignes glissent quand l'ordre change. */
export function Leaderboard({ room }: { room: RoomView }): ReactElement {
  const { players, teams, phase } = room;
  const rows: Row[] =
    teams.length === 0
      ? players.map((player) => ({ id: player.id, player }))
      : teams.flatMap((team) => [
          { id: `team-${String(team.team)}`, team },
          ...players
            .filter((player) => player.team === team.team)
            .map((player) => ({ id: player.id, player })),
        ]);
  const places = new Map<string, number>(
    rows.map(({ id }, index) => [id, index]),
  );
  // Toujours dans le même ordre sur la page, sinon elles ne glisseraient pas.
  const steady = rows.toSorted((a, b) => a.id.localeCompare(b.id));
  return (
    <div
      className={classes["board"]}
      style={{ height: rows.length * ROW_HEIGHT }}
    >
      {steady.map(({ id, player, team }): ReactElement => (
        <div
          key={id}
          className={classes["row"]}
          data-away={player?.isConnected === false || undefined}
          style={{
            height: ROW_HEIGHT,
            transform: `translateY(${String((places.get(id) ?? 0) * ROW_HEIGHT)}px)`,
          }}
        >
          {player && <PlayerRow player={player} phase={phase} />}
          {team && <TeamRow view={team} phase={phase} />}
        </div>
      ))}
    </div>
  );
}
