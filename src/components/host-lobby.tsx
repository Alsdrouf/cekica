"use client";

import {
  BUZZ_LOSS,
  countQuestions,
  sharesOf,
  APP_NAME,
  ALL_YEARS,
  hasOrigin,
  ORIGIN_LABELS,
  ORIGINS,
  CATEGORIES,
  KINDS,
  NAME_LENGTH,
  PIXEL_LEVELS,
  ROUND_COUNTS,
  ROUND_SECONDS,
  TEAM_COUNTS,
  TEAMS,
  type Origin,
  type Years,
  type PlayerView,
  type RoomView,
  type Settings,
  type Theme,
} from "@api/contract";
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Group,
  Paper,
  RangeSlider,
  SegmentedControl,
  SimpleGrid,
  Stack,
  Switch,
  Text,
  TextInput,
  Title,
  UnstyledButton,
} from "@mantine/core";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import {
  useEffect,
  useState,
  type ChangeEvent,
  type ReactElement,
  type SyntheticEvent,
} from "react";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";

import classes from "@/components/game.module.css";
import { PixelAvatar } from "@/components/pixel-avatar";
import { TeamPicker } from "@/components/player-game";
import { TeamBadge } from "@/components/team-badge";
import { changeSettings, send, useGame } from "@/lib/game-store";
import { useLanguage } from "@/lib/i18n";
import { randomAvatar, useProfile } from "@/lib/profile";
import { nameOf } from "@/lib/themes";

