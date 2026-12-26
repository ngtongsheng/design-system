import { expect, test, vi } from "vitest";
import { type Backdrop, outsidePress } from "./outside-press.ts";

const window = new EventTarget();
const inside = new EventTarget();

function backdrop(change: Partial<Backdrop> = {}) {
  const state = { window, isLast: true, locked: false, closesOutside: true, ...change };
  const close = vi.fn();
  return { state, close, ...outsidePress(() => state, close) };
}

test("a press and click on the backdrop close", () => {
  const { press, click, close } = backdrop();
  press({ target: window });
  click({ target: window });
  expect(close).toHaveBeenCalledTimes(1);
});

test("a drag from inside to outside does not close", () => {
  const { press, click, close } = backdrop();
  press({ target: inside });
  click({ target: window });
  expect(close).not.toHaveBeenCalled();
});

test("a click with no press of its own does not close", () => {
  const { press, click, close } = backdrop();
  press({ target: window });
  click({ target: inside });
  click({ target: window });
  expect(close).not.toHaveBeenCalled();
});

test("locked and closesOutside off do not close", () => {
  for (const change of [{ locked: true }, { closesOutside: false }]) {
    const { press, click, close } = backdrop(change);
    press({ target: window });
    click({ target: window });
    expect(close).not.toHaveBeenCalled();
  }
});

test("the press that closes something open over it leaves it open", () => {
  const { state, press, click, close } = backdrop({ isLast: false });
  press({ target: window });
  state.isLast = true;
  click({ target: window });
  expect(close).not.toHaveBeenCalled();
});
