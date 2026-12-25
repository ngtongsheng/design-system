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
