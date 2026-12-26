import type { ReactNode } from "react";
import { Badge } from "../../components/badge.tsx";
import { Button } from "../../components/button.tsx";
import { ProgressBar } from "../../components/progress-bar.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { Matrix, OnHue, Pair, Panel, Row, Sample } from "./parts/specimen.tsx";
import "./progress-bar.css";

type Bar = { tone?: "working" | "done" | "failed" | "waiting" | "idle"; value?: number };

const sizes = (label: string, bar: Bar) => [
  <ProgressBar key="normal" label={label} {...bar} />,
  <ProgressBar key="small" label={`${label}, small`} size="small" {...bar} />,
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

type AboveProps = Bar & { name: string; size?: "small"; children?: ReactNode };

function Above({ name, children, size, ...bar }: AboveProps) {
  return (
    <Stack gap={8} className="progress-above">
      <Row name={name}>{children}</Row>
      <ProgressBar label={name} size={size} {...bar} />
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
          { name: "Done", cells: sizes("Done", { tone: "done", value: 1 }) },
          { name: "Failed", cells: sizes("Failed", { tone: "failed", value: 0.4 }) },
          { name: "Waiting", cells: sizes("Waiting", { tone: "waiting", value: 0.6 }) },
          { name: "Idle", cells: sizes("Idle", { tone: "idle", value: 0.4 }) },
          { name: "Unknown", cells: sizes("Unknown length", {}) },
        ]}
      />
      <Section title="With a name">
        <Pair>
          <Sample name="Beside" gap={16}>
            <Beside name="Upload" value={0.62} />
            <Beside name="Archive" tone="failed" value={0.4}>
              <Badge tone="failed">Failed</Badge>
            </Beside>
            <Beside name="Photos" tone="done" value={1} />
          </Sample>
          <Sample name="Above" gap={16}>
            <Above name="Quarterly report" value={0.62} />
            <Above name="Invoice" tone="failed" value={0.4}>
              <Badge tone="failed">Failed</Badge>
            </Above>
            <Above name="Site backup" tone="done" value={1} />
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
              <Above name="Archive" tone="failed" value={0.3}>
                <Stack as="span" direction="row" gap={8} align="center">
                  <Badge tone="failed">Failed</Badge>
                  <Button label="Retry" size="small" />
                </Stack>
              </Above>
            </Panel>
          </OnHue>
          <OnHue hue="blue">
            <Panel>
              <Above name="Looking for files" size="small" />
            </Panel>
          </OnHue>
          <OnHue hue="coral">
            <Panel>
              <Row name="Photos">
                <ProgressBar label="Photos" tone="done" value={1} size="small" />
              </Row>
              <Row name="Videos">
                <ProgressBar label="Videos" value={0.2} size="small" />
              </Row>
              <Row name="Music">
                <ProgressBar label="Music" tone="waiting" value={0.6} />
              </Row>
              <Row name="Notes">
                <ProgressBar label="Notes" tone="idle" value={0.4} />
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
          "Waiting and idle never move.",
          "On a hue it sits on white.",
        ]}
      />
    </Page>
  );
}
