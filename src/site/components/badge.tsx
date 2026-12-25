import { Badge, type BadgeState } from "../../components/badge.tsx";
import { Button } from "../../components/button.tsx";
import { ProgressBar } from "../../components/progress-bar.tsx";
import { Switch } from "../../components/switch.tsx";
import { TextField } from "../../components/text-field.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { Matrix, OnHue, Pair, Panel, Row, Sample } from "./parts/specimen.tsx";

const states: { state: BadgeState; word: string }[] = [
  { state: "ready", word: "Ready" },
  { state: "waiting", word: "Waiting" },
  { state: "working", word: "Working" },
  { state: "done", word: "Done" },
  { state: "failed", word: "Failed" },
];

export function BadgePage() {
  return (
    <Page title="Badge" lead="One word for where a thing stands.">
      <Matrix
        columns={["No dot", "Colour, dot", "Grey, dot"]}
        rows={states.map(({ state, word }) => ({
          name: word,
          cells: [undefined, "hue" as const, "grey" as const].map((dot) => (
            <Badge key={dot ?? "none"} state={state} dot={dot}>
              {word}
            </Badge>
          )),
        }))}
      />
      <Section title="Width">
        <Pair>
          <Sample name="Fit to content">
            <Stack direction="row" gap={8} wrap>
              <Badge state="waiting">New</Badge>
              <Badge state="ready">3 left</Badge>
              <Badge state="working">Needs review</Badge>
            </Stack>
          </Sample>
          <Sample name="Fixed, in a list" gap={16}>
            <Row name="Quarterly report">
              <Badge state="done" fixed>
                Done
              </Badge>
            </Row>
            <Row name="Site backup">
              <Badge state="working" fixed>
                Working
              </Badge>
            </Row>
            <Row name="Invoice">
              <Badge state="failed" fixed>
                Failed
              </Badge>
            </Row>
          </Sample>
        </Pair>
      </Section>
      <Section title="On colour">
        <Pair>
          <OnHue hue="yellow">
            <Panel>
              <Row name="Quarterly report">
                <Stack as="span" direction="row" gap={8} align="center">
                  <Badge state="waiting" dot="grey">
                    Waiting
                  </Badge>
                  <Button label="Cancel" icon="close" iconOnly small tone="quiet" />
                </Stack>
              </Row>
              <Row name="Invoice">
                <Stack as="span" direction="row" gap={8} align="center">
                  <Badge state="failed">Failed</Badge>
                  <Button label="Retry" small />
                </Stack>
              </Row>
            </Panel>
          </OnHue>
          <OnHue hue="green">
            <Stack gap={16} className="storage-sample">
              <Row name="Storage">
                <Badge state="ready" dot="grey">
                  3 left
                </Badge>
              </Row>
              <Button label="Add item" wide />
            </Stack>
          </OnHue>
          <OnHue hue="blue">
            <Panel>
              <Row name="Site backup">
                <Badge state="working" dot="hue">
                  Working
                </Badge>
              </Row>
              <ProgressBar label="Site backup" value={0.6} small />
            </Panel>
          </OnHue>
          <OnHue hue="coral">
            <Panel>
              <Row
                name={
                  <Stack as="span" direction="row" gap={8} align="center">
                    Sync
                    <Badge state="waiting" dot="grey">
                      New
                    </Badge>
                  </Stack>
                }
              >
                <Switch label="Sync" defaultOn small />
              </Row>
              <Stack direction="row" gap={8}>
                <TextField label="Link" placeholder="Paste a link" small />
                <Button label="Add" small />
              </Stack>
            </Panel>
          </OnHue>
        </Pair>
      </Section>
      <Rules
        items={[
          "A badge has square corners, a button is round. So they can sit side by side.",
          "One size, shorter than any button. It is never pressed.",
          "It fits its word. In a list it takes a fixed width, so badges line up.",
          "On a hue a badge is white.",
          "The word carries the meaning.",
        ]}
      />
    </Page>
  );
}
