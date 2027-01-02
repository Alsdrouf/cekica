"use client";

import {
  BUZZ_LOSS,
  DOUBLE_LOSS,
  HEATS,
  REACTIONS,
  STEP_TRIES,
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
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";

import { Choices } from "@/components/choices";
import classes from "@/components/game.module.css";
import { GameMap, Pin, type Mark } from "@/components/game-map";
import { Hints } from "@/components/hints";
import { signed } from "@/components/leaderboard";
import { PixelAvatar } from "@/components/pixel-avatar";
import { Stage } from "@/components/stage";
import { TeamBadge, teamColor, teamName } from "@/components/team-badge";
import { TimeBlocks } from "@/components/time-blocks";
import { TopBar } from "@/components/top-bar";
import { tell } from "@/lib/i18n";
import { packName } from "@/lib/themes";
import { leave, send, useGame } from "@/lib/game-store";

export type PartProps = { room: RoomView; me: MeView; player: PlayerView };

const canDouble = ({ phase, settings: { doubles } }: RoomView): boolean =>
  doubles === "any" || (doubles === "intro" && phase === "intro");

/** L'hôte joue sur le grand écran : l'image, le temps et les indices y sont déjà. */
const useIsHost = (): boolean => useGame(({ role }) => role === "host");

/** La manette, sur le téléphone. */
export function PlayerGame({ room }: { room: RoomView }): ReactElement | null {
  const { t } = useTranslation();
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
          {t("Quitter")}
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
        <Alert color="orange">{t("Connexion perdue, nouvel essai…")}</Alert>
      )}
      {isOnline && room.isPaused && (
        <Alert color="gray">{t("La partie est en pause.")}</Alert>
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

export function TeamPicker({
  room,
  player,
}: Pick<PartProps, "room" | "player">): ReactElement {
  const { t } = useTranslation();
  return (
    <Stack gap={6}>
      <Text fw={600} ta="center">
        {t("Choisis ton équipe")}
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
                {t(teamName(team))} ({size})
              </Button>
            );
          })}
      </SimpleGrid>
    </Stack>
  );
}

function Waiting(props: PartProps): ReactElement {
  const { t } = useTranslation();
  return (
    <>
      <Paper withBorder className={classes["message"] ?? ""}>
        <Title order={1}>{t("Tu es dedans !")}</Title>
        <Text c="dimmed">
          {t(
            "Regarde le grand écran, ça commence quand l'hôte lance la partie. En attendant, envoie-lui des emojis.",
          )}
        </Text>
      </Paper>
      {props.room.teams.length > 0 && <TeamPicker {...props} />}
      <Reacting />
    </>
  );
}

/** Rien quand les réglages l'interdisent à ce moment-là. */
function DoubleButton({ room, me, player }: PartProps): ReactElement | null {
  const { t } = useTranslation();
  if (!canDouble(room) && !player.isDoubling) return null;
  return (
    <Button
      size="md"
      variant={player.isDoubling ? "filled" : "default"}
      color={player.isDoubling ? "orange.8" : undefined}
      disabled={!me.hasDouble && !player.isDoubling}
      onClick={(): void => send({ type: "double" })}
    >
      {player.isDoubling ? t("Points doublés") : t("Quitte ou double")}
    </Button>
  );
}

function GetReady(props: PartProps): ReactElement {
  const { t } = useTranslation();
  const { room } = props;
  return (
    <>
      <Paper withBorder className={classes["message"] ?? ""}>
        <Text c="dimmed" fw={600}>
          {room.round === room.rounds
            ? t("Dernière manche, points doublés")
            : t("Manche {{round}} sur {{rounds}}", {
                round: Math.max(1, room.round),
                rounds: room.rounds,
              })}
        </Text>
        <Title order={1}>
          {room.question ? packName(t, room.question.theme) : t("Prépare-toi")}
        </Title>
        <Text>{room.question?.prompt}</Text>
      </Paper>
      <DoubleOffer {...props} />
    </>
  );
}

/** Avant la question, avec la règle. */
export function DoubleOffer(props: PartProps): ReactElement | null {
  const { t } = useTranslation();
  const { room, me, player } = props;
  if (room.phase !== "intro" || !(me.hasDouble || player.isDoubling))
    return null;
  return (
    <Stack gap={6}>
      <DoubleButton {...props} />
      <Text size="sm" c="dimmed" ta="center">
        {t(
          "Une fois par partie : double tes points si tu trouves, sinon tu en perds {{loss}}.",
          { loss: DOUBLE_LOSS },
        )}
        {room.question?.map &&
          ` ${t("Sur une carte, il faut tomber tout près.")}`}
        {room.question?.isBuzzed &&
          ` ${t("Tu le gardes si tu n'as pas pu buzzer.")}`}
      </Text>
    </Stack>
  );
}

