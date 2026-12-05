#!/usr/bin/env python3
"""ValuEdge SEO/AEO explainer: seo/scripts/<slug>.json -> Kokoro voice -> HTML slides (Chromium) -> 16:9 MP4
with burned-in captions, plus .srt, transcript, YouTube description with chapters, and a QA report.

usage: python3 seo/make_explainer.py seo/scripts/<slug>.json [--stills-only]
Outputs in out/seo/<slug>/: <slug>.mp4, captions.srt, transcript.txt, description.txt, sheet.jpg, qa.json
Independent of the Shorts pipeline: it only imports make_video.kokoro (offline voice) and never calls ElevenLabs.
"""
import argparse, html, json, math, os, re, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import make_video as mv  # noqa: E402  (only kokoro(), sh(), duration())

W, H, FPS, FADE = 1920, 1080, 30, 0.35
CAP_SAFE = 170  # px kept free at the bottom of every slide for captions
VOICE = os.environ.get("SEO_VOICE", "af_heart")  # Kokoro's highest-rated voice; free, offline

CSS = """
*{box-sizing:border-box;margin:0;padding:0}
body{width:%(w)dpx;height:%(h)dpx;background:#0d1615;color:#eef2f1;font-family:'Inter','Inter Display',sans-serif;
 overflow:hidden;position:relative;-webkit-font-smoothing:antialiased}
.wrap{position:absolute;left:140px;right:140px;top:110px;bottom:%(safe)dpx;display:flex;flex-direction:column;justify-content:center}
.kicker{font-size:28px;letter-spacing:.14em;text-transform:uppercase;color:#7fd6b0;font-weight:600;margin-bottom:22px}
h1{font-size:78px;line-height:1.06;font-weight:700;letter-spacing:-.02em;max-width:1500px}
h2{font-size:66px;line-height:1.1;font-weight:700;letter-spacing:-.015em;margin-bottom:44px;max-width:1600px}
.sub{font-size:36px;line-height:1.35;color:#b9c6c3;margin-top:28px;max-width:1450px}
.big{font-size:54px;line-height:1.25;font-weight:600;max-width:1550px}
ul.items{list-style:none;margin-top:6px}
ul.items li{font-size:44px;line-height:1.3;padding:20px 0 20px 72px;position:relative;border-top:1px solid #213230;color:#eef2f1}
ul.items li:first-child{border-top:none}
ul.items li .n{position:absolute;left:0;top:20px;color:#7fd6b0;font-weight:700;font-variant-numeric:tabular-nums}
ul.items li.dim{color:#5d6f6c}ul.items li.dim .n{color:#3d5350}
ul.items li small{display:block;font-size:30px;color:#93a5a1;margin-top:6px}
table{border-collapse:collapse;width:100%%;font-variant-numeric:tabular-nums}
td{font-size:44px;padding:22px 0;border-top:1px solid #213230;vertical-align:baseline}
tr:first-child td{border-top:none}
td.v{text-align:right;font-weight:700;width:420px}
td.note{font-size:30px;color:#93a5a1;padding-left:48px;width:640px}
tr.hl td{color:#ffffff}tr.hl td.v{color:#7fd6b0}
tr.neg td.v{color:#f08a7a}tr.hide{visibility:hidden}
.src{position:absolute;left:140px;right:140px;bottom:%(srcb)dpx;font-size:24px;color:#7a8d89;line-height:1.35}
.prompt{background:#111e1d;border:1px solid #2a3e3b;border-radius:14px;padding:44px 52px;font-family:'DejaVu Sans Mono',monospace;
 font-size:40px;line-height:1.5;color:#e6f3ef;white-space:pre-wrap;max-width:1600px}
.prompt .you{display:block;font-family:'Inter',sans-serif;font-size:22px;letter-spacing:.12em;text-transform:uppercase;color:#7fd6b0;margin-bottom:14px}
.cols{display:flex;gap:56px}
.col{flex:1;background:#111e1d;border:1px solid #23413b;border-radius:14px;padding:40px 44px;min-height:420px}
.col.bad{border-color:#4a2e2a}
.col h3{font-size:38px;margin-bottom:18px;color:#7fd6b0}.col.bad h3{color:#f08a7a}
.col p{font-size:36px;line-height:1.4;padding:10px 0;border-top:1px solid #213230}.col p:first-of-type{border-top:none}
.bars{margin-top:20px}
.bar{display:flex;align-items:center;margin:30px 0}
.bar .l{width:520px;font-size:38px;color:#cfd9d7}
.bar .t{flex:1;height:64px;position:relative;background:#132120;border-radius:6px}
.bar .f{position:absolute;left:0;top:0;bottom:0;background:#2e6b57;border-radius:6px}
.bar.hl .f{background:#5fd3a5}.bar.px .f{background:#e8b45a}
.bar .val{width:220px;text-align:right;font-size:42px;font-weight:700;font-variant-numeric:tabular-nums}
.bar.hide{visibility:hidden}
.foot{position:absolute;left:140px;right:140px;top:40px;display:flex;justify-content:space-between;font-size:24px;color:#5f7470;letter-spacing:.04em}
.foot b{color:#9fb1ad;font-weight:600}
.url{display:inline-block;margin-top:30px;font-size:44px;font-weight:700;color:#7fd6b0;border-bottom:3px solid #2e6b57;padding-bottom:6px}
.pill{display:inline-block;font-size:24px;color:#0d1615;background:#7fd6b0;border-radius:40px;padding:8px 20px;font-weight:700;margin-right:12px}
"""


