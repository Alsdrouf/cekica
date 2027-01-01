"use client";

import type { RoomView } from "@api/contract";
import { Text, Title } from "@mantine/core";
import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";

import classes from "@/components/game.module.css";
import { PixelAvatar } from "@/components/pixel-avatar";
import { TeamBadge } from "@/components/team-badge";
import { TimeBlocks } from "@/components/time-blocks";

/** Qui a la main, par-dessus l'image : elle attend, et les autres ne la voient plus. */
export function Buzzed({ room }: { room: RoomView }): ReactElement | null {
  const { t } = useTranslation();
  const player = room.players.find(({ id }) => id === room.buzz?.playerId);
  if (!player) return null;
  return (
    <div className={classes["buzzed"]} role="status">
      <PixelAvatar seed={player.avatar} size="clamp(72px, 18vh, 180px)" />
      <Title order={2} className={classes["question"] ?? ""}>
        {t("{{name}} a buzzé !", { name: player.name })}
      </Title>
      {player.team !== null && <TeamBadge team={player.team} size="xl" />}
      <Text size="lg" c="dimmed">
        {room.settings.answers === "choices"
          ? t("Une seule réponse, vite.")
          : t("Un seul essai, vite.")}
      </Text>
      <div className={classes["buzzedTime"]}>
        <TimeBlocks of="buzz" />
      </div>
    </div>
  );
}
