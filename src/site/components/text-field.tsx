import { Button } from "../../components/button.tsx";
import { LabelledField, TextField } from "../../components/text-field.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { Matrix, OnHue, Pair, Sample } from "./parts/specimen.tsx";

type State = { defaultValue?: string; error?: string; busy?: boolean; disabled?: boolean };

const sizes = (state: State) => [
  <TextField key="normal" label="Link" placeholder="Paste a link" {...state} />,
  <TextField key="small" label="Link" placeholder="Paste a link" small {...state} />,
];

const link = "example.com/report";

export function TextFieldPage() {
  return (
    <Page title="Text field" lead="One line, in your own words.">
      <Matrix
        columns={["Normal", "Small"]}
        rows={[
          { name: "Empty", cells: sizes({}) },
          { name: "Filled", cells: sizes({ defaultValue: link }) },
          { name: "Error", cells: sizes({ defaultValue: "report", error: "Not a web link" }) },
          { name: "Loading", cells: sizes({ defaultValue: link, busy: true }) },
          { name: "Disabled", cells: sizes({ defaultValue: link, disabled: true }) },
        ]}
      />
      <Section title="With a label">
        <Pair>
          <Sample gap={16}>
            <LabelledField label="Name" defaultValue="Quarterly report" />
            <LabelledField label="Link" defaultValue="report" error="Not a web link" />
            <LabelledField label="Folder" defaultValue="Documents" disabled />
          </Sample>
          <Sample gap={16}>
            <LabelledField label="Name" placeholder="Quarterly report" small />
            <LabelledField label="Link" placeholder="example.com" small />
          </Sample>
        </Pair>
      </Section>
      <Section title="With an icon">
        <Stack gap={24} className="stage">
          <TextField label="Search" icon="search" placeholder="Search" />
          <TextField label="Search" icon="search" placeholder="Search" small />
        </Stack>
      </Section>
      <Section title="With a button">
        <Stack gap={24} className="stage">
          <Stack direction="row" gap={8}>
            <TextField label="Link" placeholder="Paste a link" />
            <Button label="Add" />
          </Stack>
          <Stack direction="row" gap={8}>
            <TextField label="Link" placeholder="Paste a link" small />
            <Button label="Add" small />
          </Stack>
        </Stack>
      </Section>
      <Section title="On colour">
        <Pair>
          <OnHue hue="yellow">
            <TextField label="Link" placeholder="Paste a link" />
            <Button label="Add" />
          </OnHue>
          <OnHue hue="green">
            <TextField label="Search" icon="search" placeholder="Search" small />
            <Button label="Settings" icon="settings" iconOnly small tone="white" />
          </OnHue>
          <OnHue hue="blue">
            <TextField label="Link" defaultValue={link} busy />
            <Button label="Cancel" icon="close" iconOnly tone="white" />
          </OnHue>
          <OnHue hue="coral">
            <TextField label="Link" defaultValue="report" error="Not a web link" small />
            <Button label="Retry" small />
          </OnHue>
        </Pair>
      </Section>
      <Rules
        items={[
          "Same heights and corners as Button, so they line up.",
          "A field fills its width.",
          "A label sits 8px above. Fields sit 16px apart.",
          "An error sits in the field, in a few words.",
          "The placeholder is an example or a verb, never instructions.",
        ]}
      />
    </Page>
  );
}
