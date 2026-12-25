import type { ReactNode } from "react";
import { Stack } from "../layout/stack.tsx";
import "./badge.css";
// For the keyframes of the dot.
import "./dots.css";

export type BadgeState = "ready" | "waiting" | "working" | "done" | "failed";

type BadgeProps = {
  state: BadgeState;
  /** `hue` darkens the mark on a ground of the state's hue; `grey` puts the hue in the mark. */
  dot?: "hue" | "grey";
  /** Plain white, for a block of a hue. */
  white?: boolean;
  /** One width for every badge of a list. */
  fixed?: boolean;
  children: ReactNode;
};

export function Badge({ state, dot, white = false, fixed = false, children }: BadgeProps) {
  return (
    <span
      className="ds-badge"
      data-state={state}
      data-dot={dot}
      data-white={white || undefined}
      data-fixed={fixed || undefined}
    >
      {dot ? (
        <Stack as="span" direction="row" gap={8} align="center">
          <span className="ds-badge-dot" />
          {children}
        </Stack>
      ) : (
        children
      )}
    </span>
  );
}
