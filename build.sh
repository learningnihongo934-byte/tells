#!/usr/bin/env bash
# Tells: test the plugin and build the site.
#   ./build.sh           validate the plugin, run the tests, copy the shared rules into site/lib
#   ./build.sh install   also install the Claude Code plugin and the `tells` command (~/.local/bin)
#   ./build.sh deploy    also publish site/ to https://tells.rennko.tech (Cloudflare Workers)
#   ./build.sh scan DIR  scan a project from the terminal
set -euo pipefail
cd "$(dirname "$0")"

mkdir -p site/lib
cp lib/rules.mjs lib/pixel.mjs lib/directions.mjs site/lib/
claude plugin validate . >/dev/null && echo "plugin: valid"
node --test tests/tells.test.mjs 2>&1 | grep -E '^ℹ (pass|fail)'
node --test tests/tells.test.mjs >/dev/null 2>&1 || { echo "tests failed"; exit 1; }

case "${1:-}" in
  install)
    mkdir -p "$HOME/.local/bin"
    ln -sf "$PWD/bin/tells.mjs" "$HOME/.local/bin/tells"
    claude plugin marketplace add "$PWD" 2>/dev/null || claude plugin marketplace update tells 2>/dev/null || true
    claude plugin install tells@tells 2>/dev/null || claude plugin update tells@tells 2>/dev/null || true
    echo "Installed. 'tells help' works in a new shell; run /reload-plugins in open Claude Code sessions." ;;
  deploy) npx -y wrangler@4 deploy ;;
  scan) exec node bin/tells.mjs scan "${2:-.}" ;;
esac
