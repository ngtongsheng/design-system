const mostDots = 5;

/** Where a value or a mark sits on the track, from 0 to 1. `null`: there is none. */
export function sliderShare(value: number | null, min: number, max: number): number | null {
  if (value === null) return null;
  return max > min ? Math.min(Math.max((value - min) / (max - min), 0), 1) : 0;
}

/** The share of each stop, when the stops are few enough to draw as dots. */
export function sliderStops(min: number, max: number, step: number | "any"): number[] {
  if (step === "any" || step <= 0 || max <= min) return [];
  // The small addition keeps a step such as 0.1 from losing its last stop to rounding.
  const count = Math.floor((max - min) / step + 1e-9) + 1;
  if (count > mostDots) return [];
  return Array.from({ length: count }, (_, index) => (index * step) / (max - min));
}
