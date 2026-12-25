import { type ComponentProps, useId } from "react";
import { Icon, type IconName } from "../icons/icon.tsx";
import { Stack } from "../layout/stack.tsx";
import { Dots } from "./dots.tsx";
import "./text-field.css";

type TextFieldProps = ComponentProps<"input"> & {
  label: string;
  small?: boolean;
  icon?: IconName;
  /** A few words, shown in the field. */
  error?: string;
  busy?: boolean;
};

export function TextField({ label, small = false, icon, error, busy = false, ...rest }: TextFieldProps) {
  const errorId = useId();
  return (
    <span className="ds-field" data-small={small || undefined} data-icon={icon ? true : undefined}>
      {icon && <Icon name={icon} size={16} />}
      <input
        type="text"
        {...rest}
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
}

export function LabelledField(props: TextFieldProps) {
  const id = useId();
  return (
    <label htmlFor={id} className="ds-field-label">
      <Stack as="span" gap={8}>
        <b>{props.label}</b>
        <TextField {...props} id={id} />
      </Stack>
    </label>
  );
}
