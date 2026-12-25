import { Menu, type MenuItem } from "../../components/menu.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { Matrix, OnHue, Pair, Sample } from "./parts/specimen.tsx";

const orders: MenuItem[] = [{ name: "Newest" }, { name: "Oldest" }, { name: "Name" }];
const views: MenuItem[] = [
  { name: "List", icon: "list" },
  { name: "Grid", icon: "grid" },
];
const actions: MenuItem[] = [
  { name: "Rename", icon: "edit" },
  { name: "Copy", icon: "copy" },
  { name: "Delete", icon: "trash", danger: true },
];

const sizes = (state: { disabled?: boolean; pinned?: boolean }) => [
  <Menu key="normal" items={orders} defaultChosen="Newest" {...state} />,
  <Menu key="small" items={orders} defaultChosen="Newest" small {...state} />,
];

export function MenuPage() {
  return (
    <Page title="Menu" lead="Choices that wait until you ask.">
      <Matrix
        align="start"
        columns={["Normal", "Small"]}
        rows={[
          { name: "Closed", cells: sizes({}) },
          { name: "Open", cells: sizes({ pinned: true }) },
          { name: "Disabled", cells: sizes({ disabled: true }) },
        ]}
      />
      <Section title="With icons">
        <Stack direction="row" gap={24} className="stage">
          <Menu items={views} defaultChosen="List" pinned />
        </Stack>
      </Section>
      <Section title="Actions">
        <Stack direction="row" gap={24} className="stage">
          <Menu items={actions} pinned />
        </Stack>
      </Section>
      <Section title="Width">
        <Pair>
          <Sample name="Fit to content">
            <Menu items={orders} defaultChosen="Newest" align="start" />
          </Sample>
          <Sample name="Fit to width">
            <Menu items={orders} defaultChosen="Newest" wide />
          </Sample>
        </Pair>
      </Section>
      <Section title="Motion">
        <Stack direction="row" gap={16} className="stage">
          <Menu items={orders} defaultChosen="Newest" />
          <Menu items={actions} />
        </Stack>
      </Section>
      <Section title="On colour">
        <Pair>
          <OnHue hue="yellow">
            <Menu items={orders} defaultChosen="Newest" tone="white" />
          </OnHue>
          <OnHue hue="green">
            <Menu items={actions} tone="white" />
          </OnHue>
          <OnHue hue="blue">
            <Menu items={orders} defaultChosen="Newest" tone="white" small />
          </OnHue>
          <OnHue hue="coral">
            <Menu items={actions} tone="white" small />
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
