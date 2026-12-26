import { Figure } from "../../components/figure.tsx";
import { Page, Rules } from "../page.tsx";
import { OnHue, Pair, Sample } from "./parts/specimen.tsx";

export function FigurePage() {
  return (
    <Page title="Figure" lead="The one number of a card.">
      <Pair>
        <Sample name="Alone">
          <Figure value="2.5 GB" />
        </Sample>
        <Sample name="With a unit">
          <Figure value="11.4" note="MB/s" />
        </Sample>
        <Sample name="With a fact">
          <Figure value="3.1 GB" note="on disk" />
        </Sample>
        <OnHue hue="green">
          <Figure value="71" note="%" />
        </OnHue>
      </Pair>
      <Rules items={["One to a card.", "A value too long for its room is cut off."]} />
    </Page>
  );
}
