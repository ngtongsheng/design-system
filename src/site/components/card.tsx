import { useState } from "react";
import { Badge } from "../../components/badge.tsx";
import { Block } from "../../components/block.tsx";
import { Button } from "../../components/button.tsx";
import { Card } from "../../components/card.tsx";
import type { Hue } from "../../components/hue.ts";
import { ProgressBar } from "../../components/progress-bar.tsx";
import { TextField } from "../../components/text-field.tsx";
import { Grid } from "../../layout/grid.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { LiveSwitch } from "./parts/live.tsx";
import { Matrix, Row } from "./parts/specimen.tsx";
import "./card.css";

const hues: Hue[] = ["yellow", "green", "blue", "coral"];

const choices: { title: string; hint: string; hue: Hue }[] = [
  { title: "Reports", hint: "12 items", hue: "yellow" },
  { title: "Backups", hint: "Yesterday", hue: "green" },
  { title: "Archive", hint: "Empty", hue: "blue" },
];

function Choices() {
  const [picked, setPicked] = useState<string>();
  return (
    <Grid min={240} gap={16}>
      {choices.map((choice) => (
        <Card
          key={choice.title}
          {...choice}
          pressed={picked === choice.title}
          onClick={() => setPicked(choice.title)}
        />
      ))}
    </Grid>
  );
}

function Options({ size }: { size?: "small" }) {
  return (
    <Block>
      <Row name="Keep a copy">
        <LiveSwitch label="Keep a copy" start size={size} />
      </Row>
      <Row name="Preview only">
        <LiveSwitch label="Preview only" size={size} />
      </Row>
    </Block>
  );
}

export function CardPage() {
  return (
    <Page title="Card" lead="Things that belong together.">
      <Grid min={300} gap={16} className="own-height">
        <Card title="Options">
          <Options />
        </Card>
        <Card title="Add">
          <Stack direction="row" gap={8}>
            <TextField label="Link" placeholder="Paste a link" size="small" />
            <Button label="Add" size="small" />
          </Stack>
        </Card>
      </Grid>
      <Section title="Colours">
        <Matrix
          gap={8}
          columns={["Yellow", "Green", "Blue", "Coral"]}
          rows={[
            { name: "Default", cells: hues.map((hue) => <Card key={hue} title="Reports" titleLevel={3} hue={hue} />) },
            {
              name: "With a block",
              cells: hues.map((hue) => (
                <Card key={hue} title="Reports" titleLevel={3} hue={hue}>
                  <Block>12 items</Block>
                </Card>
              )),
            },
            {
              name: "Pressed",
              cells: hues.map((hue) => <Card key={hue} title="Reports" titleLevel={3} hue={hue} pressed />),
            },
          ]}
        />
      </Section>
      <Section title="Shades together">
        <Grid min={300} gap={16} className="own-height">
          <Card title="Saving" titleLevel={3} hue="yellow">
            <Block>
              <Row name="Quarterly report">
                <Badge tone="working" white>
                  Working
                </Badge>
              </Row>
              <ProgressBar label="Quarterly report" tone="saving" value={0.6} size="small" />
            </Block>
          </Card>
          <Card title="Options" titleLevel={3} hue="green">
            <Options size="small" />
          </Card>
          <Card title="Add" titleLevel={3} hue="blue">
            <TextField label="Link" placeholder="Paste a link" size="small" />
            <Stack direction="row" gap={8} className="end-actions">
              <Button label="Add" size="small" />
            </Stack>
          </Card>
          <Card title="Storage" titleLevel={3} hue="coral">
            <Block>
              <Row name="Documents">
                <Badge tone="ready" white>
                  3 left
                </Badge>
              </Row>
            </Block>
            <Stack direction="row" gap={8} className="end-actions">
              <Button label="Open" size="small" tone="white" />
            </Stack>
          </Card>
        </Grid>
      </Section>
      <Section title="Gap and size">
        <Grid min={300} gap={16}>
          <Card title="Export" titleLevel={3} hint="Parts that stand apart" gap={16}>
            <TextField label="Name" placeholder="Name the file" size="small" />
            <Options size="small" />
            <Stack direction="row" gap={8} className="end-actions">
              <Button label="Export" size="small" />
            </Stack>
          </Card>
          <Card title="Preview" titleLevel={3} hint="As wide as its class says" className="sized-card">
            <Stack gap={8} align="center" className="fill-card">
              Its content fills the height
            </Stack>
          </Card>
        </Grid>
      </Section>
      <Section title="Without a title">
        <Card label="Storage">12 items, named Storage for a screen reader</Card>
      </Section>
      <Section title="Can be pressed">
        <Choices />
      </Section>
      <Rules
        items={[
          "Base is the card. Soft is a block inside it. Deep is that hue pressed.",
          "Text on a hue is black.",
          "A card without a title takes a label, so it still has a name.",
          "A card you can press is one choice. It holds no buttons.",
          "One level inside a card, never two.",
          "Card and block pad 16 on every side.",
          "Parts sit 8 apart, or 16 when they stand on their own.",
          "A class places and sizes a card. It never changes the look.",
          "Corners step down going in: card 20, block 12.",
          "Space and ground separate. Never frames or shadows.",
        ]}
      />
    </Page>
  );
}
