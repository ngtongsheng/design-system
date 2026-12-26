import "./progress-bar.css";

type ProgressBarProps = {
  label: string;
  /** `saving` is black, for a block of a hue. `waiting` and `idle` stand still. */
  tone?: "working" | "done" | "failed" | "saving" | "waiting" | "idle";
  /** From 0 to 1. Absent when the length is unknown. */
  value?: number;
  size?: "small" | undefined;
};

export function ProgressBar({ label, tone = "working", value, size }: ProgressBarProps) {
  return (
    <progress
      className="ds-progress"
      data-tone={tone}
      data-small={size === "small" || undefined}
      aria-label={label}
      max={1}
      value={value}
    />
  );
}
