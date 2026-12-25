#!/usr/bin/env bash
# All checks of this repo, the same here and in CI. This file belongs to the repo: add its own steps.
set -euo pipefail
cd "$(dirname "$0")/.."

need() {
  command -v "$1" >/dev/null 2>&1 && return
  echo "$1 is missing. Install it: $2" >&2
  exit 1
}

need pnpm "mise install"
(
  cd "."
  pnpm install --frozen-lockfile
  pnpm run check
  pnpm run check:design
  pnpm run typecheck
  pnpm run test
  pnpm run build
)
