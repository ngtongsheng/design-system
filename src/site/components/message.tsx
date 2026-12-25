import { Button } from "../../components/button.tsx";
import { Message } from "../../components/message.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { Matrix, Pair, Sample } from "./parts/specimen.tsx";

const onHold = {
  tone: "waiting",
  title: "Copying is on hold",
  lines: ["The disk is almost full.", "It goes on when there is room."],
} as const;
const copied = {
  tone: "done",
  title: "Everything is copied",
  lines: ["12 items are in Documents.", "2 were there already."],
} as const;
const notCopied = {
  tone: "failed",
  title: "Not everything is copied",
  lines: ["Quarterly report is open in another app.", "Meeting notes has no text."],
} as const;

const looks = ({ tone, title, lines }: typeof onHold | typeof copied | typeof notCopied) => [
  <Message key="title" tone={tone} title={title} lines={[...lines]} />,
  <Message key="lines" tone={tone} lines={[...lines]} />,
];

const manyItems = Array.from({ length: 30 }, (_, index) => `Item ${index + 1} could not be read.`);
const longPath = `Documents/${"quarterly-report-".repeat(12)}final`;

export function MessagePage() {
  return (
    <Page title="Message" lead="What came of something, when one line does not say it.">
      <Matrix
        columns={["With a title", "Lines only"]}
        rows={[
          { name: "Waiting", cells: looks(onHold) },
          { name: "Done", cells: looks(copied) },
          { name: "Failed", cells: looks(notCopied) },
        ]}
      />
      <Section title="With actions">
        <Stack gap={16} className="stage">
          <Message tone="failed" title={notCopied.title} lines={[...notCopied.lines]}>
            <Button label="Try again" size="small" tone="white" />
            <Button label="Close" size="small" tone="white" />
          </Message>
          <Message tone="failed" title={notCopied.title} lines={[...notCopied.lines]}>
            <Button label="Try again" size="small" tone="white" busy />
            <Button label="Close" size="small" tone="white" />
          </Message>
        </Stack>
      </Section>
      <Section title="Long">
        <Pair>
          <Sample name="Many lines">
            <Message tone="failed" title="30 items are not copied" lines={manyItems}>
              <Button label="Close" size="small" tone="white" />
            </Message>
          </Sample>
          <Sample name="A long word">
            <Message tone="done" title="The report is saved" lines={[longPath]} />
          </Sample>
        </Pair>
      </Section>
      <Rules
        items={[
          "For one line, take a notice.",
          "The title says what happened. The lines say to what, and what to do.",
          "Its buttons are small and white.",
          "Many lines scroll. The title and the buttons stay.",
          "It sits on neutral ground, never on a hue.",
          "A failed message is read out at once.",
          "Inside a live region of the page, turn off its own announcement, so it is not read twice.",
        ]}
      />
    </Page>
  );
}
