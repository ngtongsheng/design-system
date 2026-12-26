# Decisions
Newest last: `## YYYY-MM-DD · Title`, what was decided, `Why:`, and if useful `Rejected:` or `Replaced by:`.

## 2026-12-25 · Three exceptions to the 8, 16 and 24 gaps
The approved mockup's tighter gaps stay in three places: loading dots (6px on a button with a label; 4px on an icon
button, in a text field and in a segment), the buttons of a segmented control (4px), and the rows of a menu (4px). Each
is a named token and a named gap of `Stack`. A later design check must allow these and no other. The gap between a
slider's name row and its bar stays 8px.

Why: the owner chose these three; at 8px the parts read looser than the approved mockup.

## 2026-12-25 · Owner look: go
go. The owner saw the live site and approved it. Card padding stays 16 (the mockup has 20), popup motion follows the
mockup, and the blog guide bans work numbers from the day job only.

Why: the owner approves GUI work before component work starts.

## 2026-12-25 · Library classes start with ds-
Every class of the library starts with `ds-`, `stack` and `grid` too. An app's own parts keep `ui-`.

Why: an app has its own `.card` and `.ui-button` while it moves to the library.
Rejected: no prefix, `ui-`, CSS modules.

## 2026-12-25 · Prop words follow the app standard
Parts use the words of the app standard of `project-template`: `tone`, `size`, `hint`, `on` and `onFlip`, `options`,
`value` and `onPick`, `onClose`. Two are the site's own: `Button` takes `label` and `iconOnly`, and `hue` names the colour
of a card or dialog.

Why: apps already use these words, so moving to the library is mostly an import change.
Rejected: the specimen's own words, a second part for icon buttons.

## 2026-12-25 · AppShell does not import Tauri
The app passes `windowActions`. Without them there are no window buttons and no drag places.

Why: the same frame must run in a browser.
Rejected: Tauri as a peer dependency.

## 2026-12-25 · What check-design adds to the template's check
`check-design` starts from the design check of `project-template` and adds rules for an app that uses the library:
margins other than `0` and `auto`, and a `gap` written by hand, are findings; the named gaps of the three exceptions
belong to library parts; selectors on `ds-` classes are findings; tokens of the library count as declared, and no list
of tokens is required. It takes the `src` folder, prints to stdout and exits 0, 1 or 2. The template's check and app
standard do not change until an app uses the library.

Why: space between things has one source, and an app cannot restyle a shared part.

## 2026-12-25 · A menu opens in the browser's top layer
The open list of `Menu` is a manual popover with fixed coordinates from its button. It closes when a parent of the
button scrolls or the window changes size. A list with no room above or below stays inside the window, may cover its
button and scrolls if it is taller than the window.

Why: a parent that scrolls cut the list off, and the body of `AppShell` scrolls in every app.
Rejected: a rule of no menu near an edge.

## 2026-12-25 · A hue is always light
A hued ground, a notice and a badge set `color-scheme: light`, so everything on them takes its light value. The library
itself stays light only.

Why: an app with dark values would otherwise put a dark ground under the dark text of a hue.
Rejected: dark values in the library.

## 2026-12-25 · A wide dialog, and a dialog that scrolls
`Dialog` takes `size="wide"` for long content: at most 620. A dialog of any size stays 24 inside the top and bottom of
the window; its children scroll, and the title and the answers stay.

Why: an app lists hundreds of rows in a dialog.
Rejected: a part of its own in the app.

## 2026-12-26 · Message, for more than one line
`Message` is a hued card with an optional title, lines and small white buttons: waiting is yellow, done green, failed
coral. Lines wrap anywhere, are about 70 characters wide and scroll above 150px. A failed one is an `alert`, the others
are a `status`. `Notice` stays the part for one line.

Why: three apps built this card themselves.
Rejected: a second line in `Notice`.

## 2026-12-26 · Headings in AppShell and Card
The name in `AppShell` is the `h1`, and the screens of an app start at `h2`. With `onHome` the `h1` holds the button.
The title of a `Card` is an `h2`, or an `h3` with `titleLevel={3}`. In a card that is one button it stays a `b`. The
looks do not change.

Why: a screen reader moves by headings, and a button holds no heading.
Rejected: a free level on both.

## 2026-12-26 · A danger tone for Notice
`Notice` takes `tone="danger"`: `--danger` ground, `--on-danger` text, announced as an `alert`. It is for harm
that cannot be undone, and it alone may sit on a hue.

