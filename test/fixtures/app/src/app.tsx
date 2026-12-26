import {
  AppShell,
  Badge,
  type BadgeTone,
  Block,
  Button,
  type ButtonTone,
  Card,
  Dialog,
  Dots,
  Drawing,
  DropZone,
  EmptyArea,
  Figure,
  type Gap,
  Grid,
  Heading,
  type Hue,
  Icon,
  type IconName,
  type IconSlot,
  iconNames,
  LabelledSlider,
  type LayoutElement,
  Menu,
  type MenuOption,
  Message,
  Notice,
  type NoticeTone,
  Paragraph,
  PartIcon,
  PathField,
  Popup,
  ProgressBar,
  type SegmentOption,
  Segments,
  SettingRow,
  Slider,
  Stack,
  Stepper,
  Switch,
  TextField,
  type WindowActions,
} from "@ngtongsheng/design-system";
import { useState } from "react";
import { PacketLabel, sprout } from "./design/packet-label.tsx";
import { SowingDates } from "./design/sowing-dates.tsx";

type Packet = { name: string; sown: string; hue: Hue; tone: BadgeTone; state: string; grown: number };
type Season = "spring" | "summer" | "autumn";
type Action = "water" | "remove";

const packets: Packet[] = [
  { name: "Lantern beans", sown: "Sown 3 March", hue: "green", tone: "done", state: "Ready", grown: 1 },
  { name: "Moon radish", sown: "Sown 12 April", hue: "yellow", tone: "working", state: "Growing", grown: 0.6 },
  { name: "Harbour kale", sown: "Sown 2 May", hue: "blue", tone: "waiting", state: "Waiting", grown: 0.1 },
  { name: "Ember chilli", sown: "Sown 9 May", hue: "coral", tone: "failed", state: "Failed", grown: 0.3 },
];

const seasons: SegmentOption<Season>[] = [
  { id: "spring", label: "Spring" },
  { id: "summer", label: "Summer" },
  { id: "autumn", label: "Autumn" },
];

const actions: MenuOption<Action>[] = [
  { id: "water", label: "Water now", icon: "tick" },
  { id: "remove", label: "Remove", icon: "trash", danger: true },
];

const places: { name: string; icon: IconName }[] = [
  { name: "Shelf", icon: "grid" },
  { name: "Sowing list", icon: "list" },
  { name: "Settings", icon: "settings" },
];

const sectionGap: Gap = 24;
const sideTag: LayoutElement = "nav";
const answerTone: ButtonTone = "danger";
const addIcon: IconSlot = "plus";

