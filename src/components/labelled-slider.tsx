import type { ReactNode } from "react";
import { Stack } from "../layout/stack.tsx";
import { Slider, type SliderProps } from "./slider.tsx";
import "./labelled-slider.css";

type LabelledSliderProps = SliderProps & {
  /** Makes the shown value a button, such as for typing it. */
  onTextPress?: (button: HTMLButtonElement) => void;
};

/** A slider with its name and value above it. */
export function LabelledSlider({ onTextPress, ...slider }: LabelledSliderProps) {
  const { label, value, text, disabled } = slider;
  const shown: ReactNode = text ?? value;

  return (
    <Stack gap={8} className="ds-labelled-slider">
      <Stack direction="row" gap={8} align="center" className="ds-labelled-slider-head">
        <span className="ds-labelled-slider-name">{label}</span>
        {onTextPress ? (
          <button
            type="button"
            className="ds-labelled-slider-value"
            aria-label={`${label}: ${shown ?? ""}`}
            disabled={disabled || value === null}
            onClick={(event) => onTextPress(event.currentTarget)}
          >
            {shown}
          </button>
        ) : (
          <span className="ds-labelled-slider-value">{shown}</span>
        )}
      </Stack>
      <Slider {...slider} />
    </Stack>
  );
}
