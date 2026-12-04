// "The Risk in the Mirror" — Harry Markowitz (1927-2023): portfolio theory in 1952, Nobel 1990, and his own 50/50 split.
// Sources: nobelprize.org biographical (Chicago, library, John Burr Williams, 1952 'Portfolio Selection'); UBS Nobel Perspectives
// (early 1950s, Williams: value = future dividends, risk = how holdings move together, Nobel 1990); McGraw-Hill (single asset
// vs diversification); Jason Zweig / Money 1998 + Alpha Architect + Of Dollars and Data + CFA Institute (50/50 bonds/equities,
// "My intention was to minimize my future regret").
// Invented for illustration: the egg-basket stage, the investors Ed, Mae and Lou, Gus the pizza man, the pizza, the mirror,
// the falling certificates, the REGRET stamp.
// Worlds: 1950s Chicago library (book walls, green lamps, long reading table); a butter-yellow egg-basket stage (metaphor);
// a navy "frontier" math stage with a glowing curve; a blue-and-gold Nobel hall, 1990; Harry's night study with two jars and
// a standing mirror; a checkered 1950s pizzeria (analogy).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#e0403a", GREEN = "#2fae5a", PAPER = "#f6ecd0", NAVY = "#1f3462";

  const tt = (B, s, bg, fg, pw, ph, font = "Georgia") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
    g.fillStyle = bg; g.fillRect(0, 0, w, h); const lines = s.split("\n"); let fs = Math.round((h * 0.62) / lines.length); g.font = `bold ${fs}px ${font}`;
    const mw = Math.max(...lines.map((l) => g.measureText(l).width)); if (mw > w * 0.86) fs = Math.floor((fs * w * 0.86) / mw);
    g.font = `bold ${fs}px ${font}`; g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12 + 4));
    const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };

  // the frontier screen: q.t = how much of the curve is drawn, q.x = red X stamped over it, q.dark = screen off
  const frontierPaint = (c, w, h, q) => { c.fillStyle = q.dark ? "#0c1220" : "#12203a"; c.fillRect(0, 0, w, h); if (q.dark) return;
    c.strokeStyle = "#3a5a8a"; c.lineWidth = 3; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(w * 0.12, h * (0.12 + i * 0.13)); c.lineTo(w * 0.92, h * (0.12 + i * 0.13)); c.stroke(); }
    c.strokeStyle = "#e8eef8"; c.lineWidth = 6; c.beginPath(); c.moveTo(w * 0.12, h * 0.1); c.lineTo(w * 0.12, h * 0.88); c.lineTo(w * 0.94, h * 0.88); c.stroke();
    c.fillStyle = "#e8eef8"; c.font = `bold ${Math.round(h * 0.07)}px Georgia`; c.textAlign = "center"; c.fillText("RISK", w * 0.55, h * 0.97); c.save(); c.translate(w * 0.06, h * 0.5); c.rotate(-Math.PI / 2); c.fillText("RETURN", 0, 0); c.restore();
    const n = Math.round(60 * (q.t ?? 1)); c.strokeStyle = GOLD; c.lineWidth = 14; c.lineCap = "round"; c.beginPath();
    for (let i = 0; i <= n; i++) { const x = i / 60, X = w * (0.16 + 0.74 * x), Y = h * (0.82 - 0.62 * Math.sqrt(x)); if (i) c.lineTo(X, Y); else c.moveTo(X, Y); } c.stroke();
    c.fillStyle = GOLD; c.font = `bold ${Math.round(h * 0.075)}px Georgia`; c.fillText("THE PERFECT MIX", w * 0.52, h * 0.13);
    if (q.x) { c.strokeStyle = RED; c.lineWidth = 34; c.beginPath(); c.moveTo(w * 0.15, h * 0.15); c.lineTo(w * 0.88, h * 0.85); c.moveTo(w * 0.88, h * 0.15); c.lineTo(w * 0.15, h * 0.85); c.stroke(); } };
  // the half-and-half pizza seen from above: q.hl = which half glows (0 none, 1 left, 2 right)
  const pizzaPaint = (c, w, h, q) => { c.clearRect(0, 0, w, h); c.fillStyle = "#c8ecd8"; c.fillRect(0, 0, w, h); const r = w * 0.46, cx = w / 2, cy = h / 2;
    c.fillStyle = "#d9963a"; c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill(); c.fillStyle = "#f4d27a"; c.beginPath(); c.arc(cx, cy, r * 0.88, 0, Math.PI * 2); c.fill();
    for (let i = 0; i < 9; i++) { const a = Math.PI / 2 + (i / 9) * Math.PI + 0.2, d = r * (0.25 + 0.5 * ((i * 37) % 10) / 10); c.fillStyle = "#c0392b"; c.beginPath(); c.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, r * 0.1, 0, 7); c.fill(); }
    for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i / 9) * Math.PI + 0.2, d = r * (0.25 + 0.5 * ((i * 53) % 10) / 10); c.fillStyle = "#4a8a3a"; c.beginPath(); c.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, r * 0.08, 0, 7); c.fill(); }
    c.strokeStyle = "#8a5a2a"; c.lineWidth = 8; c.beginPath(); c.moveTo(cx, cy - r); c.lineTo(cx, cy + r); c.stroke();
    if (q.hl) { c.fillStyle = "rgba(255,255,255,0.35)"; c.beginPath(); c.arc(cx, cy, r, q.hl === 1 ? Math.PI / 2 : -Math.PI / 2, q.hl === 1 ? (3 * Math.PI) / 2 : Math.PI / 2); c.fill(); } };
  // the quote card
  const quotePaint = (c, w, h, q) => { c.fillStyle = PAPER; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    c.fillStyle = "#5a4a3a"; c.font = `bold ${Math.round(h * 0.1)}px Georgia`; c.fillText("“My intention was to", w / 2, h * 0.22); c.fillText("minimize my future", w / 2, h * 0.42);
    if (q.k) { c.fillStyle = "#ffe06a"; c.fillRect(w * 0.18, h * 0.55, w * 0.64 * q.k, h * 0.22); }
    c.fillStyle = RED; c.font = `bold ${Math.round(h * 0.17)}px Georgia`; c.fillText("REGRET.”", w / 2, h * 0.66); c.fillStyle = "#5a4a3a"; c.font = `bold ${Math.round(h * 0.08)}px Georgia`; c.fillText("— Harry Markowitz", w * 0.62, h * 0.9); };

  return {
    cast: {
      harry: { jacket: "#8a6a3a", pants: "#4a4a52", boots: "#2a1a14", hat: "hair", hair: "#2a1a14", skin: "#f2cba8", buttons: "#5a3a24" },
      oldh: { jacket: "#2a3a5a", pants: "#2a2d38", boots: "#1a1414", hat: "hair", hair: "#e6e6e6", skin: "#efc6a6", buttons: "#c9c9d8" },
      ed: { jacket: "#3a5a8a", pants: "#3a3a44", boots: "#2a1a14", hat: "bowler", skin: "#e8c0a0", moustache: "#5a3a24" },
      mae: { jacket: "#d94a6a", pants: "#3a3030", boots: "#3a2418", hat: "hair", hair: "#7a3a24", dress: "#d94a6a", skin: "#c99067" },
      lou: { jacket: "#4a8a5a", pants: "#3b3f52", boots: "#2a2a30", hat: "cap", cap: "#f2c14e", skin: "#d9a47a" },
      gus: { jacket: "#f4f4f0", pants: "#3a3a44", boots: "#2a2020", hat: "cap", cap: RED, skin: "#f0c8a8", moustache: "#2a1a14", build: "stout", buttons: RED },
    },
    sets: {
      // 1950s Chicago library: book walls, a long reading table with green lamps, the Williams book, the 1952 journal
      library: (B) => {
        B.set.room({ style: "library", w: 10, d: 8, h: 4.4, windows: [-3.5], door: false });
        B.prop.table({ x: 0, z: -0.6, w: 3.2, d: 1.0, h: 0.76, col: "floor:#5a3a24" });
        for (const x of [-1.0, 1.0]) { B.cyl(0.12, 0.14, 0.05, "#2a2a22", x, 0.76, -0.9, { seg: 16 }); B.cyl(0.015, 0.015, 0.32, "#c9a44a", x, 0.8, -0.9); B.box(0.34, 0.1, 0.16, "#2f7a4a", x, 1.12, -0.86); B.lamp(x, 1.05, -0.75, "#ffe39a", 1.6, 4); }
        B.prop.chair({ x: -1.3, z: 0.2, col: "#5a3a24" });
        B.plate(2.8, 0.5, tt(B, "LIBRARY · CHICAGO", "#3a2418", GOLD, 2.8, 0.5), 0, 3.6, -3.84, { d: 0.04, edge: GOLD });
        H.book = B.dyn(B.grp(0.15, 0.79, -0.55, 0, 1)); B.box(0.62, 0.04, 0.42, "#7a2a2a", 0, 0, 0, { in: H.book });
        B.plate(0.58, 0.38, tt(B, "THEORY OF\nINVESTMENT VALUE", PAPER, "#5a2a1a", 0.58, 0.38), 0, 0.045, 0, { in: H.book, d: 0.005, rx: -Math.PI / 2, edge: "#7a2a2a" });
        H.coins = [0, 1, 2, 3, 4].map((i) => hide(B.prop.coin({ x: 0.15, y: 0.85, z: -0.55, r: 0.07 })));
        H.journal = hide(B.dyn(B.plate(0.5, 0.66, tt(B, "PORTFOLIO\nSELECTION\n1952", "#f4efe2", NAVY, 0.5, 0.66), -0.7, 0.8, -0.5, { d: 0.02, rx: -Math.PI / 2, edge: NAVY })));
        B.prop.lamp({ kind: "hang", x: 0, y: 4.3, z: -0.8, cord: 0.9, intensity: 3, dist: 9 });
        B.lamp(0, 3.0, 2.5, "#fff0d8", 1.4, 10);
      },
      // butter-yellow egg-basket stage (metaphor): one giant BEST STOCK basket, then many small baskets
      basket: (B) => {
        B.set.stage({ floor: "#fff3c8", back: "#f6c94a" });
        H.big = B.dyn(B.grp(0, 0, -0.6, 0, 1)); B.cyl(0.95, 0.75, 0.75, "planks:#c8904a", 0, 0, 0, { in: H.big, seg: 24 }); B.cyl(0.98, 0.98, 0.08, "#8a5a2a", 0, 0.72, 0, { in: H.big, seg: 24 });
        for (let i = 0; i < 9; i++) B.ball(0.17, "#fbf6ea", Math.cos(i * 2.4) * 0.5 * (i % 3 ? 1 : 0.3), 0.8 + (i % 2) * 0.1, Math.sin(i * 2.4) * 0.45 * (i % 3 ? 1 : 0.3), { in: H.big, sy: 1.25 });
        B.plate(1.3, 0.34, tt(B, "THE ONE BEST STOCK", RED, "#ffffff", 1.3, 0.34), 0, 0.42, 0.97, { in: H.big, d: 0.02, edge: "#8a1a1a" });
        H.small = [[-1.6, 0.2], [-0.55, 0.6], [0.55, 0.6], [1.6, 0.2]].map(([x, z], i) => { const g = B.dyn(B.grp(x, 0, z, 0, 1)); B.cyl(0.34, 0.27, 0.32, ["planks:#b8784a", "planks:#9a6a3a", "planks:#c8904a", "planks:#a87a4a"][i], 0, 0, 0, { in: g, seg: 18 });
          for (let e = 0; e < 3; e++) B.ball(0.08, "#fbf6ea", (e - 1) * 0.12, 0.36, 0, { in: g, sy: 1.25 }); return hide(g); });
      },
      // navy "frontier" stage: a big screen with the glowing curve, two share certificates on strings
      frontier: (B) => {
        B.set.stage({ floor: "#2a3a5a", back: NAVY });
        H.scr = live(B, 3.4, 2.2, 0, 2.2, -1.6, frontierPaint, { frame: GOLD, init: { t: 0 } });
        B.prop.pedestal({ x: 0, z: -1.2, r: 1.6, h: 0.3, col: "#2f4a7a", trim: GOLD });
        H.star = B.dyn(B.grp(0, 0, 0, 0, 1)); B.ball(0.14, GOLD, 0, 0, 0, { in: H.star }); B.ball(0.22, "#fff2b0", 0, 0, -0.05, { in: H.star, sy: 0.4 });
        H.certA = B.dyn(B.plate(0.8, 0.55, tt(B, "STOCK A", PAPER, "#2a4a6a", 0.8, 0.55), -0.6, 2.6, -0.4, { d: 0.02, edge: "#2a4a6a" }));
        H.certB = B.dyn(B.plate(0.8, 0.55, tt(B, "STOCK B", PAPER, "#6a2a4a", 0.8, 0.55), 0.6, 2.6, -0.4, { d: 0.02, edge: "#6a2a4a" }));
        hide(H.certA); hide(H.certB);
        H.up = hide(B.prop.arrow({ x: 0.6, y: 0.3, z: -0.4, dir: "up", size: 1.2 }));
        H.down = hide(B.prop.arrow({ x: 0.3, y: 0.3, z: -0.4, dir: "down", size: 1.2 }));
      },
      // Nobel hall, 1990: deep blue stage, gold columns, a NOBEL PRIZE 1990 banner, the medal
      nobel: (B) => {
        B.set.stage({ floor: "#3a2a5a", back: "#1d3f8a" });
        for (const x of [-2.2, 2.2]) { B.cyl(0.22, 0.25, 3.6, "#e8d08a", x, 0, -2.2, { seg: 18 }); B.cyl(0.32, 0.32, 0.15, GOLD, x, 3.6, -2.2, { seg: 18 }); }
        B.plate(3.6, 0.7, tt(B, "NOBEL PRIZE · 1990", "#14285a", GOLD, 3.6, 0.7), 0, 3.4, -2.4, { d: 0.04, edge: GOLD });
        B.prop.pedestal({ x: 0, z: -1.0, r: 2.0, h: 0.25, col: "#5a1a2a", trim: GOLD });
        B.box(0.7, 1.05, 0.5, "#5a1a2a", 1.0, 0.25, -1.2); B.box(0.8, 0.06, 0.6, GOLD, 1.0, 1.3, -1.2);
        H.medal = B.prop.coin({ x: 0, y: 1.2, z: -0.5, r: 0.22 });
        B.lamp(0, 4.0, 1.5, "#fff0c8", 2.2, 10);
      },
      // Harry's night study: desk with the retirement form, two jars BONDS / STOCKS, a standing mirror
      study: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#3f5a6a", floor: "floor:#7a5232", w: 8, d: 7, h: 3.6, windows: [-2.4], door: false });
        B.prop.desk({ x: 0, z: -1.6, w: 2.2, col: "floor:#5a3a24" });
        B.plate(0.5, 0.36, tt(B, "RETIREMENT\nPLAN", PAPER, NAVY, 0.5, 0.36), -0.45, 0.785, -1.5, { d: 0.005, rx: -Math.PI / 2, edge: NAVY });
        H.jars = [-0.05, 0.55].map((x, i) => { B.cyl(0.17, 0.17, 0.42, "#cfe8f4", x, 0.78, -1.55, { seg: 18 }); B.cyl(0.18, 0.18, 0.05, "#7a7a82", x, 1.2, -1.55, { seg: 18 });
          B.plate(0.3, 0.12, tt(B, i ? "STOCKS" : "BONDS", i ? GREEN : NAVY, "#ffffff", 0.3, 0.12), x, 0.95, -1.37, { d: 0.005, edge: "#ffffff" });
          return B.prop.coinStack({ x, y: 0.79, z: -1.55, r: 0.11, n: 7 }); });
        B.prop.lamp({ kind: "desk", x: 0.95, y: 0.78, z: -1.7 });
        B.prop.chair({ x: -1.5, z: -1.2, ry: 0.6, col: "#5a2a3a" }); B.prop.rug({ x: 0, z: -0.3, w: 3.4, d: 2.4, col: "#5a3a6a" });
        H.chart = B.plate(0.9, 0.6, tt(B, "THE PERFECT\nMIX", NAVY, GOLD, 0.9, 0.6), -1.6, 1.9, -3.42, { d: 0.03, edge: GOLD });
        // standing mirror on the right: frame only, the "reflection" is a second Harry standing inside it
        const m = B.grp(2.0, 0, -0.6, 0, 1); B.box(0.08, 2.1, 0.08, "#c9a44a", -0.55, 0, 0, { in: m }); B.box(0.08, 2.1, 0.08, "#c9a44a", 0.55, 0, 0, { in: m });
        B.box(1.18, 0.08, 0.08, "#c9a44a", 0, 2.1, 0, { in: m }); B.box(1.18, 0.08, 0.08, "#c9a44a", 0, 0.05, 0, { in: m }); B.box(1.1, 0.02, 1.4, "#2a3a4a", 0, 0.0, -0.75, { in: m });
        H.stamp = hide(B.dyn(B.plate(1.0, 0.32, tt(B, "REGRET", RED, "#ffffff", 1.0, 0.32), 2.0, 1.6, -0.5, { d: 0.02, edge: "#8a1a1a" })));
        H.quote = live(B, 1.4, 0.9, 0, 1.6, 0.3, quotePaint, { frame: "#c9a44a", init: { k: 0 } }); hide(H.quote.p);
        B.lamp(1.0, 2.6, 1.0, "#ffd9a0", 1.6, 7);
      },
      // checkered 1950s pizzeria: counter, a round table, Gus and the half-and-half pizza
      diner: (B) => {
        B.set.room({ style: "kitchen", wall: "tiles:#f4efe2:#e2453c", floor: "tiles:#f4f4f0:#2a2a2a", w: 9, d: 7, h: 3.6, windows: [-3], door: false });
        B.prop.counter({ x: 0, z: -2.9, w: 5, col: "#e2453c", top: "#2a2a2a" });
        B.plate(2.6, 0.5, tt(B, "PIZZA · HALF & HALF", "#2a2a2a", "#ffd84a", 2.6, 0.5), 0, 3.0, -3.42, { d: 0.04, edge: "#ffd84a" });
        B.prop.roundTable({ x: 0, z: -0.3, r: 0.7, felt: "#f4efe2", col: "#2a2a2a" });
        H.pizza = live(B, 0.95, 0.95, 0, 0.8, -0.3, pizzaPaint, { frame: "#c8ecd8", rx: -Math.PI / 2, init: {} });
        B.prop.stool({ x: -2.0, z: -2.2 }); B.prop.stool({ x: -1.2, z: -2.2 }); B.prop.stool({ x: 1.2, z: -2.2 });
        B.lamp(0, 3.0, 1.0, "#fff0d8", 1.6, 9);
      },
    },
    shots: (() => {
      const tSkip = W(0, "skipped"), tSav = W(0, "savings."), tHarry = W(1, "Harry"), tDiv = W(2, "dividends"), tBest = W(3, "best"),
        tSpread = W(4, "spread"), tFear = W(4, "fear"), tFall = W(5, "fall"), tTog = W(5, "together."), t52 = W(6, "Nineteen"), tNobel = W(6, "Nobel"),
        tFifty = W(8, "Fifty-fifty."), tBonds = W(8, "bonds,"), tStocks = W(8, "stocks."), tForm = W(9, "formula."), tSoar = W(9, "soaring"), tCrash = W(9, "crashing"),
        tBest10 = W(10, "best,"), tWrong = W(10, "wrong"), tMin = W(11, "minimize"), tReg = W(11, "regret."), tRisk = W(12, "risk"), tMir = W(12, "mirror.");
      const jarFill = (f, a) => { const n = Math.max(0, Math.min(14, Math.floor((f - a) / 4))); H.jars.forEach((j, i) => j.coins.forEach((c, k) => { c.visible = k < Math.ceil((n - i) / 2) + 0; })); };
      return [
        // 0 · hook: the gold curve draws itself on the frontier screen, a star slams onto its best point
        { set: "frontier", f: 0, light: K.backdrop(NAVY), cam: CAM.fit([0, 2.0, -1.4], { w: 3.9, a0: -18, a1: 6, e0: -6, e1: 2, push: 0.16 }),
          act: (S, u, f) => { H.scr.draw({ t: E.ss(E.prog(f, 0, 30)) }); const k = E.prog(f, 22, 34); H.star.position.set(0.7, 2.75 + 2.5 * (1 - E.easeIn(k)), -1.45); H.star.visible = f >= 22;
            S.kick(34, 0.08); S.pop("sparks", 34, 14, { x: 0.7, y: 2.75, z: -1.2, w: 1.4, h: 1.4 }); S.pop("word", 38, 34, { x: 0, y: 3.75, z: -1.2, w: 2.2, h: 0.6, text: "PERFECT!", col: GOLD }); } },
        // 1 · skipped it for his own savings: old Harry in his study turns from the chart and feeds two jars
        { set: "study", word: [0, "skipped"], trans: "whip", light: "lamp", cam: CAM.fit([0.0, 1.2, -1.2], { w: 2.5, a0: -14, a1: -4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { jarFill(f, S.a); S.actor("oldh", { x: -0.65, z: -0.9, expr: f >= tSav ? "smile_closed" : "neutral", prop: "hold", look: 0.2 });
            S.pop("coin", tSav - 2, 16, { x: 0.25, y: 1.45, z: -1.35, w: 0.25, h: 0.25 }); } },
        // 2 · Chicago, the early fifties: crane down the library to the reading table (time jump back)
        { set: "library", beat: 1, trans: "flash", light: "lamp", cam: CAM.move({ p: [1.6, 3.6, 4.0], t: [0, 1.3, -1.6], fov: 44 }, { p: [0.9, 1.9, 2.6], t: [0, 1.1, -0.6], fov: 42 }, E.ss),
          act: (S, u, f) => { S.actor("harry", { x: 0, z: 0.3, expr: "neutral", prop: "paper", look: -0.2 });
            S.pop("label", S.a + 4, 46, { x: -0.3, y: 2.6, z: -1.2, w: 1.5, h: 0.38, text: "CHICAGO · 1950s", bg: PAPER, col: "#5a2a1a", hold: true }); } },
        // 3 · You're Harry Markowitz, a student: medium on young Harry over the big book
        { set: "library", word: [1, "You're"], light: "lamp", cam: CAM.fit([0.05, 1.35, -0.2], { w: 1.5, a0: 12, a1: 4, elev: 4, push: 0.12 }), coc: 8,
          act: (S, u, f) => { S.actor("harry", { x: 0, z: 0.3, expr: f >= tHarry ? "smile" : "neutral", prop: "chin", look: -0.2 });
            S.pop("label", tHarry - 2, 50, { x: 0.05, y: 2.2, z: 0.2, w: 1.2, h: 0.3, text: "HARRY MARKOWITZ", bg: NAVY, col: "#ffffff", hold: true }); } },
        // 4 · The book says a stock is worth: insert on the Williams book
        { set: "library", beat: 2, trans: "dissolve", light: "lamp", steady: true, coc: 11, cam: CAM.fit([0.15, 0.8, -0.55], { w: 0.95, a0: -6, a1: 4, elev: 55, push: 0.1 }),
          act: (S, u, f) => { H.book.rotation.y = 0.02 * Math.sin(f * 0.2); } },
        // 5 · the dividends it'll pay: coins hop out of the book, VALUE = DIVIDENDS
        { set: "library", word: [2, "dividends"], lead: 3, light: "lamp", cam: CAM.fit([0.1, 1.15, -0.4], { w: 1.6, a0: -10, a1: 2, elev: 10, push: 0.1 }),
          act: (S, u, f) => { H.coins.forEach((c, i) => { const k = E.prog(f, tDiv + i * 4, tDiv + i * 4 + 18); c.visible = f >= tDiv + i * 4; c.position.set(0.15 + (i - 2) * 0.12 * k, 0.85 + 0.55 * Math.sin(Math.PI * Math.min(k, 1)) + 0.02 * i * (k >= 1), -0.55 + 0.25 * k); c.rotation.y = f * 0.3; });
            S.actor("harry", { x: 0, z: 0.3, expr: "grin", prop: "point", look: -0.3 });
            S.pop("label", tDiv + 6, 40, { x: 0.2, y: 2.15, z: -0.3, w: 1.3, h: 0.32, text: "VALUE = DIVIDENDS", bg: GOLD, col: INK, hold: true }); } },
        // 6 · so everyone should own the one best stock: whip to the basket stage, Ed, Mae and Lou hug one giant basket
        { set: "basket", beat: 3, trans: "whip", dir: 1, light: K.backdrop("#f6c94a"), cam: CAM.fit([0, 1.2, -0.4], { w: 4.0, a0: -14, a1: 6, elev: 6, push: 0.12 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, S.a, S.a + 10)); H.big.scale.setScalar(Math.max(0.01, k)); S.kick(S.a + 8, 0.05);
            S.actor("ed", { x: -1.25, z: -0.1, expr: "grin", prop: "point" }); S.actor("mae", { x: 1.25, z: -0.1, expr: "smile", prop: "up" }); S.actor("lou", { x: 0.0, z: -1.7, expr: "laugh", prop: "up" });
            S.pop("stars", tBest, 18, { x: 0, y: 1.6, z: 0.4, w: 1.2, h: 1.0 }); } },
        // 7 · But nobody does. People spread out: the big basket vanishes, four small baskets pop out around them
        { set: "basket", beat: 4, light: K.backdrop("#f6c94a"), cam: CAM.fit([0, 1.1, 0], { w: 4.6, a0: 10, a1: -4, elev: 8, push: 0.08 }),
          act: (S, u, f) => { H.big.visible = f < tSpread; H.small.forEach((g, i) => { const k = E.back(E.prog(f, tSpread + i * 3, tSpread + i * 3 + 9)); g.visible = f >= tSpread + i * 3; g.scale.setScalar(Math.max(0.01, k)); });
            S.actor("ed", { x: -1.05, z: -0.7, expr: f >= tSpread ? "smile" : "neutral", prop: "hold" }); S.actor("mae", { x: 1.05, z: -0.7, expr: "smile", prop: "hold" }); S.actor("lou", { x: 0, z: -1.2, expr: "neutral", prop: "shrug" });
            S.pop("puff", tSpread, 14, { x: 0, y: 0.6, z: -0.6, w: 2.0, h: 1.0 }); } },
        // 8 · because they fear losses: close on Ed, sweating, clutching his small basket
        { set: "basket", word: [4, "fear"], lead: 3, light: K.backdrop("#e8a83a"), steady: true, coc: 10, cam: CAM.fit([-1.05, 1.45, -0.7], { h: 1.1, a0: 8, a1: 2, elev: 2, push: 0.15 }),
          act: (S, u, f) => { H.big.visible = false; H.small.forEach((g) => (g.visible = true)); S.actor("ed", { x: -1.05, z: -0.7, expr: "nervous", prop: "fists" });
            S.pop("sweat", tFear, 26, { x: -0.8, y: 1.85, z: -0.5, w: 0.3, h: 0.3, pop: false }); S.pop("exclaim", tFear + 2, 22, { x: -1.4, y: 2.2, z: -0.5, w: 0.25, h: 0.4 }); } },
        // 9 · So you write the math of risk: push THROUGH into the frontier stage, the curve redraws
        { set: "frontier", beat: 5, trans: "zoom", light: K.backdrop(NAVY), cam: CAM.fit([0, 2.0, -1.4], { w: 3.6, a0: 8, a1: -4, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.scr.draw({ t: E.ss(E.prog(f, S.a, S.a + 45)) }); S.actor("harry", { x: -0.95, z: 0.35, expr: "grin", prop: "point", look: 0.5 }); } },
        // 10 · how stocks fall together: two certificates drop side by side and slam down — TOGETHER
        { set: "frontier", word: [5, "fall"], lead: 3, light: K.backdrop("#2a3a6a"), cam: CAM.fit([0, 1.4, -0.4], { w: 2.6, a0: -8, a1: 4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.scr.draw({ t: 1 }); const k = E.easeIn(E.prog(f, tFall, tTog)); H.certA.visible = H.certB.visible = true; H.certA.position.y = H.certB.position.y = 2.6 - 2.15 * k;
            H.certA.rotation.z = 0.15 * k; H.certB.rotation.z = -0.15 * k; S.kick(tTog, 0.07);
            S.pop("impact", tTog, 26, { x: 0, y: 1.3, z: -0.2, w: 1.6, h: 0.6, text: "TOGETHER!" }); } },
        // 11 · Nineteen fifty-two, you publish it: back in the library, the journal slaps onto the table
        { set: "library", beat: 6, trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([-0.3, 1.2, -0.3], { w: 2.3, a0: -12, a1: -4, elev: 14, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, S.a + 2, S.a + 12); H.journal.visible = true; H.journal.position.y = 0.8 + 1.2 * (1 - E.easeIn(k)); S.kick(S.a + 12, 0.05);
            S.actor("harry", { x: 0, z: 0.3, expr: "laugh", prop: "up", look: -0.3 });
            S.pop("label", t52 + 4, 46, { x: -0.7, y: 1.35, z: -0.4, w: 0.6, h: 0.28, text: "1952", bg: GOLD, col: INK, hold: true }); } },
        // 12 · Thirty-eight years later, a Nobel Prize: flash forward to the blue-gold hall, the medal, confetti
        { set: "nobel", word: [6, "Thirty-eight"], lead: 3, trans: "smash", light: K.backdrop("#1d3f8a"), cam: CAM.fit([0, 1.7, -0.9], { w: 3.1, a0: -10, a1: 6, elev: 4, push: 0.12 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tNobel - 6, tNobel + 4)); H.medal.position.set(0, 1.25 + 0.15 * k, -0.45); H.medal.rotation.y = f * 0.12;
            S.actor("oldh", { x: -0.25, z: -0.9, expr: f >= tNobel ? "laugh" : "smile", prop: f >= tNobel ? "up" : "hold" });
            S.pop("confetti", tNobel, 34, { x: 0, y: 3.0, z: -0.8, w: 4.0, h: 2.0, pop: false }); S.pop("glow", tNobel - 2, 30, { x: 0, y: 1.3, z: -0.4, w: 0.9, h: 0.9 }); } },
        // 13 · So how did you invest your own retirement?: night study, the RETIREMENT PLAN form, a question mark
        { set: "study", beat: 7, trans: "dissolve", light: "night", cam: CAM.fit([-0.3, 1.2, -1.3], { w: 1.9, a0: 16, a1: 6, elev: 12, push: 0.12 }),
          act: (S, u, f) => { jarFill(f, -999); H.jars.forEach((j) => j.coins.forEach((c) => (c.visible = false)));
            S.actor("oldh", { x: 0.1, z: -0.95, expr: "nervous", prop: "chin", look: -0.3 }); S.pop("question", W(7, "retirement?") - 2, 30, { x: 0.5, y: 2.2, z: -0.8, w: 0.4, h: 0.55, hold: true }); } },
        // 14 · Fifty-fifty. Half bonds, half stocks.: insert on the two jars filling evenly
        { set: "study", beat: 8, light: "lamp", steady: true, coc: 10, cam: CAM.fit([0.25, 1.0, -1.55], { w: 1.25, a0: -6, a1: 4, elev: 8, push: 0.1 }),
          act: (S, u, f) => { const nb = f >= tBonds ? 7 : f >= tFifty ? 3 : 0, ns = f >= tStocks ? 7 : f >= tFifty ? 3 : 0; H.jars[0].coins.forEach((c, k) => (c.visible = k < nb)); H.jars[1].coins.forEach((c, k) => (c.visible = k < ns));
            S.pop("word", tFifty, 46, { x: 0.25, y: 1.65, z: -1.3, w: 0.9, h: 0.38, text: "50 / 50", col: GOLD, hold: true }); S.pop("coin", tBonds, 12, { x: -0.05, y: 1.35, z: -1.4, w: 0.2, h: 0.2 }); S.pop("coin", tStocks, 12, { x: 0.55, y: 1.35, z: -1.4, w: 0.2, h: 0.2 }); } },
        // 15 · No formula.: whip to the frontier screen — a red X slams over the curve
        { set: "frontier", beat: 9, trans: "whip", dir: 1, light: K.backdrop(NAVY), cam: CAM.fit([0, 2.2, -1.6], { w: 3.0, a0: 6, a1: -2, elev: 0, push: 0.1 }),
          act: (S, u, f) => { H.scr.draw({ t: 1, x: f >= tForm }); S.kick(tForm, 0.06); } },
        // 16 · You pictured stocks soaring without you: a green arrow rockets up; Harry left behind on the floor
        { set: "frontier", word: [9, "You"], lead: 2, light: K.backdrop("#1f4a3a"), cam: CAM.fit([0.1, 1.6, -0.4], { w: 3.0, a0: -12, a1: -4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.scr.draw({ dark: true }); H.up.visible = true; const k = E.ss(E.prog(f, tSoar - 4, tSoar + 20)); H.up.position.y = 0.3 + 1.6 * k;
            S.actor("oldh", { x: -0.8, z: -0.2, expr: f >= tSoar ? "shock" : "neutral", prop: "shrug", look: 0.6 }); S.pop("speed", tSoar, 20, { x: 0.6, y: 1.2, z: -0.3, w: 0.6, h: 1.6 }); } },
        // 17 · or crashing with you all in: Harry rides the red arrow down — CRASH
        { set: "frontier", word: [9, "or"], lead: 2, trans: "whip", dir: -1, light: K.backdrop("#5a1a24"), cam: CAM.fit([0.2, 1.5, -0.4], { w: 3.0, a0: 10, a1: 2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.scr.draw({ dark: true }); H.down.visible = true; const k = E.easeIn(E.prog(f, tCrash - 6, tCrash + 14)); H.down.position.y = 2.0 - 1.7 * k; H.down.position.x = 0.55;
            S.actor("oldh", { x: -0.35, y: 1.2 - 1.2 * k, z: -0.1, expr: "shock", mode: k >= 1 ? "fall" : "stand", prop: "fists" }); S.kick(tCrash + 14, 0.1);
            S.pop("impact", tCrash + 14, 22, { x: 0.3, y: 0.8, z: 0, w: 1.4, h: 0.6, text: "CRASH!" }); } },
        // 18 · You see, it's a half-and-half pizza: whip into the pizzeria — Gus serves it to Harry
        { set: "diner", beat: 10, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.1, 1.25, -0.4], { w: 2.6, a0: -14, a1: -4, elev: 8, push: 0.1 }),
          act: (S, u, f) => { H.pizza.draw({}); S.actor("gus", { x: 0.9, z: -0.75, expr: "grin", prop: "hold" }); S.actor("oldh", { x: -0.65, z: -0.5, expr: "smile", look: 0.4 });
            S.say("Half and half!", S.a + 6, 42, { x: 1.0, y: AH + 0.75, z: -0.6, w: 1.2, h: 0.42 }); } },
        // 19 · never the best, never only the wrong half: top-down insert on the pizza, halves light up in turn
        { set: "diner", word: [10, "never"], lead: 2, light: "interior", steady: true, coc: 10, cam: CAM.fit([0, 0.8, -0.3], { w: 1.25, a0: 0, a1: 6, elev: 72, push: 0.08 }),
          act: (S, u, f) => { H.pizza.draw({ hl: f >= tWrong ? 2 : f >= tBest10 ? 1 : 0 });
            S.pop("label", tBest10, 30, { x: -0.3, y: 1.05, z: -0.1, w: 0.5, h: 0.17, text: "BEST?", bg: GOLD, col: INK }); S.pop("label", tWrong, 34, { x: 0.3, y: 1.05, z: -0.1, w: 0.62, h: 0.17, text: "NOT ALL WRONG", bg: GREEN, col: "#ffffff" }); } },
        // 20 · In your words: back in the night study, close on old Harry, quiet (music stops)
        { set: "study", beat: 11, trans: "dissolve", light: "night", cam: CAM.fit([0.1, 1.5, -0.95], { h: 1.35, a0: -8, a1: 2, elev: 2, push: 0.12 }), coc: 9,
          act: (S, u, f) => { jarFill(f, -999); S.actor("oldh", { x: 0.1, z: -0.95, expr: "smile_closed", prop: "chin", look: 0 }); } },
        // 21 · minimize my future regret: the quote card, REGRET highlighted
        { set: "study", word: [11, "minimize"], lead: 3, light: "lamp", steady: true, cam: CAM.fit([0, 1.6, 0.6], { w: 1.6, a0: 0, a1: 0, elev: 2, push: 0.08 }),
          act: (S, u, f) => { jarFill(f, -999); H.quote.p.visible = true; H.quote.draw({ k: Math.round(10 * E.ss(E.prog(f, tReg - 4, tReg + 10))) / 10 });
            S.pop("word", tReg, 26, { x: 0.55, y: 2.25, z: 0.45, w: 0.5, h: 0.3, text: "!", col: RED }); } },
        // 22 · You measured every risk in the market: Harry walks up to the standing mirror, risk tags pop and pop away
        { set: "study", beat: 12, trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([1.6, 1.35, -0.5], { w: 2.6, a0: 28, a1: 18, elev: 4, push: 0.08 }),
          act: (S, u, f) => { jarFill(f, -999); const k = E.ss(E.prog(f, S.a, S.a + 30)); S.actor("oldh", { x: E.lerp(0.4, 1.2, k), z: -0.4, side: true, mode: k < 1 ? "march" : "stand", phase: f * 0.05, expr: "neutral" });
            S.actor("oldh", { key: "refl", x: E.lerp(2.6, 2.15, k), z: -1.0, side: true, flip: true, mode: k < 1 ? "march" : "stand", phase: f * 0.05, expr: "neutral" });
            [["RATES", 0], ["CRASHES", 6], ["INFLATION", 12]].forEach(([t, d], i) => S.pop("label", tRisk + d, 22, { x: 0.6 + i * 0.55, y: 2.35 - i * 0.22, z: -0.3, w: 0.62, h: 0.2, text: t + " ✓", bg: NAVY, col: "#ffffff" })); } },
        // 23 · except the one in the mirror.: close on the mirror — the reflection, then REGRET slams onto the glass
        { set: "study", word: [12, "except"], lead: 3, light: (u, lf, f) => (f >= tMir ? K.light("danger") : K.light("lamp")), coc: 9,
          cam: CAM.fit([1.7, 1.4, -0.7], { w: 2.2, a0: 16, a1: 8, elev: 2, push: 0.12 }),
          act: (S, u, f) => { jarFill(f, -999); S.actor("oldh", { x: 1.2, z: -0.4, side: true, expr: f >= tMir ? "shock" : "nervous" });
            S.actor("oldh", { key: "refl", x: 2.15, z: -1.0, side: true, flip: true, expr: f >= tMir ? "shock" : "nervous" });
            const k = E.back(E.prog(f, tMir - 3, tMir + 5)); H.stamp.visible = f >= tMir - 3; H.stamp.scale.setScalar(Math.max(0.01, 1.6 - 0.6 * k)); H.stamp.rotation.z = -0.12;
            S.kick(tMir, 0.22); S.pop("impact", tMir, 26, { x: 2.0, y: 2.35, z: -0.4, w: 1.2, h: 0.5, text: "THUNK!" }); S.pop("burst", tMir, 16, { x: 2.0, y: 1.6, z: -0.45, w: 1.4, h: 1.4 }); } },
        // 24 · Follow…: calm golden library — young Harry faces us, pleased, pointing up at the follow card, framed low
        { set: "library", word: [13, "Follow."], lead: 2, steady: true, light: "golden", cam: CAM.fit([0, 2.0, 0.6], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { S.actor("harry", { x: 0, z: 0.75, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
