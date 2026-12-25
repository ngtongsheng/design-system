export type MenuAlign = "center" | "start" | "end";
/** Coordinates in the window. */
export type MenuPlace = { side: "down" | "up"; top: number; left: number; width: number };

type Size = { width: number; height: number };
type Box = { top: number; bottom: number; left: number; right: number };

/** Keeps a length inside the window, from its start if it is longer than the window. */
const inside = (from: number, length: number, room: number) => Math.max(0, Math.min(from, room - length));

/**
 * Opens down where it was asked to, or the other way when the window would cut it off there and not here. With room on
 * neither side it covers its button rather than leave the window.
 */
export function menuPlace(button: Box, list: Size, view: Size, gap: number, align: MenuAlign): MenuPlace {
  const down = button.bottom + gap;
  const up = button.top - gap - list.height;
  const side = down + list.height > view.height && up >= 0 ? "up" : "down";
  const lefts: Record<MenuAlign, number> = {
    center: (button.left + button.right - list.width) / 2,
    start: button.left,
    end: button.right - list.width,
  };
  const fits = (way: MenuAlign) => lefts[way] >= 0 && lefts[way] + list.width <= view.width;
  const way = [align, "start" as const, "end" as const].find(fits) ?? align;
  return {
    side,
    top: inside(side === "up" ? up : down, list.height, view.height),
    left: inside(lefts[way], list.width, view.width),
    width: list.width,
  };
}
