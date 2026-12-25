import { expect, test } from "vitest";
import { canConnect, strokeRect } from "./logo-mark.ts";

test("points connect straight, at 45 degrees or to themselves", () => {
  expect([canConnect(0, 2), canConnect(1, 7), canConnect(2, 6), canConnect(4, 4)]).toEqual([true, true, true, true]);
  expect(canConnect(0, 5)).toBe(false);
});

test("a point joined to itself is a dot", () => {
  expect(strokeRect(0, 0)).toMatchObject({ x: 192, y: 192, width: 176, height: 176, rx: 88 });
});

test("a diagonal is centred between its points and turned to meet them", () => {
  const rect = strokeRect(6, 2);
  expect(rect.transform).toBe("rotate(-45 512 512)");
  expect(rect.width).toBeCloseTo(Math.hypot(464, 464) + 176);
});
