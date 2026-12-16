"""Audio for the SEO explainers: a calm original music bed, soft scene-change whooshes, and the mix
(music ducked under the voice with a sidechain, then two-pass loudnorm to -14 LUFS / -1.2 dBTP).
Uses audio_lib primitives read-only; nothing here touches the Shorts pipeline."""
import json, os, re, subprocess, sys
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import audio_lib as A  # noqa: E402

SR = A.SR
CHORDS = [[53, 57, 60, 64], [48, 52, 55, 59], [55, 59, 62, 65], [57, 60, 64, 67]]  # Fmaj7, Cmaj7, G7, Am7
BASS = [41, 36, 43, 45]


def bed(dur, bpm=76, seed=0):
    beat = 60 / bpm; bar_s = 4 * beat; N = int((dur + 2) * SR); out = np.zeros(N)
    t, bar = 0.0, 0
    rot = seed % 4
    while t < dur + 1:
        ch, bs = CHORDS[(bar + rot) % 4], BASS[(bar + rot) % 4]
        pad = sum(A.tone(A.hz(m), bar_s + 0.6, 0.6, 3.5, (1, 0.25), d) for m in ch for d in (-0.0025, 0.0025))
        A.add(out, pad * 0.05, t)
        A.add(out, A.pluck(A.hz(bs), 1.4) * 0.30, t); A.add(out, A.pluck(A.hz(bs + 7), 1.0) * 0.16, t + 2 * beat)
        if bar >= 1:  # soft arpeggio in eighths, every other bar thinner
            notes = ch[1:] + [ch[0] + 12]
            for k in range(8 if bar % 2 == 0 else 4):
                A.add(out, A.pluck(A.hz(notes[k % 4] + 12), 0.5) * 0.06, t + k * beat / 2)
        bar += 1; t += bar_s
    fade = np.ones(N); fi = int(1.5 * SR); fade[:fi] = np.linspace(0, 1, fi)
    fo0 = int((dur - 2.5) * SR); fade[fo0:] = np.linspace(1, 0, N - fo0).clip(0)
    return (out * fade)[: int(dur * SR)]


def sfx(dur, cuts):
    out = np.zeros(int(dur * SR) + SR)
    for c in cuts:
        A.add(out, A.whoosh(0.45, 0.04, 0.25) * 0.10, max(0, c - 0.22))
    return out[: int(dur * SR)]


def run(cmd): return subprocess.run(cmd, check=True, capture_output=True, text=True)


def mix(voice_mp3, dur, cuts, work, out_m4a, seed=0):
    A.save(f"{work}/bed.wav", bed(dur, seed=seed)); A.save(f"{work}/sfx.wav", sfx(dur, cuts))
    graph = ("[0:a]aresample=48000,apad,atrim=0:{d}[v];[1:a]aresample=48000,volume=0.55,equalizer=f=2500:t=q:w=1.2:g=-5[m];"
             "[v]asplit=2[v1][vk];[m][vk]sidechaincompress=threshold=0.02:ratio=8:attack=25:release=450:makeup=1[md];"
             "[2:a]aresample=48000[s];[v1][md][s]amix=inputs=3:normalize=0:duration=first[a]").format(d=dur)
    pre = f"{work}/premix.wav"
    run(["ffmpeg", "-v", "error", "-y", "-i", voice_mp3, "-i", f"{work}/bed.wav", "-i", f"{work}/sfx.wav", "-filter_complex", graph, "-map", "[a]", "-ac", "2", pre])
    st = run(["ffmpeg", "-hide_banner", "-i", pre, "-af", "loudnorm=I=-14:TP=-1.6:LRA=11:print_format=json", "-f", "null", "-"]).stderr
    m = json.loads(st[st.rindex("{"):st.rindex("}") + 1])
    ln = (f"loudnorm=I=-14:TP=-1.6:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
          f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
    # brick-wall at -2 dBFS after loudnorm: AAC encoding pushed true peak to -0.6 dBTP on 2026-12-16 (QA limit -0.9)
    run(["ffmpeg", "-v", "error", "-y", "-i", pre, "-af", ln + ",aresample=48000,alimiter=limit=0.79:attack=2:release=50:level=disabled", "-c:a", "aac", "-b:a", "192k", out_m4a])
    # music level relative to voice (gated RMS), for QA
    return {"premix_lufs": float(m["input_i"])}
