import { Grid } from "../../layout/grid.tsx";
import { Stack } from "../../layout/stack.tsx";
import { AppWindow } from "../app-window.tsx";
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

export function WindowPage() {
  return (
    <Page title="Window" lead="The app is the whole window.">
      <AppWindow
        rows={[
          { name: "Quarterly report", state: "Done" },
          { name: "Meeting notes", state: "Working" },
        ]}
      />
      <Section title="Shell">
        <Grid min={280} gap={16}>
          <Shell caption="One column" />
          <Shell caption="With a side" side />
        </Grid>
      </Section>
      <Rules
        items={[
          "No system title bar.",
          "The top bar and edges drag the window. Cards and controls never do.",
          "Every app uses the same shell: bar, optional side, body. Only the body is its own.",
        ]}
      />
    </Page>
  );
}
