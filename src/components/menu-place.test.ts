import { expect, test } from "vitest";
import { menuPlace } from "./menu-place.ts";

const list = { width: 176, height: 120 };
const view = { width: 400, height: 400 };
const button = (left: number, top: number) => ({ left, top, right: left + 40, bottom: top + 40 });

test("with room it opens down, where it was asked to", () => {
  expect(menuPlace(button(180, 100), list, view, 8, "center")).toEqual({
    side: "down",
    top: 148,
    left: 112,
    width: 176,
  });
  expect(menuPlace(button(180, 100), list, view, 8, "start")).toEqual({
    side: "down",
    top: 148,
    left: 180,
    width: 176,
  });
});

test("near the bottom edge it opens up", () => {
  expect(menuPlace(button(180, 232), list, view, 8, "center")).toMatchObject({ side: "down", top: 280 });
  expect(menuPlace(button(180, 233), list, view, 8, "center")).toMatchObject({ side: "up", top: 105 });
});

test("near a side edge it opens away from that edge", () => {
  expect(menuPlace(button(350, 100), list, view, 8, "center").left).toBe(214);
  expect(menuPlace(button(350, 100), list, view, 8, "start").left).toBe(214);
  expect(menuPlace(button(10, 100), list, view, 8, "center").left).toBe(10);
});

test("with room on no side it stays inside the window", () => {
  const small = { width: 200, height: 150 };
  expect(menuPlace(button(80, 60), list, small, 8, "start")).toEqual({ side: "down", top: 30, left: 24, width: 176 });
});

test("a list larger than the window starts at its corner", () => {
  const tiny = { width: 150, height: 100 };
  expect(menuPlace(button(50, 30), list, tiny, 8, "center")).toMatchObject({ top: 0, left: 0 });
});