export function App() {
  const [place, setPlace] = useState("Shelf");
  const [message, setMessage] = useState<{ tone: NoticeTone; text: string }>({
    tone: "waiting",
    text: "Harbour kale has not come up yet",
  });
  const [season, setSeason] = useState<Season>("spring");
  const [name, setName] = useState("");
  const [depth, setDepth] = useState(3);
  const [spacing, setSpacing] = useState(10);
  const [remind, setRemind] = useState(true);
  const [soilButton, setSoilButton] = useState<HTMLButtonElement | null>(null);
  const [mixing, setMixing] = useState(false);
  const [removing, setRemoving] = useState<string>();

  const say = (text: string) => setMessage({ tone: "done", text });
  // A browser has no window to control. A Tauri app calls its window here.
  const windowActions: WindowActions = {
    minimise: () => say("Minimise pressed"),
    maximise: () => say("Maximise pressed"),
    close: () => say("Close pressed"),
  };

  return (
    <AppShell
      name="Seed shelf"
      logo={<Drawing path={sprout} />}
      onHome={() => setPlace("Shelf")}
      tools={<Button label="New packet" icon={addIcon} size="small" onClick={() => say("New packet started")} />}
      windowActions={windowActions}
      side={
        <Stack as={sideTag} gap={8}>
          {places.map((item) => (
            <Button
              key={item.name}
              label={item.name}
              icon={item.icon}
              size="small"
              tone={item.name === place ? "black" : "quiet"}
              wide
              onClick={() => setPlace(item.name)}
            />
          ))}
        </Stack>
      }
    >
      <Stack gap={sectionGap}>
        <Notice tone={message.tone} text={message.text}>
          <Button label="Clear" size="small" tone="white" onClick={() => say("Nothing to report")} />
        </Notice>

        <Message tone="failed" title="Two packets are lost" lines={["Ember chilli got wet.", "Moon radish was eaten."]}>
          <Button label="Sow again" size="small" tone="white" onClick={() => say("Sown again")} />
        </Message>

        <Grid min={240} gap={16}>
          {packets.map((packet) => (
            <Card key={packet.name} hue={packet.hue}>
              <PacketLabel name={packet.name} sown={packet.sown} />
              <Stack direction="row" gap={8} align="center">
                <Badge tone={packet.tone} dot="grey" white fixed>
                  {packet.state}
                </Badge>
                <Menu
                  label={`Actions for ${packet.name}`}
                  options={actions}
                  tone="white"
                  size="small"
                  onPick={(action) => (action === "remove" ? setRemoving(packet.name) : say("Watering"))}
                />
              </Stack>
              <ProgressBar label={`Growth of ${packet.name}`} value={packet.grown} tone="saving" />
            </Card>
          ))}
        </Grid>

        <Card title="New packet" hint="Sown when you save">
          <TextField label="Name" captioned value={name} onChange={(event) => setName(event.target.value)} />
          <Segments label="Season" options={seasons} value={season} onPick={setSeason} />
          <Block>
            <b>Depth: {depth} cm</b>
            <Slider label="Depth in cm" value={depth} onChange={setDepth} min={1} max={6} />
          </Block>
          <LabelledSlider label="Spacing" text={`${spacing} cm`} value={spacing} onChange={setSpacing} max={40} />
          <SettingRow label="Remind me to water" info={<Icon name="info" size={16} />}>
            <Switch label="Remind me to water" on={remind} onFlip={() => setRemind(!remind)} />
          </SettingRow>
          <PathField text="Documents\\Sowing lists" action="Change" onBrowse={() => say("Browsing")} />
          <Stack direction="row" gap={8} align="center">
            <Button label="Save packet" onClick={() => say(`Saved ${name || "a packet"}`)} />
            <Button label="Water" icon="play" iconOnly round onClick={() => say("Watering")} />
            <Button ref={setSoilButton} label="Soil" tone="quiet" aria-expanded={mixing} onClick={() => setMixing(!mixing)} />
            {mixing && soilButton && (
              <Popup anchor={soilButton} title="Soil" size="wide" align="centre" ring onClose={() => setMixing(false)}>
                <LabelledSlider label="Spacing" text={`${spacing} cm`} value={spacing} onChange={setSpacing} max={40} />
              </Popup>
            )}
            <Dots />
            <span>Checking the soil</span>
          </Stack>
        </Card>

        <Card>
          <Heading level={2} size="large">
            Harvest
          </Heading>
          <Figure value={`${depth}`} note="cm deep" />
          <Paragraph>The depth of the next sowing.</Paragraph>
          <Paragraph tone="soft" keepLines>
            {"Deeper in summer.\nShallower in spring."}
          </Paragraph>
          <ProgressBar label="Next watering" tone="waiting" value={0.5} />
          <ProgressBar label="Resting bed" tone="idle" value={0.2} />
          <Stepper
            label="Depth"
            text={`${depth} cm`}
            read={(text) => {
              const value = Number.parseInt(text, 10);
              return value >= 1 && value <= 6 ? { ok: true, value } : { ok: false, error: "Type 1 to 6" };
            }}
            step={(text, direction) => {
              const next = Number.parseInt(text, 10) + direction;
              return next >= 1 && next <= 6 ? next : null;
            }}
            onSend={setDepth}
          />
          <Stepper
            label="Spacing"
            text={`${spacing} cm`}
            canStep={(direction) => spacing + direction >= 0 && spacing + direction <= 40}
            onStep={(direction) => setSpacing(spacing + direction)}
          />
          <DropZone title="Drop a sowing list" hint="CSV" onBrowse={() => say("Browsing")} />
        </Card>

        <EmptyArea title="No harvest yet" hint="Press to log one." icon="plus" onClick={() => say("Harvest logged")} />

        <Card title="Sowing dates">
          <SowingDates>
            {packets.map((packet) => (
              <span key={packet.name}>{`${packet.name}: ${packet.sown}`}</span>
            ))}
          </SowingDates>
        </Card>

        <Card label="Shed">
          <Paragraph>The shed is shut.</Paragraph>
        </Card>

        <Card title="Icons">
          <Grid columns={8} gap={8}>
            {iconNames.map((icon) => (
              <Icon key={icon} name={icon} />
            ))}
          </Grid>
          <Stack direction="row" gap={8} align="center">
            <PartIcon icon={addIcon} />
            <Button label="Harvest" aria-disabled />
          </Stack>
        </Card>
      </Stack>

      {removing && (
        <Dialog
          title={`Remove ${removing}?`}
          hint="Its sowing dates go with it."
          size="narrow"
          onClose={() => setRemoving(undefined)}
          answers={
            <>
              <Button label="Keep it" tone="quiet" onClick={() => setRemoving(undefined)} />
              <Button
                label="Remove"
                tone={answerTone}
                onClick={() => {
                  say(`Removed ${removing}`);
                  setRemoving(undefined);
                }}
              />
            </>
          }
        />
      )}
    </AppShell>
  );
}
