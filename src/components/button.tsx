import type { ComponentProps } from "react";
import { type IconSlot, PartIcon } from "../icons/part-icon.tsx";
import { Stack } from "../layout/stack.tsx";
import { Dots } from "./dots.tsx";
import "./button.css";

export type ButtonTone = "black" | "quiet" | "danger" | "white" | "soft";

type ButtonProps = Omit<ComponentProps<"button">, "children"> & {
  label: string;
  tone?: ButtonTone;
  size?: "small" | undefined;
  /** Fills the width it is given. */
  wide?: boolean;
  /** A pill at the normal size, mostly with `iconOnly`. A small button is one already. */
  round?: boolean;
  busy?: boolean;
  icon?: IconSlot | undefined;
  iconAfter?: IconSlot | undefined;
  /** The icon stands alone and the label is its name. */
  iconOnly?: boolean;
};

export function Button({
  label,
  tone = "black",
  size,
  wide = false,
  round = false,
  busy = false,
  icon,
  iconAfter,
  iconOnly = false,
  className,
  onClick,
  "aria-disabled": ariaDisabled,
  ...rest
}: ButtonProps) {
  const classes = ["ds-button", `ds-button-${tone}`];
  const small = size === "small";
  if (small) classes.push("ds-button-small");
  if (wide) classes.push("ds-button-wide");
  if (iconOnly) classes.push("ds-button-icon");
  if (round) classes.push("ds-button-round");
  if (className) classes.push(className);
  // Unlike `disabled`, the button keeps the focus, so the click has to be stopped here.
  const inert = busy || ariaDisabled === true || ariaDisabled === "true";
  const dots = iconOnly ? (small ? 1 : 2) : 3;

  return (
    <button
      type="button"
      {...rest}
      className={classes.join(" ")}
      title={iconOnly ? label : rest.title}
      // The busy content is hidden, so the name has to be set here.
      aria-label={iconOnly || busy ? label : rest["aria-label"]}
      aria-busy={busy || undefined}
      aria-disabled={busy || ariaDisabled}
      // A submit button must not send its form either.
      onClick={inert ? (event) => event.preventDefault() : onClick}
    >
      <Stack as="span" direction="row" gap={8} align="center" className="ds-button-content">
        {icon && <PartIcon icon={icon} />}
        {!iconOnly && <span>{label}</span>}
        {iconAfter && <PartIcon icon={iconAfter} />}
      </Stack>
      {busy && (
        <span className="ds-button-dots">
          <Dots count={dots} tight={iconOnly} />
        </span>
      )}
    </button>
  );
}
