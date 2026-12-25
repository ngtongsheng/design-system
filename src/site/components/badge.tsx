import { Badge, type BadgeTone } from "../../components/badge.tsx";
import { Button } from "../../components/button.tsx";
import { ProgressBar } from "../../components/progress-bar.tsx";
import { TextField } from "../../components/text-field.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { LiveSwitch } from "./parts/live.tsx";
import { Matrix, OnHue, Pair, Panel, Row, Sample } from "./parts/specimen.tsx";

const tones: { tone: BadgeTone; word: string }[] = [
  { tone: "ready", word: "Ready" },
  { tone: "waiting", word: "Waiting" },
  { tone: "working", word: "Working" },
  { tone: "done", word: "Done" },
  { tone: "failed", word: "Failed" },
];

export function BadgePage() {
  return (
    <Page title="Badge" lead="One word for where a thing stands.">
      <Matrix
        columns={["No dot", "Colour, dot", "Grey, dot"]}
        rows={tones.map(({ tone, word }) => ({
          name: word,
          cells: [undefined, "hue" as const, "grey" as const].map((dot) => (
            <Badge key={dot ?? "none"} tone={tone} dot={dot}>
              {word}
            </Badge>
          )),
        }))}
      />
      <Section title="Width">
        <Pair>
          <Sample name="Fit to content">
            <Stack direction="row" gap={8} wrap>
              <Badge tone="waiting">New</Badge>
              <Badge tone="ready">3 left</Badge>
              <Badge tone="working">Needs review</Badge>
            </Stack>
          </Sample>
          <Sample name="Fixed, in a list" gap={16}>
            <Row name="Quarterly report">
              <Badge tone="done" fixed>
                Done
              </Badge>
            </Row>
            <Row name="Site backup">
              <Badge tone="working" fixed>
                Working
              </Badge>
            </Row>
            <Row name="Invoice">
              <Badge tone="failed" fixed>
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
                  <Badge tone="waiting" dot="grey">
                    Waiting
                  </Badge>
                  <Button label="Cancel" icon="close" iconOnly size="small" tone="quiet" />
                </Stack>
              </Row>
              <Row name="Invoice">
                <Stack as="span" direction="row" gap={8} align="center">
                  <Badge tone="failed">Failed</Badge>
                  <Button label="Retry" size="small" />
                </Stack>
              </Row>
            </Panel>
          </OnHue>
          <OnHue hue="green">
            <Stack gap={16} className="storage-sample">
              <Row name="Storage">
                <Badge tone="ready" dot="grey">
                  3 left
                </Badge>
              </Row>
              <Button label="Add item" wide />
            </Stack>
          </OnHue>
          <OnHue hue="blue">
            <Panel>
              <Row name="Site backup">
                <Badge tone="working" dot="hue">
                  Working
                </Badge>
              </Row>
              <ProgressBar label="Site backup" value={0.6} size="small" />
            </Panel>
          </OnHue>
          <OnHue hue="coral">
            <Panel>
              <Row
                name={
                  <Stack as="span" direction="row" gap={8} align="center">
                    Sync
                    <Badge tone="waiting" dot="grey">
                      New
                    </Badge>
                  </Stack>
                }
              >
                <LiveSwitch label="Sync" start size="small" />
              </Row>
              <Stack direction="row" gap={8}>
                <TextField label="Link" placeholder="Paste a link" size="small" />
                <Button label="Add" size="small" />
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