export function Answering(props: PartProps): ReactElement {
  const { t } = useTranslation();
  const isHost = useIsHost();
  const { room, me, player } = props;
  const { question } = room;
  if (question?.map)
    return <Placing key={question.step} {...props} map={question.map} />;
  const buzzer: boolean = question?.isBuzzed ?? false;
  const hasHand: boolean = !buzzer || room.buzz?.playerId === me.id;
  const isTyped: boolean = !question?.choices;
  // Sur deux réponses, le 50/50 donnerait la bonne.
  const canHint: boolean =
    room.settings.fifty && hasHand && question?.choices?.length !== 2;
  const hasDoubleButton: boolean = canDouble(room) || player.isDoubling;
  return (
    <>
      {!isHost && <TimeBlocks of={buzzer && hasHand ? "buzz" : "round"} />}
      {question &&
        !isHost &&
        (room.settings.onPhones || question.theme.kind === "quiz") && (
          <div className={classes["phoneStage"]}>
            <Stage question={question} />
          </div>
        )}
      {question && !isHost && <Hints hints={question.hints} />}
      {!hasHand ? (
        <>
          {isHost && <Choices room={room} />}
          <Buzzer {...props} />
        </>
      ) : isTyped ? (
        <>
          <Typing {...props} />
          <AllyTexts {...props} />
        </>
      ) : (
        <Choices
          room={room}
          isPhone={!isHost}
          onChoose={(choice): void => send({ type: "choose", choice })}
        />
      )}
      {!player.hasAnswered && !player.isOut && (canHint || hasDoubleButton) && (
        <SimpleGrid cols={canHint && hasDoubleButton ? 2 : 1} spacing="xs">
          {canHint && (
            <Button
              size="md"
              variant="default"
              disabled={!me.hasHint}
              onClick={(): void => send({ type: "hint" })}
            >
              {isTyped ? t("Indice") : "50/50"}
            </Button>
          )}
          <DoubleButton {...props} />
        </SimpleGrid>
      )}
      {player.hasAnswered && !isTyped && !buzzer && (
        <Text ta="center" c="dimmed">
          {t("C'est noté. On attend les autres…")}
        </Text>
      )}
    </>
  );
}

