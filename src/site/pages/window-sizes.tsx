import { Stack } from "../../layout/stack.tsx";
import { Page, Rules } from "../page.tsx";
import "./window-sizes.css";

const sizes = [
  { name: "Large", pixels: "1440 x 860", use: "browse and compare", width: 240, height: 143 },
  { name: "Standard", pixels: "1200 x 780", use: "one job", width: 200, height: 130 },
  { name: "Compact", pixels: "360 x up to 700", use: "one quick job", width: 60, height: 117 },
];

export function WindowSizes() {
  return (
    <Page title="Window sizes" lead="Pick the size by the job.">
      <Stack direction="row" gap={24} align="end" wrap className="stage">
        {sizes.map(({ name, pixels, use, width, height }) => (
          <Stack key={name} gap={8} align="center">
            <div className="window-outline" style={{ width, height }} />
            <b>{name}</b>
            <small>{pixels}</small>
            <small>{use}</small>
          </Stack>
        ))}
      </Stack>
      <Rules items={["Large and Standard never go below 1080 x 700."]} />
    </Page>
  );
}
