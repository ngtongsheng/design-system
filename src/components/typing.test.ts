import { describe, expect, it } from "vitest";
import { enterText, leaveText, stepText, type TypingRules, UNTOUCHED } from "./typing.ts";

/** Whole numbers up to 10. */
const rules: TypingRules<number> = {
  read: (text) => (/^\d+$/.test(text) ? { ok: true, value: Number(text) } : { ok: false, error: "Type a number" }),
  step: (text, direction) => (Number(text) + direction > 10 ? null : Number(text) + direction),
};
const typed = (text: string) => ({ text, error: null });

describe("enterText", () => {
  it("sends what was typed and follows the value again", () => {
    expect(enterText(rules, typed("7"))).toEqual({ typed: UNTOUCHED, send: { value: 7 } });
  });

  it("keeps a bad text with its error and sends nothing", () => {
    expect(enterText(rules, typed("loud"))).toEqual({ typed: { text: "loud", error: "Type a number" } });
  });

  it("sends nothing when nothing was typed", () => {
    expect(enterText(rules, UNTOUCHED)).toEqual({ typed: UNTOUCHED });
  });
});

describe("leaveText", () => {
  it("sends a good text and drops a bad one", () => {
    expect(leaveText(rules, typed("7"))).toEqual({ typed: UNTOUCHED, send: { value: 7 } });
    expect(leaveText(rules, typed("loud"))).toEqual({ typed: UNTOUCHED });
  });
});

describe("stepText", () => {
  it("steps from the typed text, otherwise from what is shown", () => {
    expect(stepText(rules, typed("7"), "3", 1)).toEqual({ typed: UNTOUCHED, send: { value: 8 } });
    expect(stepText(rules, UNTOUCHED, "3", -1)).toEqual({ typed: UNTOUCHED, send: { value: 2 } });
  });

  it("keeps the text where there is nothing that way", () => {
    expect(stepText(rules, typed("10"), "3", 1)).toEqual({ typed: typed("10") });
  });
});
