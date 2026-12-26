import { type ReactNode, useEffectEvent, useId, useLayoutEffect, useRef } from "react";
import { ScrollArea } from "../layout/scroll-area.tsx";
import { Stack } from "../layout/stack.tsx";
import type { Hue } from "./hue.ts";
import { openOverlays } from "./open-overlays.ts";
import { outsidePress } from "./outside-press.ts";
import "./dialog.css";
import "./hue.css";

type DialogSurfaceProps = {
  title: string;
  titleId?: string;
  /** Sits close under the title. */
  hint?: ReactNode;
  /** The safe answer first, the act last. */
  answers: ReactNode;
  hue?: Hue;
  size?: "narrow" | "wide";
  /** Scrolls when the window is too low for the whole dialog; the title and the answers stay. */
  children?: ReactNode;
};

/** The surface of a dialog, without the window behind it. */
export function DialogSurface({ title, titleId, hint, answers, hue, size, children }: DialogSurfaceProps) {
  return (
    <Stack
      gap={8}
      className="ds-dialog"
      data-hue={hue}
      data-narrow={size === "narrow" || undefined}
      data-wide={size === "wide" || undefined}
    >
      <Stack gap={8}>
        <b id={titleId} className="ds-dialog-title">
          {title}
        </b>
        {hint}
      </Stack>
      <ScrollArea className="ds-dialog-body">
        <Stack gap={16} className="ds-dialog-content">
          {children}
        </Stack>
      </ScrollArea>
      <Stack direction="row" gap={8} className="ds-dialog-answers">
        {answers}
      </Stack>
    </Stack>
  );
}

type DialogProps = Omit<DialogSurfaceProps, "titleId"> & {
  /** Escape, or a click outside. The dialog stays until the app closes it. */
  onClose: () => void;
  /** A press and click on the backdrop call `onClose`. Off, for example, once closing would lose a change. */
  closesOutside?: boolean;
  /** Escape and a click outside do nothing, for work that closing would not stop. */
  locked?: boolean;
  /** Mounting opens it. Kept mounted, turning this off plays the closing motion. */
  open?: boolean;
};

/** A modal window. The rest of the app is inert while it is open, and whatever had the focus gets it back. */
export function Dialog({ onClose, closesOutside = true, locked = false, open = true, ...surface }: DialogProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key !== "Escape" || event.isComposing || event.defaultPrevented) return;
    if (openOverlays.at(-1) !== dialog.current) return;
    event.preventDefault();
    // A key held down asks once.
    if (!locked && !event.repeat) onClose();
  });

  const backdrop = useEffectEvent(() => ({
    window: dialog.current,
    // A menu is not in `openOverlays`, and closes on the same press.
    isLast: openOverlays.at(-1) === dialog.current && !dialog.current?.querySelector(".ds-menu-list:popover-open"),
    locked,
    closesOutside,
  }));
  const close = useEffectEvent(() => onClose());

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!open || !element) return;
    element.showModal();
    // Not on a button: a ring there would be the first thing seen.
    element.focus({ preventScroll: true });
    openOverlays.push(element);
    // On the document, because the focus is on the body after a focused button goes away.
    const listener = (event: KeyboardEvent) => onKeyDown(event);
    document.addEventListener("keydown", listener);
    const outside = outsidePress(
      () => backdrop(),
      () => close(),
    );
    element.addEventListener("pointerdown", outside.press);
    element.addEventListener("click", outside.click);
    return () => {
      document.removeEventListener("keydown", listener);
      element.removeEventListener("pointerdown", outside.press);
      element.removeEventListener("click", outside.click);
      openOverlays.splice(openOverlays.indexOf(element), 1);
      // Closing while still in the page is what hands the focus back.
      element.close();
    };
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className="ds-dialog-window"
      data-wide={surface.size === "wide" || undefined}
      aria-labelledby={titleId}
      tabIndex={-1}
      // No answer can be pressed again while it fades out.
      inert={!open}
      // The browser would close it on a second Escape, whatever the app decides.
      closedby="none"
      // For a browser that does not know `closedby`.
      onCancel={(event) => event.preventDefault()}
    >
      <DialogSurface {...surface} titleId={titleId} />
    </dialog>
  );
}
