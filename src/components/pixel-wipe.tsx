import type { ReactElement } from "react";

import classes from "@/components/game.module.css";

const COLUMNS = 16;
const ROWS = 9;

/** Des carrés qui recouvrent la boîte dans le désordre, entre deux manches. */
export function PixelWipe({ color }: { color: string }): ReactElement {
  return (
    <div className={classes["wipe"]} aria-hidden>
      {Array.from({ length: COLUMNS * ROWS }, (_, index) => (
        <span
          key={index}
          style={{
            backgroundColor: `var(--mantine-color-${color}-6)`,
            animationDelay: `${String((index * 7919) % 450)}ms`,
          }}
        />
      ))}
    </div>
  );
}
