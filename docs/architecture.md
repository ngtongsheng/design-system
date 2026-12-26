# Architecture

## Overview
A shared library that apps install from this repo as source, and a static Vite site that documents it.

## Parts
- `src/tokens/`: `tokens.css` holds every shared value, `base.css` the font and page defaults. `docs/token-map.md` lists what each app token becomes.
- `src/layout/`: `Stack` and `Grid`, the only source of space between things (gap 8, 16 or 24, plus the named exceptions in `docs/decisions.md`). `AppShell` is the frame of every app: bar, optional side, body. It fills the window and only side and body scroll. `ScrollArea` scrolls them, the children of `Dialog`, the lines of `Message`, the list of `Menu` and `Popup`.
- `src/components/`: the shared parts, one exported component per file with its CSS beside it. Every class starts with `ds-`, so it cannot clash with a class of an app.
- `src/icons/`: `Icon` draws a shared icon by name; `Drawing` draws any path the same way, for an icon only one app needs.
- `src/index.ts`: what an app imports by package name. `package.json` also exports `tokens.css` and `base.css`. A part that needs a style or keyframes imports the CSS itself, because apps drop modules they do not use.
- `check-design/`, `bin/check-design.mjs`: the command `check-design <src>` that an app runs on its own source. `read-source.mjs` reads a file, one file per kind of rule finds things in it, `check-app.mjs` and `check-library.mjs` say which rules hold where. For an app, `copies.mjs` reads the library's component names from `src/index.ts` and reports a part in `src/design/` that takes one. Plain `.mjs`, because Node does not strip types inside `node_modules`. `pnpm check:design` runs it on this repo with `--library`.
- `test/fixtures/app/`, `scripts/smoke.sh`: a small app that uses every export, and the script that installs it in a temp folder (with a pack of this checkout or a given spec), then type checks, tests, builds and runs `check-design`. It needs the network, so it is not part of `scripts/check.sh`, and the tests of this repo leave the folder out.
- `src/site/`: the documentation site, built from the library by relative path. Entry: `index.html`. `app.tsx` is the shell, `pages.ts` the page list, one file per page in `pages/` and, for the shared components, in `components/`; the URL hash picks the page. `components/parts/` holds the specimen layout those pages use.
- `.github/workflows/pages.yml`: a push to `main` builds the site and publishes it to GitHub Pages under `/design-system/`.

## Window of an app
`AppShell` does not import Tauri. The app passes `windowActions`; without them there are no window buttons and no drag places, so the same shell runs in a browser.
- Buttons: `windowActions.side`, left out: on the left on a Mac (close, minimise, maximise), at the right elsewhere and on an unknown system (minimise, maximise, close). The page has them in the order they are seen. On the left the bar is buttons, 16, logo and name, and the tools still end at its right edge. An app may pass no `windowActions` on a Mac and keep the system's title bar. Under 480 wide, tools with a labelled button take a second row.
- Drag: the bar has `data-tauri-drag-region="deep"`, which drags from everything in it except controls. The edge and the space between the parts have the empty value, which drags only from the element itself. Side and body have none, so a card never drags the window. A dialog belongs in the body: opened inside the bar, a press on its text would drag.

## Data and files
None. The site is static.
