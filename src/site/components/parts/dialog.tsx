import { type ReactNode, type Ref, useId } from "react";
import { Stack } from "../../../layout/stack.tsx";
import type { Hue } from "./hue.ts";
import "./dialog.css";
import "./hue.css";

type DialogProps = {
  title: string;
  /** Sits close under the title. */
  detail?: ReactNode;
  /** The safe answer first, the act last. */
  answers: ReactNode;
  hue?: Hue;
  narrow?: boolean;
  children?: ReactNode;
};

/** The surface of a dialog, without the window behind it. */
export function DialogSurface({
  title,
  titleId,
  detail,
  answers,
  hue,
  narrow = false,
  children,
}: DialogProps & { titleId?: string }) {
  return (
    <Stack gap={16} className="dialog" data-hue={hue} data-narrow={narrow || undefined}>
      <Stack gap={8}>
        <b id={titleId} className="dialog-title">
          {title}
        </b>
        {detail}
      </Stack>
      {children}
      <Stack direction="row" gap={8} className="dialog-answers">
        {answers}
      </Stack>
    </Stack>
  );
}

/** Opens with `showModal()` on its ref. The browser keeps focus inside and closes it on Esc. */
export function Dialog({ ref, ...surface }: DialogProps & { ref: Ref<HTMLDialogElement> }) {
  const titleId = useId();
  return (
    <dialog ref={ref} className="dialog-window" aria-labelledby={titleId}>
      <DialogSurface {...surface} titleId={titleId} />
    </dialog>
  );
}
