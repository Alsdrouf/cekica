"use client";

import {
  TILE_SIZE,
  type MapTiles,
  type MapView,
  type Spot,
} from "@api/contract";
import { ActionIcon, Group } from "@mantine/core";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";

import classes from "@/components/game.module.css";

export type Mark = {
  id: string;
  spot: Spot;
  content: ReactNode;
  /** Le bon endroit, au-dessus des autres. */
  isMain?: boolean;
};

type View = { scale: number; x: number; y: number };
type Point = { x: number; y: number };

const WHOLE: View = { scale: 1, x: 0, y: 0 };
const MAX_SCALE = 8;
/** La largeur de l'image entière : au-delà, il faut les carrés. */
const WHOLE_WIDTH = 2400;
/** En dessous, un doigt qui bouge un peu pose quand même son point. */
const DRAG_PX = 8;

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

/**
 * Une carte qu'on déplace et qu'on agrandit, au doigt, à la molette ou avec les boutons.
 * Avec `onPin`, un appui y pose un point.
 */
export function GameMap({
  map: { url, name, ratio, tiles },
  marks,
  onPin,
}: {
  map: MapView;
  marks: readonly Mark[];
  onPin?: (spot: Spot) => void;
}): ReactElement {
  const { t } = useTranslation();
  const frame = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [view, setView] = useState<View>(WHOLE);
  const fingers = useRef(new Map<number, Point>());
  /** Combien les doigts ont bougé depuis qu'ils sont posés. */
  const moved = useRef(0);

  // La carte entière tient dans le cadre.
  const width = Math.min(size.width, size.height / ratio);
  const height = width * ratio;

  useEffect((): (() => void) | undefined => {
    const element = frame.current;
    if (!element) return undefined;
    const observer = new ResizeObserver((): void =>
      setSize({ width: element.clientWidth, height: element.clientHeight }),
    );
    observer.observe(element);
    return (): void => observer.disconnect();
  }, []);

  /** Garde la carte dans le cadre. */
  function settle({ scale, x, y }: View): View {
    const spareX = Math.max(0, (width * scale - size.width) / 2);
    const spareY = Math.max(0, (height * scale - size.height) / 2);
    return {
      scale,
      x: clamp(x, -spareX, spareX),
      y: clamp(y, -spareY, spareY),
    };
  }

  /** Agrandit autour d'un point du cadre, qui ne bouge pas. */
  function zoom(by: number, { x, y }: Point = middle()): void {
    const fromX = x - size.width / 2;
    const fromY = y - size.height / 2;
    setView((now) => {
      const scale = clamp(now.scale * by, 1, MAX_SCALE);
      const change = scale / now.scale;
      return settle({
        scale,
        x: fromX - (fromX - now.x) * change,
        y: fromY - (fromY - now.y) * change,
      });
    });
  }

  const middle = (): Point => ({ x: size.width / 2, y: size.height / 2 });

  function place({ clientX, clientY }: PointerEvent): Point {
    const box = frame.current?.getBoundingClientRect();
    return { x: clientX - (box?.left ?? 0), y: clientY - (box?.top ?? 0) };
  }

  function press(event: PointerEvent<HTMLDivElement>): void {
    event.currentTarget.setPointerCapture(event.pointerId);
    if (fingers.current.size === 0) moved.current = 0;
    fingers.current.set(event.pointerId, place(event));
  }

  function move(event: PointerEvent): void {
    const before = fingers.current.get(event.pointerId);
    if (!before) return;
    const now = place(event);
    moved.current += Math.hypot(now.x - before.x, now.y - before.y);
    const [other] = [...fingers.current]
      .filter(([id]) => id !== event.pointerId)
      .map(([, point]) => point);
    fingers.current.set(event.pointerId, now);
    if (other) {
      // Deux doigts qui s'écartent. Ce geste ne pose jamais de point.
      moved.current = Infinity;
      const gap = (point: Point): number =>
        Math.max(1, Math.hypot(point.x - other.x, point.y - other.y));
      zoom(gap(now) / gap(before), {
        x: (now.x + other.x) / 2,
        y: (now.y + other.y) / 2,
      });
      return;
    }
    if (moved.current < DRAG_PX) return;
    setView(({ scale, x, y }) =>
      settle({ scale, x: x + now.x - before.x, y: y + now.y - before.y }),
    );
  }

  function lift(event: PointerEvent): void {
    const wasDown = fingers.current.delete(event.pointerId);
    if (!wasDown || moved.current >= DRAG_PX || !onPin) return;
    const { x, y } = place(event);
    const spot: Spot = {
      x: (x - size.width / 2 - view.x) / (width * view.scale) + 0.5,
      y: (y - size.height / 2 - view.y) / (height * view.scale) + 0.5,
    };
    const isOnMap = [spot.x, spot.y].every((at) => at >= 0 && at <= 1);
    if (isOnMap) onPin(spot);
  }

  return (
    <div className={classes["map"]}>
      <div
        ref={frame}
        className={classes["mapFrame"]}
        data-aiming={onPin ? true : undefined}
        onPointerDown={press}
        onPointerMove={move}
        onPointerUp={lift}
        onPointerCancel={({ pointerId }): void => {
          fingers.current.delete(pointerId);
        }}
        onWheel={(event): void => {
          const box = event.currentTarget.getBoundingClientRect();
          zoom(1.0015 ** -event.deltaY, {
            x: event.clientX - box.left,
            y: event.clientY - box.top,
          });
        }}
      >
        <div
          className={classes["mapSheet"]}
          style={
            {
              width,
              height,
              transform: `translate(${String(view.x)}px, ${String(view.y)}px) scale(${String(view.scale)})`,
              "--scale": view.scale,
            } as CSSProperties
          }
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={url}
            alt={t("Carte : {{name}}", { name })}
            draggable={false}
          />
          {tiles &&
            width * view.scale * window.devicePixelRatio > WHOLE_WIDTH && (
              <Tiles
                tiles={tiles}
                // Le coin en haut à gauche du cadre, et sa taille, en part de la carte.
                left={0.5 - (size.width / 2 + view.x) / (width * view.scale)}
                top={0.5 - (size.height / 2 + view.y) / (height * view.scale)}
                across={size.width / (width * view.scale)}
                down={size.height / (height * view.scale)}
              />
            )}
          {marks.map(({ id, spot, content, isMain }) => (
            <div
              key={id}
              className={classes["mark"]}
              data-main={isMain || undefined}
              style={{
                left: `${String(spot.x * 100)}%`,
                top: `${String(spot.y * 100)}%`,
              }}
            >
              {content}
            </div>
          ))}
        </div>
      </div>
      <Group gap={6} className={classes["mapZoom"] ?? ""}>
        <ActionIcon
          size="lg"
          variant="default"
          aria-label={t("Reculer")}
          disabled={view.scale <= 1}
          onClick={(): void => zoom(1 / 1.8)}
        >
          −
        </ActionIcon>
        <ActionIcon
          size="lg"
          variant="default"
          aria-label={t("Agrandir")}
          disabled={view.scale >= MAX_SCALE}
          onClick={(): void => zoom(1.8)}
        >
          +
        </ActionIcon>
      </Group>
    </div>
  );
}

