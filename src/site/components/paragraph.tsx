import { Paragraph } from "../../components/paragraph.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules } from "../page.tsx";

export function ParagraphPage() {
  return (
    <Page title="Paragraph" lead="A sentence or two.">
      <Stack gap={8} className="stage">
        <Paragraph>This deletes the downloaded files.</Paragraph>
        <Paragraph>Each is downloaded again when it is needed. Your own files and settings stay.</Paragraph>
      </Stack>
      <Rules items={["One paragraph, one thing.", "A title and several lines that report an outcome are a Message."]} />
    </Page>
  );
}
