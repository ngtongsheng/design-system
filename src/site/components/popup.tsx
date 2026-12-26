import { type ComponentProps, type ReactNode, useState } from "react";
import { Button, type ButtonTone } from "../../components/button.tsx";
import { LabelledSlider } from "../../components/labelled-slider.tsx";
import type { MenuOption } from "../../components/menu.tsx";
import { Popup, PopupSurface } from "../../components/popup.tsx";
import { TextField } from "../../components/text-field.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { LiveMenu } from "./parts/live.tsx";
import { OnHue, Pair } from "./parts/specimen.tsx";

const orders: MenuOption[] = [
  { id: "newest", label: "Newest" },
  { id: "oldest", label: "Oldest" },
  { id: "name", label: "Name" },
];

function Size() {
  const [value, setValue] = useState(40);
  return <LabelledSlider label="Size" text={`${value} %`} value={value} max={100} onChange={setValue} />;
}

type LivePopupProps = Pick<ComponentProps<typeof Popup>, "placeBy" | "size" | "align" | "ring"> & {
  label: string;
  tone?: ButtonTone;
  children?: ReactNode;
};

function LivePopup({ label, tone = "quiet", children = <Size />, ...popup }: LivePopupProps) {
  const [button, setButton] = useState<HTMLButtonElement | null>(null);
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button ref={setButton} label={label} tone={tone} aria-expanded={shown} onClick={() => setShown(!shown)} />
      {shown && button && (
        <Popup {...popup} anchor={button} title={label} onClose={() => setShown(false)}>
          {children}
        </Popup>
      )}
    </>
  );
}

function BarPopup() {
  const [bar, setBar] = useState<HTMLDivElement | null>(null);
  return (
    <div ref={setBar}>
      <Stack direction="row" gap={16} className="stage">
        {bar && <LivePopup label="By the bar" placeBy={bar} />}
      </Stack>
    </div>
  );
}

export function PopupPage() {
  return (
    <Page title="Popup" lead="One small job, next to what it changes.">
      <Stack direction="row" gap={24} className="stage">
        <PopupSurface title="Size">
          <Size />
        </PopupSurface>
      </Stack>
      <Section title="Width">
        <Stack direction="row" gap={24} align="start" wrap className="stage">
          <PopupSurface title="Normal">
            <Size />
          </PopupSurface>
          <PopupSurface title="Wide" size="wide">
            <TextField captioned label="Name" placeholder="Quarterly report" />
            <Button label="Save" wide />
          </PopupSurface>
        </Stack>
      </Section>
      <Section title="Place">
        <Stack direction="row" gap={16} wrap className="stage">
          <LivePopup label="Ends in line" />
          <LivePopup label="Centred" align="centre" />
          <LivePopup label="With a ring" ring />
        </Stack>
        <BarPopup />
      </Section>
      <Section title="With a menu">
        <Stack direction="row" gap={16} className="stage">
          <LivePopup label="Sort" size="wide">
            <LiveMenu label="Order" options={orders} start="newest" wide />
            <Size />
          </LivePopup>
        </Stack>
      </Section>
      <Section title="On colour">
        <Pair>
          <OnHue hue="yellow">
            <LivePopup label="Size" tone="white" />
          </OnHue>
          <OnHue hue="green">
            <LivePopup label="Size" tone="soft" ring />
          </OnHue>
        </Pair>
      </Section>
      <Rules
        items={[
          "It opens by its button, above it where there is no room below.",
          "A button in a bar passes the bar as `placeBy`, so the popup does not cover it.",
          "The rest of the page stays usable.",
          "Wide has at least 304 inside its padding.",
          "Esc and a press outside close it. The button gets the keyboard back.",
          "Changes count at once. A question that must be answered is a Dialog.",
          "A list of choices is a Menu.",
        ]}
      />
    </Page>
  );
}
