import { describe, expect, it } from "vitest";
import { windowSide } from "./window-side.ts";

describe("windowSide", () => {
  it.each([
    ["MacIntel", "left"],
    ["Win32", "right"],
    ["Linux x86_64", "right"],
    ["", "right"],
  ])("puts the buttons of %o on the %s", (platform, side) => {
    expect(windowSide(platform)).toBe(side);
  });
});
