"use client";

import type { RoomView } from "@api/contract";
import { useEffect, useRef, useState, type ReactElement } from "react";
import { useTranslation } from "react-i18next";

import { loadClip } from "@/lib/clip-loader";
import { timeLeft, useGame } from "@/lib/game-store";
import { useSound } from "@/lib/saved-switch";
import { unlockSound, useIsAudible } from "@/lib/sound";

/** Au-delà, on se recale sur le temps de la manche. */
const LAG_SECONDS = 1.5;

/** L'extrait vidéo. Il attend pendant une pause ou quand quelqu'un a la main. */
export function Clip({
  question: { media, start },
}: {
  question: NonNullable<RoomView["question"]>;
}): ReactElement {
  const { t } = useTranslation();
  const video = useRef<HTMLVideoElement>(null);
  const [address, setAddress] = useState<string | null>(null);
  const isMuted = useSound(({ isMuted }) => isMuted);
  const isAudible = useIsAudible(({ isAudible }) => isAudible);
  const isHeld = useGame(
    ({ room }) => !room || room.isPaused || room.buzz !== null,
  );

  useEffect((): (() => void) => {
    let isGone = false;
    loadClip(media).then(
      (next): void => {
        if (!isGone) setAddress(next);
      },
      (): void => undefined,
    );
    return (): void => {
      isGone = true;
    };
  }, [media]);

  useEffect((): void => {
    const element = video.current;
    if (!element || address === null) return;
    if (isHeld) {
      element.pause();
      return;
    }
    const { room } = useGame.getState();
    if (room?.phase === "question") {
      const wanted = start + (room.total - timeLeft()) / 1000;
      if (Math.abs(element.currentTime - wanted) > LAG_SECONDS) {
        element.currentTime = wanted;
      }
    } else if (element.currentTime < start) element.currentTime = start;
    element.muted = isMuted;
    element.play().catch((): void => {
      // Sans clic sur la page, le navigateur ne laisse passer que l'image.
      element.muted = true;
      element.play().catch((): void => undefined);
    });
  }, [address, isAudible, isHeld, isMuted, start]);

  return (
    // Un sous-titre donnerait la réponse, et il n'y en a pas.
    <video
      ref={video}
      src={address ?? undefined}
      playsInline
      preload="auto"
      aria-label={t("Extrait vidéo")}
      onClick={({ currentTarget }): void => {
        unlockSound();
        currentTarget.muted = isMuted;
      }}
    />
  );
}
