import { Text } from "@mantine/core";
import type { ReactElement } from "react";

import classes from "@/components/game.module.css";

/** Ceux du mod, le dernier arrivé en bas. */
export function Hints({ hints }: { hints: string[] }): ReactElement | null {
  if (hints.length === 0) return null;
  return (
    <div className={classes["hints"]} role="status">
      {hints.map((hint, index) => (
        <Text key={index} ta="center" fw={600}>
          {hint}
        </Text>
      ))}
    </div>
  );
}
