/* A mark is strokes between the nine points of a 3 by 3 grid, on a 1024 tile. */

export type Hue = "yellow" | "green" | "blue" | "coral" | "white";

/** Literal values: a copied mark is a standalone SVG file with no tokens. */
export const hueColours: Record<Hue, string> = {
  yellow: "#ffcb52",
  green: "#93d3bd",
  blue: "#a9c6f5",
  coral: "#f3b0a2",
  white: "#ffffff",
};

/** Point indexes run 0 to 8, row by row. The same point twice is a dot. */
export type Stroke = { from: number; to: number; hue: Hue };

export const points = Array.from({ length: 9 }, (_, index) => index);

const centres = [280, 512, 744];
const thickness = 176;

const column = (point: number) => point % 3;
const row = (point: number) => Math.floor(point / 3);

export function pointCentre(point: number) {
  return { x: centres[column(point)], y: centres[row(point)] };
}

/** Lines run straight or at 45 degrees. */
export function canConnect(from: number, to: number) {
  const across = Math.abs(column(to) - column(from));
  const down = Math.abs(row(to) - row(from));
  return across === 0 || down === 0 || across === down;
}

/** The rounded rect that draws a stroke. */
export function strokeRect(from: number, to: number) {
  const start = pointCentre(from);
  const end = pointCentre(to);
  const length = Math.hypot(end.x - start.x, end.y - start.y) + thickness;
  const x = (start.x + end.x) / 2;
  const y = (start.y + end.y) / 2;
  const degrees = (Math.atan2(end.y - start.y, end.x - start.x) * 180) / Math.PI;
  return {
    x: x - length / 2,
    y: y - thickness / 2,
    width: length,
    height: thickness,
    rx: thickness / 2,
    transform: `rotate(${degrees} ${x} ${y})`,
  };
}