/** Un par PIXEL_LEVELS. */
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
  const { t } = useTranslation();
  const lan: string | null = useGame(({ lan }) => lan);
  const address = siteAddress(lan);
  return (
    <Paper withBorder p="lg">
      <Group justify="center" gap="xl" wrap="wrap">
        <Box bg="white" p={10} bdrs="md">
          <QRCodeSVG
            value={`${address}/?code=${code}`}
            size={168}
            title={t("QR code pour rejoindre")}
            style={{ display: "block" }}
          />
        </Box>
        <Stack gap={4}>
          <Text c="dimmed">{t("Scanne, ou va sur")}</Text>
          <Text fw={700} size="lg">
            {address.replace(/^https?:\/\//, "")}
          </Text>
          <Text c="dimmed" mt="sm">
            {t("et tape le code")}
          </Text>
          <div className={classes["code"]}>{code}</div>
          {isOnlyHere(address) && (
            <Text c="orange" size="sm" maw={260}>
              {t(
                "Cette adresse ne marche que sur cet ordinateur. Ouvre plutôt la page avec son adresse Wi-Fi.",
              )}
            </Text>
          )}
        </Stack>
      </Group>
    </Paper>
  );
}

function Crowd({ players }: { players: PlayerView[] }): ReactElement {
  const { t } = useTranslation();
  return (
    <div className={classes["players"]}>
      {players.map((player): ReactElement => (
        <UnstyledButton
          key={player.id}
          className={classes["player"] ?? ""}
          aria-label={t("Sortir {{name}}", { name: player.name })}
          title={t("Sortir ce joueur")}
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

/** L'hôte prend une place, sans téléphone. */
function HostSeat({ room }: { room: RoomView }): ReactElement {
  const { t } = useTranslation();
  const { name, avatar } = useProfile();
  const player = room.players.find(({ id }) => id === room.me?.id);
  if (player) {
    return (
      <Stack gap="sm" mt="lg">
        <Group justify="space-between">
          <Text fw={600}>
            {t("Tu joues aussi, sur cet écran : {{name}}", {
              name: player.name,
            })}
          </Text>
          <Button
            size="compact-md"
            variant="default"
            onClick={(): void => send({ type: "leave" })}
          >
            {t("Ne plus jouer")}
          </Button>
        </Group>
        {room.teams.length > 0 && <TeamPicker room={room} player={player} />}
      </Stack>
    );
  }
  return (
    <form
      onSubmit={(event: SyntheticEvent): void => {
        event.preventDefault();
        useGame.setState({ problem: null });
        send({ type: "play", name: name.trim(), avatar });
      }}
    >
      <Group mt="lg" align="flex-end" wrap="nowrap">
        <UnstyledButton
          className={classes["reroll"] ?? ""}
          aria-label={t("Changer de tête")}
          title={t("Changer de tête")}
          onClick={(): void => {
            useProfile.setState({ avatar: randomAvatar() });
          }}
        >
          <PixelAvatar seed={avatar} size={36} />
        </UnstyledButton>
        <TextInput
          label={t("Jouer aussi, sur cet écran")}
          placeholder={t("Ton pseudo")}
          value={name}
          maxLength={NAME_LENGTH}
          autoComplete="nickname"
          style={{ flex: 1 }}
          onChange={(event: ChangeEvent<HTMLInputElement>): void => {
            useProfile.setState({ name: event.currentTarget.value });
          }}
        />
        <Button type="submit" variant="light" disabled={name.trim() === ""}>
          {t("Je joue")}
        </Button>
      </Group>
    </form>
  );
}

function Players({ room }: { room: RoomView }): ReactElement {
  const { t } = useTranslation();
  const { players, settings } = room;
  const teams = TEAMS.slice(0, settings.teams);
  return (
    <Paper withBorder p="lg">
      <Title order={2} size="h3">
        {players.length === 0
          ? t("En attente des joueurs")
          : t("{{total}} dans la place", { total: players.length })}
      </Title>
      {players.length === 0 ? (
        <Text c="dimmed" mt="xs">
          {t(
            "Ils apparaissent ici dès qu'ils entrent le code. Tout le monde doit être sur le même Wi-Fi que cet écran.",
          )}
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
              {t("Mélanger les équipes")}
            </Button>
          )}
          <Text c="dimmed" size="sm" mt="sm">
            {teams.length > 0 &&
              `${t("Chacun peut changer d'équipe sur son téléphone.")} `}
            {t("Clique sur un joueur pour le sortir.")}
          </Text>
        </>
      )}
      <HostSeat room={room} />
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

const YEAR_PRESETS: readonly { label: string; years: Years }[] = [
  { label: "Avant 2000", years: [null, 1999] },
  { label: "Depuis 2000", years: [2000, null] },
  { label: "Toutes", years: ALL_YEARS },
];
/** Les rares questions plus vieilles vont avec cette année-là, au bout du curseur. */
const OLDEST = 1960;

/** Deux poignées : la première et la dernière année. */
function YearSlider({
  years: [from, to],
  oldest,
  newest,
  count,
  onChange,
}: {
  years: Years;
  oldest: number;
  newest: number;
  /** Combien de questions de ces années. */
  count: (years: Years) => number;
  onChange: (years: Years) => void;
}): ReactElement {
  const { t } = useTranslation();
  /** Pendant qu'on glisse, le serveur n'a pas à suivre. */
  const [moving, setMoving] = useState<[number, number] | null>(null);
  const min = Math.max(oldest, OLDEST);
  const inside = (year: number): number =>
    Math.min(newest, Math.max(min, year));
  const value = moving ?? [inside(from ?? min), inside(to ?? newest)];
  const toYears = ([first, last]: readonly [number, number]): Years => [
    first === min ? null : first,
    last === newest ? null : last,
  ];
  const [first, last] = value;
  const [since, until] = toYears(value);
  const title =
    since === null
      ? until === null
        ? t("Toutes les années")
        : t("Jusqu'à {{year}}", { year: last })
      : first === last
        ? String(first)
        : t("De {{from}} à {{until}}", { from: first, until: last });
  return (
    <div>
      <Group justify="space-between" gap="xs">
        <Text fw={700} size="lg">
          {title}
        </Text>
        <Text size="sm" c="dimmed">
          {t("{{total}} questions", { total: count(toYears(value)) })}
        </Text>
      </Group>
      <RangeSlider
        mt="sm"
        mb="xl"
        mx="xs"
        size="lg"
        min={min}
        max={newest}
        minRange={0}
        // Le titre au-dessus les suit déjà.
        label={null}
        thumbFromLabel={t("Première année")}
        thumbToLabel={t("Dernière année")}
        marks={Array.from(
          { length: Math.floor(newest / 10) - Math.ceil(min / 10) + 1 },
          (_, index) => {
            const year = (Math.ceil(min / 10) + index) * 10;
            return { value: year, label: String(year) };
          },
        )}
        value={value}
        onChange={setMoving}
        onChangeEnd={(next): void => {
          setMoving(null);
          onChange(toYears(next));
        }}
      />
    </div>
  );
}

/** Des étiquettes à cocher, avec le nombre de questions derrière chacune. */
function Tags<T extends string>({
  label,
  tags,
  chosen,
  color,
  onChange,
}: {
  label: string;
  tags: { value: T; label: string; count: number; share?: string }[];
  chosen: readonly T[];
  color?: string;
  onChange: (value: T, isChosen: boolean) => void;
}): ReactElement {
  return (
    <Group gap="xs" role="group" aria-label={label}>
      {tags.map(({ value, label, count, share }): ReactElement => (
        <Chip
          key={value}
          checked={chosen.includes(value)}
          disabled={count === 0}
          onChange={(isChosen): void => onChange(value, isChosen)}
          {...(color !== undefined && { color })}
        >
          {label}
          <span className={classes["count"]}>{count}</span>
          {share !== undefined && (
            <span className={classes["share"]}>{share}</span>
          )}
        </Chip>
      ))}
    </Group>
  );
}

function modeText(t: TFunction, { buzzer, teams, answers }: Settings): string {
  const parts: string[] = [
    buzzer
      ? teams > 0
        ? t(
            "Une erreur au buzzer coûte {{loss}} points et rend la main aux autres équipes.",
            { loss: BUZZ_LOSS },
          )
        : t(
            "Une erreur au buzzer coûte {{loss}} points et rend la main aux autres.",
            { loss: BUZZ_LOSS },
          )
      : t("Tout le monde répond en même temps, le plus vite possible."),
  ];
  if (answers === "judged") {
    parts.push(
      t(
        "Chacun écrit une seule réponse, et l'hôte valide ou refuse tout à la fin.",
      ),
    );
  }
  if (teams > 0) {
    parts.push(
      buzzer
        ? t("Le score d'une équipe est le total de ses joueurs.")
        : t(
            "Le score d'une équipe est la moyenne de ses joueurs, donc pas besoin d'être aussi nombreux.",
          ),
    );
  }
  return parts.join(" ");
}

/** Un nom, son nombre de questions, puis la part de la partie qu'il prendra. */
const Shared = ({
  label,
  count,
  share,
}: {
  label: string;
  count: string;
  share: string | undefined;
}): ReactElement => (
  <>
    {label}
    <span className={classes["count"]}>{count}</span>
    {share !== undefined && <span className={classes["share"]}>{share}</span>}
  </>
);

const BASE_MOD = "base";
const modOf = ({ id }: Theme): string => id.split("/")[0] ?? id;

function GameSettings({ settings }: { settings: Settings }): ReactElement {
  const catalog = useGame(({ catalog }) => catalog);
  const allThemes = useGame(({ themes }) => themes);
  const { themes, origins, years, buzzer, answers } = settings;
  const { t } = useTranslation();
  const { language } = useLanguage();
  // La partie se joue dans la langue du grand écran.
  useEffect((): void => {
    if (settings.language !== language) changeSettings({ language });
  }, [settings.language, language]);
  // Un thème coché peut être vide, comme « Fait maison » avant la première question.
  const hasOrigins = catalog.some(
    ({ theme, origin }) => origin !== null && themes.includes(theme),
  );
  const withOrigin = allThemes
    .filter(({ id, kind }) => hasOrigin(kind) && themes.includes(id))
    .map(({ id }) => id);
  // Rien à choisir quand il n'y a que des photos de stars.
  const dated = catalog.flatMap(({ theme, year }) =>
    year !== null && themes.includes(theme) ? [year] : [],
  );
  const oldest = Math.min(...dated);
  const newest = Math.max(...dated);

  /** S'il y a des lieux de jeux, ou de vrais lieux, au programme. */
  const hasPlaces = (inGame: boolean): boolean =>
    allThemes.some(
      ({ id, kind, isPlayable, isGame = false }) =>
        kind === "geo" &&
        isPlayable &&
        isGame === inGame &&
        themes.includes(id),
    );

  // Il faut toujours au moins un thème, une origine.
  function changeThemes(next: string[]): void {
    if (next.length > 0) changeSettings({ themes: next });
  }
  function changeOrigins(next: Origin[]): void {
    if (next.length > 0) changeSettings({ origins: next });
  }

  // « Fait maison » n'apparaît qu'une fois qu'il y a quelque chose dedans.
  const filled = new Set(catalog.map(({ theme }) => theme));
  const childrenOf = (parent: string): Theme[] =>
    allThemes.filter((theme) => theme.parent === parent);
  /** Ceux qui ont des questions, dans ce thème et dans tous ceux qu'il contient. */
  const inside = (theme: Theme): string[] => [
    ...(filled.has(theme.id) ? [theme.id] : []),
    ...childrenOf(theme.id).flatMap(inside),
  ];
  // Le mod d'abord, puis ses catégories, puis leurs thèmes.
  const topThemes = allThemes.filter(
    (theme) => theme.parent === null && inside(theme).length > 0,
  );
  const mods = [...new Set(topThemes.map(modOf))]
    .map((id) => ({
      id,
      roots: topThemes.filter((theme) => modOf(theme) === id),
    }))
    .map(({ id, roots }) => ({
      id,
      name:
        roots[0]?.modName ??
        (id === BASE_MOD || !roots[0] ? APP_NAME : nameOf(roots[0], language)),
      group: roots.flatMap(inside),
      categories: KINDS.map((kind) => {
        const mine = roots.filter((root) => root.kind === kind);
        return { kind, roots: mine, group: mine.flatMap(inside) };
      }).filter(({ roots }) => roots.length > 0),
    }));
  const shares = sharesOf(catalog, allThemes, settings);
  /** Rien quand le thème est décoché, ou vide avec ces réglages. */
  const shareText = (group: readonly string[]): string | undefined => {
    const share = group.reduce((sum, id) => sum + (shares.get(id) ?? 0), 0);
    if (share === 0) return undefined;
    const text = new Intl.NumberFormat(language, { style: "percent" }).format(
      Math.max(share, 0.01),
    );
    return share < 0.01 ? `< ${text}` : text;
  };
  const isOn = (group: readonly string[]): boolean =>
    group.some((theme) => themes.includes(theme));
  const countIn = (theme: string): number =>
    countQuestions(catalog, { themes: [theme], origins, years });

  /** Ce qu'il faut pour `Shared` : seulement ce qui est coché dedans. */
  const sizeOf = (
    group: readonly string[],
  ): { count: string; share: string | undefined } => ({
    count: new Intl.NumberFormat(language).format(
      countQuestions(catalog, {
        themes: group.filter((id) => themes.includes(id)),
        origins,
        years,
      }),
    ),
    share: shareText(group),
  });

  /** Tout le groupe d'un coup, ou plus rien. */
  function toggle(group: readonly string[]): void {
    const others = themes.filter((theme) => !group.includes(theme));
    changeThemes(isOn(group) ? others : [...others, ...group]);
  }

  /** Une case pour le thème, une étiquette par sous-thème, et ainsi de suite dedans. */
  function renderTheme(theme: Theme): ReactElement {
    const { id, color } = theme;
    const name = nameOf(theme, language);
    const children = childrenOf(id).filter((child) => inside(child).length > 0);
    const isDeep = (child: Theme): boolean =>
      childrenOf(child.id).some((other) => inside(other).length > 0);
    const tags = [
      ...(filled.has(id)
        ? [{ theme, label: children.length > 0 ? t("En vrac") : name }]
        : []),
      ...children
        .filter((child) => !isDeep(child))
        .map((child) => ({ theme: child, label: nameOf(child, language) })),
    ];
    return (
      <div key={id} className={classes["themes"]}>
        <Checkbox
          label={<Shared label={name} {...sizeOf(inside(theme))} />}
          color={color}
          checked={isOn(inside(theme))}
          onChange={(): void => toggle(inside(theme))}
        />
        <Tags
          label={name}
          color={color}
          tags={tags.map(({ theme, label }) => {
            const share = shareText([theme.id]);
            return {
              value: theme.id,
              label,
              count: countIn(theme.id),
              ...(share !== undefined && { share }),
            };
          })}
          chosen={themes}
          onChange={(id, isChosen): void =>
            changeThemes(
              isChosen
                ? [...themes, id]
                : themes.filter((other) => other !== id),
            )
          }
        />
        {children.some(isDeep) && (
          <div className={classes["subThemes"]}>
            {children.filter(isDeep).map(renderTheme)}
          </div>
        )}
      </div>
    );
  }

  return (
    <Paper withBorder p="lg">
      <Group justify="space-between">
        <Title order={2} size="h3">
          {t("Au programme")}
        </Title>
        <Button
          component={Link}
          href="/admin"
          // Le salon reste ouvert à côté.
          target="_blank"
          size="compact-md"
          variant="light"
        >
          {t("Ajouter mes questions")}
        </Button>
      </Group>
      <Text size="sm" c="dimmed" mt="xs">
        {t(
          "Le pourcentage est la part de la partie. Chaque thème a la sienne, qu'il soit petit ou gros : ses questions se la partagent.",
        )}
      </Text>
      <Stack gap="xl" mt="lg">
        {mods.map(({ id, name, group, categories }) => (
          <section key={id} aria-label={name}>
            <Switch
              size="lg"
              label={<Shared label={name} {...sizeOf(group)} />}
              checked={isOn(group)}
              classNames={{ label: classes["modName"] ?? "" }}
              onChange={(): void => toggle(group)}
            />
            {isOn(group) && (
              <Stack gap="sm" mt="sm">
                {categories.map(({ kind, roots, group }) => {
                  const { label, description } = CATEGORIES[kind];
                  const isOpen = isOn(group);
                  return (
                    <div
                      key={kind}
                      className={classes["category"]}
                      data-on={isOpen || undefined}
                    >
                      <Switch
                        size="md"
                        label={<Shared label={t(label)} {...sizeOf(group)} />}
                        description={t(description)}
                        checked={isOpen}
                        classNames={{ label: classes["categoryName"] ?? "" }}
                        onChange={(): void => toggle(group)}
                      />
                      {isOpen && (
                        <Stack gap="sm" mt="md">
                          {roots.map(renderTheme)}
                        </Stack>
                      )}
                    </div>
                  );
                })}
              </Stack>
            )}
          </section>
        ))}
      </Stack>

      {hasOrigins && (
        <>
          <Title order={3} size="h4" mt="xl">
            {t("Ça vient d'où ?")}
          </Title>
          <Group mt="sm" gap="md">
            <Tags
              label={t("Origines")}
              tags={ORIGINS.map((origin) => ({
                value: origin,
                label: t(ORIGIN_LABELS[origin]),
                count: countQuestions(catalog, {
                  themes: withOrigin,
                  origins: [origin],
                  years,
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
                    {t(label)}
                  </Button>
                ),
              )}
            </Group>
          </Group>
        </>
      )}

      {Math.max(oldest, OLDEST) < newest && (
        <>
          <Title order={3} size="h4" mt="xl">
            {t("Ça date de quand ?")}
          </Title>
          <Text size="sm" c="dimmed">
            {t("Pour les musiques et les jeux.")}
          </Text>
          <Stack mt="sm" gap="xs" maw={760}>
            <YearSlider
              years={years}
              oldest={oldest}
              newest={newest}
              count={(wanted) =>
                countQuestions(
                  catalog.filter(({ year }) => year !== null),
                  { themes, origins, years: wanted },
                )
              }
              onChange={(next): void => changeSettings({ years: next })}
            />
            <Group gap="xs">
              {YEAR_PRESETS.map(({ label, years: preset }): ReactElement => (
                <Button
                  key={label}
                  size="compact-sm"
                  variant="subtle"
                  disabled={preset.every((year, side) => year === years[side])}
                  onClick={(): void => changeSettings({ years: preset })}
                >
                  {t(label)}
                </Button>
              ))}
            </Group>
          </Stack>
        </>
      )}

      <Title order={3} size="h4" mt="xl">
        {t("Comment on joue ?")}
      </Title>
      <Group mt="sm" gap="xl" align="flex-start">
        <Choice
          label={t("Qui répond")}
          value={buzzer ? "buzzer" : "all"}
          data={[
            { value: "all", label: t("Tout le monde") },
            { value: "buzzer", label: t("Le premier qui buzze") },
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
          label={t("Équipes")}
          value={String(settings.teams)}
          data={TEAM_COUNTS.map((count) => ({
            value: String(count),
            label: count === 0 ? t("Chacun pour soi") : String(count),
          }))}
          onChange={(value): void => changeSettings({ teams: Number(value) })}
        />
      </Group>
      <Text size="sm" c="dimmed" mt="xs">
        {modeText(t, settings)}
      </Text>
      <Group mt="lg" gap="xl" align="flex-end">
        <Choice
          label={t("Manches")}
          value={String(settings.rounds)}
          data={asChoices(ROUND_COUNTS)}
          onChange={(value): void => changeSettings({ rounds: Number(value) })}
        />
        <Choice
          label={t("Temps par manche")}
          value={String(settings.seconds)}
          data={asChoices(ROUND_SECONDS, " s")}
          onChange={(value): void => changeSettings({ seconds: Number(value) })}
        />
        <Choice
          label={t("Pour répondre")}
          value={answers}
          data={[
            { value: "choices", label: t("4 choix") },
            { value: "typed", label: t("Au clavier") },
            { value: "judged", label: t("L'hôte corrige") },
          ]}
          onChange={(answers): void =>
            changeSettings({ answers, buzzer: buzzer && answers !== "judged" })
          }
        />
        {allThemes.some(
          ({ id, kind }) => kind === "image" && themes.includes(id),
        ) && (
          <Choice
            label={t("Pixelisation")}
            value={String(settings.pixels)}
            data={PIXEL_LEVELS.map((_, level) => ({
              value: String(level),
              label: t(PIXEL_LABELS[level] ?? ""),
            }))}
            onChange={(value): void =>
              changeSettings({ pixels: Number(value) })
            }
          />
        )}
        {hasPlaces(true) && (
          <Choice
            label={t("Cartes de jeux")}
            value={settings.geo}
            data={[
              { value: "name-spot", label: t("Le jeu, puis l'endroit") },
              { value: "spot-name", label: t("L'endroit, puis le jeu") },
              { value: "spot", label: t("Juste l'endroit") },
            ]}
            onChange={(geo): void => changeSettings({ geo })}
          />
        )}
        {hasPlaces(false) && (
          <Choice
            label={t("Vrais lieux")}
            value={settings.places}
            data={[
              { value: "spot", label: t("Juste l'endroit") },
              { value: "name-spot", label: t("Le nom, puis l'endroit") },
              { value: "spot-name", label: t("L'endroit, puis le nom") },
            ]}
            onChange={(places): void => changeSettings({ places })}
          />
        )}
        <Choice
          label={t("Quitte ou double")}
          value={settings.doubles}
          data={[
            { value: "off", label: t("Non") },
            { value: "intro", label: t("Entre les manches") },
            { value: "any", label: t("À tout moment") },
          ]}
          onChange={(doubles): void => changeSettings({ doubles })}
        />
        <Choice
          label={t("50/50, ou indice au clavier")}
          value={settings.fifty ? "on" : "off"}
          data={[
            { value: "off", label: t("Non") },
            { value: "on", label: t("Oui") },
          ]}
          onChange={(value): void => changeSettings({ fifty: value === "on" })}
        />
        <Choice
          label={t("Jouer à distance")}
          value={settings.onPhones ? "on" : "off"}
          data={[
            { value: "off", label: t("Non") },
            { value: "on", label: t("Image et son sur les téléphones") },
          ]}
          onChange={(value): void =>
            changeSettings({ onPhones: value === "on" })
          }
        />
      </Group>
    </Paper>
  );
}

export function HostLobby({ room }: { room: RoomView }): ReactElement {
  const { t } = useTranslation();
  const { players, settings, code } = room;
  const total = useGame(({ catalog }) => countQuestions(catalog, settings));
  const isShort = total < settings.rounds;
  let start = t("Lancer la partie ({{total}} questions possibles)", { total });
  if (isShort) {
    start = t("Seulement {{total}} questions pour {{rounds}} manches", {
      total,
      rounds: settings.rounds,
    });
  }
  const empty = TEAMS.slice(0, settings.teams).find(
    (_, team) => !players.some((player) => player.team === team),
  );
  if (empty)
    start = t("Il manque du monde chez les {{team}}", { team: t(empty.name) });
  if (players.length === 0) start = t("Il faut au moins un joueur");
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
