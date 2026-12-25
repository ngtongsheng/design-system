import { useRef, useState } from "react";
import { Grid } from "../layout/grid.tsx";
import { Stack } from "../layout/stack.tsx";
import { canConnect, type Hue, hueColours, pointCentre, points, type Stroke } from "./logo-mark.ts";
import { LogoSvg } from "./logo-svg.tsx";
import "./logo-maker.css";

const hues = Object.keys(hueColours) as Hue[];

const sample: Stroke[] = [
  { from: 6, to: 2, hue: "yellow" },
  { from: 0, to: 0, hue: "blue" },
  { from: 8, to: 8, hue: "white" },
];

const percent = (position: number) => `${(position / 1024) * 100}%`;

export function LogoMaker() {
  const [strokes, setStrokes] = useState(sample);
  const [hue, setHue] = useState<Hue>("yellow");
  const [from, setFrom] = useState<number | null>(null);
  const [name, setName] = useState("Timer");
  const [copyLabel, setCopyLabel] = useState("Copy SVG");
  const exported = useRef<SVGSVGElement>(null);

  function pick(point: number) {
    setCopyLabel("Copy SVG");
    if (from === null || !canConnect(from, point)) {
      setFrom(point);
      return;
    }
    setStrokes([...strokes, { from, to: point, hue }]);
    setFrom(null);
  }

  function replace(next: Stroke[]) {
    setStrokes(next);
    setFrom(null);
    setCopyLabel("Copy SVG");
  }

  function copy() {
    const markup = exported.current?.outerHTML;
    if (!markup) return;
    navigator.clipboard.writeText(markup).then(
      () => setCopyLabel("Copied"),
      () => setCopyLabel("Copy blocked"),
    );
  }

  return (
    <Grid min={300} gap={16}>
      <Stack gap={24} align="center" className="maker-card">
        <div className="maker-pad">
          <LogoSvg strokes={strokes} size={280} grid />
          {points.map((point) => {
            const { x, y } = pointCentre(point);
            return (
              <button
                key={point}
                type="button"
                className="maker-point"
                style={{ left: percent(x), top: percent(y) }}
                aria-label={`Point ${point + 1}`}
                aria-pressed={point === from}
                onClick={() => pick(point)}
              />
            );
          })}
        </div>
        <Stack gap={16} align="center">
          <Stack direction="row" gap={8} wrap>
            {hues.map((option) => (
              <button
                key={option}
                type="button"
                className="maker-hue"
                style={{ background: hueColours[option] }}
                data-hue={option}
                aria-label={option}
                aria-pressed={option === hue}
                onClick={() => setHue(option)}
              />
            ))}
          </Stack>
          <Stack direction="row" gap={8}>
            <button
              type="button"
              className="button button-small button-quiet"
              onClick={() => replace(strokes.slice(0, -1))}
            >
              Undo
            </button>
            <button type="button" className="button button-small button-quiet" onClick={() => replace([])}>
              Clear
            </button>
          </Stack>
        </Stack>
      </Stack>
      <Stack gap={24} align="center" className="maker-card">
        <Stack gap={24} align="center" className="maker-preview">
          <Stack direction="row" gap={16} align="center" className="maker-lockup">
            <LogoSvg strokes={strokes} size={64} />
            <span>{name}</span>
          </Stack>
          <Stack direction="row" gap={8} align="center">
            <LogoSvg strokes={strokes} size={32} />
            <LogoSvg strokes={strokes} size={16} />
          </Stack>
        </Stack>
        <Stack direction="row" gap={16} align="center" wrap className="maker-name">
          <input
            className="maker-input"
            aria-label="App name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <button type="button" className="button button-small button-black" onClick={copy}>
            {copyLabel}
          </button>
        </Stack>
        <div hidden>
          <LogoSvg ref={exported} strokes={strokes} size={1024} />
        </div>
      </Stack>
    </Grid>
  );
}
