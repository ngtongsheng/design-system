# Architecture

## Overview
A shared library that apps install from this repo as source, and a static Vite site that documents it.

## Parts
- `src/tokens/`: `tokens.css` holds every shared value, `base.css` the font and page defaults. `docs/token-map.md` lists what each app token becomes.
- `src/layout/`: `Stack` and `Grid`, the only source of space between things (gap 8, 16 or 24, plus the named exceptions in `docs/decisions.md`).
- `src/components/`: the shared parts, one exported component per file with its CSS beside it. Every class starts with `ds-`, so it cannot clash with a class of an app.
- `src/icons/`: `Icon` draws a shared icon by name; `Drawing` draws any path the same way, for an icon only one app needs.
- `src/index.ts`: what an app imports by package name. `package.json` also exports `tokens.css` and `base.css`. A part that needs a style or keyframes imports the CSS itself, because apps drop modules they do not use.
- `src/site/`: the documentation site, built from the library by relative path. Entry: `index.html`. `app.tsx` is the shell, `pages.ts` the page list, one file per page in `pages/` and, for the shared components, in `components/`; the URL hash picks the page. `components/parts/` holds the specimen layout those pages use.
- `.github/workflows/pages.yml`: a push to `main` builds the site and publishes it to GitHub Pages under `/design-system/`.

## Data and files
None. The site is static.
