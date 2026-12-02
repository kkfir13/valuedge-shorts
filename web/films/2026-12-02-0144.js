// "The Permanently High Plateau" — Irving Fisher, October 1929, and the debt-deflation spiral.
// Sources: Wikipedia (Irving Fisher; NYT 16 Oct 1929 "Fisher Sees Stocks Permanently High; Yale Economist Tells Purchasing Agents"),
// Econlib, Motley Fool 2013, History.com, Independent Institute, Encyclopedia.com, MarketHistories, L. MacDonald (citing
// "My Father, Irving Fisher"). Fisher grew rich from his visible card-index file (merged 1925 into what became Remington Rand),
// borrowed to buy more of the shares, said on 15 Oct 1929 at the Purchasing Agents Association dinner in New York that stock
// prices had "reached what looks like a permanently high plateau"; the crash came nine days later; Remington Rand fell from the
// high fifties to about a dollar; Yale bought his house and rented it back to him; in 1933 he published "The Debt-Deflation
// Theory of Great Depressions".
// Invented illustrations: the banker, the dinner guests' faces, the Yale man, Benny and the bicycle shop, the bank statement.
// Worlds: a desert plateau (metaphor: the "permanently high plateau" that turns into a cliff); Fisher's New Haven house on an
// autumn street; his card-index office (rotary card file, RAND SHARES stack, price screen); the 1929 Purchasing Agents dinner
// hall (chandeliers, banner, podium); a bicycle shop (analogy: the loan that doesn't shrink); a violet spiral-slide stage
// (metaphor: borrowers sell, prices fall, debts get heavier).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const PI = Math.PI;
  const AH = 1.55, KH = 1.05;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#c8392f", GREEN = "#2f7a4a", CREAM = "#f4ecd8", YALE = "#1f3a6a";
  const VIOLET = K.backdrop("#8a6af0");
  const TOP = 6.25; // plateau top height

  const tt = (B, s, bg, fg, pw, ph, font = "Arial") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = Math.max(6, Math.min(16, h * 0.06)); g.strokeRect(10, 10, w - 20, h - 20);
    const lines = s.split("\n"); let fs = Math.round((h * 0.56) / lines.length); g.font = `bold ${fs}px ${font}`;
    const mw = Math.max(...lines.map((l) => g.measureText(l).width)); if (mw > w * 0.86) fs = Math.floor((fs * w * 0.86) / mw);
    g.font = `bold ${fs}px ${font}`; g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12 + 4));
    const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const center = (c, txt, x, y, fs, col, font = "Arial") => { c.fillStyle = col; c.font = `bold ${fs}px ${font}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, x, y); };
  const fit = (c, txt, x, y, fs, maxw, col, font = "Arial Black") => { c.font = `bold ${fs}px ${font}`; const m = c.measureText(txt).width; if (m > maxw) fs = Math.floor((fs * maxw) / m); center(c, txt, x, y, fs, col, font); };

  // the SOLD sign in front of the house: q.s shows it
  const soldPaint = (c, w, h, q) => { c.fillStyle = "#fff6e0"; c.fillRect(0, 0, w, h); c.strokeStyle = YALE; c.lineWidth = 22; c.strokeRect(12, 12, w - 24, h - 24);
    fit(c, "SOLD", w / 2, h * 0.34, Math.round(h * 0.3), w * 0.7, RED); fit(c, "TO YALE", w / 2, h * 0.72, Math.round(h * 0.22), w * 0.8, YALE); };
  // the price tag on the bicycle: q.p = "100" | "50"
  const tagPaint = (c, w, h, q) => { c.fillStyle = q.p === "50" ? "#ffd8d0" : "#fff6c8"; c.fillRect(0, 0, w, h); c.strokeStyle = INK; c.lineWidth = 14; c.strokeRect(8, 8, w - 16, h - 16);
    fit(c, "$" + (q.p ?? "100"), w / 2, h * 0.55, Math.round(h * 0.62), w * 0.82, q.p === "50" ? RED : INK); };
  // the 1933 paper on the desk
  const paperPaint = (c, w, h) => { c.fillStyle = "#f6f0e0"; c.fillRect(0, 0, w, h); c.strokeStyle = "#3a2a1a"; c.lineWidth = 8; c.strokeRect(24, 24, w - 48, h - 48);
    fit(c, "ECONOMETRICA · 1933", w / 2, h * 0.11, Math.round(h * 0.05), w * 0.7, "#5a4a3a", "Georgia");
    fit(c, "THE DEBT-DEFLATION", w / 2, h * 0.25, Math.round(h * 0.075), w * 0.84, INK, "Georgia"); fit(c, "THEORY OF", w / 2, h * 0.34, Math.round(h * 0.075), w * 0.84, INK, "Georgia");
    fit(c, "GREAT DEPRESSIONS", w / 2, h * 0.43, Math.round(h * 0.075), w * 0.84, INK, "Georgia"); fit(c, "IRVING FISHER", w / 2, h * 0.52, Math.round(h * 0.045), w * 0.6, "#5a4a3a", "Georgia");
    c.strokeStyle = RED; c.lineWidth = 10; c.beginPath(); for (let i = 0; i <= 120; i++) { const a = i * 0.16, r = 8 + i * 1.35; const x = w / 2 + Math.cos(a) * r, y = h * 0.76 + Math.sin(a) * r * 0.75; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); };
  // the bank statement that lands on the desk
  const stmtPaint = (c, w, h) => { c.fillStyle = "#f8f8f2"; c.fillRect(0, 0, w, h); c.fillStyle = YALE; c.fillRect(0, 0, w, h * 0.16);
    fit(c, "BANK STATEMENT", w / 2, h * 0.08, Math.round(h * 0.075), w * 0.8, "#ffffff"); fit(c, "PROF. I. FISHER", w / 2, h * 0.24, Math.round(h * 0.06), w * 0.7, INK, "Georgia");
    ["LOAN  $$$$$", "SHARES  $1", "LOAN  $$$$$"].forEach((t, i) => fit(c, t, w / 2, h * (0.4 + i * 0.12), Math.round(h * 0.07), w * 0.78, i === 1 ? GREEN : INK, "Courier New"));
    c.save(); c.translate(w / 2, h * 0.84); c.rotate(-0.12); c.strokeStyle = RED; c.lineWidth = 18; c.strokeRect(-w * 0.36, -h * 0.08, w * 0.72, h * 0.16); fit(c, "OVERDRAWN", 0, 0, Math.round(h * 0.09), w * 0.64, RED); c.restore(); };

  const sack = (B, s, label, into) => { const g = B.grp(0, 0, 0, 0, s, into); B.ball(0.42, "#c8a46a", 0, 0.38, 0, { in: g, sy: 1.05 }); B.cone(0.2, 0.26, "#c8a46a", 0, 0.74, 0, { in: g }); B.cyl(0.12, 0.12, 0.05, "#6a3a24", 0, 0.76, 0, { in: g });
    B.plate(0.5, 0.22, tt(B, label, "#c8a46a", RED, 0.5, 0.22), 0, 0.42, 0.42, { in: g, d: 0.01 }); return g; };
  const bike = (B, x, z, ry, col, into) => { const g = B.grp(x, 0, z, ry, 1, into);
    for (const bx of [-0.55, 0.55]) { B.cyl(0.36, 0.36, 0.06, "#2a2a2e", bx, 0.36, 0, { in: g, rx: PI / 2, seg: 24 }); B.cyl(0.25, 0.25, 0.07, "#e8e4d8", bx, 0.36, 0, { in: g, rx: PI / 2, seg: 20 }); }
    B.box(1.1, 0.07, 0.07, col, 0, 0.66, 0, { in: g }); B.box(0.07, 0.55, 0.07, col, -0.25, 0.4, 0, { in: g }); B.box(0.07, 0.55, 0.07, col, 0.45, 0.42, 0, { in: g });
    B.box(0.3, 0.07, 0.16, "#5a3a24", -0.25, 0.92, 0, { in: g }); B.box(0.06, 0.06, 0.56, "#2a2a2e", 0.5, 0.98, 0, { in: g }); B.ball(0.1, "#d8dce2", 0.62, 0.86, 0, { in: g }); return g; };
  const helix = (k) => { const a = k * 11.5, y = 4.5 - k * 4.1, r = 1.75; return [r * Math.cos(a), y, -1 + r * Math.sin(a), a]; };

  return {
    cast: {
      fisher: { jacket: "#3a3a46", pants: "#3a3a46", boots: "#1a1a1e", hat: "hair", hair: "#ece8e0", moustache: "#ece8e0", skin: "#f2cfae", buttons: "#f4efe2" },
      banker: { jacket: "#1d1b22", pants: "#1d1b22", boots: "#101014", hat: "tophat", capColor: "#141218", skin: "#e8b890", moustache: "#5a3a24", buttons: GOLD, build: "stout" },
      agent1: { jacket: "#6a5238", pants: "#3a3028", boots: "#1a1410", hat: "bowler", capColor: "#2a2018", skin: "#d8a078", buttons: CREAM },
      agent2: { jacket: "#3a4a5e", pants: "#2a3040", boots: "#141418", hat: "bowler", capColor: "#1a1a22", skin: "#f0c8a0", moustache: "#6a4a2a", buttons: CREAM },
      agent3: { jacket: "#6a3a3a", pants: "#2a2424", boots: "#141010", hat: "hair", hair: "#3a2a1a", skin: "#c89068", buttons: GOLD, build: "stout" },
      dean: { jacket: YALE, pants: "#2a2a34", boots: "#141418", hat: "bowler", capColor: "#1a1a22", skin: "#f0c8a0", moustache: "#8a8a8a", buttons: "#f4efe2" },
      benny: { jacket: "#3f9f6a", pants: "#2f4a7a", boots: "#5a3b2a", hat: "cap", cap: "#e2453c", skin: "#f5c9a0", build: "kid" },
      clerk: { jacket: "#f4f0e6", pants: "#5a3a24", boots: "#2a1a14", hat: "cap", cap: "#2a2a2a", skin: "#e8b890", moustache: "#3a2418", buttons: "#9a6a3a", build: "stout" },
    },
    sets: {
      // the desert plateau (metaphor): a giant flat-topped mesa, a STOCKS flag on top, a front chunk that breaks off
      mesa: (B) => {
        B.set.landscape({ kind: "desert", count: 16, clear: 10, seed: 12 });
        B.cyl(5.0, 6.2, 6.0, "#c8784a", 0, 0, -3, { seg: 11 }); B.cyl(5.05, 5.0, 0.25, "#b0603a", 0, 6.0, -3, { seg: 11 });
        H.flag = B.dyn(B.grp(-1.4, TOP, -0.6, 0, 1)); B.box(0.07, 2.2, 0.07, "#5a3a24", 0, 0, 0, { in: H.flag }); B.plate(1.0, 0.6, tt(B, "STOCKS", "#2f7a4a", "#ffffff", 1.0, 0.6), 0.52, 1.85, 0, { in: H.flag, d: 0.02 });
        H.chunk = B.dyn(B.grp(0.5, TOP - 0.6, 1.6, 0, 1)); B.box(1.6, 0.6, 0.8, "#b0603a", 0, 0.3, 0, { in: H.chunk });
        H.crater = B.dyn(B.grp(0.6, 0, 4.6, 0, 1)); B.cyl(1.1, 1.3, 0.1, "#9a5a34", 0, 0, 0, { in: H.crater, seg: 16 }); B.prop.rock({ x: -0.9, z: 0.4, r: 0.35, seed: 3 }); B.prop.rock({ x: 1.0, z: -0.3, r: 0.28, seed: 7 });
        H.crater.visible = false; B.prop.tree({ x: -4.5, z: 6, kind: "cactus" }); B.prop.tree({ x: 4.8, z: 5.5, kind: "cactus" });
      },
      // New Haven, autumn: Fisher's house, a SOLD TO YALE sign on a post
      house: (B) => {
        B.set.landscape({ kind: "meadow", count: 10, clear: 13, seed: 9 });
        B.facade({ style: "victorian", w: 7, x: 0, z: -5, seed: 3 }); B.facade({ style: "brick", w: 6, x: -7.4, z: -5.4, seed: 6 }); B.facade({ style: "village", w: 6, x: 7.4, z: -5.4, seed: 4 });
        B.box(30, 0.04, 2.4, "concrete:#c8c2b8", 0, 0, 1.6); B.box(1.4, 0.03, 4.0, "concrete:#d0c8bc", 0, 0, -2.6); B.prop.fence({ x: -3.6, z: -1.2, len: 4 }); B.prop.fence({ x: 3.6, z: -1.2, len: 4 });
        H.sold = live(B, 1.2, 0.8, -1.9, 1.35, -0.9, soldPaint, { frame: YALE, init: {} }); H.post = B.dyn(B.box(0.1, 0.95, 0.1, "#5a3a24", -1.9, 0, -0.95));
        B.prop.lampPost({ x: 2.4, z: 0.4 }); B.prop.tree({ x: -5.6, z: -1.4, kind: "oak" }); B.prop.tree({ x: 5.8, z: -1.0, kind: "oak" }); B.prop.bush({ x: 1.6, z: -2.4 }); B.prop.bush({ x: -1.4, z: -2.6 });
        B.prop.car({ x: -4.6, z: 2.6, ry: PI / 2, col: "#2a2a30" });
      },
      // Fisher's office: rotary card file, RAND SHARES stack, price screen, the desk
      office: (B) => {
        B.set.room({ style: "office", w: 8, d: 7, h: 3.6, door: false, wall: "wallpaper:#3f6a5a", floor: "floor:#8a5a3a", windows: [-2.6] });
        B.prop.table({ x: 0, z: -1.3, w: 2.2, d: 1.0, h: 0.78, col: "floor:#5a3a24" });
        H.rot = B.dyn(B.grp(-0.65, 0.78, -1.15, 0, 1)); B.box(0.5, 0.05, 0.35, "#2a2a30", 0, 0.02, 0, { in: H.rot }); const wheel = B.dyn(B.grp(0, 0.34, 0, 0, 1, H.rot)); H.wheel = wheel;
        B.cyl(0.04, 0.04, 0.5, "#9aa3ad", 0, -0.25, 0, { in: wheel, rx: PI / 2 });
        for (let i = 0; i < 14; i++) { const a = (i / 14) * PI * 2; const c = B.box(0.34, 0.2, 0.012, i % 3 ? "#f8f4e8" : "#ffe08a", 0, Math.sin(a) * 0.16, Math.cos(a) * 0.16, { in: wheel }); c.rotation.x = -a; }
        H.shares = []; for (let i = 0; i < 9; i++) { const s = B.dyn(B.box(0.5, 0.07, 0.36, i % 2 ? "#f2ead0" : "#e8dcb8", 0.55, 0.82 + i * 0.075, -1.2)); H.shares.push(s); }
        B.plate(0.5, 0.2, tt(B, "RAND SHARES", "#fff6e0", GREEN, 0.5, 0.2), 0.55, 0.92, -1.0, { d: 0.01 });
        H.screen = B.prop.screen({ x: 1.6, z: -3.38, w: 1.8, h: 1.15, y0: 1.35, label: "REMINGTON RAND", curve: (x) => 0.25 + 0.65 * x, bg: "#13202b" });
        B.plate(1.7, 0.45, tt(B, "INDEX VISIBLE", "#2a1a10", GOLD, 1.7, 0.45, "Georgia"), -1.6, 2.9, -3.44, { d: 0.03, edge: GOLD });
        B.prop.shelf({ x: -2.6, z: -3.0, w: 1.4, h: 2.0 }); B.prop.clock({ x: -0.4, y: 2.7, z: -3.42, r: 0.35 });
        H.paper = live(B, 0.62, 0.8, 0.1, 0.8, -1.05, paperPaint, { frame: "#b8a07a", init: {}, rx: -PI / 2 }); H.paper.p.visible = false;
        H.stmt = live(B, 0.8, 1.0, 0.15, 0.82, -1.1, stmtPaint, { frame: "#9aa3ad", init: {}, rx: -PI / 2 }); H.stmt.p.visible = false;
        H.bag = B.prop.moneyBag({ x: 1.4, y: 0, z: -0.9, size: 0.55 });
        B.prop.lamp({ kind: "desk", x: 0.95, y: 0.78, z: -1.6, glow: "#ffcf80", intensity: 5 }); B.prop.rug({ x: 0, z: 0, w: 3.6, d: 2.4, col: "#7a2a2a" });
      },
      // 1929 dinner hall of the Purchasing Agents Association: banner, chandeliers, podium, two long tables
      dinner: (B) => {
        B.set.room({ style: "home", w: 10, d: 8, h: 4.2, door: false, wall: "wallpaper:#7a2a3a", floor: "carpet:#4a1a2a" });
        B.plate(2.3, 0.85, tt(B, "PURCHASING AGENTS\nASSOCIATION", "#2a1a10", GOLD, 2.3, 0.85, "Georgia"), 0, 3.25, -3.95, { d: 0.03, edge: GOLD });
        B.box(0.9, 1.15, 0.55, "planks:#6a3e24", 0, 0, -2.4); B.plate(0.7, 0.3, tt(B, "N.Y. 1929", "#6a3e24", GOLD, 0.7, 0.3, "Georgia"), 0, 0.75, -2.11, { d: 0.01 });
        for (const sx of [-1, 1]) { B.box(1.3, 0.72, 3.6, "#f6f2ea", sx * 2.6, 0, 0.0); for (let i = 0; i < 4; i++) { B.cyl(0.16, 0.16, 0.02, "#ffffff", sx * 2.6, 0.73, -1.3 + i * 0.85, { seg: 16 }); B.cyl(0.03, 0.03, 0.2, "#f2c14e", sx * 2.6 + 0.35 * sx, 0.73, -1.3 + i * 0.85); } }
        for (const x of [-2.6, 0, 2.6]) B.prop.lamp({ kind: "hang", x, y: 4.2, z: -1.0, col: GOLD, cord: 0.8, glow: "#ffe2a0" });
        B.lamp(0, 3.2, 2.5, "#ffe8c8", 3.2, 12);
      },
      // a bicycle shop (analogy): wall of bikes, the green bike with its price tag, the I.O.U. weight
      shop: (B) => {
        B.set.room({ style: "home", w: 8, d: 6, h: 3.4, door: false, wall: "wallpaper:#2f6a8a", floor: "floor:#9a6b42", windows: [2.4] });
        B.plate(2.6, 0.55, tt(B, "BICYCLES", "#fff6e0", "#c8392f", 2.6, 0.55), -1.0, 2.75, -2.95, { d: 0.03, edge: "#c8392f" });
        for (let i = 0; i < 3; i++) bike(B, -2.6 + i * 1.3, -2.7, 0, ["#c8392f", "#2f6ab5", GOLD][i]);
        H.bike = B.dyn(bike(B, 0.6, -0.6, 0.12, GREEN));
        H.tag = live(B, 0.46, 0.3, 1.2, 1.25, -0.45, tagPaint, { frame: INK, init: { p: "100" } });
        H.iou = B.dyn(B.grp(-0.35, 0, -0.2, 0, 1)); B.cyl(0.32, 0.4, 0.5, "#4a4a52", 0, 0, 0, { in: H.iou, seg: 18 }); B.box(0.08, 0.16, 0.08, "#4a4a52", 0, 0.5, 0, { in: H.iou });
        B.plate(0.62, 0.3, tt(B, "I.O.U. $100", "#fff6e0", RED, 0.62, 0.3), 0, 0.26, 0.41, { in: H.iou, d: 0.01 });
        B.box(1.6, 0.9, 0.6, "planks:#7a4a2c", 2.4, 0, -2.4); B.prop.crate({ x: -3.0, z: -0.6, label: "TYRES" }); B.lamp(0, 3.0, 2.0, "#ffe8c8", 2.6, 10);
      },
      // the spiral slide (metaphor): DEBT sacks slide round and down, growing
      spiral: (B) => {
        B.set.stage({ floor: "#3a2a7a", back: "#8a6af0" });
        B.cyl(0.28, 0.32, 5.0, "#f4efe2", 0, 0, -1, { seg: 16 });
        for (let i = 0; i <= 36; i++) { const [x, y, z, a] = helix(i / 36); B.box(0.95, 0.08, 0.55, i % 2 ? "#f2c14e" : "#ff9a5a", x, y - 0.06, z, { ry: -a }); }
        H.sacks = [0, 1, 2].map(() => B.dyn(sack(B, 1, "DEBT")));
        B.lamp(0, 6, 4, "#fffbe8", 6, 20);
      },
    },
    shots: (() => {
      const tNine = W(0, "nineteen"), t29 = W(0, "twenty-nine,"), tGreat = W(0, "greatest"), tEcon = W(0, "economist"), tPlat0 = W(0, "plateau.");
      const tIrving = W(1, "Irving"), tYale1 = W(1, "Yale"), tRich = W(1, "rich"), tCard = W(1, "card"), tFile = W(1, "file.");
      const tComp = W(2, "company's"), tBorrow = W(2, "borrow"), tMore = W(2, "more.");
      const tOct = W(3, "October"), tDinner = W(3, "dinner"), tStock = W(4, "Stock"), tPerm = W(4, "permanently"), tPlat4 = W(4, "plateau.");
      const tNine5 = W(5, "Nine"), tPlat5 = W(5, "plateau"), tCliff = W(5, "cliff.");
      const tSixty = W(6, "sixty"), tOne = W(6, "one."), tAlmost = W(6, "almost");
      const tYale7 = W(7, "Yale"), tHouse = W(7, "house"), tStay = W(7, "stay.");
      const tGenius = W(8, "genius"), tBroke = W(8, "broke?");
      const tLoans = W(9, "loans"), tShrink = W(9, "shrink"), tPrices9 = W(9, "prices");
      const tBorrow10 = W(10, "Borrow"), tBike = W(10, "bike."), tFifty = W(10, "fifty."), tStill = W(10, "still"), tHund2 = W(10, "hundred.");
      const tSell = W(11, "sell,"), tFall = W(11, "fall,"), tDebts = W(11, "debts"), tHeavier = W(11, "heavier.");
      const t33 = W(12, "thirty-three,"), tPub = W(12, "published"), tTheory = W(12, "theory"), tSpiral = W(12, "spiral.");
      const tFound = W(13, "found"), tCrash = W(13, "crash"), tDep = W(13, "Depression."), tBank = W(13, "bank"), tStmt = W(13, "statement.");
      const shares = (n) => H.shares.forEach((s, i) => { s.visible = i < n; });
      const fall = (f, f0) => { const t = Math.max(0, f - f0) / 30; return 4.9 * t * t; };
      const sacksAt = (f, speed = 0.006) => H.sacks.forEach((g, i) => { const k = (f * speed + i / 3) % 1; const [x, y, z, a] = helix(k); g.position.set(x, y, z); g.rotation.y = -a + PI / 2; g.scale.setScalar(0.45 + 0.9 * k); });
      return [
        // 0 · frame 0: a STOCKS flag slams into the top of a giant plateau; camera cranes up the cliff to Fisher
        { set: "mesa", f: 0, light: "desert", steady: true, cam: CAM.move({ p: [1.2, 2.2, 13], t: [0, 4.0, 0], fov: 44 }, { p: [0.6, TOP + 1.8, 6.4], t: [-0.4, TOP + 1.1, -0.2], fov: 42 }, "ss"),
          act: (S, u, f) => { const k = E.prog(f, 0, 12); H.flag.position.y = TOP + 6 * (1 - E.easeIn(k)); H.flag.rotation.z = f < 12 ? 0.3 * (1 - k) : 0.06 * Math.sin((f - 12) * 0.5) * Math.exp(-(f - 12) * 0.08);
            S.kick(12, 0.12); S.pop("puff", 12, 16, { x: -1.4, y: TOP + 0.2, z: -0.3, w: 1.4, h: 0.5 }); S.actor("fisher", { x: 0.2, y: TOP, z: 0.4, expr: f < 14 ? "shock" : "grin", look: -0.4 });
            S.pop("label", t29 - 3, 30, { x: 0.3, y: TOP + 2.6, z: 0.6, w: 1.3, h: 0.5, text: "1929", bg: GOLD, col: INK }); } },
        // 1 · America's greatest economist: close on Fisher on top of the plateau
        { set: "mesa", word: [0, "America's"], lead: 3, light: "desert", cam: CAM.fit([0.2, TOP + 1.35, 0.4], { w: 1.7, a0: 16, a1: 8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { S.actor("fisher", { x: 0.2, y: TOP, z: 0.4, expr: "grin", prop: "chin", look: 0.2 }); S.pop("stars", tGreat, 20, { x: 0.65, y: TOP + 1.9, z: 0.6, w: 0.5, h: 0.5 });
            S.pop("label", tGreat - 3, 44, { x: 0.2, y: TOP + 2.25, z: 0.6, w: 1.5, h: 0.32, text: "GREATEST ECONOMIST", bg: "#ffffff", col: YALE }); } },
        // 2 · looked at the stock market and saw a plateau.: wide from behind — the endless flat top; PLATEAU
        { set: "mesa", word: [0, "looked"], lead: 3, trans: "dissolve", light: "golden", cam: CAM.fit([0, TOP + 0.6, -3.0], { w: 9.0, a0: 172, a1: 160, elev: 16, push: 0.05 }),
          act: (S, u, f) => { S.actor("fisher", { x: 0.2, y: TOP, z: 0.4, expr: "smile", prop: "point", look: 0 }); S.pop("label", tPlat0 - 3, 40, { x: 0, y: TOP + 1.6, z: -3.2, w: 2.6, h: 0.6, text: "PLATEAU", bg: GOLD, col: INK }); } },
        // 3 · You're Irving Fisher, Yale professor,: whip to New Haven — Fisher strolls past his house
        { set: "house", beat: 1, trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0, 1.4, -1.6], { w: 3.6, a0: -12, a1: -4, elev: 4, push: 0.06 }),
          act: (S, u, f) => { H.sold.p.visible = false; H.post.visible = false; const k = E.ss(E.prog(f, S.a, S.a + 45)); S.actor("fisher", { x: E.lerp(-1.2, 0.2, k), z: -1.7, mode: k < 1 ? "stroll" : "stand", phase: f * 0.05, expr: "smile", look: k < 1 ? 0 : 0.2 });
            S.pop("label", tIrving - 2, 60, { x: 0.1, y: AH + 0.95, z: -1.5, w: 1.6, h: 0.38, text: "IRVING FISHER", bg: GOLD, col: INK }); S.pop("label", tYale1 - 2, 36, { x: 0.1, y: AH + 0.5, z: -1.4, w: 1.4, h: 0.32, text: "YALE PROFESSOR", bg: YALE, col: "#ffffff" }); } },
        // 4 · rich from inventing an office card file.: whip to the office — the rotary card file spins, cash flies
        { set: "office", word: [1, "rich"], lead: 3, trans: "whip", dir: -1, light: "office", cam: CAM.fit([-0.5, 1.25, -1.4], { w: 1.9, a0: -14, a1: -6, elev: 10, push: 0.08 }),
          act: (S, u, f) => { shares(3); H.bag.visible = false; H.wheel.rotation.x = f * 0.25; S.actor("fisher", { x: -0.3, z: -2.0, expr: "laugh", prop: "point", look: -0.3 });
            for (let i = 0; i < 3; i++) S.pop("dollar", tRich + i * 5, 22, { x: -0.9 + i * 0.4, y: 1.6, z: -1.0, w: 0.3, h: 0.3, rise: 0.6 });
            S.pop("label", tCard - 2, 34, { x: -0.65, y: 1.75, z: -1.0, w: 1.1, h: 0.3, text: "CARD FILE", bg: "#ffffff", col: INK }); } },
        // 5 · Sure of your company's shares,: Fisher pats the RAND SHARES stack
        { set: "office", beat: 2, light: "office", cam: CAM.fit([0.4, 1.25, -1.5], { w: 1.9, a0: 14, a1: 8, elev: 8, push: 0.08 }),
          act: (S, u, f) => { shares(3); H.bag.visible = false; S.actor("fisher", { x: 0.1, z: -2.0, expr: "smile_closed", prop: "hold", look: 0.4 }); S.pop("heart", tComp, 22, { x: 0.6, y: 1.35, z: -1.0, w: 0.25, h: 0.25 }); } },
        // 6 · you borrow to buy more.: the banker hands over a money bag; the share stack grows
        { set: "office", word: [2, "you"], lead: 3, trans: "dissolve", light: "office", cam: CAM.fit([0.8, 1.3, -1.3], { w: 2.9, a0: 8, a1: 2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tBorrow - 4, tBorrow + 10)); H.bag.visible = true; H.bag.position.set(E.lerp(1.9, 0.9, k), 0.9, -1.4); shares(f >= tMore ? 9 : f >= tBorrow + 10 ? 6 : 3);
            S.actor("banker", { x: 1.9, z: -1.7, expr: "grin", prop: "point", look: -0.5 }); S.actor("fisher", { x: 0.0, z: -2.0, expr: f >= tBorrow + 6 ? "laugh" : "smile", prop: "up", look: 0.4 });
            S.pop("label", tBorrow - 2, 30, { x: 1.2, y: 2.4, z: -1.3, w: 1.1, h: 0.32, text: "LOAN", bg: GOLD, col: INK }); S.pop("label", tMore - 2, 24, { x: 0.55, y: 1.9, z: -1.0, w: 0.9, h: 0.3, text: "MORE!", bg: "#ffffff", col: GREEN }); S.kick(tMore, 0.05); } },
        // 7 · October fifteenth,: whip to the dinner hall — wide, chandeliers, the banner
        { set: "dinner", beat: 3, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0, 1.8, -1.6], { w: 6.6, a0: -6, a1: 4, elev: 10, push: 0.05 }),
          act: (S, u, f) => { S.actor("fisher", { x: 0, z: -2.85, expr: "smile", look: 0 }); S.actor("agent1", { x: -3.5, z: -0.6, expr: "smile", look: 0.6 }); S.actor("agent2", { x: 3.5, z: -0.6, expr: "smile", look: -0.6 }); S.actor("agent3", { x: -3.5, z: 0.8, expr: "grin", look: 0.6 });
            S.pop("label", tOct - 2, 44, { x: 0, y: 2.7, z: -1.6, w: 2.2, h: 0.48, text: "OCT 15, 1929", bg: GOLD, col: INK }); } },
        // 8 · you tell a dinner crowd:: the guests at the table, clapping
        { set: "dinner", word: [3, "dinner"], lead: 3, light: "interior", cam: CAM.fit([3.3, 1.35, 0.0], { w: 2.6, a0: -38, a1: -30, elev: 4, push: 0.08 }),
          act: (S, u, f) => { S.actor("agent2", { x: 3.5, z: -0.6, expr: "laugh", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.6), look: -0.6 }); S.actor("agent1", { key: "a1b", x: 3.5, z: 0.7, expr: "smile", look: -0.6 }); } },
        // 9 · Stock prices have reached what looks like: Fisher at the podium, the famous line in a bubble
        { set: "dinner", beat: 4, light: "interior", cam: CAM.fit([0, 1.75, -2.6], { w: 2.3, a0: 4, a1: -2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { S.actor("fisher", { x: 0, z: -2.85, expr: "grin", prop: "point", look: 0 }); S.say("A permanently high plateau!", S.a + 4, 120, { x: 0.15, y: AH + 1.05, z: -2.6, w: 1.9, h: 0.55 }); } },
        // 10 · a permanently high plateau.: dissolve — Fisher on top of the mesa, arms up, PERMANENT
        { set: "mesa", word: [4, "permanently"], lead: 3, trans: "dissolve", light: "golden", cam: CAM.fit([0, TOP + 1.3, 0.2], { w: 3.4, a0: -24, a1: -12, elev: 10, push: 0.06 }),
          act: (S, u, f) => { S.actor("fisher", { x: 0.2, y: TOP, z: 0.4, expr: "laugh", prop: "up", look: 0 }); S.pop("label", tPerm - 2, 44, { x: 0.2, y: TOP + 2.6, z: 0.7, w: 1.9, h: 0.42, text: "PERMANENT!", bg: "#ffffff", col: GREEN });
            S.pop("sparks", tPlat4, 16, { x: -1.0, y: TOP + 2.0, z: 0.1, w: 1.4, h: 1.4 }); } },
        // 11 · Nine days later,: smash — storm over the plateau
        { set: "mesa", beat: 5, trans: "smash", light: "storm", cam: CAM.fit([0.4, TOP + 1.0, 0.6], { w: 4.0, a0: 30, a1: 22, elev: 8, push: 0.06 }),
          act: (S, u, f) => { S.actor("fisher", { x: 0.2, y: TOP, z: 0.4, expr: "nervous", look: 0.4 }); S.pop("label", tNine5 - 2, 36, { x: 0.4, y: TOP + 2.6, z: 0.8, w: 2.0, h: 0.45, text: "9 DAYS LATER", bg: "#ffffff", col: INK }); } },
        // 12 · the plateau is a cliff.: Fisher steps forward, the edge breaks off — he drops on "cliff."
        { set: "mesa", word: [5, "the"], lead: 2, light: "storm", cam: CAM.fit([0.5, TOP - 0.6, 1.6], { w: 4.2, a0: 74, a1: 80, elev: 2, push: 0.04 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, S.a, tCliff - 2)); const dz = fall(f, tCliff); H.chunk.position.y = TOP - 0.6 - dz * 0.8; H.chunk.rotation.x = Math.min(1, Math.max(0, f - tCliff) * 0.05);
            S.actor("fisher", { x: 0.4, y: TOP - (f >= tCliff ? dz : 0), z: E.lerp(0.4, 1.8, k), mode: f >= tCliff ? "fall" : k < 1 ? "stroll" : "stand", phase: f * 0.05, expr: f >= tCliff - 4 ? "shock" : "nervous" });
            S.kick(tCliff, 0.2); S.pop("impact", tCliff, 22, { x: 0.6, y: TOP + 0.9, z: 2.0, w: 1.2, h: 0.5, text: "CRACK!" }); S.pop("puff", tCliff, 16, { x: 0.5, y: TOP - 0.2, z: 2.2, w: 1.8, h: 0.6 }); } },
        // 13 · Your shares slide: whip back to the office in storm light — Fisher stares at the screen
        { set: "office", beat: 6, trans: "whip", dir: -1, light: "storm", cam: CAM.fit([0.4, 1.5, -1.8], { w: 2.4, a0: -20, a1: -12, elev: 4, push: 0.06 }),
          act: (S, u, f) => { shares(9); H.bag.visible = false; H.screen.draw({ curve: (x) => 0.9 - 0.82 * Math.pow(x, 0.7), ck: "c", t: E.prog(f, S.a, S.a + 60), down: true, line: "#ff5a5a" });
            S.actor("fisher", { x: -0.2, z: -2.0, expr: "shock", look: 0.8 }); S.pop("sweat", S.a + 8, 30, { x: 0.15, y: AH + 0.25, z: -1.9, w: 0.2, h: 0.25 }); } },
        // 14 · from almost sixty dollars to about one.: insert — the price line dives, $58 → $1
        { set: "office", word: [6, "almost"], lead: 3, steady: true, coc: 10, light: "storm", cam: CAM.fit([1.6, 1.95, -3.3], { w: 2.0, a0: 6, a1: 0, elev: -2, push: 0.08 }),
          act: (S, u, f) => { H.screen.draw({ curve: (x) => 0.9 - 0.82 * Math.pow(x, 0.7), ck: "c", t: E.clamp(0.3 + 0.7 * E.prog(f, tSixty, tOne)), down: true, line: "#ff5a5a" });
            S.pop("label", tSixty - 2, 60, { x: 1.0, y: 2.85, z: -3.0, w: 0.7, h: 0.34, text: "$58", bg: "#ffffff", col: INK, hold: true }); S.pop("label", tOne - 2, 30, { x: 2.2, y: 1.65, z: -3.0, w: 0.6, h: 0.34, text: "$1", bg: RED, col: "#ffffff" });
            S.pop("arrow", tOne - 4, 26, { x: 2.3, y: 2.3, z: -3.0, w: 0.3, h: 0.5, dir: "down" }); S.kick(tOne, 0.12); } },
        // 15 · Yale buys your house so you can stay.: the SOLD TO YALE sign slams in; the Yale man: "Stay, professor."
        { set: "house", beat: 7, trans: "whip", dir: 1, light: "cold", cam: CAM.fit([-0.8, 1.45, -1.5], { w: 3.8, a0: 10, a1: 4, elev: 4, push: 0.06 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tHouse - 6, tHouse + 2)); H.post.visible = true; H.sold.draw({}); H.sold.p.visible = true; H.sold.p.position.y = 1.35 + 2.5 * (1 - E.clamp(k)); H.post.position.y = 2.5 * (1 - E.clamp(k));
            S.kick(tHouse + 2, 0.1); S.actor("dean", { x: -0.6, z: -1.9, expr: "smile", prop: "point", look: 0.6 }); S.actor("fisher", { x: 0.7, z: -2.1, expr: f >= tStay ? "relief" : "nervous", prop: "shrug", look: -0.6 });
            S.say("Stay, professor.", tHouse + 2, 40, { x: -0.7, y: AH + 0.85, z: -1.7, w: 1.3, h: 0.45, tail: "right" }); } },
        // 16 · How does a genius go broke?: whip to the foot of the cliff — Fisher dazed in a crater
        { set: "mesa", beat: 8, trans: "whip", dir: -1, light: "dusk", cam: CAM.fit([0.6, 1.1, 4.6], { w: 2.6, a0: 18, a1: 10, elev: 10, push: 0.08 }),
          act: (S, u, f) => { H.crater.visible = true; H.chunk.position.set(-0.4, 0, 4.0); H.chunk.rotation.set(0.3, 0.4, 0.2); S.actor("fisher", { x: 0.7, z: 4.7, expr: "dazed", tilt: 6 * Math.sin(f * 0.2) });
            S.fx("stars", { x: 0.7, y: 1.95, z: 4.9, w: 0.6, h: 0.3 }); S.pop("question", tGenius - 3, 40, { x: 1.25, y: 2.2, z: 4.9, w: 0.35, h: 0.55, hold: true });
            S.pop("label", tBroke - 3, 26, { x: 0.6, y: 2.65, z: 4.9, w: 0.9, h: 0.32, text: "BROKE?", bg: "#ffffff", col: RED }); } },
        // 17 · You see, loans don't shrink when prices do.: whip to the bicycle shop — clerk, Benny, the I.O.U.
        { set: "shop", beat: 9, trans: "whip", dir: 1, light: "office", cam: CAM.fit([0.1, 1.2, -0.7], { w: 3.4, a0: -10, a1: -3, elev: 6, push: 0.06 }),
          act: (S, u, f) => { H.tag.draw({ p: "100" }); H.iou.visible = false; S.actor("clerk", { x: 1.7, z: -1.4, expr: "smile", prop: "point", look: -0.5 }); S.actor("benny", { x: -0.6, z: -0.6, expr: "grin", look: 0.5 });
            S.pop("label", tLoans - 2, 40, { x: -0.6, y: 1.95, z: -0.4, w: 0.9, h: 0.32, text: "LOAN", bg: GOLD, col: INK, hold: true }); S.pop("label", tShrink - 2, 30, { x: -0.6, y: 2.35, z: -0.4, w: 1.3, h: 0.3, text: "NEVER SHRINKS", bg: "#ffffff", col: RED });
            S.pop("arrow", tPrices9 - 2, 24, { x: 1.2, y: 1.8, z: -0.3, w: 0.3, h: 0.45, dir: "down" }); } },
        // 18 · Borrow a hundred for a bike.: Benny grabs the bike; "Pay me later, Benny!"
        { set: "shop", word: [10, "Borrow"], lead: 3, light: "office", cam: CAM.fit([0.8, 1.25, -0.7], { w: 3.2, a0: 12, a1: 6, elev: 6, push: 0.05 }),
          act: (S, u, f) => { H.tag.draw({ p: "100" }); H.iou.visible = false; S.actor("benny", { x: -0.1, z: -0.35, expr: "laugh", prop: "up", look: 0.4 }); S.actor("clerk", { x: 1.7, z: -1.4, expr: "grin", prop: "point", look: -0.5 });
            S.say("Pay me later, Benny!", tBorrow10 + 2, 46, { x: 1.2, y: AH + 0.9, z: -1.2, w: 1.5, h: 0.45, tail: "left" }); S.pop("stars", tBike, 18, { x: 0.6, y: 1.3, z: -0.3, w: 0.6, h: 0.5 }); } },
        // 19 · It drops to fifty.: insert — the price tag flips $100 → $50
        { set: "shop", word: [10, "It"], lead: 2, steady: true, coc: 11, light: "office", cam: CAM.fit([1.15, 1.2, -0.45], { w: 1.0, a0: 6, a1: 2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.iou.visible = false; H.tag.draw({ p: f >= tFifty - 1 ? "50" : "100" }); H.tag.p.rotation.y = f >= tFifty - 3 && f < tFifty + 3 ? 1.2 : 0; S.kick(tFifty, 0.08);
            S.pop("arrow", tFifty, 22, { x: 1.55, y: 1.25, z: -0.3, w: 0.2, h: 0.32, dir: "down" }); } },
        // 20 · You still owe a hundred.: the I.O.U. weight crashes down beside Benny — THUD on "hundred."
        { set: "shop", word: [10, "You"], lead: 2, light: "storm", cam: CAM.fit([0.1, 0.9, -0.4], { w: 2.2, a0: -8, a1: -2, elev: 8, push: 0.06 }),
          act: (S, u, f) => { H.tag.draw({ p: "50" }); H.iou.visible = true; H.iou.position.y = f >= tHund2 ? 0 : 3.5 * (1 - E.easeIn(E.prog(f, tStill, tHund2)));
            S.actor("benny", { x: 0.25, z: -0.5, expr: f >= tHund2 ? "shock" : "nervous", look: -0.4 }); S.kick(tHund2, 0.22); S.pop("impact", tHund2, 24, { x: -0.35, y: 1.15, z: 0.0, w: 0.9, h: 0.42, text: "THUD!" }); S.pop("puff", tHund2, 14, { x: -0.35, y: 0.1, z: 0.1, w: 1.2, h: 0.4 }); } },
        // 21 · So borrowers sell, prices fall,: push THROUGH into the violet spiral stage — DEBT sacks slide down and grow
        { set: "spiral", beat: 11, trans: "zoom", light: VIOLET, cam: CAM.fit([0, 2.3, -1], { w: 5.6, a0: -18, a1: -6, elev: 10, push: 0.06 }),
          act: (S, u, f) => { sacksAt(f); S.pop("label", tSell - 3, 30, { x: -1.4, y: 4.7, z: 0.2, w: 1.0, h: 0.4, text: "SELL", bg: "#ffffff", col: RED });
            S.pop("label", tFall - 3, 30, { x: 1.4, y: 3.0, z: 0.2, w: 1.5, h: 0.4, text: "PRICES FALL", bg: GOLD, col: INK }); S.pop("arrow", tFall - 2, 24, { x: 1.4, y: 2.2, z: 0.3, w: 0.35, h: 0.55, dir: "down" }); } },
        // 22 · debts get heavier.: close on a DEBT sack at the bottom, swelling — BIGGER
        { set: "spiral", word: [11, "debts"], lead: 3, light: VIOLET, cam: CAM.fit([1.2, 0.9, -0.2], { w: 2.6, a0: 20, a1: 12, elev: 8, push: 0.08 }),
          act: (S, u, f) => { sacksAt(f); const g = H.sacks[0], k = E.back(E.prog(f, tDebts, tHeavier + 4)); g.position.set(1.2, 0.0, -0.2); g.rotation.y = 0; g.scale.setScalar(0.9 + 0.9 * k);
            S.kick(tHeavier, 0.1); S.pop("label", tHeavier - 3, 28, { x: 1.2, y: 2.5, z: 0.2, w: 1.4, h: 0.4, text: "HEAVIER", bg: RED, col: "#ffffff" }); } },
        // 23 · In nineteen thirty-three,: flash (time jump) — the office at night, Fisher writing
        { set: "office", beat: 12, trans: "flash", light: "lamp", cam: CAM.fit([0, 1.3, -1.5], { w: 2.6, a0: -16, a1: -8, elev: 6, push: 0.06 }),
          act: (S, u, f) => { shares(0); H.bag.visible = false; H.paper.p.visible = true; S.actor("fisher", { x: 0.0, z: -2.0, expr: "stern", prop: "chin", look: 0 });
            S.pop("label", t33 - 3, 50, { x: 0, y: 2.55, z: -1.6, w: 1.2, h: 0.48, text: "1933", bg: GOLD, col: INK }); } },
        // 24 · Fisher published the theory of that spiral.: insert from above on the paper; the red spiral
        { set: "office", word: [12, "published"], lead: 2, steady: true, coc: 12, light: "lamp", cam: CAM.fit([0.1, 0.82, -1.05], { w: 0.95, a0: 0, a1: 3, e0: 74, e1: 70, push: 0.1 }),
          act: (S, u, f) => { shares(0); H.bag.visible = false; H.paper.p.visible = true; S.pop("ring", tSpiral - 2, 22, { x: 0.1, y: 0.95, z: -1.2, w: 0.4, h: 0.4 }); } },
        // 25 · He'd found what turned a crash into a Depression.: Fisher holds up the paper, a bulb; CRASH → DEPRESSION
        { set: "office", beat: 13, trans: "dissolve", light: "lamp", cam: CAM.fit([0, 1.45, -1.6], { w: 2.2, a0: 12, a1: 4, elev: 3, push: 0.08 }),
          act: (S, u, f) => { shares(0); H.bag.visible = false; S.actor("fisher", { x: 0.0, z: -2.0, expr: f >= tFound ? "smile" : "neutral", prop: "paper", look: 0 });
            S.pop("bulb", tFound - 2, 30, { x: 0.45, y: AH + 0.75, z: -1.8, w: 0.45, h: 0.55 }); S.pop("label", tCrash - 2, 50, { x: -0.5, y: 2.55, z: -1.6, w: 0.9, h: 0.32, text: "CRASH", bg: "#ffffff", col: INK, hold: true });
            S.pop("label", tDep - 2, 26, { x: 0.45, y: 2.15, z: -1.6, w: 1.3, h: 0.34, text: "DEPRESSION", bg: RED, col: "#ffffff" }); } },
        // 26 · In his own bank statement.: his BANK STATEMENT slams onto the desk — WHAM on "statement."
        { set: "office", word: [13, "his"], lead: 4, trans: "whip", dir: 1, steady: true, light: "lamp", cam: CAM.fit([0.05, 1.25, -1.45], { w: 2.3, a0: -6, a1: -2, elev: 16, push: 0.06 }),
          act: (S, u, f) => { shares(0); H.bag.visible = false; H.paper.p.visible = false; H.stmt.p.visible = true; const k = E.prog(f, tBank - 6, tStmt); H.stmt.p.position.y = f >= tStmt ? 0.82 : 0.82 + 3.2 * (1 - k * k);
            S.actor("fisher", { x: -0.05, z: -2.0, expr: f >= tStmt ? "dazed" : "nervous", mode: f >= tStmt + 3 ? "fall" : "stand", look: 0.2 });
            S.kick(tStmt, 0.36); S.pop("impact", tStmt, 30, { x: 0.15, y: 1.7, z: -0.9, w: 1.1, h: 0.46, text: "WHAM!" }); S.pop("puff", tStmt, 16, { x: 0.15, y: 0.9, z: -0.8, w: 1.6, h: 0.4 }); } },
        // 27 · Follow. Tomorrow's story is even stranger.: calm autumn street at sunset — Fisher faces us, smiling, points up at the card
        { set: "house", word: [14, "Follow."], lead: 2, steady: true, light: "sunset", cam: CAM.fit([0.2, 2.15, -1.2], { w: 2.4, a0: 8, a1: 5, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.sold.p.visible = false; H.post.visible = false; S.actor("fisher", { x: 0.2, z: -1.4, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
