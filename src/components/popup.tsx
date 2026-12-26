import { type ReactNode, useEffect, useEffectEvent, useId, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ScrollArea } from "../layout/scroll-area.tsx";
import { Stack } from "../layout/stack.tsx";
import { menuPlace, standingBox } from "./menu-place.ts";
import { openOverlays } from "./open-overlays.ts";
import { ownSize, restingBox } from "./resting-box.ts";
import "./popup.css";

type PopupSurfaceProps = {
  title: string;
  titleId?: string;
  /** Left out: 256 wide. `wide` is 320. */
  size?: "wide" | undefined;
  children?: ReactNode;
};

/** The surface of a popup, without the behaviour. */
export function PopupSurface({ title, titleId, size, children }: PopupSurfaceProps) {
  return (
    <div className="ds-popup" data-wide={size === "wide" || undefined}>
      <ScrollArea className="ds-popup-scroll">
        <Stack gap={16} className="ds-popup-content">
          <b id={titleId} className="ds-popup-title">
            {title}
          </b>
          {children}
        </Stack>
      </ScrollArea>
    </div>
  );
}

type PopupProps = Omit<PopupSurfaceProps, "titleId"> & {
  /** What opened it. It gets the keyboard back, and a press on it is left to the app. */
  anchor: HTMLElement;
  /** What it stands above or below instead, such as the bar around the anchor. Across it still follows the anchor. */
  placeBy?: HTMLElement | undefined;
  /** Which edges stand in line. It moves when the window would cut it off. */
  align?: "end" | "centre";
  /** Draws a ring round the anchor. */
  ring?: boolean;
  /** Escape, or a press outside that is not on something marked `data-keeps-popup`. */
  onClose: () => void;
};

/**
 * A small window by the button that opened it. Mounting opens it, and the rest of the app stays usable. A child that
 * wants the keyboard takes it in an effect: `autoFocus` comes before the popup is shown.
 */
export function Popup({ anchor, placeBy = anchor, align = "end", ring = false, onClose, ...surface }: PopupProps) {
  const titleId = useId();
  const popup = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const element = popup.current;
    if (!element) return;
    element.togglePopover(true);
    if (!element.contains(document.activeElement)) element.focus({ preventScroll: true });
    openOverlays.push(element);
    return () => {
      openOverlays.splice(openOverlays.indexOf(element), 1);
      const active = document.activeElement;
      // Unless something else was pressed and has the keyboard now.
      if (active === document.body || element.contains(active)) anchor.focus({ preventScroll: true });
    };
  }, [anchor]);

  useLayoutEffect(() => {
    const element = popup.current;
    if (!element) return;
    const place = () => {
      // What is gone has no place to stand by.
      if (!anchor.isConnected || !placeBy.isConnected) return;
      const box = standingBox(restingBox(anchor), restingBox(placeBy));
      // Before measuring: how high it may be depends on it.
      element.style.setProperty("--view-scale", String(box.scale));
      const { clientWidth, clientHeight } = document.documentElement;
      const style = getComputedStyle(element);
      const { side, top, left } = menuPlace(
        box,
        ownSize(element),
        { width: clientWidth, height: clientHeight },
        {
          align: align === "centre" ? "center" : "end",
          gap: Number.parseFloat(style.getPropertyValue("--space-8")),
          edge: Number.parseFloat(style.getPropertyValue("--space-16")),
        },
      );
      element.dataset.side = side;
      element.style.top = `${top}px`;
      element.style.left = `${left}px`;
    };
    place();

    let frame = 0;
    // After every other listener, because an app may scale its view on the same event.
    const placeSoon = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(place);
    };
    const onScroll = ({ target }: Event) => {
      if (target instanceof Node && (target.contains(anchor) || target.contains(placeBy))) placeSoon();
    };
    const resized = new ResizeObserver(place);
    resized.observe(element);
    window.addEventListener("resize", placeSoon);
    // A scroll does not bubble.
    document.addEventListener("scroll", onScroll, true);
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      window.removeEventListener("resize", placeSoon);
      document.removeEventListener("scroll", onScroll, true);
    };
  }, [anchor, placeBy, align]);

  useLayoutEffect(() => {
    if (!ring) return;
    // On the anchor itself, so the ring has its corners, scale and motion.
    anchor.toggleAttribute("data-popup-ring", true);
    return () => anchor.removeAttribute("data-popup-ring");
  }, [anchor, ring]);

  const isLast = () => openOverlays.at(-1) === popup.current;

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    // A menu or a field inside that used Escape itself has prevented the default.
    if (event.key !== "Escape" || event.isComposing || event.defaultPrevented || !isLast()) return;
    event.preventDefault();
    // A key held down asks once.
    if (!event.repeat) onClose();
  });

  const isOutside = useEffectEvent(
    ({ target }: Event) =>
      isLast() &&
      target instanceof Element &&
      !popup.current?.contains(target) &&
      !anchor.contains(target) &&
      !target.closest("[data-keeps-popup]"),
  );
  const close = useEffectEvent(() => onClose());

  useEffect(() => {
    // A drag from inside to outside also ends in a click, so the press counts. Closing waits for the click: by then a
    // field has sent its text and the keyboard is where the press put it.
    let pressedOutside = false;
    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const onClick = (event: MouseEvent) => {
      // A click from the keyboard has no press before it, and its detail is 0.
      if (pressedOutside && event.detail > 0) close();
      pressedOutside = false;
    };
    const onKey = (event: KeyboardEvent) => onKeyDown(event);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return createPortal(
    // Manual, because Popup decides what closes it.
    <dialog ref={popup} popover="manual" className="ds-popup-window" aria-labelledby={titleId} tabIndex={-1}>
      <PopupSurface {...surface} titleId={titleId} />
    </dialog>,
    // Out of the anchor's parents, whose hue it would take. Not out of a dialog, outside of which nothing can be used.
    anchor.closest("dialog") ?? document.body,
  );
}
