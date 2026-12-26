import "./paragraph.css";

/** A sentence or two that a screen or dialog says. */
export function Paragraph({ children }: { children: string }) {
  return <p className="ds-paragraph">{children}</p>;
}
