import { type ComponentProps, useState } from "react";
import { LabelledSlider } from "../../components/labelled-slider.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { Matrix, OnHue, Pair, Panel } from "./parts/specimen.tsx";

type LiveProps = Omit<ComponentProps<typeof LabelledSlider>, "value" | "onChange" | "text"> & { start: number | null };

function Live({ start, ...rest }: LiveProps) {
  const [value, setValue] = useState(start);
  return <LabelledSlider {...rest} value={value} onChange={setValue} text={value === null ? "–" : `${value}%`} />;
}

/** Pressing the value stands for typing it: here it goes back to the middle. */
function Pressable({ start, ...rest }: LiveProps) {
  const [value, setValue] = useState(start);
  return (
    <LabelledSlider
      {...rest}
      value={value}
      onChange={setValue}
      text={value === null ? "–" : `${value}%`}
      onTextPress={() => setValue(50)}
    />
  );
}

const states = (state: { start: number | null; mark?: number; disabled?: boolean }) => [
  <Live key="plain" label="Level" {...state} />,
  <Pressable key="pressable" label="Balance" {...state} />,
  <Live key="small" label="Delay" size="small" {...state} />,
];

export function LabelledSliderPage() {
  return (
    <Page title="Labelled slider" lead="A value with its name.">
      <Matrix
        columns={["Value as text", "Value as button", "Small"]}
        rows={[
          { name: "Default", cells: states({ start: 38 }) },
          { name: "Marked", cells: states({ start: 70, mark: 40 }) },
          { name: "Disabled", cells: states({ start: 38, disabled: true }) },
          { name: "Unknown", cells: states({ start: null }) },
        ]}
      />
      <Section title="On colour">
        <Pair>
          <OnHue hue="green">
            <Pressable label="Level" start={60} />
          </OnHue>
          <OnHue hue="blue">
            <Panel>
              <Pressable label="Time" start={25} />
            </Panel>
          </OnHue>
        </Pair>
      </Section>
      <Rules
        items={[
          "Take it when the value has a name and is worth reading.",
          "Take Slider alone when the name stands elsewhere or no value is shown, such as a position in a track.",
          "The value is a button only when pressing it does something, such as typing it.",
        ]}
      />
    </Page>
  );
}
