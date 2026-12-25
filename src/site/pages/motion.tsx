import { useState } from "react";
import { Grid } from "../../layout/grid.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules } from "../page.tsx";
import "./motion.css";

const motions = [
  { kind: "slide", title: "Slide: a value or knob moves", spec: "220ms ease-out" },
  { kind: "tile", title: "Tile: a state changes colour", spec: "200ms ease-out" },
  { kind: "pop", title: "Pop: a popup or dialog arrives", spec: "160ms ease-out, rises 6px, from 0.98" },
  { kind: "sweep", title: "Sweep: work of unknown length", spec: "1.4s, repeats" },
];

function MotionCard({ kind, title, spec }: (typeof motions)[number]) {
  const [run, setRun] = useState(0);
  return (
    <Stack gap={8} align="start" className="card">
      <p>
        <b>{title}</b> <small>{spec}</small>
      </p>
      <div className="motion-demo">
        <div key={run} className={`motion-box motion-${kind}`} />
      </div>
      <button type="button" className="button button-small button-quiet" onClick={() => setRun(run + 1)}>
        Replay
      </button>
    </Stack>
  );
}

export function Motion() {
  return (
    <Page title="Motion" lead="Movement shows what changed.">
      <Grid min={300} gap={16}>
        {motions.map((motion) => (
          <MotionCard key={motion.kind} {...motion} />
        ))}
        <Stack gap={8} align="start" className="card">
          <p>
            <b>Dots: something you pressed is working</b> <small>900ms, repeats</small>
          </p>
          <div className="motion-demo">
            <Stack as="span" direction="row" gap={8} className="dots">
              <span />
              <span />
              <span />
            </Stack>
          </div>
        </Stack>
      </Grid>
      <Rules
        items={[
          "Anything you can press lifts on hover and shrinks when pressed.",
          "Anything you wait on stays under 250ms.",
          "One thing moves at a time.",
          "With reduced motion, things change without moving.",
          "No bounce, spring, parallax or page transitions.",
        ]}
      />
    </Page>
  );
}
