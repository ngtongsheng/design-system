import { type MenuOption, MenuSurface } from "../../components/menu.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { LiveMenu } from "./parts/live.tsx";
import { Matrix, OnHue, Pair, Sample } from "./parts/specimen.tsx";

const orders: MenuOption[] = [
  { id: "newest", label: "Newest" },
  { id: "oldest", label: "Oldest" },
  { id: "name", label: "Name" },
];
const views: MenuOption[] = [
  { id: "list", label: "List", icon: "list" },
  { id: "grid", label: "Grid", icon: "grid" },
];
const actions: MenuOption[] = [
  { id: "rename", label: "Rename", icon: "edit" },
  { id: "copy", label: "Copy", icon: "copy" },
  { id: "delete", label: "Delete", icon: "trash", danger: true },
];

const order = { label: "Order", options: orders };
const more = { label: "More", options: actions };

const closed = (disabled: boolean) => [
  <LiveMenu key="normal" {...order} start="newest" disabled={disabled} />,
  <LiveMenu key="small" {...order} start="newest" size="small" disabled={disabled} />,
];
const open = [
  <MenuSurface key="normal" {...order} value="newest" pinned />,
  <MenuSurface key="small" {...order} value="newest" size="small" pinned />,
];

export function MenuPage() {
  return (
    <Page title="Menu" lead="Choices that wait until you ask.">
      <Matrix
        align="start"
        columns={["Normal", "Small"]}
        rows={[
          { name: "Closed", cells: closed(false) },
          { name: "Open", cells: open },
          { name: "Disabled", cells: closed(true) },
        ]}
      />
      <Section title="With icons">
        <Stack direction="row" gap={24} className="stage">
          <MenuSurface label="View" options={views} value="list" pinned />
          <LiveMenu label="View" options={views} start="grid" tone="soft" />
        </Stack>
      </Section>
      <Section title="Actions">
        <Stack direction="row" gap={24} className="stage">
          <MenuSurface {...more} pinned />
        </Stack>
      </Section>
      <Section title="Width">
        <Pair>
          <Sample name="Fit to content">
            <LiveMenu {...order} start="newest" align="start" />
          </Sample>
          <Sample name="Fit to width">
            <LiveMenu {...order} start="newest" wide />
          </Sample>
        </Pair>
      </Section>
      <Section title="Motion">
        <Stack direction="row" gap={16} className="stage">
          <LiveMenu {...order} start="newest" />
          <LiveMenu {...more} />
        </Stack>
      </Section>
      <Section title="On colour">
        <Pair>
          <OnHue hue="yellow">
            <LiveMenu {...order} start="newest" tone="white" />
            <LiveMenu label="View" options={views} start="list" tone="soft" />
          </OnHue>
          <OnHue hue="green">
            <LiveMenu {...more} tone="white" />
            <LiveMenu label="View" options={views} start="grid" tone="soft" size="small" />
          </OnHue>
          <OnHue hue="blue">
            <LiveMenu {...order} start="newest" tone="white" size="small" />
          </OnHue>
          <OnHue hue="coral">
            <LiveMenu {...more} tone="white" size="small" />
          </OnHue>
        </Pair>
      </Section>
      <Rules
        items={[
          "It floats over the page and moves nothing.",
          "The current choice is marked.",
          "Choosing closes it. So do Esc and a click outside.",
          "A dangerous action comes last, in red.",
          "Two to four choices that should stay in sight are Segments.",
        ]}
      />
    </Page>
  );
}
