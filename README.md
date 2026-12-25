# design-system

Design tokens, React primitives, a design check and a blog guide shared by my apps. Plain CSS with tokens, light only.
The library ships as source: there is no npm package and no build step for users.

## Install
```sh
pnpm add github:ngtongsheng/design-system#v<x.y.z>
```
`v<x.y.z>` is a release tag of this repo.

## Use
Import the tokens once, at the root of the app's styles, then use the custom properties instead of raw values:

```css
@import "@ngtongsheng/design-system/src/tokens/tokens.css";
```

All tokens are in [`src/tokens/tokens.css`](src/tokens/tokens.css). The app's bundler must compile TSX from a
dependency, as Vite does.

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

`bash scripts/check.sh` runs all checks.
