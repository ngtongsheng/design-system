/** Along one axis, in the pixels of the element itself: how much shows, how much there is, how far it is scrolled. */
export type Extent = { view: number; content: number; scrolled: number };
export type Thumb = { from: number; length: number };

/** Two whole numbers of the browser differ by 1 when nothing scrolls and the real sizes are fractions. */
const rounding = 1;

const farthest = ({ view, content }: Extent) => content - view;

/** Where the thumb stands on its track, and how long it is. `null`: nothing to scroll. */
export function scrollThumb(extent: Extent, track: number, least: number): Thumb | null {
  const far = farthest(extent);
  if (far <= rounding || track <= 0) return null;
  const length = Math.min(track, Math.max(least, (track * extent.view) / extent.content));
  // A view that bounces at its end reports a place outside of it.
  const share = Math.min(Math.max(extent.scrolled / far, 0), 1);
  return { from: (track - length) * share, length };
}

/** How far to scroll for a thumb that starts at `from`. */
export function scrolledAt(from: number, thumb: Thumb, extent: Extent, track: number): number {
  const free = track - thumb.length;
  return free > 0 ? Math.min(Math.max(from / free, 0), 1) * farthest(extent) : 0;
}

/** Where a press at `place` on the track scrolls to: nearly one view, so the eye finds its line again. */
export function pagedTo(place: number, thumb: Thumb, extent: Extent): number {
  const page = extent.view * 0.875;
  const to = extent.scrolled + (place < thumb.from ? -page : page);
  return Math.min(Math.max(to, 0), farthest(extent));
}
