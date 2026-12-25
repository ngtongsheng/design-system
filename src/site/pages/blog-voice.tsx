import { Grid } from "../../layout/grid.tsx";
import { Card, Page, Rules } from "../page.tsx";

export function BlogVoice() {
  return (
    <Page title="Blog voice" lead="How I think, more than how to do it.">
      <Grid min={200} gap={16}>
        <Card title="Leaves with" lines={["How I think, proof I build, a good story."]} />
        <Card title="Depth" lines={["Principles and architecture, with a light dive in."]} />
        <Card title="Honesty" lines={["What broke, and what I would change."]} />
      </Grid>
      <Rules
        items={[
          "First person, as if talking.",
          "Never: AI tells, unexplained jargon, listicle filler, employer details.",
        ]}
      />
    </Page>
  );
}
