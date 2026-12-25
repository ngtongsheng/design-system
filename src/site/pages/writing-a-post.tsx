import { Fragment } from "react";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import "./writing-a-post.css";

/** The first step is the one the rest turns on. */
function Flow({ steps }: { steps: string[] }) {
  return (
    <Stack direction="row" gap={8} align="center" wrap className="stage">
      {steps.map((step, index) => (
        <Fragment key={step}>
          {index > 0 && <span>→</span>}
          <b className={index === 0 ? "flow-step first" : "flow-step"}>{step}</b>
        </Fragment>
      ))}
    </Stack>
  );
}

export function WritingAPost() {
  return (
    <Page title="Writing a post" lead="The agent drafts. The thinking is mine.">
      <Section title="Process">
        <Flow steps={["Interview", "Draft", "Edit", "Check"]} />
      </Section>
      <Section title="Order">
        <Flow steps={["Hurt", "Claim", "Colour key", "Result", "Chapters", "What broke"]} />
      </Section>
      <Rules
        items={[
          "The interview asks what hurt, what I tried, what I decided and why.",
          "Start where it hurt.",
          "One idea and one figure to a chapter.",
          "In a figure, yellow marks what the story turns on. Dashed means someone else’s system.",
          "Numbers are real and dated.",
          "Check means none of the things in Blog voice marked never.",
        ]}
      />
    </Page>
  );
}
