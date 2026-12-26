import { DropZone } from "../../components/drop-zone.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { OnHue, Pair, Sample } from "./parts/specimen.tsx";

const drop = { title: "Drop files, or click to browse", hint: "PDF · PNG · JPG", onBrowse: () => {} };

export function DropZonePage() {
  return (
    <Page title="Drop zone" lead="Where files go in.">
      <Pair>
        <Sample name="At rest">
          <DropZone {...drop} />
        </Sample>
        <Sample name="Files held over">
          <DropZone {...drop} over />
        </Sample>
      </Pair>
      <Section title="Roomy">
        <Stack className="stage" gap={8}>
          <DropZone {...drop} roomy />
        </Stack>
      </Section>
      <Section title="On colour">
        <Pair>
          <OnHue hue="yellow">
            <DropZone {...drop} />
          </OnHue>
          <OnHue hue="blue">
            <DropZone {...drop} over />
          </OnHue>
        </Pair>
      </Section>
      <Rules
        items={[
          "A press browses, so it works without dragging.",
          "The window reports the drag and the app sets the over state.",
          "Roomy while nothing is chosen yet.",
        ]}
      />
    </Page>
  );
}
