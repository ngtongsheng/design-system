import { ScrollArea, Stack } from "@ngtongsheng/design-system";
import type { ReactNode } from "react";
import "./sowing-dates.css";

/** A short list that scrolls inside its card. */
export function SowingDates({ children }: { children: ReactNode }) {
  return (
    <ScrollArea className="ui-sowing-dates">
      <Stack gap={8}>{children}</Stack>
    </ScrollArea>
  );
}
