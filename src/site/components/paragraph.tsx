import { Paragraph } from "../../components/paragraph.tsx";
import { Icon } from "../../icons/icon.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { OnHue, Pair } from "./parts/specimen.tsx";

export function ParagraphPage() {
  return (
    <Page title="Paragraph" lead="A sentence or two.">
      <Stack gap={8} className="stage">
        <Paragraph>This deletes the downloaded files.</Paragraph>
        <Paragraph tone="soft">Each is downloaded again when it is needed. Your own files and settings stay.</Paragraph>
      </Stack>
      <Section title="Kept lines">
        <Stack gap={8} className="stage">
          <Paragraph keepLines>{"Three files were moved.\nOne was left where it was."}</Paragraph>
        </Stack>
      </Section>
      <Section title="In the line">
        <Stack gap={8} className="stage">
          <Paragraph>
            Press <Icon name="settings" size={16} /> to change it, or <a href="#paragraph">read more</a>.
          </Paragraph>
        </Stack>
      </Section>
      <Section title="On colour">
        <Pair>
          <OnHue hue="green">
            <Paragraph>This deletes the downloaded files.</Paragraph>
            <Paragraph tone="soft">Your own files stay.</Paragraph>
          </OnHue>
          <OnHue hue="coral">
            <Paragraph>This deletes the downloaded files.</Paragraph>
            <Paragraph tone="soft">Your own files stay.</Paragraph>
          </OnHue>
        </Pair>
      </Section>
      <Rules
        items={[
          "One paragraph, one thing.",
          "Soft is for what goes on as it should.",
          "On a hue, soft text is black like the rest.",
          "A title and several lines that report an outcome are a Message.",
        ]}
      />
    </Page>
  );
}
