# Architecture

## Overview
A shared library that apps install from this repo as source, and a static Vite site that documents it.

## Parts
- `src/tokens/`: `tokens.css` holds every shared value, `base.css` the font and page defaults. `docs/token-map.md` lists what each app token becomes.
- `src/site/`: the documentation site. Entry: `index.html`.

## Data and files
None. The site is static.
