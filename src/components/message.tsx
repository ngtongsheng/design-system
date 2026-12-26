import type { ReactNode } from "react";
import { ScrollArea } from "../layout/scroll-area.tsx";
import { Stack } from "../layout/stack.tsx";
import { Card } from "./card.tsx";
import type { Hue } from "./hue.ts";
import type { NoticeTone } from "./notice.tsx";
import "./message.css";

/** Danger is one line only, so it is a notice and never a message. */
type MessageTone = Exclude<NoticeTone, "danger">;

const hueByTone: Record<MessageTone, Hue> = { waiting: "yellow", done: "green", failed: "coral" };

type MessageProps = {
  tone: MessageTone;
  title?: string;
  /** They scroll when there are many. */
  lines: string[];
  /** Small white buttons. */
  children?: ReactNode;
  /** false renders no role, for a page whose own live region reads the message. */
  announce?: boolean;
};

/** What came of something, when one line does not say it. */
export function Message({ tone, title, lines, children, announce = true }: MessageProps) {
  const role = tone === "failed" ? "alert" : "status";
  return (
    <div role={announce ? role : undefined} className="ds-message">
      <Card hue={hueByTone[tone]} title={title}>
        {lines.length > 0 && (
          <ScrollArea className="ds-message-lines">
            <Stack gap={8}>
              {/* The place is the key, because two lines can say the same. */}
              {Object.entries(lines).map(([place, line]) => (
                <p key={place}>{line}</p>
              ))}
            </Stack>
          </ScrollArea>
        )}
        {children && (
          <Stack direction="row" gap={8} wrap>
            {children}
          </Stack>
        )}
      </Card>
    </div>
  );
}
