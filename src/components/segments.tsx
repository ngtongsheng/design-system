import { useId } from "react";
import { Icon, type IconName } from "../icons/icon.tsx";
import { Stack } from "../layout/stack.tsx";
import { Dots } from "./dots.tsx";
import "./segments.css";

export type Choice = { name: string; icon?: IconName };

type SegmentsProps = {
  label: string;
  choices: Choice[];
  /** Pass `chosen` with `onChoose`, or only `defaultChosen`. */
  chosen?: string;
  defaultChosen?: string;
  onChoose?: (name: string) => void;
  small?: boolean;
  /** Fits its labels instead of filling the width. */
  fit?: boolean;
  iconOnly?: boolean;
  /** The choice that has not landed yet. */
  busy?: string;
  disabled?: boolean;
};

export function Segments({
  label,
  choices,
  chosen,
  defaultChosen,
  onChoose,
  small = false,
  fit = false,
  iconOnly = false,
  busy,
  disabled = false,
}: SegmentsProps) {
  const group = useId();
  return (
    <Stack
      as="fieldset"
      direction="row"
      gap="segments"
      className="ds-segments"
      aria-label={label}
      aria-busy={busy ? true : undefined}
      data-small={small || undefined}
      data-fit={fit || undefined}
    >
      {choices.map(({ name, icon }) => (
        <label key={name} className="ds-segment" title={iconOnly ? name : undefined}>
          <input
            type="radio"
            name={group}
            aria-label={name}
            checked={onChoose ? chosen === name : undefined}
            defaultChecked={onChoose ? undefined : defaultChosen === name}
            disabled={disabled}
            onChange={onChoose && (() => onChoose(name))}
          />
          <span className="ds-segment-face">
            <Stack as="span" direction="row" gap={8} align="center" className="ds-segment-content">
              {icon && <Icon name={icon} size={16} />}
              {!iconOnly && <span>{name}</span>}
            </Stack>
            {busy === name && (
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
