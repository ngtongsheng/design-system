export type MenuAlign = "center" | "start" | "end";
export type MenuPlace = { side: "down" | "up"; align: MenuAlign };

type Size = { width: number; height: number };
type Box = { top: number; bottom: number; left: number; right: number };

/** Opens down where it was asked to, or the other way when the window would cut it off there and not here. */
export function menuPlace(button: Box, list: Size, view: Size, gap: number, align: MenuAlign): MenuPlace {
  const fitsDown = button.bottom + gap + list.height <= view.height;
  const fitsUp = button.top - gap - list.height >= 0;
  const lefts: Record<MenuAlign, number> = {
    center: (button.left + button.right - list.width) / 2,
    start: button.left,
    end: button.right - list.width,
  };
  const fits = (way: MenuAlign) => lefts[way] >= 0 && lefts[way] + list.width <= view.width;
  return {
    side: !fitsDown && fitsUp ? "up" : "down",
    align: [align, "start" as const, "end" as const].find(fits) ?? align,
  };
}
