import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "../icons/icon.tsx";
import { Stack } from "../layout/stack.tsx";
import { Button } from "./button.tsx";
import "./menu.css";

export type MenuItem = { name: string; icon?: IconName; danger?: boolean };

type MenuProps = {
  items: MenuItem[];
  /** The current choice. Without it the items are actions behind a More button. */
  defaultChosen?: string;
  tone?: "quiet" | "white";
  small?: boolean;
  align?: "center" | "start";
  wide?: boolean;
  disabled?: boolean;
  /** A picture of the open menu: it takes its room and cannot be used. */
  pinned?: boolean;
};

export function Menu({
  items,
  defaultChosen,
  tone = "quiet",
  small = false,
  align = "center",
  wide = false,
  disabled = false,
  pinned = false,
}: MenuProps) {
  const [chosen, setChosen] = useState(defaultChosen);
  const [opened, setOpened] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const open = opened || pinned;

  useEffect(() => {
    if (!opened) return;
    const items = [...(root.current?.querySelectorAll<HTMLElement>(".ds-menu-item") ?? [])];
    const current = items.find((item) => item.ariaChecked === "true") ?? items[0];
    current?.focus({ preventScroll: true });
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpened(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [opened]);

  function close() {
    setOpened(false);
    trigger.current?.focus({ preventScroll: true });
  }

  function choose(name: string) {
    if (chosen !== undefined) setChosen(name);
    close();
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") return close();
    if (event.key === "Tab") return setOpened(false);
    const buttons = [...event.currentTarget.querySelectorAll("button")];
    const at = buttons.findIndex((button) => button.matches(":focus"));
    const next = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: -1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    buttons.at(next % buttons.length)?.focus();
  }

  return (
    <div
      ref={root}
      className="ds-menu"
      data-small={small || undefined}
      data-align={align}
      data-wide={wide || undefined}
      data-pinned={pinned || undefined}
      inert={pinned}
    >
      <Stack gap={8} align={wide ? "stretch" : "center"}>
        <Button
          ref={trigger}
          tone={tone}
          size={small ? "small" : undefined}
          wide={wide}
          disabled={disabled}
          label={chosen ?? "More"}
          icon={chosen === undefined ? "more" : undefined}
          iconOnly={chosen === undefined}
          iconAfter={chosen === undefined ? undefined : "chevron-down"}
          className={chosen === undefined ? undefined : "ds-menu-choice"}
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpened(!opened)}
        />
        {open && (
          <Stack gap="menu-rows" role="menu" className="ds-menu-list" onKeyDown={onKeyDown}>
            {items.map(({ name, icon, danger }) => (
              <button
                key={name}
                type="button"
                {...(chosen === undefined
                  ? { role: "menuitem" }
                  : { role: "menuitemradio", "aria-checked": name === chosen })}
                tabIndex={-1}
                className="ds-menu-item"
                data-danger={danger || undefined}
                onClick={() => choose(name)}
              >
                <Stack as="span" direction="row" gap={8} align="center">
                  {icon && <Icon name={icon} size={16} />}
                  <span className="ds-menu-item-name">{name}</span>
                  {name === chosen && <Icon name="tick" size={16} />}
                </Stack>
              </button>
            ))}
          </Stack>
        )}
      </Stack>
    </div>
  );
}
