import { type ComponentProps, useId } from "react";
import { type IconSlot, PartIcon } from "../icons/part-icon.tsx";
import { Stack } from "../layout/stack.tsx";
import { Dots } from "./dots.tsx";
import "./text-field.css";

type TextFieldProps = Omit<ComponentProps<"input">, "size"> & {
  label: string;
  /** Shows the label above the field. */
  captioned?: boolean;
  size?: "small";
  icon?: IconSlot;
  /** A few words, shown in the field. */
  error?: string;
  busy?: boolean;
};

export function TextField({ label, captioned = false, size, icon, error, busy = false, id, ...rest }: TextFieldProps) {
  const errorId = useId();
  const ownId = useId();
  const inputId = id ?? (captioned ? ownId : undefined);
  const small = size === "small";
  const field = (
    <span className="ds-field" data-small={small || undefined} data-icon={icon ? true : undefined}>
      {icon && <PartIcon icon={icon} />}
      <input
        type="text"
        {...rest}
        id={inputId}
        aria-label={label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        aria-busy={busy || undefined}
        readOnly={busy || rest.readOnly}
      />
      {error && (
        <span id={errorId} className="ds-field-end ds-field-error">
          {error}
        </span>
      )}
      {busy && (
        <span className="ds-field-end">
          <Dots count={small ? 1 : 2} tight />
        </span>
      )}
    </span>
  );
  if (!captioned) return field;
  return (
    <label htmlFor={inputId} className="ds-field-label">
      <Stack as="span" gap={8}>
        <b>{label}</b>
        {field}
      </Stack>
    </label>
  );
}
