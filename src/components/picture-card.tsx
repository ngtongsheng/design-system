import type { ComponentProps, ReactNode } from "react";
import "./picture-card.css";

type PictureCardProps = Pick<
  ComponentProps<"button">,
  "id" | "ref" | "tabIndex" | "onClick" | "onDoubleClick" | "onKeyDown" | "onFocus"
> & {
  /** Shown square and flush to the edge. An image is cut to fit, never stretched. */
  picture: ReactNode;
  selected: boolean;
  /** Places and sizes the card, never its look. */
  className?: string;
  /** The caption under the picture. */
  children?: ReactNode;
};

/** A picture over its caption. An option of the `listbox` around it, which moves `tabIndex` and the selection. */
export function PictureCard({ picture, selected, className, children, ...button }: PictureCardProps) {
  return (
    <button
      {...button}
      type="button"
      role="option"
      aria-selected={selected}
      className={className ? `ds-picture-card ${className}` : "ds-picture-card"}
    >
      <span className="ds-picture-card-picture">{picture}</span>
      <span className="ds-picture-card-caption">{children}</span>
    </button>
  );
}
