import { type CSSProperties, Fragment, type ReactNode } from "react";
import type { Hue } from "../../../components/hue.ts";
import { Grid } from "../../../layout/grid.tsx";
import { Stack } from "../../../layout/stack.tsx";
import "../../../components/hue.css";
import "./specimen.css";

type MatrixProps = {
  columns: string[];
  rows: { name: string; cells: ReactNode[] }[];
  align?: "center" | "start";
  /** Narrow columns in the middle, for icons. */
  compact?: boolean;
  gap?: 8 | 16;
};

/** States down, sizes or looks across. A narrow window drops the column names and stacks the cells. */
export function Matrix({ columns, rows, align = "center", compact = false, gap = 16 }: MatrixProps) {
  const count: CSSProperties & Record<"--columns", number> = { "--columns": columns.length };
  return (
    <Grid
      min={0}
      gap={gap}
      className="stage matrix"
      data-align={align}
      data-compact={compact || undefined}
      style={count}
    >
      <span className="matrix-head" />
      {columns.map((column) => (
        <small key={column} className="matrix-head">
          {column}
        </small>
      ))}
      {rows.map(({ name, cells }) => (
        <Fragment key={name}>
          <b>{name}</b>
          {cells.map((cell, index) => (
            <div key={columns[index]} className="matrix-cell">
              {cell}
            </div>
          ))}
        </Fragment>
      ))}
    </Grid>
  );
}

/** Two specimens side by side. */
export function Pair({ children }: { children: ReactNode }) {
  return (
    <Grid min={300} gap={16}>
      {children}
    </Grid>
  );
}

/** A named specimen of a pair. */
export function Sample({ name, gap = 8, children }: { name?: string; gap?: 8 | 16; children: ReactNode }) {
  return (
    <Stack gap={8} className="stage sample">
      {name && <small>{name}</small>}
      <Stack gap={gap} align="start">
        {children}
      </Stack>
    </Stack>
  );
}

/** Controls on a hue. */
export function OnHue({ hue, children }: { hue: Hue; children: ReactNode }) {
  return (
    <Stack direction="row" gap={8} align="center" className="stage" data-hue={hue}>
      {children}
    </Stack>
  );
}

/** A white group on a hue. */
export function Panel({ children }: { children: ReactNode }) {
  return (
    <Stack gap={8} className="panel">
      {children}
    </Stack>
  );
}

/** A name on the left, its control on the right. */
export function Row({ name, children }: { name: ReactNode; children?: ReactNode }) {
  return (
    <Stack direction="row" gap={8} align="center" className="row">
      <b>{name}</b>
      {children}
    </Stack>
  );
}
