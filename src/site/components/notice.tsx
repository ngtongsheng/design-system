import { useRef, useState } from "react";
import { Button } from "../../components/button.tsx";
import { Notice } from "../../components/notice.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import { Matrix, Pair, Sample } from "./parts/specimen.tsx";
import "./notice.css";

const slower = { tone: "waiting", text: "Low power: this will be slower" } as const;
const saved = { tone: "done", text: "Saved to Documents" } as const;
const notOpened = { tone: "failed", text: "The link could not be opened" } as const;

const lost = { tone: "danger", text: "This deletes the file for good" } as const;

const sizes = (notice: typeof slower | typeof saved | typeof notOpened | typeof lost) => [
  <Notice key="normal" {...notice} />,
  <Notice key="small" {...notice} size="small" />,
];

function Dismiss({ onClick }: { onClick?: () => void }) {
  return <Button label="Dismiss" icon="close" iconOnly size="small" tone="white" onClick={onClick} />;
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
          { name: "Danger", cells: sizes(lost) },
        ]}
      />
      <Section title="With an action">
        <Stack gap={16} className="stage">
          <Notice {...notOpened}>
            <Button label="Retry" size="small" tone="white" />
          </Notice>
          <Notice {...notOpened}>
            <Button label="Retry" size="small" tone="white" busy />
          </Notice>
          <Notice {...lost}>
            <Button label="Keep it" size="small" tone="white" />
          </Notice>
          <Notice {...saved}>
            <Button label="Open" size="small" tone="white" />
            <Dismiss />
          </Notice>
          <Notice tone="waiting" text="Signed out">
            <Button label="Sign in" size="small" tone="white" />
            <Dismiss />
          </Notice>
        </Stack>
      </Section>
      <Section title="Width">
        <Pair>
          <Sample name="Fit to content">
            <Notice tone="done" text="Saved" fit />
            <Notice tone="danger" text="Cannot be undone" fit />
            <Notice tone="failed" text="No connection" fit>
              <Button label="Retry" size="small" tone="white" />
            </Notice>
          </Sample>
          <Sample name="Fit to width">
            <Notice tone="done" text="Saved">
              <Dismiss />
            </Notice>
            <Notice tone="waiting" text="This line is long and ends where the room does">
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
          "Take a message when it needs a title, a second line or more than one action.",
          "A small notice carries no action.",
          "A notice is one of the hues or danger, never white or grey.",
          "Danger is for harm and errors that cannot be undone.",
          "It sits on neutral ground. Only a danger notice may sit on a hue.",
          "It stays until it is dealt with or dismissed.",
          "Never for news, tips or upsell.",
        ]}
      />
    </Page>
  );
}
