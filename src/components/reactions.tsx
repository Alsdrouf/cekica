"use client";

import { REACTIONS } from "@api/contract";
import type { ReactElement } from "react";

import classes from "@/components/game.module.css";
import { forgetReaction, useGame } from "@/lib/game-store";

/** Les emojis que les joueurs envoient, qui montent sur le grand écran. */
export function Reactions(): ReactElement {
  const reactions = useGame(({ reactions }) => reactions);
  const players = useGame(({ room }) => room?.players);
  return (
    <div className={classes["reactions"]} aria-hidden>
      {reactions.map(({ id, playerId, reaction }) => (
        <div
          key={id}
          // Réparties sans hasard, pour rester en place si la page se redessine.
          style={{ left: `${String(6 + ((id * 37) % 86))}%` }}
          onAnimationEnd={(): void => forgetReaction(id)}
        >
          {REACTIONS[reaction]}
          <span>{players?.find((player) => player.id === playerId)?.name}</span>
        </div>
      ))}
    </div>
  );
}
