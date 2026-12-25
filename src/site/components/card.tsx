import { Badge } from "../../components/badge.tsx";
import { Block } from "../../components/block.tsx";
import { Button } from "../../components/button.tsx";
import { Card, CardButton } from "../../components/card.tsx";
import type { Hue } from "../../components/hue.ts";
import { ProgressBar } from "../../components/progress-bar.tsx";
import { Switch } from "../../components/switch.tsx";
import { TextField } from "../../components/text-field.tsx";
import { Grid } from "../../layout/grid.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { Matrix, Row } from "./parts/specimen.tsx";
import "./card.css";

const hues: Hue[] = ["yellow", "green", "blue", "coral"];

function Options({ small }: { small?: boolean }) {
  return (
    <Block>
      <Row name="Keep a copy">
        <Switch label="Keep a copy" defaultOn small={small} />
      </Row>
      <Row name="Preview only">
        <Switch label="Preview only" small={small} />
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
            <TextField label="Link" placeholder="Paste a link" small />
            <Button label="Add" small />
          </Stack>
        </Card>
      </Grid>
      <Section title="Colours">
        <Matrix
          gap={8}
          columns={["Yellow", "Green", "Blue", "Coral"]}
          rows={[
            { name: "Default", cells: hues.map((hue) => <Card key={hue} title="Reports" hue={hue} />) },
            {
              name: "With a block",
              cells: hues.map((hue) => (
                <Card key={hue} title="Reports" hue={hue}>
                  <Block>12 items</Block>
                </Card>
              )),
            },
            { name: "Pressed", cells: hues.map((hue) => <Card key={hue} title="Reports" hue={hue} pressed />) },
          ]}
        />
      </Section>
      <Section title="Shades together">
        <Grid min={300} gap={16} className="own-height">
          <Card title="Saving" hue="yellow">
            <Block>
              <Row name="Quarterly report">
                <Badge state="working" white>
                  Working
                </Badge>
              </Row>
              <ProgressBar label="Quarterly report" state="saving" value={0.6} small />
            </Block>
          </Card>
          <Card title="Options" hue="green">
            <Options small />
          </Card>
          <Card title="Add" hue="blue">
            <TextField label="Link" placeholder="Paste a link" small />
            <Stack direction="row" gap={8} className="end-actions">
              <Button label="Add" small />
            </Stack>
          </Card>
          <Card title="Storage" hue="coral">
            <Block>
              <Row name="Documents">
                <Badge state="ready" white>
                  3 left
                </Badge>
              </Row>
            </Block>
            <Stack direction="row" gap={8} className="end-actions">
              <Button label="Open" small tone="white" />
            </Stack>
          </Card>
        </Grid>
      </Section>
      <Section title="Can be pressed">
        <Grid min={240} gap={16}>
          <CardButton title="Reports" detail="12 items" hue="yellow" />
          <CardButton title="Backups" detail="Yesterday" hue="green" />
          <CardButton title="Archive" detail="Empty" hue="blue" />
        </Grid>
      </Section>
      <Rules
        items={[
          "Base is the card. Soft is a block inside it. Deep is that hue pressed.",
          "Text on a hue is black.",
          "A card you can press is one choice. It holds no buttons.",
          "One level inside a card, never two.",
          "Card and block pad 16 on every side.",
          "Corners step down going in: card 20, block 12.",
          "Space and ground separate. Never frames or shadows.",
        ]}
      />
    </Page>
  );
}
