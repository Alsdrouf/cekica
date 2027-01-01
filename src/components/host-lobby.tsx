"use client";

import {
  BUZZ_LOSS,
  countQuestions,
  hasOrigin,
  isAllowed,
  kindOf,
  ORIGIN_LABELS,
  ORIGINS,
  CATEGORIES,
  KINDS,
  PACK_IDS,
  PACKS,
  PERIOD_LABELS,
  PERIODS,
  PIXEL_STARTS,
  ROUND_COUNTS,
  ROUND_SECONDS,
  TEAM_COUNTS,
  TEAMS,
  THEME_IDS,
  THEMES,
  type MediaKind,
  type Origin,
  type Period,
  type PackId,
  type PlayerView,
  type RoomView,
  type Settings,
  type ThemeId,
} from "@api/contract";
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Group,
  Paper,
  SegmentedControl,
  SimpleGrid,
  Stack,
  Switch,
  Text,
  Title,
  UnstyledButton,
} from "@mantine/core";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import type { ChangeEvent, ReactElement } from "react";

import classes from "@/components/game.module.css";
import { PixelAvatar } from "@/components/pixel-avatar";
import { TeamBadge } from "@/components/team-badge";
import { changeSettings, send, useGame } from "@/lib/game-store";

/** Un par PIXEL_STARTS. */
const PIXEL_LABELS = ["Légère", "Normale", "Forte", "Extrême"] as const;
const LOCAL_NAMES: readonly string[] = ["localhost", "127.0.0.1", "[::1]"];

const isOnlyHere = (address: string): boolean =>
  LOCAL_NAMES.includes(new URL(address).hostname);

/** Ce que les téléphones doivent ouvrir. « localhost » ne mène qu'à cette machine. */
function siteAddress(lan: string | null): string {
  const { hostname, origin, protocol, port } = location;
  return LOCAL_NAMES.includes(hostname) && lan !== null
    ? `${protocol}//${lan}${port && `:${port}`}`
    : origin;
}

