import { BUZZ_LOSS, DOUBLE_LOSS } from "../contract.js";

const BASE = 500;
const SPEED = 500;
const STREAK_STEP = 50;
const STREAK_MAX = 5;

type Result = {
  isRight: boolean;
  /** Part du temps qui restait, de 0 à 1. */
  timeLeft: number;
  /** Bonnes réponses de suite, celle-ci comprise. */
  streak: number;
  isDoubling: boolean;
  isFinal: boolean;
  /** A pris la main, donc prive les autres de la réponse. */
  hasBuzzed: boolean;
  /** Sur une carte, la distance entre son point et le bon. */
  distance: number | null;
  /** Ce qu'il a gagné pour le jeu et pour l'endroit, quand il fallait les deux. */
  steps: number | null;
};

/** Pour le nom du jeu, au premier essai, au deuxième, au troisième. */
const GAME_POINTS = [500, 400, 300] as const;
/** Ce que vaut un point sur la carte selon l'essai. */
const SPOT_SHARES = [1, 0.8, 0.6] as const;

export const gamePoints = (tries: number): number =>
  GAME_POINTS[tries - 1] ?? 0;
export const spotPoints = (distance: number, tries: number): number =>
  Math.round((closeness(distance) / 2 / 10) * (SPOT_SHARES[tries - 1] ?? 0)) *
  10;

/** 1000 points pile dessus, 550 à un dixième de la carte, presque rien au-delà de la moitié. */
const closeness = (distance: number): number =>
  Math.round(100 * Math.exp(-6 * distance)) * 10;

/**
 * La moitié des points pour la réponse, l'autre pour la vitesse, plus la série. Sur une
 * carte, seule la distance compte.
 */
export function points({
  isRight,
  timeLeft,
  streak,
  isDoubling,
  isFinal,
  hasBuzzed,
  distance,
  steps,
}: Result): number {
  if (!isRight && steps !== null && !isDoubling) {
    return steps * (isFinal ? 2 : 1);
  }
  if (!isRight && distance !== null && !isDoubling) {
    return closeness(distance) * (isFinal ? 2 : 1);
  }
  if (!isRight) {
    return 0 - (isDoubling ? DOUBLE_LOSS : 0) - (hasBuzzed ? BUZZ_LOSS : 0);
  }
  const bonus = Math.min(streak - 1, STREAK_MAX) * STREAK_STEP;
  const sum =
    bonus +
    (steps ??
      (distance === null
        ? BASE + Math.round((SPEED * timeLeft) / 10) * 10
        : closeness(distance)));
  return sum * (isDoubling ? 2 : 1) * (isFinal ? 2 : 1);
}
