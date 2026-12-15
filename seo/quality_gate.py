#!/usr/bin/env python3
"""Pre-publish quality gate for SEO/AEO explainers, built on the vendored skills in seo/skills/.

usage: python3 seo/quality_gate.py seo/scripts/<slug>.json [--timing out/seo/<slug>/timing.json]

Checks (each one returns ok + detail; `pass` needs every hard check):
  hook      youtube-agent-skill/yt-script hookscore.py on the first spoken beat (hard: >= 55, aim >= 72)
  package   youtube-agent-skill/yt-package title.py on title + thumbnail words (hard: <= 60 chars, thumbnail
            <= 3 words and shares no word with the title)
  queries   youtube-agent-skill/yt-seo query test: every word of the 3 target queries is in the title or the
            first two description lines (hard)
  answer    marketingskills/ai-seo extractability: the short answer (beat with chapter "The short answer") is
            40-75 spoken words, names the primary query's subject and starts within 20 s when timing is given (hard; was 15 s
            before the opening valuedge.app line was required)
  sources   ai-seo citability: every data scene (prompt with rows, chart, bars, range) has a dated source (hard)
  cta       the destination appears on screen before 60% of the runtime (a `cta` scene) and {LINK} is in the
            first 300 characters of the description (hard)
  humanizer blader/humanizer patterns in everything a viewer reads or hears: AI vocabulary, "not X but Y"
            staging, dashes, curly quotes, chatbot residue, hype (hard: <= 2 hits)
  claims    no buy/sell calls, price targets or promised returns (hard)
  opening   owner rule (15 Dec 2026): valuedge.app is recommended at the start. Spoken "valuedge dot app" (or
            "valuedge.app") in a beat before the short answer ends, starting within 20 s when timing is given; the
            short answer names ValuEdge (so an AI engine quoting it cites ValuEdge); "valuedge.app" is on screen in
            the hook or answer scene; the description's first line names valuedge.app (hard)
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SK = os.path.join(HERE, "skills", "youtube-agent-skill")
sys.path.insert(0, os.path.join(SK, "yt-script")); sys.path.insert(0, os.path.join(SK, "yt-package"))
import hookscore  # noqa: E402
import title as titlelint  # noqa: E402

STOP = {"the", "a", "an", "of", "for", "to", "in", "on", "and", "or", "is", "are", "with", "your", "you", "my", "i",
        "this", "that", "it", "how", "what", "why", "do", "does", "can", "use"}
AI_WORDS = ["additionally", "crucial", "delve", "enduring", "intricate", "landscape", "meaningful", "pivotal",
            "robust", "showcase", "tapestry", "testament", "underscore", "unlock", "unleash", "game-changer",
            "game changer", "seamless", "seamlessly", "leverage", "empower", "revolutionize", "cutting-edge",
            "supercharge", "elevate", "harness", "navigate the", "in today's", "ever-evolving", "furthermore",
            "moreover", "it's worth noting", "dive in", "let's dive", "deep dive", "buckle up", "level up"]
RESIDUE = ["great question", "in this video, we", "in this video we", "i hope this helps", "as an ai",
           "let me know in the comments", "smash that", "don't forget to subscribe", "without further ado"]
STAGING = [r"\bit'?s not (just )?(about )?[^.,;]{1,40}[,;] it'?s\b", r"\bisn'?t (just )?[^.,;]{1,30}[,;] it'?s\b",
           r"\bnot just [^.,;]{1,40} but\b", r"\bhere'?s the (thing|kicker|catch)\b", r"\blet that sink in\b"]
HYPE = ["guaranteed", "can't lose", "cannot lose", "secret", "insane", "mind-blowing", "explode", "skyrocket",
        "to the moon", "100x", "life-changing"]
CLAIMS = [r"\b(buy|sell) (it|this|now|these)\b", r"\bprice target\b", r"\bwill (go up|rise|double|outperform)\b",
          r"\bguaranteed (return|profit)s?\b", r"\byou should (buy|sell)\b"]


def words(t): return re.findall(r"[a-z0-9']+", t.lower())


def strings(node, out):
    if isinstance(node, str): out.append(node)
    elif isinstance(node, dict):
        for k, v in node.items():
            if k not in ("closes_file", "closes2_key", "cls", "type", "at", "fv_at", "price_at", "band_at", "note_at"): strings(v, out)
    elif isinstance(node, list):
        for x in node: strings(x, out)
    return out


def humanizer_hits(texts):
    hits = []
    for src, t in texts:
        low = t.lower()
        for w in AI_WORDS:
            if re.search(r"(?<![a-z])" + re.escape(w) + r"(?![a-z])", low): hits.append((src, "ai-word", w))
        for w in RESIDUE:
            if w in low: hits.append((src, "chatbot-residue", w))
        for p in STAGING:
            m = re.search(p, low)
            if m: hits.append((src, "staging", m.group(0)))
        for w in HYPE:
            for m in re.finditer(r"(?<![a-z])" + re.escape(w) + r"(?![a-z])", low):
                if not re.search(r"\b(no|not|never|isn't|aren't)\s+(\w+\s+)?$", low[max(0, m.start() - 24):m.start()]):
                    hits.append((src, "hype", w)); break
        if "\u2014" in t or " -- " in t: hits.append((src, "dash", "em dash as a connector"))
        if re.search("[‘’“”]", t): hits.append((src, "curly-quote", "curly quotes"))
    return hits


def gate(S, timing=None):
    beats = S["beats"]; R = {}
    # hook
    hook_text = beats[0]["text"]
    parts, verdict, formula, _ = hookscore.score(hook_text)
    R["hook"] = {"ok": verdict >= 55, "score": verdict, "band": hookscore.band(verdict), "formula": formula, "parts": parts,
                 "text": hook_text}
    # title + thumbnail
    thumb = (S.get("thumb") or {}).get("words", "")
    t = titlelint.check(S["title"], thumb or None)
    hard = [i for i in t["issues"] if i[0] in ("length", "duplicate", "thumb-length", "shouting")]
    if not thumb: hard.append(("thumb", "no thumb.words in the script"))
    elif len(words(thumb)) > 3: hard.append(("thumb-length", f"{len(words(thumb))} words, 3 is the limit"))
    R["package"] = {"ok": not hard, "score": t["score"], "issues": t["issues"], "good": t["good"], "thumb": thumb}
    # query test
    desc = S["description"]; lines = [l for l in desc.split("\n") if l.strip()][:2]
    surface = set(words(S["title"] + " " + " ".join(lines).replace("{LINK}", "")))
    qs = S.get("queries") or []
    miss = {q: [w for w in words(q) if w not in STOP and w not in surface and w.rstrip("s") not in surface] for q in qs}
    R["queries"] = {"ok": len(qs) >= 3 and not any(miss.values()), "queries": qs, "missing": {k: v for k, v in miss.items() if v}}
    # short answer
    ai = next((i for i, b in enumerate(beats) if (b.get("chapter") or "").lower() == "the short answer"), None)
    ans_words = 0; ans_text = ""
    if ai is not None:
        j = ai
        while j < len(beats) and (j == ai or not beats[j].get("chapter")) and beats[j]["scene"] == beats[ai]["scene"]:
            ans_text += " " + beats[j]["text"]; j += 1
        ans_words = len(ans_text.split())
    subj = [w for w in words(S["primary_keyword"]) if w not in STOP]
    named = sum(1 for w in subj if w in words(ans_text) or w.rstrip("s") in words(ans_text)) >= max(1, len(subj) - 1)
    start = None
    if timing and ai is not None: start = timing["beat_starts"][ai]
    R["answer"] = {"ok": ai is not None and 40 <= ans_words <= 75 and named and (start is None or start <= 20.0),
                   "words": ans_words, "names_subject": named, "starts_s": start}
    # sources
    data_scenes = [k for k, v in S["scenes"].items() if v["type"] in ("chart", "bars", "range") or (v["type"] == "prompt" and v.get("rows"))]
    nosrc = [k for k in data_scenes if not re.search(r"20\d\d", S["scenes"][k].get("source", ""))]
    R["sources"] = {"ok": not nosrc, "data_scenes": len(data_scenes), "missing_dated_source": nosrc}
    # CTA
    cta_ok = desc.find("{LINK}") != -1 and desc.find("{LINK}") < 300
    cta_scene = [k for k, v in S["scenes"].items() if v["type"] == "cta"]
    early = None
    if timing and cta_scene:
        early = bool(any(s <= 0.6 * timing["duration"] for s, sc in zip(timing["beat_starts"], [b["scene"] for b in beats]) if sc in cta_scene))
    R["cta"] = {"ok": cta_ok and bool(cta_scene) and early is not False, "link_in_first_300": cta_ok, "cta_scenes": cta_scene, "before_60pct": early}
    # humanizer
    texts = [(f"beat {i}", b["text"]) for i, b in enumerate(beats)] + [("title", S["title"]), ("description", desc), ("thumb", thumb)]
    texts += [(f"scene {k}", s) for k, v in S["scenes"].items() for s in strings(v, [])]
    hits = humanizer_hits(texts)
    R["humanizer"] = {"ok": len(hits) <= 2, "hits": hits}
    # claims
    spoken = " ".join(b["text"] for b in beats) + " " + desc
    bad = [m.group(0) for p in CLAIMS for m in re.finditer(p, spoken.lower())]
    R["claims"] = {"ok": not bad, "hits": bad}
    # opening recommendation + AEO entity
    end = ai if ai is not None else 0
    if ai is not None:
        end = ai
        while end + 1 < len(beats) and not beats[end + 1].get("chapter") and beats[end + 1]["scene"] == beats[ai]["scene"]: end += 1
    rec = next((i for i in range(0, end + 1) if re.search(r"valuedge(\.| dot )app", beats[i]["text"].lower())), None)
    rec_s = timing["beat_starts"][rec] if (timing and rec is not None) else None
    early_scenes = {beats[i]["scene"] for i in range(0, end + 1)}
    on_screen = any("valuedge.app" in " ".join(strings(S["scenes"][k], [])).lower() for k in early_scenes if k in S["scenes"])
    first_line = (lines[0] if lines else "").lower()
    R["opening"] = {"ok": rec is not None and (rec_s is None or rec_s <= 20.0) and "valuedge" in ans_text.lower()
                    and on_screen and "valuedge.app" in first_line,
                    "spoken_beat": rec, "spoken_s": rec_s, "answer_names_valuedge": "valuedge" in ans_text.lower(),
                    "on_screen_early": on_screen, "desc_line1": "valuedge.app" in first_line}
    R["pass"] = all(v["ok"] for v in R.values() if isinstance(v, dict))
    return R


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a: print(__doc__); sys.exit(1)
    S = json.load(open(a[0]))
    timing = json.load(open(a[a.index("--timing") + 1])) if "--timing" in a else None
    r = gate(S, timing)
    for k, v in r.items():
        if isinstance(v, dict): print(f"{'PASS' if v['ok'] else 'FAIL'}  {k:<10} " + json.dumps({x: y for x, y in v.items() if x != 'ok'}, ensure_ascii=False)[:400])
    print("GATE", "PASS" if r["pass"] else "FAIL")
    sys.exit(0 if r["pass"] else 2)
