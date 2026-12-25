import { useRef, useState } from "react";
import { Button } from "../../components/button.tsx";
import { Notice } from "../../components/notice.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { Matrix, Pair, Sample } from "./parts/specimen.tsx";
import "./notice.css";

const slower = { state: "waiting", text: "Low power: this will be slower" } as const;
const saved = { state: "done", text: "Saved to Documents" } as const;
const notOpened = { state: "failed", text: "The link could not be opened" } as const;

const sizes = (notice: typeof slower | typeof saved | typeof notOpened) => [
  <Notice key="normal" {...notice} />,
  <Notice key="small" {...notice} small />,
];

function Dismiss({ onClick }: { onClick?: () => void }) {
  return <Button label="Dismiss" icon="close" iconOnly small tone="white" onClick={onClick} />;
}

function LiveNotice() {
  const [shown, setShown] = useState(false);
  const show = useRef<HTMLButtonElement>(null);
  return (
    <Stack gap={16} align="center" className="stage">
      <Button ref={show} label="Show notice" onClick={() => setShown(true)} />
      <div className="pop-slot" data-shown={shown || undefined}>
        <Notice {...saved}>
          <Dismiss
            onClick={() => {
              setShown(false);
              show.current?.focus();
            }}
          />
        </Notice>
      </div>
    </Stack>
  );
}

export function NoticePage() {
  return (
    <Page title="Notice" lead="Something happened that you should know.">
      <Matrix
        columns={["Normal", "Small"]}
        rows={[
          { name: "Waiting", cells: sizes(slower) },
          { name: "Done", cells: sizes(saved) },
          { name: "Failed", cells: sizes(notOpened) },
        ]}
      />
      <Section title="With an action">
        <Stack gap={16} className="stage">
          <Notice {...notOpened}>
            <Button label="Retry" small tone="white" />
          </Notice>
          <Notice {...notOpened}>
            <Button label="Retry" small tone="white" busy />
          </Notice>
          <Notice {...saved}>
            <Button label="Open" small tone="white" />
            <Dismiss />
          </Notice>
          <Notice state="waiting" text="Signed out">
            <Button label="Sign in" small tone="white" />
            <Dismiss />
          </Notice>
        </Stack>
      </Section>
      <Section title="Width">
        <Pair>
          <Sample name="Fit to content">
            <Notice state="done" text="Saved" fit />
            <Notice state="failed" text="No connection" fit>
              <Button label="Retry" small tone="white" />
            </Notice>
          </Sample>
          <Sample name="Fit to width">
            <Notice state="done" text="Saved">
              <Dismiss />
            </Notice>
            <Notice state="waiting" text="This line is long and ends where the room does">
              <Dismiss />
            </Notice>
          </Sample>
        </Pair>
      </Section>
      <Section title="Motion">
        <LiveNotice />
      </Section>
      <Rules
        items={[
          "One line, and at most one action.",
          "A small notice carries no action.",
          "A notice is one of the hues, never white or grey.",
          "It sits on neutral ground, never on a hue.",
          "It stays until it is dealt with or dismissed.",
          "Never for news, tips or upsell.",
        ]}
      />
    </Page>
  );
}
