import { type CSSProperties, useState } from "react";
import { sliderShare, sliderStops } from "./slider-math.ts";
import "./slider.css";

type SliderProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number | "any";
  /** Read out instead of the number. */
  text?: string;
  size?: "small";
  disabled?: boolean;
};

export function Slider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  text,
  size,
  disabled = false,
}: SliderProps) {
  const [dragging, setDragging] = useState(false);
  const share = sliderShare(value, min, max);
  const dots = sliderStops(min, max, step);
  const position: CSSProperties & Record<"--share", number> = { "--share": share };

  return (
    <span
      className="ds-slider"
      style={position}
      data-small={size === "small" || undefined}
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
        aria-valuetext={text}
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
