import { Icon, type IconName } from "../../icons/icon.tsx";
import { Grid } from "../../layout/grid.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import "./icons.css";

const groups = [
  { title: "Window", names: ["minimise", "maximise", "close"] },
  {
    title: "Get around",
    names: [
      "back",
      "chevron-down",
      "chevron-right",
      "search",
      "settings",
      "list",
      "grid",
      "more",
      "info",
      "clock",
      "warning",
      "folder",
    ],
  },
  {
    title: "Act",
    names: ["plus", "minus", "edit", "trash", "upload", "download", "undo", "redo", "tick", "play", "pause", "copy"],
  },
] as const satisfies readonly { title: string; names: readonly IconName[] }[];

/** The type check fails here when an icon is missing from this page. */
type Nothing<T extends never> = T;
export type UnlistedIcons = Nothing<Exclude<IconName, (typeof groups)[number]["names"][number]>>;

export function Icons() {
  return (
    <Page title="Icons" lead="One meaning, one drawing, in every app.">
      {groups.map(({ title, names }) => (
        <Section key={title} title={title}>
          <Grid min={104} gap={8} className="icon-grid">
            {names.map((name) => (
              <Stack key={name} gap={8} align="center" className="icon-cell">
                <Icon name={name} />
                <small>{name}</small>
              </Stack>
            ))}
          </Grid>
        </Section>
      ))}
      <Rules
        items={[
          "2px line, round ends, on a 24 grid. Only play and pause are filled.",
          "A drawing only one app needs stays in that app, drawn the same way.",
        ]}
      />
    </Page>
  );
}
