#!/usr/bin/env python3
"""ValuEdge TikTok slideshow builder: cartoon scenes from our own film engine + native TikTok text.

    python3 slides/make_slides.py slides/<slug>.json            # render scenes, then slides
    python3 slides/make_slides.py slides/<slug>.json --text-only # re-run only the text pass

Spec (slides/<slug>.json):
{
  "slug": "2026-12-02-slides",
  "title": "...",
  "film": "films/slides/<slug>.js",        # film module under web/, one shot per slide (beat i = slide i)
  "theme": {"style": "highlight", "strip": "white"},
  "slides": [
    {"text": "a $10,000 bet on japan in 1989", "position": "upper", "at": 0.7},
    ...
  ],
  "caption": "...", "hashtags": ["#stockmarkethistory"], "facts": [...], "sources": [...]
}

Per slide: `text` (one block, 1–3 short lines, `\\n` to break), `position` upper|top|center|bottom, and `at` (0–1,
where in the slide's beat the still is taken, default 0.75 so pops and poses have landed). Each slide is beat i of a
synthetic timing (40 frames per slide), so the film module stages slide i with `beat: i` and its usual shot API.

Output: out/slides/<slug>/tiktok/slide-NN.jpg (1080x1920), contact-sheet.png, manifest.json.
"""
import json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PER = 40  # frames per slide beat


def main():
    spec_path = os.path.abspath(sys.argv[1]); text_only = "--text-only" in sys.argv
    spec = json.load(open(spec_path))
    slug, slides = spec["slug"], spec["slides"]
    if not 4 <= len(slides) <= 8: sys.exit(f"{len(slides)} slides: use 5 to 7")
    work = f"{ROOT}/work/slides/{slug}"; out = f"{ROOT}/out/slides/{slug}"
    os.makedirs(f"{work}/frames", exist_ok=True)
    # synthetic timing: slide i = beat i, its words spread evenly so T.word() works too
    beats = []
    for i, s in enumerate(slides):
        a, b = i * PER, i * PER + PER - 1
        ws = s["text"].replace("\\n", " ").split()
        beats.append({"a": a, "b": b, "text": s["text"],
                      "words": [{"w": w, "f": a + 2 + k * (PER - 10) // max(1, len(ws)), "e": a + 2 + (k + 1) * (PER - 10) // max(1, len(ws))}
                                for k, w in enumerate(ws)]})
    timing = {"fps": 30, "frames": len(slides) * PER, "beats": beats}
    tpath = os.path.join(ROOT, "web", spec["film"].replace(".js", ".timing.json"))
    json.dump(timing, open(tpath, "w"))
    frames = [round(i * PER + (PER - 1) * float(s.get("at", 0.75))) for i, s in enumerate(slides)]
    if not text_only:
        env = {**os.environ, "FILM": spec["film"], "TIMING": spec["film"].replace(".js", ".timing.json"), "SCALE": "1"}
        r = subprocess.run(["node", f"{ROOT}/render.mjs", f"{work}/frames", ",".join(map(str, frames))], cwd=ROOT, env=env,
                           capture_output=True, text=True)
        print(r.stdout[-2000:], r.stderr[-2000:])
        if r.returncode: sys.exit("scene render failed")
    # text pass with the TikTok-native renderer (render_slides.py, MIT)
    rs = {"theme": {"style": "highlight", "strip": "white", **spec.get("theme", {})}, "slides": []}
    for s, f in zip(slides, frames):
        img = f"{work}/frames/f{f:04d}.jpg"
        if not os.path.exists(img): sys.exit(f"missing scene still {img}")
        rs["slides"].append({k: v for k, v in s.items() if k in ("text", "position", "style", "strip", "fg", "bg", "size")} | {"image": img, "layout": "background"})
    rsp = f"{work}/render_spec.json"; json.dump(rs, open(rsp, "w"), indent=1)
    r = subprocess.run([sys.executable, f"{ROOT}/slides/render_slides.py", rsp, "--out", out, "--no-instagram"],
                       capture_output=True, text=True)
    print(r.stderr[-3000:])
    if r.returncode: sys.exit("text render failed")
    print(f"slides: {out}/tiktok/  sheet: {out}/contact-sheet.png")


if __name__ == "__main__":
    main()
