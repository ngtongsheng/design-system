import { Grid } from "../../layout/grid.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Card, Page, Section, Table } from "../page.tsx";
import "./philosophy.css";

const principles = [
  [
    "Less is more",
    "Each screen does one job. Every extra control, word or setting must earn its place, and most don’t.",
  ],
  [
    "It explains itself",
    "Shape, place and state say what a thing does. No captions, no tours. If it needs a sentence, redesign it.",
  ],
  ["A well-made instrument", "You see the value, move it, and the result is there at once."],
  ["Nothing hidden", "What is happening, and what happens next, is visible on screen."],
  ["Calm", "Soft, warm and steady, even when something fails. Nothing asks for attention it has not earned."],
];

const firstSeconds = [
  ["I know what to do", "Nothing to learn."],
  ["I trust this", "It is honest and predictable."],
  ["It gets out of my way", "Quiet and fast. Your work comes first."],
];

function Cards({ cards }: { cards: string[][] }) {
  return (
    <Grid min={240} gap={16}>
      {cards.map(([title, text]) => (
        <Card key={title} title={title} lines={[text]} />
      ))}
    </Grid>
  );
}

export function Philosophy() {
  return (
    <Page title="Philosophy">
      <Stack gap={24}>
        <p className="motto">Less, until nothing needs explaining.</p>
        <p className="lead">
          If something is obvious, we don't tell you what to do with it. The interface is the instruction.
        </p>
      </Stack>
      <Section title="Principles">
        <Cards cards={principles} />
      </Section>
      <Section title="The first five seconds">
        <Cards cards={firstSeconds} />
      </Section>
      <Section title="We never">
        <Table
          head={["", "Instead"]}
          rows={[
            ["Add text to explain a control", "Make the control obvious"],
            ["Ask you to choose what we can decide", "Pick a good default"],
            ["Fill a toolbar", "One main action; the rest where it is used"],
            ["Interrupt, nag or upsell", "Show state in place"],
          ]}
        />
      </Section>
      <Section title="When principles collide">
        <Table
          head={["Collision", "Winner"]}
          rows={[
            ["Show how it works, or show less", "Show less. Reveal the workings where the work happens."],
            ["A clever control, or a familiar one", "Familiar. Obvious beats new."],
            ["A setting, or a default", "Default."],
          ]}
        />
      </Section>
    </Page>
  );
}
