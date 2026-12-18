#!/usr/bin/env bash
# Local toolchain runner for environments where node_modules cannot live in the repo
# (for example a synced folder without symlink support).
# Usage: SX_NODE_MODULES=/path/to/node_modules scripts/toolchain/run.sh <vite|tsc|node> [args...]
# With a normal `npm ci` you do not need this; use the npm scripts instead.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
: "${SX_NODE_MODULES:=/opt/appbuilder/templates/v1/node_modules}"
export SX_NODE_MODULES
tool="$1"; shift
case "$tool" in
  vite) exec node --import "$here/register.mjs" "$SX_NODE_MODULES/vite/bin/vite.js" "$@" --configLoader native ;;
  tsc)
    # Generate a throwaway tsconfig that points module and type resolution at SX_NODE_MODULES.
    mkdir -p "$here/../../.cache"
    cat > "$here/../../.cache/tsconfig.local.json" <<JSON
{ "extends": "../tsconfig.json",
  "compilerOptions": { "baseUrl": "..", "typeRoots": ["$SX_NODE_MODULES/@types", "$SX_NODE_MODULES"],
    "paths": { "*": ["$SX_NODE_MODULES/@types/*", "$SX_NODE_MODULES/*"] } },
  "include": ["../src", "../catalog/*.json", "../content/**/*.json"] }
JSON
    exec node "$SX_NODE_MODULES/typescript/bin/tsc" -p "$here/../../.cache/tsconfig.local.json" --noEmit "$@" ;;
  node) exec node --import "$here/register.mjs" "$@" ;;
  *) echo "unknown tool $tool" >&2; exit 2 ;;
esac
