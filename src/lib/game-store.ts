import type {
  CatalogEntry,
  ClientMessage,
  RoomView,
  Said,
  ServerMessage,
  Settings,
  Theme,
} from "@api/contract";
import { create } from "zustand";

type Hello = Extract<ClientMessage, { type: "host" | "join" }>;
type Role = "host" | "player";

export type Reaction = { id: number; playerId: string; reaction: number };

type GameState = {
  role: Role | null;
  room: RoomView | null;
  /** Quand la phase se termine, à l'horloge de cette page. */
  endsAt: number;
  /** Pareil, pour celui qui a buzzé. */
  buzzEndsAt: number;
  lan: string | null;
  /** Ce que l'hôte peut choisir. */
  themes: Theme[];
  catalog: CatalogEntry[];
  isOnline: boolean;
  problem: Said | null;
  reactions: Reaction[];
};

const START: GameState = {
  role: null,
  room: null,
  endsAt: 0,
  buzzEndsAt: 0,
  lan: null,
  themes: [],
  catalog: [],
  isOnline: false,
  problem: null,
  reactions: [],
};
const RETRY_MS = 1000;
/** Pour retrouver sa place après un rechargement. Chaque onglet a la sienne. */
const SEAT_STORAGE: Readonly<Record<Role, string>> = {
  host: "cekica:host",
  player: "cekica:player",
};

export const useGame = create<GameState>()((): GameState => START);

let socket: WebSocket | null = null;
let retry: ReturnType<typeof setTimeout> | undefined;
let reactionCount = 0;

const roleOf = (hello: Hello): Role =>
  hello.type === "host" ? "host" : "player";

function saveSeat(hello: Hello): void {
  sessionStorage.setItem(SEAT_STORAGE[roleOf(hello)], JSON.stringify(hello));
}

/** Ce qu'il faut redire au serveur pour retrouver sa place, s'il y en avait une. */
export function savedSeat(role: Role): Hello | null {
  try {
    return JSON.parse(
      sessionStorage.getItem(SEAT_STORAGE[role]) ?? "null",
    ) as Hello | null;
  } catch {
    return null;
  }
}

export function send(message: ClientMessage): void {
  if (socket?.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(message));
  }
}

/** Montré sans attendre le serveur : sinon, de deux clics rapides, le second annule le premier. */
export function changeSettings(part: Partial<Settings>): void {
  const { room } = useGame.getState();
  if (!room) return;
  const settings: Settings = { ...room.settings, ...part };
  useGame.setState({ room: { ...room, settings } });
  send({ type: "settings", settings });
}

function close(): void {
  clearTimeout(retry);
  const old = socket;
  // D'abord oublié, pour que sa fermeture n'en ouvre pas un autre.
  socket = null;
  old?.close();
}

/** Quitte pour de bon. */
export function leave(problem: Said | null = null): void {
  const { role } = useGame.getState();
  if (role === "player") send({ type: "leave" });
  if (role) sessionStorage.removeItem(SEAT_STORAGE[role]);
  close();
  useGame.setState({ ...START, problem });
}

export function connect(hello: Hello): void {
  close();
  const role = roleOf(hello);
  useGame.setState({ role, problem: null });
  const opened = new WebSocket(
    `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/api/play`,
  );
  socket = opened;
  let seat = hello;

  opened.onopen = (): void => {
    useGame.setState({ isOnline: true });
    send(seat);
  };
  opened.onclose = (): void => {
    if (socket !== opened) return;
    useGame.setState({ isOnline: false });
    retry = setTimeout((): void => connect(seat), RETRY_MS);
  };
  opened.onmessage = ({ data }: MessageEvent<string>): void => {
    if (socket !== opened) return;
    const message = JSON.parse(data) as ServerMessage;
    switch (message.type) {
      case "room":
        useGame.setState({
          room: message.room,
          endsAt: performance.now() + message.room.left,
          buzzEndsAt: performance.now() + (message.room.buzz?.left ?? 0),
        });
        break;
      case "hosting":
        seat = { type: "host", key: message.key };
        saveSeat(seat);
        useGame.setState({
          lan: message.lan,
          themes: message.themes,
          catalog: message.catalog,
        });
        break;
      case "catalog":
        useGame.setState({
          themes: message.themes,
          catalog: message.catalog,
        });
        break;
      case "joined":
        seat = { ...seat, key: message.key };
        saveSeat(seat);
        break;
      case "reaction":
        useGame.setState(({ reactions }) => ({
          reactions: [
            ...reactions.slice(-20),
            {
              id: ++reactionCount,
              playerId: message.playerId,
              reaction: message.reaction,
            },
          ],
        }));
        break;
      case "problem":
        if (message.isFinal) leave(message);
        else useGame.setState({ problem: message });
        break;
    }
  };
}

export function forgetReaction(id: number): void {
  useGame.setState(({ reactions }) => ({
    reactions: reactions.filter((reaction) => reaction.id !== id),
  }));
}

/** Millisecondes qui restent dans la phase. S'arrête quand quelqu'un buzze. */
export function timeLeft(): number {
  const { room, endsAt } = useGame.getState();
  if (!room) return 0;
  return room.isPaused || room.buzz
    ? room.left
    : Math.max(0, endsAt - performance.now());
}

/** Millisecondes qui restent à celui qui a buzzé. */
export function buzzLeft(): number {
  const { room, buzzEndsAt } = useGame.getState();
  if (!room?.buzz) return 0;
  return room.isPaused
    ? room.buzz.left
    : Math.max(0, buzzEndsAt - performance.now());
}
