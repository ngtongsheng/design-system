import { Switch } from "../../components/switch.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { Matrix, OnHue, Pair, Panel, Row } from "./parts/specimen.tsx";

type State = { defaultOn?: boolean; busy?: boolean; disabled?: boolean };

const sizes = (name: string, state: State) => [
  <Switch key="normal" label={name} {...state} />,
  <Switch key="small" label={`${name}, small`} small {...state} />,
];

export function SwitchPage() {
  return (
    <Page title="Switch" lead="On or off, right now.">
      <Matrix
        columns={["Normal", "Small"]}
        rows={[
          { name: "On", cells: sizes("On", { defaultOn: true }) },
          { name: "Off", cells: sizes("Off", {}) },
          { name: "Loading", cells: sizes("Loading", { defaultOn: true, busy: true }) },
          { name: "Disabled", cells: sizes("Disabled", { defaultOn: true, disabled: true }) },
        ]}
      />
      <Section title="On colour">
        <Pair>
          <OnHue hue="yellow">
            <Panel>
              <Row name="Keep a copy">
                <Switch label="Keep a copy" defaultOn />
              </Row>
              <Row name="Preview only">
                <Switch label="Preview only" />
              </Row>
            </Panel>
          </OnHue>
          <OnHue hue="green">
            <Panel>
              <Row name="Sync">
                <Switch label="Sync" defaultOn small />
              </Row>
              <Row name="Notify">
                <Switch label="Notify" small disabled />
              </Row>
            </Panel>
          </OnHue>
          <OnHue hue="blue">
            <Panel>
              <Row name="Publish">
                <Switch label="Publish" defaultOn busy />
              </Row>
            </Panel>
          </OnHue>
          <OnHue hue="coral">
            <Panel>
              <Row name="Start at login">
                <Switch label="Start at login" />
              </Row>
            </Panel>
          </OnHue>
        </Pair>
      </Section>
      <Rules items={["It applies at once. There is no Save.", "Loading means the change has not landed yet."]} />
    </Page>
  );
}
