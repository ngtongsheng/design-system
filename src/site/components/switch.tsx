import { Page, Rules, Section } from "../page.tsx";
import { LiveSwitch } from "./parts/live.tsx";
import { Matrix, OnHue, Pair, Panel, Row } from "./parts/specimen.tsx";

type State = { start?: boolean; busy?: boolean; disabled?: boolean };

const sizes = (name: string, state: State) => [
  <LiveSwitch key="normal" label={name} {...state} />,
  <LiveSwitch key="small" label={`${name}, small`} size="small" {...state} />,
];

export function SwitchPage() {
  return (
    <Page title="Switch" lead="On or off, right now.">
      <Matrix
        columns={["Normal", "Small"]}
        rows={[
          { name: "On", cells: sizes("On", { start: true }) },
          { name: "Off", cells: sizes("Off", {}) },
          { name: "Loading", cells: sizes("Loading", { start: true, busy: true }) },
          { name: "Disabled", cells: sizes("Disabled", { start: true, disabled: true }) },
        ]}
      />
      <Section title="On colour">
        <Pair>
          <OnHue hue="yellow">
            <Panel>
              <Row name="Keep a copy">
                <LiveSwitch label="Keep a copy" start />
              </Row>
              <Row name="Preview only">
                <LiveSwitch label="Preview only" />
              </Row>
            </Panel>
          </OnHue>
          <OnHue hue="green">
            <Panel>
              <Row name="Sync">
                <LiveSwitch label="Sync" start size="small" />
              </Row>
              <Row name="Notify">
                <LiveSwitch label="Notify" size="small" disabled />
              </Row>
            </Panel>
          </OnHue>
          <OnHue hue="blue">
            <Panel>
              <Row name="Publish">
                <LiveSwitch label="Publish" start busy />
              </Row>
            </Panel>
          </OnHue>
          <OnHue hue="coral">
            <Panel>
              <Row name="Start at login">
                <LiveSwitch label="Start at login" />
              </Row>
            </Panel>
          </OnHue>
        </Pair>
      </Section>
      <Rules items={["It applies at once. There is no Save.", "Loading means the change has not landed yet."]} />
    </Page>
  );
}
