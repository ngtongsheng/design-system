import { Stack } from "../../../layout/stack.tsx";
import "./dots.css";

/** Something you pressed is working. A small control has room for one or two. */
export function Dots({ count = 3 }: { count?: 1 | 2 | 3 }) {
  return (
    <Stack as="span" direction="row" gap={8} align="center" className="dots">
      <span />
      {count > 1 && <span />}
      {count > 2 && <span />}
    </Stack>
  );
}
