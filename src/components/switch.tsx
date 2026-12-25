import "./switch.css";
// For the keyframes of the busy dot.
import "./dots.css";

type SwitchProps = {
  label: string;
  on: boolean;
  onFlip: () => void;
  size?: "small" | undefined;
  busy?: boolean;
  disabled?: boolean;
};

export function Switch({ label, on, onFlip, size, busy = false, disabled = false }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      className="ds-switch"
      data-small={size === "small" || undefined}
      aria-label={label}
      aria-checked={on}
      aria-busy={busy || undefined}
      aria-disabled={busy || undefined}
      disabled={disabled}
      onClick={busy ? undefined : onFlip}
    >
      <span className="ds-switch-knob" />
    </button>
  );
}
