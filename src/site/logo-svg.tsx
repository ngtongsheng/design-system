import type { Ref } from "react";
import { hueColours, pointCentre, points, type Stroke, strokeRect } from "./logo-mark.ts";

type LogoSvgProps = {
  strokes: Stroke[];
  size: number;
  /** Shows the nine points, for drawing. */
  grid?: boolean;
  ref?: Ref<SVGSVGElement>;
};

export function LogoSvg({ strokes, size, grid = false, ref }: LogoSvgProps) {
  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 1024 1024"
      aria-hidden="true"
    >
      <rect width="1024" height="1024" rx="224" fill="#16211e" />
      {grid &&
        points.map((point) => {
          const { x, y } = pointCentre(point);
          return <circle key={point} cx={x} cy={y} r="88" fill="#ffffff14" />;
        })}
      {strokes.map(({ from, to, hue }, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: strokes have no identity and only the last is ever removed
        <rect key={index} {...strokeRect(from, to)} fill={hueColours[hue]} />
      ))}
    </svg>
  );
}
