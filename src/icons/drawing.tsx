type DrawingProps = {
  /** On a 24 by 24 grid. */
  path: string;
  size?: number | undefined;
  /** A solid shape instead of a 2px line. */
  filled?: boolean;
};

/** An app draws its own icon with this, so it looks like the rest. */
export function Drawing({ path, size = 24, filled = false }: DrawingProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}
