import { expect, test } from "vitest";
import { menuPlace, standingBox } from "./menu-place.ts";

const list = { width: 176, height: 120 };
const view = { width: 400, height: 400 };
const button = (left: number, top: number) => ({ left, top, right: left + 40, bottom: top + 40, scale: 1 });

test("with room it opens down, where it was asked to", () => {
  expect(menuPlace(button(180, 100), list, view, { align: "center", gap: 8 })).toEqual({
    side: "down",
    top: 148,
    left: 112,
    width: 176,
  });
  expect(menuPlace(button(180, 100), list, view, { align: "start", gap: 8 })).toEqual({
    side: "down",
    top: 148,
    left: 180,
    width: 176,
  });
});

test("near the bottom edge it opens up", () => {
  expect(menuPlace(button(180, 232), list, view, { align: "center", gap: 8 })).toMatchObject({
    side: "down",
    top: 280,
  });
  expect(menuPlace(button(180, 233), list, view, { align: "center", gap: 8 })).toMatchObject({ side: "up", top: 105 });
});

test("near a side edge it opens away from that edge", () => {
  expect(menuPlace(button(350, 100), list, view, { align: "center", gap: 8 }).left).toBe(214);
  expect(menuPlace(button(350, 100), list, view, { align: "start", gap: 8 }).left).toBe(214);
  expect(menuPlace(button(10, 100), list, view, { align: "center", gap: 8 }).left).toBe(10);
});

test("with room on no side it stays inside the window", () => {
  const small = { width: 200, height: 150 };
  expect(menuPlace(button(80, 60), list, small, { align: "start", gap: 8 })).toEqual({
    side: "down",
    top: 30,
    left: 24,
    width: 176,
  });
});

test("a list larger than the window starts at its corner", () => {
  const tiny = { width: 150, height: 100 };
  expect(menuPlace(button(50, 30), list, tiny, { align: "center", gap: 8 })).toMatchObject({ top: 0, left: 0 });
});

test("standing by another box, only above and below come from it", () => {
  const bar = { left: 0, top: 328, right: 400, bottom: 400, scale: 1 };
  const box = standingBox(button(180, 344), bar);
  expect(box).toEqual({ left: 180, top: 328, right: 220, bottom: 400, scale: 1 });
  expect(menuPlace(box, list, view, { align: "end", gap: 8 })).toMatchObject({ side: "up", top: 200, left: 44 });
});

test("in a scaled view the list, its gap and the edge have the scale of the button", () => {
  const scaled = (left: number, top: number) => ({ left, top, right: left + 30, bottom: top + 30, scale: 0.75 });
  const placing = { align: "center", gap: 8 } as const;
  expect(menuPlace(scaled(180, 100), list, view, placing)).toEqual({ side: "down", top: 136, left: 129, width: 176 });
  expect(menuPlace(scaled(180, 300), list, view, placing)).toMatchObject({ side: "up", top: 204 });
  expect(menuPlace(scaled(180, 274), list, view, placing)).toMatchObject({ side: "down", top: 310 });
  expect(menuPlace(scaled(180, 274), list, view, { ...placing, edge: 16 })).toMatchObject({ side: "up", top: 178 });
});

test("it keeps off the edge of the window", () => {
  const placing = { align: "end", gap: 8, edge: 16 } as const;
  const window = { width: 1440, height: 900 };
  const popup = { width: 256, height: 200 };
  const number = (left: number, top: number) => ({ left, top, right: left + 60, bottom: top + 20, scale: 1 });
  expect(menuPlace(number(700, 300), popup, window, placing)).toMatchObject({ top: 328, left: 504 });
  expect(menuPlace(number(700, 800), popup, window, placing)).toMatchObject({ side: "up", top: 592 });
  expect(menuPlace(number(20, 300), popup, window, placing).left).toBe(20);
  expect(menuPlace(number(4, 300), popup, window, placing).left).toBe(16);
  expect(menuPlace(number(1376, 300), popup, window, placing).left).toBe(1168);
  expect(menuPlace(number(700, 150), popup, { width: 1440, height: 300 }, placing).top).toBe(84);
});
