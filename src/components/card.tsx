import type { ReactNode } from "react";
import { Stack } from "../layout/stack.tsx";
import type { Hue } from "./hue.ts";
import "./card.css";
import "./hue.css";

type CardProps = {
  title?: string;
  /** A quieter line under the title. */
  hint?: string;
  hue?: Hue;
  pressed?: boolean;
  /** Makes the whole card one button. It then holds no other control. */
  onClick?: () => void;
  children?: ReactNode;
};

/** A card, white or in a hue. */
export function Card({ title, hint, hue, pressed, onClick, children }: CardProps) {
  const content = (
    <>
      {title && <b className="ds-card-title">{title}</b>}
      {hint && <small className="ds-card-hint">{hint}</small>}
      {children}
    </>
  );
  if (onClick) {
    return (
      <button
        type="button"
        className="ds-card ds-card-button"
        data-hue={hue}
        data-pressed={pressed || undefined}
        aria-pressed={pressed}
        onClick={onClick}
      >
        <Stack as="span" gap={8}>
          {content}
        </Stack>
      </button>
    );
  }
  return (
    <Stack gap={8} className="ds-card" data-hue={hue} data-pressed={pressed || undefined}>
      {content}
    </Stack>
  );
}
