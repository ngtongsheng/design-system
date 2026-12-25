import type { ReactElement } from "react";
import { Icon, type IconName } from "./icon.tsx";

/** A shared icon by name, or an app's own element, drawn at 16 with `Drawing`. */
export type IconSlot = IconName | ReactElement;

/**
 * The icon of an `icon` prop, for an app's own part that takes one: a shared icon by name at 16, or the app's own
 * element as it is, so its size stays.
 */
export function PartIcon({ icon }: { icon: IconSlot }) {
  return typeof icon === "string" ? <Icon name={icon} size={16} /> : icon;
}