/** Ce que l'équipe a écrit, quand il n'y a pas de choix où le montrer. */
function AllyTexts({ room, me }: PartProps): ReactElement | null {
  const { t } = useTranslation();
  const written = me.allies.filter(({ text }) => text !== null);
  if (written.length === 0) return null;
  return (
    <Paper withBorder p="sm">
      <Text fw={600} size="sm" mb={6}>
        {t("Dans ton équipe")}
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

/** De plus en plus loin, comme HEATS. */
const HEAT_LABELS = [
  "C'est brûlant !",
  "C'est chaud !",
  "C'est tiède.",
  "C'est froid.",
] as const;
const HEAT_COLORS = ["red", "orange", "yellow", "blue"] as const;

/** Ce qu'il sait après avoir cherché le nom, puis après chaque essai. */
function SpotNews({ room, me }: PartProps): ReactElement {
  const { t } = useTranslation();
  const heat = me.heat === null ? null : Math.min(me.heat, HEATS.length);
  const tries = me.tries ?? 0;
  return (
    <Stack gap={2} aria-live="polite">
      {room.question?.named && (
        <Text ta="center">
          {t(me.foundName ? "Bien vu, c'est" : "C'était")}{" "}
          <strong>{room.question.named}</strong>
        </Text>
      )}
      <Text ta="center" size="sm" c="dimmed">
        {heat !== null && (
          <Text span fw={700} c={HEAT_COLORS[heat]}>
            {t(HEAT_LABELS[heat] ?? "")}{" "}
          </Text>
        )}
        {triesText(t, tries)}
      </Text>
    </Stack>
  );
}

const triesText = (t: TFunction, tries: number): string =>
  tries === 1
    ? t("Dernier essai.")
    : t("Il te reste {{tries}} essais.", { tries });

/** Géoguesser : on vise, puis on confirme. */
function Placing({
  map,
  ...props
}: PartProps & { map: MapView }): ReactElement {
  const { t } = useTranslation();
  const isHost = useIsHost();
  const { room, me, player } = props;
  const [aimed, setAimed] = useState<Spot | null>(null);
  const isDone: boolean = player.hasAnswered;
  const hasSteps: boolean = room.question?.step === "spot";
  // Avec plusieurs essais, on vise à nouveau sans perdre le meilleur point.
  const spot = isDone ? me.pin : (aimed ?? me.pin);
  return (
    <>
      {!isHost && <TimeBlocks of="round" />}
      {room.settings.onPhones && room.question && !isHost && (
        <div className={classes["phoneStage"]}>
          <Stage question={room.question} />
        </div>
      )}
      {room.question && !isHost && <Hints hints={room.question.hints} />}
      {hasSteps && !isDone && <SpotNews {...props} />}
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
          {t("C'est noté. On attend les autres…")}
        </Text>
      ) : (
        <Stack gap="xs">
          <Button
            size="lg"
            disabled={!aimed || room.isPaused}
            onClick={(): void => {
              if (!aimed) return;
              send({ type: "pin", ...aimed });
              if (hasSteps) setAimed(null);
            }}
          >
            {aimed ? t("C'est ici !") : t("Touche la carte pour viser")}
          </Button>
          {hasSteps && me.pin && !aimed && (
            <Button
              size="lg"
              variant="default"
              disabled={room.isPaused}
              onClick={(): void => send({ type: "keep" })}
            >
              {t("Garder mon point")}
            </Button>
          )}
        </Stack>
      )}
      {!isDone && (me.hasDouble || player.isDoubling) && (
        <DoubleButton {...props} />
      )}
    </>
  );
}

/** Le gros bouton. Une fois qu'il est pris, on voit par qui. */
function Buzzer({ room, player }: PartProps): ReactElement {
  const { t } = useTranslation();
  if (player.isOut) {
    return (
      <Paper withBorder className={classes["message"] ?? ""}>
        <Title order={1}>{t("Éliminé")}</Title>
        <Text c="dimmed">
          {player.hasAnswered
            ? t("Mauvaise réponse. Tu reviens à la prochaine manche.")
            : t(
                "Ton équipe s'est trompée. Vous revenez à la prochaine manche.",
              )}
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
        {holder ? t("{{name}} répond…", { name: holder.name }) : t("Buzz !")}
      </button>
      <Text size="sm" c="dimmed" ta="center">
        {t("Une mauvaise réponse coûte {{loss}} points.", { loss: BUZZ_LOSS })}
      </Text>
    </>
  );
}

function Typing({ room, me, player }: PartProps): ReactElement {
  const { t } = useTranslation();
  const [text, setText] = useState<string>("");
  const isName: boolean = room.question?.step === "name";

  function guess(event: SyntheticEvent): void {
    event.preventDefault();
    if (text.trim() === "") return;
    send({ type: "guess", text });
    setText("");
  }

  if (me.wrote !== null) {
    return (
      <Paper withBorder className={classes["message"] ?? ""}>
        <Title order={1}>{t("C'est noté")}</Title>
        <Text>« {me.wrote} »</Text>
        <Text c="dimmed">{t("Verdict à la fin de la partie.")}</Text>
      </Paper>
    );
  }
  if (player.hasAnswered) {
    return (
      <Paper withBorder className={classes["message"] ?? ""}>
        {isName && !me.foundName ? (
          <Title order={1}>{t("Plus d'essais")}</Title>
        ) : (
          <Title order={1} c="green">
            {t("Trouvé !")}
          </Title>
        )}
        <Text c="dimmed">
          {room.question?.hasNext
            ? t("La carte arrive quand tout le monde a fini.")
            : t("Chut, laisse chercher les autres.")}
        </Text>
      </Paper>
    );
  }
  return (
    <Paper withBorder p="md" component="form" onSubmit={guess}>
      <Stack gap="sm">
        <TextInput
          label={
            room.question?.theme.kind === "quiz"
              ? t("Ta réponse")
              : room.question?.prompt
          }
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
              ? t("« {{text}} » : tu chauffes !", { text: me.miss.text })
              : t("« {{text}} », non. Essaie encore.", { text: me.miss.text })
            : isName
              ? t("Les petites fautes passent.")
              : room.settings.answers === "judged"
                ? t("Un seul envoi. L'hôte corrige à la fin.")
                : room.question?.isBuzzed
                  ? t("Un seul essai, mais les fautes passent.")
                  : t("Autant d'essais que tu veux, les fautes passent.")}
        </Text>
        {isName && (
          <Text size="sm">{triesText(t, me.tries ?? STEP_TRIES)}</Text>
        )}
        <Button type="submit" size="lg">
          {t("Envoyer")}
        </Button>
      </Stack>
    </Paper>
  );
}

