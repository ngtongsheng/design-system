import { Button } from "../../components/button.tsx";
import { Stack } from "../../layout/stack.tsx";
import { AppWindow } from "../app-window.tsx";
import { Page, Rules } from "../page.tsx";
import "./app-screen.css";

export function AppScreen() {
  return (
    <Page title="App screen" lead="One screen, one job.">
      <AppWindow
        actions={
          <Stack direction="row" gap={8} className="screen-actions">
            <Button label="Settings" tone="quiet" />
            <Button label="Add item" />
          </Stack>
        }
        rows={[
          { name: "Quarterly report", state: "Done" },
          { name: "Meeting notes", state: "Working" },
          { name: "Budget", state: "Failed" },
        ]}
      />
      <Rules items={["The main action is the only black button.", "A row reads: name, state, action."]} />
    </Page>
  );
}
