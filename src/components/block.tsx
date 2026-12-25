import type { ReactNode } from "react";
import { Stack } from "../layout/stack.tsx";
import "./block.css";

/** The one level inside a card. */
export function Block({ children }: { children: ReactNode }) {
  return (
    <Stack gap={8} className="ds-block">
      {children}
    </Stack>
  );
}
