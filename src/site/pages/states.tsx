import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import "./states.css";

export function States() {
  return (
    <Page title="Empty, loading, error" lead="When there is nothing to show, show the way on.">
      <Section title="Empty">
        <Stack gap={8} align="center" className="stage">
          <b className="empty-title">No items yet</b>
          <button type="button" className="button button-black">
            Add item
          </button>
        </Stack>
      </Section>
      <Section title="Loading">
        <Stack direction="row" gap={24} className="stage">
          <div className="state-sample">
            <progress className="loading-bar" aria-label="working, 62%" max={1} value={0.62} />
          </div>
        </Stack>
      </Section>
      <Section title="Error">
        <Stack direction="row" gap={24} className="stage">
          <div className="state-sample refused">
            <input aria-label="Link, refused" aria-invalid="true" type="text" defaultValue="quarterly report" />
            <span role="alert">Not a web link</span>
          </div>
        </Stack>
      </Section>
      <Rules
        items={["Loading shows where the thing will appear.", "An error sits where it happened, in a few words."]}
      />
    </Page>
  );
}
