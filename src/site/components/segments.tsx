import { Button } from "../../components/button.tsx";
import type { SegmentOption } from "../../components/segments.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { LiveSegments } from "./parts/live.tsx";
import { Matrix, OnHue, Pair, Sample } from "./parts/specimen.tsx";

const option = (label: string): SegmentOption => ({ id: label, label });
const two = ["Day", "Week"].map(option);
const four = [...two, ...["Month", "Year"].map(option)];
const views: SegmentOption[] = [
  { id: "List", label: "List", icon: "list" },
  { id: "Grid", label: "Grid", icon: "grid" },
];

type State = {
  options: SegmentOption[];
  start: string;
  unavailable?: string[];
  busy?: string;
  disabled?: boolean;
  iconOnly?: boolean;
};

const sizes = (state: State) => [
  <LiveSegments key="normal" label="Choice" {...state} />,
  <LiveSegments key="small" label="Choice, small" size="small" {...state} />,
];

export function SegmentsPage() {
  return (
    <Page title="Segments" lead="Every choice in sight.">
      <Matrix
        columns={["Normal", "Small"]}
        rows={[
          { name: "Two", cells: sizes({ options: two, start: "Day" }) },
          { name: "Four", cells: sizes({ options: four, start: "Year" }) },
          { name: "Loading", cells: sizes({ options: two, start: "Week", busy: "Week" }) },
          { name: "Disabled", cells: sizes({ options: two, start: "Day", disabled: true }) },
          { name: "Unavailable", cells: sizes({ options: four, start: "Day", unavailable: ["Month"] }) },
        ]}
      />
      <Section title="With an icon">
        <Matrix
          columns={["Normal", "Small"]}
          rows={[
            { name: "Icon and word", cells: sizes({ options: views, start: "List" }) },
            { name: "Icon only", cells: sizes({ options: views, start: "Grid", iconOnly: true }) },
          ]}
        />
      </Section>
      <Section title="Width">
        <Pair>
          <Sample name="Fit to content" gap={16}>
            <LiveSegments label="Range" options={two} start="Day" fit />
            <LiveSegments label="Range, small" options={four} start="Year" fit size="small" />
          </Sample>
          <Sample name="Fit to width" gap={16}>
            <LiveSegments label="Range" options={two} start="Day" />
            <LiveSegments label="Range, small" options={four} start="Year" size="small" />
          </Sample>
        </Pair>
      </Section>
      <Section title="On colour">
        <Pair>
          <OnHue hue="yellow">
            <LiveSegments label="View" options={views} start="List" fit />
          </OnHue>
          <OnHue hue="green">
            <LiveSegments label="View" options={views} start="Grid" fit size="small" iconOnly />
            <Button label="Add" size="small" />
          </OnHue>
          <OnHue hue="blue">
            <LiveSegments label="Range" options={four} start="Month" />
          </OnHue>
          <OnHue hue="coral">
            <LiveSegments label="Range" options={two} start="Week" busy="Week" fit size="small" />
            <Button label="Search" icon="search" iconOnly size="small" tone="white" />
          </OnHue>
        </Pair>
      </Section>
      <Rules
        items={[
          "Two to four. More means we should be deciding for you.",
          "Same heights and corners as Button.",
          "It fits its labels. It fills the width only in a narrow window or panel.",
          "Words first. Icons alone only when they cannot mean two things.",
        ]}
      />
    </Page>
  );
}
