import { type ReactNode, useEffect } from "react";
import { Stack } from "../layout/stack.tsx";
import { Button } from "./button.tsx";
import type { TypingRules } from "./typing.ts";
import { useTyping } from "./use-typing.ts";
import "./stepper.css";
import "./text-field.css";

type CommonProps = {
  /** The accessible name of the whole. */
  label: string;
  /** The value as read. */
  text: string;
  /** Names of the two buttons. Left out: the label with "down" or "up". */
  downLabel?: string;
  upLabel?: string;
  disabled?: boolean;
};

/** The value is typed in place. `read` and `step` get the text with its unit until something is typed. */
type TypedProps<V> = CommonProps &
  TypingRules<V> & {
    /** Typed, or one step. */
    onSend: (value: V) => void;
    /** After Enter took the text, for a popup that then closes. */
    onEnter?: () => void;
    /** The field takes the keyboard when it appears, also in a Popup. */
    autoFocus?: boolean;
    onStep?: never;
    canStep?: never;
  };

/** Only the buttons step. */
type ButtonsProps = CommonProps & {
  onStep: (direction: 1 | -1) => void;
  /** `false` at an end: that button does nothing, but keeps the keyboard. */
  canStep?: (direction: 1 | -1) => boolean;
  read?: never;
  step?: never;
};

/** A value between a minus and a plus button. */
export function Stepper<V>(props: TypedProps<V> | ButtonsProps) {
  return props.read === undefined ? <ButtonStepper {...props} /> : <TypedStepper {...props} />;
}

function ButtonStepper({ text, onStep, canStep = () => true, ...frame }: ButtonsProps) {
  return (
    <Frame {...frame} canStep={canStep} onStep={onStep}>
      <output className="ds-stepper-text">{text}</output>
    </Frame>
  );
}

function TypedStepper<V>({ text, read, step, onSend, onEnter, autoFocus = false, ...frame }: TypedProps<V>) {
  const typing = useTyping({ shown: text, read, step, onSend, onEnter: onEnter ?? (() => {}) });
  const input = typing.field.ref;

  // In an effect, because `autoFocus` comes before a Popup around it is shown.
  useEffect(() => {
    if (autoFocus) input.current?.focus({ preventScroll: true });
  }, [autoFocus, input]);

  return (
    // The field keeps the keyboard, so the keys still work after a press.
    <Frame {...frame} canStep={typing.canStep} onStep={typing.step} keepsFocus>
      <span className="ds-field">
        <input
          {...typing.field}
          aria-label={`${frame.label} value`}
          aria-invalid={typing.typed.error !== null}
          title={typing.typed.error ?? undefined}
          disabled={frame.disabled}
        />
      </span>
    </Frame>
  );
}

type FrameProps = Omit<CommonProps, "text"> & {
  canStep: (direction: 1 | -1) => boolean;
  onStep: (direction: 1 | -1) => void;
  keepsFocus?: boolean;
  children: ReactNode;
};

function Frame({ label, downLabel, upLabel, disabled, canStep, onStep, keepsFocus, children }: FrameProps) {
  const button = (direction: 1 | -1, name: string) => (
    <Button
      tone="soft"
      icon={direction === 1 ? "plus" : "minus"}
      iconOnly
      label={name}
      disabled={disabled}
      aria-disabled={!canStep(direction)}
      onMouseDown={keepsFocus ? (event) => event.preventDefault() : undefined}
      onClick={() => onStep(direction)}
    />
  );

  return (
    <Stack as="fieldset" direction="row" gap={8} align="center" className="ds-stepper" aria-label={label}>
      {button(-1, downLabel ?? `${label} down`)}
      {children}
      {button(1, upLabel ?? `${label} up`)}
    </Stack>
  );
}
