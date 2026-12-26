import { Button } from "../../components/button.tsx";
import { EmptyArea } from "../../components/empty-area.tsx";
import { ProgressBar } from "../../components/progress-bar.tsx";
import { TextField } from "../../components/text-field.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import "./states.css";

export function States() {
  return (
    <Page title="Empty, loading, error" lead="When there is nothing to show, show the way on.">
      <Section title="Empty">
        <Stack gap={8} className="stage">
          <EmptyArea title="No items yet" action={<Button label="Add item" />} />
        </Stack>
      </Section>
      <Section title="Loading">
        <Stack direction="row" gap={24} className="stage">
          <div className="state-sample">
            <ProgressBar label="Working" value={0.62} />
          </div>
        </Stack>
      </Section>
      <Section title="Error">
        <Stack direction="row" gap={24} className="stage">
          <div className="state-sample">
            <TextField label="Link" defaultValue="quarterly report" error="Not a web link" />
          </div>
        </Stack>
      </Section>
      <Rules
        items={[
          "Nothing to show is an empty area.",
          "Loading shows where the thing will appear.",
          "An error sits where it happened, in a few words.",
        ]}
      />
    </Page>
  );
}
