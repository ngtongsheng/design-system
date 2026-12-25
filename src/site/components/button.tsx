import { Button, type ButtonTone } from "../../components/button.tsx";
import type { IconName } from "../../icons/icon.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { Matrix, OnHue, Pair, Sample } from "./parts/specimen.tsx";

const tones: { tone: ButtonTone; label: string; icon: IconName }[] = [
  { tone: "black", label: "Add item", icon: "plus" },
  { tone: "quiet", label: "Settings", icon: "settings" },
  { tone: "danger", label: "Delete", icon: "trash" },
];

type State = { small?: boolean; busy?: boolean; disabled?: boolean };

function Tones(state: State) {
  return (
    <Stack direction="row" gap={8} wrap className="tone-row">
      {tones.map(({ tone, label }) => (
        <Button key={tone} tone={tone} label={label} {...state} />
      ))}
    </Stack>
  );
}

const sizes = (state: State) => [<Tones key="normal" {...state} />, <Tones key="small" small {...state} />];

function icons(small: boolean) {
  return [
    ...tones.map(({ tone, label, icon }) => (
      <Button key={tone} tone={tone} label={label} icon={icon} iconOnly small={small} />
    )),
    <Button key="busy" label="Add item" icon="plus" iconOnly small={small} busy />,
    <Button key="disabled" label="Add item" icon="plus" iconOnly small={small} disabled />,
  ];
}

export function ButtonPage() {
  return (
    <Page title="Button" lead="One of them is the thing you came to do.">
      <Matrix
        columns={["Normal", "Small"]}
        rows={[
          { name: "Default", cells: sizes({}) },
          { name: "Loading", cells: sizes({ busy: true }) },
          { name: "Disabled", cells: sizes({ disabled: true }) },
        ]}
      />
      <Section title="With an icon">
        <Stack direction="row" gap={24} align="center" className="stage">
          <Button label="Add item" icon="plus" />
          <Button label="Add" icon="plus" small />
        </Stack>
      </Section>
      <Section title="Icon only">
        <Matrix
          compact
          columns={["Primary", "Quiet", "Danger", "Loading", "Disabled"]}
          rows={[
            { name: "Normal", cells: icons(false) },
            { name: "Small", cells: icons(true) },
          ]}
        />
      </Section>
      <Section title="Width">
        <Pair>
          <Sample name="Fit to content">
            <Button label="Add item" />
            <Button label="Cancel" tone="quiet" />
          </Sample>
          <Sample name="Fit to width">
            <Button label="Add item" wide />
            <Button label="Cancel" tone="quiet" wide />
          </Sample>
        </Pair>
      </Section>
      <Section title="On colour">
        <Pair>
          <OnHue hue="yellow">
            <Button label="Add item" icon="plus" />
            <Button label="Cancel" tone="white" />
          </OnHue>
          <OnHue hue="green">
            <Button label="Undo" icon="undo" iconOnly small tone="white" />
            <Button label="Redo" icon="redo" iconOnly small tone="white" />
            <Button label="Save" small />
          </OnHue>
          <OnHue hue="blue">
            <Button label="Download" icon="download" tone="white" wide />
            <Button label="Search" icon="search" iconOnly tone="white" />
          </OnHue>
          <OnHue hue="coral">
            <Button label="Edit" icon="edit" iconOnly small tone="white" />
            <Button label="Upload" icon="upload" iconOnly small tone="white" />
            <Button label="Download" icon="download" iconOnly small tone="white" busy />
            <Button label="Search" icon="search" iconOnly small tone="white" />
            <Button label="Settings" icon="settings" iconOnly small tone="white" />
          </OnHue>
        </Pair>
      </Section>
      <Rules
        items={[
          "One black button in a group.",
          "A button fits its label. It fills the width only in a narrow window or panel.",
          "Words first. An icon alone only when it cannot mean two things.",
          "Red only inside a confirm.",
          "No hues. Colour is for things, not actions.",
          "While loading, dots replace the label. The width does not change.",
        ]}
      />
    </Page>
  );
}
