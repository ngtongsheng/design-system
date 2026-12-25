# Architecture

## Overview
A shared library that apps install from this repo as source, and a static Vite site that documents it.

## Parts
- `src/tokens/`: `tokens.css` holds every shared value, `base.css` the font and page defaults. `docs/token-map.md` lists what each app token becomes.
- `src/layout/`: `Stack` and `Grid`, the only source of space between things (gap 8, 16 or 24, plus the named exceptions in `docs/decisions.md`).
- `src/site/`: the documentation site. Entry: `index.html`. `app.tsx` is the shell, `pages.ts` the page list, one file per page in `pages/` and, for the shared components, in `components/`; the URL hash picks the page. `components/parts/` holds the working specimens those pages show.
- `.github/workflows/pages.yml`: a push to `main` builds the site and publishes it to GitHub Pages under `/design-system/`.

## Data and files
None. The site is static.
