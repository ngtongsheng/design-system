import { Stack } from "../../layout/stack.tsx";
import { Page, Rules } from "../page.tsx";
import "./typography.css";

const sizes = [
  { style: "display", spec: "Display 36 / 800" },
  { style: "title", spec: "Title 22 / 800" },
  { style: "large", spec: "Large 18 / 700" },
  { style: "label", spec: "Label 14 / 700" },
  { style: "body", spec: "Body 14 / 500" },
  { style: "small", spec: "Small 12 / 500" },
];

export function Typography() {
  return (
    <Page title="Typography" lead="Size says what to read first.">
      <Stack gap={16} className="stage">
        {sizes.map(({ style, spec }) => (
          <Stack key={style} direction="row" gap={16} align="baseline" className="type-row">
            <span className={`type-${style}`}>Less, until it is clear</span>
            <small>{spec}</small>
          </Stack>
        ))}
      </Stack>
      <Rules
        items={[
          "One family: Bricolage Grotesque. CJK falls back to the system font.",
          "Five sizes. Within a size, weight sets rank.",
        ]}
      />
    </Page>
  );
}
