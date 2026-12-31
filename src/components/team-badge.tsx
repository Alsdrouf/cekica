import { TEAMS } from "@api/contract";
import { Badge } from "@mantine/core";
import type { ReactElement } from "react";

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
  return (
    <Badge color={teamColor(team)} size={size} radius="sm" tt="none">
      {teamName(team)}
    </Badge>
  );
}
