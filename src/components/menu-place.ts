export type MenuAlign = "center" | "start" | "end";
/** Coordinates in the window. The width is the list's own, before the scale of the view. */
export type MenuPlace = { side: "down" | "up"; top: number; left: number; width: number };

type Size = { width: number; height: number };
/** Coordinates in the window, and how large the view around the box is drawn. */
export type Box = { top: number; bottom: number; left: number; right: number; scale: number };

type Placing = {
  align: MenuAlign;
  /** Between the button and the list. This and `edge` grow and shrink with the view. */
  gap: number;
  /** Kept free at the edges of the window. */
  edge?: number;
};

/** Across from the button, above and below from the box it stands by. */
export function standingBox(button: Box, by: Box): Box {
  return { ...button, top: by.top, bottom: by.bottom };
}

/**
 * Where a menu's list or a popup stands. It opens down where it was asked to, or the other way when the window would cut
 * it off there and not here. With room on neither side it covers its button rather than leave the window.
 */
export function menuPlace(button: Box, list: Size, view: Size, { align, gap, edge = 0 }: Placing): MenuPlace {
  const { scale } = button;
  const width = list.width * scale;
  const height = list.height * scale;
  const free = edge * scale;
  /** Keeps a length inside the window, from its start if it is longer than the window. */
  const inside = (from: number, length: number, room: number) => Math.max(free, Math.min(from, room - free - length));

  const down = button.bottom + gap * scale;
  const up = button.top - gap * scale - height;
  const side = down + height > view.height - free && up >= free ? "up" : "down";
  const lefts: Record<MenuAlign, number> = {
    center: (button.left + button.right - width) / 2,
    start: button.left,
    end: button.right - width,
  };
  const fits = (way: MenuAlign) => lefts[way] >= free && lefts[way] + width <= view.width - free;
  const way = [align, "start" as const, "end" as const].find(fits) ?? align;
  return {
    side,
    top: inside(side === "up" ? up : down, height, view.height),
    left: inside(lefts[way], width, view.width),
    width: list.width,
  };
}
