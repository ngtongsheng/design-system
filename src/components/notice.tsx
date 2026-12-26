import type { ReactNode } from "react";
import { Icon, type IconName } from "../icons/icon.tsx";
import { Stack } from "../layout/stack.tsx";
import "./notice.css";
// For the light colour scheme.
import "./hue.css";

export type NoticeTone = "waiting" | "done" | "failed" | "danger";

const iconByTone: Record<NoticeTone, IconName> = {
  waiting: "clock",
  done: "tick",
  failed: "warning",
  danger: "warning",
};

type NoticeProps = {
  tone: NoticeTone;
  /** One line. */
  text: string;
  size?: "small";
  /** Fits its line instead of filling the width. */
  fit?: boolean;
  /** One action, a small white button. A button that dismisses may follow it. */
  children?: ReactNode;
};

export function Notice({ tone, text, size, fit = false, children }: NoticeProps) {
  return (
    <Stack
      direction="row"
      gap={8}
      align="center"
      role={tone === "failed" || tone === "danger" ? "alert" : "status"}
      className="ds-notice"
      data-tone={tone}
      data-small={size === "small" || undefined}
      data-fit={fit || undefined}
    >
      <Icon name={iconByTone[tone]} size={16} />
      <span className="ds-notice-text">{text}</span>
      {children}
    </Stack>
  );
}
