import { Button } from "../../components/button.tsx";
import { type Choice, Segments } from "../../components/segments.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { Matrix, OnHue, Pair, Sample } from "./parts/specimen.tsx";

const two: Choice[] = [{ name: "Day" }, { name: "Week" }];
const four: Choice[] = [...two, { name: "Month" }, { name: "Year" }];
const views: Choice[] = [
  { name: "List", icon: "list" },
  { name: "Grid", icon: "grid" },
];

type State = { choices: Choice[]; defaultChosen: string; busy?: string; disabled?: boolean; iconOnly?: boolean };

const sizes = (state: State) => [
  <Segments key="normal" label="Choice" {...state} />,
  <Segments key="small" label="Choice, small" small {...state} />,
];

export function SegmentsPage() {
  return (
    <Page title="Segments" lead="Every choice in sight.">
      <Matrix
        columns={["Normal", "Small"]}
        rows={[
          { name: "Two", cells: sizes({ choices: two, defaultChosen: "Day" }) },
          { name: "Four", cells: sizes({ choices: four, defaultChosen: "Year" }) },
          { name: "Loading", cells: sizes({ choices: two, defaultChosen: "Week", busy: "Week" }) },
          { name: "Disabled", cells: sizes({ choices: two, defaultChosen: "Day", disabled: true }) },
        ]}
      />
      <Section title="With an icon">
        <Matrix
          columns={["Normal", "Small"]}
          rows={[
            { name: "Icon and word", cells: sizes({ choices: views, defaultChosen: "List" }) },
            { name: "Icon only", cells: sizes({ choices: views, defaultChosen: "Grid", iconOnly: true }) },
          ]}
        />
      </Section>
      <Section title="Width">
        <Pair>
          <Sample name="Fit to content" gap={16}>
            <Segments label="Range" choices={two} defaultChosen="Day" fit />
            <Segments label="Range, small" choices={four} defaultChosen="Year" fit small />
          </Sample>
          <Sample name="Fit to width" gap={16}>
            <Segments label="Range" choices={two} defaultChosen="Day" />
            <Segments label="Range, small" choices={four} defaultChosen="Year" small />
          </Sample>
        </Pair>
      </Section>
      <Section title="On colour">
        <Pair>
          <OnHue hue="yellow">
            <Segments label="View" choices={views} defaultChosen="List" fit />
          </OnHue>
          <OnHue hue="green">
            <Segments label="View" choices={views} defaultChosen="Grid" fit small iconOnly />
            <Button label="Add" small />
          </OnHue>
          <OnHue hue="blue">
            <Segments label="Range" choices={four} defaultChosen="Month" />
          </OnHue>
          <OnHue hue="coral">
            <Segments label="Range" choices={two} defaultChosen="Week" busy="Week" fit small />
            <Button label="Search" icon="search" iconOnly small tone="white" />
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
