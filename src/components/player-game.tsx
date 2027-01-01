"use client";

import {
  BUZZ_LOSS,
  DOUBLE_LOSS,
  packName,
  REACTIONS,
  type MapView,
  type MeView,
  type PlayerView,
  type RoomView,
  type Spot,
} from "@api/contract";
import {
  Alert,
  Button,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import {
  useState,
  type ChangeEvent,
  type ReactElement,
  type SyntheticEvent,
} from "react";

import { Choices } from "@/components/choices";
import classes from "@/components/game.module.css";
import { GameMap, Pin, type Mark } from "@/components/game-map";
import { signed } from "@/components/leaderboard";
import { PixelAvatar } from "@/components/pixel-avatar";
import { Stage } from "@/components/stage";
import { TeamBadge, teamColor, teamName } from "@/components/team-badge";
import { TimeBlocks } from "@/components/time-blocks";
import { TopBar } from "@/components/top-bar";
import { leave, send, useGame } from "@/lib/game-store";

type PartProps = { room: RoomView; me: MeView; player: PlayerView };

/** La manette, sur le téléphone. */
export function PlayerGame({ room }: { room: RoomView }): ReactElement | null {
  const isOnline = useGame(({ isOnline }) => isOnline);
  const { me, players } = room;
  const player = players.find(({ id }) => id === me?.id);
  if (!me || !player) return null;
  return (
    <main className={classes["phone"]}>
      <TopBar place={room.code}>
        <Button
          size="compact-md"
          variant="subtle"
          color="gray"
          onClick={(): void => leave()}
        >
          Quitter
        </Button>
      </TopBar>
      <Group justify="space-between" wrap="nowrap" px={4}>
        <Group gap="sm" wrap="nowrap" miw={0}>
          <PixelAvatar seed={player.avatar} size={36} />
          <Text fw={700} truncate>
            {player.name}
          </Text>
          {player.team !== null && <TeamBadge team={player.team} />}
        </Group>
        {room.phase !== "lobby" && (
          <Text ff="monospace" fw={700} size="lg">
            {player.score}
          </Text>
        )}
      </Group>
      {!isOnline && (
        <Alert color="orange">Connexion perdue, nouvel essai…</Alert>
      )}
      {isOnline && room.isPaused && (
        <Alert color="gray">La partie est en pause.</Alert>
      )}
      <Part room={room} me={me} player={player} />
    </main>
  );
}

function Part(props: PartProps): ReactElement {
  switch (props.room.phase) {
    case "lobby":
      return <Waiting {...props} />;
    case "loading":
    case "intro":
      return <GetReady {...props} />;
    case "question":
      return <Answering {...props} />;
    case "reveal":
      return <Outcome {...props} />;
    case "judging":
      return <Judged {...props} />;
    case "podium":
      return <Ending {...props} />;
  }
}

function Reacting(): ReactElement {
  return (
    <SimpleGrid cols={6} spacing={6}>
      {REACTIONS.map((emoji: string, reaction): ReactElement => (
        <button
          key={emoji}
          type="button"
          className={classes["emoji"]}
          onClick={(): void => send({ type: "react", reaction })}
        >
          {emoji}
        </button>
      ))}
    </SimpleGrid>
  );
}

function TeamPicker({ room, player }: PartProps): ReactElement {
  return (
    <Stack gap={6}>
      <Text fw={600} ta="center">
        Choisis ton équipe
      </Text>
      <SimpleGrid cols={2} spacing="xs">
        {room.teams
          .toSorted((a, b) => a.team - b.team)
          .map(({ team }): ReactElement => {
            const isMine = player.team === team;
            const size = room.players.filter(
              (other) => other.team === team,
            ).length;
            return (
              <Button
                key={team}
                size="lg"
                color={teamColor(team)}
                variant={isMine ? "filled" : "light"}
                aria-pressed={isMine}
                onClick={(): void => send({ type: "team", team })}
              >
                {teamName(team)} ({size})
              </Button>
            );
          })}
      </SimpleGrid>
    </Stack>
  );
}

function Waiting(props: PartProps): ReactElement {
  return (
    <>
      <Paper withBorder className={classes["message"] ?? ""}>
        <Title order={1}>Tu es dedans !</Title>
        <Text c="dimmed">
          Regarde le grand écran, ça commence quand l&apos;hôte lance la partie.
          En attendant, envoie-lui des emojis.
        </Text>
      </Paper>
      {props.room.teams.length > 0 && <TeamPicker {...props} />}
      <Reacting />
    </>
  );
}

function DoubleButton({ me, player }: PartProps): ReactElement {
  return (
    <Button
      size="md"
      variant={player.isDoubling ? "filled" : "default"}
      color={player.isDoubling ? "orange.8" : undefined}
      disabled={!me.hasDouble && !player.isDoubling}
      onClick={(): void => send({ type: "double" })}
    >
      {player.isDoubling ? "Points doublés" : "Quitte ou double"}
    </Button>
  );
}

function GetReady(props: PartProps): ReactElement {
  const { room, me, player } = props;
  return (
    <>
      <Paper withBorder className={classes["message"] ?? ""}>
        <Text c="dimmed" fw={600}>
          {room.round === room.rounds
            ? "Dernière manche, points doublés"
            : `Manche ${String(Math.max(1, room.round))} sur ${String(room.rounds)}`}
        </Text>
        <Title order={1}>
          {room.question ? packName(room.question.pack) : "Prépare-toi"}
        </Title>
        <Text>{room.question?.prompt}</Text>
      </Paper>
      {room.phase === "intro" && (me.hasDouble || player.isDoubling) && (
        <Stack gap={6}>
          <DoubleButton {...props} />
          <Text size="sm" c="dimmed" ta="center">
            Une fois par partie : double tes points si tu trouves, sinon tu en
            perds {DOUBLE_LOSS}.
            {room.question?.map && " Sur une carte, il faut tomber tout près."}
            {room.question?.isBuzzed &&
              " Tu le gardes si tu n'as pas pu buzzer."}
          </Text>
        </Stack>
      )}
    </>
  );
}

function Answering(props: PartProps): ReactElement {
  const { room, me, player } = props;
  const { question } = room;
  if (question?.map) return <Placing {...props} map={question.map} />;
  const buzzer: boolean = question?.isBuzzed ?? false;
  const hasHand: boolean = !buzzer || room.buzz?.playerId === me.id;
  const isTyped: boolean = !question?.choices;
  // Sur deux réponses, le 50/50 donnerait la bonne.
  const canHint: boolean = hasHand && question?.choices?.length !== 2;
  return (
    <>
      <TimeBlocks of={buzzer && hasHand ? "buzz" : "round"} />
      {room.settings.onPhones && room.question && (
        <div className={classes["phoneStage"]}>
          <Stage question={room.question} />
        </div>
      )}
      {!hasHand ? (
        <Buzzer {...props} />
      ) : isTyped ? (
        <>
          <Typing {...props} />
          <AllyTexts {...props} />
        </>
      ) : (
        <Choices
          room={room}
          onChoose={(choice): void => send({ type: "choose", choice })}
        />
      )}
      {!player.hasAnswered && !player.isOut && (
        <SimpleGrid cols={canHint ? 2 : 1} spacing="xs">
          {canHint && (
            <Button
              size="md"
              variant="default"
              disabled={!me.hasHint}
              onClick={(): void => send({ type: "hint" })}
            >
              {isTyped ? "Indice" : "50/50"}
            </Button>
          )}
          <DoubleButton {...props} />
        </SimpleGrid>
      )}
      {player.hasAnswered && !isTyped && !buzzer && (
        <Text ta="center" c="dimmed">
          C&apos;est noté. On attend les autres…
        </Text>
      )}
    </>
  );
}

/** Ce que l'équipe a écrit, quand il n'y a pas de choix où le montrer. */
function AllyTexts({ room, me }: PartProps): ReactElement | null {
  const written = me.allies.filter(({ text }) => text !== null);
  if (written.length === 0) return null;
  return (
    <Paper withBorder p="sm">
      <Text fw={600} size="sm" mb={6}>
        Dans ton équipe
      </Text>
      <Stack gap={6}>
        {written.map(({ id, text }) => {
          const ally = room.players.find((player) => player.id === id);
          return (
            <Group key={id} gap="xs" wrap="nowrap">
              <PixelAvatar seed={ally?.avatar ?? 0} size={24} />
              <Text size="sm" className={classes["allyText"] ?? ""}>
                <strong>{ally?.name}</strong> : « {text} »
              </Text>
            </Group>
          );
        })}
      </Stack>
    </Paper>
  );
}

const allyPins = ({ room, me }: PartProps): Mark[] =>
  me.allies.flatMap(({ id, pin }): Mark[] => {
    const ally = room.players.find((player) => player.id === id);
    if (!pin || !ally) return [];
    const content = (
      <div className={classes["guess"]}>
        <PixelAvatar seed={ally.avatar} size={22} />
        {ally.name}
      </div>
    );
    return [{ id, spot: pin, content }];
  });

/** Géoguesser : on vise, puis on confirme. */
function Placing({
  map,
  ...props
}: PartProps & { map: MapView }): ReactElement {
  const { room, me, player } = props;
  const [aimed, setAimed] = useState<Spot | null>(null);
  const spot = me.pin ?? aimed;
  const isDone: boolean = player.hasAnswered;
  return (
    <>
      <TimeBlocks of="round" />
      {room.settings.onPhones && room.question && (
        <div className={classes["phoneStage"]}>
          <Stage question={room.question} />
        </div>
      )}
      <div className={classes["phoneMap"]}>
        <GameMap
          map={map}
          marks={[
            ...allyPins(props),
            ...(spot
              ? [
                  {
                    id: "mine",
                    spot,
                    content: <Pin color="var(--mantine-color-blue-7)" />,
                    isMain: true,
                  },
                ]
              : []),
          ]}
          {...(!isDone && { onPin: setAimed })}
        />
      </div>
      {isDone ? (
        <Text ta="center" c="dimmed">
          C&apos;est noté. On attend les autres…
        </Text>
      ) : (
        <Button
          size="lg"
          disabled={!aimed || room.isPaused}
          onClick={(): void => {
            if (aimed) send({ type: "pin", ...aimed });
          }}
        >
          {aimed ? "C'est ici !" : "Touche la carte pour viser"}
        </Button>
      )}
      {!isDone && (me.hasDouble || player.isDoubling) && (
        <DoubleButton {...props} />
      )}
    </>
  );
}

/** Le gros bouton. Une fois qu'il est pris, on voit par qui. */
function Buzzer({ room, player }: PartProps): ReactElement {
  if (player.isOut) {
    return (
      <Paper withBorder className={classes["message"] ?? ""}>
        <Title order={1}>Éliminé</Title>
        <Text c="dimmed">
          {player.hasAnswered
            ? "Mauvaise réponse. Tu reviens à la prochaine manche."
            : "Ton équipe s'est trompée. Vous revenez à la prochaine manche."}
        </Text>
      </Paper>
    );
  }
  const holder = room.players.find(({ id }) => id === room.buzz?.playerId);
  return (
    <>
      <button
        type="button"
        className={classes["buzzer"]}
        disabled={holder !== undefined || room.isPaused}
        // Dès que le doigt touche, sans attendre qu'il se lève.
        onPointerDown={(): void => send({ type: "buzz" })}
        // Au clavier ou au lecteur d'écran, il n'y a pas de doigt.
        onClick={(): void => send({ type: "buzz" })}
      >
        {holder ? `${holder.name} répond…` : "Buzz !"}
      </button>
      <Text size="sm" c="dimmed" ta="center">
        Une mauvaise réponse coûte {BUZZ_LOSS} points.
      </Text>
    </>
  );
}

function Typing({ room, me, player }: PartProps): ReactElement {
  const [text, setText] = useState<string>("");

  function guess(event: SyntheticEvent): void {
    event.preventDefault();
    if (text.trim() === "") return;
    send({ type: "guess", text });
    setText("");
  }

  if (me.wrote !== null) {
    return (
      <Paper withBorder className={classes["message"] ?? ""}>
        <Title order={1}>C&apos;est noté</Title>
        <Text>« {me.wrote} »</Text>
        <Text c="dimmed">Verdict à la fin de la partie.</Text>
      </Paper>
    );
  }
  if (player.hasAnswered) {
    return (
      <Paper withBorder className={classes["message"] ?? ""}>
        <Title order={1} c="green">
          Trouvé !
        </Title>
        <Text c="dimmed">Chut, laisse chercher les autres.</Text>
      </Paper>
    );
  }
  return (
    <Paper withBorder p="md" component="form" onSubmit={guess}>
      <Stack gap="sm">
        <TextInput
          label={room.question?.prompt}
          size="lg"
          value={text}
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="send"
          maxLength={60}
          onChange={(event: ChangeEvent<HTMLInputElement>): void =>
            setText(event.currentTarget.value)
          }
        />
        {me.letters !== null && (
          <Text ff="monospace" fw={700} className={classes["letters"] ?? ""}>
            {me.letters}
          </Text>
        )}
        <Text size="sm" mih="1.5em" c={me.miss?.isClose ? "orange" : "dimmed"}>
          {me.miss
            ? me.miss.isClose
              ? `« ${me.miss.text} » : tu chauffes !`
              : `« ${me.miss.text} », non. Essaie encore.`
            : room.settings.answers === "judged"
              ? "Un seul envoi. L'hôte corrige à la fin."
              : room.question?.isBuzzed
                ? "Un seul essai, mais les fautes passent."
                : "Autant d'essais que tu veux, les fautes passent."}
        </Text>
        <Button type="submit" size="lg">
          Envoyer
        </Button>
      </Stack>
    </Paper>
  );
}

/** En équipe, c'est la place de l'équipe qui compte. */
function rankText({ teams }: RoomView, player: PlayerView): string {
  const team = teams.find(({ team }) => team === player.team);
  const { rank, score } = team ?? player;
  if (score === 0) return "Rien n'est joué";
  if (rank === 1) return team ? "Ton équipe est en tête" : "Tu es en tête";
  return `${team ? "Ton équipe est" : "Tu es"} ${String(rank)}e`;
}

function outcome(
  { players, question, me }: RoomView,
  { wasRight, hasAnswered, delta }: PlayerView,
): { title: string; mood: "right" | "wrong" | undefined } {
  if (wasRight) return { title: "Bien vu", mood: "right" };
  if (question?.map) {
    if (me?.distance === null) return { title: "Pas de point", mood: "wrong" };
    if (delta > 0) return { title: "Pas si loin", mood: undefined };
  }
  if (!question?.isBuzzed || hasAnswered)
    return { title: "Raté", mood: "wrong" };
  const winner = players.find((player) => player.wasRight);
  return {
    title: winner ? `${winner.name} a été plus rapide` : "Personne n'a trouvé",
    mood: undefined,
  };
}

function Outcome({ room, me, player }: PartProps): ReactElement {
  const { delta, streak } = player;
  const { title, mood } = outcome(room, player);
  return (
    <>
      <Paper
        withBorder
        className={classes["message"] ?? ""}
        data-outcome={mood}
      >
        <Text fw={600}>{title}</Text>
        <div className={classes["delta"]}>{signed(delta)}</div>
        <Text>
          C&apos;était <strong>{room.answer?.text}</strong>
        </Text>
        <Text>
          {rankText(room, player)}
          {streak >= 2 && `, série de ${String(streak)}`}
        </Text>
      </Paper>
      {room.question?.map && room.answer?.spot && (
        <div className={classes["phoneMap"]} data-small>
          <GameMap
            map={room.question.map}
            marks={[
              ...(me.pin
                ? [
                    {
                      id: "mine",
                      spot: me.pin,
                      content: <Pin color="var(--mantine-color-blue-7)" />,
                    },
                  ]
                : []),
              {
                id: "goal",
                spot: room.answer.spot,
                content: <Pin color="var(--mantine-color-red-7)" />,
                isMain: true,
              },
            ]}
          />
        </div>
      )}
      <Reacting />
    </>
  );
}

/** L'hôte passe les réponses en revue. */
function Judged({ room, player }: PartProps): ReactElement {
  const { wrote, wasRight } = player;
  return (
    <>
      <Paper
        withBorder
        className={classes["message"] ?? ""}
        data-outcome={wrote === null ? undefined : wasRight ? "right" : "wrong"}
      >
        <Text c="dimmed" fw={600}>
          Correction {room.round} sur {room.rounds}
        </Text>
        <Title order={1}>
          {wrote === null ? "Pas de réponse" : `« ${wrote} »`}
        </Title>
        {wrote !== null && (
          <Text fw={600}>
            {wasRight ? "Validé" : "Refusé"}, pour l&apos;instant
          </Text>
        )}
        <Text>
          C&apos;était <strong>{room.answer?.text}</strong>
        </Text>
      </Paper>
      <Reacting />
    </>
  );
}

function Ending({ player, room }: PartProps): ReactElement {
  const awards = room.awards.filter(({ playerId }) => playerId === player.id);
  const team = room.teams.find(({ team }) => team === player.team);
  const { rank } = team ?? player;
  return (
    <>
      <Paper withBorder className={classes["message"] ?? ""}>
        <PixelAvatar seed={player.avatar} size={96} />
        <Title order={1}>
          {rank === 1 ? "Victoire !" : `${String(rank)}e place`}
        </Title>
        <Text>
          {team &&
            `${teamName(team.team)} : ${String(team.score)} points, dont `}
          {player.score} points{team && " pour toi"}
        </Text>
        {awards.map(({ title, text }) => (
          <Text key={title} c="dimmed">
            <strong>{title}</strong> : {text}
          </Text>
        ))}
      </Paper>
      <Reacting />
    </>
  );
}
