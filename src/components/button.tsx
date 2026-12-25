import type { ComponentProps } from "react";
import { Icon, type IconName } from "../icons/icon.tsx";
import { Stack } from "../layout/stack.tsx";
import { Dots } from "./dots.tsx";
import "./button.css";

export type ButtonTone = "black" | "quiet" | "danger" | "white";

type ButtonProps = Omit<ComponentProps<"button">, "children"> & {
  label: string;
  tone?: ButtonTone;
  small?: boolean;
  /** Fills the width it is given. */
  wide?: boolean;
  busy?: boolean;
  icon?: IconName;
  iconAfter?: IconName;
  /** The icon stands alone and the label is its name. */
  iconOnly?: boolean;
};

export function Button({
  label,
  tone = "black",
  small = false,
  wide = false,
  busy = false,
  icon,
  iconAfter,
  iconOnly = false,
  className,
  onClick,
  ...rest
}: ButtonProps) {
  const classes = ["ds-button", `ds-button-${tone}`];
  if (small) classes.push("ds-button-small");
  if (wide) classes.push("ds-button-wide");
  if (iconOnly) classes.push("ds-button-icon");
  if (className) classes.push(className);
  const dots = iconOnly ? (small ? 1 : 2) : 3;

  return (
    <button
      type="button"
      {...rest}
      className={classes.join(" ")}
      title={iconOnly ? label : undefined}
      aria-label={busy ? `${label}, loading` : iconOnly ? label : undefined}
      aria-busy={busy || undefined}
      aria-disabled={busy || undefined}
      onClick={busy ? undefined : onClick}
    >
      <Stack as="span" direction="row" gap={8} align="center" className="ds-button-content">
        {icon && <Icon name={icon} size={16} />}
        {!iconOnly && <span>{label}</span>}
        {iconAfter && <Icon name={iconAfter} size={16} />}
      </Stack>
      {busy && (
        <span className="ds-button-dots">
          <Dots count={dots} tight={iconOnly} />
        </span>
      )}
    </button>
  );
}
