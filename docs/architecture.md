# Architecture

## Overview
A shared library that apps install from this repo as source, and a static Vite site that documents it.

## Parts
- `src/tokens/`: `tokens.css` holds every shared value, `base.css` the font and page defaults. `docs/token-map.md` lists what each app token becomes.
- `src/layout/`: `Stack` and `Grid`, the only source of space between things (gap 8, 16 or 24).
- `src/site/`: the documentation site. Entry: `index.html`. `app.tsx` is the shell, `pages.ts` the page list, one file per page in `pages/`; the URL hash picks the page.

## Data and files
None. The site is static.
