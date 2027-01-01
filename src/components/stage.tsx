"use client";

import type { RoomView } from "@api/contract";
import { useEffect, useRef, type ReactElement } from "react";
import { useTranslation } from "react-i18next";

import { Clip } from "@/components/clip";
import classes from "@/components/game.module.css";
import { timeLeft, useGame } from "@/lib/game-store";
import { drawPixels, stepAt } from "@/lib/pixel-image";
import { readLevels } from "@/lib/sound";

const IMAGE_SIZE = 720;
/** Le temps que l'image devienne nette à la fin. */
const SHARPEN_MS = 700;
const COLUMNS = 24;
const ROWS = 10;

/** Renvoie de quoi arrêter. `draw` est appelé à chaque image de l'écran. */
function animate(draw: () => void): () => void {
  let frame: number = requestAnimationFrame(function next(): void {
    draw();
    frame = requestAnimationFrame(next);
  });
  return (): void => cancelAnimationFrame(frame);
}

function showImage(
  canvas: HTMLCanvasElement,
  url: string,
  isWhole: boolean,
): () => void {
  const image = new Image();
  let drawn: number | null | undefined;
  let revealedAt: number | null = null;
  image.src = url;
  return animate((): void => {
    const room: RoomView | null = useGame.getState().room;
    if (!room || !image.complete || image.naturalWidth === 0) return;
    if (drawn === undefined && isWhole) {
      const ratio = image.naturalWidth / image.naturalHeight;
      canvas.width = Math.round(IMAGE_SIZE * Math.max(1, ratio));
      canvas.height = Math.round(canvas.width / ratio);
      canvas.style.setProperty("--ratio", String(ratio));
    }
    let cells: number | null;
    if (room.phase === "question") {
      cells = stepAt(1 - timeLeft() / room.total, room.settings.pixels);
    } else {
      revealedAt ??= performance.now();
      const progress = (performance.now() - revealedAt) / SHARPEN_MS;
      cells = progress >= 1 ? null : Math.round(42 * 8 ** progress);
    }
    if (cells === drawn) return;
    drawn = cells;
    drawPixels(canvas, image, cells);
  });
}

/** Un égaliseur en carrés, qui suit la musique. */
function showLevels(canvas: HTMLCanvasElement): () => void {
  const context = canvas.getContext("2d");
  const levels = new Uint8Array(256);
  const heights: number[] = Array.from({ length: COLUMNS }, () => 0);
  const cell = canvas.width / COLUMNS;
  const color = getComputedStyle(canvas).color;
  return animate((): void => {
    if (!context) return;
    const isHeard: boolean = readLevels(levels);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = color;
    for (let column = 0; column < COLUMNS; column++) {
      // Plus de place aux graves, où se passe l'essentiel.
      const from: number = Math.floor(2 + 150 * (column / COLUMNS) ** 1.7);
      const level: number = isHeard
        ? ((levels[from] ?? 0) / 255) ** 1.8
        : 0.2 + 0.12 * Math.sin(performance.now() / 400 + column / 2);
      // Retombe doucement.
      const height = Math.max(level, (heights[column] ?? 0) - 0.02);
      heights[column] = height;
      const lit = Math.max(1, Math.round(height * ROWS));
      for (let row = 0; row < ROWS; row++) {
        context.globalAlpha = row < lit ? 1 : 0.1;
        context.fillRect(
          column * cell + 2,
          canvas.height - (row + 1) * cell + 2,
          cell - 4,
          cell - 4,
        );
      }
    }
  });
}

function Canvas({ question }: StageProps): ReactElement {
  const { t } = useTranslation();
  const canvas = useRef<HTMLCanvasElement>(null);
  const { media, theme } = question;
  const { kind, color, isWhole } = theme;

  useEffect((): (() => void) | undefined => {
    if (!canvas.current) return undefined;
    return kind === "image"
      ? showImage(canvas.current, media, isWhole)
      : showLevels(canvas.current);
  }, [kind, media, isWhole]);

  return (
    <canvas
      ref={canvas}
      data-kind={kind}
      width={IMAGE_SIZE}
      height={kind === "image" ? IMAGE_SIZE : (IMAGE_SIZE / COLUMNS) * ROWS}
      style={{ color: `var(--mantine-color-${color}-5)` }}
      role="img"
      aria-label={
        kind === "image" ? t("Image pixelisée") : t("Musique en cours")
      }
    />
  );
}

type StageProps = { question: NonNullable<RoomView["question"]> };

/** Ce qu'il faut reconnaître : une image, une musique, un extrait vidéo, ou la question d'un quiz. */
export function Stage({ question }: StageProps): ReactElement {
  const { media, theme, prompt } = question;
  const { kind } = theme;
  // Tout neuf à chaque manche, sinon la réponse d'avant reste affichée.
  return (
    <div className={classes["stage"]} key={media || prompt}>
      {kind === "quiz" ? (
        <p
          className={classes["quiz"]}
          style={{ borderColor: `var(--mantine-color-${theme.color}-5)` }}
        >
          {prompt}
        </p>
      ) : kind === "video" ? (
        <Clip question={question} />
      ) : kind === "geo" || kind === "real" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={media} alt={prompt} />
      ) : (
        <Canvas question={question} />
      )}
    </div>
  );
}
