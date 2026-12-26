import { Button, type ButtonTone } from "../../components/button.tsx";
import { Drawing } from "../../icons/drawing.tsx";
import type { IconName } from "../../icons/icon.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { Matrix, OnHue, Pair, Sample } from "./parts/specimen.tsx";

const tones: { tone: ButtonTone; label: string; icon: IconName }[] = [
  { tone: "black", label: "Add item", icon: "plus" },
  { tone: "quiet", label: "Settings", icon: "settings" },
  { tone: "danger", label: "Delete", icon: "trash" },
  { tone: "soft", label: "Filter", icon: "list" },
];

// Stands for a drawing only one app needs.
const star = "M12 4l2.4 5.1 5.6.7-4.1 3.9 1 5.5-4.9-2.7-4.9 2.7 1-5.5L4 9.8l5.6-.7z";

type State = { size?: "small"; busy?: boolean; disabled?: boolean; "aria-disabled"?: boolean };

function Tones(state: State) {
  return (
    <Stack direction="row" gap={8} wrap className="tone-row">
      {tones.map(({ tone, label }) => (
        <Button key={tone} tone={tone} label={label} {...state} />
      ))}
    </Stack>
  );
}

const sizes = (state: State) => [<Tones key="normal" {...state} />, <Tones key="small" size="small" {...state} />];

function icons(size?: "small") {
  return [
    ...tones.map(({ tone, label, icon }) => (
      <Button key={tone} tone={tone} label={label} icon={icon} iconOnly size={size} />
    )),
    <Button key="busy" label="Add item" icon="plus" iconOnly size={size} busy />,
    <Button key="disabled" label="Add item" icon="plus" iconOnly size={size} disabled />,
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
          { name: "Disabled, keeps focus", cells: sizes({ "aria-disabled": true }) },
        ]}
      />
      <Section title="With an icon">
        <Stack direction="row" gap={24} align="center" wrap className="stage">
          <Button label="Add item" icon="plus" />
          <Button label="Add" icon="plus" size="small" />
          <Button label="Favourite" tone="quiet" icon={<Drawing path={star} size={16} />} />
        </Stack>
      </Section>
      <Section title="Icon only">
        <Matrix
          compact
          columns={["Primary", "Quiet", "Danger", "Soft", "Loading", "Disabled"]}
          rows={[
            { name: "Normal", cells: icons() },
            { name: "Small", cells: icons("small") },
          ]}
        />
      </Section>
      <Section title="Round">
        <Stack direction="row" gap={8} align="center" wrap className="stage">
          <Button label="Play" icon="play" iconOnly round />
          <Button label="Pause" icon="pause" iconOnly round />
          <Button label="Play" icon="play" iconOnly round tone="quiet" />
          <Button label="Delete" icon="trash" iconOnly round tone="danger" />
          <Button label="Play" icon="play" iconOnly round busy />
          <Button label="Play" icon="play" iconOnly round disabled />
          <Button label="Play all" icon="play" round />
        </Stack>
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
            <Button label="Filter" icon="list" tone="soft" size="small" />
          </OnHue>
          <OnHue hue="green">
            <Button label="Undo" icon="undo" iconOnly size="small" tone="white" />
            <Button label="Redo" icon="redo" iconOnly size="small" tone="white" />
            <Button label="Save" size="small" />
            <Button label="Filter" icon="list" tone="soft" size="small" />
          </OnHue>
          <OnHue hue="blue">
            <Button label="Download" icon="download" tone="white" wide />
            <Button label="Search" icon="search" iconOnly tone="white" />
            <Button label="Filter" icon="list" tone="soft" />
          </OnHue>
          <OnHue hue="coral">
            <Button label="Edit" icon="edit" iconOnly size="small" tone="white" />
            <Button label="Upload" icon="upload" iconOnly size="small" tone="white" />
            <Button label="Download" icon="download" iconOnly size="small" tone="white" busy />
            <Button label="Search" icon="search" iconOnly size="small" tone="white" />
            <Button label="Settings" icon="settings" iconOnly size="small" tone="white" />
            <Button label="Filter" icon="list" iconOnly size="small" tone="soft" />
          </OnHue>
        </Pair>
      </Section>
      <Rules
        items={[
          "One black button in a group.",
          "A button fits its label. It fills the width only in a narrow window or panel.",
          "A button that must keep the focus takes aria-disabled, not disabled. It looks the same.",
          "Words first. An icon alone only when it cannot mean two things.",
          "Red only inside a confirm.",
          "No hues. Colour is for things, not actions.",
          "Round is for the one press that starts or stops something, such as play.",
          "While loading, dots replace the label. The width does not change.",
        ]}
      />
    </Page>
  );
}
