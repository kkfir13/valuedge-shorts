// "The Anomaly That Never Ended" — 1958: stocks start yielding less than bonds, and it lasts fifty years.
// Documented (Peter L. Bernstein's late-2008 letter reprinted by Ritholtz/Mauldin; Jason Zweig's interview with Bernstein;
// Financial Advisor 2004; CNBC 2016; NYIF; Damodaran 2008; FinanceProfessor/MarketWatch 2008; The Spectator 1966): from the
// start of the data (1871) the stock dividend yield was almost always above the bond yield; at the start of 1929 they
// touched, then the crash; in the 1958 rally stocks began to yield less than bonds; Bernstein's older partners said it was
// an anomaly that could not last; it held until late 2008; Bernstein (late 2008): "I am still waiting for the anomaly to be
// corrected." Mechanism: inflation erodes a fixed coupon, dividends can grow.
// Invented for illustration: the lion tamer, the paycheck window, the grocery, the partners' faces, every sign and prop;
// the yield lines on the chart are schematic.
// Worlds: a violet "yield fountain" stage (two faucets pouring coins into STOCKS and BONDS jars); a big-top circus ring with
// a lion; Bernstein's 1958 New York office (teal walls, blinds, a wall chart, two partners in armchairs) and the same office
// in 2008 at night; a 1950s factory payroll window; a 1950s corner grocery with climbing price tags.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a32", GREEN = "#2f9a52", BLUE = "#3f7fd0",
    VIOLET = "#4a3a78", TEALW = "#4f8a86";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;

  // schematic yields (percent): stocks' dividend yield vs the bond yield, 1880-2008
  const SY = [[1880, 5.2], [1900, 4.2], [1915, 5.6], [1920, 6.2], [1929, 3.5], [1932, 8.0], [1940, 5.8], [1950, 7.0], [1955, 4.2], [1958, 3.3], [1965, 3.0], [1974, 5.2], [1980, 5.4], [1990, 3.6], [2000, 1.2], [2008, 3.2]];
  const BY = [[1880, 4.0], [1900, 3.1], [1915, 4.2], [1920, 5.0], [1929, 3.6], [1932, 3.6], [1940, 2.3], [1950, 2.3], [1955, 2.9], [1958, 3.8], [1965, 4.3], [1974, 7.5], [1980, 11.0], [1990, 8.5], [2000, 6.0], [2008, 2.7]];
  const at = (A, y) => { if (y <= A[0][0]) return A[0][1]; for (let i = 1; i < A.length; i++) if (y <= A[i][0]) { const [a, va] = A[i - 1], [b, vb] = A[i]; return va + (vb - va) * ((y - a) / (b - a)); } return A[A.length - 1][1]; };
  const chartPaint = (c, w, h, q) => { c.fillStyle = "#f4ecd8"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = font(h, 0.075, true); c.fillText("WHAT YOU GET PAID", w / 2, h * 0.08);
    const X = (yr) => w * (0.08 + 0.86 * ((yr - 1880) / 128)), Y = (v) => h * (0.9 - v / 13.5);
    c.strokeStyle = "#c8bca0"; c.lineWidth = 3; for (let v = 2; v <= 12; v += 2) { c.beginPath(); c.moveTo(w * 0.08, Y(v)); c.lineTo(w * 0.94, Y(v)); c.stroke(); }
    const end = q.yr ?? 1880, line = (A, col) => { c.strokeStyle = col; c.lineWidth = 14; c.lineJoin = "round"; c.beginPath(); for (let yr = 1880; yr <= end + 1e-6; yr += 0.5) { const p = [X(yr), Y(at(A, yr))]; yr === 1880 ? c.moveTo(...p) : c.lineTo(...p); } c.stroke(); };
    if (end > 1880) { line(BY, BLUE); line(SY, "#d89a1a"); }
    c.font = font(h, 0.06); c.textAlign = "left"; c.fillStyle = "#c8860e"; c.fillText("STOCKS", w * 0.1, h * 0.2); c.fillStyle = BLUE; c.fillText("BONDS", w * 0.1, h * 0.28);
    if (q.mark) { c.strokeStyle = RED; c.lineWidth = 8; c.beginPath(); c.arc(X(1958), Y(3.55), h * 0.08, 0, 7); c.stroke(); }
    c.textAlign = "center"; c.fillStyle = INK; c.font = font(h, 0.08); c.fillText(String(Math.floor(end)), w * 0.84, h * 0.13); };
  const calPaint = (c, w, h, q) => { c.fillStyle = "#fbf7ec"; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, h * 0.28); ctr(c);
    c.fillStyle = CREAM; c.font = font(h, 0.16); c.fillText("SEPTEMBER", w / 2, h * 0.14); c.fillStyle = INK; c.font = font(h, 0.42); c.fillText(String(q.yr ?? 1958), w / 2, h * 0.62); };
  const paperPaint = (c, w, h, q) => { c.fillStyle = "#fbf8ef"; c.fillRect(0, 0, w, h); c.fillStyle = INK; c.textAlign = "left"; c.textBaseline = "top"; c.font = `bold ${Math.round(h * 0.11)}px "Courier New", monospace`;
    const s = "I AM STILL\nWAITING.".slice(0, q.n ?? 0).split("\n"); s.forEach((l, i) => c.fillText(l, w * 0.1, h * (0.2 + i * 0.16))); };
  const tagPaint = (c, w, h, q) => { c.fillStyle = "#fff6c8"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = RED; c.font = font(h, 0.6); c.fillText(q.p ?? "10¢", w / 2, h * 0.55); };

  // builders
  const jar = (B, x, col, label) => { const g = B.dyn(B.grp(x, 0, 0, 0, 1)); B.cyl(0.55, 0.6, 0.35, "#e8e0f0", 0, 0, 0, { in: g, seg: 24 });
    B.plate(0.85, 0.24, B.textTex(label, col, CREAM, 640, 181), 0, 0.17, 0.6, { in: g, d: 0.02 });
    const fill = B.dyn(B.grp(0, 0.37, 0, 0, 1, g)); B.cyl(0.36, 0.36, 1.6, col, 0, 0, 0, { in: fill, seg: 24 });
    const gl = new B.THREE.MeshToonMaterial({ color: "#d8f0ff", transparent: true, opacity: 0.28 }); B.cyl(0.42, 0.42, 1.7, gl, 0, 0.35, 0, { in: g, seg: 24, open: true, cast: false });
    B.cyl(0.44, 0.44, 0.06, "#e8e8f0", 0, 2.03, 0, { in: g, seg: 24 }); return { g, fill }; };
  const faucet = (B, x, col) => { const g = B.grp(x, 3.0, -0.1, 0, 1); B.box(0.24, 0.24, 1.2, "metal:#b8b8c4", 0, 0, -0.9, { in: g }); B.cyl(0.11, 0.11, 0.35, "metal:#b8b8c4", 0, -0.32, 0, { in: g });
    B.box(0.24, 0.24, 0.3, "metal:#b8b8c4", 0, 0, -0.1, { in: g }); B.cyl(0.18, 0.18, 0.06, col, 0, 0.26, -0.1, { in: g });
    const coins = []; for (let i = 0; i < 10; i++) { const c = B.dyn(B.grp(x, 2.6, -0.1, 0, 1)); B.cyl(0.09, 0.09, 0.025, GOLD, 0, 0, 0, { in: c, rx: Math.PI / 2, seg: 14 }); coins.push(c); } return coins; };
  const lion = (B) => { const g = B.dyn(B.grp(0.9, 0, -0.6, 0.7, 1)); const C = "#e0a040";
    B.ball(0.45, C, 0, 0.75, 0, { in: g, sx: 1.5, sy: 0.85 }); for (const [x, z] of [[-0.45, -0.22], [-0.45, 0.22], [0.45, -0.22], [0.45, 0.22]]) B.cyl(0.09, 0.1, 0.55, C, x, 0, z, { in: g });
    const head = B.dyn(B.grp(-0.75, 1.15, 0, 0, 1, g)); B.ball(0.42, "#b8561e", 0.08, 0, 0, { in: head }); B.ball(0.28, C, -0.3, -0.02, 0, { in: head });
    for (const z of [-0.11, 0.11]) B.ball(0.045, INK, -0.53, 0.08, z, { in: head }); B.ball(0.06, "#5a2a1a", -0.58, -0.02, 0, { in: head });
    const jaw = B.dyn(B.ball(0.12, "#5a1a1a", -0.52, -0.16, 0, { in: head, sx: 0.6, sy: 0.3 })); for (const z of [-0.18, 0.18]) B.ball(0.08, C, 0.02, 0.24, z, { in: head });
    const tail = B.grp(0.65, 0.85, 0, 0, 1, g); B.cyl(0.03, 0.03, 0.6, C, 0, 0, 0, { in: tail, rz: -0.8 }); B.ball(0.08, "#b8561e", 0.45, 0.4, 0, { in: tail }); return { g, head, jaw }; };
  const env = (B, x, y, z, s, txt, col) => { const g = B.dyn(B.grp(x, y, z, 0, s)); B.box(0.36, 0.22, 0.03, col, 0, 0, 0, { in: g }); B.plate(0.3, 0.12, B.textTex(txt, col, INK, 512, 205), 0, 0.11, 0.02, { in: g, d: 0.005 }); return g; };

  return {
    cast: {
      peter: { jacket: "#2f4a6a", pants: "#2a2d38", boots: "#1a1a20", hat: "hair", hair: "#2a1e16", skin: "#f0c6a0", buttons: CREAM },
      old: { jacket: "#2f4a6a", pants: "#2a2d38", boots: "#1a1a20", hat: "hair", hair: "#d8d8d8", skin: "#eec4a0", buttons: CREAM, moustache: "#d8d8d8" },
      pa: { jacket: "#5a4a3a", pants: "#3a3430", boots: "#1a1a20", hat: "hair", hair: "#c8c8c8", skin: "#eec2a0", moustache: "#c8c8c8", build: "stout", buttons: GOLD },
      pb: { jacket: "#3a3a44", pants: "#2a2a30", boots: "#1a1a20", hat: "hair", hair: "#e4e4e4", skin: "#e8bc98", buttons: "#c8c8d0" },
      tamer: { jacket: RED, pants: "#f4f0e4", boots: "#1a1a20", hat: "tophat", skin: "#f0c6a0", moustache: "#2a1a10", buttons: GOLD },
      ring: { jacket: "#2a2d4a", pants: "#2a2d38", boots: "#1a1a20", hat: "tophat", skin: "#e8bc98", buttons: GOLD, build: "stout" },
      clerk: { jacket: "#d8cfb0", pants: "#4a4a52", boots: "#3a2418", hat: "cap", cap: "#3a6a8a", capColor: "#3a6a8a", skin: "#c99067", buttons: "#5a4a3a" },
      grocer: { jacket: "#f4f0e4", pants: "#4a4034", boots: "#2a1a10", hat: "cap", cap: "#f4f0e4", capColor: "#f4f0e4", skin: "#f2c6a4", moustache: "#6a4a2a", build: "stout", buttons: "#c8c8d0" },
    },
    sets: {
      // violet yield-fountain stage
      fount: (B) => {
        B.set.stage({ floor: "#5a4a8a", back: VIOLET });
        H.js = jar(B, -0.85, "#d89a1a", "STOCKS"); H.jb = jar(B, 0.85, BLUE, "BONDS");
        H.cs = faucet(B, -0.85, "#d89a1a"); H.cb = faucet(B, 0.85, BLUE);
        H.lock = B.dyn(B.grp(0.85, 3.3, 0.0, 0, 1)); B.box(0.3, 0.26, 0.12, "#c8a040", 0, 0, 0, { in: H.lock }); B.cyl(0.1, 0.1, 0.06, "#8a8a94", 0, 0.24, 0, { in: H.lock, rx: Math.PI / 2, seg: 14, open: true });
        H.scatter = []; for (let i = 0; i < 12; i++) { const c = B.dyn(B.grp(-0.85, 0.4, 0, 0, 1)); B.cyl(0.1, 0.1, 0.03, GOLD, 0, 0, 0, { in: c, seg: 14 }); H.scatter.push(c); }
        B.lamp(0, 5, 3, "#f0e8ff", 1.2, 16);
      },
      // big-top circus ring
      circus: (B) => {
        B.set.stage({ floor: "#c84a3a", back: "#2a1a4a" });
        for (let i = 0; i < 12; i++) B.box(0.5, 6, 0.1, i % 2 ? "#e8d8b0" : RED, -3 + i * 0.5, 0, -3.5);
        B.cyl(2.4, 2.4, 0.3, "#f2c14e", 0, 0, -0.6, { seg: 40 }); B.cyl(2.25, 2.25, 0.32, "sand", 0, 0, -0.6, { seg: 40 });
        H.lion = lion(B); B.prop.pedestal({ x: 1.2, z: -1.6, r: 0.4, h: 0.6, col: RED, trim: GOLD });
        H.dpay = B.dyn(B.grp(0, 0, 0, 0, 1)); B.box(0.5, 0.3, 0.04, "#f4ecd0", 0, 0, 0, { in: H.dpay }); B.plate(0.44, 0.14, B.textTex("DANGER PAY", "#f4ecd0", RED, 512, 163), 0, 0.15, 0.03, { in: H.dpay, d: 0.005 });
        B.prop.sign({ x: 0, y: 3.6, z: -3.3, text: "★ THE BIG TOP ★", bg: "#2a1a4a", fg: GOLD, w: 3.0, h: 0.5, edge: GOLD });
        B.lamp(0, 5, 2, "#fff0d0", 1.3, 16);
      },
      // Bernstein's office, New York 1958 (and 2008 at night)
      office: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:" + TEALW, floor: "floor:#7a5a3a", w: 8, d: 6, h: 3.6, windows: [2.6], door: false });
        H.chart = live(B, 2.2, 1.4, -0.6, 2.05, -2.92, chartPaint, { frame: "#5a3a24" });
        H.cal = live(B, 0.6, 0.66, 1.0, 2.2, -2.94, calPaint, { frame: "#3a2a1a" });
        B.prop.desk({ x: 0.3, z: -1.2, w: 2.0, col: "floor:#6a4630" }); B.prop.chair({ x: 0.5, z: -1.95, col: "#3a2a24" });
        for (const [x, ry] of [[-1.15, 0.6], [1.25, -0.6]]) B.prop.chair({ x, z: -0.5, ry, col: "#7a3a2a" });
        H.ledger = B.box(0.5, 0.05, 0.34, "#2f6a4a", -0.2, 0.81, -1.1);
        H.tw = B.dyn(B.grp(1.0, 0.81, -1.05, -0.4, 1)); B.box(0.5, 0.14, 0.36, "#2a2d36", 0, 0, 0, { in: H.tw }); B.box(0.46, 0.06, 0.06, "#1a1a20", 0, 0.14, -0.12, { in: H.tw });
        H.paper = live(B, 0.36, 0.34, 1.05, 1.16, -1.2, paperPaint, { frame: "#f4f0e4", rx: -0.25, ry: -0.4 });
        H.stack = []; for (let i = 0; i < 9; i++) { const g = B.dyn(B.grp(-0.95, 0.81 + i * 0.09, -1.2, 0.2 * Math.sin(i * 2), 1)); B.box(0.34, 0.08, 0.26, i % 2 ? "#fbf7ec" : "#f0d8c8", 0, 0, 0, { in: g }); B.box(0.34, 0.02, 0.26, RED, 0, 0.06, 0, { in: g }); H.stack.push(g); }
        H.clk = B.prop.clock({ x: -2.6, y: 2.7, z: -2.94, r: 0.28 }); B.prop.plant({ x: -3.2, z: -2.4 });
        B.prop.sign({ x: -0.6, y: 3.05, z: -2.94, text: "INVESTMENT COUNSEL", bg: "#2a3a3a", fg: GOLD, w: 2.0, h: 0.3, edge: "#c8a050" });
        B.prop.lamp({ kind: "desk", x: -0.45, y: 0.81, z: -1.5 }); B.lamp(0, 3, 1.2, "#fff2dc", 1.0, 12);
      },
      // 1950s factory payroll window
      payroll: (B) => {
        B.set.room({ style: "factory", wall: "brick:#8a5a4a", floor: "concrete:#8a8a84", w: 8, d: 6, h: 4, windows: [-2.8], door: false });
        B.box(3.2, 2.6, 0.2, "panel:#c8b890", 0, 0, -2.4); B.plate(1.3, 0.9, "#2a2d36", 0, 1.75, -2.28, { d: 0.02 });
        B.prop.sign({ x: 0, y: 2.55, z: -2.27, text: "PAYROLL", bg: "#2a3a5a", fg: GOLD, w: 1.6, h: 0.36, edge: "#c8a050" });
        B.prop.counter({ x: 0, z: -1.7, w: 3.0, h: 1.0, col: "panel:#9a7a5a" });
        H.envA = []; H.envB = []; for (let i = 0; i < 5; i++) { H.envA.push(env(B, -1.25 + i * 0.12, 1.02 + i * 0.03, -1.6 + i * 0.02, 1, "$100", "#e8e4d8")); H.envB.push(env(B, 0.35 + i * 0.2, 1.02, -1.6 + i * 0.02, 1, i ? "+RAISE" : "$90", "#f2e0a0")); }
        B.prop.lamp({ kind: "hang", x: 0, y: 4, z: -1.4, col: "#3a5a3a" }); B.lamp(0, 3, 1.2, "#fff0d8", 1.0, 12);
      },
      // 1950s corner grocery
      grocery: (B) => {
        B.set.room({ style: "kitchen", wall: "tiles:#f4ecd8:#e0d4b8", floor: "tiles:#e8e2d4:#c84a3a", w: 8, d: 6, h: 3.6, windows: [], door: false });
        const GC = ["#d23a32", "#f2c14e", "#2f9a52", "#3f7fd0", "#e8772a"];
        for (let r = 0; r < 3; r++) { B.box(3.6, 0.06, 0.5, "#7a5a3a", 0, 0.9 + r * 0.65, -2.7); for (let i = 0; i < 10; i++) B.box(0.24, 0.32 + 0.08 * ((i + r) % 3), 0.2, GC[(i + r) % 5], -1.6 + i * 0.36, 0.96 + r * 0.65, -2.65); }
        H.tags = []; for (let i = 0; i < 3; i++) H.tags.push(live(B, 0.5, 0.26, -1.2 + i * 1.2, 0.78 + i * 0.65, -2.4, tagPaint, { frame: RED }));
        B.prop.counter({ x: 0.3, z: -1.1, w: 2.6, h: 0.95, col: "westwood:#8a5a34" });
        B.box(0.5, 0.35, 0.4, "#8a8a94", 1.2, 0.95, -1.1); B.plate(0.3, 0.12, B.textTex("SALE", "#2a2d36", "#9ff0b0", 300, 120), 1.2, 1.25, -0.89, { d: 0.01 });
        H.items = []; for (let i = 0; i < 6; i++) { const g = B.dyn(B.grp(-0.55 + (i % 3) * 0.22, 0.95, -1.05 + Math.floor(i / 3) * 0.18, 0, 1)); B.box(0.16, 0.24, 0.14, GC[i % 5], 0, 0, 0, { in: g }); H.items.push(g); }
        B.prop.sign({ x: 0, y: 3.0, z: -2.95, text: "CORNER GROCERY", bg: GREEN, fg: CREAM, w: 2.6, h: 0.42, edge: "#1a4a2a" });
        B.lamp(0, 3, 1.2, "#fff4dc", 1.1, 12);
      },
    },
    shots: (() => {
      const tStocks0 = W(0, "stocks"), tMore = W(0, "more"), tBonds0 = W(0, "bonds."),
        tRisky = W(1, "risky,"), tPaid = W(1, "paid"), tDanger = W(1, "danger"), tTamer = W(1, "tamer."),
        t1929 = W(2, "1929,"), tTouched = W(2, "touched."), tThen = W(2, "Then"), tCrash = W(2, "crash."),
        tNow = W(3, "Now"), tPeter = W(3, "Peter"), tYoung = W(3, "young"), tNY = W(3, "New"), t1958 = W(3, "1958."),
        tRally = W(4, "rally"), tSudden = W(4, "suddenly"), tLess4 = W(4, "less"), tBonds4 = W(4, "bonds."),
        tPartners = W(5, "partners"), tShrug = W(5, "shrug."), tAnom = W(5, "anomaly."), tLast = W(5, "can't"),
        tWhy = W(6, "why"), tRiskier = W(6, "riskier"),
        tSee = W(7, "see,"), tHundred = W(7, "hundred"), tForever = W(7, "forever,"), tNinety = W(7, "ninety"), tRaise = W(7, "raise"),
        tBond8 = W(8, "bond"), tFixed8 = W(8, "fixed"), tDiv = W(8, "dividend"), tRaises = W(8, "raises."),
        tPrices = W(9, "prices"), tClimb = W(9, "climbing,"), tFixed9 = W(9, "fixed"), tBuys = W(9, "buys"), tLess9 = W(9, "less"),
        tLines = W(10, "lines"), tCrossed = W(10, "crossed."),
        tWait = W(11, "wait"), tSnap = W(11, "snap"), tTen = W(11, "Ten"), tTwenty = W(11, "Twenty."), tThirty = W(11, "Thirty."),
        tFifty = W(12, "Fifty"), tWrote = W(12, "wrote:"), tI = W(12, "I"), tStill = W(12, "still"), tWaiting = W(12, "waiting.");

      // ---- helpers ----
      const fount = (f, o = {}) => { H.js.fill.scale.y = Math.max(0.02, o.s ?? 0.75); H.jb.fill.scale.y = Math.max(0.02, o.b ?? 0.5);
        const pour = (coins, x, rate, on, big) => coins.forEach((c, i) => { c.visible = on; if (on) { const d = ((f * rate) / 60 + i / coins.length) % 1; c.position.set(x + 0.05 * Math.sin(i * 2.3), 2.6 - 2.2 * d, -0.1 + 0.05 * Math.cos(i)); c.rotation.y = f * 0.2 + i; c.scale.setScalar(big ? 1.5 : 1); } });
        pour(H.cs, -0.85, o.rs ?? 1.4, o.fs ?? true, o.bigS); pour(H.cb, 0.85, o.rb ?? 0.9, o.fb ?? true, false);
        H.lock.visible = !!o.lock; if (o.lock) H.lock.scale.setScalar(Math.max(0.01, E.back(E.clamp(o.lock))));
        const cr = o.crash ?? 0; H.js.g.rotation.z = 0.9 * cr; H.js.g.position.x = -0.85 - 0.6 * cr; H.js.g.position.y = -0.3 * cr;
        H.scatter.forEach((c, i) => { c.visible = cr > 0.3; if (c.visible) { const k = E.clamp((cr - 0.3) / 0.7), a = i * 0.52; c.position.set(-1.1 + Math.cos(a) * 1.4 * k, 0.02 + 0.5 * Math.sin(Math.PI * k), Math.sin(a) * 0.9 * k + 0.3); c.rotation.x = i + f * 0.3 * (1 - k); } }); };
      const circus = (f, o = {}) => { const j = o.leap ?? 0; H.lion.g.position.set(0.9 + 0.3 * j, 0.6 * j + 0.9 * Math.sin(Math.PI * j), -0.6 - 1.0 * j); H.lion.g.rotation.z = -0.3 * Math.sin(Math.PI * j);
        const r = o.roar ?? 0; H.lion.jaw.scale.set(0.6, 0.3 + 0.9 * r, 1); H.lion.head.rotation.z = 0.15 * r;
        H.dpay.visible = !!o.pay; if (o.pay) { const k = E.ss(E.clamp(o.pay)); H.dpay.position.set(E.lerp(-1.9, -0.75, k), 1.35 + 0.2 * Math.sin(Math.PI * k), -0.2); H.dpay.scale.setScalar(E.lerp(0.6, 1.5, k)); } };
      const office = (f, o = {}) => { H.chart.draw({ yr: o.yr ?? 1958, mark: !!o.mark }); H.cal.draw({ yr: o.cal ?? 1958 }); H.clk.time(o.h ?? 10.2);
        H.tw.visible = !!o.old; H.paper.p.visible = !!o.old; H.paper.draw({ n: o.n ?? 0 });
        H.stack.forEach((g, i) => { g.visible = !!o.old; const k = o.fall ?? 0; if (k > 0) { const d = E.clamp(k * 1.6 - i * 0.07); g.position.x = -0.95 + 0.9 * d * (i / 8); g.position.y = E.lerp(0.81 + i * 0.09, 0.82 + 0.02 * i, d); g.position.z = -1.2 + 0.35 * d * Math.sin(i); g.rotation.z = 1.2 * d * (i % 2 ? 1 : -1); } }); };
      const payroll = (f, o = {}) => { const a = o.a ?? 0, b = o.b ?? 0;
        H.envA.forEach((g, i) => { g.visible = a > i / 5; }); H.envB.forEach((g, i) => { g.visible = b > i / 5; if (g.visible) g.scale.setScalar(1 + 0.18 * i); g.position.y = 1.02 + 0.02 * i; }); };
      const grocery = (f, o = {}) => { const k = o.k ?? 0; H.tags.forEach((t, i) => t.draw({ p: ["10¢", "15¢", "20¢", "25¢", "30¢"][Math.min(4, Math.floor(k * 5 + i * 0.4))] }));
        H.items.forEach((g, i) => { g.visible = (o.left ?? 6) > i; }); };

      return [
        // 0 · frame 0: coins pour from the STOCKS faucet into its jar on the violet stage, crane down
        { set: "fount", f: 0, light: K.backdrop(VIOLET), steady: true, cam: CAM.fit([0, 1.7, -0.2], { w: 3.4, a0: -26, a1: -8, e0: 18, e1: 6, push: 0.12 }),
          act: (S, u, f) => { fount(f, { s: E.lerp(0.4, 0.75, E.ss(u)), b: E.lerp(0.3, 0.5, E.ss(u)), rs: 2.2 });
            S.pop("burst", 2, 18, { x: -0.85, y: 2.7, z: 0.2, w: 0.8, h: 0.8 }); S.kick(3, 0.06); S.pop("label", 40, 80, { x: 0, y: 3.4, z: 0.2, w: 1.6, h: 0.36, text: "THE RULE", bg: GOLD, col: INK, hold: true }); } },
        // 1 · stocks pay you more than bonds: Peter between the jars points at the fuller STOCKS jar
        { set: "fount", word: [0, "stocks"], lead: 3, light: K.backdrop(VIOLET), cam: CAM.fit([0, 1.5, 0.3], { w: 3.0, a0: 6, a1: 0, elev: 5, push: 0.1 }),
          act: (S, u, f) => { fount(f); S.actor("peter", { x: 0, z: 0.7, expr: "grin", prop: "point", look: -0.5 });
            S.pop("arrow", tMore, 24, { x: -0.85, y: 2.3, z: 0.5, w: 0.3, h: 0.4, dir: "up" }); S.pop("label", tBonds0 - 4, 40, { x: 0.85, y: 2.35, z: 0.5, w: 0.8, h: 0.3, text: "LESS", bg: BLUE, col: CREAM, hold: true }); } },
        // 2 · Stocks are risky: whip to the big top, the lion roars at the tamer
        { set: "circus", word: [1, "Stocks"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0, 1.4, -0.4], { w: 3.4, a0: -10, a1: -4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { circus(f, { roar: E.prog(f, tRisky - 4, tRisky + 6) * (1 - E.prog(f, tRisky + 14, tRisky + 24)) }); S.actor("tamer", { x: -0.6, z: -0.4, expr: f > tRisky ? "shock" : "stern", look: 0.6 });
            S.pop("label", S.a + 4, 50, { x: -0.6, y: 2.35, z: -0.2, w: 1.0, h: 0.3, text: "STOCKS", bg: "#d89a1a", col: INK, hold: true }); S.pop("exclaim", tRisky + 2, 18, { x: -0.35, y: 2.0, z: -0.2, w: 0.25, h: 0.4 }); } },
        // 3 · so they paid extra, like danger money: the ringmaster hands over a fat DANGER PAY envelope
        { set: "circus", word: [1, "paid"], lead: 3, light: "interior", cam: CAM.fit([-1.0, 1.4, -0.2], { w: 2.4, a0: -16, a1: -8, elev: 5, push: 0.1 }),
          act: (S, u, f) => { circus(f, { pay: E.prog(f, tPaid, tDanger + 8) }); S.actor("ring", { x: -1.9, z: -0.3, expr: "grin", prop: "hold", look: 0.5 }); S.actor("tamer", { x: -0.6, z: -0.4, expr: f > tDanger ? "laugh" : "smile", look: -0.5 });
            S.pop("coin", tDanger + 4, 18, { x: -0.75, y: 1.8, z: -0.1, w: 0.22, h: 0.22, rise: 0.4 }); } },
        // 4 · for a lion tamer: the lion leaps over, the tamer ducks and grins
        { set: "circus", word: [1, "for"], lead: 2, light: "interior", cam: CAM.fit([0, 1.3, -0.4], { w: 3.6, a0: 8, a1: 2, elev: 8, push: 0.08 }),
          act: (S, u, f) => { circus(f, { leap: E.ss(E.prog(f, S.a, tTamer + 10)), roar: 0.8, pay: 1 }); S.actor("tamer", { x: -0.6, z: -0.4, expr: "grin", prop: "up", look: 0.3 });
            S.kick(tTamer + 2, 0.06); S.pop("stars", tTamer + 2, 20, { x: -0.3, y: 1.6, z: -0.3, w: 0.9, h: 0.5 }); } },
        // 5 · In 1929, the two yields touched: flash back to the fountain stage, sepia, the jar levels meet
        { set: "fount", word: [2, "In"], trans: "flash", light: K.light("golden", { sat: 0.6 }), cam: CAM.fit([0, 1.6, 0.2], { w: 3.2, a0: -6, a1: 2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, S.a, tTouched + 4)); fount(f, { s: E.lerp(0.75, 0.6, k), b: E.lerp(0.5, 0.6, k) });
            S.pop("label", t1929, 50, { x: 0, y: 3.35, z: 0.2, w: 0.9, h: 0.36, text: "1929", bg: GOLD, col: INK, hold: true }); S.pop("sparks", tTouched + 2, 20, { x: 0, y: 1.4, z: 0.3, w: 1.0, h: 0.5 }); S.pop("label", tTouched, 30, { x: 0, y: 2.6, z: 0.3, w: 0.9, h: 0.3, text: "EQUAL", bg: CREAM, col: INK, hold: true }); } },
        // 6 · Then came the crash: smash, danger light, the STOCKS jar topples and coins scatter
        { set: "fount", word: [2, "Then"], trans: "smash", light: "danger", cam: CAM.fit([-0.4, 1.1, 0.4], { w: 3.2, a0: -12, a1: -4, elev: 12, push: 0.08 }),
          act: (S, u, f) => { fount(f, { s: 0.6, b: 0.6, fs: false, crash: E.easeIn(E.prog(f, tCrash - 8, tCrash + 6)) });
            S.pop("impact", tCrash + 4, 26, { x: -1.2, y: 1.0, z: 0.4, w: 1.2, h: 0.7, text: "CRASH!" }); S.kick(tCrash + 5, 0.16); } },
        // 7 · Now imagine you're Peter Bernstein: whip to the 1958 office, Peter walks in
        { set: "office", word: [3, "Now"], trans: "whip", dir: -1, light: "interior", cam: CAM.fit([0, 1.6, -1.2], { w: 3.6, a0: -12, a1: -5, elev: 6, push: 0.08 }),
          act: (S, u, f) => { office(f, { yr: 1955 }); const k = E.ss(E.prog(f, S.a, S.a + 45)); S.actor("peter", { x: E.lerp(2.2, 0.0, k), z: -0.4, mode: k < 1 ? "stroll" : "stand", phase: f * 0.05, expr: "grin", look: -0.2 });
            S.pop("label", tPeter, 60, { x: 0.2, y: 2.4, z: -0.3, w: 1.6, h: 0.34, text: "PETER BERNSTEIN", bg: GOLD, col: INK, hold: true }); } },
        // 8 · a young money manager, New York, 1958: Peter at his desk over the ledger, calendar 1958
        { set: "office", word: [3, "young"], lead: 3, light: "interior", cam: CAM.fit([0.6, 1.5, -1.6], { w: 2.4, a0: 10, a1: 4, elev: 7, push: 0.1 }),
          act: (S, u, f) => { office(f, { yr: 1955 }); S.actor("peter", { x: 0.5, y: 0.18, z: -1.9, mode: "sit", expr: "smile", look: -0.3 });
            S.pop("label", tNY, 60, { x: 0.7, y: 2.75, z: -2.3, w: 1.5, h: 0.32, text: "NEW YORK · 1958", bg: TEALW, col: CREAM, hold: true }); S.pop("ring", t1958, 14, { x: 1.0, y: 2.2, z: -2.8, w: 0.7, h: 0.7 }); } },
        // 9 · Stocks rally so hard: insert on the wall chart, the gold line dives under the blue one
        { set: "office", word: [4, "Stocks"], lead: 2, light: "interior", steady: true, coc: 11, cam: CAM.fit([-0.6, 2.05, -2.9], { w: 2.5, a0: -3, a1: 3, elev: 1, push: 0.1 }),
          act: (S, u, f) => { office(f, { yr: E.lerp(1950, 1958.8, E.ss(E.prog(f, S.a, tLess4 + 4))), mark: f > tLess4 }); S.pop("arrow", tRally, 26, { x: -1.4, y: 2.3, z: -2.8, w: 0.2, h: 0.3, dir: "up" }); } },
        // 10 · they suddenly pay less than bonds: Peter's shock
        { set: "office", word: [4, "suddenly"], lead: 2, light: "interior", cam: CAM.fit([0.5, 1.55, -1.5], { w: 1.9, a0: -8, a1: -2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { office(f, { yr: 1958.8, mark: true }); S.actor("peter", { x: 0.5, y: 0.18, z: -1.9, mode: "sit", expr: f > tLess4 ? "shock" : "nervous", look: -0.6 });
            S.pop("label", tLess4, 40, { x: 0.2, y: 2.25, z: -1.6, w: 1.4, h: 0.32, text: "STOCKS < BONDS", bg: RED, col: CREAM, hold: true }); S.pop("exclaim", tBonds4, 18, { x: 0.85, y: 2.0, z: -1.7, w: 0.25, h: 0.4 }); } },
        // 11 · Your older partners shrug: the two grey partners in armchairs shrug, "An anomaly."
        { set: "office", word: [5, "Your"], trans: "dissolve", light: "interior", cam: CAM.fit([0.05, 1.3, -0.7], { w: 3.1, a0: 4, a1: -2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { office(f, { yr: 1958.8 }); S.actor("pa", { x: -1.15, z: -0.5, mode: "sit", expr: "smile", prop: f > tShrug - 6 ? "shrug" : undefined, look: 0.5 });
            S.actor("pb", { x: 1.25, z: -0.5, mode: "sit", expr: "smile_closed", prop: f > tShrug - 2 ? "shrug" : undefined, look: -0.5 }); S.actor("peter", { x: 0.5, y: 0.18, z: -1.9, mode: "sit", expr: "nervous", look: 0 });
            S.say("An anomaly.", tAnom - 6, 34, { x: -0.55, y: 2.0, z: -0.3, w: 1.1, h: 0.4, tail: "left" }); } },
        // 12 · It can't last: close on the stout partner waving it off — "Can't last!"
        { set: "office", word: [5, "It"], lead: 2, light: "interior", cam: CAM.fit([-1.05, 1.25, -0.4], { w: 1.8, a0: 18, a1: 12, elev: 5, push: 0.1 }),
          act: (S, u, f) => { office(f, { yr: 1958.8 }); S.actor("pa", { x: -1.15, z: -0.5, mode: "sit", expr: "laugh", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.4), look: 0.4 });
            S.say("Can't last!", tLast - 2, 30, { x: -1.0, y: 2.0, z: -0.3, w: 0.95, h: 0.38, tail: "left" }); } },
        // 13 · So why take less from the riskier thing?: dissolve to the fountain stage under storm light, crossed jars, Peter puzzled
        { set: "fount", word: [6, "So"], trans: "dissolve", light: K.light("storm", { sat: 0.9 }), cam: CAM.fit([0, 1.5, 0.3], { w: 3.2, a0: -4, a1: 4, elev: 5, push: 0.08 }),
          act: (S, u, f) => { fount(f, { s: 0.45, b: 0.65 }); S.actor("peter", { x: 0, z: 0.7, expr: "nervous", prop: "shrug", look: 0 });
            S.pop("question", tWhy, 28, { x: -0.5, y: 2.3, z: 0.7, w: 0.35, h: 0.45 }); S.pop("question", tRiskier, 24, { x: 0.5, y: 2.4, z: 0.7, w: 0.4, h: 0.5 }); } },
        // 14 · You see, pick a paycheck: whip to the factory payroll window, clerk and Peter
        { set: "payroll", word: [7, "You"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0, 1.5, -1.2], { w: 3.4, a0: -10, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { payroll(f, { a: E.prog(f, tHundred - 4, tHundred + 20), b: 0 }); S.actor("clerk", { x: 0, z: -2.1, expr: "grin", prop: "hold", look: 0.3 }); S.actor("peter", { x: 1.2, z: -0.6, expr: "neutral", look: -0.5 });
            S.pop("label", tHundred, 40, { x: -1.0, y: 1.75, z: -1.3, w: 0.9, h: 0.3, text: "$100", bg: CREAM, col: INK, hold: true }); } },
        // 15 · forever: insert, the $100 envelopes pile up — all the same size
        { set: "payroll", word: [7, "forever,"], lead: 3, light: "interior", steady: true, coc: 11, cam: CAM.fit([-0.4, 1.15, -1.4], { w: 2.2, a0: -6, a1: 2, elev: 16, push: 0.08 }),
          act: (S, u, f) => { payroll(f, { a: 1, b: E.prog(f, tNinety, tRaise + 24) }); S.pop("label", tForever, 30, { x: -1.0, y: 1.6, z: -1.3, w: 0.9, h: 0.28, text: "FOREVER", bg: BLUE, col: CREAM, hold: true });
            S.pop("label", tRaise, 40, { x: 0.8, y: 1.75, z: -1.3, w: 1.0, h: 0.3, text: "+ RAISE", bg: GREEN, col: CREAM, hold: true }); S.pop("arrow", tRaise + 4, 24, { x: 1.2, y: 1.5, z: -1.3, w: 0.2, h: 0.3, dir: "up" }); } },
        // 16 · ninety with a raise every year: Peter grins and grabs the growing envelopes
        { set: "payroll", word: [7, "every"], lead: 2, light: "interior", cam: CAM.fit([0.8, 1.45, -1.0], { w: 2.2, a0: 12, a1: 6, elev: 6, push: 0.1 }),
          act: (S, u, f) => { payroll(f, { a: 1, b: 1 }); S.actor("peter", { x: 1.0, z: -0.6, expr: "laugh", prop: "fists", look: -0.4 }); S.pop("coin", S.a + 8, 18, { x: 0.8, y: 1.8, z: -1.2, w: 0.2, h: 0.2, rise: 0.4 }); } },
        // 17 · A bond is the fixed paycheck: dissolve to the fountain, a padlock snaps onto the BONDS faucet
        { set: "fount", word: [8, "A"], trans: "dissolve", light: K.backdrop(VIOLET), cam: CAM.fit([0.7, 2.2, 0.1], { w: 2.4, a0: 8, a1: 2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { fount(f, { s: 0.45, b: 0.65, lock: E.prog(f, tFixed8 - 4, tFixed8 + 8) }); S.kick(tFixed8 + 2, 0.04);
            S.pop("label", tFixed8, 30, { x: 0.85, y: 3.75, z: 0.2, w: 0.8, h: 0.3, text: "FIXED", bg: BLUE, col: CREAM, hold: true }); } },
        // 18 · A dividend can get raises: the STOCKS faucet gushes bigger coins, RAISE!
        { set: "fount", word: [8, "dividend"], lead: 4, light: K.backdrop(VIOLET), cam: CAM.fit([-0.7, 2.0, 0.1], { w: 2.4, a0: -8, a1: -2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { fount(f, { s: E.lerp(0.45, 0.6, E.prog(f, tRaises - 6, tRaises + 20)), b: 0.65, lock: 1, rs: 2.4, bigS: f > tRaises - 4 });
            S.pop("label", tDiv, 30, { x: -0.85, y: 3.75, z: 0.2, w: 1.0, h: 0.3, text: "DIVIDEND", bg: "#d89a1a", col: INK, hold: true }); S.pop("word", tRaises, 26, { x: -0.3, y: 2.4, z: 0.4, w: 0.9, h: 0.4, text: "RAISE!", col: GREEN }); } },
        // 19 · And with prices climbing: whip to the corner grocery, the price tags tick up
        { set: "grocery", word: [9, "And"], trans: "whip", dir: -1, light: "day", cam: CAM.fit([-0.2, 1.6, -1.8], { w: 3.4, a0: -10, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { grocery(f, { k: E.prog(f, tPrices, tFixed9) }); S.actor("grocer", { x: -1.2, z: -1.9, expr: "grin", prop: "point", look: 0.3 });
            S.pop("arrow", tClimb, 24, { x: 0, y: 2.0, z: -2.2, w: 0.25, h: 0.35, dir: "up" }); } },
        // 20 · the fixed one buys less every year: Peter's groceries vanish one by one, he gapes
        { set: "grocery", word: [9, "the"], lead: 2, light: "day", cam: CAM.fit([0.0, 1.35, -0.8], { w: 2.4, a0: 8, a1: 3, elev: 8, push: 0.1 }),
          act: (S, u, f) => { grocery(f, { k: 1, left: Math.round(E.lerp(6, 2, E.prog(f, tBuys - 2, tLess9 + 16))) }); S.actor("peter", { x: 0.5, z: -0.4, expr: f > tLess9 ? "shock" : "nervous", prop: "hold", look: -0.4 });
            S.pop("label", tFixed9, 40, { x: -0.3, y: 1.6, z: -0.9, w: 1.0, h: 0.28, text: "$100", bg: BLUE, col: CREAM, hold: true }); S.pop("puff", tLess9, 16, { x: -0.4, y: 1.1, z: -0.9, w: 0.5, h: 0.4 }); } },
        // 21 · So the lines stay crossed: push through into the office wall chart, the lines run on crossed through the decades
        { set: "office", word: [10, "So"], trans: "zoom", light: "interior", steady: true, coc: 11, cam: CAM.fit([-0.6, 2.05, -2.9], { w: 2.4, a0: -2, a1: 2, elev: 1, push: 0.12 }),
          act: (S, u, f) => { office(f, { yr: E.lerp(1958.8, 1975, E.ss(u)), mark: true, cal: 1958 }); S.pop("label", tCrossed - 2, 36, { x: -0.6, y: 2.95, z: -2.8, w: 1.0, h: 0.28, text: "CROSSED", bg: RED, col: CREAM, hold: true }); } },
        // 22 · You wait for the snap back: Peter at his desk staring at the chart, the clock spins
        { set: "office", word: [11, "You"], lead: 2, light: "interior", cam: CAM.fit([0.3, 1.5, -1.6], { w: 2.6, a0: -10, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { office(f, { yr: 1975, h: 9 + (f - S.a) * 0.3, cal: 1958 }); S.actor("peter", { x: 0.5, y: 0.18, z: -1.9, mode: "sit", expr: "stern", prop: "chin", look: -0.6 });
            S.pop("label", tSnap, 30, { x: -0.5, y: 2.45, z: -1.7, w: 1.2, h: 0.3, text: "SNAP BACK?", bg: GOLD, col: INK, hold: true }); } },
        // 23 · Ten years. Twenty. Thirty.: the wall calendar flips 1968, 1978, 1988; Peter's hair greys
        { set: "office", word: [11, "Ten"], lead: 2, light: "office", cam: CAM.fit([0.8, 1.75, -2.1], { w: 2.0, a0: 6, a1: 0, elev: 4, push: 0.08 }),
          act: (S, u, f) => { const yr = f < tTwenty - 2 ? 1968 : f < tThirty - 2 ? 1978 : 1988; office(f, { yr: 1990, cal: yr, h: 9 + (f - S.a) * 0.6 });
            S.actor(f < tThirty - 2 ? "peter" : "old", { x: 0.5, y: 0.18, z: -1.9, mode: "sit", expr: f < tThirty - 2 ? "stern" : "dazed", prop: "chin", look: 0.4 });
            for (const [t0, y] of [[tTen, 1968], [tTwenty, 1978], [tThirty, 1988]]) S.pop("word", t0, 12, { x: 1.0, y: 2.85, z: -2.7, w: 0.6, h: 0.25, text: String(y), col: RED }); } },
        // 24 · Fifty years later, Bernstein wrote: flash (time jump) to the office at night, 2008, old Peter at a typewriter
        { set: "office", word: [12, "Fifty"], trans: "flash", light: "lamp", cam: CAM.fit([0.3, 1.45, -1.5], { w: 2.8, a0: 8, a1: 2, elev: 7, push: 0.08 }),
          act: (S, u, f) => { office(f, { yr: 2008, cal: 2008, old: true, h: 23.1 }); S.actor("old", { x: 0.5, y: 0.18, z: -1.9, mode: "sit", expr: "smile", look: 0 });
            S.pop("label", tFifty, 50, { x: -0.4, y: 2.4, z: -1.6, w: 0.9, h: 0.34, text: "2008", bg: GOLD, col: INK, hold: true }); } },
        // 25 · I am still waiting.: insert on the paper, the words type out; on "waiting." the calendar tower crashes onto the desk
        { set: "office", word: [12, "I"], lead: 3, light: "lamp", cam: CAM.fit([0.1, 1.3, -1.3], { w: 2.5, a0: -8, a1: -3, elev: 12, push: 0.08 }),
          act: (S, u, f) => { office(f, { yr: 2008, cal: 2008, old: true, h: 23.2, n: Math.round(E.lerp(0, 19, E.prog(f, tI - 2, tWaiting + 6))), fall: E.easeIn(E.prog(f, tWaiting + 2, tWaiting + 16)) });
            S.actor("old", { x: 0.5, y: 0.18, z: -1.9, mode: "sit", expr: f > tWaiting + 6 ? "shock" : "smile_closed", look: -0.4 });
            S.kick(tWaiting + 10, 0.16); S.pop("impact", tWaiting + 10, 24, { x: -0.45, y: 1.25, z: -1.0, w: 1.0, h: 0.6, text: "THUD!" }); } },
        // 26 · Follow…: calm 1958 office, young Peter stands low in frame, smiling, pointing up at the card
        { set: "office", word: [13, "Follow."], lead: 2, steady: true, light: "interior", cam: CAM.fit([0.0, 1.65, -0.6], { w: 2.6, a0: 6, a1: 4, elev: 2, push: 0.03 }),
          act: (S, u, f) => { office(f, { yr: 1958.8, cal: 1958 }); S.actor("peter", { x: -0.1, z: -0.3, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
