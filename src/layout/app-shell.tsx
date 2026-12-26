import type { ReactElement, ReactNode } from "react";
import { Button } from "../components/button.tsx";
import { ScrollArea } from "./scroll-area.tsx";
import { Stack } from "./stack.tsx";
import { type WindowSide, windowSide } from "./window-side.ts";
import "./app-shell.css";

// In the order they are seen, so that Tab goes from left to right.
const actionsBySide = {
  left: ["close", "minimise", "maximise"],
  right: ["minimise", "maximise", "close"],
} as const;
const english = { minimise: "Minimise", maximise: "Maximise", close: "Close" };

type WindowAction = (typeof actionsBySide)[WindowSide][number];

export type WindowActions = Record<WindowAction, () => void> & {
  /** For an app in another language. */
  labels?: Record<WindowAction, string>;
  /** Left out: left on a Mac, right elsewhere. */
  side?: WindowSide | undefined;
};

type AppShellProps = {
  /** The `h1` of the app. Its screens start at `h2`. */
  name: string;
  logo?: ReactElement;
  /** Makes the logo and the name one button. */
  onHome?: () => void;
  /** The app's own controls in the bar. They end at the window buttons, or fill the bar if one of them grows. */
  tools?: ReactNode;
  /** The app's own `nav` or list. */
  side?: ReactNode;
  /** Only for an app that draws its own window: adds the window buttons and the places that drag it. */
  windowActions?: WindowActions;
  /** The shell is as high as the window, unless a class here says otherwise. */
  className?: string;
  children: ReactNode;
};

export function AppShell({ name, logo, onHome, tools, side, windowActions, className, children }: AppShellProps) {
  // Tauri reads the attribute. "deep" drags from everything but controls, an empty value from the element alone.
  const dragBar = windowActions && "deep";
  const dragSelf = windowActions && "";
  const buttonsSide = windowActions && (windowActions.side ?? windowSide(globalThis.navigator?.platform ?? ""));

  const windowButtons = windowActions && buttonsSide && (
    <Stack direction="row" gap={8} className="ds-app-shell-window">
      {actionsBySide[buttonsSide].map((action) => (
        <Button
          key={action}
          label={(windowActions.labels ?? english)[action]}
          icon={action}
          iconOnly
          size="small"
          tone="quiet"
          onClick={() => windowActions[action]()}
        />
      ))}
    </Stack>
  );

  return (
    <div className={className ? `ds-app-shell ${className}` : "ds-app-shell"}>
      <Stack gap={8} className="ds-app-shell-frame" data-tauri-drag-region={dragSelf}>
        <Stack
          as="header"
          direction="row"
          gap={buttonsSide === "left" ? 16 : 8}
          align="center"
          className="ds-app-shell-bar"
          data-window-side={buttonsSide}
          data-tauri-drag-region={dragBar}
        >
          {buttonsSide === "left" && windowButtons}
          {onHome ? (
            <h1 className="ds-app-shell-brand ds-app-shell-heading">
              <button type="button" className="ds-app-shell-home" onClick={onHome}>
                <Stack as="span" direction="row" gap={8} align="center">
                  {logo}
                  <span className="ds-app-shell-name">{name}</span>
                </Stack>
              </button>
            </h1>
          ) : (
            <Stack direction="row" gap={8} align="center" className="ds-app-shell-brand">
              {logo}
              <h1 className="ds-app-shell-heading ds-app-shell-name">{name}</h1>
            </Stack>
          )}
          {tools && (
            <Stack direction="row" gap={8} align="center" className="ds-app-shell-tools">
              {tools}
            </Stack>
          )}
          {buttonsSide === "right" && windowButtons}
        </Stack>
        <Stack direction="row" gap={8} className="ds-app-shell-main" data-tauri-drag-region={dragSelf}>
          {side && <ScrollArea className="ds-app-shell-side">{side}</ScrollArea>}
          <ScrollArea as="main" className="ds-app-shell-body">
            {children}
          </ScrollArea>
        </Stack>
      </Stack>
    </div>
  );
}
