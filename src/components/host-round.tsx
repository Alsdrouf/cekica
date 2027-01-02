"use client";

import type { RoomView } from "@api/contract";
import { Loader, Paper, Text, Title } from "@mantine/core";
import type { ReactElement } from "react";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";

import { Buzzed } from "@/components/buzzed";
import { Choices } from "@/components/choices";
import classes from "@/components/game.module.css";
import { GameMap, Pin, type Mark } from "@/components/game-map";
import { Hints } from "@/components/hints";
import { Leaderboard } from "@/components/leaderboard";
import { Answering, DoubleOffer } from "@/components/player-game";
import { PixelAvatar } from "@/components/pixel-avatar";
import { PixelWipe } from "@/components/pixel-wipe";
import { Stage } from "@/components/stage";
import { TimeBlocks } from "@/components/time-blocks";
import { packName } from "@/lib/themes";

function Intro({ room }: { room: RoomView }): ReactElement {
  const { t } = useTranslation();
  if (room.phase === "loading" || !room.question) {
    return (
      <Paper withBorder className={classes["intro"] ?? ""}>
        <Loader />
        <Text c="dimmed">{t("On prépare la suite…")}</Text>
      </Paper>
    );
  }
  const { prompt, theme } = room.question;
  const isFinal: boolean = room.round === room.rounds;
  return (
    <Paper withBorder className={classes["intro"] ?? ""} key={room.round}>
      <PixelWipe color={theme.color} />
      <div className={classes["introText"]}>
        <Text size="xl" fw={600}>
          {isFinal
            ? t("Dernière manche, points doublés")
            : t("Manche {{round}}", { round: room.round })}
        </Text>
        <Title order={1} className={classes["introTitle"] ?? ""}>
          {packName(t, theme)}
        </Title>
        <Text size="xl">{prompt}</Text>
      </div>
    </Paper>
  );
}

function heading(t: TFunction, { answer, question }: RoomView): string {
  if (answer) return answer.text;
  // La question est déjà en grand à la place de l'image.
  if (question?.theme.kind === "quiz") return packName(t, question.theme);
  // Le nom vient d'être dévoilé.
  if (question?.named)
    return t("{{name}} : c'est où ?", { name: question.named });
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
function advice(
  t: TFunction,
  { settings, answer, players, question }: RoomView,
): string {
  const right = players.filter(({ wasRight }) => wasRight);
  const total = players.length;
  if (question?.step === "name" && !answer) {
    const done = players.filter(({ hasAnswered }) => hasAnswered).length;
    return question.hasNext
      ? t(
          "Trois essais pour trouver le nom, puis la carte s'affiche. {{done}} sur {{total}} ont fini.",
          { done, total },
        )
      : t(
          "Trois essais pour trouver le nom. {{done}} sur {{total}} ont fini.",
          { done, total },
        );
  }
  if (question?.map) {
    const placed = players.filter(({ hasAnswered }) => hasAnswered).length;
    if (!answer) {
      return t(
        "Posez votre point sur la carte de vos téléphones. {{placed}} sur {{total}} l'ont fait.",
        { placed, total },
      );
    }
    return right.length > 0
      ? t("En plein dans le mille : {{names}}", {
          names: right.map(({ name }) => name).join(", "),
        })
      : t("Personne n'est tombé tout près, mais ça rapporte quand même.");
  }
  if (question?.isBuzzed) {
    if (answer) {
      const [winner] = right;
      return winner
        ? t("Bien joué {{name}}", { name: winner.name })
        : t("Personne n'a trouvé cette fois");
    }
    return question.out.length || players.some(({ isOut }) => isOut)
      ? t("Raté ! La main est à prendre.")
      : t("Buzzez sur vos téléphones dès que vous savez.");
  }
  if (answer)
    return t("{{right}} sur {{total}} ont trouvé", {
      right: right.length,
      total,
    });
  const found = players.filter(({ hasAnswered }) => hasAnswered).length;
  if (settings.answers === "judged") {
    return t(
      "Écrivez votre réponse sur vos téléphones. {{found}} sur {{total}} l'ont fait.",
      { found, total },
    );
  }
  return t(
    "Tapez votre réponse sur vos téléphones. {{found}} sur {{total}} ont trouvé.",
    { found, total },
  );
}

export function HostRound({ room }: { room: RoomView }): ReactElement {
  const { t } = useTranslation();
  const { phase, question, answer, settings, me } = room;
  // L'hôte, quand il joue aussi.
  const player = room.players.find(({ id }) => id === me?.id);
  if (phase === "loading" || phase === "intro" || !question) {
    return (
      <>
        <Intro room={room} />
        {me && player && <DoubleOffer room={room} me={me} player={player} />}
      </>
    );
  }
  const controls = me && player && phase === "question" && (
    <div className={classes["controls"]}>
      <Answering room={room} me={me} player={player} />
    </div>
  );
  // Sa carte a besoin de place : elle prend celle des scores.
  const isPlacing = Boolean(controls && question.map);
  return (
    <div className={classes["round"]} data-placing={isPlacing || undefined}>
      <Paper withBorder className={classes["show"] ?? ""}>
        <div className={classes["heading"]} aria-live="polite">
          <Title order={1} className={classes["question"] ?? ""}>
            {heading(t, room)}
          </Title>
          <Text c="dimmed" size="lg" mih="1.6em">
            {room.isPaused
              ? t("En pause")
              : (answer?.detail ??
                (answer || question.step ? null : question.map?.name))}
          </Text>
        </div>
        {question.map && answer ? (
          <Pins room={room} />
        ) : (
          <Stage question={question} />
        )}
        <Hints hints={question.hints} />
        <TimeBlocks />
        <Buzzed room={room} />
      </Paper>
      {isPlacing ? (
        controls
      ) : (
        <Paper withBorder className={classes["side"] ?? ""}>
          <Leaderboard room={room} />
        </Paper>
      )}
      <div
        className={classes["answers"]}
        data-steady={
          (question.isBuzzed &&
            (settings.answers === "choices" ||
              question.theme.kind === "real")) ||
          undefined
        }
      >
        {controls && !isPlacing ? (
          controls
        ) : question.choices ? (
          <Choices room={room} />
        ) : (
          <Paper withBorder p="md">
            <Text ta="center" size="lg">
              {advice(t, room)}
            </Text>
          </Paper>
        )}
      </div>
    </div>
  );
}
