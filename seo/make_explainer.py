#!/usr/bin/env python3
"""ValuEdge SEO/AEO explainer v2: seo/scripts/<slug>.json -> Kokoro voice -> motion film (every frame a pure function
of t, rendered by headless Chromium) -> music bed ducked under the voice -> 16:9 MP4 with word-highlight captions,
.srt, transcript, YouTube description with chapters, contact sheet and QA report.

usage: python3 seo/make_explainer.py seo/scripts/<slug>.json [--stills-only] [--workers N]
Outputs in out/seo/<slug>/. Independent of the Shorts pipeline: imports make_video only for kokoro()/sh()/duration().
"""
import argparse, base64, hashlib, json, math, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT); sys.path.insert(0, os.path.join(ROOT, "seo"))
import make_video as mv  # noqa: E402
import audio as AU  # noqa: E402

FPS = 30
VOICE = os.environ.get("SEO_VOICE", "af_heart")


def phrases(words, maxw=8):
    clauses, cur = [], []
    for i, w in enumerate(words):
        cur.append(i)
        if re.search(r"[.!?,;:]$", w["w"]): clauses.append(cur); cur = []
    if cur: clauses.append(cur)
    merged = []
    for c in clauses:
        if merged and (len(c) <= 2 or len(merged[-1]) <= 2) and len(merged[-1]) + len(c) <= maxw + 1: merged[-1] = merged[-1] + c
        else: merged.append(c)
    out = []
    for c in merged:
        k = max(1, math.ceil(len(c) / maxw)); size = math.ceil(len(c) / k)
        out += [c[i:i + size] for i in range(0, len(c), size)]
    res = [{"words": p, "s": words[p[0]]["s"], "e": words[p[-1]]["e"]} for p in out]
    for j in range(len(res) - 1): res[j]["e"] = min(res[j]["e"], res[j + 1]["s"] - 0.06)
    return res


