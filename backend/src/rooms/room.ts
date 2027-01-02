import { randomUUID } from "node:crypto";

import {
  ALL_YEARS,
  HEATS,
  MAP_SECONDS,
  NEAR,
  ORIGINS,
  pathOf,
  STEP_SECONDS,
  STEP_TRIES,
  TEAMS,
  type AllyView,
  type AnswerView,
  type Award,
  type BuzzView,
  type ClientMessage,
  type MapTiles,
  type MapView,
  type MeView,
  type Phase,
  type PlayerView,
  type QuestionSource,
  type RoomView,
  type Said,
  type ServerMessage,
  type Settings,
  type Spot,
  type Step,
  type TeamView,
  type ThemeLook,
} from "../contract.js";
import type { MediaService } from "../questions/media.service.js";
import { translate, type Question } from "../questions/question.js";
import {
  shuffle,
  type QuestionsService,
} from "../questions/questions.service.js";
import { firstLetters, judge, placeNames } from "../questions/text.js";
import { Clock } from "./clock.js";
import { namePoints, points, spotPoints } from "./score.js";

const INTRO_MS = 4000;
const REVEAL_MS = 9000;
/** Laisse voir sa réponse au dernier qui répond. */
const ALL_ANSWERED_MS = 700;
/** Le temps de répondre une fois qu'on a buzzé. */
const BUZZ_MS = { choices: 8000, typed: 15_000, judged: 0 } as const;
const REACTION_GAP_MS = 250;
const LOAD_TRIES = 6;
export const MAX_PLAYERS = 20;

export type Connection = { send: (message: ServerMessage) => void };

type Player = {
  id: string;
  key: string;
  name: string;
  avatar: number;
  team: number | null;
  connection: Connection | null;
  score: number;
  delta: number;
  streak: number;
  bestStreak: number;
  rightCount: number;
  /** Total des temps de réponse, quand c'était juste. */
  rightMs: number;
  hasDouble: boolean;
  hasHint: boolean;
  lastReaction: number;
} & Turn;

/** Remis à zéro à chaque manche. */
type Turn = {
  choice: number | null;
  /** Null tant que rien n'est joué. */
  isRight: boolean | null;
  timeLeft: number;
  miss: MeView["miss"];
  /** Sa réponse, quand l'hôte corrige. */
  wrote: string | null;
  pin: Spot | null;
  /** Entre son point et le bon, en part de la largeur de la carte. */
  distance: number | null;
  isDoubling: boolean;
  removed: number[];
  letters: string | null;
  /** Son meilleur point est le bon, il n'en pose plus. */
  hasKept: boolean;
  /** Essais pris à cette étape. */
  tries: number;
  foundName: boolean | null;
  heat: number | null;
  /** Gagné pour le nom et pour l'endroit. */
  forName: number;
  forSpot: number;
};

type Round = {
  question: Question;
  /** Sa place dans la partie, à partir de 1. */
  number: number;
  seconds: number;
  media: string;
  tiles: MapTiles | null;
  answer: string;
  choices: string[] | null;
  /** Au buzzer, les choix ne se montrent qu'une fois que quelqu'un a buzzé. */
  isOpen: boolean;
  /** Choix déjà tentés au buzzer, et faux. */
  out: number[];
  /** Null quand il n'y a qu'une chose à trouver. */
  step: Step | null;
  /** Celle d'après, s'il y en a une. */
  nextStep: Step | null;
};
/** Une manche jouée, que l'hôte corrigera. */
type Sheet = { round: Round; turns: Map<Player, Turn> };
type PlayerMessage = Extract<
  ClientMessage,
  {
    type:
      | "choose"
      | "guess"
      | "pin"
      | "keep"
      | "team"
      | "buzz"
      | "double"
      | "hint"
      | "react"
      | "leave";
  }
>;
type HostMessage = Extract<
  ClientMessage,
  {
    type:
      | "settings"
      | "start"
      | "next"
      | "pause"
      | "lobby"
      | "play"
      | "kick"
      | "shuffle"
      | "verdict";
  }
>;

const STEPS: Readonly<Record<Settings["geo"], readonly Step[]>> = {
  spot: [],
  "name-spot": ["name", "spot"],
  "spot-name": ["spot", "name"],
};

const freshTurn = (): Turn => ({
  choice: null,
  isRight: null,
  timeLeft: 0,
  miss: null,
  wrote: null,
  pin: null,
  distance: null,
  isDoubling: false,
  removed: [],
  letters: null,
  hasKept: false,
  tries: 0,
  foundName: null,
  heat: null,
  forName: 0,
  forSpot: 0,
});

/** Une copie de ce qu'il a fait dans la manche. */
const turnOf = ({
  choice,
  isRight,
  timeLeft,
  miss,
  wrote,
  pin,
  distance,
  isDoubling,
  removed,
  letters,
  hasKept,
  tries,
  foundName,
  heat,
  forName,
  forSpot,
}: Turn): Turn => ({
  choice,
  isRight,
  timeLeft,
  miss,
  wrote,
  pin,
  distance,
  isDoubling,
  removed,
  letters,
  hasKept,
  tries,
  foundName,
  heat,
  forName,
  forSpot,
});

const isNamed = (player: Player, name: string): boolean =>
  player.name.toLowerCase() === name.toLowerCase();

