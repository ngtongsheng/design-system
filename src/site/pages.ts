import type { ComponentType } from "react";
import { Accessibility } from "./pages/accessibility.tsx";
import { AppScreen } from "./pages/app-screen.tsx";
import { BlogVoice } from "./pages/blog-voice.tsx";
import { Colour } from "./pages/colour.tsx";
import { Icons } from "./pages/icons.tsx";
import { LogoSystem } from "./pages/logo-system.tsx";
import { Motion } from "./pages/motion.tsx";
import { Philosophy } from "./pages/philosophy.tsx";
import { ShapeAndDepth } from "./pages/shape.tsx";
import { Spacing } from "./pages/spacing.tsx";
import { States } from "./pages/states.tsx";
import { Typography } from "./pages/typography.tsx";
import { UiWriting } from "./pages/ui-writing.tsx";
import { WindowPage } from "./pages/window.tsx";
import { WindowSizes } from "./pages/window-sizes.tsx";
import { WritingAPost } from "./pages/writing-a-post.tsx";

export const sections = ["Foundations", "Apps", "Components", "Content"] as const;

type SitePage = {
  id: string;
  title: string;
  /** Absent for Philosophy, which the logo opens. */
  section?: (typeof sections)[number];
  Page: ComponentType;
};

export const pages: [SitePage, ...SitePage[]] = [
  { id: "philosophy", title: "Philosophy", Page: Philosophy },
  { id: "colour", title: "Colour", section: "Foundations", Page: Colour },
  { id: "type", title: "Typography", section: "Foundations", Page: Typography },
  { id: "space", title: "Spacing and layout", section: "Foundations", Page: Spacing },
  { id: "shape", title: "Shape and depth", section: "Foundations", Page: ShapeAndDepth },
  { id: "motion", title: "Motion", section: "Foundations", Page: Motion },
  { id: "icons", title: "Icons", section: "Foundations", Page: Icons },
  { id: "accessibility", title: "Accessibility", section: "Foundations", Page: Accessibility },
  { id: "window", title: "Window", section: "Apps", Page: WindowPage },
  { id: "sizes", title: "Window sizes", section: "Apps", Page: WindowSizes },
  { id: "logo", title: "Logo system", section: "Apps", Page: LogoSystem },
  { id: "screen", title: "App screen", section: "Apps", Page: AppScreen },
  { id: "states", title: "Empty, loading, error", section: "Apps", Page: States },
  { id: "ui-writing", title: "UI writing", section: "Content", Page: UiWriting },
  { id: "voice", title: "Blog voice", section: "Content", Page: BlogVoice },
  { id: "shape-of-post", title: "Writing a post", section: "Content", Page: WritingAPost },
];
