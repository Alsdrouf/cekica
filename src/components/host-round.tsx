"use client";

import { packName, PACKS, type RoomView } from "@api/contract";
import { Loader, Paper, Text, Title } from "@mantine/core";
import type { ReactElement } from "react";

import { Buzzed } from "@/components/buzzed";
import { Choices } from "@/components/choices";
import classes from "@/components/game.module.css";
import { GameMap, Pin, type Mark } from "@/components/game-map";
import { Leaderboard } from "@/components/leaderboard";
import { PixelAvatar } from "@/components/pixel-avatar";
import { PixelWipe } from "@/components/pixel-wipe";
import { Stage } from "@/components/stage";
import { TimeBlocks } from "@/components/time-blocks";

function Intro({ room }: { room: RoomView }): ReactElement {
  if (room.phase === "loading" || !room.question) {
    return (
      <Paper withBorder className={classes["intro"] ?? ""}>
        <Loader />
        <Text c="dimmed">On prépare la suite…</Text>
      </Paper>
    );
  }
  const { prompt } = room.question;
  const { color } = PACKS[room.question.pack];
  const isFinal: boolean = room.round === room.rounds;
  return (
    <Paper withBorder className={classes["intro"] ?? ""} key={room.round}>
      <PixelWipe color={color} />
      <div className={classes["introText"]}>
        <Text size="xl" fw={600}>
          {isFinal
            ? "Dernière manche, points doublés"
            : `Manche ${String(room.round)}`}
        </Text>
        <Title order={1} className={classes["introTitle"] ?? ""}>
          {packName(room.question.pack)}
        </Title>
        <Text size="xl">{prompt}</Text>
      </div>
    </Paper>
  );
}

function heading({ answer, question }: RoomView): string {
  if (answer) return answer.text;
  return question?.prompt ?? "";
}

/** La carte avec le bon endroit et le point de chacun. */
function Pins({ room }: { room: RoomView }): ReactElement | null {
  const { question, answer, players } = room;
  if (!question?.map || !answer?.spot) return null;
  const guesses = players.flatMap(({ id, name, avatar, pin }): Mark[] =>
    pin
      ? [
          {
            id,
            spot: pin,
            content: (
              <div className={classes["guess"]}>
                <PixelAvatar seed={avatar} size={28} />
                {name}
              </div>
            ),
          },
        ]
      : [],
  );
  const goal: Mark = {
    id: "goal",
    spot: answer.spot,
    content: <Pin color="var(--mantine-color-red-7)" />,
    isMain: true,
  };
  return <GameMap map={question.map} marks={[...guesses, goal]} />;
}

/** Quand il n'y a pas de choix à lire, ce qu'il faut faire. */
function advice({ settings, answer, players, question }: RoomView): string {
  const right = players.filter(({ wasRight }) => wasRight);
  const total = String(players.length);
  if (question?.map) {
    const placed = players.filter(({ hasAnswered }) => hasAnswered).length;
    if (!answer) {
      return `Posez votre point sur la carte de vos téléphones. ${String(placed)} sur ${total} l'ont fait.`;
    }
    return right.length > 0
      ? `En plein dans le mille : ${right.map(({ name }) => name).join(", ")}`
      : "Personne n'est tombé tout près, mais ça rapporte quand même.";
  }
  if (question?.isBuzzed) {
    if (answer) {
      const [winner] = right;
      return winner
        ? `Bien joué ${winner.name}`
        : "Personne n'a trouvé cette fois";
    }
    return question.out.length || players.some(({ isOut }) => isOut)
      ? "Raté ! La main est à prendre."
      : "Buzzez sur vos téléphones dès que vous savez.";
  }
  if (answer) return `${String(right.length)} sur ${total} ont trouvé`;
  const found = players.filter(({ hasAnswered }) => hasAnswered).length;
  if (settings.answers === "judged") {
    return `Écrivez votre réponse sur vos téléphones. ${String(found)} sur ${total} l'ont fait.`;
  }
  return `Tapez votre réponse sur vos téléphones. ${String(found)} sur ${total} ont trouvé.`;
}

export function HostRound({ room }: { room: RoomView }): ReactElement {
  const { phase, question, answer, settings } = room;
  if (phase === "loading" || phase === "intro" || !question) {
    return <Intro room={room} />;
  }
  return (
    <div className={classes["round"]}>
      <Paper withBorder className={classes["show"] ?? ""}>
        <div className={classes["heading"]} aria-live="polite">
          <Title order={1} className={classes["question"] ?? ""}>
            {heading(room)}
          </Title>
          <Text c="dimmed" size="lg" mih="1.6em">
            {room.isPaused
              ? "En pause"
              : (answer?.detail ?? (answer ? null : question.map?.name))}
          </Text>
        </div>
        {question.map && answer ? (
          <Pins room={room} />
        ) : (
          <Stage question={question} />
        )}
        <TimeBlocks />
        <Buzzed room={room} />
      </Paper>
      <Paper withBorder className={classes["side"] ?? ""}>
        <Leaderboard room={room} />
      </Paper>
      <div
        className={classes["answers"]}
        data-steady={
          (question.isBuzzed &&
            (settings.answers === "choices" ||
              PACKS[question.pack].kind === "real")) ||
          undefined
        }
      >
        {question.choices ? (
          <Choices room={room} />
        ) : (
          <Paper withBorder p="md">
            <Text ta="center" size="lg">
              {advice(room)}
            </Text>
          </Paper>
        )}
      </div>
    </div>
  );
}