def ts(t): t = int(t); return f"{t // 60}:{t % 60:02d}"
def srt_t(t): ms = int(round(t * 1000)); return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def shoot(hp, frames, outdir, prefix):
    """Screenshot selected frames (for stills / thumbnail) in one browser."""
    js = os.path.join(outdir, "_list.json"); json.dump(frames, open(js, "w"))
    mv.sh(["node", "-e", f"""
const fs=require('fs');(async()=>{{const {{browser}}=await import('{ROOT}/tools/serve.mjs');const br=await browser();
const pg=await br.newPage({{viewport:{{width:1920,height:1080}}}});pg.on('pageerror',e=>{{console.log('[err]',e.message);process.exitCode=1;}});
await pg.goto('file://{hp}');await pg.waitForFunction(()=>window.ready);await pg.evaluate(()=>document.fonts.ready);
for(const f of JSON.parse(fs.readFileSync('{js}'))){{await pg.evaluate(t=>window.renderAt(t),f/{FPS});
await pg.screenshot({{path:'{outdir}/{prefix}'+String(f).padStart(5,'0')+'.jpg',type:'jpeg',quality:90}});}}await br.close();}})()"""], cwd=ROOT)
    os.remove(js)


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("script"); ap.add_argument("--stills-only", action="store_true"); ap.add_argument("--ignore-gate", action="store_true")
    ap.add_argument("--workers", type=int, default=max(1, os.cpu_count() or 2))
    a = ap.parse_args()
    S = json.load(open(a.script)); slug = S["slug"]
    out = os.path.join(ROOT, "out", "seo", slug); work = os.path.join(ROOT, "work", "seo", slug)
    os.makedirs(out, exist_ok=True); os.makedirs(work, exist_ok=True)
    beats = S["beats"]
    for i, b in enumerate(beats):
        if not re.search(r"[.!?]['\"]?$", b["text"].strip()): raise SystemExit(f"beat {i} must end a sentence: {b['text']}")
        if b["scene"] not in S["scenes"]: raise SystemExit(f"beat {i}: unknown scene {b['scene']}")

    # 1. voice (offline Kokoro), cached by the exact text + voice + speed
    key = hashlib.sha1(json.dumps([[b["text"] for b in beats], S.get("voice", VOICE), S.get("speed", 1.0)] + ([[b.get("say") for b in beats]] if any(b.get("say") for b in beats) else [])).encode()).hexdigest()[:12]
    voice, wj = f"{work}/voice-{key}.mp3", f"{work}/words-{key}.json"
    if os.path.exists(voice) and os.path.exists(wj): words = json.load(open(wj)); print("voice: reused", key)
    else:
        # optional per-beat "say": pronunciation-only respelling (e.g. "V O O" for VOO); captions keep "text"
        vb = [dict({"text": b["text"]}, **({"say": b["say"]} if b.get("say") else {})) for b in beats]
        words = mv.kokoro(vb, voice, S.get("voice", VOICE), S.get("speed", 1.0), S.get("pace", 1.0))
        json.dump(words, open(wj, "w"))
    lead = float(S.get("lead_s", 0.9))  # silent lead-in: the hook card is fully on screen (clean thumbnail) before the first word
    if lead > 0:
        padded = f"{work}/voice-{key}-lead.wav"
        if not os.path.exists(padded):
            mv.sh(["ffmpeg", "-v", "error", "-y", "-i", voice, "-af", f"adelay={int(lead * 1000)}:all=1", padded])
        voice = padded; words = [dict(w, s=w["s"] + lead, e=w["e"] + lead) for w in words]
    adur = mv.duration(voice)
    starts, k = [], 0
    for b in beats: starts.append(words[k]["s"]); k += len(b["text"].split())
    assert k == len(words), (k, len(words))
    starts[0] = 0.0
    end = adur + S.get("tail_s", 2.2)

    # 2. scene instances (consecutive beats on the same scene), chapters
    scenes, chapters = [], []
    for i, b in enumerate(beats):
        if b.get("chapter"): chapters.append({"t": starts[i], "title": b["chapter"], "step": b.get("step")})
        if scenes and scenes[-1]["id"] == b["scene"]: scenes[-1]["ev"].append(starts[i]); scenes[-1]["beats"].append(i)
        else: scenes.append({"id": b["scene"], "type": S["scenes"][b["scene"]]["type"], "data": json.loads(json.dumps(S["scenes"][b["scene"]])), "start": starts[i], "ev": [starts[i]], "beats": [i]})
    # word cues: "at": [beat_in_scene, word_in_beat] -> {"t": that word's start time}
    first_word = [sum(len(x["text"].split()) for x in beats[:i]) for i in range(len(beats))]
    def resolve(node, sc):
        if isinstance(node, dict):
            for kk, vv in list(node.items()):
                if (kk == "at" or kk.endswith("_at")) and isinstance(vv, list):
                    gi = sc["beats"][vv[0]]; n = len(beats[gi]["text"].split())
                    if vv[1] >= n: raise SystemExit(f"cue {vv} beyond beat {gi} ({n} words) in scene {sc['id']}")
                    node[kk] = {"t": words[first_word[gi] + vv[1]]["s"], "word": words[first_word[gi] + vv[1]]["w"]}
                else: resolve(vv, sc)
        elif isinstance(node, list):
            for x in node: resolve(x, sc)
    for sc in scenes:
        resolve(sc["data"], sc)
        if sc["data"].get("closes_file"):
            cf = json.load(open(os.path.join(ROOT, sc["data"]["closes_file"]))); sc["data"]["closes"] = cf["closes"]
            if sc["data"].get("closes2_key"): sc["data"]["closes2"] = cf[sc["data"]["closes2_key"]]  # optional second series (e.g. buy and hold)
    for j, s in enumerate(scenes): s["end"] = scenes[j + 1]["start"] if j + 1 < len(scenes) else end + 1
    chapters[0]["t"] = 0.0
    logo = "data:image/png;base64," + base64.b64encode(open(os.path.join(ROOT, "assets", "avatar.png"), "rb").read()).decode()
    for s in scenes:
        if s["type"] == "end": s["data"] = dict(s["data"], logo=logo)
    end_at = next((s["start"] for s in scenes if s["type"] == "end"), end + 10)
    ph = phrases(words)
    # quality gate (seo/quality_gate.py, built on the vendored skills in seo/skills): hook, packaging, query test,
    # answer block, sources, mid-roll CTA, humanizer, claims. Runs before any rendering so a weak script never costs a render.
    sys.path.insert(0, os.path.join(ROOT, "seo")); import quality_gate
    timing = {"beat_starts": [round(float(x), 3) for x in starts], "duration": round(float(end), 3)}
    json.dump(timing, open(f"{out}/timing.json", "w"))
    gate = quality_gate.gate(S, timing); json.dump(gate, open(f"{out}/gate.json", "w"), indent=1)
    if not gate["pass"] and not a.ignore_gate:
        print(json.dumps({"gate": "FAIL", "failed": [k for k, v in gate.items() if isinstance(v, dict) and not v["ok"]], "report": f"{out}/gate.json"}, indent=1)); sys.exit(2)
    film = {"w": 1920, "h": 1080, "fps": FPS, "dur": end, "scenes": scenes, "chapters": chapters, "steps": S.get("steps", 5),
            "words": [{"w": w["w"], "s": w["s"], "e": w["e"]} for w in words], "phrases": ph, "logo": logo, "end_card_at": end_at,
            "thumb": S.get("thumb"), "thumb_until": lead, "look": S.get("look")}
    fdir = os.path.join(ROOT, "seo", "film")
    css = open(fdir + '/film.css').read()
    if S.get("look"):  # a look = its own stylesheet + embedded fonts (OFL, seo/film/fonts), so frames never depend on system fonts
        fonts = {"Plex Cond": [("ibm-plex-sans-condensed-latin-600-normal", 600), ("ibm-plex-sans-condensed-latin-700-normal", 700)],
                 "Plex Sans": [("ibm-plex-sans-latin-400-normal", 400), ("ibm-plex-sans-latin-500-normal", 500), ("ibm-plex-sans-latin-600-normal", 600)],
                 "Plex Mono": [("ibm-plex-mono-latin-400-normal", 400)]}
        css += "".join(f"@font-face{{font-family:'{fam}';font-weight:{w};src:url(data:font/woff2;base64,"
                       + base64.b64encode(open(f"{fdir}/fonts/{fn}.woff2", "rb").read()).decode() + ")}" for fam, fl in fonts.items() for fn, w in fl)
        css += open(f"{fdir}/film-{S['look']}.css").read()
    html = (f"<!doctype html><html><head><meta charset='utf-8'><style>{css}</style></head>"
            f"<body><div id='stage'></div><script>window.FILM={json.dumps(film)};</script><script>{open(fdir + '/engine.js').read()}</script>"
            "<script>(function(){{function go(){{var m=location.hash.match(/t=([0-9.]+)/);if(m)renderAt(parseFloat(m[1]));var z=location.hash.match(/z=([0-9.]+)/);if(z)document.documentElement.style.zoom=z[1];}}go();window.addEventListener('hashchange',go);}})();</script></body></html>")
    hp = f"{work}/film.html"; open(hp, "w").write(html)

    # 3. captions, transcript, description
    open(f"{out}/captions.srt", "w").write("".join(f"{j + 1}\n{srt_t(p['s'])} --> {srt_t(p['e'] + 0.2)}\n{' '.join(words[i]['w'] for i in p['words'])}\n\n" for j, p in enumerate(ph)))
    open(f"{out}/transcript.txt", "w").write("\n\n".join(b["text"] for b in beats) + "\n")
    link = S["destination"] + ("&" if "?" in S["destination"] else "?") + "utm_source=youtube&utm_medium=organic_video&utm_campaign=seo_aeo&utm_content=" + slug
    desc = S["description"].replace("{LINK}", link).replace("{CHAPTERS}", "\n".join(f"{ts(c['t'])} {c['title']}" for c in chapters))
    open(f"{out}/description.txt", "w").write(desc)
    nf = int(math.ceil(end * FPS)); thumb_f = int(S.get("thumbnail_s", 0.4 if S.get("thumb") else 0.8) * FPS)

    # 4. stills: two frames per scene + the thumbnail frame -> contact sheet (look at it before the full render)
    sd = f"{work}/stills"; os.makedirs(sd, exist_ok=True)
    for f in os.listdir(sd): os.remove(os.path.join(sd, f))
    sample = sorted({min(nf - 1, int((s["start"] + max(0.6, min(s["end"] - s["start"], 90) * f)) * FPS)) for s in scenes for f in (0.15, 0.9)} | {thumb_f})
    shoot(hp, sample, sd, "s")
    os.replace(f"{sd}/s{thumb_f:05d}.jpg", f"{out}/thumbnail_frame.jpg") if os.path.exists(f"{sd}/s{thumb_f:05d}.jpg") else None
    imgs = sorted(x for x in os.listdir(sd) if x.endswith(".jpg")); cols = 4
    mv.sh(["ffmpeg", "-v", "error", "-y"] + sum([["-i", f"{sd}/{x}"] for x in imgs], []) + ["-filter_complex",
          "".join(f"[{i}]scale=480:270[s{i}];" for i in range(len(imgs))) + "".join(f"[s{i}]" for i in range(len(imgs)))
          + f"xstack=inputs={len(imgs)}:layout=" + "|".join(f"{(i % cols) * 480}_{(i // cols) * 270}" for i in range(len(imgs))) + ":fill=black[o]",
          "-map", "[o]", f"{out}/sheet.jpg"])
    if a.stills_only:
        print(json.dumps({"duration": round(end, 1), "frames": nf, "stills": len(imgs), "sheet": f"{out}/sheet.jpg", "stills_dir": sd,
                          "thumbnail": f"{out}/thumbnail_frame.jpg", "gate": {k: v["ok"] for k, v in gate.items() if isinstance(v, dict)}, "chapters": [[ts(c["t"]), c["title"]] for c in chapters],
                          "scenes": [[s["id"], round(s["start"], 1), round(s["end"] - s["start"], 1)] for s in scenes], "words": len(words)}, indent=1)); return

    # 5. frames in parallel workers, then encode
    fr = f"{work}/frames-{key}"; os.makedirs(fr, exist_ok=True)
    W = a.workers; step_n = math.ceil(nf / W)
    procs = [subprocess.Popen(["node", f"{fdir}/render_frames.mjs", hp, fr, str(FPS), str(i * step_n), str(min(nf, (i + 1) * step_n))], cwd=ROOT) for i in range(W)]
    if any(p.wait() for p in procs): raise SystemExit("frame render failed")
    vid = f"{work}/video.mp4"
    mv.sh(["ffmpeg", "-v", "error", "-y", "-framerate", str(FPS), "-i", f"{fr}/f%05d.jpg", "-frames:v", str(nf), "-c:v", "libx264", "-preset", "medium",
           "-crf", "19", "-pix_fmt", "yuv420p", "-r", str(FPS), vid])

    # 6. audio: voice + ducked bed + soft whooshes on scene changes, two-pass loudnorm
    aud = f"{work}/mix.m4a"
    amix = AU.mix(voice, end, [s["start"] for s in scenes[1:]], work, aud, seed=int(key, 16) % 4)
    final = f"{out}/{slug}.mp4"
    mv.sh(["ffmpeg", "-v", "error", "-y", "-i", vid, "-i", aud, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "copy", "-shortest", "-movflags", "+faststart", final])

    # 7. QA
    dur = mv.duration(final); size = os.path.getsize(final)
    st = subprocess.run(["ffmpeg", "-hide_banner", "-i", final, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    lufs = re.findall(r"I:\s+(-?[\d.]+) LUFS", st); tp = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", st)
    black = re.findall(r"black_start:([\d.]+)", subprocess.run(["ffmpeg", "-hide_banner", "-i", final, "-vf", "blackdetect=d=0.5:pix_th=0.05", "-an", "-f", "null", "-"], capture_output=True, text=True).stderr)
    probe = json.loads(mv.sh(["ffprobe", "-v", "error", "-show_streams", "-of", "json", final]).stdout)["streams"]
    v = next(s for s in probe if s["codec_type"] == "video")
    cap_words = sum(len(p["words"]) for p in ph)
    chap_ok = len(chapters) >= 3 and chapters[0]["t"] == 0 and all(chapters[i + 1]["t"] - chapters[i]["t"] >= 10 for i in range(len(chapters) - 1))
    pk = S["primary_keyword"].lower(); first160 = desc[:160].lower()
    longest = max(s["end"] - s["start"] for s in scenes[:-1]) if len(scenes) > 1 else 0
    qa = {"slug": slug, "duration_s": round(dur, 2), "size_mb": round(size / 1e6, 1), "resolution": f'{v["width"]}x{v["height"]}', "fps": FPS,
          "lufs": float(lufs[-1]) if lufs else None, "true_peak_dbfs": float(tp[-1]) if tp else None, "black_segments": black,
          "caption_words": cap_words, "script_words": len(words), "chapters": [[ts(c["t"]), c["title"]] for c in chapters], "chapters_ok": chap_ok,
          "title_chars": len(S["title"]), "keyword_in_description_first_160": all(w in first160 for w in pk.split()),
          "description_chars": len(desc), "longest_scene_s": round(longest, 1), "thumbnail_offset_ms": int(thumb_f * 1000 / FPS),
          "voice": f"kokoro {S.get('voice', VOICE)}", "link": link, "mix": amix, "gate": {k: v["ok"] for k, v in gate.items() if isinstance(v, dict)},
          "hook_score": gate["hook"]["score"]}
    qa["pass"] = bool(v["width"] == 1920 and v["height"] == 1080 and not black and qa["lufs"] is not None and -15 <= qa["lufs"] <= -13
                      and (qa["true_peak_dbfs"] is None or qa["true_peak_dbfs"] <= -0.9) and cap_words == len(words) and chap_ok
                      and len(S["title"]) <= 60 and qa["keyword_in_description_first_160"] and len(desc) <= 4900 and size < 95e6 and 60 <= dur <= 900 and gate["pass"])
    json.dump(qa, open(f"{out}/qa.json", "w"), indent=1); print(json.dumps(qa, indent=1))


if __name__ == "__main__":
    main()
