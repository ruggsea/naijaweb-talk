#!/usr/bin/env bash
# Render the NaijaWeb talk PDF. Needs Google Chrome; node_modules holds puppeteer-core.
set -euo pipefail
cd "$(dirname "$0")"
[ -d node_modules ] || npm i puppeteer-core@23 >/dev/null
mkdir -p out qa
node export.js
