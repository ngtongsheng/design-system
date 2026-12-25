import type { ReactNode } from "react";
import { Badge } from "../../components/badge.tsx";
import { Button } from "../../components/button.tsx";
import { ProgressBar } from "../../components/progress-bar.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { Matrix, OnHue, Pair, Panel, Row, Sample } from "./parts/specimen.tsx";
import "./progress-bar.css";

type Bar = { state?: "working" | "done" | "failed"; value?: number };

const sizes = (label: string, bar: Bar) => [
  <ProgressBar key="normal" label={label} {...bar} />,
  <ProgressBar key="small" label={`${label}, small`} small {...bar} />,
];

/** Without a badge the last column stays empty, so the bars of a list end level. */
function Beside({ name, children, ...bar }: Bar & { name: string; children?: ReactNode }) {
  return (
    <Stack direction="row" gap={8} align="center" className="progress-beside">
      <b>{name}</b>
      <ProgressBar label={name} {...bar} />
      <span className="progress-end">{children}</span>
    </Stack>
  );
}

function Above({ name, children, small, ...bar }: Bar & { name: string; small?: boolean; children?: ReactNode }) {
  return (
    <Stack gap={8} className="progress-above">
      <Row name={name}>{children}</Row>
      <ProgressBar label={name} small={small} {...bar} />
    </Stack>
  );
}

export function ProgressBarPage() {
  return (
    <Page title="Progress bar" lead="How far, without numbers.">
      <Matrix
        columns={["Normal", "Small"]}
        rows={[
          { name: "Working", cells: sizes("Working", { value: 0.62 }) },
          { name: "Done", cells: sizes("Done", { state: "done", value: 1 }) },
          { name: "Failed", cells: sizes("Failed", { state: "failed", value: 0.4 }) },
          { name: "Unknown", cells: sizes("Unknown length", {}) },
        ]}
      />
      <Section title="With a name">
        <Pair>
          <Sample name="Beside" gap={16}>
            <Beside name="Upload" value={0.62} />
            <Beside name="Archive" state="failed" value={0.4}>
              <Badge state="failed">Failed</Badge>
            </Beside>
            <Beside name="Photos" state="done" value={1} />
          </Sample>
          <Sample name="Above" gap={16}>
            <Above name="Quarterly report" value={0.62} />
            <Above name="Invoice" state="failed" value={0.4}>
              <Badge state="failed">Failed</Badge>
            </Above>
            <Above name="Site backup" state="done" value={1} />
          </Sample>
        </Pair>
      </Section>
      <Section title="On colour">
        <Pair>
          <OnHue hue="yellow">
            <Panel>
              <Row name="Upload">
                <ProgressBar label="Upload" value={0.7} />
              </Row>
            </Panel>
          </OnHue>
          <OnHue hue="green">
            <Panel>
              <Above name="Archive" state="failed" value={0.3}>
                <Stack as="span" direction="row" gap={8} align="center">
                  <Badge state="failed">Failed</Badge>
                  <Button label="Retry" small />
                </Stack>
              </Above>
            </Panel>
          </OnHue>
          <OnHue hue="blue">
            <Panel>
              <Above name="Looking for files" small />
            </Panel>
          </OnHue>
          <OnHue hue="coral">
            <Panel>
              <Row name="Photos">
                <ProgressBar label="Photos" state="done" value={1} small />
              </Row>
              <Row name="Videos">
                <ProgressBar label="Videos" value={0.2} small />
              </Row>
            </Panel>
          </OnHue>
        </Pair>
      </Section>
      <Rules
        items={[
          "No percentage.",
          "A badge only when the bar cannot say it, such as Failed or Waiting.",
          "With a badge, both take the same hue.",
          "Unknown length keeps moving.",
          "On a hue it sits on white.",
        ]}
      />
    </Page>
  );
}
