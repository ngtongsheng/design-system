import { PathField } from "../../components/path-field.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { OnHue, Pair, Sample } from "./parts/specimen.tsx";

const stems = { text: "Music\\Stems", onBrowse: () => {} };
const library = { text: "D:\\Library\\Karaoke\\Songs and covers\\2026", action: "Change", onBrowse: () => {} };

export function PathFieldPage() {
  return (
    <Page title="Path field" lead="A folder or file to choose.">
      <Pair>
        <Sample name="At rest">
          <PathField {...stems} />
        </Sample>
        <Sample name="Disabled">
          <PathField {...stems} disabled />
        </Sample>
      </Pair>
      <Section title="On colour">
        <Pair>
          <OnHue hue="blue">
            <PathField {...library} />
          </OnHue>
          <OnHue hue="yellow">
            <PathField {...stems} />
          </OnHue>
        </Pair>
      </Section>
      <Rules
        items={[
          "The whole field is one button.",
          "A long path ends in an ellipsis and shows in full on hover.",
          "The word at the right says what a press does.",
        ]}
      />
    </Page>
  );
}
