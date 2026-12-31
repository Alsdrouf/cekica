import { APP_NAME } from "@api/contract";
import { Group, Paper, Text } from "@mantine/core";
import type { ReactElement, ReactNode } from "react";

import { SettingsMenu } from "@/components/settings-menu";

type TopBarProps = {
  /** Où on en est, après le nom du site. */
  place?: ReactNode;
  children?: ReactNode;
};

/** La boîte en haut de chaque page. */
export function TopBar({ place, children }: TopBarProps): ReactElement {
  return (
    <Paper
      component="header"
      withBorder
      px={{ base: "sm", sm: "lg" }}
      py={{ base: "xs", sm: "sm" }}
    >
      <Group justify="space-between" gap="xs" wrap="nowrap">
        <Group gap="xs" wrap="nowrap" miw={0}>
          <Text fw={700}>{APP_NAME}</Text>
          {place !== undefined && (
            <>
              <Text c="dimmed" aria-hidden>
                /
              </Text>
              <Text c="dimmed" component="div" truncate>
                {place}
              </Text>
            </>
          )}
        </Group>
        <Group gap="xs" wrap="nowrap">
          {children}
          <SettingsMenu />
        </Group>
      </Group>
    </Paper>
  );
}
