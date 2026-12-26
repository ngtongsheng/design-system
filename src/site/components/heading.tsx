import { Heading } from "../../components/heading.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { Sample } from "./parts/specimen.tsx";

const long = "A very long name of a file that does not fit its room on one line, however wide the window is made";

export function HeadingPage() {
  return (
    <Page title="Heading" lead="Names what follows.">
      <Stack gap={16} className="stage">
        <Heading level={2} size="display">
          Display
        </Heading>
        <Heading level={2}>Title</Heading>
        <Heading level={2} size="large">
          Large
        </Heading>
        <Heading level={3} size="body">
          Body
        </Heading>
      </Stack>
      <Section title="Too long">
        <Sample name="Wraps">
          <Heading level={3}>{long}</Heading>
        </Sample>
        <Sample name="One line">
          <Heading level={3} oneLine>
            {long}
          </Heading>
        </Sample>
      </Section>
      <Rules
        items={[
          "The level follows the outline of the screen, the size follows the design.",
          "One line only where the row must keep its height.",
        ]}
      />
    </Page>
  );
}
