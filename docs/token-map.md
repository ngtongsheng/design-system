# Token map
What each app token becomes in `src/tokens/tokens.css` when that app moves to this library. "stays in app" means the app
keeps the token in its own CSS. An app that has dark values keeps them in its own CSS too, under the shared names.
Pixel notes say where the value changes. An app may have gained tokens since: map them the same way.

## sstem
| App token | Shared token | Note |
|---|---|---|
| `--ink` | `--ink` | |
| `--ink-disabled` | `--ink-disabled` | |
| `--ink-soft` | `--ink-soft` | |
| `--page` | `--page` | |
| `--surface` | `--surface` | |
| `--neutral` | `--neutral` | |
| `--group` | `--page` | |
| `--track` | `--track` | |
| `--track-off` | `--track-off` | |
| `--ground-blue` | `--blue` | |
| `--ground-coral` | `--coral` | |
| `--lane-yellow` | `--yellow` | |
| `--lane-green` | `--green` | |
| `--status-downloading` | `--yellow` | |
| `--status-splitting` | `--blue` | |
| `--status-done` | `--green` | text on it becomes `--on-hue` |
| `--danger` | `--danger` | |
| `--focus-ring` | `--focus-ring` | danger becomes ink |
| `--wave-faded` | stays in app | |
| `--drop-edge` | stays in app | |
| `--surface-faint` | stays in app | |
| `--surface-wash` | `--surface` | a control on a hue is white |
| `--surface-strong` | stays in app | |
| `--surface-thin` | stays in app | |
| `--surface-veil` | stays in app | |
| `--scrim` | `--scrim` | 50% becomes 40% |
| `--font-app` | `--font-app` | |
| `--text-small` | `--text-small` | |
| `--text-label` | `--text-body` | 13 becomes 14 |
| `--text-name` | `--text-body` | |
| `--text-song` | `--text-body` | 15 becomes 14 |
| `--text-drop` | `--text-large` | |
| `--text-title` | `--text-title` | |
| `--text-display` | `--text-display` | |
| `--weight-text` | `--weight-body` | 600 becomes 500 |
| `--weight-label` | `--weight-label` | |
| `--weight-section` | `--weight-label` | 750 becomes 700 |
| `--weight-title` | `--weight-title` | |
| `--size-control` | `--size-control` | |
| `--size-bar` | `--size-bar` | |
| `--opacity-off` | stays in app | |
| `--radius-bar` | `--radius-bar` | |
| `--radius-control` | `--radius-control` | |
| `--radius-group` | `--radius-group` | |
| `--radius-card` | `--radius-card` | |
| `--radius-pill` | `--radius-pill` | |
| `--gap-tight` | `--space-8` | |
| `--gap-wide` | `--space-8` | 12 becomes 8 |
| `--pad-card` | `--space-16` | |
| `--pad-window` | `--space-24` | |
| `--pad-window-bottom` | `--space-24` | 20 becomes 24 |
| `--pad-bar-top` | `--space-16` | 14 becomes 16 |
| `--pad-bar-bottom` | `--space-8` | 10 becomes 8 |
| `--gap-title` | `--space-8` | 4 becomes 8 |
| `--pad-title-top` | `--space-8` | 6 becomes 8 |
| `--pad-title-bottom` | `--space-16` | 14 becomes 16 |
| `--motion-slide` | `--motion-slide` | |
| `--motion-sweep` | `--motion-sweep` | 1200 becomes 1400 |

