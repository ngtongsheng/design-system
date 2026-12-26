import type { Box } from "./menu-place.ts";

/** The size of an element before any scale. Unlike `offsetWidth` it is not rounded; an inline box has only that. */
export function ownSize(element: HTMLElement) {
  const { width, height } = getComputedStyle(element);
  return {
    width: Number.parseFloat(width) || element.offsetWidth,
    height: Number.parseFloat(height) || element.offsetHeight,
  };
}

/** How large the view around an element is drawn, 1 where nothing scales it. */
function viewScale(element: HTMLElement) {
  // From a parent, because a hover or a press scales the element itself.
  let parent = element.parentElement;
  while (parent && parent.offsetWidth === 0) parent = parent.parentElement;
  if (!parent) return 1;
  // Rounded, so that a view that is not scaled gives exactly 1.
  return Math.round((parent.getBoundingClientRect().width / ownSize(parent).width) * 1000) / 1000;
}

/**
 * Where an element stands in the window without the motion of a hover or a press, and the scale of the view around it.
 * What opens in the top layer needs that scale, because the top layer ignores a scaled parent.
 */
export function restingBox(element: HTMLElement): Box {
  const scale = viewScale(element);
  const { left, top, width, height } = element.getBoundingClientRect();
  // Its own scale keeps the middle, so only its own shift has to go.
  const { m41, m42 } = new DOMMatrixReadOnly(getComputedStyle(element).transform);
  const x = left + width / 2 - m41 * scale;
  const y = top + height / 2 - m42 * scale;
  const own = ownSize(element);
  const halfWidth = (own.width * scale) / 2;
  const halfHeight = (own.height * scale) / 2;
  return { top: y - halfHeight, bottom: y + halfHeight, left: x - halfWidth, right: x + halfWidth, scale };
}
