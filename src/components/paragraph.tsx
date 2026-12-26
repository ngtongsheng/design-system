import type { ReactNode } from "react";
import "./paragraph.css";

type ParagraphProps = {
  /** A quieter note. */
  tone?: "soft";
  /** Keeps the line breaks of the text. */
  keepLines?: boolean;
  /** Text, with at most a drawing or a link in the line. */
  children: ReactNode;
};

/** A sentence or two that a screen or dialog says. */
export function Paragraph({ tone, keepLines, children }: ParagraphProps) {
  return (
    <p className="ds-paragraph" data-tone={tone} data-keep-lines={keepLines || undefined}>
      {children}
    </p>
  );
}
