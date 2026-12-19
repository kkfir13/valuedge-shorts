// "One Bad Harvest" — spring 2009: the S&P 500 had fallen 56.8% (9 Oct 2007 -> 9 Mar 2009), yet its trailing P/E on reported
// earnings hit a record 123.7 (May 2009; long-run average ~16) because in Q4 2008 the index's companies, combined, posted a
// loss. Graham and Dodd (Security Analysis, 1934) said to average earnings over five to ten years; on ten-year average earnings
// stocks cost about 13 times earnings in early 2009. Ten years after the low (676.53) the index closed at 2,743.07 (~4x).
// Sources: historyofmarket.com, Marshall & Stevens, Financial Sense, eco3min, Atlanta Fed, Bloomberg via Ritholtz, Calculated
// Risk, WARC, Wikipedia (Security Analysis; CAPE), Graham's 1946 Columbia lecture, Cato, Crossing Wall Street, AP, Axios, Reuters.
// Invented for illustration: Nervous Ned (you), the lemonade kid, the orchard, every crate, chart, sign and prop. Graham and Dodd
// are generic cartoon professors in 1930s suits, not likenesses.
// Worlds: a wet 2009 city street at dusk with a newsstand (a SALE tag falls from the sky and flips to P/E 123); Ned's 2009 den at
// night (laptop, TV, framed chart); a sunny suburban lemonade stand (the seller ages a century); an apple orchard in a hailstorm,
// then golden; a 1934 Columbia lecture room with a chalkboard; a deep-green stage of ten year-crates of apples and a price tower.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a3a", GREEN = "#2f8a4a", NAVY = "#1c2a52", APPLE = "#d6332c", STAGE = "#17402f";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;
  const fit = (c, t, maxW, h0) => { let s = h0; c.font = `bold ${s}px "Arial Black", sans-serif`; while (c.measureText(t).width > maxW && s > 10) { s -= 4; c.font = `bold ${s}px "Arial Black", sans-serif`; } };

  // ---- painters ----
  // price tag: SALE -57% (red on cream) or P/E 123 (cream on red)
  const tagPaint = (c, w, h, q) => { const pe = q.mode === "pe"; c.fillStyle = pe ? RED : CREAM; c.fillRect(0, 0, w, h);
    c.strokeStyle = pe ? CREAM : RED; c.lineWidth = h * 0.06; c.strokeRect(h * 0.06, h * 0.06, w - h * 0.12, h - h * 0.12);
    c.fillStyle = INK; c.beginPath(); c.arc(w * 0.1, h * 0.5, h * 0.08, 0, Math.PI * 2); c.fill(); ctr(c);
    c.fillStyle = pe ? CREAM : RED; if (pe) { c.font = font(h, 0.2); c.fillText("P/E", w * 0.56, h * 0.27); fit(c, q.v ?? "123", w * 0.7, h * 0.5); c.fillText(q.v ?? "123", w * 0.56, h * 0.64); }
    else { c.font = font(h, 0.2); c.fillText("STOCKS", w * 0.56, h * 0.27); c.font = font(h, 0.4); c.fillText("−57%", w * 0.56, h * 0.64); } };
  // laptop screen: the P/E counter
  const lapPaint = (c, w, h, q) => { c.fillStyle = "#0f1a26"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#8fb8d8"; c.font = font(h, 0.11); c.fillText("S&P 500 · P/E RATIO", w / 2, h * 0.16);
    const v = Math.round(q.v ?? 16); c.fillStyle = v > 60 ? "#ff5a4a" : "#4fd18b"; c.font = font(h, 0.48); c.fillText(String(v), w / 2, h * 0.56);
    c.fillStyle = "#8fb8d8"; c.font = font(h, 0.09); c.fillText("MAY 2009", w / 2, h * 0.88); };
  // two bars: USUAL 16 vs NOW 123 (the 123 bar runs off the top)
  const barsPaint = (c, w, h, q) => { c.fillStyle = "#f4efe2"; c.fillRect(0, 0, w, h); ctr(c); const base = h * 0.86, k = q.k ?? 1, unit = h * 0.024;
    c.fillStyle = GREEN; const h16 = 16 * unit; c.fillRect(w * 0.16, base - h16, w * 0.26, h16); c.fillStyle = RED; const h123 = Math.min(123 * unit * k, base); c.fillRect(w * 0.58, base - h123, w * 0.26, h123);
    c.fillStyle = INK; c.fillRect(w * 0.08, base, w * 0.84, h * 0.012); c.font = font(h, 0.075); c.fillText("USUAL", w * 0.29, h * 0.93); c.fillText("2009", w * 0.71, h * 0.93);
    c.font = font(h, 0.11); c.fillText("16", w * 0.29, base - h16 - h * 0.06); if (k > 0.9) { c.fillStyle = CREAM; c.fillText("123", w * 0.71, h * 0.12); } };
  // calendar: YEAR n
  const calPaint = (c, w, h, q) => { c.fillStyle = CREAM; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, h * 0.26); ctr(c); c.fillStyle = CREAM; c.font = font(h, 0.15); c.fillText("YEAR", w / 2, h * 0.13);
    c.fillStyle = INK; c.font = font(h, 0.42); c.fillText(String(q.y ?? 2009), w / 2, h * 0.62); };
  // TV: four quarterly profit bars of 2008, the last one dropping below zero
  const tvPaint = (c, w, h, q) => { c.fillStyle = "#13202b"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#cfe0ea"; c.font = font(h, 0.1); c.fillText("S&P 500 PROFITS · 2008", w / 2, h * 0.11);
    const zero = h * 0.62, k = q.k ?? 0; const vals = [0.9, 0.72, 0.5, 0.5 - 0.85 * k]; c.fillStyle = "#cfe0ea"; c.fillRect(w * 0.06, zero, w * 0.88, h * 0.01);
    vals.forEach((v, i) => { const x = w * (0.1 + i * 0.215), bw = w * 0.16, bh = v * h * 0.38; c.fillStyle = v >= 0 ? "#4fd18b" : "#ff5a4a"; if (bh >= 0) c.fillRect(x, zero - bh, bw, bh); else c.fillRect(x, zero, bw, -bh);
      c.fillStyle = "#cfe0ea"; c.font = font(h, 0.07); c.fillText("Q" + (i + 1), x + bw / 2, h * 0.94); });
    if (k > 0.8) { c.fillStyle = "#ff5a4a"; c.font = font(h, 0.12); c.fillText("LOSS", w * 0.83, h * 0.25); } };
  // chalkboard: lines appear with q.s (0..3)
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#2c4a3a"; c.fillRect(0, 0, w, h); c.strokeStyle = "#8a6a3a"; c.lineWidth = h * 0.05; c.strokeRect(0, 0, w, h); ctr(c);
    c.fillStyle = "#f2f0e6"; const s = q.s ?? 0; c.font = font(h, 0.11, true); c.fillText("EARNINGS:", w * 0.5, h * 0.2);
    if (s >= 1) { c.font = font(h, 0.15, true); c.fillText("ONE YEAR", w * 0.5, h * 0.45); }
    if (s >= 2) { c.strokeStyle = "#ff8a7a"; c.lineWidth = h * 0.025; c.beginPath(); c.moveTo(w * 0.27, h * 0.36); c.lineTo(w * 0.73, h * 0.54); c.moveTo(w * 0.73, h * 0.36); c.lineTo(w * 0.27, h * 0.54); c.stroke(); }
    if (s >= 3) { c.fillStyle = "#ffe08a"; c.font = font(h, 0.14, true); c.fillText("AVERAGE 5–10 YEARS", w * 0.5, h * 0.75); c.fillRect(w * 0.12, h * 0.85, w * 0.76 * Math.min(1, (q.u ?? 1)), h * 0.015); } };
  // simple text card
  const cardPaint = (c, w, h, q) => { c.fillStyle = q.bg ?? CREAM; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = q.col ?? INK; const t = q.t ?? ""; fit(c, t, w * 0.88, Math.round(h * 0.6)); c.fillText(t, w / 2, h * 0.55); };
  // scary sign: P/E 123 with spikes
  const scaryPaint = (c, w, h, q) => { c.fillStyle = "#2a0e12"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = RED; c.font = font(h, 0.18); c.fillText("P/E", w / 2, h * 0.2);
    c.fillStyle = "#ff5a4a"; c.font = font(h, 0.56); c.fillText("123", w / 2, h * 0.62); c.fillStyle = GOLD; c.font = font(h, 0.09); c.fillText("SCARIEST EVER?", w / 2, h * 0.92); };

  // an apple tree with dynamic apples; returns { apples: [{m, x, y, z}] }
  const appleTree = (B, x, z, n, seed) => { B.prop.tree({ x, z, kind: "oak", col: "#4f9a3a" }); const apples = [];
    for (let i = 0; i < n; i++) { const a = E.hash(seed * 31 + i) * Math.PI * 2, r = 1.2 + 0.5 * E.hash(seed * 17 + i), y = 3.4 + 1.4 * E.hash(seed * 7 + i);
      const ax = x + Math.cos(a) * r, az = z + Math.sin(a) * r * 0.8 + 0.4; const m = B.dyn(B.ball(0.16, APPLE, ax, y, az)); apples.push({ m, x: ax, y, z: az, d: E.hash(seed * 13 + i) }); }
    return { apples }; };

  return {
    cast: {
      ned: { jacket: "#6a8aa8", pants: "#3b3f52", boots: "#2a2a34", hat: "hair", hair: "#6a4a2a", skin: "#f2c8a0", buttons: CREAM },
      nedfarm: { jacket: "#6a8aa8", pants: "#3b3f52", boots: "#4a3020", hat: "cap", cap: "#e0b84a", capColor: "#e0b84a", hair: "#6a4a2a", skin: "#f2c8a0", buttons: CREAM },
      oldned: { jacket: "#6a8aa8", pants: "#3b3f52", boots: "#2a2a34", hat: "hair", hair: "#e8e8e8", skin: "#eec4a0", moustache: "#ececec", buttons: CREAM },
      kid: { jacket: "#e8a23a", pants: "#3a5a8a", boots: "#2a1a14", hat: "cap", cap: "#d23a3a", capColor: "#d23a3a", skin: "#c98a5c", build: "kid" },
      oldkid: { jacket: "#e8a23a", pants: "#3a5a8a", boots: "#2a1a14", hat: "cap", cap: "#d23a3a", capColor: "#d23a3a", skin: "#c48a60", moustache: "#f0f0f0", build: "stout" },
      graham: { jacket: "#3a3e4e", pants: "#2e3240", boots: "#141218", hat: "hair", hair: "#4a3424", skin: "#f0c8a8", buttons: GOLD },
      dodd: { jacket: "#5a4a3a", pants: "#3a3028", boots: "#141218", hat: "hair", hair: "#b8b4ac", skin: "#eec0a0", moustache: "#b8b4ac", buttons: GOLD, build: "stout" },
    },
    sets: {
      // wet 2009 city street at dusk: modern facades, a newsstand on the right sidewalk, the falling price tag
      street: (B) => {
        B.set.street({ style: "modern", lit: true, signs: ["BANK", "CAFE", "PHARMACY", "BROKERAGE", "NEWS", "DELI", "SHOES", "HOTEL"], seed: 9, length: 70 });
        // newsstand
        B.box(1.8, 2.3, 1.1, "metal:#2f5a4a", 3.6, 0, -1.6); B.box(2.0, 0.12, 1.4, "#1f3a30", 3.6, 2.3, -1.45);
        B.plate(1.4, 0.28, B.textTex("NEWS", "#1f3a30", GOLD, 512, 104), 3.6, 2.12, -1.03, { d: 0.02 });
        for (const [x, t] of [[3.15, "STOCKS HALVED"], [3.6, "WORST SINCE 1930s"], [4.05, "PANIC"]]) B.plate(0.4, 0.55, B.textTex(t, "#f2ede0", INK, 400, 550), x, 1.2, -1.03, { d: 0.02 });
        B.prop.lampPost({ x: -3.6, z: 2 }); B.prop.lampPost({ x: 4.2, z: 4 });
        H.tag = live(B, 1.3, 0.8, 1.6, 0.9, 0.6, tagPaint, { frame: "#3a2418", init: { mode: "sale" } });
        B.lamp(3.6, 2.6, 0, "#ffe0a0", 3, 8);
      },
      // Ned's 2009 den at night: desk with a laptop, a TV on a low cabinet, a framed bar chart, a floor lamp, a sofa block
      den: (B) => {
        B.set.room({ style: "modern", wall: "plaster:#5a6a8a", floor: "floor:#7a5a3a", w: 7, d: 6, h: 3.4, windows: [-2.2], door: false });
        B.prop.desk({ x: 0.6, z: -2.4, w: 1.8 }); B.box(0.62, 0.03, 0.42, "#2a2d36", 0.6, 0.81, -2.45); H.lap = live(B, 0.6, 0.38, 0.6, 1.03, -2.62, lapPaint, { frame: "#2a2d36", rx: -0.15, init: { v: 16 } });
        B.box(1.4, 0.55, 0.45, "planks:#4a3a2a", -2.2, 0, -2.6); H.tv = live(B, 1.3, 0.78, -2.2, 0.98, -2.5, tvPaint, { frame: "#101014", init: { k: 0 } });
        H.bars = live(B, 0.9, 1.1, 2.2, 1.85, -2.95, barsPaint, { frame: "#c9a44a", init: { k: 0 } });
        B.prop.lamp({ kind: "floor", x: 2.9, z: -2.0 });
        B.lamp(0, 2.8, 1.2, "#ffe8c8", 0.8, 10); B.lamp(2.9, 1.7, -2.0, "#ffd890", 2.2, 6); B.lamp(0.6, 1.1, -2.2, "#8fc8ff", 1.2, 3);
      },
      // sunny suburban sidewalk: grass, a pastel house front, the lemonade stand with its sign, the calendar card
      lemon: (B) => {
        B.ground("grass", 300, 300, { tile: 8 }); B.box(30, 0.03, 2.2, "concrete:#d8d2c4", 0, 0, 1.2);
        B.facade({ style: "village", w: 8, z: -5, seed: 11, col: "#f0c8d8" }); B.prop.fence({ x: 0, z: -2.6, len: 10 }); B.prop.tree({ x: -5, z: -3, kind: "oak" }); B.prop.bush({ x: 4, z: -2 });
        B.box(1.6, 0.9, 0.6, "planks:#f4e2a8", 0.6, 0, -0.4); B.box(1.8, 0.06, 0.75, "#e8d090", 0.6, 0.9, -0.4);
        for (const sx of [-0.75, 0.75]) B.box(0.06, 1.0, 0.06, "#c8a868", 0.6 + sx, 0.9, -0.7);
        B.plate(1.7, 0.36, B.textTex("LEMONADE", "#ffe84a", "#c03a2a", 1024, 216), 0.6, 2.05, -0.7, { d: 0.04, edge: "#c8a868" });
        live(B, 1.3, 0.34, 0.6, 0.5, -0.07, cardPaint, { frame: "#c8a868", init: { t: "PAYBACK: 123 YEARS", bg: CREAM } });
        B.cyl(0.14, 0.12, 0.34, "glass:#ffe86a", 1.2, 0.93, -0.4); for (const x of [1.0, 0.0]) B.cyl(0.05, 0.04, 0.14, "#f4f4f4", x, 0.93, -0.3);
        H.cal = live(B, 0.7, 0.62, -1.7, 1.4, -0.75, calPaint, { frame: "#3a2418", init: { y: 2009 } });
        B.box(0.06, 1.1, 0.06, "#6a4a2a", -1.7, 0, -0.8);
      },
      // apple orchard: rows of apple trees, a basket, a FOR SALE sign, the scary P/E 123 sign on a hinge, a giant apple
      orchard: (B) => {
        B.set.landscape({ kind: "farm", seed: 21, clear: 30, count: 16 });
        H.trees = [[-3.2, -3.5, 1], [3.4, -3.8, 2], [-0.2, -7.5, 3], [-5.8, -8, 4], [5.6, -8.5, 5], [-2.8, -12, 6], [2.8, -12.5, 7]].map(([x, z, s]) => appleTree(B, x, z, 9, s));
        B.cyl(0.42, 0.32, 0.4, "planks:#b8844a", 1.4, 0, 0.4); H.basket3 = [0, 1, 2].map((i) => B.dyn(B.ball(0.15, APPLE, 1.3 + i * 0.12, 0.46, 0.35 + (i % 2) * 0.1)));
        H.forsale = B.dyn(B.grp(2.1, 0, -0.6, -0.3, 1)); B.box(0.08, 1.2, 0.08, "#6a4a2a", 0, 0, 0, { in: H.forsale });
        live(B, 1.2, 0.55, 0, 1.4, 0.05, cardPaint, { in: H.forsale, frame: "#3a2418", init: { t: "ORCHARD $300,000", bg: CREAM } });
        H.scary = B.dyn(B.grp(-1.4, 0, -1.2, 0.2, 1)); for (const sx of [-0.9, 0.9]) B.box(0.12, 1.0, 0.12, "#3a2a2a", sx, 0, 0, { in: H.scary });
        live(B, 2.2, 1.4, 0, 1.7, 0.08, scaryPaint, { in: H.scary, frame: "#ff5a4a" });
        H.big = B.dyn(B.ball(0.55, APPLE, -1.4, 9, -0.9)); B.cyl(0.04, 0.05, 0.3, "#5a3a24", 0, 0.55, 0, { in: H.big }); B.box(0.3, 0.04, 0.16, "#4f9a3a", 0.12, 0.62, 0, { in: H.big });
        B.lamp(0, 4, 3, "#fff0d8", 0.6, 16);
      },
      // 1934 Columbia lecture room: cream plaster, wood panels, the chalkboard, a lectern with the book, student desks
      lecture: (B) => {
        B.set.room({ style: "office", wall: "plaster:#e2d4b4", floor: "planks:#8a5a34", w: 8, d: 7, h: 3.8, windows: [-3.0], door: false });
        H.board = live(B, 3.2, 1.6, 0.3, 1.9, -3.44, boardPaint, { frame: "#6a4a2a", init: { s: 0 } });
        B.box(0.7, 1.05, 0.5, "planks:#6a4024", 2.4, 0, -2.2); B.plate(0.5, 0.36, B.textTex("SECURITY ANALYSIS · 1934", "#2a3a5a", GOLD, 600, 432), 2.4, 1.12, -2.0, { d: 0.04, rx: -0.6 });
        for (const [x, z] of [[-3.0, 0.6], [3.0, 0.6]]) B.prop.desk({ x, z, w: 1.2 });
        B.prop.lamp({ kind: "hang", x: 0.3, z: -1.6 }); B.plate(0.9, 0.3, B.textTex("COLUMBIA · 1934", "#4a2e1c", "#e8d8b0", 600, 200), -2.6, 2.9, -3.45, { d: 0.03 });
        B.lamp(0.3, 2.9, -1.0, "#ffe2b0", 2.2, 9); B.lamp(0, 2.6, 2.5, "#fff0d8", 0.8, 12);
      },
      // deep-green stage: ten crates of apples (one per year, 1999-2008; 2008 nearly empty), the average bar, the price tag,
      // and the two price columns (2009 vs 2019)
      stage: (B) => {
        B.set.stage({ floor: "#0f2a1f", back: STAGE });
        const counts = [5, 6, 6, 4, 5, 6, 7, 7, 6, 1];
        H.crates = counts.map((n, i) => { const x = -1.2 + (i % 5) * 0.6, g = B.dyn(B.grp(x, i < 5 ? 0.6 : 0, i < 5 ? -1.9 : -0.9, 0, 1)); if (i < 5) B.box(0.55, 0.6, 0.55, "#0f2a1f", 0, -0.6, 0, { in: g }); B.box(0.5, 0.42, 0.5, "planks:#a87a4a", 0, 0, 0, { in: g });
          B.plate(0.44, 0.14, B.textTex(String(1999 + i), "#e8dcc0", "#3a2418", 400, 128), 0, 0.22, 0.255, { in: g, d: 0.01 });
          for (let k = 0; k < n; k++) B.ball(0.1, APPLE, 0, 0.52 + k * 0.19, 0, { in: g }); return { g, n }; });
        H.avg = B.dyn(B.box(3.2, 0.06, 0.06, "#ffd84a", 0, 1.5, -0.6)); H.avg.scale.x = 0.001;
        H.ptag = live(B, 1.3, 0.78, 0, 3.0, -1.4, tagPaint, { frame: "#3a2418", init: { mode: "pe", v: "123" } });
        H.col1 = B.dyn(B.grp(-0.9, 0, -3.2, 0, 1)); B.box(0.9, 1, 0.9, "metal:#8fb8d8", 0, 0, 0, { in: H.col1 });
        H.col2 = B.dyn(B.grp(0.9, 0, -3.2, 0, 1)); B.box(0.9, 1, 0.9, "metal:#ffd84a", 0, 0, 0, { in: H.col2 });
        H.c1t = live(B, 1.1, 0.42, -0.9, 3.35, -2.7, cardPaint, { frame: "#3a2418", init: { t: "2009 · 677", bg: CREAM } });
        H.c2t = live(B, 1.1, 0.42, 0.9, 3.35, -2.7, cardPaint, { frame: "#3a2418", init: { t: "2019 · 2,743", bg: CREAM } });
        B.lamp(0, 6, 4, "#e8fff0", 1.0, 22); B.lamp(-3, 2, 2, "#ffd890", 2, 8);
      },
    },
    shots: (() => {
      const tHalf = W(0, "half,"), tAnd = W(0, "and"), tMore = W(0, "more"), tExp = W(0, "expensive."),
        tNed = W(1, "Nervous"), tTwo1 = W(1, "two"), tNine = W(1, "nine."),
        tYet2 = W(2, "Yet"), tPE = W(2, "price-to-earnings"), tHits = W(2, "hits"), tTwentyThree = W(2, "twenty-three."),
        tNormally = W(3, "Normally,"), tSixteen = W(3, "sixteen."),
        tAt = W(4, "At"), tLemon = W(4, "lemonade"), tTakes = W(4, "takes"), tCentury = W(4, "century"), tRepay = W(4, "repay"), tYou4 = W(4, "you."),
        tHow = W(5, "How"), tCrashing = W(5, "crashing"), tPricier = W(5, "pricier?"),
        tIn6 = W(6, "In"), tEight = W(6, "eight,"), tBiggest = W(6, "biggest"), tLost = W(6, "lost"), tMoney = W(6, "money."),
        tYou7 = W(7, "You"), tHail = W(7, "hailstorm"), tFlat = W(7, "flattens"), tHarvest7 = W(7, "harvest."),
        tPrice8 = W(8, "Price"), tApple = W(8, "apple?"), tOutr = W(8, "Outrageous."), tYet8 = W(8, "Yet"), tTrees = W(8, "trees"), tFine = W(8, "fine."),
        tIn9 = W(9, "In"), tThirtyFour = W(9, "thirty-four,"), tGraham = W(9, "Graham"), tWarned = W(9, "warned"),
        tNever = W(10, "Never"), tYear = W(10, "year."), tAverage = W(10, "Average"), tYears10 = W(10, "years."),
        tAveraged = W(11, "Averaged,"), tThirteen = W(11, "thirteen"), tEarnings = W(11, "earnings."),
        tTen = W(12, "Ten"), tMarket12 = W(12, "market"), tQuad = W(12, "quadrupled."),
        tThe13 = W(13, "The"), tScariest = W(13, "scariest"), tHistory = W(13, "history?"), tJust = W(13, "Just"), tBad = W(13, "bad"), tHarvest = W(13, "harvest."),
        tWould = W(14, "Would");

      // ---- helpers ----
      const DUSK = K.light("sunset", { hemi: 1.1 });
      const tagY = (f) => 8 - 7.1 * E.easeIn(E.prog(f, 0, tHalf - 2));
      // apples: fall progress 0..1 from frame a over n frames, staggered by d
      const apples = (f, a, n = 26) => H.trees.forEach((t) => t.apples.forEach((p) => { const k = a == null ? 0 : E.easeIn(E.prog(f, a + p.d * 24, a + p.d * 24 + n));
        p.m.position.set(p.x, p.y - (p.y - 0.16) * k, p.z); p.m.scale.set(1, 1 - 0.5 * (k >= 1 ? 1 : 0), 1); }));
      const fallen = () => apples(1e9, 0);
      const orchard = (f, o = {}) => { if (o.fallen) fallen(); else apples(f, o.fall); H.basket3.forEach((b) => (b.visible = !!o.basket)); H.forsale.visible = !!o.sale;
        H.scary.visible = !!o.scary; H.scary.rotation.x = -(o.flat ?? 0) * 1.45; H.big.visible = o.big != null; if (o.big != null) H.big.position.y = o.big; };
            const cols = (show, k = 0) => { H.col1.visible = H.col2.visible = H.c1t.p.visible = H.c2t.p.visible = show; H.col1.scale.y = 0.6; H.col2.scale.y = 0.6 + 1.83 * k; };
      const stage = (o = {}) => { H.crates.forEach((c) => (c.g.visible = !o.cols)); H.avg.visible = !o.cols; H.avg.scale.x = Math.max(0.001, o.avg ?? 0); H.ptag.p.visible = !o.cols;
        H.ptag.draw({ mode: "pe", v: o.v ?? "123" }); cols(!!o.cols, o.k ?? 0); };
      const SG = K.backdrop(STAGE, { hemi: 1.35 });
      const LECT = K.light("lamp", { hemi: 1.2 });

      return [
        // 0 · frame 0: a giant STOCKS -57% tag tumbles out of the dusk sky down to the wet sidewalk; hook title
        { set: "street", f: 0, light: DUSK, steady: true,
          cam: (u, lf, f) => { const y = tagY(f); return { p: [0.4, 1.2 + y * 0.55, 6.2], t: [1.6, 0.6 + y * 0.92, 0.6], fov: 46 }; },
          act: (S, u, f) => { const y = tagY(f), sp = 1 - E.prog(f, 0, tHalf - 2); H.tag.p.position.set(1.6, y, 0.6); H.tag.p.rotation.set(0, 0.6 * Math.sin(f * 0.25) * sp, 0.5 * Math.sin(f * 0.18) * sp); H.tag.draw({ mode: "sale" });
            S.sfx("whoosh", 1); S.pop("speed", 2, 30, { x: 1.6, y: y + 1.0, z: 0.5, w: 0.6, h: 1.2, sfx: false });
            S.pop("label", 0, 64, { x: 1.75, y: 0.6 + y * 0.92 + 1.3, z: 0.9, w: 1.9, h: 0.42, text: "CRASHED... AND PRICIER?", bg: GOLD, col: INK, hold: true });
            S.kick(tHalf - 1, 0.1); S.pop("puff", tHalf - 2, 18, { x: 1.6, y: 0.4, z: 0.7, w: 1.6, h: 0.6, col: "#ffffff" }); } },
        // 1 · and got more expensive: the tag flips over to a red P/E 123 and swells, arrow up
        { set: "street", word: [0, "and"], lead: 2, light: DUSK, cam: CAM.fit([2.6, 1.2, -0.4], { w: 3.9, a0: -16, a1: -8, elev: 3, push: 0.1 }),
          act: (S, u, f) => { const fl = E.prog(f, tMore - 4, tMore + 4), s = 1 + 0.35 * E.back(E.prog(f, tExp - 4, tExp + 8)); H.tag.p.position.set(1.6, 0.9, 0.6); H.tag.p.rotation.set(0, Math.PI * fl * 2, 0); H.tag.p.scale.setScalar(s);
            H.tag.draw({ mode: fl > 0.5 ? "pe" : "sale", v: "123" }); S.pop("arrow", tExp, 28, { x: 2.6, y: 1.5, z: 0.6, w: 0.35, h: 0.8, dir: "up" }); S.pop("sparks", tExp + 2, 18, { x: 1.6, y: 1.3, z: 0.8, w: 1.4, h: 1.1 }); } },
        // 2 · You're Nervous Ned, in 2009: whip into the den at night; Ned with his shaking newspaper; NERVOUS NED, 2009
        { set: "den", word: [1, "You're"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.2, 1.35, -0.8], { w: 2.1, a0: -12, a1: -6, elev: 3, push: 0.08 }),
          act: (S, u, f) => { H.lap.draw({ v: 16 }); H.tv.draw({ k: 0 }); H.bars.draw({ k: 0 }); S.actor("ned", { x: 0.2, z: -0.9, expr: "nervous", prop: "paper", tilt: 2.5 * Math.sin(f * 1.3), look: 0.1 });
            S.pop("label", tNed, 44, { x: 0.2, y: 2.3, z: -0.8, w: 1.4, h: 0.3, text: "NERVOUS NED (YOU)", bg: NAVY, col: CREAM, hold: true });
            S.pop("label", tTwo1, 40, { x: -1.0, y: 1.6, z: -0.6, w: 0.7, h: 0.32, text: "2009", bg: GOLD, col: INK, hold: true }); S.pop("sweat", tNine, 20, { x: 0.55, y: 1.85, z: -0.7, w: 0.25, h: 0.25, pop: false }); } },
        // 3 · Yet the price-to-earnings ratio hits 123: insert on the laptop, the counter races from 16 to 123
        { set: "den", word: [2, "Yet"], lead: 2, light: "interior", coc: 11, cam: CAM.fit([0.6, 1.02, -2.55], { w: 1.0, a0: 8, a1: 2, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.lap.draw({ v: 16 + 107 * E.easeIn(E.prog(f, tHits, tTwentyThree + 4)) }); H.tv.draw({ k: 0 }); S.pop("label", tPE, 34, { x: 0.6, y: 1.42, z: -2.4, w: 0.85, h: 0.17, text: "PRICE ÷ YEARLY PROFIT", bg: CREAM, col: INK, hold: true });
            S.kick(tTwentyThree + 4, 0.06); S.pop("exclaim", tTwentyThree + 4, 20, { x: 0.98, y: 1.25, z: -2.4, w: 0.18, h: 0.3 }); } },
        // 4 · reaction: Ned jolts back, coffee in hand; "One twenty-three?!"
        { set: "den", f: T.word(2, "twenty-three.") + 10, light: "interior", cam: CAM.fit([0.3, 1.4, -1.0], { w: 1.7, a0: -20, a1: -14, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.lap.draw({ v: 123 }); S.actor("ned", { x: 0.3, z: -1.1, expr: "shock", prop: "fists", look: -0.3, tilt: -4 });
            S.say("One twenty-three?!", tTwentyThree + 4, 36, { x: 0.45, y: 2.3, z: -0.9, w: 1.1, h: 0.42, tail: "right" }); S.kick(tTwentyThree + 2, 0.05); } },
        // 5 · Normally, about sixteen: dissolve to the framed chart, USUAL 16 vs a red 2009 bar running off the top
        { set: "den", word: [3, "Normally,"], trans: "dissolve", light: "interior", coc: 9, cam: CAM.fit([2.1, 1.75, -2.9], { w: 1.6, a0: -10, a1: -4, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.bars.draw({ k: E.ss(E.prog(f, tNormally, tSixteen + 10)) });             S.pop("ring", tSixteen, 20, { x: 1.95, y: 1.5, z: -2.85, w: 0.45, h: 0.6 }); } },
        // 6 · At that price, a lemonade stand: whip to the sunny lemonade stand; the kid seller, Ned with a coin
        { set: "lemon", word: [4, "At"], trans: "whip", dir: -1, light: "day", cam: CAM.fit([0.0, 1.2, -0.2], { w: 3.6, a0: -14, a1: -6, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.cal.draw({ y: 2009 }); S.actor("kid", { x: 0.6, z: -1.0, expr: "grin", prop: "wave", wave: (f * 0.1) % 1, look: 0.4 }); S.actor("ned", { x: -0.55, z: 0.35, expr: "smile", prop: "hold", look: 0.6 });
            S.pop("coin", tLemon, 16, { x: -0.2, y: 1.2, z: 0.4, w: 0.2, h: 0.2 }); S.pop("ring", tLemon + 2, 20, { x: 0.6, y: 0.5, z: 0.0, w: 1.4, h: 0.5 }); } },
        // 7 · takes over a century: insert on the calendar, the years race 2009 -> 2132
        { set: "lemon", word: [4, "takes"], lead: 2, light: "day", coc: 10, cam: CAM.fit([-1.7, 1.4, -0.7], { w: 1.2, a0: 14, a1: 8, elev: 2, push: 0.12 }),
          act: (S, u, f) => { H.cal.draw({ y: Math.round(2009 + 123 * E.easeIn(E.prog(f, tTakes, tRepay - 2))) }); S.pop("label", tCentury, 30, { x: -1.7, y: 1.95, z: -0.6, w: 0.9, h: 0.2, text: "123 YEARS LATER", bg: RED, col: CREAM, hold: true }); } },
        // 8 · to repay you: flash; same stand, the seller now an old man with a white moustache, white-haired Ned gets his coin back
        { set: "lemon", word: [4, "repay"], lead: 4, trans: "flash", light: "golden", cam: CAM.fit([0.1, 1.25, -0.3], { w: 2.8, a0: 10, a1: 4, elev: 3, push: 0.08 }),
          act: (S, u, f) => { H.cal.draw({ y: 2132 }); S.actor("oldkid", { x: 0.7, z: -1.05, expr: "smile_closed", prop: "hold", look: 0.4 }); S.actor("oldned", { x: -0.55, z: 0.35, expr: "dazed", prop: "hold", look: 0.5 });
            S.say("Paid in full!", tRepay + 2, 34, { x: 0.55, y: 2.3, z: -0.6, w: 1.0, h: 0.4, tail: "right" }); S.pop("coin", tYou4, 18, { x: -0.25, y: 1.25, z: 0.45, w: 0.2, h: 0.2 }); S.pop("stars", tYou4 + 4, 22, { x: -0.55, y: 1.95, z: 0.4, w: 0.6, h: 0.3 }); } },
        // 9 · How do crashing stocks get pricier?: whip back to the dusk street; Ned under the lamp with the tag; arrows down/up, question marks
        { set: "street", word: [5, "How"], trans: "whip", dir: 1, light: DUSK, cam: CAM.fit([2.0, 1.25, 0.4], { w: 3.0, a0: 14, a1: 8, elev: 3, push: 0.08 }),
          act: (S, u, f) => { H.tag.p.position.set(1.6, 0.9, 0.6); H.tag.p.rotation.set(0, 0, 0); H.tag.p.scale.setScalar(1.35); H.tag.draw({ mode: "pe", v: "123" });
            S.actor("ned", { x: 2.85, z: 0.9, expr: "nervous", prop: "shrug", look: -0.5 }); S.pop("arrow", tCrashing, 26, { x: 0.8, y: 1.9, z: 0.6, w: 0.3, h: 0.7, dir: "down" }); S.pop("arrow", tPricier, 26, { x: 2.3, y: 2.0, z: 0.6, w: 0.3, h: 0.7, dir: "up", sfx: false });
            S.pop("question", tPricier + 2, 26, { x: 3.2, y: 2.25, z: 0.9, w: 0.35, h: 0.45 }); } },
        // 10 · In late 2008, America's biggest companies, combined: dissolve to the den TV, four 2008 profit bars, shrinking
        { set: "den", word: [6, "In"], trans: "dissolve", light: "interior", coc: 10, cam: CAM.fit([-2.2, 1.0, -2.45], { w: 1.75, a0: 10, a1: 4, elev: 3, push: 0.1 }),
          act: (S, u, f) => { H.tv.draw({ k: 0.35 * E.ss(E.prog(f, tBiggest, tLost)) }); S.pop("label", tEight - 6, 40, { x: -2.2, y: 1.62, z: -2.3, w: 1.0, h: 0.22, text: "LATE 2008", bg: GOLD, col: INK, hold: true }); } },
        // 11 · lost money.: smash close on the last bar plunging below zero; LOSS; Ned's coffee jumps
        { set: "den", word: [6, "lost"], lead: 2, trans: "smash", light: (u) => K.mixLight(K.light("interior"), K.light("danger"), 0.4), coc: 10, cam: CAM.fit([-2.2, 0.98, -2.45], { w: 1.45, a0: 12, a1: 16, elev: 2, push: 0.14 }),
          act: (S, u, f) => { H.tv.draw({ k: 0.35 + 0.65 * E.easeIn(E.prog(f, tLost, tMoney + 4)) }); S.kick(tMoney, 0.1); S.pop("impact", tMoney + 2, 22, { x: -1.75, y: 0.75, z: -2.3, w: 0.7, h: 0.26, text: "LOSS!" }); } },
        // 12 · You see, ... your orchard: whip to the golden orchard; Ned in a straw cap among trees heavy with apples
        { set: "orchard", word: [7, "You"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0.2, 1.9, -1.0], { w: 5.2, a0: -12, a1: -4, elev: 4, push: 0.06 }),
          act: (S, u, f) => { orchard(f, {}); S.actor("nedfarm", { x: 0.3, z: 0.3, expr: "smile", prop: "wave", wave: (f * 0.12) % 1, look: 0.3 });
            S.pop("label", tYou7 + 4, 30, { x: 0.3, y: 2.4, z: 0.4, w: 1.4, h: 0.3, text: "YOUR ORCHARD", bg: GREEN, col: CREAM, hold: true }); } },
        // 13 · a hailstorm flattens: storm light, hail pours, apples rain down off every tree; Ned ducks
        { set: "orchard", word: [7, "hailstorm"], lead: 2, light: "storm", snow: 1, cam: CAM.fit([0.0, 2.2, -2.0], { w: 6.2, a0: 10, a1: 4, elev: 5, push: 0.06 }),
          act: (S, u, f) => { orchard(f, { fall: tFlat - 14 }); S.snow(1.4); S.actor("nedfarm", { x: 0.3, z: 0.3, expr: "shock", prop: "fists", look: 0.2, tilt: 3 * Math.sin(f * 0.9) });
            S.kick(tFlat, 0.08); S.pop("zap", tHail + 4, 14, { x: -2.6, y: 6.5, z: -3, w: 1.2, h: 1.2 }); } },
        // 14 · ... harvest.: insert on the ground, apples splat in the grass; SPLAT
        { set: "orchard", word: [7, "harvest."], lead: 6, light: "storm", coc: 10, cam: CAM.fit([-2.6, 0.4, -2.6], { w: 2.2, a0: 18, a1: 12, elev: 10, push: 0.1 }),
          act: (S, u, f) => { orchard(f, { fall: tFlat - 14 }); S.snow(1.0); S.pop("impact", tHarvest7 + 2, 22, { x: -2.6, y: 0.8, z: -2.2, w: 0.8, h: 0.3, text: "SPLAT!" }); } },
        // 15 · Price per apple? Outrageous.: the basket of three apples and the FOR SALE sign; $100,000 AN APPLE
        { set: "orchard", word: [8, "Price"], lead: 2, light: "cold", cam: CAM.fit([1.3, 1.0, 0.3], { w: 2.8, a0: -16, a1: -10, elev: 6, push: 0.1 }),
          act: (S, u, f) => { orchard(f, { fallen: true, basket: true, sale: true }); S.actor("nedfarm", { x: 0.55, z: 1.0, expr: f >= tOutr ? "shock" : "nervous", prop: "point", look: 0.6 });
            S.pop("word", tOutr, 34, { x: 1.7, y: 2.2, z: 0.3, w: 1.5, h: 0.42, text: "$100,000 AN APPLE!", col: "#ff6a5a" }); S.pop("ring", tApple, 18, { x: 1.4, y: 0.6, z: 0.5, w: 0.8, h: 0.5 }); } },
        // 16 · Yet the trees are fine.: dissolve; sky clears to gold, the trees stand tall; Ned relieved; sparkles
        { set: "orchard", word: [8, "Yet"], trans: "dissolve", light: "golden", cam: CAM.keys([[0, { p: [0.4, 1.4, 6.0], t: [0, 2.6, -4], fov: 46 }], [1, { p: [0.4, 2.0, 5.4], t: [0, 3.4, -4], fov: 46 }]]),
          act: (S, u, f) => { orchard(f, { fallen: true }); S.actor("nedfarm", { x: 0.3, z: 0.8, expr: "relief_open", look: -0.2 });
            S.pop("sparks", tTrees, 18, { x: -3.2, y: 4.2, z: -3.4, w: 1.6, h: 1.6 }); S.pop("sparks", tTrees + 4, 18, { x: 3.4, y: 4.2, z: -3.7, w: 1.6, h: 1.6, sfx: false });
            S.pop("label", tFine - 2, 28, { x: 0.3, y: 2.35, z: 0.9, w: 1.3, h: 0.3, text: "TREES: FINE", bg: GREEN, col: CREAM, hold: true }); } },
        // 17 · In 1934, Graham and Dodd: flash (time jump) to the Columbia lecture room; the two professors at the board
        { set: "lecture", word: [9, "In"], trans: "flash", light: LECT, cam: CAM.fit([0.3, 1.6, -2.4], { w: 3.6, a0: -10, a1: -4, elev: 3, push: 0.08 }),
          act: (S, u, f) => { H.board.draw({ s: 0 }); S.actor("graham", { x: -0.9, z: -2.4, expr: "neutral", look: 0.4 }); S.actor("dodd", { x: 1.45, z: -2.2, expr: "smile", prop: "chin", look: -0.4 });
            S.pop("label", tThirtyFour - 4, 40, { x: 0.3, y: 3.05, z: -3.0, w: 0.9, h: 0.34, text: "1934", bg: GOLD, col: INK, hold: true });
            S.pop("label", tGraham, 34, { x: 0.3, y: 2.55, z: -2.0, w: 2.0, h: 0.3, text: "GRAHAM & DODD", bg: NAVY, col: CREAM, hold: true }); } },
        // 18 · warned about this: Graham wags a finger at the camera; "Careful with one year!"
        { set: "lecture", word: [9, "warned"], lead: 2, light: LECT, cam: CAM.fit([-0.7, 1.45, -2.3], { w: 1.8, a0: 14, a1: 8, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({ s: 0 }); S.actor("graham", { x: -0.9, z: -2.4, expr: "stern", prop: "point", look: 0 });
            S.say("Careful with one year!", tWarned, 40, { x: -0.6, y: 2.45, z: -2.1, w: 1.35, h: 0.42, tail: "left" }); } },
        // 19 · Never judge one year.: insert on the chalkboard; ONE YEAR appears, then a red chalk X
        { set: "lecture", word: [10, "Never"], lead: 2, light: LECT, coc: 10, cam: CAM.fit([0.3, 1.9, -3.4], { w: 2.4, a0: 4, a1: -2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({ s: f >= tYear ? 2 : f >= tNever + 10 ? 1 : 0 }); S.pop("puff", tYear, 14, { x: 0.3, y: 1.95, z: -3.3, w: 1.4, h: 0.5, col: "#ffffff" }); S.kick(tYear, 0.04); } },
        // 20 · Average five to ten years.: Dodd underlines AVERAGE 5-10 YEARS; Graham nods
        { set: "lecture", word: [10, "Average"], lead: 2, light: LECT, cam: CAM.fit([0.35, 1.7, -2.8], { w: 3.8, a0: -8, a1: -14, elev: 3, push: 0.08 }),
          act: (S, u, f) => { H.board.draw({ s: 3, u: E.prog(f, tAverage, tYears10 + 6) }); S.actor("dodd", { x: 1.6, z: -2.5, expr: "grin", prop: "point", look: -0.6 }); S.actor("graham", { x: -0.9, z: -2.3, expr: "smile", look: 0.5 });
            S.pop("stars", tYears10, 20, { x: 0.3, y: 2.9, z: -3.2, w: 0.8, h: 0.4 }); } },
        // 21 · Averaged,: push through the chalkboard into the deep-green stage; ten year-crates, the golden average bar sweeps across
        { set: "stage", word: [11, "Averaged,"], trans: "zoom", light: SG, cam: CAM.fit([0, 1.6, -1.3], { w: 3.6, a0: -6, a1: 4, elev: 6, push: 0.06 }),
          act: (S, u, f) => { stage({ avg: E.ss(E.prog(f, tAveraged, tAveraged + 24)), v: "123" }); S.pop("label", tAveraged + 6, 40, { x: 0, y: 3.75, z: -1.2, w: 2.0, h: 0.34, text: "10-YEAR AVERAGE", bg: GOLD, col: INK, hold: true });
            S.pop("ring", tAveraged + 4, 20, { x: 1.2, y: 0.5, z: -0.6, w: 0.6, h: 0.7 }); } },
        // 22 · about thirteen times earnings.: close on the price tag; 123 flips to 13 with sparkles; CHEAPER THAN USUAL
        { set: "stage", word: [11, "thirteen"], lead: 4, light: SG, cam: CAM.fit([0, 2.6, -1.3], { w: 2.4, a0: 8, a1: 2, elev: 2, push: 0.12 }),
          act: (S, u, f) => { const fl = E.prog(f, tThirteen - 2, tThirteen + 6); stage({ avg: 1, v: fl > 0.5 ? "13" : "123" }); H.ptag.p.rotation.y = Math.PI * 2 * fl;
            S.pop("sparks", tThirteen + 6, 20, { x: 0, y: 3.0, z: -1.2, w: 1.6, h: 1.2 }); S.pop("label", tEarnings, 34, { x: 0, y: 2.3, z: -1.0, w: 1.9, h: 0.3, text: "CHEAPER THAN USUAL", bg: GREEN, col: CREAM, hold: true }); } },
        // 23 · Ten years later, the market had quadrupled.: dissolve to the two price columns; the 2019 column grows to four times
        { set: "stage", word: [12, "Ten"], trans: "dissolve", light: SG, cam: CAM.fit([0, 1.4, -3.0], { w: 3.4, a0: -8, a1: 0, elev: 4, push: 0.06 }),
          act: (S, u, f) => { stage({ cols: true, k: E.back(E.prog(f, tMarket12, tQuad + 8)) }); S.pop("word", tQuad + 6, 34, { x: 0.9, y: 2.75, z: -2.4, w: 0.9, h: 0.5, text: "×4", col: GOLD }); S.kick(tQuad + 6, 0.05); } },
        // 24 · The scariest number in market history?: whip to the golden orchard; the spiky P/E 123 sign towers over Ned
        { set: "orchard", word: [13, "The"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([-0.9, 1.5, -0.6], { w: 3.4, a0: 16, a1: 10, elev: -4, push: 0.08 }),
          act: (S, u, f) => { orchard(f, { fallen: true, scary: true }); S.actor("nedfarm", { x: 0.35, z: 0.4, expr: "nervous", look: -0.6 });
            S.pop("question", tHistory, 24, { x: 0.7, y: 2.2, z: 0.5, w: 0.35, h: 0.45 }); S.pop("sweat", tScariest, 22, { x: 0.65, y: 1.9, z: 0.5, w: 0.25, h: 0.25, pop: false }); } },
        // 25 · Just one bad harvest.: a giant apple drops from the sky and flattens the sign on "harvest."; THUD!
        { set: "orchard", word: [13, "Just"], lead: 2, light: "golden", cam: CAM.fit([-1.0, 1.9, -0.8], { w: 4.0, a0: -10, a1: -6, elev: 3, push: 0.05 }),
          act: (S, u, f) => { const hit = tHarvest + 2, k = E.easeIn(E.prog(f, tBad - 4, hit)), flat = E.easeOut(E.prog(f, hit, hit + 5));
            orchard(f, { fallen: true, scary: true, flat, big: f < hit ? 9 - 6.3 * k : 0.55 }); if (f >= hit) H.big.position.set(-1.4, 0.55, -0.3);
            S.actor("nedfarm", { x: 0.1, z: 0.6, expr: f >= hit ? "laugh" : "shock", prop: f >= hit ? "up" : "fists", look: -0.5 });
            S.kick(hit, 0.2); S.pop("impact", hit, 24, { x: -1.4, y: 1.6, z: 0.0, w: 1.3, h: 0.45, text: "THUD!" }); S.pop("puff", hit - 1, 22, { x: -1.4, y: 0.3, z: 0.0, w: 2.6, h: 0.9, col: "#ffffff", sfx: false }); } },
        // 26 · question shot: calm golden orchard, the flattened sign and the giant apple behind; Ned faces camera low in frame, points up
        { set: "orchard", word: [14, "Would"], light: "golden", steady: true, cam: CAM.fit([0.2, 1.0, 0.6], { w: 3.0, a0: -4, a1: -6, elev: 2, push: 0.03, dy: 1.5 }),
          act: (S, u, f) => { orchard(f, { fallen: true, scary: true, flat: 1, big: 0.55 }); H.big.position.set(-1.4, 0.55, -0.3); S.actor("nedfarm", { x: 0.2, z: 0.6, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
