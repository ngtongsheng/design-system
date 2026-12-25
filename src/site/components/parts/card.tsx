import type { ReactNode } from "react";
import { Stack } from "../../../layout/stack.tsx";
import type { Hue } from "./hue.ts";
import "./card.css";
import "./hue.css";

type CardProps = { title: string; hue?: Hue; pressed?: boolean; children?: ReactNode };

/** A titled card, white or in a hue. */
export function Card({ title, hue, pressed = false, children }: CardProps) {
  return (
    <Stack gap={8} className="card" data-hue={hue} data-pressed={pressed || undefined}>
      <b className="card-title">{title}</b>
      {children}
    </Stack>
  );
}

/** The one level inside a card. */
export function Block({ children }: { children: ReactNode }) {
  return (
    <Stack gap={8} className="block">
      {children}
    </Stack>
  );
}

/** A card that is one choice. */
export function CardButton({ title, detail, hue }: { title: string; detail: string; hue: Hue }) {
  return (
    <button type="button" className="card card-button" data-hue={hue}>
      <Stack as="span" gap={8}>
        <b className="card-title">{title}</b>
        <small>{detail}</small>
      </Stack>
    </button>
  );
}
