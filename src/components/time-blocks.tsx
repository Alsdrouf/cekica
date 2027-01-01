"use client";

import { useEffect, useState, type ReactElement } from "react";
import { useTranslation } from "react-i18next";

import classes from "@/components/game.module.css";
import { buzzLeft, timeLeft, useGame } from "@/lib/game-store";

const BLOCKS = 24;
const URGENT_SECONDS = { round: 5, buzz: 3 } as const;

/** Le temps qui reste, en carrés qui s'éteignent un par un. */
export function TimeBlocks({
  of = "round",
}: {
  /** Le temps de la manche, ou celui de qui a buzzé. */
  of?: "round" | "buzz";
}): ReactElement {
  const { t } = useTranslation();
  const read = of === "buzz" ? buzzLeft : timeLeft;
  const total = useGame(
    ({ room }) => (of === "buzz" ? room?.buzz?.total : room?.total) ?? 0,
  );
  const phase = useGame(({ room }) => room?.phase);
  const [left, setLeft] = useState<number>(read);

  useEffect((): (() => void) => {
    const timer = setInterval((): void => setLeft(read()), 100);
    return (): void => clearInterval(timer);
  }, [read]);

  const lit =
    phase === "question" && total > 0 ? Math.ceil((left / total) * BLOCKS) : 0;
  const seconds = Math.ceil(left / 1000);
  return (
    <div
      className={classes["time"]}
      role="timer"
      aria-label={t("{{seconds}} secondes", { seconds })}
      data-urgent={
        (phase === "question" && seconds <= URGENT_SECONDS[of]) || undefined
      }
    >
      {Array.from({ length: BLOCKS }, (_, index) => (
        <span key={index} data-lit={index < lit || undefined} />
      ))}
    </div>
  );
}
