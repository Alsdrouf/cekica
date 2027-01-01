import { TEAMS } from "@api/contract";
import { Badge } from "@mantine/core";
import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";

export const teamName = (team: number): string => TEAMS[team]?.name ?? "";

/** Une couleur de Mantine. */
export const teamColor = (team: number): string => TEAMS[team]?.color ?? "gray";

export function TeamBadge({
  team,
  size = "md",
}: {
  team: number;
  size?: "sm" | "md" | "xl";
}): ReactElement {
  const { t } = useTranslation();
  return (
    <Badge color={teamColor(team)} size={size} radius="sm" tt="none">
      {t(teamName(team))}
    </Badge>
  );
}
