// What typing into a value does. The caller brings the reading, so any kind of value works; `use-typing.ts` puts it on
// a field.

export type Read<V> = { ok: true; value: V } | { ok: false; error: string };

export interface TypingRules<V> {
  read: (text: string) => Read<V>;
  /** One step from what the field says. `null`: there is nothing that way. */
  step: (text: string, direction: 1 | -1) => V | null;
}

/** `text` is `null` until something is typed: the field then follows the value. */
export interface Typed {
  text: string | null;
  /** Why Enter did not take the text. */
  error: string | null;
}

/** What is in the field afterwards, and the value to send, if any. */
export interface Outcome<V> {
  typed: Typed;
  send?: { value: V };
}

export const UNTOUCHED: Typed = { text: null, error: null };

/** Enter: a bad text stays, with its error. */
export function enterText<V>(rules: TypingRules<V>, typed: Typed): Outcome<V> {
  if (typed.text === null) return { typed };
  const read = rules.read(typed.text);
  if (!read.ok) return { typed: { text: typed.text, error: read.error } };
  return { typed: UNTOUCHED, send: { value: read.value } };
}

/** The field is left: a bad text is dropped. */
export function leaveText<V>(rules: TypingRules<V>, typed: Typed): Outcome<V> {
  return { ...enterText(rules, typed), typed: UNTOUCHED };
}

/** An arrow key or a step button. `shown` is what the field says while nothing is typed. */
export function stepText<V>(rules: TypingRules<V>, typed: Typed, shown: string, direction: 1 | -1): Outcome<V> {
  const next = rules.step(typed.text ?? shown, direction);
  return next === null ? { typed } : { typed: UNTOUCHED, send: { value: next } };
}
