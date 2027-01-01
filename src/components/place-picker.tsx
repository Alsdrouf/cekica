"use client";

import {
  ANSWER_LENGTH,
  type GeoPlace,
  type MapChoice,
  type QuestionSource,
} from "@api/contract";
import {
  Alert,
  Button,
  FileButton,
  Group,
  Select,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { useRef, useState, type ReactElement } from "react";
import { useTranslation } from "react-i18next";

import classes from "@/components/admin.module.css";
import { GameMap, Pin } from "@/components/game-map";
import { PhotoPicker } from "@/components/photo-picker";
import { errorText } from "@/lib/admin-api";
import { useMediaHome } from "@/lib/media-home";
import { shrinkPhoto } from "@/lib/shrink";

type Photo = Extract<QuestionSource, { kind: "image" }>;
type Place = Omit<GeoPlace, "x" | "y"> & { x: number | null; y: number | null };
const MAP_SIDE = 2400;

/** La hauteur d'une image divisée par sa largeur. */
async function readRatio(url: string): Promise<number> {
  const image = new Image();
  image.src = url;
  await image.decode().catch((): never => {
    throw new Error("La carte ne se charge pas. Réessaie.");
  });
  return image.naturalHeight / image.naturalWidth;
}

/** Une vue du jeu, une carte, et l'endroit exact dessus. */
export function PlacePicker({
  source,
  maps,
  onPick,
}: {
  source: QuestionSource | null;
  /** Celles des mods. */
  maps: MapChoice[];
  onPick: (source: QuestionSource | null, names?: string[]) => void;
}): ReactElement {
  const { t } = useTranslation();
  const home = useMediaHome();
  const isKnown = (map: string): boolean => maps.some(({ id }) => id === map);
  const mapUrl = (map: string): string => home.map(map, isKnown(map));
  const [photo, setPhoto] = useState<Photo | null>(() => {
    if (source?.kind !== "geo") return null;
    return "file" in source
      ? { kind: "image", file: source.file }
      : { kind: "image", url: source.url };
  });
  const [place, setPlace] = useState<Place | null>(() =>
    source?.kind === "geo" ? source : null,
  );
  const [isBusy, setIsBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const reset = useRef<() => void>(null);

  function change(
    nextPhoto: Photo | null,
    next: Place | null,
    names?: string[],
  ): void {
    setPhoto(nextPhoto);
    setPlace(next);
    if (
      !nextPhoto ||
      !next ||
      next.x === null ||
      next.y === null ||
      next.mapName.trim() === ""
    ) {
      onPick(null, names);
      return;
    }
    const { map, mapName, ratio, x, y } = next;
    const spot = { kind: "geo", map, mapName, ratio, x, y } as const;
    onPick(
      "file" in nextPhoto
        ? { ...spot, file: nextPhoto.file }
        : { ...spot, url: nextPhoto.url },
      names,
    );
  }

  async function open(find: () => Promise<[string, string]>): Promise<void> {
    setIsBusy(true);
    setProblem(null);
    try {
      const [map, mapName] = await find();
      const ratio = await readRatio(mapUrl(map));
      change(photo, { map, mapName, ratio, x: null, y: null });
    } catch (error) {
      setProblem(errorText(error));
    }
    reset.current?.();
    setIsBusy(false);
  }

  return (
    <Stack gap="md">
      <PhotoPicker
        source={photo}
        onPick={(next, names): void =>
          change(next?.kind === "image" ? next : null, place, names)
        }
      />
      <Group align="flex-end">
        <Select
          label={t("La carte")}
          size="md"
          flex={1}
          placeholder={isBusy ? t("Elle se charge…") : t("Choisis un jeu")}
          disabled={isBusy}
          data={[
            ...maps.map(({ id, name }) => ({ value: id, label: name })),
            ...(place && !isKnown(place.map)
              ? [{ value: place.map, label: t("Ma carte") }]
              : []),
          ]}
          value={place?.map ?? null}
          onChange={(next): void => {
            const map = maps.find(({ id }) => id === next);
            if (map) void open(() => Promise.resolve([map.id, map.name]));
          }}
        />
        <FileButton
          resetRef={reset}
          accept="image/*"
          onChange={(file): void => {
            if (!file) return;
            void open(async () => [
              await home.upload(await shrinkPhoto(file, MAP_SIDE)),
              file.name.replace(/\.[^.]+$/, "").slice(0, ANSWER_LENGTH),
            ]);
          }}
        >
          {(props) => (
            <Button {...props} size="md" variant="default" loading={isBusy}>
              {t("Envoyer ma carte")}
            </Button>
          )}
        </FileButton>
      </Group>
      {problem !== null && <Alert color="red">{problem}</Alert>}
      {place && !isKnown(place.map) && (
        <TextInput
          label={t("Le nom du jeu")}
          description={t("Les joueurs le voient au-dessus de la photo")}
          size="md"
          value={place.mapName}
          maxLength={ANSWER_LENGTH}
          onChange={(event): void =>
            change(photo, { ...place, mapName: event.currentTarget.value })
          }
        />
      )}
      {place && (
        <Stack gap={6}>
          <Text fw={600} size="sm">
            {t("Touche l'endroit de la photo")}
          </Text>
          <div className={classes["aim"]}>
            <GameMap
              key={place.map}
              map={{
                url: mapUrl(place.map),
                name: place.mapName,
                ratio: place.ratio,
                tiles: null,
              }}
              marks={
                place.x !== null && place.y !== null
                  ? [
                      {
                        id: "goal",
                        spot: { x: place.x, y: place.y },
                        content: <Pin color="var(--mantine-color-red-7)" />,
                      },
                    ]
                  : []
              }
              onPin={(spot): void => change(photo, { ...place, ...spot })}
            />
          </div>
        </Stack>
      )}
    </Stack>
  );
}