def esc(s): return html.escape(str(s))


def body_for(sc, reveal):
    t = sc["type"]; R = 10 ** 6 if reveal is None else reveal
    if t == "title":
        return (f'<div class="wrap" style="display:flex;flex-direction:column;justify-content:center">'
                f'<div class="kicker">{esc(sc.get("kicker", ""))}</div><h1>{esc(sc["title"])}</h1>'
                + (f'<div class="sub">{esc(sc["sub"])}</div>' if sc.get("sub") and R >= 1 else "") + "</div>")
    if t == "answer":
        items = "".join(f'<li><span class="n">{i + 1}</span>{esc(x)}</li>' for i, x in enumerate(sc.get("items", [])[:R]))
        return (f'<div class="wrap"><div class="kicker">{esc(sc.get("kicker", "The short answer"))}</div>'
                f'<div class="big">{esc(sc["text"])}</div><ul class="items" style="margin-top:34px">{items}</ul></div>')
    if t == "list":
        lis = []
        for i, x in enumerate(sc["items"]):
            label, small = (x, None) if isinstance(x, str) else (x[0], x[1])
            if i >= R and not sc.get("dim_future"): break
            cls = ' class="dim"' if i >= R else ""
            lis.append(f'<li{cls}><span class="n">{sc.get("num_prefix", "")}{i + 1}</span>{esc(label)}'
                       + (f"<small>{esc(small)}</small>" if small and i < R else "") + "</li>")
        return f'<div class="wrap"><div class="kicker">{esc(sc.get("kicker", ""))}</div><h2>{esc(sc["title"])}</h2><ul class="items">{"".join(lis)}</ul></div>'
    if t == "data":
        rows = []
        for i, r in enumerate(sc["rows"]):
            cls = " ".join(c for c in ((r[3] if len(r) > 3 else ""), "hide" if i >= R else "") if c)
            rows.append(f'<tr class="{cls}"><td>{esc(r[0])}</td><td class="v">{esc(r[1])}</td><td class="note">{esc(r[2] if len(r) > 2 else "")}</td></tr>')
        return (f'<div class="wrap"><div class="kicker">{esc(sc.get("kicker", ""))}</div><h2>{esc(sc["title"])}</h2>'
                f'<table>{"".join(rows)}</table></div><div class="src">{esc(sc.get("source", ""))}</div>')
    if t == "bars":
        mx = max(b["value"] for b in sc["bars"]) * 1.08
        bs = "".join(f'<div class="bar {b.get("cls", "")}{" hide" if i >= R else ""}"><div class="l">{esc(b["label"])}</div>'
                     f'<div class="t"><div class="f" style="width:{100 * b["value"] / mx:.1f}%"></div></div><div class="val">{esc(b["display"])}</div></div>'
                     for i, b in enumerate(sc["bars"]))
        return (f'<div class="wrap"><div class="kicker">{esc(sc.get("kicker", ""))}</div><h2>{esc(sc["title"])}</h2>'
                f'<div class="bars">{bs}</div></div><div class="src">{esc(sc.get("source", ""))}</div>')
    if t == "prompt":
        return (f'<div class="wrap"><div class="kicker">{esc(sc.get("kicker", ""))}</div><h2>{esc(sc["title"])}</h2>'
                f'<div class="prompt"><span class="you">{esc(sc.get("label", "Prompt"))}</span>{esc(sc["text"])}</div>'
                + (f'<div class="sub">{esc(sc["note"])}</div>' if sc.get("note") and R >= 1 else "") + "</div>")
    if t == "compare":
        def col(c, bad):
            ps = "".join(f"<p>{esc(x)}</p>" for x in c["items"][:R])
            return f'<div class="col{" bad" if bad else ""}"><h3>{esc(c["title"])}</h3>{ps}</div>'
        return (f'<div class="wrap"><div class="kicker">{esc(sc.get("kicker", ""))}</div><h2>{esc(sc["title"])}</h2>'
                f'<div class="cols">{col(sc["left"], True)}{col(sc["right"], False)}</div></div><div class="src">{esc(sc.get("source", ""))}</div>')
    if t == "cta":
        lines = "".join(f'<li><span class="n">{i + 1}</span>{esc(x)}</li>' for i, x in enumerate(sc.get("items", [])[:R]))
        return (f'<div class="wrap"><div class="kicker">{esc(sc.get("kicker", ""))}</div><h2>{esc(sc["title"])}</h2>'
                f'<ul class="items">{lines}</ul>' + (f'<div class="url">{esc(sc["url"])}</div>' if sc.get("url") else "")
                + "</div>" + (f'<div class="src">{esc(sc["source"])}</div>' if sc.get("source") else ""))
    raise SystemExit(f"unknown scene type {t}")


