#!/usr/bin/env bash
# Publish a rendered slideshow's JPGs to the `slides-media` branch (separate from the reels' `media` branch, which reels
# runs force-push). Keeps the last 7 dated folders. Prints the raw URLs in slide order.
#   bash slides/push_media.sh <slug> <YYYY-MM-DD>
set -euo pipefail
slug=$1; day=$2; root=$(cd "$(dirname "$0")/.." && pwd); src="$root/out/slides/$slug/tiktok"
[ -d "$src" ] || { echo "no slides in $src"; exit 1; }
tmp=$(mktemp -d); cd "$tmp"; git init -q; git remote add origin "$(git -C "$root" remote get-url origin)"
if git fetch -q --depth 1 origin slides-media 2>/dev/null; then git checkout -q FETCH_HEAD; git checkout -q -B slides-media; else git checkout -q --orphan slides-media; fi
mkdir -p "slides/$day/$slug"; cp "$src"/slide-*.jpg "slides/$day/$slug/"
ls -1d slides/*/ 2>/dev/null | sort | head -n -7 | xargs -r rm -rf   # keep the 7 newest days
git add -A; git -c user.name="ValuEdge Shorts" -c user.email="shorts@valuedge.app" commit -q -m "slides $slug" || true
git push -q origin HEAD:slides-media
for f in "slides/$day/$slug"/slide-*.jpg; do echo "https://raw.githubusercontent.com/kkfir13/valuedge-shorts/slides-media/$f"; done
