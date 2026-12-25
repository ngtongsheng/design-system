import { Stack } from "../layout/stack.tsx";
import "./badge.css";
// For the keyframes of the dot.
import "./dots.css";
// For the light colour scheme.
import "./hue.css";

export type BadgeTone = "ready" | "waiting" | "working" | "done" | "failed";

type BadgeProps = {
  tone: BadgeTone;
  /** `hue` darkens the mark on a ground of the tone's hue; `grey` puts the hue in the mark. */
  dot?: "hue" | "grey" | undefined;
  /** Plain white, for a block of a hue. */
  white?: boolean;
  /** One width for every badge of a list. */
  fixed?: boolean;
  children: string;
};

export function Badge({ tone, dot, white = false, fixed = false, children }: BadgeProps) {
  return (
    <span
      className="ds-badge"
      data-tone={tone}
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
