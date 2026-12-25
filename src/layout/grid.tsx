import type { CSSProperties, HTMLAttributes } from "react";
import type { Gap, LayoutElement } from "./gap.ts";
import "./layout.css";

type GridProps = HTMLAttributes<HTMLElement> & {
  /** Smallest column width in px; columns drop when they would get narrower. */
  min: number;
  gap: Gap;
  as?: LayoutElement;
};

export function Grid({ min, gap, as: Element = "div", className, style, ...rest }: GridProps) {
  const columns: CSSProperties & Record<"--grid-min", string> = { ...style, "--grid-min": `${min}px` };
  return (
    <Element {...rest} className={className ? `ds-grid ${className}` : "ds-grid"} data-gap={gap} style={columns} />
  );
}
