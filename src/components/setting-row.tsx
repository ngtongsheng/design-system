import type { ReactNode } from "react";
import { Stack } from "../layout/stack.tsx";
import "./setting-row.css";

type SettingRowProps = {
  label: string;
  /** Stands beside the name, such as an info mark. */
  info?: ReactNode;
  /** The control. */
  children: ReactNode;
};

/** A setting: its name at the left, its control at the right edge. */
export function SettingRow({ label, info, children }: SettingRowProps) {
  return (
    <Stack direction="row" gap={8} align="center" className="ds-setting-row">
      <Stack direction="row" gap={8} align="center" className="ds-setting-row-name">
        <span className="ds-setting-row-label">{label}</span>
        {info}
      </Stack>
      <Stack direction="row" gap={8} align="center" className="ds-setting-row-control">
        {children}
      </Stack>
    </Stack>
  );
}
