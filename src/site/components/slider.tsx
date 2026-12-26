import { useState } from "react";
import { Button } from "../../components/button.tsx";
import { Slider } from "../../components/slider.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { LiveSlider } from "./parts/live.tsx";
import { Matrix, OnHue, Pair, Panel, Row } from "./parts/specimen.tsx";
import "./slider.css";

function LevelRow({ start }: { start: number }) {
  const [level, setLevel] = useState(start);
  return (
    <Row name="Level">
      <Slider label="Level" value={level} onChange={setLevel} />
      <output className="slider-value">{level}%</output>
    </Row>
  );
}

function SizeAbove() {
  const [size, setSize] = useState(18);
  return (
    <Stack gap={8}>
      <Row name="Size">
        <output className="slider-value">{size} px</output>
      </Row>
      <Slider label="Size" min={8} max={96} value={size} onChange={setSize} />
    </Stack>
  );
}

function SpeedNames() {
  return (
    <Stack gap={8} className="slider-named">
      <LiveSlider label="Speed" start={50} step={50} />
      <Stack direction="row" gap={8} className="slider-names">
        <small>Slow</small>
        <small>Normal</small>
        <small>Fast</small>
      </Stack>
    </Stack>
  );
}

const sizes = (state: { start: number; step?: number; mark?: number; disabled?: boolean }) => [
  <LiveSlider key="normal" label="Value" {...state} />,
  <LiveSlider key="small" label="Value, small" size="small" {...state} />,
];

export function SliderPage() {
  return (
    <Page title="Slider" lead="A value you feel.">
      <Matrix
        columns={["Normal", "Small"]}
        rows={[
          { name: "Default", cells: sizes({ start: 38 }) },
          { name: "Disabled", cells: sizes({ start: 38, disabled: true }) },
        ]}
      />
      <Section title="With steps">
        <Matrix
          columns={["Normal", "Small"]}
          rows={[
            { name: "Five", cells: sizes({ start: 50, step: 25 }) },
            { name: "Three", cells: sizes({ start: 50, step: 50 }) },
            { name: "Disabled", cells: sizes({ start: 25, step: 25, disabled: true }) },
          ]}
        />
      </Section>
      <Section title="Marked and unknown">
        <Matrix
          columns={["Normal", "Small"]}
          rows={[
            { name: "Marked", cells: sizes({ start: 70, mark: 40 }) },
            {
              name: "Unknown",
              cells: [
                <Slider key="normal" label="Value" value={null} onChange={() => {}} />,
                <Slider key="small" label="Value, small" size="small" value={null} onChange={() => {}} />,
              ],
            },
          ]}
        />
      </Section>
      <Section title="Showing a value">
        <Stack gap={24} className="stage slider-rows">
          <LevelRow start={64} />
          <SizeAbove />
          <Row name="None">
            <LiveSlider label="Position" start={40} />
          </Row>
        </Stack>
      </Section>
      <Section title="With names">
        <Stack gap={24} className="stage">
          <SpeedNames />
        </Stack>
      </Section>
      <Section title="On colour">
        <Pair>
          <OnHue hue="yellow">
            <Panel>
              <LevelRow start={72} />
            </Panel>
          </OnHue>
          <OnHue hue="green">
            <Panel>
              <Stack direction="row" gap={8} align="center">
                <Button label="Play" icon="play" iconOnly size="small" />
                <LiveSlider label="Position" start={30} size="small" />
              </Stack>
            </Panel>
          </OnHue>
          <OnHue hue="blue">
            <Panel>
              <SpeedNames />
            </Panel>
          </OnHue>
          <OnHue hue="coral">
            <Panel>
              <LiveSlider label="Quality" start={75} step={25} />
              <LiveSlider label="Delay" start={45} size="small" disabled />
            </Panel>
          </OnHue>
        </Pair>
      </Section>
      <Rules
        items={[
          "The result follows while you drag.",
          "The app decides whether to show a value, and how.",
          "Dots only for five stops or fewer.",
          "A dashed mark shows a second place, such as the value before.",
        ]}
      />
    </Page>
  );
}
