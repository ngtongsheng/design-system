import { type HTMLAttributes, type Ref, useEffect, useImperativeHandle, useRef } from "react";
import type { LayoutElement } from "./gap.ts";
import { type Extent, pagedTo, scrolledAt, scrollThumb } from "./scroll-thumb.ts";
import "./scroll-area.css";

const ways = ["y", "x"] as const;
type Way = (typeof ways)[number];

/** How long the bar stays after the last scroll or the pointer. */
const lingers = 1000;
const leastLength = 24;

type ScrollAreaProps = HTMLAttributes<HTMLElement> & {
  /** The element that scrolls. It also gets every attribute except the class. */
  ref?: Ref<HTMLElement>;
  as?: LayoutElement;
  /** Places and sizes the area, such as its greatest height. Padding goes on the content. */
  className?: string | undefined;
  /** Keeps the bar shown while there is more than fits, where a cut-off end does not show that it scrolls. */
  keepBar?: boolean;
};

/** Content that scrolls when it does not fit, under a thin bar that lies over it and shows only when needed. */
export function ScrollArea({
  ref,
  as: Element = "div",
  className,
  keepBar = false,
  children,
  ...rest
}: ScrollAreaProps) {
  const area = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLElement>(null);
  const barY = useRef<HTMLDivElement>(null);
  const barX = useRef<HTMLDivElement>(null);
  useImperativeHandle<HTMLElement | null, HTMLElement | null>(ref, () => view.current, []);

  useEffect(() => {
    if (!area.current || !view.current || !barY.current || !barX.current) return;
    return drawBars(area.current, view.current, { y: barY.current, x: barX.current });
  }, []);

  return (
    <div
      ref={area}
      className={className ? `ds-scroll-area ${className}` : "ds-scroll-area"}
      data-bar-kept={keepBar || undefined}
    >
      <Element
        {...rest}
        // A ref for any of the elements it can be.
        ref={(element: HTMLElement | null) => {
          view.current = element;
        }}
        className="ds-scroll-area-view"
      >
        {children}
      </Element>
      <div ref={barY} className="ds-scroll-area-bar" data-way="y" aria-hidden="true" />
      <div ref={barX} className="ds-scroll-area-bar" data-way="x" aria-hidden="true" />
    </div>
  );
}

function extentOf(view: HTMLElement, way: Way): Extent {
  return way === "y"
    ? { view: view.clientHeight, content: view.scrollHeight, scrolled: view.scrollTop }
    : { view: view.clientWidth, content: view.scrollWidth, scrolled: view.scrollLeft };
}

function trackLength(bar: HTMLElement, way: Way) {
  return way === "y" ? bar.offsetHeight : bar.offsetWidth;
}

function viewScale(bar: HTMLElement) {
  return bar.getBoundingClientRect().height / bar.offsetHeight || 1;
}

/** Where the pointer is along the track, in the track's own pixels, whatever scale it is drawn at. */
function placeOn(bar: HTMLElement, way: Way, { clientX, clientY }: PointerEvent) {
  const { top, left } = bar.getBoundingClientRect();
  return (way === "y" ? clientY - top : clientX - left) / viewScale(bar);
}

function isOver(bar: HTMLElement, { clientX, clientY }: PointerEvent) {
  const { top, bottom, left, right } = bar.getBoundingClientRect();
  return clientX >= left && clientX <= right && clientY >= top && clientY <= bottom;
}

function scrollView(view: HTMLElement, way: Way, to: number) {
  // Instant, because a thumb that is dragged may not lag behind an app's smooth scrolling.
  view.scrollTo({ [way === "y" ? "top" : "left"]: to, behavior: "instant" });
}

