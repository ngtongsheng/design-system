const paths = {
  minimise: "M5 12h14",
  maximise: "M7 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
  close: "M6 6l12 12M18 6L6 18",
  back: "M19 12H5M11 6l-6 6 6 6",
  "chevron-down": "M7 10l5 5 5-5",
  "chevron-right": "M9 6l6 6-6 6",
  search: "M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0M15.5 15.5 20 20",
  settings:
    "M18.92 10.02L21.45 10.33L21.45 13.67L18.92 13.98L18.30 15.49L19.86 17.51L17.51 19.86L15.49 18.30L13.98 18.92L13.67 21.45L10.33 21.45L10.02 18.92L8.51 18.30L6.49 19.86L4.14 17.51L5.70 15.49L5.08 13.98L2.55 13.67L2.55 10.33L5.08 10.02L5.70 8.51L4.14 6.49L6.49 4.14L8.51 5.70L10.02 5.08L10.33 2.55L13.67 2.55L13.98 5.08L15.49 5.70L17.51 4.14L19.86 6.49L18.30 8.51zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  list: "M4 7h16M4 12h16M4 17h16",
  grid: "M5 4h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM15 4h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM5 14h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM15 14h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z",
  more: "M4 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0M11 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0M18 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0",
  info: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 11v5M12 8h.01",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  edit: "M4 20l1-4L16 5l3 3L8 19zM14 7l3 3",
  trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
  upload: "M12 16V4M7 9l5-5 5 5M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2",
  download: "M12 4v11M7 11l5 5 5-5M5 20h14",
  undo: "M9 7L4 12l5 5M4 12h10a6 6 0 0 1 6 6",
  redo: "M15 7l5 5-5 5M20 12H10a6 6 0 0 0-6 6",
  tick: "M5 12.5l4.5 4.5L19 7.5",
  play: "M8 5l11 7-11 7z",
  pause: "M7 5h4v14H7zM13 5h4v14h-4z",
  copy: "M9 9h11v11H9zM5 15V4h11",
  clock: "M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16M12 8v4l3 2",
  warning: "M12 4l9 16H3zM12 10v4M12 17v.5",
};

export type IconName = keyof typeof paths;

/** Only play and pause are filled; every other drawing is a 2px line. */
const filled: IconName[] = ["play", "pause"];

export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  const solid = filled.includes(name);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={solid ? "currentColor" : "none"}
      stroke={solid ? "none" : "currentColor"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