Why: the owner asked for it for one app, ahead of the two-app rule.
Rejected: a colour of the app's own.

## 2026-12-26 · Window buttons stand on the left on a Mac
`windowActions.side` is `"left"` or `"right"`. Left out: left on a Mac, right elsewhere. The left order is close,
minimise, maximise. This replaces the rule of `docs/architecture.md` that had them at the right on every OS.

Why: the owner wants the app's own buttons where a Mac has them.
Rejected: the app deciding every time.

## 2026-12-26 · A slider is as high as its bar
`Slider` takes 8 (small 4) of room. The knob reaches 6 (small 5) past the bar and takes none. `AppShell` and `Dialog` keep
8 above and below what they scroll, so the knob is not cut.

Why: a gap of 8 above a slider looked like 14.
Rejected: a smaller gap in the apps.

## 2026-12-26 · A switch on a hue takes the shade of its card
On a `data-hue` ground, off is the deep shade, and disabled the soft shade with a deep knob. On stays black. On white, also
a white panel inside a hue, off stays grey. An unknown state is `disabled`.

Why: a grey off switch looks bad on a hue.
Rejected: a `tone` prop.

## 2026-12-26 · Lists and popups take the scale of their button
`Menu` and `Popup` stand in the top layer, which ignores a scaled parent. Each measures the scale of its button's parent and
draws itself at that scale.

Why: an app may draw its whole window as one scaled picture.
Rejected: a portal target per app.

## 2026-12-26 · ScrollArea draws the bar, the browser scrolls
`ScrollArea` hides the native bar and lays a thin one over the content, shown when needed. Scrolling stays native, so wheel,
trackpad and keys work as before. `AppShell`, `Dialog`, `Message`, `Menu` and `Popup` use it inside. A dialog in a window
too low for its title and answers alone still shows the browser's bar.

Why: a bar that takes room shifts the content.
Rejected: a scroll library, Tauri's `fluentOverlay` (Windows only), CSS alone.

## 2026-12-26 · A click outside closes a dialog
`Dialog` calls `onClose` on a press and click that both land on the backdrop. `closesOutside={false}` stops the click,
for example once closing would lose a change; `locked` stops it and Escape.

Why: the safe answer should not need the keyboard or a button.
Rejected: closing on the click alone, which a drag from inside also ends in.

## 2026-12-26 · A popup can stand by another element
`Popup` takes `placeBy`, such as the bar around its anchor. Above and below come from it, across still from the anchor.

Why: a popup by a button in a bar covered the bar.

## 2026-12-26 · PictureCard: no border when selected
A square picture over its caption. Selected puts a neutral ground behind the caption and draws no border. The library
owns the card.

Why: apps may not style `ds-` classes.
Rejected: restyling in the app.

## 2026-12-26 · ScrollArea keeps room for a focus ring
The view of `ScrollArea` reaches `--focus-room` past the area on every side and pads its content by the same, so a ring at
the edge is whole and the content stays in its place. `AppShell`, `Dialog`, `Menu` and `Popup` pad their view themselves
and set `--scroll-room: 0px`. The negative margin is the only one `check-design` allows in the library. An area flush with
the edge of a parent that scrolls itself, such as the bare page, makes that parent scroll by 4px: put it in `AppShell`.
`keepBar` keeps the bar shown while there is more than fits. The thumb has a thin edge in the colour of the surface.

Why: apps drew their rings inward, a cut-off end gave no sign that it scrolls, and a light thumb was faint on a hue.
Rejected: padding in every app, which shifts the content; `contain: layout`, which would hold an app's fixed parts.

## 2026-12-26 · AppShell requires a logo
`logo` is no longer optional. The bar of every app starts with its logo and name, after a Mac's window buttons.

Why: apps left it out, and the bar then differed from app to app.
Rejected: a default logo of the library.

## 2026-12-26 · check-design reports a copied name
A component that an app exports from `src/design/` may not take the name of a library component. The names are read from
`src/index.ts`, so a new part is covered without a second list. Types, hooks and re-exports of the library pass.

Why: a copy reads as the shared part and drifts from it.
Rejected: comparing looks or props; a list written by hand.

## 2026-12-26 · EmptyArea, SettingRow and PathField are shared
`EmptyArea`, `SettingRow` and `PathField` join the library. `Button` takes `round`, `ProgressBar` the tones `waiting` and
`idle`, `Paragraph` `tone` and `keepLines`, and `Card` a `label`.

Why: apps need them and may not restyle `ds-` classes.
Rejected: a copy in each app.
