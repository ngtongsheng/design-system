import { Icon } from "../icons/icon.tsx";
import { Stack } from "../layout/stack.tsx";
import "./path-field.css";
import "./hue.css";

type PathFieldProps = {
  /** The path, or what it stands for. A long one ends in an ellipsis. */
  text: string;
  /** Shown on hover instead of the text, such as the full path. */
  tooltip?: string;
  /** The word at the right: what a press does. */
  action?: string;
  disabled?: boolean;
  onBrowse: () => void;
};

/** A folder or file, such as where songs go, as one button that picks another. */
export function PathField({ text, tooltip, action = "Browse", disabled, onBrowse }: PathFieldProps) {
  return (
    <button type="button" className="ds-path-field" title={tooltip ?? text} disabled={disabled} onClick={onBrowse}>
      <Stack as="span" direction="row" gap={8} align="center">
        <Icon name="folder" size={20} />
        <span className="ds-path-field-text">{text}</span>
        <span>{action}</span>
      </Stack>
    </button>
  );
}
