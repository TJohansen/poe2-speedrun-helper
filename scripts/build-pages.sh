#!/usr/bin/env bash
# Publish only the named runtime files. Refuse a stale output directory.
set -euo pipefail
cd "$(dirname "$0")/.."
out=${1:-_site}
mkdir "$out"
cp index.html LICENSE PRIVACY.md {early,middle,late}-sources.md "$out/"
cp {app,atmosphere,bonus-help,collections,early,expedition,icons,late,middle,profiles,progress,rewards,scene,timeline,wind}.js "$out/"
cp {style,campaign,profiles,rewards,scene,timeline}.css "$out/"
mkdir "$out/art" "$out/fonts"
cp art/{1..6}{,@2x}.webp art/{exile,previews,rewards}.webp art/{mark,justice}.svg "$out/art/"
cp fonts/{cinzel,cormorant-garamond,inter}.txt fonts/{cinzel,cormorant-garamond}-latin-500-normal.woff2 fonts/inter-latin-wght-normal.woff2 "$out/fonts/"
