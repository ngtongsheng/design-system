import { Grid } from "../../layout/grid.tsx";
import { LogoMaker } from "../logo-maker.tsx";
import type { Hue, Stroke } from "../logo-mark.ts";
import { LogoSvg } from "../logo-svg.tsx";
import { Page, Rules, Section } from "../page.tsx";
import "./logo-system.css";

const line = (from: number, to: number, hue: Hue): Stroke => ({ from, to, hue });

const examples: Stroke[][] = [
  [line(1, 7, "coral"), line(3, 5, "white")],
  [line(1, 3, "green"), line(1, 5, "green"), line(6, 8, "white")],
  [line(0, 8, "blue"), line(2, 6, "white")],
  [line(6, 6, "blue"), line(7, 4, "green"), line(8, 2, "yellow")],
  [line(0, 4, "blue"), line(4, 2, "blue"), line(6, 8, "white")],
  [line(0, 4, "green"), line(4, 6, "green"), line(5, 5, "white")],
  [line(0, 2, "yellow"), line(3, 5, "white"), line(6, 7, "yellow")],
  [line(6, 2, "coral"), line(0, 0, "white"), line(8, 8, "white")],
];

export function LogoSystem() {
  return (
    <Page title="Logo system" lead="A logo is chosen, not drawn.">
      <Grid min={96} gap={24} className="ds-card logo-examples">
        {examples.map((strokes, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: the list is fixed
          <LogoSvg key={index} strokes={strokes} size={96} />
        ))}
      </Grid>
      <Section title="Make one">
        <LogoMaker />
      </Section>
      <Rules
        items={[
          "Two points make a line. The same point twice makes a dot.",
          "Lines run straight or at 45°.",
          "A second hue only when it says which part is which.",
          "The favicon is 16px. If the mark does not read there, take a shape away.",
        ]}
      />
    </Page>
  );
}
