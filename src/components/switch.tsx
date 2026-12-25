import { useState } from "react";
import "./switch.css";
// For the keyframes of the busy dot.
import "./dots.css";

type SwitchProps = { label: string; defaultOn?: boolean; small?: boolean; busy?: boolean; disabled?: boolean };

export function Switch({ label, defaultOn = false, small = false, busy = false, disabled = false }: SwitchProps) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      type="button"
      role="switch"
      className="ds-switch"
      data-small={small || undefined}
      aria-label={label}
      aria-checked={on}
      aria-busy={busy || undefined}
      aria-disabled={busy || undefined}
      disabled={disabled}
      onClick={busy ? undefined : () => setOn(!on)}
    >
      <span className="ds-switch-knob" />
    </button>
  );
}
