# design-system

Design tokens, React primitives, a design check and a blog guide shared by my apps. Plain CSS with tokens, light only.
The library ships as source: there is no npm package, and the library has no build step of its own.

## Install
```sh
pnpm add github:ngtongsheng/design-system#v<x.y.z>
```
`v<x.y.z>` is a release tag of this repo.

## Use
Import the base styles once, where the app starts. They bring the tokens, the font and the page defaults the parts
count on:

```ts
import "@ngtongsheng/design-system/base.css";
```

A stylesheet then uses the custom properties instead of raw values. All of them are in
[`src/tokens/tokens.css`](src/tokens/tokens.css), also exported on its own as
`@ngtongsheng/design-system/tokens.css`.

`AppShell` frames the app: a bar, an optional side and the body. A Tauri app passes `windowActions`, which adds the
window buttons and the places that drag the window. Leave it out in a browser. The buttons stand on the left on a Mac
and on the right elsewhere; `side` in `windowActions` says otherwise.

```tsx
import { AppShell, Button, Card, Icon, Stack, type WindowActions } from "@ngtongsheng/design-system";
import { getCurrentWindow } from "@tauri-apps/api/window";

const windowActions: WindowActions = {
  minimise: () => getCurrentWindow().minimize(),
  maximise: () => getCurrentWindow().toggleMaximize(),
  close: () => getCurrentWindow().close(),
};

export function App() {
  return (
    <AppShell name="Seed shelf" logo={<Icon name="grid" />}
      windowActions={windowActions} tools={<Button label="New packet" icon="plus" size="small" />}>
      <Stack gap={24}>
        <Card title="Lantern beans" hint="Sown 3 March">
          The body is the app's own.
        </Card>
      </Stack>
    </AppShell>
  );
}
```

The Tauri window then needs `"decorations": false` and four permissions: `core:window:allow-close`,
`core:window:allow-minimize`, `core:window:allow-toggle-maximize` and `core:window:allow-start-dragging`. Put a
`Dialog` in the body: in the bar, a press on its text drags the window.

`Dialog` calls `onClose` on Escape and on a press and click outside it; `locked` stops both and `closesOutside={false}`
the click only.

`Slider` takes the room of its bar; the knob reaches past it. `LabelledSlider` adds the name and the value above, and
with `onTextPress` the value is a button. With `onStep` an arrow key calls it and the app moves the value.

On a `data-hue` ground, a `Switch` that is off or disabled and a `Button` or `Menu` with `tone="soft"` take shades of
that hue. A `Menu` shows the icon of the chosen option in its button.

`Popup` is a small window by the button that opened it, its `anchor`. The app renders it while it is open and stops in
`onClose`, which Escape and a press outside call. A press on the anchor or on something marked `data-keeps-popup`
leaves it open. With `placeBy`, such as the bar around
the anchor, it stands above or below that element and stays in line with the anchor. In a view that the app draws scaled, `Popup` and `Menu` take the scale of their button.

`Stepper` is a value between minus and plus. With `read` and `step` the value is a field: Enter sends it or keeps a bad
text with its error, leaving drops a bad text, Escape restores and the arrow keys step. Without them it takes `onStep`
and only the buttons step. `useTyping` puts the same rules on an app's own field.

`Heading` takes `level`, its place in the outline, and `size`, its look. `DropZone` is a button that browses; it takes no
drag events, so the app passes `over` from what the window reports. `Paragraph` is a sentence or two, and `Figure` the
one number of a card, with its unit or fact. `tone="soft"` makes a `Paragraph` a quieter note and `keepLines` keeps the
line breaks of its text.

`Notice` says one line. `Message` is for what one line does not say: a title, several lines and small white buttons.

`ScrollArea` scrolls what does not fit, under a thin bar that lies over the content; its `ref` is the element that scrolls.
`keepBar` keeps the bar shown while there is more than fits, where a cut-off end does not show that it scrolls.

`AppShell` needs a `logo`. A `round` `Button` is a pill at the normal size, mostly with `iconOnly`.

`EmptyArea` stands where there is nothing yet, with a `title` and, if wanted, a `hint` and an `icon`. Its way on is an
`action`, or `onClick` makes the whole area one button, which `label` can name. `SettingRow` is a setting: its name at
the left, with `info` beside it, and its control at the right. `PathField` shows a folder or file as one button that
calls `onBrowse`; `action` is its word and `tooltip` the full path.

A `ProgressBar` that stands still takes the tone `waiting` or `idle`. A `Card` without a title takes a `label` as its
name.

A `className` on `Card` places and sizes it, such as its span in a grid. It never changes the look.

`PictureCard` is a square picture, flush to the edge, over its caption. It is an option: the app gives the `listbox`
around it, the roving `tabIndex` and the keys. `selected` puts a neutral ground behind the caption.

`Grid` takes `min`, the smallest column width, or `columns`, a number of equal columns.

Space between things comes from the `gap` of `Stack` and `Grid` (8, 16 or 24), not from margins. Every part and its
props are exported by [`src/index.ts`](src/index.ts); the types are the reference.

## App settings
The library ships as TSX source, so the app compiles it. It needs React 19.3 and, in the app's `tsconfig`:

| Setting | Value |
|---|---|
| `jsx` | `"react-jsx"` |
| `moduleResolution` | `"bundler"` |
| `allowImportingTsExtensions` | `true`, which also needs `noEmit` |
| `types` | includes `"vite/client"`, for the CSS imports |

Vite and Vitest need no setting. An app whose content security policy allows no `data:` URLs sets
`build.assetsInlineLimit: 0`. A small app with all of this is in [`test/fixtures/app`](test/fixtures/app).

## Check the app
```sh
pnpm exec check-design src
```
It expects the app's own parts in `src/design/`, each with a CSS file and `ui-` classes, and its own values in
`src/design/tokens.css`. It reports, by file and line:

- margins other than `0` and `auto`, and a `gap` written by hand
- colours outside `tokens.css`; in screens also fonts, sizes and plain form controls
- selectors on the library's `ds-` classes, and tokens that nothing declares
- a component exported from `src/design/` with the name of a library component: use the library's part, or rename yours
  when it does another job

There are no ignore comments: a value that is needed becomes a token. It exits 0 with nothing found, 1 with findings
and 2 for a wrong call.

## Own icons
An icon only one app needs stays in that app. `Drawing` draws its path like the shared ones, and every `icon` prop
takes the element:

```tsx
const sprout = <Drawing path="M12 21v-9M12 12C12 8 9 6 4 6c0 4 3 6 8 6" size={16} />;

<Button label="Sow" icon={sprout} />;
```

An app's own part that takes such an icon draws it with `PartIcon`: a shared icon by name, or the element as it is.

## Contributing
- A shared component is used by two or more apps. A part that only one app uses stays in that app.
- It ships with every state on the site.
- Its page reads like the others: same sections, same order.

## Development
`mise install`, then `pnpm install`.

| Command | Does |
|---|---|
| `pnpm dev` | Runs the site locally |
| `pnpm build` | Type checks and builds the site |
| `pnpm check` | Lint and format check |
| `pnpm typecheck` | Type check |
| `pnpm test` | Tests |
| `bash scripts/smoke.sh [spec]` | Installs the library in a clean app and checks it there. Needs the network |

`bash scripts/check.sh` runs all checks.
