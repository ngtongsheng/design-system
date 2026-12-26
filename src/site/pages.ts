import type { ComponentType } from "react";
import { BadgePage } from "./components/badge.tsx";
import { ButtonPage } from "./components/button.tsx";
import { CardPage } from "./components/card.tsx";
import { DialogPage } from "./components/dialog.tsx";
import { DropZonePage } from "./components/drop-zone.tsx";
import { EmptyAreaPage } from "./components/empty-area.tsx";
import { FigurePage } from "./components/figure.tsx";
import { HeadingPage } from "./components/heading.tsx";
import { LabelledSliderPage } from "./components/labelled-slider.tsx";
import { MenuPage } from "./components/menu.tsx";
import { MessagePage } from "./components/message.tsx";
import { NoticePage } from "./components/notice.tsx";
import { ParagraphPage } from "./components/paragraph.tsx";
import { PathFieldPage } from "./components/path-field.tsx";
import { PictureCardPage } from "./components/picture-card.tsx";
import { PopupPage } from "./components/popup.tsx";
import { ProgressBarPage } from "./components/progress-bar.tsx";
import { SegmentsPage } from "./components/segments.tsx";
import { SettingRowPage } from "./components/setting-row.tsx";
import { SliderPage } from "./components/slider.tsx";
import { StepperPage } from "./components/stepper.tsx";
import { SwitchPage } from "./components/switch.tsx";
import { TextFieldPage } from "./components/text-field.tsx";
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
  { id: "button", title: "Button", section: "Components", Page: ButtonPage },
  { id: "text-field", title: "Text field", section: "Components", Page: TextFieldPage },
  { id: "switch", title: "Switch", section: "Components", Page: SwitchPage },
  { id: "segments", title: "Segments", section: "Components", Page: SegmentsPage },
  { id: "slider", title: "Slider", section: "Components", Page: SliderPage },
  { id: "labelled-slider", title: "Labelled slider", section: "Components", Page: LabelledSliderPage },
  { id: "stepper", title: "Stepper", section: "Components", Page: StepperPage },
  { id: "path-field", title: "Path field", section: "Components", Page: PathFieldPage },
  { id: "setting-row", title: "Setting row", section: "Components", Page: SettingRowPage },
  { id: "drop-zone", title: "Drop zone", section: "Components", Page: DropZonePage },
  { id: "heading", title: "Heading", section: "Components", Page: HeadingPage },
  { id: "paragraph", title: "Paragraph", section: "Components", Page: ParagraphPage },
  { id: "figure", title: "Figure", section: "Components", Page: FigurePage },
  { id: "badge", title: "Badge", section: "Components", Page: BadgePage },
  { id: "progress-bar", title: "Progress bar", section: "Components", Page: ProgressBarPage },
  { id: "card", title: "Card", section: "Components", Page: CardPage },
  { id: "picture-card", title: "Picture card", section: "Components", Page: PictureCardPage },
  { id: "dialog", title: "Dialog", section: "Components", Page: DialogPage },
  { id: "menu", title: "Menu", section: "Components", Page: MenuPage },
  { id: "popup", title: "Popup", section: "Components", Page: PopupPage },
  { id: "empty-area", title: "Empty area", section: "Components", Page: EmptyAreaPage },
  { id: "notice", title: "Notice", section: "Components", Page: NoticePage },
  { id: "message", title: "Message", section: "Components", Page: MessagePage },
  { id: "ui-writing", title: "UI writing", section: "Content", Page: UiWriting },
  { id: "voice", title: "Blog voice", section: "Content", Page: BlogVoice },
  { id: "shape-of-post", title: "Writing a post", section: "Content", Page: WritingAPost },
];
