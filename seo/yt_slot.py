#!/usr/bin/env python3
"""Pick YouTube slots so the ValuEdge channel never hits Buffer's daily posting limit.

The rule, as far as the Buffer history shows (8-16 Dec 2026): Buffer refuses a YouTube upload ("daily posting limit for
this channel has been reached") when two other attempts already fall inside the 24 h before it, judged to the second, and
a failed attempt counts as an attempt. Posting an SEO video at 08:30 and a Short at 16:30 every day puts same-type posts
exactly 24 h apart, so about one day in three failed (12, 14 and 15 Dec), and each failure blocked the next post too.

Owner's choice (16 Dec 2026): the SEO/AEO video goes to YouTube **every day**; the Short goes to YouTube **every other
day** (Instagram and TikTok keep getting a Short every day). The pattern this script produces:
  day A: SEO 08:30, Short 16:30      day B: SEO 10:00 (no YouTube Short)
Every three consecutive YouTube posts then span at least 25.5 h (24 h + a 1 h margin + 30 min). The script does not need the pattern
hard-coded: it checks the real Buffer posts, so it recovers by itself after a failure or a hand-made post.

usage:
  python3 seo/yt_slot.py <youtube_posts.json> <now ISO with offset> [--kind seo]   # SEO run: earliest safe slot
  python3 seo/yt_slot.py <youtube_posts.json> <now ISO with offset> --kind short --slot <16:30 ISO with offset>
      # Shorts run: may this 16:30 Short also go to YouTube? Reserves the SEO slots of that day and the next day.
  youtube_posts.json = the `edges` (or a plain list of nodes) from Buffer list_posts on the YouTube channel, covering
  at least the last 2 days and every scheduled post.
prints JSON. --kind seo: {"slot": ISO|null, "checked": [...]}, exit 1 if none within --days.
             --kind short: {"youtube": true|false, "reason": ..., "reserved": [...]}, exit 0 either way.
"""
import argparse, json, sys
from datetime import date, datetime, timedelta

SEO_TIMES = ["08:30", "09:00", "09:30", "10:00", "10:30", "11:00"]  # Asia/Jerusalem, earliest first
SEO_RESERVE_TODAY, SEO_RESERVE_NEXT = "08:30", "10:00"
A_DAY_ANCHOR = date(2026, 12, 18)  # day A = a YouTube Short day; every second day from here


def is_a_day(day): return (day.toordinal() - A_DAY_ANCHOR.toordinal()) % 2 == 0


def parse(s): return datetime.fromisoformat(s.replace("Z", "+00:00"))


def load_times(path, now):
    raw = json.load(open(path)); raw = raw.get("edges", raw) if isinstance(raw, dict) else raw
    times = []
    for n in (e.get("node", e) for e in raw):
        if n.get("status") in ("draft", "needs_approval"): continue
        t = n.get("sentAt") or n.get("dueAt")
        if not t: continue
        # A failed attempt counts (15 Dec 2026 failed with one sent upload in the 24 h before it, right after the failed
        # 14 Dec attempt). Count past error posts at their due time; ignore error posts that were moved to the future.
        if n.get("status") == "error" and parse(t) > now: continue
        times.append(parse(t))
    return sorted(times)


def safe(times, cand, win):
    """True if adding `cand` leaves every 3 consecutive attempts that include it spanning more than `win`,
    and no other post within 1 h of it."""
    if any(abs((t - cand).total_seconds()) < 3600 for t in times): return False
    s = sorted(times + [cand]); i = s.index(cand)
    for j in range(max(0, i - 2), min(i, len(s) - 3) + 1):
        if s[j + 2] - s[j] <= win: return False
    return True


def at(day, hhmm, off): return parse(f"{day.isoformat()}T{hhmm}:00{off}")


def has_seo(times, day, off):
    lo, hi = at(day, "08:00", off), at(day, "12:00", off)
    return any(lo <= t <= hi for t in times)


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("posts"); ap.add_argument("now")
    ap.add_argument("--kind", choices=["seo", "short"], default="seo"); ap.add_argument("--slot")
    ap.add_argument("--offset", default="+02:00"); ap.add_argument("--days", type=int, default=7)
    ap.add_argument("--lead-min", type=int, default=20); ap.add_argument("--margin-min", type=int, default=60)
    a = ap.parse_args()
    now = parse(a.now); times = load_times(a.posts, now)
    win = timedelta(hours=24, minutes=a.margin_min)

    if a.kind == "short":
        if not a.slot: sys.exit("--kind short needs --slot")
        slot = parse(a.slot); day = slot.date(); nxt = day + timedelta(days=1)
        if not is_a_day(day):
            print(json.dumps({"youtube": False, "slot": slot.isoformat(), "reason": "day B: YouTube Short every other day, this one goes to Instagram and TikTok only"}, indent=1)); return
        # The SEO video has priority: hold its slots on the Short's own day and the next day if they are still free.
        reserved = []
        for d, hhmm in ((day, SEO_RESERVE_TODAY), (nxt, SEO_RESERVE_NEXT)):
            r = at(d, hhmm, a.offset)
            if r > now and not has_seo(times, d, a.offset): reserved.append(r)
        ok = safe(sorted(times + reserved), slot, win)
        print(json.dumps({"youtube": ok, "slot": slot.isoformat(),
                          "reason": "fits the 2-per-24-h limit" if ok else "YouTube Short every other day: this one goes to Instagram and TikTok only",
                          "reserved": [r.isoformat() for r in reserved]}, indent=1)); return

    checked = []
    for d in range(a.days + 1):
        day = (now + timedelta(days=d)).date()
        if has_seo(times, day, a.offset): continue  # one SEO video a day
        pref = SEO_RESERVE_TODAY if is_a_day(day) else SEO_RESERVE_NEXT  # A: 08:30, B: 10:00
        for hhmm in [pref] + [h for h in SEO_TIMES if h > pref]:
            slot = at(day, hhmm, a.offset)
            if slot < now + timedelta(minutes=a.lead_min): continue
            ok = safe(times, slot, win); checked.append({"slot": slot.isoformat(), "ok": ok})
            if ok:
                print(json.dumps({"slot": slot.isoformat(), "checked": checked}, indent=1)); return
    print(json.dumps({"slot": None, "reason": "no safe SEO slot", "checked": checked}, indent=1)); sys.exit(1)


if __name__ == "__main__":
    main()
