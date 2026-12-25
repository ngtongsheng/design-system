import { Drawing, Stack } from "@ngtongsheng/design-system";
import "./packet-label.css";

/** An icon only this app needs, drawn like the shared ones. */
export const sprout = "M12 21v-9M12 12C12 8 9 6 4 6c0 4 3 6 8 6M12 10c0-4 3-6 8-6 0 4-3 6-8 6";

export function PacketLabel({ name, sown }: { name: string; sown: string }) {
  return (
    <Stack direction="row" gap={8} align="center" className="ui-packet-label">
      <span className="ui-packet-label-mark">
        <Drawing path={sprout} />
      </span>
      <Stack as="span" gap={8}>
        <b>{name}</b>
        <small>{sown}</small>
      </Stack>
    </Stack>
  );
}
