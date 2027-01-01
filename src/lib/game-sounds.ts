import { PACKS, type RoomView } from "@api/contract";

import { forgetClip, loadClip } from "@/lib/clip-loader";
import { timeLeft, useGame } from "@/lib/game-store";
import {
  holdMusic,
  holdSound,
  loadMusic,
  playMusic,
  sounds,
  stopMusic,
} from "@/lib/sound";

const URGENT_SECONDS = 5;

function vibrate(pattern: number | number[]): void {
  // Absent des iPhone.
  if ("vibrate" in navigator) navigator.vibrate(pattern);
}

/** Lance la musique et les bruitages quand la partie avance. Renvoie de quoi arrêter. */
export function followGame(role: "host" | "player"): () => void {
  let lastSecond = 0;

  function change(room: RoomView, before: RoomView | null): void {
    const { phase, question } = room;
    // Les téléphones se taisent, sauf quand on joue à distance.
    const music =
      question &&
      PACKS[question.pack].kind === "audio" &&
      (role === "host" || room.settings.onPhones)
        ? question.media
        : null;
    if (phase === "intro" || phase === "podium" || phase === "lobby") {
      stopMusic();
    }
    if (phase === "intro" && music !== null) {
      loadMusic(music).catch((): void => undefined);
    }
    // L'extrait doit être là quand la manche commence.
    if (question && PACKS[question.pack].kind === "video") {
      if (role === "host" || room.settings.onPhones) {
        loadClip(question.media).catch((): void => undefined);
      }
    } else forgetClip();
    if (music !== null && phase === "judging") {
      playMusic(music, 0).catch((): void => undefined);
    } else if (phase === "judging") stopMusic();
    // Aussi au moment de la réponse, pour qui recharge la page à ce moment-là.
    if (music !== null && (phase === "question" || before === null)) {
      if (phase === "question" || phase === "reveal") {
        const elapsed = (room.total - timeLeft()) / 1000;
        playMusic(music, elapsed).catch((): void => undefined);
      }
    }
    if (role === "host") {
      if (phase === "intro") sounds.intro();
      if (phase === "reveal") sounds.reveal();
      if (phase === "podium") sounds.podium();
      return;
    }
    if (phase === "question") vibrate(40);
    if (phase === "reveal") {
      const me = room.players.find(({ id }) => id === room.me?.id);
      vibrate(me?.wasRight ? [60, 60, 60] : 250);
    }
  }

  const unsubscribe: () => void = useGame.subscribe(
    ({ room }, { room: before }): void => {
      if (room === before) return;
      if (!room) {
        holdMusic(false);
        stopMusic();
        forgetClip();
        return;
      }
      if (room.isPaused !== (before?.isPaused ?? false)) {
        holdSound(room.isPaused);
      }
      if ((room.buzz !== null) !== (before ? before.buzz !== null : false)) {
        holdMusic(room.buzz !== null);
        if (role === "host" && room.buzz) sounds.buzz();
        // La main vient de passer, et c'était raté.
        if (role === "host" && !room.buzz && room.phase === "question") {
          sounds.wrong();
        }
        if (role === "player" && room.buzz?.playerId === room.me?.id) {
          vibrate(120);
        }
      }
      if (room.phase !== before?.phase || room.round !== before.round) {
        change(room, before);
      } else if (role === "host") {
        const answered = ({ players }: RoomView): number =>
          players.filter(({ hasAnswered }) => hasAnswered).length;
        if (room.players.length > before.players.length) sounds.join();
        else if (
          !room.question?.isBuzzed &&
          answered(room) > answered(before)
        ) {
          sounds.answer();
        }
      }
    },
  );
  const ticking = setInterval((): void => {
    const room = useGame.getState().room;
    if (role !== "host" || room?.phase !== "question") return;
    if (room.isPaused || room.buzz) return;
    const second = Math.ceil(timeLeft() / 1000);
    if (second === lastSecond) return;
    lastSecond = second;
    if (second > 0 && second <= URGENT_SECONDS) sounds.tick();
  }, 100);
  return (): void => {
    unsubscribe();
    clearInterval(ticking);
    stopMusic();
  };
}
