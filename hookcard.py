"""On-screen hook headline for the first ~2.8 s: 3–7 big words that say what the video is about with the sound off.
Words pop in one by one from frame 0; words wrapped in *stars* get the yellow highlight (numbers, the twist word).
Drawn with PIL as transparent PNG frames and overlaid by make_video.py (script field "hook_text").

    python3 hookcard.py "A *\\$40* stock sold for *1 cent*" /tmp/hook
"""
import math, os, re, sys
from PIL import Image, ImageDraw, ImageFont

W, H = 1080, 560           # overlay size; its top sits at HOOK_Y in the 1080x1920 frame
HOOK_Y = 330               # text block centred near 32 % of the height: below the IG/TikTok top bar, above the captions
SS = 2
INK = (32, 20, 32)
YELLOW = (255, 214, 64)
FONT = "/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf"
STAGGER = 0.11             # seconds between words
HOLD_END = 2.75            # the headline leaves here (seconds)
OUT = 0.16


def font(size):
    for p in (FONT, "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"):
        if os.path.exists(p): return ImageFont.truetype(p, size * SS)
    return ImageFont.load_default()


def parse(text):
    """'A *$40* stock' -> [('A', False), ('$40', True), ('stock', False)]; a starred phrase highlights every word in it."""
    out = []
    for m in re.finditer(r"\*([^*]+)\*|(\S+)", text.strip()):
        if m.group(1): out.append((m.group(1).strip(), True))   # a starred phrase stays on one line, one slab
        else: out.append((m.group(2), False))
    return out


def layout(words, size):
    """greedy line wrap at 960 px; returns lines of (word, hi, width) and the font."""
    f = font(size); d = ImageDraw.Draw(Image.new("RGBA", (8, 8))); sp = d.textlength(" ", font=f)
    lines, cur, cw = [], [], 0
    for w, hi in words:
        tw = d.textlength(w.upper(), font=f) + (2 * 18 * SS if hi else 0)   # room for the slab padding
        if cur and cw + sp + tw > 960 * SS: lines.append(cur); cur, cw = [], 0
        cur.append((w.upper(), hi, tw)); cw += (sp if len(cur) > 1 else 0) + tw
    if cur: lines.append(cur)
    return lines, f, sp


def fit(words):
    for size in (128, 116, 104, 94, 86, 78):
        lines, f, sp = layout(words, size)
        if len(lines) <= 3: return lines, f, sp, size
    return lines, f, sp, size


def ease_back(u, k=2.2):
    u = min(1, max(0, u)) - 1
    return 1 + (k + 1) * u ** 3 + k * u ** 2


def frame(t, plan):
    lines, f, sp, size = plan
    img = Image.new("RGBA", (W * SS, H * SS), (0, 0, 0, 0)); d = ImageDraw.Draw(img)
    lh = int(size * 1.12 * SS); y0 = (H * SS - lh * len(lines)) // 2
    out = 0.0  # the exit is applied to the whole block below
    k = 0
    for li, line in enumerate(lines):
        lw = sum(w for _, _, w in line) + sp * (len(line) - 1); x = (W * SS - lw) / 2
        cy = y0 + li * lh + lh / 2
        for word, hi, tw in line:
            # the first word is already full on frame 0 (frame 0 is never empty); the rest pop in one by one
            s = (1.0 if k <= 1 else ease_back((t - k * STAGGER) / 0.2)) * (1 - out); k += 1
            if s > 0.02:
                fs = font(max(8, int(size * s)))
                cx = x + tw / 2
                if hi:  # yellow slab behind the highlighted word
                    pad = 16 * SS * s; bw = d.textlength(word, font=fs)
                    d.rounded_rectangle([cx - bw / 2 - pad, cy - size * 0.55 * SS * s, cx + bw / 2 + pad, cy + size * 0.5 * SS * s],
                                        18 * SS * s, fill=YELLOW, outline=INK, width=int(7 * SS * s) or 1)
                    d.text((cx, cy + 4 * SS * s), word, font=fs, fill=INK, anchor="mm")
                else:
                    d.text((cx, cy + 4 * SS * s), word, font=fs, fill=(255, 255, 255), anchor="mm",
                           stroke_width=int(13 * SS * s) or 1, stroke_fill=INK)
            x += tw + sp
    img = img.resize((W, H), Image.LANCZOS)
    e = max(0.0, min(1.0, (t - HOLD_END) / OUT))
    if e > 0:  # whole headline flies up and fades
        a = img.getchannel("A").point(lambda v: int(v * (1 - e))); img.putalpha(a)
        moved = Image.new("RGBA", img.size, (0, 0, 0, 0)); moved.paste(img, (0, -int(90 * e * e))); img = moved
    return img


def duration():
    return HOLD_END + OUT


def render(text, out_dir, fps=30):
    plan = fit(parse(text)); os.makedirs(out_dir, exist_ok=True)
    n = int(math.ceil(duration() * fps)) + 1
    for i in range(n): frame(i / fps, plan).save(f"{out_dir}/h{i:04d}.png")
    return f"{out_dir}/h%04d.png", n


if __name__ == "__main__":
    print(render(sys.argv[1], sys.argv[2]))
