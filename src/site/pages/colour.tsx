import { Grid } from "../../layout/grid.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Card, Page, Rules, Section } from "../page.tsx";
import "./colour.css";

const hues = [
  { name: "Yellow", token: "yellow", soft: "#ffdb86", base: "#ffcb52", deep: "#e0b348" },
  { name: "Green", token: "green", soft: "#b3e0d1", base: "#93d3bd", deep: "#81baa6" },
  { name: "Blue", token: "blue", soft: "#c3d7f8", base: "#a9c6f5", deep: "#95aed8" },
  { name: "Coral", token: "coral", soft: "#f7c8be", base: "#f3b0a2", deep: "#d69b8f" },
];

const neutrals = [
  { name: "ink", token: "ink", hex: "#16211e", dark: true },
  { name: "ink soft", token: "ink-soft", hex: "#4a5854", dark: true },
  { name: "track", token: "track", hex: "#dfe5e1" },
  { name: "neutral", token: "neutral", hex: "#e6ebe8" },
  { name: "page", token: "page", hex: "#f1f3f1" },
  { name: "surface", token: "surface", hex: "#ffffff" },
];

function Band({ name, hex, token, className }: { name: string; hex: string; token: string; className: string }) {
  return (
    <Stack direction="row" gap={8} className={`band ${className}`} style={{ background: `var(--${token})` }}>
      <span>{name}</span>
      <span>{hex}</span>
    </Stack>
  );
}

export function Colour() {
  return (
    <Page title="Colour" lead="Four hues. Everything else is neutral.">
      <Section title="What colour is for">
        <Stack gap={24}>
          <p className="statement">Colour tells you something. It never decorates.</p>
          <Grid min={240} gap={16}>
            <Card
              title="Which one"
              lines={[
                "Identity: a source, a group, a category.",
                "Two sources side by side, each keeping its own hue.",
              ]}
            />
            <Card
              title="What is happening"
              lines={["State: working, done, needs you.", "A list where each item is working, done or needs you."]}
            />
          </Grid>
        </Stack>
      </Section>
      <Rules
        items={[
          "No hue has a fixed meaning. Each app writes its own colour map and keeps to it.",
          "Within an app, one hue says one thing.",
          "On one screen, a hue never means both which one and what is happening.",
        ]}
      />
      <Section title="Hues">
        <Grid min={150} gap={8}>
          {hues.map(({ name, token, soft, base, deep }) => (
            <Stack key={name} gap={8}>
              <div className="swatch">
                <Band name="soft" hex={soft} token={`${token}-soft`} className="band-edge" />
                <Band name="base" hex={base} token={token} className="band-base" />
                <Band name="deep" hex={deep} token={`${token}-deep`} className="band-edge" />
              </div>
              <p className="swatch-name">{name}</p>
            </Stack>
          ))}
        </Grid>
      </Section>
      <Rules
        items={["Base is the colour. Soft and deep are its hover, ground and edge.", "Text on any of them is ink."]}
      />
      <Section title="Danger">
        <div className="swatch swatch-danger">
          <Band name="danger" hex="#b3341a" token="danger" className="band-danger" />
        </div>
      </Section>
      <Rules items={["Only for harm and errors. Not a fifth hue."]} />
      <Section title="Neutrals">
        <div className="neutrals">
          {neutrals.map(({ name, token, hex, dark }) => (
            <Band
              key={name}
              name={name}
              hex={hex}
              token={token}
              className={dark ? "band-neutral dark" : "band-neutral"}
            />
          ))}
        </div>
      </Section>
    </Page>
  );
}
