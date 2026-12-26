import { Button } from "../../components/button.tsx";
import { Grid } from "../../layout/grid.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import "./spacing.css";

const gaps = [8, 16, 24] as const;

const steps = [
  { gap: 8, hue: "var(--yellow-soft)", meaning: "belongs together" },
  { gap: 16, hue: "var(--blue-soft)", meaning: "inside a group, and between groups" },
  { gap: 24, hue: "var(--coral-soft)", meaning: "apart from the edge" },
];

function Item({ name }: { name: string }) {
  return (
    <Stack direction="row" gap={8} align="center" className="demo-item">
      <b>{name}</b>
      <i />
    </Stack>
  );
}

const Block = () => <i className="demo-block" />;

export function Spacing() {
  return (
    <Page title="Spacing and layout" lead="Space shows what belongs together, so lines do not have to.">
      <Stack direction="row" gap={24} align="center" wrap className="spacing-demo">
        <div className="demo-window">
          <Stack gap={16} className="demo-body">
            <Stack direction="row" gap={8} align="center" className="demo-head">
              <b>Items</b>
              <Button label="Add" size="small" />
            </Stack>
            <div className="demo-card">
              <Stack gap={8} className="demo-group">
                <Item name="Quarterly report" />
                <Item name="Meeting notes" />
              </Stack>
            </div>
            <div className="demo-card">
              <Stack gap={8} className="demo-group">
                <Item name="A very long item name that does not fit its column, so it is cut short" />
              </Stack>
            </div>
          </Stack>
        </div>
        <Stack gap={16} className="spacing-key">
          {steps.map(({ gap, hue, meaning }) => (
            <Stack key={gap} direction="row" gap={8} align="center" className="spacing-step">
              <i style={{ background: hue }} />
              <b>{gap}</b>
              <span>{meaning}</span>
            </Stack>
          ))}
        </Stack>
      </Stack>
      <Rules
        items={[
          "Extra room goes to content. Controls keep their size.",
          "Long text stays narrow, about 70 characters a line.",
        ]}
      />
      <Section title="Stack">
        <Stack direction="row" gap={24} align="start" wrap className="layout-demo">
          {gaps.map((gap) => (
            <Stack key={gap} gap={8} align="center">
              <Stack direction={gap === 24 ? "column" : "row"} gap={gap}>
                <Block />
                <Block />
                <Block />
              </Stack>
              <b>{gap}</b>
            </Stack>
          ))}
        </Stack>
      </Section>
      <Section title="Grid">
        <Grid min={180} gap={16} className="layout-demo">
          <Block />
          <Block />
          <Block />
          <Block />
          <Block />
          <Block />
        </Grid>
      </Section>
      <Grid columns={3} gap={16} className="layout-demo">
        <Block />
        <Block />
        <Block />
      </Grid>
      <Rules
        items={[
          "Space between things comes from a Stack or a Grid. Never from margin.",
          "The gap is 8, 16 or 24.",
          "Separate cards are 16 apart.",
          "A Stack is one row or one column. A Grid drops columns when the window narrows, or keeps a set number of equal ones.",
        ]}
      />
    </Page>
  );
}