function Invitation({ code }: { code: string }): ReactElement {
  const lan: string | null = useGame(({ lan }) => lan);
  const address = siteAddress(lan);
  return (
    <Paper withBorder p="lg">
      <Group justify="center" gap="xl" wrap="wrap">
        <Box bg="white" p={10} bdrs="md">
          <QRCodeSVG
            value={`${address}/?code=${code}`}
            size={168}
            title="QR code pour rejoindre"
            style={{ display: "block" }}
          />
        </Box>
        <Stack gap={4}>
          <Text c="dimmed">Scanne, ou va sur</Text>
          <Text fw={700} size="lg">
            {address.replace(/^https?:\/\//, "")}
          </Text>
          <Text c="dimmed" mt="sm">
            et tape le code
          </Text>
          <div className={classes["code"]}>{code}</div>
          {isOnlyHere(address) && (
            <Text c="orange" size="sm" maw={260}>
              Cette adresse ne marche que sur cet ordinateur. Ouvre plutôt la
              page avec son adresse Wi-Fi.
            </Text>
          )}
        </Stack>
      </Group>
    </Paper>
  );
}

function Crowd({ players }: { players: PlayerView[] }): ReactElement {
  return (
    <div className={classes["players"]}>
      {players.map((player): ReactElement => (
        <UnstyledButton
          key={player.id}
          className={classes["player"] ?? ""}
          aria-label={`Sortir ${player.name}`}
          title="Sortir ce joueur"
          onClick={(): void => send({ type: "kick", playerId: player.id })}
        >
          <PixelAvatar seed={player.avatar} size={56} />
          <Text fw={600} size="sm" truncate maw="100%">
            {player.name}
          </Text>
        </UnstyledButton>
      ))}
    </div>
  );
}

function Players({ room }: { room: RoomView }): ReactElement {
  const { players, settings } = room;
  const teams = TEAMS.slice(0, settings.teams);
  return (
    <Paper withBorder p="lg">
      <Title order={2} size="h3">
        {players.length === 0
          ? "En attente des joueurs"
          : `${String(players.length)} dans la place`}
      </Title>
      {players.length === 0 ? (
        <Text c="dimmed" mt="xs">
          Ils apparaissent ici dès qu&apos;ils entrent le code. Tout le monde
          doit être sur le même Wi-Fi que cet écran.
        </Text>
      ) : (
        <>
          {teams.length === 0 ? (
            <Crowd players={players} />
          ) : (
            <div className={classes["lobbyTeams"]}>
              {teams.map(({ name }, team) => (
                <div key={name}>
                  <TeamBadge team={team} />
                  <Crowd
                    players={players.filter((player) => player.team === team)}
                  />
                </div>
              ))}
            </div>
          )}
          {teams.length > 0 && (
            <Button
              size="compact-md"
              variant="default"
              mt="sm"
              onClick={(): void => send({ type: "shuffle" })}
            >
              Mélanger les équipes
            </Button>
          )}
          <Text c="dimmed" size="sm" mt="sm">
            {teams.length > 0 &&
              "Chacun peut changer d'équipe sur son téléphone. "}
            Clique sur un joueur pour le sortir.
          </Text>
        </>
      )}
    </Paper>
  );
}

function Choice<T extends string>({
  label,
  value,
  data,
  onChange,
}: {
  label: string;
  value: T;
  data: { value: T; label: string }[];
  onChange: (value: T) => void;
}): ReactElement {
  return (
    <Stack gap={6}>
      <Text fw={600} size="sm">
        {label}
      </Text>
      <SegmentedControl
        aria-label={label}
        value={value}
        data={data}
        onChange={(next): void => onChange(next)}
      />
    </Stack>
  );
}

const asChoices = (
  values: readonly number[],
  unit = "",
): { value: string; label: string }[] =>
  values.map((value) => ({
    value: String(value),
    label: `${String(value)}${unit}`,
  }));

const ORIGIN_PRESETS: readonly { label: string; origins: Origin[] }[] = [
  { label: "Que du français", origins: ["fr"] },
  { label: "Français et américain", origins: ["fr", "us"] },
  { label: "Tout", origins: [...ORIGINS] },
];

const hasSame = (a: readonly string[], b: readonly string[]): boolean =>
  a.length === b.length && a.every((value) => b.includes(value));

const PERIOD_PRESETS: readonly { label: string; periods: Period[] }[] = [
  { label: "Avant 2000", periods: [1970, 1980, 1990] },
  { label: "Depuis 2000", periods: [2000, 2010, 2020] },
  { label: "Toutes", periods: [...PERIODS] },
];

/** Des étiquettes à cocher, avec le nombre de questions derrière chacune. */
function Tags<T extends string>({
  label,
  tags,
  chosen,
  color,
  onChange,
}: {
  label: string;
  tags: { value: T; label: string; count: number }[];
  chosen: readonly T[];
  color?: string;
  onChange: (value: T, isChosen: boolean) => void;
}): ReactElement {
  return (
    <Group gap="xs" role="group" aria-label={label}>
      {tags.map(({ value, label, count }): ReactElement => (
        <Chip
          key={value}
          checked={chosen.includes(value)}
          disabled={count === 0}
          onChange={(isChosen): void => onChange(value, isChosen)}
          {...(color !== undefined && { color })}
        >
          {label}
          <span className={classes["count"]}>{count}</span>
        </Chip>
      ))}
    </Group>
  );
}

function modeText({ buzzer, teams, answers }: Settings): string {
  const parts: string[] = [
    buzzer
      ? `Une erreur au buzzer coûte ${String(BUZZ_LOSS)} points et rend la main aux ${teams > 0 ? "autres équipes" : "autres"}.`
      : "Tout le monde répond en même temps, le plus vite possible.",
  ];
  if (answers === "judged") {
    parts.push(
      "Chacun écrit une seule réponse, et l'hôte valide ou refuse tout à la fin.",
    );
  }
  if (teams > 0) {
    parts.push(
      buzzer
        ? "Le score d'une équipe est le total de ses joueurs."
        : "Le score d'une équipe est la moyenne de ses joueurs, donc pas besoin d'être aussi nombreux.",
    );
  }
  return parts.join(" ");
}

function GameSettings({ settings }: { settings: Settings }): ReactElement {
  const catalog = useGame(({ catalog }) => catalog);
  const { themes, origins, periods, buzzer, answers } = settings;
  // Un thème coché peut être vide, comme « Fait maison » avant la première question.
  const hasOrigins = catalog.some(
    ({ theme }) => hasOrigin(theme) && themes.includes(theme),
  );
  // Rien à choisir quand il n'y a que des photos de stars.
  const hasPeriods = catalog.some(
    ({ theme, period }) => period !== null && themes.includes(theme),
  );

  // Il faut toujours au moins un thème, une origine et une période.
  function changeThemes(next: ThemeId[]): void {
    if (next.length > 0) changeSettings({ themes: next });
  }
  function changeOrigins(next: Origin[]): void {
    if (next.length > 0) changeSettings({ origins: next });
  }
  function changePeriods(next: Period[]): void {
    if (next.length > 0) changeSettings({ periods: next });
  }

  // « Fait maison » n'apparaît qu'une fois qu'il y a quelque chose dedans.
  const themesOf = (pack: PackId): ThemeId[] =>
    THEME_IDS.filter(
      (theme) =>
        THEMES[theme].pack === pack &&
        countQuestions(catalog, {
          themes: [theme],
          origins: [...ORIGINS],
          periods: [...PERIODS],
        }) > 0,
    );
  const themesIn = (kind: MediaKind): ThemeId[] =>
    PACK_IDS.filter((pack) => PACKS[pack].kind === kind).flatMap(themesOf);
  const isOn = (group: readonly ThemeId[]): boolean =>
    group.some((theme) => themes.includes(theme));

  /** Tout le groupe d'un coup, ou plus rien. */
  function toggle(group: readonly ThemeId[]): void {
    const others = themes.filter((theme) => !group.includes(theme));
    changeThemes(isOn(group) ? others : [...others, ...group]);
  }

  return (
    <Paper withBorder p="lg">
      <Group justify="space-between">
        <Title order={2} size="h3">
          Au programme
        </Title>
        <Button
          component={Link}
          href="/admin"
          // Le salon reste ouvert à côté.
          target="_blank"
          size="compact-md"
          variant="light"
        >
          Ajouter mes questions
        </Button>
      </Group>
      <Stack gap="sm" mt="md">
        {KINDS.filter((kind) => themesIn(kind).length > 0).map((kind) => {
          const { label, description } = CATEGORIES[kind];
          const isOpen = isOn(themesIn(kind));
          return (
            <div
              key={kind}
              className={classes["category"]}
              data-on={isOpen || undefined}
            >
              <Switch
                size="md"
                label={label}
                description={description}
                checked={isOpen}
                classNames={{ label: classes["categoryName"] ?? "" }}
                onChange={(): void => toggle(themesIn(kind))}
              />
              {isOpen && (
                <Stack gap="sm" mt="md">
                  {PACK_IDS.filter(
                    (pack) =>
                      PACKS[pack].kind === kind && themesOf(pack).length > 0,
                  ).map((pack): ReactElement => (
                    <div key={pack} className={classes["themes"]}>
                      <Checkbox
                        label={PACKS[pack].label}
                        color={PACKS[pack].color}
                        checked={isOn(themesOf(pack))}
                        onChange={(): void => toggle(themesOf(pack))}
                      />
                      <Tags
                        label={PACKS[pack].label}
                        color={PACKS[pack].color}
                        tags={themesOf(pack).map((theme) => ({
                          value: theme,
                          label: THEMES[theme].label,
                          count: countQuestions(catalog, {
                            themes: [theme],
                            origins,
                            periods,
                          }),
                        }))}
                        chosen={themes}
                        onChange={(theme, isChosen): void =>
                          changeThemes(
                            isChosen
                              ? [...themes, theme]
                              : themes.filter((other) => other !== theme),
                          )
                        }
                      />
                    </div>
                  ))}
                </Stack>
              )}
            </div>
          );
        })}
      </Stack>

      {hasOrigins && (
        <>
          <Title order={3} size="h4" mt="xl">
            Ça vient d&apos;où ?
          </Title>
          <Group mt="sm" gap="md">
            <Tags
              label="Origines"
              tags={ORIGINS.map((origin) => ({
                value: origin,
                label: ORIGIN_LABELS[origin],
                count: countQuestions(catalog, {
                  themes: themes.filter(hasOrigin),
                  origins: [origin],
                  periods,
                }),
              }))}
              chosen={origins}
              onChange={(origin, isChosen): void =>
                changeOrigins(
                  isChosen
                    ? [...origins, origin]
                    : origins.filter((other) => other !== origin),
                )
              }
            />
            <Group gap="xs">
              {ORIGIN_PRESETS.map(
                ({ label, origins: preset }): ReactElement => (
                  <Button
                    key={label}
                    size="compact-sm"
                    variant="subtle"
                    disabled={hasSame(preset, origins)}
                    onClick={(): void => changeOrigins(preset)}
                  >
                    {label}
                  </Button>
                ),
              )}
            </Group>
          </Group>
        </>
      )}

      {hasPeriods && (
        <>
          <Title order={3} size="h4" mt="xl">
            Ça date de quand ?
          </Title>
          <Text size="sm" c="dimmed">
            Pour les musiques et les jeux.
          </Text>
          <Group mt="sm" gap="md">
            <Tags
              label="Périodes"
              tags={PERIODS.map((period) => ({
                value: String(period),
                label: PERIOD_LABELS[period],
                count: catalog
                  .filter(
                    (entry) =>
                      entry.period === period &&
                      isAllowed(entry, { themes, origins, periods: [period] }),
                  )
                  .reduce((sum, { count }) => sum + count, 0),
              }))}
              chosen={periods.map(String)}
              onChange={(value, isChosen): void =>
                changePeriods(
                  PERIODS.filter((period) =>
                    String(period) === value
                      ? isChosen
                      : periods.includes(period),
                  ),
                )
              }
            />
            <Group gap="xs">
              {PERIOD_PRESETS.map(
                ({ label, periods: preset }): ReactElement => (
                  <Button
                    key={label}
                    size="compact-sm"
                    variant="subtle"
                    disabled={hasSame(preset.map(String), periods.map(String))}
                    onClick={(): void => changePeriods(preset)}
                  >
                    {label}
                  </Button>
                ),
              )}
            </Group>
          </Group>
        </>
      )}

      <Title order={3} size="h4" mt="xl">
        Comment on joue ?
      </Title>
      <Group mt="sm" gap="xl" align="flex-start">
        <Choice
          label="Qui répond"
          value={buzzer ? "buzzer" : "all"}
          data={[
            { value: "all", label: "Tout le monde" },
            { value: "buzzer", label: "Le premier qui buzze" },
          ]}
          onChange={(value): void =>
            changeSettings({
              buzzer: value === "buzzer",
              // Au buzzer, il faut savoir tout de suite si c'est bon.
              answers:
                value === "buzzer" && answers === "judged" ? "typed" : answers,
            })
          }
        />
        <Choice
          label="Équipes"
          value={String(settings.teams)}
          data={TEAM_COUNTS.map((count) => ({
            value: String(count),
            label: count === 0 ? "Chacun pour soi" : String(count),
          }))}
          onChange={(value): void => changeSettings({ teams: Number(value) })}
        />
      </Group>
      <Text size="sm" c="dimmed" mt="xs">
        {modeText(settings)}
      </Text>
      <Group mt="lg" gap="xl" align="flex-end">
        <Choice
          label="Manches"
          value={String(settings.rounds)}
          data={asChoices(ROUND_COUNTS)}
          onChange={(value): void => changeSettings({ rounds: Number(value) })}
        />
        <Choice
          label="Temps par manche"
          value={String(settings.seconds)}
          data={asChoices(ROUND_SECONDS, " s")}
          onChange={(value): void => changeSettings({ seconds: Number(value) })}
        />
        <Choice
          label="Pour répondre"
          value={answers}
          data={[
            { value: "choices", label: "4 choix" },
            { value: "typed", label: "Au clavier" },
            { value: "judged", label: "L'hôte corrige" },
          ]}
          onChange={(answers): void =>
            changeSettings({ answers, buzzer: buzzer && answers !== "judged" })
          }
        />
        {themes.some((theme) => kindOf(theme) === "image") && (
          <Choice
            label="Pixelisation au départ"
            value={String(settings.pixels)}
            data={PIXEL_STARTS.map((cells, index) => ({
              value: String(cells),
              label: PIXEL_LABELS[index] ?? "",
            }))}
            onChange={(value): void =>
              changeSettings({ pixels: Number(value) })
            }
          />
        )}
        <Switch
          size="md"
          label="Jouer à distance"
          description="Image et son aussi sur les téléphones"
          checked={settings.onPhones}
          onChange={(event: ChangeEvent<HTMLInputElement>): void =>
            changeSettings({ onPhones: event.currentTarget.checked })
          }
        />
      </Group>
    </Paper>
  );
}

export function HostLobby({ room }: { room: RoomView }): ReactElement {
  const { players, settings, code } = room;
  const total = useGame(({ catalog }) => countQuestions(catalog, settings));
  const isShort = total < settings.rounds;
  let start = `Lancer la partie (${String(total)} questions possibles)`;
  if (isShort) {
    start = `Seulement ${String(total)} questions pour ${String(settings.rounds)} manches`;
  }
  const empty = TEAMS.slice(0, settings.teams).find(
    (_, team) => !players.some((player) => player.team === team),
  );
  if (empty) start = `Il manque du monde chez les ${empty.name}`;
  if (players.length === 0) start = "Il faut au moins un joueur";
  return (
    <>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
        <Invitation code={code} />
        <Players room={room} />
      </SimpleGrid>
      <GameSettings settings={settings} />
      <Button
        size="xl"
        fullWidth
        disabled={players.length === 0 || isShort || empty !== undefined}
        onClick={(): void => send({ type: "start" })}
      >
        {start}
      </Button>
    </>
  );
}
