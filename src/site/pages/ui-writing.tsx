import { Stack } from "../../layout/stack.tsx";
import { Page, Rules } from "../page.tsx";
import "./ui-writing.css";

const pairs = [
  ["Click here to add a new item", "Add item"],
  ["Are you sure you want to proceed?", "Delete this item?"],
  ["An unexpected error has occurred", "Not a web link"],
];

export function UiWriting() {
  return (
    <Page title="UI writing" lead="If the screen needs a caption, fix the screen.">
      <Stack gap={16} className="stage">
        {pairs.map(([before, after]) => (
          <Stack key={before} direction="row" gap={16} align="center" className="rewrite">
            <s>{before}</s>
            <b>{after}</b>
          </Stack>
        ))}
      </Stack>
      <Rules items={["Buttons are verbs.", "Say what happens to the thing, not how the app works."]} />
    </Page>
  );
}
