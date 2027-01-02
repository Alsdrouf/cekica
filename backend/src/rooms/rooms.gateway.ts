import { Inject, type OnModuleDestroy } from "@nestjs/common";
import { WebSocketGateway, type OnGatewayConnection } from "@nestjs/websockets";
import type { RawData, WebSocket } from "ws";

import type { Config } from "../config.js";
import type { ClientMessage, ServerMessage } from "../contract.js";
import { QuestionsService } from "../questions/questions.service.js";
import { CONFIG } from "../tokens.js";
import { parseMessage } from "./messages.js";
import type {
  Connection,
  HostMessage,
  Player,
  PlayerMessage,
  Room,
} from "./room.js";
import { RoomsService } from "./rooms.service.js";

/** Un téléphone qui s'éteint ne ferme pas sa connexion. */
const PING_EVERY_MS = 10_000;
const MESSAGES_PER_SECOND = 20;

type Seat =
  { role: "host"; room: Room } | { role: "player"; room: Room; player: Player };

@WebSocketGateway({ path: "/api/play", maxPayload: 256 * 1024 })
export class RoomsGateway implements OnGatewayConnection, OnModuleDestroy {
  readonly #rooms: RoomsService;
  readonly #questions: QuestionsService;
  readonly #config: Config;
  readonly #alive = new Map<WebSocket, boolean>();
  readonly #hosts = new Set<Connection>();
  readonly #pinging: NodeJS.Timeout = setInterval((): void => {
    this.#ping();
  }, PING_EVERY_MS);

  constructor(
    rooms: RoomsService,
    questions: QuestionsService,
    @Inject(CONFIG) config: Config,
  ) {
    this.#rooms = rooms;
    this.#questions = questions;
    this.#config = config;
    questions.onChange((): void => {
      for (const host of this.#hosts) {
        host.send({
          type: "catalog",
          themes: questions.themes,
          catalog: questions.catalog,
        });
      }
    });
  }

  handleConnection(socket: WebSocket): void {
    const connection: Connection = {
      send: (message: ServerMessage): void => {
        if (socket.readyState === socket.OPEN) {
          socket.send(JSON.stringify(message));
        }
      },
    };
    let seat: Seat | null = null;
    let budget: number = MESSAGES_PER_SECOND;
    let budgetFrom = Date.now();
    this.#alive.set(socket, true);

    socket.on("pong", (): void => {
      this.#alive.set(socket, true);
    });
    socket.on("message", (data: RawData): void => {
      if (Date.now() - budgetFrom > 1000) {
        budget = MESSAGES_PER_SECOND;
        budgetFrom = Date.now();
      }
      if (budget-- <= 0) return;
      const message = parseMessage((data as Buffer).toString("utf8"));
      if (!message) return;
      if (message.type === "host" || message.type === "join") {
        seat?.room.disconnect(connection);
        this.#hosts.delete(connection);
        seat = this.#sit(message, connection);
      } else if (seat) dispatch(seat, message);
    });
    socket.on("error", (): void => socket.terminate());
    socket.on("close", (): void => {
      this.#alive.delete(socket);
      this.#hosts.delete(connection);
      seat?.room.disconnect(connection);
    });
  }

  onModuleDestroy(): void {
    clearInterval(this.#pinging);
    for (const socket of this.#alive.keys()) socket.terminate();
  }

  #sit(
    message: Extract<ClientMessage, { type: "host" | "join" }>,
    connection: Connection,
  ): Seat | null {
    const refuse = (text: string): null => {
      connection.send({ type: "problem", text, isFinal: true });
      return null;
    };
    if (message.type === "host") {
      const room: Room | null =
        (message.key ? this.#rooms.findByHostKey(message.key) : undefined) ??
        this.#rooms.create();
      if (!room) return refuse("Trop de parties en cours. Réessaie plus tard.");
      connection.send({
        type: "hosting",
        key: room.hostKey,
        lan: this.#config.lanAddress,
        themes: this.#questions.themes,
        catalog: this.#questions.catalog,
      });
      room.connectHost(connection);
      this.#hosts.add(connection);
      return { role: "host", room };
    }
    const room: Room | undefined = this.#rooms.find(message.code);
    if (!room) return refuse("Aucune partie avec ce code.");
    const player: Player | string = room.connectPlayer(message, connection);
    return typeof player === "string"
      ? refuse(player)
      : { role: "player", room, player };
  }

  #ping(): void {
    for (const [socket, isAlive] of this.#alive) {
      if (!isAlive) {
        socket.terminate();
        continue;
      }
      this.#alive.set(socket, false);
      socket.ping();
    }
  }
}

/** Un objet, pour que TypeScript refuse d'en oublier un. */
const HOST_MESSAGES: Readonly<Record<HostMessage["type"], true>> = {
  settings: true,
  start: true,
  next: true,
  pause: true,
  lobby: true,
  kick: true,
  shuffle: true,
  verdict: true,
  play: true,
};

/** Les joueurs ne commandent pas. L'hôte joue s'il l'a demandé. */
function dispatch(seat: Seat, message: ClientMessage): void {
  const isForHost: boolean = message.type in HOST_MESSAGES;
  if (seat.role === "host") {
    if (isForHost) seat.room.fromHost(message as HostMessage);
    else seat.room.fromHostPlayer(message as PlayerMessage);
  } else if (!isForHost) {
    seat.room.fromPlayer(seat.player, message as PlayerMessage);
  }
}
