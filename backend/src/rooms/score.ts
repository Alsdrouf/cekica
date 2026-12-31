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
};

/** La moitié des points pour la réponse, l'autre pour la vitesse, plus la série. */
export function points({
  isRight,
  timeLeft,
  streak,
  isDoubling,
  isFinal,
  hasBuzzed,
}: Result): number {
  if (!isRight) {
    return 0 - (isDoubling ? DOUBLE_LOSS : 0) - (hasBuzzed ? BUZZ_LOSS : 0);
  }
  const bonus = Math.min(streak - 1, STREAK_MAX) * STREAK_STEP;
  const sum = BASE + Math.round((SPEED * timeLeft) / 10) * 10 + bonus;
  return sum * (isDoubling ? 2 : 1) * (isFinal ? 2 : 1);
}
