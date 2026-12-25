#!/usr/bin/env bash
# Proves that a clean app can install and use the library: test/fixtures/app in a temp folder.
#   bash scripts/smoke.sh          installs a pack of this checkout
#   bash scripts/smoke.sh <spec>   installs that, such as github:ngtongsheng/design-system#v1.2.3
# Needs the network, so scripts/check.sh leaves it out.
set -euo pipefail
cd "$(dirname "$0")/.."
root=$PWD
spec=${1:-}

tmp=$(mktemp -d)
# Windows cannot remove a folder that is the current one.
trap 'cd "$root" && rm -rf "$tmp"' EXIT
cp -R test/fixtures/app "$tmp/app"

if [ -z "$spec" ]; then
  pnpm pack --pack-destination "$tmp" >/dev/null
  spec="file:../$(basename "$tmp"/*.tgz)"
fi

cd "$tmp/app"
pnpm add "$spec"
pnpm run typecheck
pnpm run test
pnpm run build
pnpm exec check-design src
echo "smoke: ok"
