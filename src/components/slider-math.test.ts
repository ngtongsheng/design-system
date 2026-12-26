import { expect, test } from "vitest";
import { sliderShare, sliderStops } from "./slider-math.ts";

test("share is the place between min and max, held inside the track", () => {
  expect(sliderShare(32, 8, 104)).toBe(0.25);
  expect(sliderShare(-5, 0, 100)).toBe(0);
  expect(sliderShare(120, 0, 100)).toBe(1);
});

test("a mark takes its share like a value", () => {
  expect(sliderShare(56, 8, 104)).toBe(0.5);
  expect(sliderShare(200, 8, 104)).toBe(1);
});

test("null has no share, which is not 0", () => {
  expect(sliderShare(null, 0, 100)).toBeNull();
});

test("a range with no length draws at 0 and has no stops", () => {
  expect(sliderShare(5, 5, 5)).toBe(0);
  expect(sliderStops(5, 5, 1)).toEqual([]);
});

test("five stops or fewer are drawn", () => {
  expect(sliderStops(0, 100, 25)).toEqual([0, 0.25, 0.5, 0.75, 1]);
  expect(sliderStops(0, 100, 20)).toEqual([]);
});

test("any step draws no stops", () => {
  expect(sliderStops(0, 1, "any")).toEqual([]);
});

test("stops stand on values the slider can take", () => {
  expect(sliderStops(0, 100, 30)).toEqual([0, 0.3, 0.6, 0.9]);
  expect(sliderStops(0, 0.3, 0.1)).toHaveLength(4);
});
