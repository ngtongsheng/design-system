import { type CSSProperties, useState } from "react";
import "./slider.css";

type SliderProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  small?: boolean;
  disabled?: boolean;
};

const mostDots = 5;

export function Slider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  small = false,
  disabled = false,
}: SliderProps) {
  const [dragging, setDragging] = useState(false);
  const share = (value - min) / (max - min);
  const stops = Math.round((max - min) / step) + 1;
  const dots = stops <= mostDots ? Array.from({ length: stops }, (_, index) => index / (stops - 1)) : [];
  const position: CSSProperties & Record<"--share", number> = { "--share": share };

  return (
    <span
      className="ds-slider"
      style={position}
      data-small={small || undefined}
      data-disabled={disabled || undefined}
      data-dragging={(dragging && dots.length === 0) || undefined}
    >
      <span className="ds-slider-track">
        <span className="ds-slider-fill" />
        {dots.map((dot) => {
          const place: CSSProperties & Record<"--dot", number> = { "--dot": dot };
          return <span key={dot} className="ds-slider-dot" style={place} data-passed={dot <= share || undefined} />;
        })}
      </span>
      <span className="ds-slider-knob" />
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        onPointerMove={(event) => setDragging(event.buttons > 0)}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        onLostPointerCapture={() => setDragging(false)}
      />
    </span>
  );
}