def page(sc, reveal, chapter, w=W, h=H):
    css = CSS % {"w": w, "h": h, "safe": CAP_SAFE + 60, "srcb": CAP_SAFE - 10}
    foot = f'<div class="foot"><span><b>ValuEdge</b> &nbsp;·&nbsp; {esc(chapter or "")}</span><span>valuedge.app</span></div>'
    return f"<!doctype html><html><head><meta charset='utf-8'><style>{css}</style></head><body>{foot}{body_for(sc, reveal)}</body></html>"


def ts(t):  # 0:00 for YouTube chapters
    t = int(t); return f"{t // 60}:{t % 60:02d}"


def srt_t(t):
    ms = int(round(t * 1000)); return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def ass_t(t):
    cs = int(round(t * 100)); return f"{cs // 360000}:{cs // 6000 % 60:02d}:{cs // 100 % 60:02d}.{cs % 100:02d}"


def phrases(words, maxw=8):
    """Caption chunks: split at clause punctuation, then cut long clauses into near-equal parts (no 1-word tails)."""
    clauses, cur = [], []
    for w in words:
        cur.append(w)
        if re.search(r"[.!?,;:]$", w["w"]): clauses.append(cur); cur = []
    if cur: clauses.append(cur)
    merged = []
    for c in clauses:  # glue very short clauses ("First," / "Step two.") onto the next or previous one
        if merged and (len(c) <= 2 or len(merged[-1]) <= 2) and len(merged[-1]) + len(c) <= maxw + 1: merged[-1] = merged[-1] + c
        else: merged.append(c)
    out = []
    for c in merged:
        n = len(c); k = max(1, math.ceil(n / maxw)); size = math.ceil(n / k)
        out += [c[i:i + size] for i in range(0, n, size)]
    return [{"text": " ".join(x["w"] for x in p), "s": p[0]["s"], "e": max(p[-1]["e"], p[0]["s"] + 0.6)} for p in out]


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("script"); ap.add_argument("--stills-only", action="store_true")
    a = ap.parse_args()
    S = json.load(open(a.script)); slug = S["slug"]
    out = os.path.join(ROOT, "out", "seo", slug); work = os.path.join(ROOT, "work", "seo", slug)
    os.makedirs(out, exist_ok=True); os.makedirs(work + "/slides", exist_ok=True)
    beats = S["beats"]
    for i, b in enumerate(beats):
        if not re.search(r"[.!?]['\"]?$", b["text"].strip()): raise SystemExit(f"beat {i} must end a sentence: {b['text']}")
        if b["scene"] not in S["scenes"]: raise SystemExit(f"beat {i}: unknown scene {b['scene']}")

    # 1. voice (offline Kokoro; reused on reruns)
    voice, wj = f"{work}/voice.mp3", f"{work}/words.json"
    if os.path.exists(voice) and os.path.exists(wj): words = json.load(open(wj)); print("voice: reused")
    else:
        words = mv.kokoro([{"text": b["text"]} for b in beats], voice, S.get("voice", VOICE), S.get("speed", 1.0), S.get("pace", 1.0))
        json.dump(words, open(wj, "w"))
    adur = mv.duration(voice)
    # beat start times from the word list (words are emitted beat by beat, in order)
    starts, k = [], 0
    for b in beats:
        starts.append(words[k]["s"]); k += len(b["text"].split())
    assert k == len(words), (k, len(words))
    starts[0] = 0.0
    end = adur + 1.2

    # 2. slides: one PNG per (scene, reveal) actually used
    chapter, segs, chapters = None, [], []
    for i, b in enumerate(beats):
        if b.get("chapter"): chapter = b["chapter"]; chapters.append((starts[i], chapter))
        segs.append({"scene": b["scene"], "reveal": b.get("reveal"), "chapter": chapter, "t": starts[i]})
    jobs, seen = [], {}
    for s in segs:
        key = f'{s["scene"]}__{s["reveal"]}__{re.sub(r"[^a-z0-9]+", "-", (s["chapter"] or "").lower())}'
        if key not in seen:
            h = f"{work}/slides/{key}.html"; p = f"{work}/slides/{key}.png"
            open(h, "w").write(page(S["scenes"][s["scene"]], s["reveal"], s["chapter"]))
            jobs.append({"html": h, "png": p, "w": W, "h": H}); seen[key] = p
        s["png"] = seen[key]
    json.dump(jobs, open(f"{work}/jobs.json", "w"))
    mv.sh(["node", os.path.join(ROOT, "seo", "shoot.mjs"), f"{work}/jobs.json"], cwd=ROOT)
    # contact sheet
    uniq = list(dict.fromkeys(s["png"] for s in segs)); cols = 4; rows = math.ceil(len(uniq) / cols)
    mv.sh(["ffmpeg", "-v", "error", "-y"] + sum([["-i", p] for p in uniq], []) + ["-filter_complex",
          "".join(f"[{i}]scale=480:270[s{i}];" for i in range(len(uniq))) + "".join(f"[s{i}]" for i in range(len(uniq)))
          + f"xstack=inputs={len(uniq)}:layout=" + "|".join(f"{(i % cols) * 480}_{(i // cols) * 270}" for i in range(len(uniq)))
          + f":fill=black[o]" if len(uniq) > 1 else "[0]scale=480:270[o]", "-map", "[o]", f"{out}/sheet.jpg"])
    print(f"slides: {len(uniq)} unique, sheet {out}/sheet.jpg")

    # 3. captions (phrases of up to 7 words, timed from the voice)
    ph = phrases(words)
    for j in range(len(ph) - 1): ph[j]["e"] = min(ph[j]["e"] + 0.15, ph[j + 1]["s"] - 0.02)
    open(f"{out}/captions.srt", "w").write("".join(f"{j + 1}\n{srt_t(p['s'])} --> {srt_t(p['e'])}\n{p['text']}\n\n" for j, p in enumerate(ph)))
    ass = ("[Script Info]\nScriptType: v4.00+\nPlayResX: 1920\nPlayResY: 1080\nWrapStyle: 0\n\n[V4+ Styles]\n"
           "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n"
           "Style: Cap,Inter,46,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,1,0,0,0,100,100,0,0,3,14,0,2,160,160,48,1\n\n"
           "[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"
           + "".join(f"Dialogue: 0,{ass_t(p['s'])},{ass_t(p['e'])},Cap,,0,0,0,,{p['text']}\n" for p in ph))
    open(f"{work}/captions.ass", "w").write(ass)
    open(f"{out}/transcript.txt", "w").write("\n\n".join(b["text"] for b in beats) + "\n")

    # 4. description with chapters
    link = S["destination"] + ("&" if "?" in S["destination"] else "?") + "utm_source=youtube&utm_medium=organic_video&utm_campaign=seo_aeo&utm_content=" + slug
    chap = "\n".join(f"{ts(t if n else 0)} {c}" for n, (t, c) in enumerate(chapters))
    desc = S["description"].replace("{LINK}", link).replace("{CHAPTERS}", chap)
    open(f"{out}/description.txt", "w").write(desc)
    if a.stills_only: print(json.dumps({"duration": round(end, 1), "chapters": chapters, "words": len(words)})); return

    # 5. video: one clip per run of same-scene beats, crossfaded between scenes (see docstring of the timeline maths)
    T = [s["t"] for s in segs] + [end]
    groups = []
    for i, s in enumerate(segs):
        if groups and groups[-1]["scene"] == s["scene"]: groups[-1]["items"].append(i)
        else: groups.append({"scene": s["scene"], "items": [i], "t": s["t"]})
    clips = []
    for g, G in enumerate(groups):
        lead = FADE if g > 0 else 0.0
        lst = f"{work}/g{g}.txt"; lines = []
        for n, i in enumerate(G["items"]):
            d = T[i + 1] - T[i] + (lead if n == 0 else 0)
            lines += [f"file '{segs[i]['png']}'", f"duration {d:.3f}"]
        lines.append(f"file '{segs[G['items'][-1]]['png']}'")
        open(lst, "w").write("\n".join(lines) + "\n")
        c = f"{work}/g{g}.mp4"
        mv.sh(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-vf", f"fps={FPS},format=yuv420p",
               "-c:v", "libx264", "-preset", "veryfast", "-crf", "14", "-tune", "stillimage", c])
        clips.append((c, G["t"]))
    inputs = sum([["-i", c] for c, _ in clips], [])
    if len(clips) > 1:
        fc, prev = [], "[0:v]"
        for g in range(1, len(clips)):
            o = f"[x{g}]"; fc.append(f"{prev}[{g}:v]xfade=transition=fade:duration={FADE}:offset={clips[g][1] - FADE:.3f}{o}"); prev = o
        fc.append(f"{prev}ass={work}/captions.ass,format=yuv420p[v]")
    else: fc = [f"[0:v]ass={work}/captions.ass,format=yuv420p[v]"]
    final = f"{out}/{slug}.mp4"
    mv.sh(["ffmpeg", "-v", "error", "-y"] + inputs + ["-i", voice, "-filter_complex", ";".join(fc), "-map", "[v]", "-map", f"{len(clips)}:a",
           "-af", "apad,loudnorm=I=-14:TP=-1.5:LRA=11", "-t", f"{end:.3f}", "-c:v", "libx264", "-preset", "medium", "-crf", "21",
           "-tune", "stillimage", "-r", str(FPS), "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-movflags", "+faststart", final])

    # 6. QA
    dur = mv.duration(final); size = os.path.getsize(final)
    lufs = re.findall(r"I:\s+(-?[\d.]+) LUFS", subprocess.run(["ffmpeg", "-hide_banner", "-i", final, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr)
    black = re.findall(r"black_start:([\d.]+)", subprocess.run(["ffmpeg", "-hide_banner", "-i", final, "-vf", "blackdetect=d=0.5:pix_th=0.05", "-an", "-f", "null", "-"], capture_output=True, text=True).stderr)
    probe = json.loads(mv.sh(["ffprobe", "-v", "error", "-show_streams", "-of", "json", final]).stdout)["streams"]
    v = next(s for s in probe if s["codec_type"] == "video")
    cap_words = sum(len(p["text"].split()) for p in ph)
    chap_ok = len(chapters) >= 3 and chapters[0][0] == 0 and all(chapters[i + 1][0] - chapters[i][0] >= 10 for i in range(len(chapters) - 1))
    qa = {"slug": slug, "duration_s": round(dur, 2), "size_mb": round(size / 1e6, 1), "resolution": f'{v["width"]}x{v["height"]}',
          "lufs": float(lufs[-1]) if lufs else None, "black_segments": black, "caption_words": cap_words, "script_words": len(words),
          "chapters": [[ts(t if n else 0), c] for n, (t, c) in enumerate(chapters)], "chapters_ok": chap_ok,
          "description_chars": len(desc), "voice": f"kokoro {S.get('voice', VOICE)}", "link": link}
    qa["pass"] = bool(v["width"] == 1920 and v["height"] == 1080 and not black and qa["lufs"] is not None and -16 <= qa["lufs"] <= -12
                      and cap_words == len(words) and chap_ok and len(desc) <= 4900 and size < 95e6 and 60 <= dur <= 900)
    json.dump(qa, open(f"{out}/qa.json", "w"), indent=1); print(json.dumps(qa, indent=1))


if __name__ == "__main__":
    main()
