# design-system
Design tokens, React primitives, a design check and a blog guide shared by my apps.

<!-- template:start -->
## Shared rules
This block comes from `project-template`. Change it there; edits here are overwritten or block updates.

- Checks: `bash scripts/check.sh` before every commit. CI runs the same script.
- Dependencies: `bash scripts/audit.sh` looks for known security problems. It needs the network; run it before a release.
- Scripts start as `bash scripts/<name>.sh`; the executable bit is not reliable on Windows.
- Command line: a repo with `docs/cli-rules.md` follows it for output, exit codes, errors and folders.
- App: a repo with `docs/app-standard.md` follows it for parts, props, tokens, gallery and pictures; its own look is in `docs/design.md`.
- Branches: work lands on the GitHub default branch. Where that is `dev`, `main` moves only at a release.
- Release: steps and the manual list are in `docs/release.md`.
- Structure: read `docs/architecture.md` before a change that touches more than one part; update it in the same change.
- Decisions: `docs/decisions.md`, newest last. `## YYYY-MM-DD · Title`, then what was decided, then `Why:`. Optional lines:
  `Rejected:` and `Replaced by:`. Never delete an old entry; add `Replaced by:`.
- Shortcuts: one row in the table of `docs/debt.md`.
- Secrets: never commit them. The hook in `.githooks` scans staged files; turn it on once per clone with
  `git config core.hooksPath .githooks`.
<!-- template:end -->
