import { Button } from "../../components/button.tsx";
import { Grid } from "../../layout/grid.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import "./accessibility.css";

const contrasts = [
  { pair: "on page", ground: "page", ink: "ink", ratio: "14.8" },
  { pair: "soft on page", ground: "page", ink: "ink-soft", ratio: "6.7" },
  { pair: "on ink", ground: "ink", ink: "on-ink", ratio: "16.5" },
  { pair: "on yellow", ground: "yellow", ink: "on-hue", ratio: "11.0" },
  { pair: "on green", ground: "green", ink: "on-hue", ratio: "9.7" },
  { pair: "on blue", ground: "blue", ink: "on-hue", ratio: "9.5" },
  { pair: "on coral", ground: "coral", ink: "on-hue", ratio: "9.1" },
  { pair: "on danger", ground: "danger", ink: "on-danger", ratio: "6.1" },
];

export function Accessibility() {
  return (
    <Page title="Accessibility" lead="If some people cannot use it, it is not simple.">
      <Section title="Contrast">
        <Grid min={150} gap={16}>
          {contrasts.map(({ pair, ground, ink, ratio }) => (
            <div key={pair} className="contrast" style={{ background: `var(--${ground})`, color: `var(--${ink})` }}>
              <b>Aa</b>
              <span>{pair}</span>
              <small>{ratio}</small>
            </div>
          ))}
        </Grid>
      </Section>
      <Section title="Focus">
        <Stack direction="row" gap={24} align="center" className="stage">
          <Button label="Settings" tone="quiet" className="focus-sample" />
        </Stack>
      </Section>
      <Rules
        items={[
          "Everything works from the keyboard.",
          "Closing a dialog returns you to where you were.",
          "Colour never speaks alone: a word or icon goes with it.",
        ]}
      />
    </Page>
  );
}
