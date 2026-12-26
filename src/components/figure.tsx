import { Stack } from "../layout/stack.tsx";
import "./figure.css";

type FigureProps = {
  value: string;
  /** A unit or a fact, on the baseline of the value. */
  note?: string;
  /** Makes the value a heading of this level. */
  level?: 2 | 3;
};

/** A large value, such as the one number of a card. */
export function Figure({ value, note, level }: FigureProps) {
  const Value = level ? (`h${level}` as const) : "span";
  return (
    <Stack direction="row" gap={8} align="baseline" className="ds-figure">
      <Value className="ds-figure-value" title={value}>
        {value}
      </Value>
      {note && <span className="ds-figure-note">{note}</span>}
    </Stack>
  );
}
