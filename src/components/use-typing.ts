// Puts the typing rules on a text field: Enter and leaving send, Escape restores, up and down step.

import { type ChangeEvent, type FocusEvent, type KeyboardEvent, useLayoutEffect, useRef, useState } from "react";
import { enterText, leaveText, type Outcome, stepText, type TypingRules, UNTOUCHED } from "./typing.ts";

interface TypingOptions<V> extends TypingRules<V> {
  /** What the field says while nothing is typed. */
  shown: string;
  /** `isStep`: sent by one step, not typed. */
  onSend: (value: V, isStep: boolean) => void;
  /** Enter was taken. Leaves the field where this is left out. */
  onEnter?: () => void;
}

export function useTyping<V>({ shown, onSend, onEnter, ...rules }: TypingOptions<V>) {
  const [typed, setTyped] = useState(UNTOUCHED);
  const input = useRef<HTMLInputElement>(null);

  // A value that changes under the field, by an undo or a load, drops what was typed.
  const [seen, setSeen] = useState(shown);
  if (seen !== shown) {
    setSeen(shown);
    setTyped(UNTOUCHED);
  }

  // A value that arrives in the field, by a step or Escape, is replaced by the next key and not added to.
  useLayoutEffect(() => {
    if (typed.text === null && input.current?.value === shown) selectIfFocused(input.current);
  }, [typed.text, shown]);

  const apply = (outcome: Outcome<V>, isStep = false) => {
    setTyped(outcome.typed);
    if (outcome.send) onSend(outcome.send.value, isStep);
  };
  const step = (direction: 1 | -1) => apply(stepText(rules, typed, shown, direction), true);

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      const outcome = enterText(rules, typed);
      if (outcome.typed.error !== null) setTyped(outcome.typed);
      else if (onEnter) {
        apply(outcome);
        onEnter();
      } else event.currentTarget.blur();
    } else if (event.key === "Escape") {
      // With nothing to restore, Escape is for the popup or dialog around the field.
      if (typed.text === null) return;
      setTyped(UNTOUCHED);
    } else if (event.key === "ArrowUp") step(1);
    else if (event.key === "ArrowDown") step(-1);
    else return;
    event.preventDefault();
  };

  return {
    typed,
    step,
    canStep: (direction: 1 | -1) => stepText(rules, typed, shown, direction).send !== undefined,
    field: {
      ref: input,
      type: "text",
      inputMode: "decimal",
      autoComplete: "off",
      spellCheck: false,
      value: typed.text ?? shown,
      onChange: (event: ChangeEvent<HTMLInputElement>) => setTyped({ text: event.currentTarget.value, error: null }),
      onKeyDown,
      onFocus: ({ currentTarget }: FocusEvent<HTMLInputElement>) => {
        // After the press that gave it the keyboard has put the caret down.
        requestAnimationFrame(() => selectIfFocused(currentTarget));
      },
      onBlur: () => apply(leaveText(rules, typed)),
    },
  } as const;
}

/** `select` alone would also take the keyboard. */
function selectIfFocused(input: HTMLInputElement) {
  if (document.activeElement === input) input.select();
}