/** Les carrés visibles de la carte à sa taille d'origine, posés sur l'image entière. */
function Tiles({
  tiles: { url, width, height },
  left,
  top,
  across,
  down,
}: {
  tiles: MapTiles;
  left: number;
  top: number;
  across: number;
  down: number;
}): ReactElement {
  const range = (from: number, length: number, size: number): number[] => {
    const last = Math.ceil(size / TILE_SIZE) - 1;
    const first = Math.max(0, Math.floor((from * size) / TILE_SIZE));
    const end = Math.min(
      last,
      Math.floor(((from + length) * size) / TILE_SIZE),
    );
    return Array.from(
      { length: Math.max(0, end - first + 1) },
      (_, index) => first + index,
    );
  };
  const part = (pixels: number, size: number): string =>
    `${String((Math.min(pixels, size) / size) * 100)}%`;
  return (
    <>
      {range(top, down, height).flatMap((row) =>
        range(left, across, width).map((column) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={`${String(column)} ${String(row)}`}
            src={`${url}/${String(column)}/${String(row)}`}
            alt=""
            draggable={false}
            style={{
              position: "absolute",
              left: part(column * TILE_SIZE, width),
              top: part(row * TILE_SIZE, height),
              width: part(
                Math.min(TILE_SIZE, width - column * TILE_SIZE),
                width,
              ),
              height: part(
                Math.min(TILE_SIZE, height - row * TILE_SIZE),
                height,
              ),
            }}
          />
        )),
      )}
    </>
  );
}

/** Une punaise, dont la pointe touche l'endroit. */
export function Pin({ color }: { color: string }): ReactElement {
  return (
    <svg
      className={classes["pin"]}
      viewBox="0 0 24 32"
      width={27}
      height={36}
      aria-hidden
    >
      <path
        d="M12 31C7 22 2 18 2 11.500A10 10 0 0 1 22 11.500C22 18 17 22 12 31Z"
        fill={color}
        stroke="white"
        strokeWidth={2}
      />
      <circle cx={12} cy={11.5} r={3.8} fill="white" />
    </svg>
  );
}
