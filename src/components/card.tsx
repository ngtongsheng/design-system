import type { ReactNode } from "react";
import { Stack } from "../layout/stack.tsx";
import type { Hue } from "./hue.ts";
import "./card.css";
import "./hue.css";

type CardProps = { title?: string; hue?: Hue; pressed?: boolean; children?: ReactNode };

/** A card, white or in a hue. */
export function Card({ title, hue, pressed = false, children }: CardProps) {
  return (
    <Stack gap={8} className="ds-card" data-hue={hue} data-pressed={pressed || undefined}>
      {title && <b className="ds-card-title">{title}</b>}
      {children}
    </Stack>
  );
}

/** A card that is one choice. */
export function CardButton({ title, detail, hue }: { title: string; detail: string; hue: Hue }) {
  return (
    <button type="button" className="ds-card ds-card-button" data-hue={hue}>
      <Stack as="span" gap={8}>
        <b className="ds-card-title">{title}</b>
        <small>{detail}</small>
      </Stack>
    </button>
  );
}
