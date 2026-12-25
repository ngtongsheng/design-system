import { expect, test } from "vitest";
import { menuPlace } from "./menu-place.ts";

const list = { width: 176, height: 120 };
const view = { width: 400, height: 400 };
const button = (left: number, top: number) => ({ left, top, right: left + 40, bottom: top + 40 });

test("with room it opens down, where it was asked to", () => {
  expect(menuPlace(button(180, 100), list, view, 8, "center")).toEqual({ side: "down", align: "center" });
  expect(menuPlace(button(180, 100), list, view, 8, "start")).toEqual({ side: "down", align: "start" });
});

test("near the bottom edge it opens up", () => {
  expect(menuPlace(button(180, 232), list, view, 8, "center").side).toBe("down");
  expect(menuPlace(button(180, 233), list, view, 8, "center").side).toBe("up");
});

test("near a side edge it opens away from that edge", () => {
  expect(menuPlace(button(350, 100), list, view, 8, "center").align).toBe("end");
  expect(menuPlace(button(350, 100), list, view, 8, "start").align).toBe("end");
  expect(menuPlace(button(10, 100), list, view, 8, "center").align).toBe("start");
});

test("a window too small either way changes nothing", () => {
  expect(menuPlace(button(50, 60), list, { width: 150, height: 150 }, 8, "center")).toEqual({
    side: "down",
    align: "center",
  });
});