/** Written straight to the elements: a render for every scroll event would be too slow. */
function drawBars(area: HTMLElement, view: HTMLElement, bars: Record<Way, HTMLElement>) {
  const listening = new AbortController();
  const { signal } = listening;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let hovered = false;
  let dragged: { way: Way; pointer: number; grip: number } | null = null;

  const thumbOf = (way: Way) => scrollThumb(extentOf(view, way), trackLength(bars[way], way), leastLength);

  const follow = () => {
    // Both first: with two bars each track is shorter, to keep the corner free.
    for (const way of ways) area.toggleAttribute(`data-scrolls-${way}`, thumbOf(way) !== null);
    for (const way of ways) {
      const thumb = thumbOf(way);
      if (!thumb) continue;
      bars[way].style.setProperty("--thumb-from", `${thumb.from}px`);
      bars[way].style.setProperty("--thumb-length", `${thumb.length}px`);
    }
  };

  const hide = () => {
    // Whatever holds it now calls `show` when it lets go.
    if (!hovered && !dragged) area.removeAttribute("data-bar-shown");
  };
  const show = () => {
    follow();
    area.toggleAttribute("data-bar-shown", true);
    clearTimeout(timer);
    timer = setTimeout(hide, lingers);
  };

  // By place, because a hidden bar lets the pointer through and one that appears under a still pointer is not told.
  const hover = (event: PointerEvent) => {
    const before = hovered;
    hovered = ways.some((way) => area.hasAttribute(`data-scrolls-${way}`) && isOver(bars[way], event));
    if (hovered !== before) show();
  };

  view.addEventListener("scroll", show, { signal, passive: true });
  area.addEventListener("pointerenter", show, { signal });
  area.addEventListener("pointermove", hover, { signal });
  area.addEventListener(
    "pointerleave",
    () => {
      if (!hovered) return;
      hovered = false;
      show();
    },
    { signal },
  );

  for (const way of ways) {
    const bar = bars[way];
    // A press on the bar leaves the keyboard where it is and selects no text.
    bar.addEventListener("mousedown", (event) => event.preventDefault(), { signal });
    bar.addEventListener(
      "pointerdown",
      (event) => {
        const thumb = thumbOf(way);
        if (event.button !== 0 || dragged || !thumb) return;
        const place = placeOn(bar, way, event);
        if (place < thumb.from || place > thumb.from + thumb.length) {
          scrollView(view, way, pagedTo(place, thumb, extentOf(view, way)));
          return;
        }
        dragged = { way, pointer: event.pointerId, grip: place - thumb.from };
        bar.setPointerCapture(event.pointerId);
        bar.toggleAttribute("data-dragged", true);
      },
      { signal },
    );
    bar.addEventListener(
      "pointermove",
      (event) => {
        const thumb = thumbOf(way);
        if (!thumb || dragged?.way !== way || dragged.pointer !== event.pointerId) return;
        const from = placeOn(bar, way, event) - dragged.grip;
        scrollView(view, way, scrolledAt(from, thumb, extentOf(view, way), trackLength(bar, way)));
      },
      { signal },
    );
    // Comes after a release and after a drag that is cut short.
    bar.addEventListener(
      "lostpointercapture",
      () => {
        dragged = null;
        bar.removeAttribute("data-dragged");
        show();
      },
      { signal },
    );
    // The bar lies beside the view in the page, so the browser would scroll what is around both.
    bar.addEventListener(
      "wheel",
      (event) => {
        if (event.ctrlKey) return;
        const { scrollTop, scrollLeft } = view;
        const scale = viewScale(bar);
        view.scrollBy({ top: event.deltaY / scale, left: event.deltaX / scale, behavior: "instant" });
        if (view.scrollTop !== scrollTop || view.scrollLeft !== scrollLeft) event.preventDefault();
      },
      { signal, passive: false },
    );
  }

  const resized = new ResizeObserver(follow);
  resized.observe(view);
  for (const child of view.children) resized.observe(child);
  const changed = new MutationObserver((records) => {
    for (const { addedNodes, removedNodes } of records) {
      for (const node of removedNodes) if (node instanceof Element) resized.unobserve(node);
      for (const node of addedNodes) if (node instanceof Element) resized.observe(node);
    }
    follow();
  });
  changed.observe(view, { childList: true });

  return () => {
    listening.abort();
    clearTimeout(timer);
    resized.disconnect();
    changed.disconnect();
  };
}
