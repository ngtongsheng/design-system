import type { ReactNode } from "react";
import { Badge } from "../components/badge.tsx";
import { Button } from "../components/button.tsx";
import { Stack } from "../layout/stack.tsx";
import "./app-window.css";

export type Row = { name: string; state: "Done" | "Working" | "Failed" };

const badgeByState = { Done: "done", Working: "working", Failed: "failed" } as const;

/** A sample app window on a neutral ground. `actions` sits between the title and the rows. */
export function AppWindow({ rows, actions }: { rows: Row[]; actions?: ReactNode }) {
  return (
    <Stack direction="row" gap={24} align="center" className="stage app-ground">
      <Stack gap={16} className="app-window">
        <Stack direction="row" gap={8} align="center" className="app-title">
          <b>Items</b>
          <Stack as="span" direction="row" gap={8}>
            <Button label="Minimise" icon="minimise" iconOnly size="small" tone="quiet" />
            <Button label="Maximise" icon="maximise" iconOnly size="small" tone="quiet" />
            <Button label="Close" icon="close" iconOnly size="small" tone="quiet" />
          </Stack>
        </Stack>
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
    </Stack>
  );
}
