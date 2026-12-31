import type { ReactElement } from "react";

const COLORS = [
  "red",
  "pink",
  "grape",
  "violet",
  "blue",
  "cyan",
  "teal",
  "green",
  "lime",
  "yellow",
  "orange",
] as const;
const SIZE = 8;

/** Toujours la même suite pour la même graine. */
function createRandom(seed: number): () => number {
  let state = seed | 0;
  return (): number => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 32;
  };
}

/** Une petite créature symétrique, comme dans Space Invaders. */
export function PixelAvatar({
  seed,
  size,
}: {
  seed: number;
  size: number | string;
}): ReactElement {
  const random = createRandom(seed);
  const color: string = COLORS[Math.floor(random() * COLORS.length)] ?? "blue";
  const cells: string[] = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE / 2; x++) {
      const isEye: boolean = y === 3 && x === 2;
      // Le milieu est plein, pour que ce soit un corps et pas des miettes.
      const isBody: boolean = x >= 2 && y >= 2 && y <= 5;
      const isOn = random() < (y === 0 || x === 0 ? 0.4 : 0.6);
      if (isEye || !(isBody || isOn)) continue;
      cells.push(
        `M${String(x)} ${String(y)}h1v1h-1z`,
        `M${String(SIZE - 1 - x)} ${String(y)}h1v1h-1z`,
      );
    }
  }
  return (
    <svg
      viewBox={`0 0 ${String(SIZE)} ${String(SIZE)}`}
      shapeRendering="crispEdges"
      style={{ width: size, height: size, flexShrink: 0, display: "block" }}
      aria-hidden
    >
      <path d="M2 3h1v1h-1zM5 3h1v1h-1z" fill="var(--mantine-color-text)" />
      <path
        d={cells.join("")}
        fill={`light-dark(var(--mantine-color-${color}-7), var(--mantine-color-${color}-5))`}
      />
    </svg>
  );
}
