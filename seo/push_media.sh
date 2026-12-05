#!/usr/bin/env bash
# seo/push_media.sh <slug> <YYYY-MM-DD>
# Publishes out/seo/<slug>/<slug>.mp4 on the SEO-only orphan branch `seo-media` (never `media`, which belongs to the
# Shorts automation). Keeps the dated folders of the last 10 days plus keep/. Prints the public raw URL.
set -euo pipefail
cd "$(dirname "$0")/.."
SLUG="$1"; DAY="$2"; SRC="out/seo/$SLUG/$SLUG.mp4"
[ -f "$SRC" ] || { echo "missing $SRC" >&2; exit 1; }
TMP=$(mktemp -d); REMOTE=$(git remote get-url origin)
git -C "$TMP" init -q
if git -C "$TMP" fetch -q --depth 1 "$REMOTE" seo-media 2>/dev/null; then git -C "$TMP" checkout -q FETCH_HEAD; fi
git -C "$TMP" checkout -q --orphan fresh
CUT=$(date -u -d "$DAY -10 days" +%Y-%m-%d)
for d in "$TMP"/20*/; do [ -d "$d" ] || continue; n=$(basename "$d"); [[ "$n" < "$CUT" ]] && rm -rf "$d"; done
mkdir -p "$TMP/$DAY"; cp "$SRC" "$TMP/$DAY/$SLUG.mp4"
git -C "$TMP" add -A
git -C "$TMP" -c user.name="ValuEdge SEO bot" -c user.email="seo-bot@valuedge.app" commit -qm "seo media $DAY $SLUG"
git -C "$TMP" push -q -f "$REMOTE" fresh:seo-media
echo "https://raw.githubusercontent.com/kkfir13/valuedge-shorts/seo-media/$DAY/$SLUG.mp4"
rm -rf "$TMP"
