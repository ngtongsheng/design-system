import type { ReactNode } from "react";
import { Icon, type IconName } from "../icons/icon.tsx";
import { Stack } from "../layout/stack.tsx";
import "./notice.css";

export type NoticeState = "waiting" | "done" | "failed";

const iconByState: Record<NoticeState, IconName> = { waiting: "clock", done: "tick", failed: "warning" };

type NoticeProps = {
  state: NoticeState;
  /** One line. */
  text: string;
  small?: boolean;
  /** Fits its line instead of filling the width. */
  fit?: boolean;
  /** Small white buttons. */
  children?: ReactNode;
};

export function Notice({ state, text, small = false, fit = false, children }: NoticeProps) {
  return (
    <Stack
      direction="row"
      gap={8}
      align="center"
      role="status"
      className="ds-notice"
      data-state={state}
      data-small={small || undefined}
      data-fit={fit || undefined}
    >
      <Icon name={iconByState[state]} size={16} />
      <span className="ds-notice-text">{text}</span>
      {children}
    </Stack>
  );
}
