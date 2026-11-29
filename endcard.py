"""Follow end card: a profile chip pops in, a cartoon glove taps "Follow", it flips to "Following".
Drawn with PIL as transparent PNG frames and overlaid by make_video.py on the script's `cta` beat.

    python3 endcard.py /tmp/card 60      # writes c0000.png … c0059.png for a quick look
"""
import math, os, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1080, 760          # overlay size; placed with its top at CARD_Y in the 1080x1920 frame
CARD_Y = 470              # leaves the captions (≈70 % height) and the top watermark clear
SS = 2                    # supersampling
INK = (32, 20, 32)        # same dark as the caption outline
GREEN = (24, 169, 87)
NAVY = (18, 32, 58)
FONT_DIR = "/usr/share/fonts/truetype/google-fonts"
TAP_T = 0.78              # seconds after the card starts
HANDLE = "@valuedge.app"   # Instagram and TikTok handle
AVATAR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets", "avatar.png")  # optional: the channels' profile picture


def font(size, w="Bold"):
    for p in (f"{FONT_DIR}/Poppins-{w}.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"):
        if os.path.exists(p): return ImageFont.truetype(p, size * SS)
    return ImageFont.load_default()


_AV = {}
def avatar(d):
    """the profile picture as a circle of diameter d (supersampled px), or None when assets/avatar.png is absent."""
    if d in _AV: return _AV[d]
    av = None
    if os.path.exists(AVATAR):
        im = Image.open(AVATAR).convert("RGBA"); s = min(im.size)
        im = im.crop(((im.width - s) // 2, (im.height - s) // 2, (im.width + s) // 2, (im.height + s) // 2))
        # a square logo reaches into its corners: pad it with its own background so the circle doesn't cut it
        P = int(s * 1.28); bg = Image.new("RGBA", (P, P), im.getpixel((4, 4))); bg.paste(im, ((P - s) // 2, (P - s) // 2)); im = bg
        im = im.resize((int(d), int(d)), Image.LANCZOS)
        mk = Image.new("L", im.size, 0); ImageDraw.Draw(mk).ellipse([0, 0, im.width - 1, im.height - 1], fill=255)
        im.putalpha(mk); av = im
    _AV[d] = av; return av


def ease_back(u, k=1.9):
    u = min(1, max(0, u)) - 1
    return 1 + (k + 1) * u ** 3 + k * u ** 2


def ease_out(u):
    u = min(1, max(0, u)); return 1 - (1 - u) ** 3


def glove(d, x, y, s, press):
    """cartoon glove pointing up-left with its fingertip at (x, y); s = scale, press squashes it."""
    o = 6 * SS * s; sq = 1 - 0.08 * press
    def P(px, py):  # local coords (fingertip at 0,0, hand below-right), rotated -28°
        a = math.radians(-28); px, py = px * s * SS, py * s * SS * sq
        return (x + px * math.cos(a) - py * math.sin(a), y + px * math.sin(a) + py * math.cos(a))
    def blob(pts, fill):
        d.polygon([P(*p) for p in pts], fill=INK)
        cx = sum(p[0] for p in pts) / len(pts); cy = sum(p[1] for p in pts) / len(pts)
        inner = [(cx + (px - cx) * 0.86, cy + (py - cy) * 0.86) for px, py in pts]
        d.polygon([P(*p) for p in inner], fill=fill)
    def ring(cx, cy, rx, ry, n=28):
        return [(cx + rx * math.cos(2 * math.pi * k / n), cy + ry * math.sin(2 * math.pi * k / n)) for k in range(n)]
    white, shade = (255, 255, 255), (226, 226, 236)
    blob([(-22, 10)] + [(22 * math.cos(math.pi + k * math.pi / 10), 22 * math.sin(math.pi + k * math.pi / 10) + 10) for k in range(11)]
         + [(22, 10), (24, 120), (-22, 120)], white)                          # index finger
    for cx in (40, 76, 108):                                                   # folded fingers
        blob(ring(cx, 112, 24, 30), shade if cx > 40 else white)
    blob(ring(58, 160, 74, 62), white)                                         # palm
    blob(ring(-20, 150, 26, 44), white)                                        # thumb
    blob([(10, 205), (112, 205), (118, 262), (4, 262)], (210, 210, 222))       # cuff


def frame(t, total):
    img = Image.new("RGBA", (W * SS, H * SS), (0, 0, 0, 0))
    u_in = ease_back(t / 0.26); a_in = min(1, t / 0.12)
    tapped = t >= TAP_T
    press = max(0.0, 1 - abs(t - TAP_T) / 0.09)
    sc = max(0.01, 0.55 + 0.45 * u_in) * (1 - 0.035 * press)
    cw, ch = 880, 300; cx, cy = W / 2, 250
    # card on its own layer so it can scale around its centre
    card = Image.new("RGBA", (cw * SS + 80 * SS, ch * SS + 80 * SS), (0, 0, 0, 0))
    cd = ImageDraw.Draw(card); m = 40 * SS
    sh = Image.new("RGBA", card.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle([m, m + 14 * SS, m + cw * SS, m + ch * SS + 14 * SS], 56 * SS, fill=(0, 0, 0, 120))
    card = Image.alpha_composite(card, sh.filter(ImageFilter.GaussianBlur(14 * SS))); cd = ImageDraw.Draw(card)
    cd.rounded_rectangle([m, m, m + cw * SS, m + ch * SS], 56 * SS, fill=(255, 255, 255), outline=INK, width=6 * SS)
    # avatar
    ax, ay, ar = m + 130 * SS, m + 112 * SS, 78 * SS
    cd.ellipse([ax - ar - 7 * SS, ay - ar - 7 * SS, ax + ar + 7 * SS, ay + ar + 7 * SS], fill=INK if os.path.exists(AVATAR) else GREEN)
    av = avatar(2 * ar)
    if av is not None:
        card.alpha_composite(av, (int(ax - ar), int(ay - ar)))
    else:
        cd.ellipse([ax - ar, ay - ar, ax + ar, ay + ar], fill=NAVY)
        cd.text((ax, ay + 4 * SS), "V", font=font(92), fill=(255, 255, 255), anchor="mm")
        cd.line([(ax - 30 * SS, ay + 44 * SS), (ax + 34 * SS, ay - 18 * SS)], fill=GREEN, width=10 * SS)
    # name + promise
    tx = m + 236 * SS
    cd.text((tx, m + 70 * SS), "ValuEdge", font=font(64), fill=INK, anchor="ls")
    cd.text((tx, m + 128 * SS), HANDLE, font=font(40, "Medium"), fill=(96, 96, 110), anchor="ls")
    # button
    bx0, by0, bx1, by1 = m + 236 * SS, m + 168 * SS, m + (cw - 44) * SS, m + 262 * SS
    bp = 6 * SS * press
    if not tapped:
        cd.rounded_rectangle([bx0 + bp, by0 + bp, bx1 - bp, by1 - bp], 48 * SS, fill=GREEN, outline=INK, width=5 * SS)
        cd.text(((bx0 + bx1) / 2, (by0 + by1) / 2 + 2 * SS), "+  Follow", font=font(52), fill=(255, 255, 255), anchor="mm")
    else:
        cd.rounded_rectangle([bx0 + bp, by0 + bp, bx1 - bp, by1 - bp], 48 * SS, fill=(236, 236, 242), outline=INK, width=5 * SS)
        mx, my = (bx0 + bx1) / 2 - 30 * SS, (by0 + by1) / 2 + 2 * SS
        cd.text((mx, my), "Following", font=font(52), fill=INK, anchor="mm")
        kx = mx + 172 * SS
        cd.line([(kx - 20 * SS, my), (kx - 5 * SS, my + 16 * SS), (kx + 24 * SS, my - 18 * SS)], fill=GREEN, width=11 * SS, joint="curve")
    if sc != 1:
        card = card.resize((max(1, int(card.width * sc)), max(1, int(card.height * sc))), Image.LANCZOS)
    if a_in < 1:
        card.putalpha(card.getchannel("A").point(lambda v: int(v * a_in)))
    px, py = int(cx * SS - card.width / 2), int(cy * SS - card.height / 2)
    img.alpha_composite(card, (max(0, px), max(0, py)))
    d = ImageDraw.Draw(img)
    # button centre in overlay coords (for the ripple, the burst and the glove)
    bcx = cx * SS + ((bx0 + bx1) / 2 - card.width / sc / 2) * sc
    bcy = cy * SS + ((by0 + by1) / 2 - card.height / sc / 2) * sc
    if tapped:  # ripple + burst
        v = (t - TAP_T) / 0.45
        if v < 1:
            r = (40 + 260 * ease_out(v)) * SS
            d.ellipse([bcx - r, bcy - r * 0.45, bcx + r, bcy + r * 0.45], outline=(255, 255, 255, int(230 * (1 - v))), width=int(8 * SS * (1 - v) + SS))
            for k in range(10):
                ang = 2 * math.pi * k / 10 + 0.3; r0, r1 = (150 + 120 * ease_out(v)) * SS, (190 + 170 * ease_out(v)) * SS
                d.line([(bcx + r0 * math.cos(ang), bcy + r0 * 0.6 * math.sin(ang)), (bcx + r1 * math.cos(ang), bcy + r1 * 0.6 * math.sin(ang))],
                       fill=(255, 214, 64, int(255 * (1 - v))), width=9 * SS)
    # glove: slides in from bottom-right, taps, stays a beat, slides away
    g_in = ease_out((t - 0.28) / 0.42); g_out = ease_out((t - (TAP_T + 0.5)) / 0.35)
    if 0 < g_in and g_out < 1:
        fx = bcx + 70 * SS + (1 - g_in) * 520 * SS + g_out * 520 * SS
        fy = bcy + 18 * SS + (1 - g_in) * 520 * SS + g_out * 400 * SS
        glove(d, fx, fy + 10 * SS * press, 1.25, press)
    return img.resize((W, H), Image.LANCZOS)


def render(out_dir, n, fps=30):
    os.makedirs(out_dir, exist_ok=True)
    for i in range(n): frame(i / fps, n / fps).save(f"{out_dir}/c{i:04d}.png")
    return f"{out_dir}/c%04d.png"


if __name__ == "__main__":
    render(sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 60)
