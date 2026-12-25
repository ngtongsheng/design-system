import type { CSSProperties, HTMLAttributes } from "react";
import type { Gap, LayoutElement } from "./gap.ts";
import "./layout.css";

type Columns =
  /** Smallest column width in px; columns drop when they would get narrower. */
  | { min: number; columns?: never }
  /** A number of equal columns, at any width. */
  | { columns: number; min?: never };

type GridProps = HTMLAttributes<HTMLElement> &
  Columns & {
    gap: Gap;
    as?: LayoutElement;
  };

export function Grid({ min, columns, gap, as: Element = "div", className, style, ...rest }: GridProps) {
  const sizes: CSSProperties & Partial<Record<"--grid-min" | "--grid-columns", string | number>> = {
    ...style,
    ...(columns === undefined ? { "--grid-min": `${min}px` } : { "--grid-columns": columns }),
  };
  return (
    <Element
      {...rest}
      className={className ? `ds-grid ${className}` : "ds-grid"}
      data-columns={columns}
      data-gap={gap}
      style={sizes}
    />
  );
}
