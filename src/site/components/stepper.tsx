import { useState } from "react";
import { Button } from "../../components/button.tsx";
import { Popup, PopupSurface } from "../../components/popup.tsx";
import { Stepper } from "../../components/stepper.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { OnHue, Pair, Sample } from "./parts/specimen.tsx";

const MAX = 100;

const within = (value: number) => (value >= 0 && value <= MAX ? value : null);

function Typed({ disabled = false, autoFocus = false }: { disabled?: boolean; autoFocus?: boolean }) {
  const [value, setValue] = useState(40);
  return (
    <Stepper
      label="Gain"
      text={`${value} %`}
      disabled={disabled}
      autoFocus={autoFocus}
      read={(text) => {
        const read = /^\s*(\d+)\s*%?\s*$/.exec(text);
        const next = read ? within(Number(read[1])) : null;
        return next === null ? { ok: false, error: "Type 0 to 100" } : { ok: true, value: next };
      }}
      step={(text, direction) => within(Number.parseInt(text, 10) + direction)}
      onSend={setValue}
    />
  );
}

function Stepped({ start = 0, disabled = false }: { start?: number; disabled?: boolean }) {
  const [value, setValue] = useState(start);
  return (
    <Stepper
      label="Key"
      text={`Key ${value}`}
      disabled={disabled}
      canStep={(direction) => Math.abs(value + direction) <= 6}
      onStep={(direction) => setValue(value + direction)}
    />
  );
}

function LivePopup() {
  const [button, setButton] = useState<HTMLButtonElement | null>(null);
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button ref={setButton} label="Gain" tone="quiet" aria-expanded={shown} onClick={() => setShown(!shown)} />
      {shown && button && (
        <Popup anchor={button} title="Gain" onClose={() => setShown(false)}>
          <Typed autoFocus />
        </Popup>
      )}
    </>
  );
}

export function StepperPage() {
  return (
    <Page title="Stepper" lead="A value one step down or up.">
      <Pair>
        <Sample name="Typed" gap={16}>
          <Typed />
          <Typed disabled />
        </Sample>
        <Sample name="Buttons only" gap={16}>
          <Stepped />
          <Stepped start={6} />
          <Stepped disabled />
        </Sample>
      </Pair>
      <Section title="In a popup">
        <Stack direction="row" gap={24} className="stage">
          <PopupSurface title="Gain">
            <Typed />
          </PopupSurface>
          <LivePopup />
        </Stack>
      </Section>
      <Section title="On colour">
        <Pair>
          <OnHue hue="yellow">
            <Typed />
          </OnHue>
          <OnHue hue="green">
            <Stepped />
          </OnHue>
        </Pair>
      </Section>
      <Rules
        items={[
          "Typed: Enter takes the text, and keeps a bad one with a red edge.",
          "Leaving the field drops a bad text. Esc restores.",
          "The arrow keys step.",
          "At an end that button is off and keeps the keyboard.",
        ]}
      />
    </Page>
  );
}
