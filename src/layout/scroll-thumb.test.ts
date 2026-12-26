import { describe, expect, test } from "vitest";
import { pagedTo, scrolledAt, scrollThumb } from "./scroll-thumb.ts";

const quarter = { view: 200, content: 800, scrolled: 0 };

describe("scrollThumb", () => {
  test("is as long a part of the track as the view is of the content", () => {
    expect(scrollThumb(quarter, 200, 24)).toEqual({ from: 0, length: 50 });
  });

  test("reaches the end of the track at the end of the content", () => {
    expect(scrollThumb({ ...quarter, scrolled: 300 }, 200, 24)).toEqual({ from: 75, length: 50 });
    expect(scrollThumb({ ...quarter, scrolled: 600 }, 200, 24)).toEqual({ from: 150, length: 50 });
  });

  test("keeps its least length, and still reaches the end", () => {
    const long = { view: 200, content: 100_000, scrolled: 99_800 };
    expect(scrollThumb(long, 200, 24)).toEqual({ from: 176, length: 24 });
  });

  test("is never longer than its track", () => {
    expect(scrollThumb(quarter, 10, 24)).toEqual({ from: 0, length: 10 });
  });

  test("stays on the track while the view bounces", () => {
    expect(scrollThumb({ ...quarter, scrolled: -40 }, 200, 24)?.from).toBe(0);
    expect(scrollThumb({ ...quarter, scrolled: 640 }, 200, 24)?.from).toBe(150);
  });

  test("is not there when nothing scrolls, or when only rounding says so", () => {
    expect(scrollThumb({ view: 200, content: 200, scrolled: 0 }, 200, 24)).toBeNull();
    expect(scrollThumb({ view: 200, content: 201, scrolled: 0 }, 200, 24)).toBeNull();
    expect(scrollThumb({ view: 0, content: 0, scrolled: 0 }, 0, 24)).toBeNull();
  });
});

describe("scrolledAt", () => {
  const thumb = { from: 0, length: 50 };

  test("is the way back from a place of the thumb", () => {
    expect(scrolledAt(75, thumb, quarter, 200)).toBe(300);
  });

  test("stops at both ends", () => {
    expect(scrolledAt(-20, thumb, quarter, 200)).toBe(0);
    expect(scrolledAt(900, thumb, quarter, 200)).toBe(600);
  });

  test("a thumb that fills its track scrolls nothing", () => {
    expect(scrolledAt(5, { from: 0, length: 10 }, quarter, 10)).toBe(0);
  });
});

describe("pagedTo", () => {
  const middle = { view: 200, content: 800, scrolled: 300 };
  const thumb = { from: 75, length: 50 };

  test("goes towards the press by a little less than a view", () => {
    expect(pagedTo(190, thumb, middle)).toBe(475);
    expect(pagedTo(10, thumb, middle)).toBe(125);
  });

  test("stops at both ends", () => {
    expect(pagedTo(190, thumb, { ...middle, scrolled: 550 })).toBe(600);
    expect(pagedTo(10, thumb, { ...middle, scrolled: 50 })).toBe(0);
  });
});
