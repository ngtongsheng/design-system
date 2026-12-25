import { expect, test } from "vitest";
import { nextRow } from "./menu-next-row.ts";

const all = [true, true, true];
const ends = [false, true, false, true, false];

test("arrows move one row and go around the ends", () => {
  expect(nextRow("ArrowDown", 0, all)).toBe(1);
  expect(nextRow("ArrowDown", 2, all)).toBe(0);
  expect(nextRow("ArrowUp", 1, all)).toBe(0);
  expect(nextRow("ArrowUp", 0, all)).toBe(2);
});

test("rows that cannot be used are skipped", () => {
  expect(nextRow("ArrowDown", 1, ends)).toBe(3);
  expect(nextRow("ArrowDown", 3, ends)).toBe(1);
  expect(nextRow("ArrowUp", 1, ends)).toBe(3);
  expect(nextRow("Home", 3, ends)).toBe(1);
  expect(nextRow("End", 1, ends)).toBe(3);
});

test("with no row in focus, down starts at the top and up at the bottom", () => {
  expect(nextRow("ArrowDown", -1, all)).toBe(0);
  expect(nextRow("ArrowUp", -1, all)).toBe(2);
});

test("other keys and a menu with nothing to use move nothing", () => {
  expect(nextRow("a", 0, all)).toBeUndefined();
  expect(nextRow("ArrowDown", -1, [false, false])).toBeUndefined();
});
