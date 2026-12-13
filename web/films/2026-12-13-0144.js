// "One Flip or a Hundred" — Paul Samuelson's lunch bet and myopic loss aversion.
// Documented (Samuelson, "Risk and Uncertainty: A Fallacy of Large Numbers", Scientia 1963; Benartzi & Thaler NBER w4369;
// Benartzi & Thaler, Management Science 1999; JDM 2017 replication note; Benartzi & Thaler, Heuristics and Biases; Sunstein &
// Thaler 2003): at lunch at MIT Samuelson offered colleagues a coin flip, win $200 / lose $100; one refused (he would feel the
// $100 loss more than the $200 gain) but said he'd take 100 such bets; Samuelson called it a fallacy. Over 100 such bets the
// chance of ending behind is ~0.044% (computed). In 1999 workers shown one-year returns of the same two funds put ~40% in stocks,
// shown simulated thirty-year returns ~80%.
// Invented for illustration: Nervous Ned, the cafeteria, the kitchen, the benefits office, the tally board, every face and sign.
// Worlds: a burnt-orange coin stage (frame 0: a giant coin spins at the camera; a coin rain; a loss/gain balance); a 1960s
// faculty cafeteria (tiled walls, trays, long table); Samuelson's lamp-lit study with a typewriter and the paper's title page;
// Nervous Ned's checker-floor kitchen with a bathroom scale, breakfast table, wall chart and calendar; a green-felt
// hundred-flip stage (10x10 coins flipping, a tally board, a FLIP COUNTER); a 1999 benefits office with two screens and
// stock/bond allocation bars.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a32", GREEN = "#2f9a52", BLUE = "#3a6ab8",
    ORANGE = "#c8532a", FELT = "#0f3d2f", NAVY = "#24304a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;

  // deterministic hundred flips (illustrative): 1 = win +$200, 0 = loss -$100
  const FL = []; { let s = 144; for (let i = 0; i < 100; i++) { s = (s * 1103515245 + 12345) % 2147483648; FL.push((s >> 16) % 100 < 53 ? 1 : 0); } }
  const totalAfter = (n) => { let t = 0; for (let i = 0; i < n; i++) t += FL[i] ? 200 : -100; return t; };

  // ---- canvases ----
  const pagePaint = (c, w, h) => { c.fillStyle = "#f8f3e4"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#2a2440";
    c.font = font(h, 0.06, true); c.fillText("RISK AND UNCERTAINTY:", w / 2, h * 0.16); c.font = font(h, 0.075, true); c.fillText("A FALLACY OF", w / 2, h * 0.3); c.fillText("LARGE NUMBERS", w / 2, h * 0.41);
    c.font = font(h, 0.045, true); c.fillText("PAUL A. SAMUELSON", w / 2, h * 0.53); c.strokeStyle = "#9a90b0"; c.lineWidth = 4;
    for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(w * 0.12, h * (0.63 + i * 0.055)); c.lineTo(w * (0.88 - (i % 3) * 0.08), h * (0.63 + i * 0.055)); c.stroke(); } };
  const chartPaint = (c, w, h, q) => { c.fillStyle = "#fbf7ec"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = font(h, 0.11); c.fillText(q.year ? "ONCE A YEAR" : "EVERY MORNING", w / 2, h * 0.12);
    c.lineWidth = 12; c.lineJoin = "round"; c.beginPath(); const N = q.year ? 6 : 60;
    for (let i = 0; i <= N; i++) { const x = w * (0.08 + 0.84 * (i / N)); const base = 0.78 - 0.45 * (i / N); const j = q.year ? 0 : 0.16 * Math.sin(i * 2.7) * Math.cos(i * 1.3);
      const y = h * (base + j); i ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.strokeStyle = q.year ? GREEN : RED; c.stroke(); if (q.year) for (let i = 0; i <= N; i++) { c.fillStyle = GREEN; c.beginPath(); c.arc(w * (0.08 + 0.84 * (i / N)), h * (0.78 - 0.45 * (i / N)), 16, 0, 7); c.fill(); } };
  const calPaint = (c, w, h, q) => { c.fillStyle = "#fbf7ec"; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, h * 0.28); ctr(c);
    c.fillStyle = CREAM; c.font = font(h, 0.16); c.fillText(q.m ?? "JAN", w / 2, h * 0.14); c.fillStyle = INK; c.font = font(h, 0.42); c.fillText(String(q.d ?? 1), w / 2, h * 0.64); };
  const tallyPaint = (c, w, h, q) => { c.fillStyle = "#13261f"; c.fillRect(0, 0, w, h); ctr(c); const n = q.n ?? 0, t = totalAfter(n);
    c.fillStyle = "#e8f2e8"; c.font = font(h, 0.15); c.fillText("FLIPS: " + n, w / 2, h * 0.24);
    c.fillStyle = t >= 0 ? "#6ce08f" : "#ff6a5a"; c.font = font(h, 0.24); c.fillText((t >= 0 ? "+$" : "−$") + Math.abs(t).toLocaleString("en-US"), w / 2, h * 0.55);
    if (q.odds) { c.fillStyle = GOLD; c.font = font(h, 0.1); c.fillText("CHANCE TO END BEHIND:", w / 2, h * 0.78); c.fillText("UNDER 1 IN 2,000", w / 2, h * 0.9); } };
  const counterPaint = (c, w, h, q) => { c.fillStyle = "#1a1a22"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#ff5a4a"; c.font = font(h, 0.42); c.fillText(String(q.n ?? 0).padStart(4, "0"), w / 2, h * 0.58);
    c.fillStyle = CREAM; c.font = font(h, 0.13); c.fillText("FLIP COUNTER", w / 2, h * 0.14); };

  const GRID = (i) => [-1.35 + 0.3 * (i % 10), 0, -1.35 + 0.3 * Math.floor(i / 10)];

  return {
    cast: {
      you: { jacket: "#6a7a52", pants: "#3a3a34", boots: "#2a1a10", hat: "hair", hair: "#3a2a1e", skin: "#f0c6a0", buttons: GOLD },
      sam: { jacket: "#3a4258", pants: "#2a2d38", boots: "#1a1a20", hat: "hair", hair: "#4a3424", skin: "#efc4a0", buttons: "#c8c8d0" },
      ned: { jacket: "#e88aa8", pants: "#4a5a8a", boots: "#7a4a2a", hat: "hair", hair: "#c8642a", moustache: "#a8501a", skin: "#f2c6a4", build: "stout", buttons: CREAM },
      wa: { jacket: "#2f7a8a", pants: "#2a2d38", boots: "#1a1a20", hat: "hair", hair: "#2a1a10", skin: "#c99067", dress: "#2f7a8a", buttons: GOLD },
      wb: { jacket: "#8a5a3a", pants: "#3a3a40", boots: "#1a1a20", hat: "hair", hair: "#b8b0a8", skin: "#efc09a", moustache: "#8a8078", buttons: CREAM },
    },
    sets: {
      // burnt-orange coin stage
      coin: (B) => {
        B.set.stage({ floor: "#7a3418", back: ORANGE });
        H.big = B.dyn(B.grp(0, 1.6, 0, 0, 1)); B.cyl(0.55, 0.55, 0.1, GOLD, 0, -0.05, 0, { in: H.big, rx: Math.PI / 2, seg: 36 });
        B.plate(0.6, 0.6, B.textTex("$", GOLD, "#8a5a10", 512, 512), 0, -0.3, 0.06, { in: H.big, d: 0.005 });
        H.rain = []; for (let i = 0; i < 24; i++) { const g = B.dyn(B.grp(0, 0, 0, 0, 1)); B.cyl(0.16, 0.16, 0.04, GOLD, 0, -0.02, 0, { in: g, rx: Math.PI / 2, seg: 20 }); H.rain.push(g); }
        // loss/gain balance
        H.scale = B.prop.scale({ x: 0, z: -0.6, s: 1.3 });
        const [pl, pr] = H.scale.pans;
        B.box(0.36, 0.42, 0.36, RED, 0, -0.52, 0, { in: pl }); B.plate(0.34, 0.2, B.textTex("−$100", RED, CREAM, 512, 300), 0, -0.3, 0.19, { in: pl, d: 0.01 });
        B.box(0.26, 0.2, 0.26, GREEN, 0, -0.52, 0, { in: pr }); B.plate(0.26, 0.15, B.textTex("+$200", GREEN, CREAM, 512, 300), 0, -0.42, 0.14, { in: pr, d: 0.01 });
        // one coin vs a stack of a hundred
        B.prop.pedestal({ x: -1.1, z: -0.4, r: 0.4, h: 0.6 }); B.prop.pedestal({ x: 1.1, z: -0.4, r: 0.4, h: 0.6 });
        H.one = B.prop.coin({ x: -1.1, y: 0.95, z: -0.4, r: 0.22 }); H.stack = B.prop.coinStack({ x: 1.1, y: 0.6, z: -0.4, r: 0.22, n: 22 });
        H.one1 = B.plate(0.6, 0.22, B.textTex("1 BET", CREAM, INK, 512, 188), -1.1, 0.25, 0.02, { d: 0.02 });
        H.st1 = B.plate(0.7, 0.22, B.textTex("100 BETS", CREAM, INK, 512, 161), 1.1, 0.25, 0.02, { d: 0.02 });
        B.lamp(-1, 5, 4, "#ffe0c0", 1.3, 16);
      },
      // 1960s faculty cafeteria
      caf: (B) => {
        B.set.room({ style: "kitchen", wall: "tiles:#f2e8c8:#d8c8a0", floor: "tiles:#efe6d0:#3a6a8a", w: 9, d: 7, h: 4, windows: [-3.0, 3.0], door: false });
        B.prop.table({ x: 0, z: -1.25, w: 2.6, d: 0.9, h: 0.62, col: "#c8d4d8" });
        for (const x of [-0.6, 0.6]) B.prop.chair({ x, z: -2.0, col: "#b84a3a" });
        for (const [x, c] of [[-0.6, "#7a9ab8"], [0.6, "#d8a83a"]]) { B.box(0.5, 0.03, 0.36, c, x, 0.62, -1.05); B.cyl(0.13, 0.13, 0.03, "#f8f8f0", x - 0.08, 0.65, -1.05, { seg: 18 }); B.cyl(0.04, 0.04, 0.09, "#f4f0e8", x + 0.3, 0.65, -1.1, { seg: 12 }); }
        B.prop.sign({ x: -0.9, y: 2.7, z: -3.44, text: "FACULTY LUNCH", bg: "#2a5a6a", fg: CREAM, w: 2.4, h: 0.44, edge: "#c8b070" });
        B.prop.sign({ x: 1.7, y: 2.75, z: -3.44, text: "M.I.T.", bg: "#8a2a2a", fg: CREAM, w: 1.0, h: 0.36, edge: "#c8b070" });
        H.clock = B.prop.clock({ x: 0.5, y: 2.9, z: -3.42, r: 0.3 });
        B.prop.counter({ x: -3.0, z: -2.8, w: 2.4, col: "metal:#a8b0b8" }); B.prop.plant({ x: 3.6, z: -2.9 });
        H.cc = B.dyn(B.grp(1.05, 0.66, -1.0, 0, 1)); B.cyl(0.07, 0.07, 0.015, GOLD, 0, 0, 0, { in: H.cc, rx: Math.PI / 2, seg: 20 });
        B.prop.lamp({ kind: "hang", x: 0, y: 4, z: -1.3, col: "#e8e0c8" });
        B.lamp(0, 3, 1.5, "#fff2dc", 1.0, 12);
      },
      // Samuelson's study at night
      study: (B) => {
        B.set.room({ style: "office", wall: "panel:#5a4630", floor: "floor:#6a4630", w: 8, d: 6, h: 4, windows: [2.6], door: false });
        B.prop.desk({ x: 0, z: -1.5, w: 2.0 }); B.prop.shelf({ x: -2.6, z: -2.75, w: 1.8, h: 2.4 });
        B.box(0.5, 0.18, 0.36, "#3a3e46", 0.6, 0.81, -1.35); B.box(0.44, 0.06, 0.1, "#2a2a30", 0.6, 0.99, -1.45);            // typewriter
        H.sheet = B.dyn(B.plate(0.34, 0.42, B.textTex("FALLACY", "#f8f3e4", "#2a2440", 512, 632), 0.6, 1.12, -1.5, { d: 0.005 }));
        H.page = live(B, 0.85, 1.1, 0.0, 1.55, -1.0, pagePaint, { frame: "#d8d0c0" });
        B.prop.lamp({ kind: "desk", x: -0.7, y: 0.81, z: -1.6 });
        for (let i = 0; i < 5; i++) B.box(0.3, 0.025, 0.4, "#f2ecdc", -0.15, 0.81 + i * 0.025, -1.5);
        B.lamp(0, 3, 1.2, "#ffd8a8", 0.7, 10);
      },
      // Nervous Ned's kitchen
      home: (B) => {
        B.set.room({ style: "kitchen", w: 7.5, d: 6, h: 3.8, windows: [2.6], door: false });
        B.box(0.5, 0.07, 0.42, "#f4f4f0", -1.0, 0, -0.7); H.dial = B.dyn(B.plate(0.2, 0.12, B.textTex("LB", "#fff8e0", RED, 256, 154), -1.0, 0.075, -0.82, { d: 0.005, rx: -Math.PI / 2 }));
        B.prop.table({ x: 1.0, z: -1.4, w: 1.3, d: 0.8, col: "#e8c87a" }); B.prop.chair({ x: 1.0, z: -2.05, col: "#3a7a9a" });
        B.cyl(0.16, 0.16, 0.025, "#f8f8f0", 0.95, 0.78, -1.3, { seg: 18 }); B.cyl(0.06, 0.06, 0.12, "#3a7a9a", 1.4, 0.78, -1.35, { seg: 12 });
        H.toast = B.dyn(B.grp(0.95, 0.81, -1.3, 0, 1)); B.box(0.16, 0.025, 0.16, "#d8a050", 0, 0, 0, { in: H.toast });
        H.chart = live(B, 1.5, 1.0, 0.7, 1.95, -2.94, chartPaint, { frame: "#5a3a24" });
        H.cal = live(B, 0.6, 0.75, -1.6, 2.0, -2.94, calPaint, { frame: "#5a3a24" });
        B.prop.counter({ x: -2.6, z: -2.55, w: 2.0, col: "#8ab8c8" });
        B.lamp(0, 3, 1.2, "#fff4e0", 1.0, 12);
      },
      // green-felt hundred-flip stage
      felt: (B) => {
        B.set.stage({ floor: "#1f6a4a", back: FELT });
        H.grid = []; for (let i = 0; i < 100; i++) { const [x, , z] = GRID(i); const g = B.dyn(B.grp(x, 0.04, z, 0, 1)); B.cyl(0.12, 0.12, 0.03, GOLD, 0, -0.015, 0, { in: g, seg: 16 }); H.grid.push(g); }
        H.tally = live(B, 2.2, 1.3, 0, 2.4, -2.4, tallyPaint, { frame: GOLD });
        H.ctr = B.dyn(B.grp(0, 0, 1.0, 0, 1)); B.box(0.9, 0.55, 0.5, "#3a3e46", 0, 0, 0, { in: H.ctr });
        H.ctrFace = live(B, 0.8, 0.42, 0, 0.29, 1.26, counterPaint, { frame: "#1a1a22" });
        H.slam = B.dyn(B.grp(0, 3, 1.0, 0, 1)); B.cyl(0.5, 0.5, 0.1, GOLD, 0, -0.05, 0, { in: H.slam, seg: 36 });
        H.flip1 = B.dyn(B.grp(0, 1.4, 0.8, 0, 1)); B.cyl(0.35, 0.35, 0.06, GOLD, 0, -0.03, 0, { in: H.flip1, rx: Math.PI / 2, seg: 30 });
        B.lamp(0, 5, 3, "#fff0c8", 1.3, 16);
      },
      // 1999 benefits office
      ben: (B) => {
        B.set.room({ style: "modern", wall: "concrete:#d8d4cc", w: 8, d: 6, h: 3.6, windows: [-2.8], door: false });
        for (const x of [-1.2, 1.3]) { B.prop.desk({ x, z: -1.6, w: 1.6, col: "#a8a49c" }); B.prop.chair({ x: x - 0.2, z: -0.8, col: "#3a3e46", ry: Math.PI }); }
        H.scrA = B.prop.screen({ x: -1.35, y: 0.81, z: -1.85, w: 0.9, h: 0.6 }); H.scrB = B.prop.screen({ x: 1.15, y: 0.81, z: -1.85, w: 0.9, h: 0.6 });
        H.barsA = B.prop.bars3d({ x: -0.6, y: 0.81, z: -1.45, vals: [0.4, 0.6], cols: [GREEN, BLUE], h: 0.7, bw: 0.18, gap: 0.08 });
        H.barsB = B.prop.bars3d({ x: 1.9, y: 0.81, z: -1.45, vals: [0.8, 0.2], cols: [GREEN, BLUE], h: 0.7, bw: 0.18, gap: 0.08 });
        B.prop.sign({ x: 0.1, y: 2.6, z: -2.94, text: "RETIREMENT PLAN · ENROLLMENT", bg: NAVY, fg: CREAM, w: 3.4, h: 0.4, edge: "#8a96a8" });
        B.prop.plant({ x: 3.3, z: -2.5 }); B.prop.lamp({ kind: "hang", x: 0, y: 3.6, z: -1.4, col: "#d8dce4" });
        B.lamp(0, 3, 1.2, "#f4f8ff", 1.0, 12);
      },
    },
    shots: (() => {
      const tRefuses = W(0, "refuses."), tOffer2 = W(0, "Offer", 1), tGrabs = W(0, "grabs"),
        tLunch = W(1, "lunch"), tPaul = W(1, "Paul"),
        tFlips = W(2, "flips"), tHeads = W(2, "Heads,"), tTwo2 = W(2, "two"), tTails = W(2, "Tails,"), tOne2 = W(2, "one"),
        tNo = W(3, "no."), tLosing = W(3, "Losing"), tSting = W(3, "sting"), tWinning = W(3, "winning"),
        tLet = W(4, "let"), tIn = W(4, "in."),
        tFallacy = W(5, "fallacy"), tPaper = W(5, "paper"),
        tSo6 = W(6, "So"), tOnce6 = W(6, "once?"),
        tNed = W(7, "Nervous"), tWeighs = W(7, "weighs"), tBump = W(7, "bump"), tBreak = W(7, "breakfast."),
        tYear = W(8, "year,"), tTrend = W(8, "trend."),
        tOne9 = W(9, "One"), tStings = W(9, "stings."), tA9 = W(9, "A"), tLess = W(9, "less"), tTries = W(9, "tries."),
        tDecades = W(10, "Decades"), tWorkers = W(10, "workers"), tSame10 = W(10, "same"),
        tShown11 = W(11, "Shown"), tForty = W(11, "forty"), tStocks11 = W(11, "stocks."),
        tShown12 = W(12, "Shown"), tEighty = W(12, "eighty."),
        tSame13 = W(13, "Same"), tStopped = W(13, "stopped"), tFlip13 = W(13, "flip."), tFollow = W(14, "Follow,");

      // ---- helpers ----
      const coinPath = (k) => [E.lerp(-2.6, -0.55, k), E.lerp(3.4, 1.2, k) + 0.5 * Math.sin(Math.PI * k), E.lerp(-2.0, 0.3, k)];
      const coinSet = (o = {}) => { H.big.visible = o.big !== false; if (o.big !== false) { const p = o.p ?? [0, 1.75, 0.6]; H.big.position.set(p[0], p[1], p[2]); H.big.rotation.x = o.spin ?? 0; }
        H.scale.visible = !!o.scale; H.scale.tilt(o.tilt ?? 0); H.one.visible = H.stack.visible = H.one1.visible = H.st1.visible = !!o.pair;
        const rk = o.rain ?? -1; H.rain.forEach((g, i) => { g.visible = rk >= 0; if (rk >= 0) { const d = (i * 0.37) % 1, x0 = -1.6 + 3.2 * ((i * 0.618) % 1), x = Math.abs(x0) < 0.5 ? x0 + Math.sign(x0 || 1) * 0.6 : x0, z = -1.4 + 1.6 * ((i * 0.41) % 1);
          const y = 4.2 - 3.6 * E.clamp(rk * 1.4 - d * 0.4) ; g.position.set(x, Math.max(0.2, y), z); g.rotation.x = 8 * rk + i; } }); };
      const cafCoin = (f, t0) => { const k = E.prog(f, t0, t0 + 24); H.cc.position.y = 0.66 + 1.1 * Math.sin(Math.PI * k); H.cc.rotation.x = 14 * k; };
      const grid = (f, t0, per = 0.45) => { let n = 0; H.grid.forEach((g, i) => { const s = t0 + i * per, k = E.prog(f, s, s + 8); if (f >= s + 8) n = i + 1;
          g.position.y = 0.04 + 0.35 * Math.sin(Math.PI * k); g.rotation.x = Math.PI * k + (k >= 1 ? 0 : 0); }); return n; };
      const home = (o = {}) => { H.chart.draw({ year: !!o.year }); H.cal.draw({ m: o.m ?? "MON", d: o.d ?? 1 }); H.toast.visible = !o.noToast; };
      const ben = (o = {}) => { H.scrA.draw({ curve: (x) => 0.5 + 0.32 * Math.sin(x * 37) * Math.cos(x * 13), label: "1-YEAR RETURNS", ck: "a" });
        H.scrB.draw({ curve: (x) => 0.2 + 0.6 * x, label: "30-YEAR RETURNS", ck: "b" }); H.barsA.grow(o.a ?? 1); H.barsB.grow(o.b ?? 1); };
      const felt = (o = {}) => { H.tally.draw({ n: o.n ?? 0, odds: !!o.odds }); H.ctrFace.draw({ n: o.c ?? 0 }); H.slam.visible = !!o.slam; H.flip1.visible = !!o.flip1; };

      return [
        // 0 · frame 0: a giant coin spins in at the camera on the orange stage and stops in front of you; "No thanks."
        { set: "coin", f: 0, light: K.backdrop(ORANGE), steady: true,
          cam: CAM.fit([-0.1, 1.45, -0.2], { w: 3.0, a0: -28, a1: -6, elev: 8, push: 0.12 }),
          act: (S, u, f) => { const k = E.ss(Math.min(1, u * 1.25)); coinSet({ p: coinPath(k), spin: 12 * (1 - k) }); S.actor("you", { x: 0.4, z: -0.5, expr: f > tRefuses - 8 ? "stern" : "neutral", prop: f > tRefuses - 6 ? "fists" : undefined, look: -0.3 });
            S.pop("speed", 2, 26, { x: -1.6, y: 2.9, z: -1.2, w: 0.9, h: 0.9, pop: false }); S.say("No thanks.", tRefuses - 4, 30, { x: 0.9, y: 2.35, z: -0.3, w: 1.1, h: 0.44, tail: "left" }); } },
        // 1 · Offer a hundred, he grabs them: coins rain down, you grin and grab
        { set: "coin", word: [0, "Offer", 1], lead: 3, light: K.backdrop(ORANGE), cam: CAM.fit([0.1, 1.55, -0.3], { w: 3.4, a0: -10, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { coinSet({ big: false, rain: E.prog(f, tOffer2, tOffer2 + 50) }); S.actor("you", { x: 0.1, z: -0.4, expr: f > tGrabs - 4 ? "laugh" : "grin", prop: "up", look: 0.1 });
            S.pop("label", tOffer2 + 10, 50, { x: 0.1, y: 2.6, z: -0.2, w: 1.0, h: 0.38, text: "× 100", bg: GOLD, col: INK, hold: true }); S.pop("confetti", tGrabs, 20, { x: 0.1, y: 2.2, z: 0, w: 1.6, h: 1.2 }); } },
        // 2 · Imagine you're at lunch at M.I.T.: whip into the 1960s faculty cafeteria, two economists at the long table
        { set: "caf", word: [1, "Imagine"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.0, 1.35, -1.5], { w: 4.0, a0: -14, a1: -6, elev: 7, push: 0.08 }),
          act: (S, u, f) => { H.clock.time(12.4 + 0.1 * u); S.actor("you", { x: -0.6, z: -1.85, mode: "sit", expr: "smile", look: 0.4 }); S.actor("sam", { x: 0.6, z: -1.85, mode: "sit", expr: "grin", look: -0.4 });
            S.pop("label", tLunch + 4, 50, { x: 0.0, y: 2.25, z: -1.0, w: 1.6, h: 0.36, text: "LUNCH AT M.I.T.", bg: "#8a2a2a", col: CREAM, hold: true }); } },
        // 3 · the economist Paul Samuelson: close on Samuelson, name card
        { set: "caf", word: [1, "Paul"], lead: 8, light: "interior", cam: CAM.fit([0.55, 1.15, -1.7], { w: 1.8, a0: 14, a1: 8, elev: 9, push: 0.12 }),
          act: (S, u, f) => { S.actor("sam", { x: 0.6, z: -1.85, mode: "sit", expr: "smile", look: 0.1 }); S.actor("you", { x: -0.6, z: -1.85, mode: "sit", expr: "smile", look: 0.4 });
            S.pop("label", tPaul - 2, 50, { x: 0.6, y: 2.0, z: -1.4, w: 1.5, h: 0.34, text: "PAUL SAMUELSON", bg: CREAM, col: INK, hold: true }); } },
        // 4 · He flips a coin: insert, the coin spins up off the table
        { set: "caf", word: [2, "He"], lead: 2, light: "interior", steady: true, coc: 11, cam: CAM.fit([0.85, 1.2, -1.2], { w: 1.5, a0: 6, a1: 0, elev: 4, push: 0.1 }),
          act: (S, u, f) => { cafCoin(f, tFlips); S.actor("sam", { x: 0.6, z: -1.85, mode: "sit", expr: "grin", look: 0.2 }); S.pop("sparks", tFlips + 12, 14, { x: 1.05, y: 1.75, z: -1.0, w: 0.5, h: 0.5 }); } },
        // 5 · Heads, you win two hundred: two-shot, HEADS +$200
        { set: "caf", word: [2, "Heads,"], lead: 2, light: "interior", cam: CAM.fit([0.0, 1.2, -1.5], { w: 2.5, a0: 8, a1: 2, elev: 8, push: 0.08 }),
          act: (S, u, f) => { S.actor("sam", { x: 0.6, z: -1.85, mode: "sit", expr: "laugh", look: -0.4 }); S.actor("you", { x: -0.6, z: -1.85, mode: "sit", expr: "grin", look: 0.4 });
            S.pop("label", tHeads, 60, { x: -0.6, y: 2.05, z: -1.2, w: 1.3, h: 0.36, text: "HEADS +$200", bg: GREEN, col: CREAM, hold: true }); S.pop("dollar", tTwo2, 18, { x: -0.6, y: 1.8, z: -1.0, w: 0.3, h: 0.3, rise: 0.4 }); } },
        // 6 · Tails, you pay him one hundred: closer on you, TAILS −$100
        { set: "caf", word: [2, "Tails,"], lead: 2, light: "interior", cam: CAM.fit([-0.3, 1.2, -1.6], { w: 2.0, a0: -12, a1: -6, elev: 8, push: 0.1 }),
          act: (S, u, f) => { S.actor("you", { x: -0.6, z: -1.85, mode: "sit", expr: f > tOne2 ? "nervous" : "neutral", look: 0.4 }); S.actor("sam", { x: 0.6, z: -1.85, mode: "sit", expr: "smile", look: -0.4 });
            S.pop("label", tTails, 50, { x: -0.2, y: 2.05, z: -1.2, w: 1.3, h: 0.36, text: "TAILS −$100", bg: RED, col: CREAM, hold: true }); } },
        // 7 · You say no: reaction close-up, sweat, you shake your head
        { set: "caf", word: [3, "You"], lead: 2, light: "interior", cam: CAM.fit([-0.6, 1.15, -1.75], { w: 1.4, a0: -6, a1: 2, elev: 10, push: 0.1 }),
          act: (S, u, f) => { S.actor("you", { x: -0.6, z: -1.85, mode: "sit", expr: "nervous", headTilt: 0.12 * Math.sin((f - S.a) * 0.5), look: 0.1 });
            S.pop("sweat", tNo - 2, 22, { x: -0.35, y: 1.6, z: -1.5, w: 0.25, h: 0.25 }); } },
        // 8 · Losing a hundred would sting more than winning two: dissolve to the balance on the orange stage, the loss side sinks
        { set: "coin", word: [3, "Losing"], trans: "dissolve", light: K.backdrop(ORANGE), steady: true, cam: CAM.fit([0, 1.4, -0.6], { w: 3.4, a0: 6, a1: 2, elev: 3, push: 0.08 }),
          act: (S, u, f) => { const a = 0.32 * E.back(E.prog(f, tSting - 6, tSting + 10)); coinSet({ big: false, scale: true, tilt: a }); S.kick(tSting + 4, 0.05);
            S.pop("label", tSting + 2, 40, { x: -0.75, y: 2.55, z: -0.3, w: 1.2, h: 0.32, text: "FEELS BIGGER", bg: RED, col: CREAM, hold: true }); S.pop("label", tWinning, 26, { x: 0.8, y: 2.2, z: -0.3, w: 1.0, h: 0.32, text: "FEELS SMALL", bg: GREEN, col: CREAM, hold: true }); } },
        // 9 · Then you add: let me make a hundred of them: whip back to the table, finger up, bubble
        { set: "caf", word: [4, "Then"], trans: "whip", dir: -1, light: "interior", cam: CAM.fit([-0.05, 1.25, -1.5], { w: 2.6, a0: -10, a1: -4, elev: 8, push: 0.08 }),
          act: (S, u, f) => { S.actor("you", { x: -0.6, z: -1.85, mode: "sit", expr: "grin", prop: "up", look: 0.4 }); S.actor("sam", { x: 0.6, z: -1.85, mode: "sit", expr: f > tIn ? "shock" : "neutral", look: -0.4 });
            S.say("Make it a hundred!", tLet - 4, 52, { x: -0.6, y: 2.25, z: -1.4, w: 1.5, h: 0.46, tail: "left" }); S.pop("exclaim", tIn + 2, 16, { x: 0.85, y: 1.9, z: -1.5, w: 0.25, h: 0.4 }); } },
        // 10 · Samuelson calls that a fallacy: whip to his lamp-lit study, typing, "A fallacy!"
        { set: "study", word: [5, "Samuelson"], trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([0.0, 1.5, -1.7], { w: 2.8, a0: 12, a1: 6, elev: 5, push: 0.08 }),
          act: (S, u, f) => { H.page.p.visible = false; H.sheet.position.y = 1.12 + 0.02 * Math.sin(f * 1.3); S.actor("sam", { x: -0.35, z: -2.2, expr: "stern", prop: "point", look: 0.4 });
            S.say("A fallacy!", tFallacy - 4, 40, { x: 0.45, y: 2.4, z: -1.9, w: 1.0, h: 0.44, tail: "left" }); for (let i = 0; i < 3; i++) S.pop("word", S.a + 6 + i * 7, 10, { x: 0.75 + 0.12 * i, y: 1.3, z: -1.2, w: 0.3, h: 0.2, text: "tak", col: INK }); } },
        // 11 · and writes a paper on it: insert, the title page
        { set: "study", word: [5, "paper"], lead: 4, light: "lamp", steady: true, coc: 11, cam: CAM.fit([0.0, 1.55, -1.0], { w: 1.2, a0: 4, a1: 0, elev: 2, push: 0.1 }),
          act: (S, u, f) => { S.pop("label", tPaper + 4, 26, { x: 0.0, y: 2.2, z: -0.9, w: 1.1, h: 0.26, text: "SCIENTIA · 1963", bg: GOLD, col: INK, hold: true });
            for (let i = 0; i < 3; i++) S.pop("page", S.a + 2 + i * 6, 14, { x: 0.5, y: 1.4, z: -0.9, w: 0.3, h: 0.4, rise: 0.4, spin: 1.5 }); } },
        // 12 · So why take a hundred bets you won't take once?: storm-lit orange stage, one coin vs a stack, you shrug
        { set: "coin", word: [6, "So"], trans: "dissolve", light: K.light("storm", { sat: 0.9 }), cam: CAM.fit([0, 1.25, -0.4], { w: 3.4, a0: -8, a1: -2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { coinSet({ big: false, pair: true }); S.actor("you", { x: 0, z: 0.0, expr: "nervous", prop: "shrug", look: 0 });
            S.pop("question", S.a + 8, 40, { x: -0.5, y: 2.4, z: 0.1, w: 0.35, h: 0.45 }); S.pop("question", tOnce6 - 4, 30, { x: 0.5, y: 2.5, z: 0.1, w: 0.4, h: 0.5 }); } },
        // 13 · You see, Nervous Ned weighs himself every morning: whip to his kitchen, Ned steps on the scale
        { set: "home", word: [7, "You"], trans: "whip", dir: -1, light: "day", cam: CAM.fit([-0.6, 1.4, -1.0], { w: 3.0, a0: -14, a1: -6, elev: 5, push: 0.08 }),
          act: (S, u, f) => { home({}); const k = E.ss(E.prog(f, S.a, tWeighs + 4)); S.actor("ned", { x: E.lerp(-2.2, -1.0, k), y: 0.07 * (k >= 1 ? 1 : 0), z: -0.7, mode: k < 1 ? "stroll" : "stand", phase: f * 0.05, expr: "nervous", look: 0.3 });
            S.pop("label", tNed, 50, { x: -1.0, y: 2.3, z: -0.5, w: 1.6, h: 0.36, text: "NERVOUS NED", bg: "#e88aa8", col: INK, hold: true }); } },
        // 14 · every morning: insert on the scale, the readout jumps
        { set: "home", word: [7, "every"], lead: 2, light: "day", steady: true, cam: CAM.fit([-1.0, 1.1, -0.6], { w: 1.6, a0: 10, a1: 4, elev: 10, push: 0.1 }),
          act: (S, u, f) => { home({}); S.actor("ned", { x: -1.0, y: 0.07, z: -0.7, expr: "shock", look: 0.4, tilt: 0.05 * Math.sin(f * 0.9) });
            ["+1 LB!", "−2 LB", "+1 LB!"].forEach((t, i) => S.pop("label", S.a + 2 + i * 9, 9, { x: -0.6 + 0.2 * i, y: 1.9 - 0.15 * i, z: -0.4, w: 0.8, h: 0.3, text: t, bg: i === 1 ? GREEN : RED, col: CREAM, hold: true })); } },
        // 15 · Every bump ruins his breakfast: at the table, the toast slips off the plate
        { set: "home", word: [7, "Every"], lead: 2, light: "day", cam: CAM.fit([0.95, 1.3, -1.4], { w: 2.0, a0: 12, a1: 6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { home({}); const k = E.easeIn(E.prog(f, tBreak - 4, tBreak + 8)); H.toast.position.set(0.95 + 0.4 * k, 0.81 - 0.78 * k, -1.3 + 0.2 * k); H.toast.rotation.z = 2.5 * k;
            S.actor("ned", { x: 1.0, z: -2.0, mode: "sit", expr: f > tBreak - 4 ? "shock" : "nervous", look: 0.1 }); S.pop("label", tBump - 2, 24, { x: 1.4, y: 2.0, z: -1.3, w: 0.7, h: 0.3, text: "+1 LB", bg: RED, col: CREAM, hold: true });
            S.kick(tBreak + 6, 0.05); S.pop("exclaim", tBreak, 18, { x: 1.35, y: 1.7, z: -1.7, w: 0.25, h: 0.4 }); } },
        // 16 · Weigh in once a year, you only see the trend: dissolve to golden light, the calendar runs, the chart smooths, Ned relaxed
        { set: "home", word: [8, "Weigh"], trans: "dissolve", light: "golden", cam: CAM.fit([0.0, 1.7, -1.8], { w: 3.4, a0: -6, a1: 0, elev: 4, push: 0.08 }),
          act: (S, u, f) => { const M = ["JAN", "MAR", "MAY", "JUL", "SEP", "NOV", "DEC"]; const mi = Math.min(6, Math.floor(E.prog(f, S.a, tYear + 6) * 7));
            home({ year: f >= tYear, m: M[mi], d: mi === 6 ? 31 : 1 }); S.actor("ned", { x: -0.3, z: -1.6, expr: f >= tYear ? "smile_closed" : "neutral", prop: "hold", look: 0.2 });
            S.pop("label", tTrend - 2, 30, { x: 0.7, y: 2.75, z: -2.7, w: 0.9, h: 0.3, text: "TREND", bg: GREEN, col: CREAM, hold: true }); } },
        // 17 · One flip stings: push through into the green-felt stage, a single coin flips — STING
        { set: "felt", word: [9, "One"], trans: "zoom", light: K.backdrop(FELT), cam: CAM.fit([0, 1.4, 0.8], { w: 1.8, a0: -10, a1: -4, elev: 3, push: 0.1 }),
          act: (S, u, f) => { felt({ flip1: true }); grid(f, 99999); const k = E.prog(f, S.a, tStings); H.flip1.position.y = 1.4 + 0.3 * Math.sin(Math.PI * k); H.flip1.rotation.x = Math.PI * 4 * k;
            S.pop("label", tStings, 22, { x: 0, y: 2.2, z: 1.0, w: 0.9, h: 0.34, text: "−$100", bg: RED, col: CREAM, hold: true }); S.pop("zap", tStings, 14, { x: 0.4, y: 1.6, z: 1.0, w: 0.5, h: 0.5 }); S.kick(tStings, 0.05); } },
        // 18 · A hundred flips: wide, the 10x10 coins flip in a wave, the tally climbs
        { set: "felt", word: [9, "A"], lead: 2, light: K.backdrop(FELT), cam: CAM.fit([0, 1.2, -0.6], { w: 4.0, a0: -16, a1: -8, elev: 26, push: 0.06 }),
          act: (S, u, f) => { const n = grid(f, S.a, 0.42); felt({ n }); } },
        // 19 · lose money less than once in two thousand tries: the tally board, the odds line, you laugh
        { set: "felt", word: [9, "less"], lead: 3, light: K.backdrop(FELT), cam: CAM.fit([0, 2.0, -1.6], { w: 2.8, a0: 8, a1: 2, elev: 2, push: 0.08 }),
          act: (S, u, f) => { grid(f, -1000); felt({ n: 100, odds: f >= tLess + 4 }); S.actor("you", { x: -0.65, z: -0.3, expr: "laugh", prop: "point", look: 0.5 });
            S.pop("sparks", tLess + 4, 16, { x: 0, y: 2.0, z: -2.2, w: 1.2, h: 0.8 }); } },
        // 20 · Decades later: flash (time jump) into the 1999 benefits office, wide
        { set: "ben", word: [10, "Decades"], trans: "flash", light: "office", cam: CAM.fit([0.05, 1.6, -1.6], { w: 4.8, a0: -12, a1: -6, elev: 7, push: 0.08 }),
          act: (S, u, f) => { ben({ a: 0.02, b: 0.02 }); S.actor("wa", { x: -1.3, z: -0.75, expr: "neutral", look: 0.2 }); S.actor("wb", { x: 1.3, z: -0.75, expr: "neutral", look: -0.2 });
            S.pop("label", tDecades + 4, 50, { x: 0.05, y: 2.4, z: -1.2, w: 0.9, h: 0.38, text: "1999", bg: GOLD, col: INK, hold: true }); } },
        // 21 · researchers showed workers the same two funds: two-shot, SAME 2 FUNDS
        { set: "ben", word: [10, "workers"], lead: 3, light: "office", cam: CAM.fit([0.05, 1.35, -1.0], { w: 3.5, a0: 8, a1: 2, elev: 3, push: 0.08 }),
          act: (S, u, f) => { ben({ a: 0.02, b: 0.02 }); S.actor("wa", { x: -1.1, z: -0.6, expr: "smile", prop: "hold", look: 0.3 }); S.actor("wb", { x: 1.2, z: -0.6, expr: "smile", prop: "hold", look: -0.3 });
            S.pop("label", tSame10 - 2, 40, { x: 0.05, y: 2.15, z: -0.6, w: 1.4, h: 0.34, text: "SAME 2 FUNDS", bg: NAVY, col: CREAM, hold: true }); } },
        // 22 · Shown one-year returns: whip to worker A at her jagged screen
        { set: "ben", word: [11, "Shown"], trans: "whip", dir: -1, light: "office", cam: CAM.fit([-1.2, 1.3, -1.4], { w: 2.0, a0: -14, a1: -8, elev: 3, push: 0.1 }),
          act: (S, u, f) => { ben({ a: 0.02, b: 0.02 }); S.actor("wa", { x: -1.85, z: -0.9, expr: "nervous", look: 0.5 }); S.pop("sweat", S.a + 12, 22, { x: -1.6, y: 1.7, z: -0.8, w: 0.25, h: 0.25 }); } },
        // 23 · about forty percent in stocks: insert, the green stocks bar grows to 40%
        { set: "ben", word: [11, "forty"], lead: 3, light: "office", steady: true, coc: 10, cam: CAM.fit([-0.6, 1.2, -1.45], { w: 1.0, a0: 8, a1: 2, elev: 4, push: 0.08 }),
          act: (S, u, f) => { ben({ a: E.back(E.prog(f, tForty - 2, tForty + 12)), b: 0.02 });
            S.pop("label", tForty, 40, { x: -0.6, y: 1.72, z: -1.3, w: 0.8, h: 0.28, text: "40% STOCKS", bg: GREEN, col: CREAM, hold: true }); } },
        // 24 · Shown thirty-year returns: whip to worker B at his smooth screen
        { set: "ben", word: [12, "Shown"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([1.2, 1.3, -1.4], { w: 2.1, a0: 10, a1: 4, elev: 3, push: 0.1 }),
          act: (S, u, f) => { ben({ a: 1, b: 0.02 }); S.actor("wb", { x: 0.85, z: -0.9, expr: "smile", look: 0.5 }); } },
        // 25 · about eighty: push in, the stocks bar shoots to 80%
        { set: "ben", word: [12, "about"], lead: 3, light: "office", steady: true, coc: 10, cam: CAM.fit([1.9, 1.3, -1.45], { w: 1.1, a0: -8, a1: -2, elev: 4, push: 0.14 }),
          act: (S, u, f) => { ben({ a: 1, b: E.back(E.prog(f, tEighty - 6, tEighty + 10)) }); S.kick(tEighty + 4, 0.06);
            S.pop("label", tEighty, 40, { x: 1.9, y: 1.98, z: -1.3, w: 0.8, h: 0.28, text: "80% STOCKS", bg: GREEN, col: CREAM, hold: true }); } },
        // 26 · Same stocks: two-shot of both desks, SAME STOCKS
        { set: "ben", word: [13, "Same"], lead: 2, light: "office", cam: CAM.fit([0.1, 1.35, -1.4], { w: 3.6, a0: -4, a1: 2, elev: 4, push: 0.06 }),
          act: (S, u, f) => { ben({ a: 1, b: 1 }); S.actor("wa", { x: -1.85, z: -0.9, expr: "neutral", look: 0.6 }); S.actor("wb", { x: 0.65, z: -0.9, expr: "grin", look: -0.6 });
            S.pop("label", tSame13, 30, { x: 0.1, y: 2.3, z: -1.2, w: 1.4, h: 0.34, text: "SAME STOCKS", bg: NAVY, col: CREAM, hold: true }); } },
        // 27 · They just stopped counting every flip: smash to the felt stage, the counter ticks, a giant coin slams it flat on "flip."
        { set: "felt", word: [13, "They"], lead: 2, trans: "smash", light: K.backdrop(FELT), cam: CAM.fit([0, 0.9, 1.0], { w: 2.2, a0: 10, a1: 4, elev: 8, push: 0.08 }),
          act: (S, u, f) => { grid(f, -1000); const hit = f >= tFlip13; const k = E.easeIn(E.prog(f, tFlip13 - 8, tFlip13));
            felt({ n: 100, c: hit ? 0 : Math.floor((f - S.a) * 7), slam: true }); H.slam.position.y = E.lerp(3.2, 0.6, k);
            if (hit) { H.ctr.scale.y = 0.45; H.ctrFace.p.scale.y = 0.45; H.ctrFace.p.position.y = 0.13; H.slam.position.y = 0.3; }
            S.kick(tFlip13, 0.16); S.pop("impact", tFlip13, 26, { x: 0.3, y: 1.3, z: 1.4, w: 1.2, h: 0.7, text: "CLANG!" }); S.pop("stars", tFlip13 + 2, 20, { x: 0, y: 0.9, z: 1.3, w: 1.0, h: 0.6 }); } },
        // 28 · Follow…: calm cafeteria, you stand by the table holding the coin, smile and point up at the card, framed low
        { set: "caf", word: [14, "Follow,"], lead: 2, steady: true, light: "interior", cam: CAM.fit([0.0, 1.65, -0.6], { w: 2.6, a0: 6, a1: 4, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.clock.time(13); S.actor("you", { x: -0.1, z: -0.3, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
