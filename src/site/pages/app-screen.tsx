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
            <button type="button" className="button button-quiet">
              Settings
            </button>
            <button type="button" className="button button-black">
              Add item
            </button>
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
