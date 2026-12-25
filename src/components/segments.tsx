import { useId } from "react";
import { type IconSlot, PartIcon } from "../icons/part-icon.tsx";
import { Stack } from "../layout/stack.tsx";
import { Dots } from "./dots.tsx";
import "./segments.css";

export type SegmentOption<Id extends string | number = string> = { id: Id; label: string; icon?: IconSlot };

type SegmentsProps<Id extends string | number> = {
  label: string;
  options: readonly SegmentOption<Id>[];
  /** Undefined when none is chosen. */
  value: Id | undefined;
  onPick: (id: Id) => void;
  /** Options that cannot be picked; they stay, grey. */
  unavailable?: readonly Id[];
  size?: "small";
  /** Fits its labels instead of filling the width. */
  fit?: boolean;
  iconOnly?: boolean;
  /** The choice that has not landed yet. Nothing can be picked meanwhile. */
  busy?: Id;
  disabled?: boolean;
};

export function Segments<Id extends string | number>({
  label,
  options,
  value,
  onPick,
  unavailable,
  size,
  fit = false,
  iconOnly = false,
  busy,
  disabled = false,
}: SegmentsProps<Id>) {
  const group = useId();
  const small = size === "small";
  return (
    <Stack
      as="fieldset"
      direction="row"
      gap="segments"
      className="ds-segments"
      aria-label={label}
      aria-busy={busy === undefined ? undefined : true}
      data-small={small || undefined}
      data-fit={fit || undefined}
      data-disabled={disabled || undefined}
    >
      {options.map((option) => (
        <label key={option.id} className="ds-segment" title={iconOnly ? option.label : undefined}>
          <input
            type="radio"
            name={group}
            aria-label={option.label}
            checked={value === option.id}
            disabled={disabled || unavailable?.includes(option.id)}
            // The keyboard still reaches a busy control, so it is stopped here.
            onChange={() => {
              if (busy === undefined) onPick(option.id);
            }}
          />
          <span className="ds-segment-face">
            <Stack as="span" direction="row" gap={8} align="center" className="ds-segment-content">
              {option.icon && <PartIcon icon={option.icon} />}
              {!iconOnly && <span>{option.label}</span>}
            </Stack>
            {busy === option.id && (
              <span className="ds-segment-dots">
                <Dots count={small ? 1 : 2} tight />
              </span>
            )}
          </span>
        </label>
      ))}
    </Stack>
  );
}
