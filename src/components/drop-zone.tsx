import { Icon } from "../icons/icon.tsx";
import { Stack } from "../layout/stack.tsx";
import "./drop-zone.css";

type DropZoneProps = {
  title: string;
  /** A quieter line, such as the formats taken. */
  hint?: string;
  /** Files are held over it. The window reports that, not this part: Tauri takes the drag events. */
  over?: boolean;
  /** Taller, while nothing is chosen yet. */
  roomy?: boolean;
  onBrowse: () => void;
};

/** Where files are dropped, and a button that browses for them. */
export function DropZone({ title, hint, over = false, roomy = false, onBrowse }: DropZoneProps) {
  return (
    <button
      type="button"
      className="ds-drop-zone"
      data-over={over || undefined}
      data-roomy={roomy || undefined}
      onClick={onBrowse}
    >
      <Stack as="span" gap={8} align="center">
        <Icon name="upload" size={30} />
        <span className="ds-drop-zone-title">{title}</span>
        {hint && <span className="ds-drop-zone-hint">{hint}</span>}
      </Stack>
    </button>
  );
}