const freshScore = (): Pick<
  Player,
  | "score"
  | "delta"
  | "streak"
  | "bestStreak"
  | "rightCount"
  | "rightMs"
  | "hasDouble"
  | "hasHint"
> => ({
  score: 0,
  delta: 0,
  streak: 0,
  bestStreak: 0,
  rightCount: 0,
  rightMs: 0,
  hasDouble: true,
  hasHint: true,
});

/** Ce qu'on ajoute sous la réponse. */
function detailOf(source: QuestionSource): string | null {
  switch (source.kind) {
    case "audio":
      return [source.title, source.artist].filter(Boolean).join(" · ") || null;
    case "geo":
      return source.mapName;
    case "logo":
      return source.brand;
    case "image":
    case "video":
    case "quiz":
      return ("detail" in source && source.detail) || null;
  }
}

export class Room {
  readonly code: string;
  readonly hostKey: string = randomUUID();
  /** Depuis quand plus personne n'est là. */
  emptySince: number | null = null;

  readonly #questions: QuestionsService;
  readonly #media: MediaService;
  readonly #clock = new Clock();
  /** Pendant qu'il répond, l'horloge de la manche est en pause. */
  #buzzer: Player | null = null;
  readonly #buzzClock = new Clock();
  readonly #seen = new Set<string>();
  #host: Connection | null = null;
  /** Le joueur de l'hôte, s'il joue aussi. Il partage sa connexion. */
  #hostPlayer: Player | null = null;
  #players: Player[] = [];
  #phase: Phase = "lobby";
  #settings: Settings = {
    themes: [],
    origins: [...ORIGINS],
    years: ALL_YEARS,
    language: "fr",
    rounds: 10,
    seconds: 20,
    answers: "choices",
    buzzer: false,
    geo: "name-spot",
    places: "spot",
    pixels: 1,
    teams: 0,
    onPhones: false,
    doubles: "any",
    fifty: true,
  };
  /** Ceux qui existaient la dernière fois, pour reconnaître les nouveaux. */
  #known: ReadonlySet<string> = new Set();
  #round = 0;
  #current: Round | null = null;
  #deck: Question[] = [];
  /** Ce qui reste à corriger. */
  #sheets: Sheet[] = [];
  /** La manche suivante se charge pendant celle-ci. */
  #upcoming: Promise<Round> | null = null;
  /** Change à chaque partie, pour ignorer ce qui se charge encore pour l'ancienne. */
  #game = 0;
  #pausedByAbsence = false;

  constructor(code: string, questions: QuestionsService, media: MediaService) {
    this.code = code;
    this.#questions = questions;
    this.#media = media;
    this.#syncThemes();
  }

  /** Un mod vient d'être allumé, coupé ou ajouté. */
  updateThemes(): void {
    this.#syncThemes();
    this.#update();
  }

  /** Oublie les thèmes partis, et coche les nouveaux. */
  #syncThemes(): void {
    const all = this.#questions.themes
      .filter(({ isPlayable }) => isPlayable)
      .map(({ id }) => id);
    const chosen = new Set(this.#settings.themes);
    const themes = all.filter((id) => chosen.has(id) || !this.#known.has(id));
    this.#known = new Set(all);
    this.#settings = {
      ...this.#settings,
      themes: themes.length > 0 ? themes : all,
    };
  }

  // --- Connexions

  connectHost(connection: Connection): void {
    this.#host?.send({
      type: "problem",
      text: "La partie est ouverte sur un autre écran.",
      isFinal: true,
    });
    this.#host = connection;
    if (this.#hostPlayer) this.#hostPlayer.connection = connection;
    if (this.#pausedByAbsence) this.#running.resume();
    this.#pausedByAbsence = false;
    this.#update();
  }

  /** Le joueur, ou pourquoi il ne peut pas entrer. */
  connectPlayer(
    { name, avatar, key }: Extract<ClientMessage, { type: "join" }>,
    connection: Connection,
  ): Player | string {
    const sameName = (player: Player): boolean => isNamed(player, name);
    // Avec sa clé, ou avec son nom s'il a fermé la page.
    let player: Player | undefined =
      this.#players.find((other) => key !== undefined && other.key === key) ??
      this.#players.find(
        (other) =>
          !other.connection && other !== this.#hostPlayer && sameName(other),
      );
    if (!player) {
      const added = this.#add(name, avatar, connection);
      if (typeof added === "string") return added;
      player = added;
    }
    if (player.connection !== connection) {
      player.connection?.send({
        type: "problem",
        text: "Tu joues déjà dans un autre onglet.",
        isFinal: true,
      });
    }
    player.connection = connection;
    connection.send({ type: "joined", key: player.key });
    this.#update();
    return player;
  }

  #add(name: string, avatar: number, connection: Connection): Player | string {
    if (this.#players.some((player) => isNamed(player, name))) {
      return "Ce pseudo est déjà pris.";
    }
    if (this.#players.length >= MAX_PLAYERS) return "La partie est pleine.";
    const player: Player = {
      id: randomUUID(),
      key: randomUUID(),
      name,
      avatar,
      team: this.#smallestTeam(),
      connection,
      lastReaction: 0,
      ...freshScore(),
      ...freshTurn(),
    };
    this.#players.push(player);
    return player;
  }

  /** L'hôte prend une place de joueur, sur le grand écran. */
  #playAsHost(name: string, avatar: number): void {
    if (this.#phase !== "lobby" || this.#hostPlayer || !this.#host) return;
    const player = this.#add(name, avatar, this.#host);
    if (typeof player === "string") this.#refuse(player);
    else this.#hostPlayer = player;
  }

  disconnect(connection: Connection): void {
    if (this.#host === connection) {
      this.#host = null;
      if (this.#running.left > 0 && !this.#running.isPaused) {
        this.#running.pause();
        this.#pausedByAbsence = true;
      }
    }
    const player = this.#players.find(
      (other) => other.connection === connection,
    );
    if (player) {
      player.connection = null;
      // L'hôte qui recharge sa page retrouve la sienne.
      if (this.#phase === "lobby" && player !== this.#hostPlayer) {
        this.#remove(player);
      }
      this.#endWhenAllAnswered();
    }
    this.#update();
  }

  close(): void {
    this.#game++;
    this.#stopClocks();
    this.#dropMedia();
  }

  // --- Messages

  fromHost(message: HostMessage): void {
    switch (message.type) {
      case "settings":
        if (this.#phase !== "lobby") break;
        this.#settings = {
          ...message.settings,
          themes: message.settings.themes.filter((id) => this.#known.has(id)),
        };
        if (this.#settings.themes.length === 0) this.#syncThemes();
        this.#fillTeams();
        break;
      case "start":
        if (this.#phase === "lobby" || this.#phase === "podium") this.#start();
        break;
      case "next":
        this.#skip();
        break;
      case "pause":
        if (this.#running.isPaused) this.#running.resume();
        else this.#running.pause();
        this.#pausedByAbsence = false;
        break;
      case "lobby":
        this.#backToLobby();
        break;
      case "kick": {
        const player = this.#players.find(({ id }) => id === message.playerId);
        if (player) this.#kick(player);
        break;
      }
      case "shuffle":
        if (this.#phase === "lobby") this.#shuffleTeams();
        break;
      case "play":
        this.#playAsHost(message.name, message.avatar);
        break;
      case "verdict": {
        const player = this.#players.find(({ id }) => id === message.playerId);
        if (this.#phase === "judging" && player?.wrote != null) {
          player.isRight = message.isRight;
        }
        break;
      }
    }
    this.#update();
  }

  fromHostPlayer(message: PlayerMessage): void {
    if (this.#hostPlayer) this.fromPlayer(this.#hostPlayer, message);
  }

  fromPlayer(player: Player, message: PlayerMessage): void {
    if (!this.#players.includes(player)) return;
    switch (message.type) {
      case "choose":
        this.#choose(player, message.choice);
        break;
      case "guess":
        this.#guess(player, message.text);
        break;
      case "pin":
        this.#pin(player, message);
        break;
      case "keep":
        if (this.#current?.step === "spot" && player.pin) {
          this.#keep(player);
        }
        break;
      case "team":
        if (this.#phase === "lobby" && message.team < this.#settings.teams) {
          player.team = message.team;
        }
        break;
      case "buzz":
        this.#buzz(player);
        break;
      case "double":
        this.#double(player);
        break;
      case "hint":
        this.#hint(player);
        break;
      case "react":
        this.#react(player, message.reaction);
        return;
      case "leave":
        this.#remove(player);
        this.#endWhenAllAnswered();
        break;
    }
    this.#update();
  }

  // --- Déroulé

  /** L'horloge qui tourne : celle de la manche, ou celle de qui a buzzé. */
  get #running(): Clock {
    return this.#buzzer ? this.#buzzClock : this.#clock;
  }

  #stopClocks(): void {
    this.#buzzer = null;
    this.#buzzClock.stop();
    this.#clock.stop();
  }

  #refuse(text: string, values?: Said["values"]): void {
    this.#host?.send({
      type: "problem",
      text,
      isFinal: false,
      ...(values && { values }),
    });
  }

  #start(): void {
    const { teams, rounds } = this.#settings;
    const empty = TEAMS.slice(0, teams).find(
      (_, team) => !this.#players.some((player) => player.team === team),
    );
    if (empty) {
      this.#refuse("Il n'y a personne chez les {{team}}.", {
        team: empty.name,
      });
      return;
    }
    const deck: Question[] = this.#questions.deal(this.#settings, this.#seen);
    if (deck.length < rounds) {
      this.#refuse("Il n'y a pas assez de questions avec ces réglages.");
      return;
    }
    this.#dropMedia();
    this.#game++;
    this.#round = 0;
    for (const player of this.#players) {
      Object.assign(player, freshScore(), freshTurn());
    }
    this.#deck = deck;
    this.#upcoming = this.#load();
    void this.#nextRound();
  }

  /** Prend la prochaine question du paquet dont l'image ou le son répond. */
  async #load(): Promise<Round> {
    for (let tries = 0; tries < LOAD_TRIES; tries++) {
      const question: Question | undefined = this.#deck.shift();
      if (!question) break;
      const loaded = await this.#media.load(question).catch((): null => null);
      if (!loaded) continue;
      const { seconds, answers, buzzer, geo, places } = this.#settings;
      const { source } = question;
      const isMap = source.kind === "geo";
      const mode = isMap ? (source.games ? geo : places) : "spot";
      const [step = null, nextStep = null] = STEPS[mode];
      const hasChoices =
        !isMap && (answers === "choices" || question.in.choices);
      return {
        question,
        number: 0,
        seconds: step
          ? STEP_SECONDS
          : isMap
            ? Math.max(MAP_SECONDS, seconds)
            : seconds,
        media: loaded.media,
        tiles: loaded.tiles,
        answer: this.#say(question, loaded.answer ?? question.answer),
        choices: hasChoices
          ? this.#questions.choices(question, this.#settings)
          : null,
        isOpen: !buzzer || isMap,
        out: [],
        step,
        nextStep,
      };
    }
    throw new Error("Aucune question ne se charge.");
  }

  async #nextRound(): Promise<void> {
    const game: number = this.#game;
    const { rounds } = this.#settings;
    if (this.#round >= rounds) {
      this.#finish();
      return;
    }
    this.#stopClocks();
    this.#phase = "loading";
    this.#update();
    let next: Round;
    try {
      next = await (this.#upcoming ?? this.#load());
    } catch {
      if (game !== this.#game) return;
      // Trop d'extraits introuvables dans un petit choix de thèmes : on finit là.
      if (this.#round > 0 && this.#deck.length === 0) {
        this.#finish();
        return;
      }
      this.#host?.send({
        type: "problem",
        text: "Les images et les musiques ne se chargent pas. Vérifie la connexion à Internet.",
        isFinal: false,
      });
      this.#backToLobby();
      this.#update();
      return;
    }
    if (game !== this.#game) {
      this.#media.forget(next.media);
      return;
    }
    if (this.#current && !this.#isKept(this.#current)) {
      this.#media.forget(this.#current.media);
    }
    this.#current = next;
    this.#seen.add(next.question.id);
    this.#round++;
    next.number = this.#round;
    this.#upcoming = this.#round < rounds ? this.#load() : null;
    // L'erreur est traitée quand son tour vient.
    this.#upcoming?.catch((): void => undefined);
    for (const player of this.#players) Object.assign(player, freshTurn());
    this.#show("intro", INTRO_MS, (): void => {
      this.#ask(next);
      this.#endWhenAllAnswered();
    });
  }

  #ask(round: Round): void {
    this.#show("question", round.seconds * 1000, (): void => this.#endRound());
    this.#clock.notify(
      round.question.hints.map(({ at }) => at),
      (): void => this.#update(),
    );
  }

  /** Le nom puis l'endroit, ou l'inverse : le temps et les essais repartent. */
  #askNext(round: Round): void {
    round.step = round.nextStep;
    round.nextStep = null;
    for (const player of this.#players) {
      if (round.step === "spot") player.foundName ??= false;
      player.tries = 0;
      player.miss = null;
      player.letters = null;
    }
    this.#ask(round);
  }

  #endRound(): void {
    if (this.#current?.nextStep) {
      this.#askNext(this.#current);
      return;
    }
    // Il n'y a rien à corriger dans un choix ou un point sur une carte.
    const isJudged =
      this.#settings.answers === "judged" &&
      this.#current &&
      !this.#current.choices &&
      this.#current.question.source.kind !== "geo";
    if (isJudged) this.#putAside();
    else this.#reveal();
  }

  /** Garde les réponses pour la fin, sans rien dire à personne. */
  #putAside(): void {
    if (this.#current) {
      this.#sheets.push({
        round: this.#current,
        turns: new Map(this.#players.map((player) => [player, turnOf(player)])),
      });
    }
    void this.#nextRound();
  }

  readonly #isKept = (round: Round): boolean =>
    this.#sheets.some((sheet) => sheet.round === round);

  /** Le podium, ou d'abord les réponses à corriger. */
  #finish(): void {
    this.#judgeNext();
  }

  /** Remet chacun comme il était à cette manche. */
  #judgeNext(): void {
    const sheet = this.#sheets.shift();
    if (!sheet) {
      this.#round = this.#settings.rounds;
      this.#show("podium");
      return;
    }
    this.#current = sheet.round;
    this.#round = sheet.round.number;
    for (const player of this.#players) {
      Object.assign(player, sheet.turns.get(player) ?? freshTurn());
    }
    this.#show("judging");
  }

  #reveal(): void {
    // Un point posé compte, même sans avoir pris tous ses essais.
    if (this.#current?.step) {
      for (const player of this.#players) {
        player.foundName ??= false;
        if (player.distance !== null) {
          player.isRight = player.distance <= NEAR;
        }
      }
    }
    this.#score();
    this.#show("reveal", REVEAL_MS, (): void => void this.#nextRound());
  }

  /** Compte les points de la manche. */
  #score(): void {
    const isFinal: boolean = this.#round === this.#settings.rounds;
    const buzzer = this.#isBuzzed;
    for (const player of this.#players) {
      const isRight: boolean = player.isRight === true;
      const hasBuzzed: boolean = buzzer && player.isRight !== null;
      // Pas buzzé, pas joué : on lui rend son « Quitte ou double ».
      if (buzzer && !hasBuzzed && player.isDoubling) {
        player.isDoubling = false;
        player.hasDouble = true;
      }
      player.streak = isRight ? player.streak + 1 : 0;
      player.bestStreak = Math.max(player.bestStreak, player.streak);
      const before: number = player.score;
      player.score = Math.max(
        0,
        before +
          points({
            ...player,
            isRight,
            isFinal,
            hasBuzzed,
            steps: this.#current?.step ? player.forName + player.forSpot : null,
          }),
      );
      player.delta = player.score - before;
      if (isRight) {
        player.rightCount++;
        player.rightMs +=
          (1 - player.timeLeft) * (this.#current?.seconds ?? 0) * 1000;
      }
    }
  }

  /** Le bouton « Suivant » de l'hôte. */
  #skip(): void {
    if (this.#phase === "question") this.#endRound();
    else if (this.#phase === "reveal") void this.#nextRound();
    else if (this.#phase === "judging") {
      this.#score();
      if (this.#current) this.#media.forget(this.#current.media);
      this.#judgeNext();
    }
  }

  #show(phase: Phase, milliseconds = 0, onEnd?: () => void): void {
    this.#phase = phase;
    this.#stopClocks();
    if (onEnd) this.#clock.start(milliseconds, onEnd);
    // Sans hôte, personne ne voit l'écran.
    if (onEnd && !this.#host) {
      this.#clock.pause();
      this.#pausedByAbsence = true;
    }
    this.#update();
  }

  #backToLobby(): void {
    this.#game++;
    this.#stopClocks();
    this.#dropMedia();
    this.#phase = "lobby";
    this.#round = 0;
    this.#players = this.#players.filter(
      (player) => player.connection || player === this.#hostPlayer,
    );
    for (const player of this.#players) {
      Object.assign(player, freshScore(), freshTurn());
    }
  }

  #dropMedia(): void {
    if (this.#current) this.#media.forget(this.#current.media);
    this.#current = null;
    for (const { round } of this.#sheets) this.#media.forget(round.media);
    this.#sheets = [];
    this.#upcoming?.then(
      ({ media }) => this.#media.forget(media),
      (): void => undefined,
    );
    this.#upcoming = null;
  }

  // --- Ce que font les joueurs

  /** Sur une carte, chacun pose son point : personne ne buzze. */
  get #isBuzzed(): boolean {
    return (
      this.#settings.buzzer && this.#current?.question.source.kind !== "geo"
    );
  }

  /** Encore dans la manche, même si un autre a la main. */
  #canPlay(player: Player): boolean {
    return (
      this.#phase === "question" &&
      !this.#running.isPaused &&
      player.isRight === null &&
      !this.#isOut(player)
    );
  }

  #canAnswer(player: Player): boolean {
    return (
      this.#canPlay(player) && (!this.#isBuzzed || this.#buzzer === player)
    );
  }

  /** Au buzzer, une erreur élimine toute l'équipe pour la manche. */
  #isOut(player: Player): boolean {
    return (
      this.#isBuzzed &&
      this.#players.some(
        ({ id, team, isRight }) =>
          isRight === false &&
          (id === player.id || (team !== null && team === player.team)),
      )
    );
  }

  #buzz(player: Player): void {
    const { answers } = this.#settings;
    if (!this.#isBuzzed || !this.#current || this.#buzzer) return;
    if (!this.#canPlay(player)) return;
    this.#clock.pause();
    this.#buzzer = player;
    this.#current.isOpen = true;
    this.#buzzClock.start(BUZZ_MS[answers], (): void => {
      this.#answer(player, false);
      this.#update();
    });
  }

  /** Personne n'a trouvé : la manche repart pour les autres. */
  #resumeRound(): void {
    this.#buzzer = null;
    this.#buzzClock.stop();
    this.#clock.resume();
    this.#endWhenAllAnswered();
  }

  #answer(player: Player, isRight: boolean): void {
    player.isRight = isRight;
    player.timeLeft = this.#clock.left / this.#clock.total;
    if (!this.#isBuzzed) this.#endWhenAllAnswered();
    else if (isRight) this.#reveal();
    else this.#resumeRound();
  }

  #choose(player: Player, choice: number): void {
    if (!this.#current) return;
    const { answer, choices, out } = this.#current;
    if (choices?.[choice] === undefined || !this.#canAnswer(player)) return;
    if (player.removed.includes(choice) || out.includes(choice)) return;
    player.choice = choice;
    const isRight = choices[choice] === answer;
    if (!isRight && this.#settings.buzzer) out.push(choice);
    this.#answer(player, isRight);
  }

  #pin(player: Player, { x, y }: Spot): void {
    const source = this.#current?.question.source;
    const step = this.#current?.step ?? null;
    if (source?.kind !== "geo" || !this.#canAnswer(player)) return;
    if (step === "name" || player.hasKept) return;
    const { ratio, near = NEAR } = source;
    // Ramenée à NEAR : mille kilomètres sont peu de chose sur une carte du monde.
    const distance =
      (Math.hypot(x - source.x, (y - source.y) * ratio) * NEAR) / near;
    if (step === null) {
      player.pin = { x, y };
      player.distance = distance;
      this.#answer(player, distance <= NEAR);
      return;
    }
    player.tries++;
    const won = spotPoints(distance, player.tries);
    // Un essai de plus ne fait jamais perdre.
    if (player.pin === null || won > player.forSpot) {
      player.pin = { x, y };
      player.distance = distance;
      player.forSpot = won;
    }
    const heat = HEATS.findIndex((most) => distance <= most);
    player.heat = heat === -1 ? HEATS.length : heat;
    if (player.tries >= STEP_TRIES) this.#keep(player);
  }

  /** Son point est posé pour de bon. S'il est juste, il le saura à la fin. */
  #keep(player: Player): void {
    if (player.hasKept || !this.#canAnswer(player)) return;
    player.hasKept = true;
    player.timeLeft = this.#clock.left / this.#clock.total;
    this.#endWhenAllAnswered();
  }

  /** Ce qu'il faut écrire : le jeu, ou le lieu si la carte n'est pas celle d'un jeu. */
  #namesOf({ source, answer, aliases }: Question): string[] {
    if (source.kind !== "geo") return [];
    return [...(source.games ?? [answer, ...aliases].flatMap(placeNames))];
  }

  #guessName(player: Player, text: string, question: Question): void {
    if (!this.#canAnswer(player) || player.foundName !== null) return;
    const [answer = "", ...aliases] = this.#namesOf(question);
    const verdict = judge({ ...question, answer, aliases, wrong: [] }, text);
    player.tries++;
    if (verdict === "right") {
      player.miss = null;
      player.foundName = true;
      player.forName = namePoints(player.tries);
    } else {
      player.miss = { text, isClose: verdict === "close" };
      if (player.tries >= STEP_TRIES) player.foundName = false;
    }
    this.#endWhenAllAnswered();
  }

  #guess(player: Player, text: string): void {
    if (!this.#current || this.#current.choices) return;
    if (this.#current.step === "name") {
      this.#guessName(player, text, this.#current.question);
      return;
    }
    if (this.#current.question.source.kind === "geo") return;
    if (!this.#canAnswer(player)) return;
    const verdict = judge(this.#current.question, text);
    if (this.#settings.answers === "judged") {
      player.wrote = text;
      // Une proposition : l'hôte a le dernier mot.
      this.#answer(player, verdict === "right");
      return;
    }
    if (verdict === "right") {
      player.miss = null;
      this.#answer(player, true);
    } else {
      player.miss = { text, isClose: verdict === "close" };
      // Au buzzer, un seul essai, sauf si on y est presque.
      if (this.#settings.buzzer && verdict === "wrong") {
        this.#answer(player, false);
      }
    }
  }

  #double(player: Player): void {
    const { doubles } = this.#settings;
    const canDouble: boolean =
      (doubles !== "off" && this.#phase === "intro") ||
      (doubles === "any" && this.#canPlay(player));
    if (!canDouble || !player.hasDouble) return;
    player.hasDouble = false;
    player.isDoubling = true;
  }

  #hint(player: Player): void {
    if (!this.#settings.fifty || !player.hasHint) return;
    if (!this.#current || !this.#canAnswer(player)) return;
    const { answer, question, choices, out, step } = this.#current;
    if (step === "name" && question.source.kind === "geo") {
      if (player.foundName !== null) return;
      player.hasHint = false;
      player.letters = firstLetters(
        question.source.games?.[0] ?? placeNames(answer)[0] ?? "",
      );
      return;
    }
    // Sur deux réponses, en retirer une donnerait l'autre.
    if (question.source.kind === "geo" || choices?.length === 2) return;
    if (!choices) {
      player.hasHint = false;
      player.letters = firstLetters(answer);
      return;
    }
    const wrong: number[] = choices.flatMap((choice, index) =>
      choice === answer || out.includes(index) ? [] : [index],
    );
    // Toujours un piège de reste, donc rien à écarter s'il n'y en a plus qu'un.
    if (wrong.length < 2) return;
    player.hasHint = false;
    player.removed = shuffle(wrong).slice(0, Math.min(2, wrong.length - 1));
  }

  #react(player: Player, reaction: number): void {
    const now = performance.now();
    if (now - player.lastReaction < REACTION_GAP_MS) return;
    player.lastReaction = now;
    this.#host?.send({ type: "reaction", playerId: player.id, reaction });
  }

  #endWhenAllAnswered(): void {
    if (this.#phase !== "question") return;
    const here: Player[] = this.#players.filter(({ connection }) => connection);
    const isDone: boolean =
      here.length > 0 &&
      here.every((player) => this.#hasAnswered(player) || this.#isOut(player));
    // Quand tous les mauvais choix sont tentés, il ne reste que la réponse.
    const { out, choices } = this.#current ?? { out: [], choices: null };
    if (isDone || (choices && out.length >= choices.length - 1)) {
      this.#clock.shorten(ALL_ANSWERED_MS);
    }
  }

  /** Il n'a plus rien à faire à cette étape. */
  #hasAnswered({ isRight, foundName, hasKept }: Player): boolean {
    const step = this.#current?.step ?? null;
    if (step === "name") return foundName !== null;
    return step === "spot" ? hasKept : isRight !== null;
  }

  #kick(player: Player): void {
    // L'hôte qui se sort lui-même garde son écran.
    if (player !== this.#hostPlayer) {
      player.connection?.send({
        type: "problem",
        text: "L'hôte t'a sorti de la partie.",
        isFinal: true,
      });
    }
    this.#remove(player);
    this.#endWhenAllAnswered();
  }

  #remove(player: Player): void {
    this.#players = this.#players.filter((other) => other !== player);
    if (this.#hostPlayer === player) this.#hostPlayer = null;
    if (this.#buzzer === player) this.#resumeRound();
  }

  // --- Équipes

  /** Celle où il y a le moins de monde. Null si on joue chacun pour soi. */
  #smallestTeam(): number | null {
    const sizes: number[] = Array.from(
      { length: this.#settings.teams },
      (_, team) =>
        this.#players.filter((player) => player.team === team).length,
    );
    return sizes.length === 0 ? null : sizes.indexOf(Math.min(...sizes));
  }

  /** Après un changement du nombre d'équipes, sans déplacer ceux qui en ont une. */
  #fillTeams(): void {
    const { teams } = this.#settings;
    const isPlaced = ({ team }: Player): boolean =>
      team !== null && team < teams;
    const lost = this.#players.filter((player) => !isPlaced(player));
    for (const player of lost) player.team = null;
    for (const player of lost) player.team = this.#smallestTeam();
  }

  #shuffleTeams(): void {
    for (const player of this.#players) player.team = null;
    for (const player of shuffle(this.#players)) {
      player.team = this.#smallestTeam();
    }
  }

  // --- Vues

  #update(): void {
    const isEmpty: boolean =
      !this.#host && this.#players.every(({ connection }) => !connection);
    this.emptySince = isEmpty ? (this.emptySince ?? Date.now()) : null;
    const view: Omit<RoomView, "me"> = this.#view();
    this.#host?.send({
      type: "room",
      room: { ...view, me: this.#hostPlayer && this.#me(this.#hostPlayer) },
    });
    for (const player of this.#players) {
      if (player === this.#hostPlayer) continue;
      player.connection?.send({
        type: "room",
        room: { ...view, me: this.#me(player) },
      });
    }
  }

  /** Dans la langue de la partie. */
  #say(question: Question, text: string): string {
    return translate(question.words, this.#settings.language, text);
  }

  #prompt(question: Question): string {
    const { prompt, source, in: theme } = question;
    if (this.#current?.step === "name" && source.kind === "geo") {
      return this.#say(
        question,
        source.games ? "C'est quel jeu ?" : "C'est quoi, cet endroit ?",
      );
    }
    // Un quiz commence quand on lit la question.
    const isEarly = source.kind === "quiz" && this.#phase === "intro";
    return this.#say(question, (isEarly ? null : prompt) ?? theme.question);
  }

  #hints(question: Question): string[] {
    // Ceux d'un lieu parlent du lieu.
    if (this.#phase !== "question" || this.#current?.step === "name") return [];
    const { left, total } = this.#clock;
    // Le minuteur sonne parfois un peu en avance.
    const elapsed = (1 - left / total) * 100 + 0.5;
    return question.hints
      .filter(({ at }) => at <= elapsed)
      .map(({ text }) => this.#say(question, text));
  }

  #view(): Omit<RoomView, "me"> {
    const isOver: boolean =
      this.#phase === "reveal" ||
      this.#phase === "judging" ||
      this.#phase === "podium";
    return {
      code: this.code,
      phase: this.#phase,
      settings: this.#settings,
      round: this.#round,
      rounds: this.#settings.rounds,
      left: this.#clock.left,
      total: this.#clock.total,
      isPaused: this.#running.isPaused,
      players: this.#playerViews(isOver),
      teams: this.#teamViews(isOver),
      buzz: this.#buzzView(),
      question: this.#current && {
        theme: this.#look(this.#current.question),
        prompt: this.#prompt(this.#current.question),
        hints: this.#hints(this.#current.question),
        media: this.#current.media && `/api/media/${this.#current.media}`,
        start:
          this.#current.question.source.kind === "video"
            ? this.#current.question.source.start
            : 0,
        map: this.#mapView(isOver),
        step: this.#current.step,
        hasNext: this.#current.nextStep !== null,
        named: this.#named(this.#current),
        isBuzzed: this.#isBuzzed,
        // Pas avant l'heure, sinon on commence à chercher pendant l'intro.
        choices:
          (this.#phase === "question" && this.#current.isOpen) || isOver
            ? this.#current.choices
            : null,
        out: this.#current.out,
      },
      answer: isOver ? this.#answerView() : null,
      awards: this.#phase === "podium" ? this.#awards() : [],
    };
  }

  /** Le thème du haut seulement : « Foot » donnerait déjà un indice. */
  #look({ in: theme }: Question): ThemeLook {
    const { kind, color, isWhole } = theme;
    const [label = ""] = pathOf(theme, this.#settings.language);
    return { kind, color, isWhole, label };
  }

  #playerViews(isOver: boolean): PlayerView[] {
    return this.#players
      .toSorted((a, b) => b.score - a.score)
      .map((player, _, sorted): PlayerView => ({
        id: player.id,
        name: player.name,
        avatar: player.avatar,
        score: player.score,
        delta: isOver ? player.delta : 0,
        wrote: this.#phase === "judging" ? player.wrote : null,
        pin: isOver ? player.pin : null,
        streak: player.streak,
        // Le même rang à égalité.
        rank: sorted.findIndex(({ score }) => score === player.score) + 1,
        hasAnswered: this.#hasAnswered(player),
        wasRight: isOver && player.isRight === true,
        isDoubling: player.isDoubling,
        isConnected: player.connection !== null,
        team: player.team,
        isOut: this.#phase === "question" && this.#isOut(player),
      }));
  }

  /**
   * La moyenne des joueurs, pour qu'une équipe plus nombreuse ne soit pas avantagée. Au
   * buzzer un seul répond pour tous, donc c'est la somme.
   */
  #teamViews(isOver: boolean): TeamView[] {
    const { teams, buzzer } = this.#settings;
    const total = (players: Player[], key: "score" | "delta"): number => {
      const sum = players.reduce((sum, player) => sum + player[key], 0);
      return buzzer ? sum : Math.round(sum / Math.max(1, players.length));
    };
    return Array.from({ length: teams }, (_, team) => {
      const members = this.#players.filter((player) => player.team === team);
      return {
        team,
        score: total(members, "score"),
        delta: isOver ? total(members, "delta") : 0,
      };
    })
      .toSorted((a, b) => b.score - a.score)
      .map((view, _, sorted): TeamView => ({
        ...view,
        rank: sorted.findIndex(({ score }) => score === view.score) + 1,
      }));
  }

  #buzzView(): BuzzView | null {
    return (
      this.#buzzer && {
        playerId: this.#buzzer.id,
        left: this.#buzzClock.left,
        total: this.#buzzClock.total,
      }
    );
  }

  /** Le nom trouvé, ou pas, à l'étape d'avant. */
  #named({ step, nextStep, question, answer }: Round): string | null {
    const { source } = question;
    if (step !== "spot" || nextStep || source.kind !== "geo") return null;
    return source.games ? this.#say(question, source.mapName) : answer;
  }

  #mapView(isOver: boolean): MapView | null {
    const source = this.#current?.question.source;
    const step = this.#current?.step ?? null;
    // La carte aiderait trop à trouver le nom.
    if (source?.kind !== "geo" || (step === "name" && !isOver)) return null;
    // On ne dit pas encore lequel c'est.
    const isSecret = this.#current?.nextStep === "name" && !isOver;
    const { map, mapName, ratio } = source;
    return {
      url: `/api/maps/${map}`,
      name: isSecret
        ? ""
        : this.#current
          ? this.#say(this.#current.question, mapName)
          : mapName,
      ratio,
      tiles: this.#current?.tiles ?? null,
    };
  }

  #answerView(): AnswerView | null {
    if (!this.#current) return null;
    const { question, answer, choices } = this.#current;
    const { source } = question;
    const detail = detailOf(source);
    return {
      text: answer,
      detail: detail && this.#say(question, detail),
      choice: choices ? choices.indexOf(answer) : null,
      picks: (choices ?? []).map(
        (_, index) =>
          this.#players.filter(({ choice }) => choice === index).length,
      ),
      spot: source.kind === "geo" ? { x: source.x, y: source.y } : null,
    };
  }

  #alliesOf({ id, team }: Player): AllyView[] {
    if (team === null || this.#phase !== "question") return [];
    return this.#players
      .filter((other) => other.team === team && other.id !== id)
      .map(({ id, choice, wrote, miss, pin }): AllyView => ({
        id,
        choice,
        text: wrote ?? miss?.text ?? null,
        pin,
      }))
      .filter(({ choice, text, pin }) => choice !== null || text || pin);
  }

  #me(player: Player): MeView {
    return {
      id: player.id,
      choice: player.choice,
      miss: player.miss,
      wrote: player.wrote,
      pin: player.pin,
      distance: this.#phase === "reveal" ? player.distance : null,
      tries:
        this.#current?.step && this.#phase === "question"
          ? STEP_TRIES - player.tries
          : null,
      foundName: player.foundName,
      heat: player.heat,
      hasDouble: player.hasDouble && this.#settings.doubles !== "off",
      hasHint: player.hasHint && this.#settings.fifty,
      removed: player.removed,
      letters: player.letters,
      allies: this.#alliesOf(player),
    };
  }

  #awards(): Award[] {
    const awards: Award[] = [];
    const average = ({ rightMs, rightCount }: Player): number =>
      rightMs / rightCount;
    const fastest = this.#players
      .filter(({ rightCount }) => rightCount >= 2)
      .toSorted((a, b) => average(a) - average(b))[0];
    if (fastest) {
      const seconds: string = (average(fastest) / 1000).toFixed(1);
      awards.push({
        title: "Plus rapide que Google",
        text: "{{seconds}} s par bonne réponse",
        values: { seconds },
        playerId: fastest.id,
      });
    }
    const hottest = this.#players.toSorted(
      (a, b) => b.bestStreak - a.bestStreak,
    )[0];
    if (hottest && hottest.bestStreak >= 2) {
      awards.push({
        title: "En feu",
        text: "{{streak}} bonnes réponses de suite",
        values: { streak: hottest.bestStreak },
        playerId: hottest.id,
      });
    }
    const [lost, nextLost] = this.#players.toSorted(
      (a, b) => a.rightCount - b.rightCount,
    );
    if (
      lost &&
      nextLost &&
      this.#players.length >= 3 &&
      // Pas à égalité, ce serait injuste.
      lost.rightCount < nextLost.rightCount
    ) {
      awards.push({
        title: "Venu pour les chips",
        text: "{{count}} sur {{total}}",
        values: { count: lost.rightCount, total: this.#settings.rounds },
        playerId: lost.id,
      });
    }
    return awards;
  }
}

export type { HostMessage, Player, PlayerMessage };
