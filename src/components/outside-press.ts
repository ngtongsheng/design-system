export type Backdrop = {
  /** The element that a press beside the surface lands on. */
  window: EventTarget | null;
  /** Nothing is open over it. */
  isLast: boolean;
  locked: boolean;
  closesOutside: boolean;
};

type Aimed = { target: EventTarget | null };

/**
 * A press and click that both land on the backdrop. A drag from inside also ends in a click there, so the press counts.
 * The press also sees what was open over the window, which may have closed itself by the time of the click.
 */
export function outsidePress(read: () => Backdrop, close: () => void) {
  let pressedOutside = false;
  const isOutside = ({ target }: Aimed) => {
    const { window, isLast, locked, closesOutside } = read();
    return target === window && isLast && !locked && closesOutside;
  };
  return {
    press(event: Aimed) {
      pressedOutside = isOutside(event);
    },
    click(event: Aimed) {
      if (pressedOutside && isOutside(event)) close();
      pressedOutside = false;
    },
  };
}
