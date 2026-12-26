import { type CSSProperties, type KeyboardEvent, useEffect, useEffectEvent, useRef, useState } from "react";
import { sliderShare, sliderStops } from "./slider-math.ts";
import "./slider.css";

const arrows: Readonly<Record<string, 1 | -1>> = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 };

export type SliderProps = {
  label: string;
  /** `null`: unknown, so an empty bar with no knob that cannot be used. */
  value: number | null;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number | "any";
  /** Read out instead of the number. */
  text?: string;
  size?: "small";
  disabled?: boolean;
  /** A second place on the bar, such as the value before. */
  mark?: number | null;
  /** Once, before the first change of a drag. */
  onDragStart?: () => void;
  /** Once after each start, also when the drag is cut short or the slider goes away. */
  onDragEnd?: () => void;
  /** An arrow key, for steps that are not even along the bar. The app moves the value. */
  onStep?: (direction: 1 | -1) => void;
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
  mark = null,
  onDragStart,
  onDragEnd,
  onStep,
}: SliderProps) {
  const [dragging, setDragging] = useState(false);
  const unusable = disabled || value === null;
  const share = sliderShare(value, min, max);
  const marked = sliderShare(mark, min, max);
  const dots = sliderStops(min, max, step);
  const position: CSSProperties & Record<"--share", number> = { "--share": share ?? 0 };
  const markPlace: CSSProperties & Record<"--mark", number> = { "--mark": marked ?? 0 };

  /** The pointer that drags. */
  const held = useRef<number | null>(null);
  const endDrag = () => {
    if (held.current === null) return;
    held.current = null;
    onDragEnd?.();
  };
  const releaseDrag = (pointer: number) => {
    if (held.current === pointer) endDrag();
  };
  // A slider that goes away or stops being usable may never be told of the release.
  const cutDragShort = useEffectEvent(endDrag);
  useEffect(() => () => cutDragShort(), []);
  useEffect(() => {
    if (unusable) cutDragShort();
  }, [unusable]);

  const takeStep = (event: KeyboardEvent) => {
    const direction = arrows[event.key];
    if (!onStep || !direction) return;
    // Else the input moves the value too.
    event.preventDefault();
    onStep(direction);
  };

  return (
    <span
      className="ds-slider"
      style={position}
      data-small={size === "small" || undefined}
      data-disabled={unusable || undefined}
      data-dragging={(dragging && dots.length === 0) || undefined}
    >
      <span className="ds-slider-track">
        {share !== null && <span className="ds-slider-fill" />}
        {dots.map((dot) => {
          const place: CSSProperties & Record<"--dot", number> = { "--dot": dot };
          return (
            <span
              key={dot}
              className="ds-slider-dot"
              style={place}
              data-passed={(share !== null && dot <= share) || undefined}
            />
          );
        })}
      </span>
      {marked !== null && <span className="ds-slider-mark" style={markPlace} />}
      {share !== null && <span className="ds-slider-knob" />}
      <input
        type="range"
        aria-label={label}
        aria-valuetext={text}
        min={min}
        max={max}
        step={step}
        value={value ?? min}
        disabled={unusable}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        onKeyDown={takeStep}
        // The input holds the pointer itself: capturing it again stops its drag in WebKit.
        onPointerDown={(event) => {
          if (unusable || event.button !== 0 || held.current !== null) return;
          held.current = event.pointerId;
          onDragStart?.();
        }}
        onPointerMove={(event) => {
          setDragging(event.buttons > 0);
          // A release that was never told.
          if (event.buttons === 0) releaseDrag(event.pointerId);
        }}
        onPointerUp={(event) => {
          setDragging(false);
          releaseDrag(event.pointerId);
        }}
        onPointerCancel={(event) => {
          setDragging(false);
          releaseDrag(event.pointerId);
        }}
        onLostPointerCapture={(event) => {
          setDragging(false);
          releaseDrag(event.pointerId);
        }}
      />
    </span>
  );
}
