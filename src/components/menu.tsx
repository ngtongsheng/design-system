import { type KeyboardEvent, type Ref, useEffectEvent, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "../icons/icon.tsx";
import { type IconSlot, PartIcon } from "../icons/part-icon.tsx";
import { Stack } from "../layout/stack.tsx";
import { Button } from "./button.tsx";
import { nextRow } from "./menu-next-row.ts";
import { type MenuPlace, menuPlace } from "./menu-place.ts";
import "./menu.css";

export type MenuOption<Id extends string | number = string> = {
  id: Id;
  label: string;
  icon?: IconSlot;
  danger?: boolean;
  disabled?: boolean;
};

type MenuLookProps<Id extends string | number> = {
  /** Names the menu. A choice adds the chosen label to it. */
  label: string;
  options: readonly MenuOption<Id>[];
  /** The current choice. Without it the options are actions behind a More button. */
  value?: Id | undefined;
  tone?: "quiet" | "white" | "soft";
  size?: "small" | undefined;
  /** Fills the width it is given. */
  wide?: boolean;
  disabled?: boolean;
};

type MenuSurfaceProps<Id extends string | number> = MenuLookProps<Id> & {
  /** A picture of the open menu: it takes its room and cannot be used. */
  pinned?: boolean;
  opened?: boolean;
  place?: MenuPlace | undefined;
  root?: Ref<HTMLDivElement>;
  trigger?: Ref<HTMLButtonElement>;
  onPress?: () => void;
  onPick?: (id: Id) => void;
  onKeyDown?: (event: KeyboardEvent) => void;
};

/** The button and its list, without the behaviour. */
export function MenuSurface<Id extends string | number>({
  label,
  options,
  value,
  tone = "quiet",
  size,
  wide = false,
  disabled = false,
  pinned = false,
  opened = pinned,
  place,
  root,
  trigger,
  onPress,
  onPick,
  onKeyDown,
}: MenuSurfaceProps<Id>) {
  const choice = value !== undefined;
  const chosen = options.find(({ id }) => id === value);
  return (
    <div
      ref={root}
      className="ds-menu"
      data-small={size === "small" || undefined}
      data-side={place?.side}
      data-wide={wide || undefined}
      data-pinned={pinned || undefined}
      inert={pinned}
    >
      <Stack gap={8} align={wide ? "stretch" : "center"}>
        <Button
          ref={trigger}
          tone={tone}
          size={size}
          wide={wide}
          disabled={disabled}
          label={chosen?.label ?? label}
          aria-label={chosen && `${label}: ${chosen.label}`}
          icon={choice ? chosen?.icon : "more"}
          iconOnly={!choice}
          iconAfter={choice ? "chevron-down" : undefined}
          className={choice ? "ds-menu-choice" : undefined}
          aria-haspopup="menu"
          aria-expanded={opened}
          onClick={onPress}
        />
        {opened && (
          <Stack
            gap="menu-rows"
            role="menu"
            aria-label={label}
            // A press beside the rows keeps the focus, and so the keys, in the menu.
            tabIndex={-1}
            // In the top layer, where no scrolling parent cuts it off. Manual, because Menu decides what closes it.
            popover={pinned ? undefined : "manual"}
            className="ds-menu-list"
            style={place && { top: place.top, left: place.left, width: place.width }}
            onKeyDown={onKeyDown}
          >
            {options.map((option) => (
              <button
                key={option.id}
                type="button"
                {...(choice ? { role: "menuitemradio", "aria-checked": option.id === value } : { role: "menuitem" })}
                tabIndex={-1}
                disabled={option.disabled}
                className="ds-menu-item"
                data-danger={option.danger || undefined}
                onClick={() => onPick?.(option.id)}
              >
                <Stack as="span" direction="row" gap={8} align="center">
                  {option.icon && <PartIcon icon={option.icon} />}
                  <span className="ds-menu-item-name">{option.label}</span>
                  {option.id === value && <Icon name="tick" size={16} />}
                </Stack>
              </button>
            ))}
          </Stack>
        )}
      </Stack>
    </div>
  );
}

type MenuProps<Id extends string | number> = MenuLookProps<Id> & {
  /** Where the list stands under its button. It moves when the window would cut it off. */
  align?: "center" | "start";
  onPick: (id: Id) => void;
};

/** The box of the button without the motion of a hover or a press, which moves and scales it. */
function restingBox(button: HTMLElement) {
  // Only the button gives its row a height, and a scale keeps the middle.
  const { top, bottom } = (button.parentElement ?? button).getBoundingClientRect();
  const { left, right } = button.getBoundingClientRect();
  const middle = (left + right) / 2;
  const width = Number.parseFloat(getComputedStyle(button).width);
  return { top, bottom, left: middle - width / 2, right: middle + width / 2 };
}

/** With a `value` it is a choice, without one a list of actions. */
export function Menu<Id extends string | number>({ onPick, align = "center", wide = false, ...look }: MenuProps<Id>) {
  const [opened, setOpened] = useState(false);
  const [place, setPlace] = useState<MenuPlace>();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const list = root.current?.querySelector<HTMLElement>(".ds-menu-list");
    if (!opened || !list || !trigger.current) return;
    // Before the focus moves in: a list that is not shown cannot take it.
    list.togglePopover(true);
    const button = restingBox(trigger.current);
    const { clientWidth, clientHeight } = document.documentElement;
    setPlace(
      menuPlace(
        button,
        // Not its rectangle, which the opening motion moves.
        { width: wide ? button.right - button.left : list.offsetWidth, height: list.offsetHeight },
        { width: clientWidth, height: clientHeight },
        Number.parseFloat(getComputedStyle(list).getPropertyValue("--space-8")),
        align,
      ),
    );
  }, [opened, align, wide]);

  // The list has fixed coordinates, so it cannot follow its button.
  const closeOnScroll = useEffectEvent((event: Event) => {
    if (event.target instanceof Node && event.target.contains(trigger.current)) close();
  });
  const closeOnResize = useEffectEvent(() => close());

  useLayoutEffect(() => {
    if (!opened) return;
    const list = root.current?.querySelector<HTMLElement>(".ds-menu-list");
    const first =
      list?.querySelector<HTMLElement>('.ds-menu-item[aria-checked="true"]:enabled') ??
      list?.querySelector<HTMLElement>(".ds-menu-item:enabled") ??
      list;
    first?.focus({ preventScroll: true });
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpened(false);
    };
    const onScroll = (event: Event) => closeOnScroll(event);
    const onResize = () => closeOnResize();
    document.addEventListener("pointerdown", closeOutside);
    // A scroll does not bubble.
    document.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onResize);
    };
  }, [opened]);

  function close() {
    setOpened(false);
    trigger.current?.focus({ preventScroll: true });
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Tab") return setOpened(false);
    if (event.key === "Escape") {
      // Handled here, so a dialog around the menu stays open.
      event.preventDefault();
      return close();
    }
    const rows = [...event.currentTarget.querySelectorAll<HTMLButtonElement>(".ds-menu-item")];
    const from = rows.findIndex((row) => row.matches(":focus"));
    const next = nextRow(
      event.key,
      from,
      rows.map((row) => !row.disabled),
    );
    if (next === undefined) return;
    event.preventDefault();
    rows[next]?.focus();
  }

  return (
    <MenuSurface
      {...look}
      wide={wide}
      opened={opened}
      place={place}
      root={root}
      trigger={trigger}
      onPress={() => (opened ? close() : setOpened(true))}
      onPick={(id) => {
        // First, so a dialog the pick opens hands the focus back to this button.
        close();
        onPick(id);
      }}
      onKeyDown={onKeyDown}
    />
  );
}
