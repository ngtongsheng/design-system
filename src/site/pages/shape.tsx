import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import "./shape.css";

const corners = [
  { name: "Bar", size: "4px", radius: "var(--radius-bar)", height: 10 },
  { name: "Control", size: "12px", radius: "var(--radius-control)", height: 44 },
  { name: "Group", size: "16px", radius: "var(--radius-group)", height: 96 },
  { name: "Card", size: "20px", radius: "var(--radius-card)", height: 96 },
  { name: "Pill", size: "full", radius: "var(--radius-pill)", height: 44 },
];

export function ShapeAndDepth() {
  return (
    <Page title="Shape and depth" lead="Soft corners. Flat until something floats.">
      <Section title="Corners">
        <Stack direction="row" gap={24} align="end" wrap className="stage">
          {corners.map(({ name, size, radius, height }) => (
            <Stack key={name} gap={8} align="center">
              <i className="corner" style={{ height, borderRadius: radius }} />
              <b>{name}</b>
              <small>{size}</small>
            </Stack>
          ))}
        </Stack>
      </Section>
      <Section title="Depth">
        <Stack direction="row" gap={24} align="center" wrap className="stage depth">
          <div className="depth-sample">On the page</div>
          <div className="depth-sample floating">Floating</div>
        </Stack>
      </Section>
      <Rules items={["A shadow means it will go away: menu, popup, dialog.", "No frames."]} />
    </Page>
  );
}
