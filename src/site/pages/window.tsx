import { Grid } from "../../layout/grid.tsx";
import { Stack } from "../../layout/stack.tsx";
import { AppWindow, type Row } from "../app-window.tsx";
import { Page, Rules, Section } from "../page.tsx";
import "./window.css";

function Shell({ caption, side }: { caption: string; side?: boolean }) {
  return (
    <Stack gap={8}>
      <div className="shell-diagram">
        <Stack direction="row" gap={8} align="center" className="shell-bar">
          <Stack as="span" direction="row" gap={8} align="center">
            <i className="shell-logo" />
            <b>Name</b>
          </Stack>
          <Stack as="span" direction="row" gap={8} className="shell-controls">
            <i />
            <i />
            <i />
          </Stack>
        </Stack>
        <Stack direction="row" gap={16} className="shell-main">
          {side && (
            <Stack gap={8} className="shell-side">
              <i />
              <i />
              <i />
            </Stack>
          )}
          <Stack gap={16} className="shell-body">
            <i />
            <i />
          </Stack>
        </Stack>
      </div>
      <b>{caption}</b>
    </Stack>
  );
}

const sides = [
  { side: "left", caption: "On a Mac" },
  { side: "right", caption: "Elsewhere" },
] as const;

const rows: Row[] = [
  { name: "Quarterly report", state: "Done" },
  { name: "Meeting notes", state: "Working" },
];

export function WindowPage() {
  return (
    <Page title="Window" lead="The app is the whole window.">
      <Section title="Window buttons">
        <Grid min={360} gap={16}>
          {sides.map(({ side, caption }) => (
            <Stack key={side} gap={8}>
              <AppWindow side={side} rows={rows} />
              <b>{caption}</b>
            </Stack>
          ))}
        </Grid>
      </Section>
      <Section title="Shell">
        <Grid min={280} gap={16}>
          <Shell caption="One column" />
          <Shell caption="With a side" side />
        </Grid>
      </Section>
      <Rules
        items={[
          "No system title bar.",
          "The bar of every app starts with its logo and name, after a Mac's window buttons.",
          "Window buttons stand on the left on a Mac and on the right elsewhere.",
          "The top bar and edges drag the window. Cards and controls never do.",
          "A list keeps its scroll bar shown where a cut-off end would not show that it scrolls.",
          "Every app uses the same shell: bar, optional side, body. Only the body is its own.",
        ]}
      />
    </Page>
  );
}