/** En équipe, c'est la place de l'équipe qui compte. */
function rankText(
  t: TFunction,
  { teams }: RoomView,
  player: PlayerView,
): string {
  const team = teams.find(({ team }) => team === player.team);
  const { rank, score } = team ?? player;
  if (score === 0) return t("Rien n'est joué");
  if (rank === 1)
    return team ? t("Ton équipe est en tête") : t("Tu es en tête");
  return team
    ? t("Ton équipe est {{rank}}e", { rank })
    : t("Tu es {{rank}}e", { rank });
}

function outcome(
  t: TFunction,
  { players, question, me }: RoomView,
  { wasRight, hasAnswered, delta }: PlayerView,
): { title: string; mood: "right" | "wrong" | undefined } {
  if (wasRight) return { title: t("Bien vu"), mood: "right" };
  if (question?.map) {
    if (me?.foundName && me.distance === null)
      return { title: t("Le nom, mais pas l'endroit"), mood: undefined };
    if (me?.distance === null)
      return { title: t("Pas de point"), mood: "wrong" };
    if (delta > 0) return { title: t("Pas si loin"), mood: undefined };
  }
  if (!question?.isBuzzed || hasAnswered)
    return { title: t("Raté"), mood: "wrong" };
  const winner = players.find((player) => player.wasRight);
  return {
    title: winner
      ? t("{{name}} a été plus rapide", { name: winner.name })
      : t("Personne n'a trouvé"),
    mood: undefined,
  };
}

function Outcome({ room, me, player }: PartProps): ReactElement {
  const { t } = useTranslation();
  const { delta, streak } = player;
  const { title, mood } = outcome(t, room, player);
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
          {t("C'était")} <strong>{room.answer?.text}</strong>
        </Text>
        <Text>
          {rankText(t, room, player)}
          {streak >= 2 && `, ${t("série de {{streak}}", { streak })}`}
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
  const { t } = useTranslation();
  const { wrote, wasRight } = player;
  return (
    <>
      <Paper
        withBorder
        className={classes["message"] ?? ""}
        data-outcome={wrote === null ? undefined : wasRight ? "right" : "wrong"}
      >
        <Text c="dimmed" fw={600}>
          {t("Correction {{round}} sur {{rounds}}", {
            round: room.round,
            rounds: room.rounds,
          })}
        </Text>
        <Title order={1}>
          {wrote === null ? t("Pas de réponse") : `« ${wrote} »`}
        </Title>
        {wrote !== null && (
          <Text fw={600}>
            {wasRight
              ? t("Validé, pour l'instant")
              : t("Refusé, pour l'instant")}
          </Text>
        )}
        <Text>
          {t("C'était")} <strong>{room.answer?.text}</strong>
        </Text>
      </Paper>
      <Reacting />
    </>
  );
}

function Ending({ player, room }: PartProps): ReactElement {
  const { t } = useTranslation();
  const awards = room.awards.filter(({ playerId }) => playerId === player.id);
  const team = room.teams.find(({ team }) => team === player.team);
  const { rank } = team ?? player;
  return (
    <>
      <Paper withBorder className={classes["message"] ?? ""}>
        <PixelAvatar seed={player.avatar} size={96} />
        <Title order={1}>
          {rank === 1 ? t("Victoire !") : t("{{rank}}e place", { rank })}
        </Title>
        <Text>
          {team
            ? t("{{team}} : {{total}} points, dont {{score}} pour toi", {
                team: t(teamName(team.team)),
                total: team.score,
                score: player.score,
              })
            : t("{{score}} points", { score: player.score })}
        </Text>
        {awards.map(({ title, text, values }) => (
          <Text key={title} c="dimmed">
            <strong>{t(title)}</strong> :{" "}
            {tell(t, { text, ...(values && { values }) })}
          </Text>
        ))}
      </Paper>
      <Reacting />
    </>
  );
}
