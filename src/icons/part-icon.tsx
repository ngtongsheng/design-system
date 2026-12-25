import type { ReactElement } from "react";
import { Icon, type IconName } from "./icon.tsx";

/** A shared icon by name, or an app's own element, drawn at 16 with `Drawing`. */
export type IconSlot = IconName | ReactElement;

export function PartIcon({ icon }: { icon: IconSlot }) {
  return typeof icon === "string" ? <Icon name={icon} size={16} /> : icon;
}
