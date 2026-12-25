import type { HTMLAttributes } from "react";
import type { Gap, LayoutElement } from "./gap.ts";
import "./layout.css";

type StackProps = HTMLAttributes<HTMLElement> & {
  direction?: "row" | "column";
  gap: Gap;
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  wrap?: boolean;
  as?: LayoutElement;
};

export function Stack({
  direction = "column",
  gap,
  align,
  wrap = false,
  as: Element = "div",
  className,
  ...rest
}: StackProps) {
  return (
    <Element
      {...rest}
      className={className ? `ds-stack ${className}` : "ds-stack"}
      data-direction={direction}
      data-gap={gap}
      data-align={align}
      data-wrap={wrap || undefined}
    />
  );
}