## mmagnet
| App token | Shared token | Note |
|---|---|---|
| `--page` | `--page` | |
| `--surface` | `--surface` | |
| `--ink` | `--ink` | |
| `--ink-soft` | `--ink-soft` | |
| `--ink-inverse` | `--on-ink` | |
| `--ink-placeholder` | `--ink-placeholder` | |
| `--neutral` | `--neutral` | |
| `--track` | `--track` | |
| `--focus-ring` | `--focus-ring` | was a colour, now the whole outline |
| `--status-downloading` | `--blue` | |
| `--status-checking` | `--yellow` | |
| `--status-held` | `--coral` | |
| `--status-done` | `--green` | |
| `--ink-on-state` | `--on-hue` | |
| `--ink-on-action` | `--on-ink` | a hue is always light, so `--on-ink` on one is white in both themes |
| `--wash-group` | `--yellow-soft`, `--green-soft`, `--blue-soft`, `--coral-soft` | the soft shade of the hue it lies on |
| `--wash-idle` | stays in app | |
| `--curve-fill` | stays in app | |
| `--divider` | stays in app | |
| `--scrim` | `--scrim` | |
| `--shadow-dialog` | `--shadow-float` | was a colour, now the whole shadow |
| `--danger` | `--danger` | |
| `--connected` | `--green-mark` | |
| `--font-app` | `--font-app` | |
| `--text-label` | `--text-body` | |
| `--text-name` | `--text-body` | 15 becomes 14 |
| `--text-title` | `--text-title` | |
| `--text-drop` | `--text-title` | 28 becomes 22 |
| `--text-count` | `--text-display` | 32 becomes 36 |
| `--text-display` | `--text-display` | |
| `--weight-text` | `--weight-body` | |
| `--weight-action` | `--weight-label` | 600 becomes 700 |
| `--weight-label` | `--weight-label` | |
| `--weight-title` | `--weight-title` | |
| `--opacity-off` | stays in app | a disabled control uses `--page` and `--ink-disabled` instead |
| `--radius-bar` | `--radius-bar` | |
| `--radius-mark` | `--radius-control` | 9 becomes 12 |
| `--radius-graph` | `--radius-control` | 10 becomes 12 |
| `--radius-row` | `--radius-control` | |
| `--radius-group` | `--radius-group` | 14 becomes 16 |
| `--radius-filter` | `--radius-group` | |
| `--radius-card` | `--radius-card` | |
| `--radius-pill` | `--radius-pill` | |
| `--pad-window` | `--space-16` | |
| `--pad-window-top` | `--space-8` | |
| `--size-header` | `--size-control` | |
| `--size-setting` | `--size-control` | 46 becomes 44 |
| `--width-panel` | stays in app | |
| `--gap-hair` | `--space-8` | 2 becomes 8 |
| `--gap-rows` | `--space-8` | 4 becomes 8 |
| `--gap-text` | `--space-8` | 5 becomes 8 |
| `--gap-card` | `--space-16` | |
| `--gap-buttons` | `--space-8` | 6 becomes 8 |
| `--gap-tight` | `--space-8` | |
| `--gap-wide` | `--space-8` | 12 becomes 8 |
| `--gap-header` | `--space-16` | 14 becomes 16 |
| `--motion-slide` | `--motion-slide` | |

## research-hub
| App token | Shared token | Note |
|---|---|---|
| `--page` | `--page` | |
| `--surface` | `--surface` | |
| `--ink` | `--ink` | |
| `--ink-inverse` | `--on-ink` | |
| `--danger` | `--danger` | |
| `--focus-ring` | `--focus-ring` | was a colour, now the whole outline; danger becomes ink |
| `--divider` | stays in app | |
| `--wash-tag` | `--surface` | a badge on a hue is white |
| `--wash-tag-inverse` | stays in app | |
| `--category-coding-agents` | `--green` | |
| `--category-coding-agents-dark` | stays in app | |
| `--category-agent-frameworks` | `--yellow` | |
| `--category-agent-frameworks-dark` | stays in app | |
| `--category-mcp-and-skills` | `--blue` | |
| `--category-mcp-and-skills-dark` | stays in app | |
| `--category-cli-and-terminal` | stays in app | |
| `--category-cli-and-terminal-dark` | stays in app | |
| `--category-dev-tools` | `--coral` | |
| `--category-dev-tools-dark` | stays in app | |
| `--category-local-inference` | stays in app | |
| `--category-local-inference-dark` | stays in app | |
| `--category-speech-and-audio` | stays in app | |
| `--category-speech-and-audio-dark` | stays in app | |
| `--category-image-and-video` | stays in app | |
| `--category-image-and-video-dark` | stays in app | |
| `--category-apps` | stays in app | |
| `--category-apps-dark` | stays in app | |
| `--category-other` | `--track` | |
| `--category-other-dark` | `--ink-soft` | |
| `--font-app` | `--font-app` | |
| `--text-tag` | `--text-small` | |
| `--text-small` | `--text-body` | 13 becomes 14 |
| `--text-label` | `--text-body` | |
| `--text-input` | `--text-body` | 15 becomes 14 |
| `--text-body` | `--text-body` | 16 becomes 14 |
| `--text-empty` | `--text-large` | |
| `--text-name` | `--text-large` | 20 becomes 18 |
| `--text-page` | `--text-title` | 24 becomes 22 |
| `--text-title` | `--text-display` | 32 becomes 36 |
| `--weight-text` | `--weight-body` | 400 becomes 500 |
| `--weight-label` | `--weight-label` | |
| `--weight-title` | `--weight-title` | |
| `--tracking-title` | stays in app | |
| `--border-frame` | stays in app | |
| `--border-control` | `--border-control` | |
| `--radius-card` | `--radius-card` | 18 becomes 20 |
| `--radius-panel` | `--radius-card` | |
| `--radius-pill` | `--radius-pill` | |
| `--gap-hair` | `--space-8` | 4 becomes 8 |
| `--gap-chips` | `--space-8` | 6 becomes 8 |
| `--gap-tight` | `--space-8` | |
| `--gap-group` | `--space-8` | 10 becomes 8 |
| `--gap-wide` | `--space-8` | 12 becomes 8 |
| `--gap-header` | `--space-16` | 14 becomes 16 |
| `--pad-chip` | `--space-8` | 12 becomes 8 |
| `--pad-window` | `--space-16` | |
| `--size-control` | `--size-control` | |
| `--size-header` | stays in app | |
| `--size-card-row` | stays in app | |
| `--width-search` | stays in app | |
| `--width-sidebar` | stays in app | |
| `--width-sync` | stays in app | |
