#!/usr/bin/env python3
"""Pick the YouTube slot for the next SEO/AEO video without starving the Shorts automation.

Buffer lets the ValuEdge YouTube channel publish about 2 videos per rolling 24 h ("daily posting limit for this
channel has been reached"). Since 2026-12-05 the owner split the two daily slots: 08:30 Asia/Jerusalem belongs to the
SEO/AEO video, 16:30 to the Shorts automation. This script never moves or deletes anyone's post; it only finds the
earliest 08:30 slot that is free and keeps the rolling window at <= 2. With a Short every day at 16:30 this means one
SEO video every other day, which matches the days that published in Dec 2026.

usage: python3 seo/yt_slot.py <youtube_posts.json> <now ISO with offset> [--offset +02:00] [--days 7]
  youtube_posts.json = the `edges` (or a plain list of nodes) from Buffer list_posts on the YouTube channel,
  covering at least the last 2 days and every scheduled post.
prints JSON {"slot": "...", "reason": ..., "checked": [...]}; exit 1 if no slot within --days.
"""
import argparse, json, sys
from datetime import datetime, timedelta


def parse(s): return datetime.fromisoformat(s.replace("Z", "+00:00"))


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("posts"); ap.add_argument("now"); ap.add_argument("--offset", default="+02:00")
    ap.add_argument("--days", type=int, default=7); ap.add_argument("--lead-min", type=int, default=20)
    ap.add_argument("--margin-min", type=int, default=30)
    a = ap.parse_args()
    raw = json.load(open(a.posts)); raw = raw.get("edges", raw) if isinstance(raw, dict) else raw
    nodes = [e.get("node", e) for e in raw]
    times = []
    for n in nodes:
        if n.get("status") in ("draft", "needs_approval"): continue
        t = n.get("sentAt") or n.get("dueAt")
        if not t: continue
        # A failed attempt ("daily posting limit") still seems to count against Buffer's 2-per-24-h YouTube limit on
        # the free plan: 15 Dec 2026 failed with only one sent upload in the 24 h before it, right after the failed
        # 14 Dec attempt. Count past error posts at their due time; ignore error posts that were moved to the future.
        if n.get("status") == "error" and parse(t) > parse(a.now): continue
        times.append(parse(t))
    now = parse(a.now); checked = []
    for d in range(a.days + 1):
        day = (now + timedelta(days=d)).date()
        slot = parse(f"{day.isoformat()}T08:30:00{a.offset}")
        if slot < now + timedelta(minutes=a.lead_min): continue
        same = [t for t in times if abs((t - slot).total_seconds()) < 3600]
        # Count a full 24 h plus a margin (Buffer sends a little late). With the old 23.5 h window the 08:30 post failed
        # with "daily posting limit" every second morning (12 and 14 Dec 2026) while the 11 and 13 Dec ones, each after a
        # day with one upload, went out. The exact YouTube/Buffer rule is not documented; this reproduces the days that worked.
        win = timedelta(hours=24, minutes=a.margin_min)
        before = [t for t in times if timedelta(0) < slot - t < win]
        after = [t for t in times if timedelta(0) < t - slot < win]
        ok = not same and len(before) <= 1 and len(after) <= 1
        checked.append({"slot": slot.isoformat(), "occupied": len(same), "in_24h_before": len(before), "in_24h_after": len(after), "ok": ok})
        if ok:
            print(json.dumps({"slot": slot.isoformat(), "checked": checked}, indent=1)); return
    print(json.dumps({"slot": None, "reason": "no free 08:30 slot", "checked": checked}, indent=1)); sys.exit(1)


if __name__ == "__main__":
    main()
