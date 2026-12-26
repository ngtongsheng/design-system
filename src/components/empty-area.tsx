import type { ReactNode } from "react";
import { Icon } from "../icons/icon.tsx";
import type { IconSlot } from "../icons/part-icon.tsx";
import { Stack } from "../layout/stack.tsx";
import "./empty-area.css";
import "./hue.css";

type EmptyAreaProps = {
  title: string;
  /** A quieter line under the title. */
  hint?: string;
  /** A shared icon by name, or an app's own element drawn at 36. It stands on a tile. */
  icon?: IconSlot;
} & (
  | {
      /** Makes the whole area one button. It then holds no other control. */
      onClick: () => void;
      /** Names the button, when what a press does is not what it says. */
      label?: string;
      action?: never;
    }
  | {
      onClick?: never;
      label?: never;
      /** The way on, such as a button. */
      action?: ReactNode;
    }
);

/** Where there is nothing: it fills the room it is given and stands in its middle. */
export function EmptyArea({ title, hint, icon, action, onClick, label }: EmptyAreaProps) {
  const inner = onClick ? "span" : "div";
  const content = (
    <Stack as={inner} gap={16} align="center">
      {icon && (
        <span className="ds-empty-area-mark">{typeof icon === "string" ? <Icon name={icon} size={36} /> : icon}</span>
      )}
      <Stack as={inner} gap={8} align="center">
        <b className="ds-empty-area-title">{title}</b>
        {hint && <span className="ds-empty-area-hint">{hint}</span>}
        {action}
      </Stack>
    </Stack>
  );
  if (onClick) {
    return (
      <button type="button" className="ds-empty-area" aria-label={label} onClick={onClick}>
        {content}
      </button>
    );
  }
  return <div className="ds-empty-area">{content}</div>;
}
