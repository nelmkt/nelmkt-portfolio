#!/usr/bin/env bash
# Two-step deploy. Going live in one step let the new page ask for files that had not
# spread yet, so visitors got it without its styles. Step 1 puts the new files up next
# to the old page, step 2 switches the page over (and keeps the old files for open tabs).
set -euo pipefail
export MSYS_NO_PATHCONV=1
cd "$(dirname "$0")/.."
up() { npx.cmd --yes wrangler@4 deploy --assets "$1" 2>&1 | grep -iE "version id|error"; }
files=$(cd out && find _next/static -name '*.js' -o -name '*.css')
ok() { for f in $files; do curl -s -o /dev/null -w "%{http_code}\n" "https://nelmkt.com/$f?x=$RANDOM$RANDOM" & done | grep -vc '^200$' || true; }

rm -rf .stage
if [ -d .last-deploy ]; then
  cp -r .last-deploy .stage && cp -r out/_next/static/. .stage/_next/static/
  up ./.stage
  clean=0
  for i in $(seq 30); do
    if [ "$(ok)" = 0 ]; then clean=$((clean + 1)); else clean=0; fi
    [ $clean -ge 5 ] && break
    sleep 3
  done
  [ $clean -ge 5 ] || { echo "new files are not up everywhere, page not switched"; exit 1; }
  rm -rf .stage
fi
cp -r out .stage
[ -d .last-deploy ] && cp -rn .last-deploy/_next/static/. .stage/_next/static/ || true
up ./.stage
rm -rf .last-deploy .stage && cp -r out .last-deploy
