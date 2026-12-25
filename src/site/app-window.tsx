import type { ReactNode } from "react";
import { Stack } from "../layout/stack.tsx";
import { Badge } from "./components/parts/badge.tsx";
import { Icon, type IconName } from "./icon.tsx";
import "./app-window.css";

export type Row = { name: string; state: "Done" | "Working" | "Failed" };

const badgeByState = { Done: "done", Working: "working", Failed: "failed" } as const;

function IconButton({ icon, label }: { icon: IconName; label: string }) {
  return (
    <button type="button" className="button button-small button-quiet button-icon" aria-label={label}>
      <Icon name={icon} size={16} />
    </button>
  );
}

/** A sample app window on a neutral ground. `actions` sits between the title and the rows. */
export function AppWindow({ rows, actions }: { rows: Row[]; actions?: ReactNode }) {
  return (
    <Stack direction="row" gap={24} align="center" className="stage app-ground">
      <Stack gap={16} className="app-window">
        <Stack direction="row" gap={8} align="center" className="app-title">
          <b>Items</b>
          <Stack as="span" direction="row" gap={8}>
            <IconButton icon="minimise" label="Minimise" />
            <IconButton icon="maximise" label="Maximise" />
            <IconButton icon="close" label="Close" />
          </Stack>
        </Stack>
        {actions}
        <Stack gap={8}>
          {rows.map(({ name, state }) => (
            <Stack key={name} direction="row" gap={8} align="center" className="app-row">
              <b>{name}</b>
              <Badge state={badgeByState[state]} fixed>
                {state}
              </Badge>
              <IconButton icon="trash" label="Delete" />
            </Stack>
          ))}
        </Stack>
      </Stack>
    </Stack>
  );
}
