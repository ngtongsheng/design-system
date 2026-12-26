import type { ReactNode } from "react";
import { Badge } from "../components/badge.tsx";
import { Button } from "../components/button.tsx";
import { Icon } from "../icons/icon.tsx";
import { AppShell, type WindowActions } from "../layout/app-shell.tsx";
import { Stack } from "../layout/stack.tsx";
import "./app-window.css";

export type Row = { name: string; state: "Done" | "Working" | "Failed" };

// A picture of a window: its buttons do nothing.
const windowActions = { minimise() {}, maximise() {}, close() {} };

const badgeByState = { Done: "done", Working: "working", Failed: "failed" } as const;

type AppWindowProps = {
  rows: Row[];
  /** Sits between the title and the rows. */
  actions?: ReactNode;
  /** Left out, the window buttons stand where the reader's system has them. */
  side?: WindowActions["side"];
};

/** A sample app window on a neutral ground. */
export function AppWindow({ rows, actions, side }: AppWindowProps) {
  return (
    <Stack direction="row" gap={24} align="center" className="stage app-ground">
      <AppShell
        name="Items"
        logo={<Icon name="grid" />}
        windowActions={{ ...windowActions, side }}
        className="app-window"
      >
        <Stack gap={16}>
          {actions}
          <Stack gap={8}>
            {rows.map(({ name, state }) => (
              <Stack key={name} direction="row" gap={8} align="center" className="app-row">
                <b>{name}</b>
                <Badge tone={badgeByState[state]} fixed>
                  {state}
                </Badge>
                <Button label="Delete" icon="trash" iconOnly size="small" tone="quiet" />
              </Stack>
            ))}
          </Stack>
        </Stack>
      </AppShell>
    </Stack>
  );
}
