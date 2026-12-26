import type { ReactNode } from "react";
import { Stack } from "../layout/stack.tsx";
import type { Hue } from "./hue.ts";
import "./card.css";
import "./hue.css";

type CardProps = {
  /** A heading, except in a card that is one button. */
  title?: string | undefined;
  /** 3 for a card under an `h2` of the screen. */
  titleLevel?: 2 | 3;
  /** The accessible name of the card. */
  label?: string;
  /** A quieter line under the title. */
  hint?: string;
  hue?: Hue;
  pressed?: boolean;
  /** Makes the whole card one button. It then holds no other control. */
  onClick?: () => void;
  /** 16 separates the parts of the card. The hint stays close to the title. */
  gap?: 8 | 16;
  /** Places and sizes the card, never its look. */
  className?: string;
  children?: ReactNode;
};

/** A card, white or in a hue. */
export function Card({
  title,
  titleLevel = 2,
  label,
  hint,
  hue,
  pressed,
  onClick,
  gap = 8,
  className,
  children,
}: CardProps) {
  // A button holds no heading.
  const Title = onClick ? "b" : (`h${titleLevel}` as const);
  const content = (
    <>
      {(title || hint) && (
        <Stack as={onClick ? "span" : "div"} gap={8}>
          {title && <Title className="ds-card-title">{title}</Title>}
          {hint && <small className="ds-card-hint">{hint}</small>}
        </Stack>
      )}
      {children}
    </>
  );
  if (onClick) {
    return (
      <button
        type="button"
        className={className ? `ds-card ds-card-button ${className}` : "ds-card ds-card-button"}
        data-hue={hue}
        data-pressed={pressed || undefined}
        aria-pressed={pressed}
        aria-label={label}
        onClick={onClick}
      >
        <Stack as="span" gap={gap} className="ds-card-button-content">
          {content}
        </Stack>
      </button>
    );
  }
  return (
    <Stack
      gap={gap}
      className={className ? `ds-card ${className}` : "ds-card"}
      data-hue={hue}
      data-pressed={pressed || undefined}
      role={label ? "group" : undefined}
      aria-label={label}
    >
      {content}
    </Stack>
  );
}
