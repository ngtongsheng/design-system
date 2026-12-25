import "./progress-bar.css";

type ProgressBarProps = {
  label: string;
  /** `saving` is black, for a block of a hue. */
  tone?: "working" | "done" | "failed" | "saving";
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
