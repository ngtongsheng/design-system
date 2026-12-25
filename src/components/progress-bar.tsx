import "./progress-bar.css";

type ProgressBarProps = {
  label: string;
  /** `saving` is black, for a block of a hue. */
  state?: "working" | "done" | "failed" | "saving";
  /** From 0 to 1. Absent when the length is unknown. */
  value?: number;
  small?: boolean;
};

export function ProgressBar({ label, state = "working", value, small = false }: ProgressBarProps) {
  return (
    <progress
      className="ds-progress"
      data-state={state}
      data-small={small || undefined}
      aria-label={label}
      max={1}
      value={value}
    />
  );
}
