import { Button } from "../../components/button.tsx";
import { EmptyArea } from "../../components/empty-area.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { OnHue, Pair, Sample } from "./parts/specimen.tsx";

const press = { title: "Paste a link or drop a file", hint: "Press anywhere to add one.", icon: "download" } as const;

export function EmptyAreaPage() {
  return (
    <Page title="Empty area" lead="Where there is nothing yet.">
      <Pair>
        <Sample name="Title only">
          <EmptyArea title="No songs yet" />
        </Sample>
        <Sample name="With a way on">
          <EmptyArea
            title="No project matches"
            hint="Try fewer filters."
            action={<Button label="Clear filters" tone="quiet" />}
          />
        </Sample>
      </Pair>
      <Section title="All one button">
        <Pair>
          <Sample>
            <EmptyArea {...press} onClick={() => {}} />
          </Sample>
          <OnHue hue="blue">
            <EmptyArea {...press} onClick={() => {}} />
          </OnHue>
        </Pair>
      </Section>
      <Rules
        items={[
          "It fills the room it is given and stands in its middle.",
          "An area that is one button holds no other control.",
        ]}
      />
    </Page>
  );
}
