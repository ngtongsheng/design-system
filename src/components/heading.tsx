import "./heading.css";

type HeadingProps = {
  /** Its place in the outline of the screen. The name in `AppShell` is the `h1`. */
  level: 1 | 2 | 3 | 4;
  /** How it looks, whatever the level: 36, 22, 18 or 14. */
  size?: "display" | "title" | "large" | "body";
  /** Cut off with an ellipsis where it would wrap. */
  oneLine?: boolean;
  children: string;
};

export function Heading({ level, size = "title", oneLine = false, children }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className="ds-heading"
      data-size={size}
      data-one-line={oneLine || undefined}
      title={oneLine ? children : undefined}
    >
      {children}
    </Tag>
  );
}
