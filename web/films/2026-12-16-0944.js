// "Margin Meant Borrowed Money" — Benjamin Graham's own crash, 1929-1934.
// Documented (Kahn & Milne, "Benjamin Graham: The Father of Financial Analysis" (CFA/FAF monograph); American Heritage;
// Novel Investor (from James Grant); Complete Trader's Edge; Graham's memoirs as quoted by Lemon Cakes Investing; Wikipedia
// "Margin of safety"; Columbia Business School Heilbrunn Center): the Graham Joint Account fell 20% in 1929, about 50% in 1930,
// 16% in 1931 and 3% in 1932, about 70% in all, while the Dow fell more (~74%); about $2 million was borrowed against ~$4.5M
// of unhedged longs; in January 1930 an old man, John Dix, told him to sell out and pay off his debts, and Graham waved it off;
// Graham taught at Columbia from 1928 and lived in a duplex at the Beresford over Central Park; Security Analysis (Graham &
// Dodd) came out in 1934 with "margin of safety" at its centre.
// Invented for illustration: the faces, the students, the clerk, the elevator dials, the mortgage house, every sign and prop.
// Worlds: an Art Deco elevator lobby whose two floor dials are the fund and the market (frame 0: the fund dial plunges); the
// Beresford duplex with a tall window over Central Park (night, golden); a Columbia lecture hall with a chalkboard; snowy
// Central Park in January 1930 with a bench and a lamp post; a 1929 brokers' loan desk with a brass teller cage and a BUY ON
// MARGIN banner; a cobalt stage with a two-colour house tower (mechanism, push-through); a small 1934 study with a typewriter.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#c8383a", GREEN = "#2f8a52", NAVY = "#24345a", COBALT = "#2b4a9a", TEAL = "#1f6a6a", DECO = "#211c2c";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;

  // ---- painters ----
  // elevator floor dial: half circle 0..100 cents, needle at q.v
  const dialPaint = (c, w, h, q) => { c.fillStyle = DECO; c.fillRect(0, 0, w, h); const cx = w / 2, cy = h * 0.8, r = w * 0.4;
    c.fillStyle = "#f4ead0"; c.beginPath(); c.arc(cx, cy, r, Math.PI, 0); c.closePath(); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 18; c.stroke();
    c.lineWidth = 8; c.strokeStyle = INK; ctr(c); c.fillStyle = INK; c.font = font(h, 0.09);
    for (let i = 0; i <= 10; i++) { const a = Math.PI + (i / 10) * Math.PI; c.beginPath(); c.moveTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88); c.lineTo(cx + Math.cos(a) * r * 0.98, cy + Math.sin(a) * r * 0.98); c.stroke();
      if (i % 5 === 0) c.fillText(String(i * 10), cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72); }
    const v = Math.max(0, Math.min(100, q.v ?? 100)), a = Math.PI + (v / 100) * Math.PI; c.strokeStyle = RED; c.lineWidth = 16; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * r * 0.85, cy + Math.sin(a) * r * 0.85); c.stroke();
    c.fillStyle = RED; c.beginPath(); c.arc(cx, cy, 22, 0, 7); c.fill();
    c.fillStyle = GOLD; c.font = font(h, 0.12); c.fillText(q.label ?? "", cx, h * 0.12); c.fillStyle = q.big ? RED : CREAM; c.font = font(h, 0.13); c.fillText(`${Math.round(v)}¢`, cx, h * 0.93); };
  // the view over Central Park (night or golden)
  const viewPaint = (c, w, h, q) => { const g = c.createLinearGradient(0, 0, 0, h); if (q.gold) { g.addColorStop(0, "#f0a860"); g.addColorStop(1, "#ffe0a0"); } else { g.addColorStop(0, "#101a3a"); g.addColorStop(1, "#3a4a7a"); }
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) { const x = w * (0.02 + i * 0.11), bh = h * (0.18 + ((i * 7) % 5) * 0.05); c.fillStyle = q.gold ? "#a87a6a" : "#1c2440"; c.fillRect(x, h * 0.62 - bh, w * 0.09, bh);
      c.fillStyle = q.gold ? "#ffe8b0" : "#ffd870"; for (let r = 0; r < 6; r++) for (let k = 0; k < 3; k++) if (((i + r * 3 + k) * 13) % 7 < 3) c.fillRect(x + w * (0.012 + k * 0.026), h * 0.62 - bh + h * (0.02 + r * 0.045), w * 0.014, h * 0.022); }
    c.fillStyle = q.gold ? "#5a8a3a" : "#1a3a2a"; for (let i = 0; i < 16; i++) { c.beginPath(); c.arc(w * (i / 15), h * 0.66 + ((i * 5) % 3) * 6, w * 0.07, 0, 7); c.fill(); } c.fillRect(0, h * 0.68, w, h * 0.32);
    c.fillStyle = q.gold ? "#7ab0d0" : "#3a5a8a"; c.beginPath(); c.ellipse(w * 0.6, h * 0.82, w * 0.2, h * 0.05, 0, 0, 7); c.fill();
    if (!q.gold) { c.fillStyle = "#f8f4e0"; c.beginPath(); c.arc(w * 0.82, h * 0.14, w * 0.05, 0, 7); c.fill(); }
    c.strokeStyle = "#e8dcc0"; c.lineWidth = 20; c.strokeRect(0, 0, w, h); c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.moveTo(0, h * 0.5); c.lineTo(w, h * 0.5); c.stroke(); };
  // Columbia chalkboard
  const chalkPaint = (c, w, h, q) => { c.fillStyle = "#24402f"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#f2efe4"; c.strokeStyle = "#f2efe4"; c.lineWidth = 7;
    if (q.mode === "why") { c.font = font(h, 0.15); c.fillText("FUND  −70%", w / 2, h * 0.24); c.fillText("DOW  −74%", w / 2, h * 0.48); c.fillStyle = "#ffd870"; c.font = font(h, 0.3); c.fillText("?", w / 2, h * 0.78); }
    else { c.font = font(h, 0.16, true); c.fillText("PRICE", w * 0.27, h * 0.3); c.fillText("VALUE", w * 0.73, h * 0.3); c.font = font(h, 0.12); c.fillText("vs", w / 2, h * 0.3);
      c.beginPath(); c.moveTo(w * 0.12, h * 0.75); c.lineTo(w * 0.3, h * 0.5); c.lineTo(w * 0.45, h * 0.7); c.lineTo(w * 0.62, h * 0.45); c.lineTo(w * 0.88, h * 0.6); c.stroke();
      c.setLineDash([24, 18]); c.beginPath(); c.moveTo(w * 0.12, h * 0.6); c.lineTo(w * 0.88, h * 0.6); c.stroke(); c.setLineDash([]); } };
  // the loan-desk ledger board: STOCKS falling, DEBT fixed
  const ledgerPaint = (c, w, h, q) => { c.fillStyle = "#1f2a24"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#e8e2c8"; c.font = font(h, 0.12, true); c.fillText(q.title ?? "GRAHAM JOINT ACCOUNT", w / 2, h * 0.13);
    c.textAlign = "left"; c.font = font(h, 0.13, true); c.fillStyle = "#e8e2c8"; c.fillText(q.r1 ?? "", w * 0.07, h * 0.42); c.fillText(q.r2 ?? "", w * 0.07, h * 0.72);
    c.textAlign = "right"; c.fillStyle = q.c1 ?? RED; c.fillText(q.v1 ?? "", w * 0.93, h * 0.42); c.fillStyle = q.c2 ?? GOLD; c.fillText(q.v2 ?? "", w * 0.93, h * 0.72); };
  // banner over the cage
  const bannerPaint = (c, w, h, q) => { c.fillStyle = q.safe ? GREEN : RED; c.fillRect(0, 0, w, h); c.strokeStyle = GOLD; c.lineWidth = 16; c.strokeRect(8, 8, w - 16, h - 16); ctr(c);
    c.fillStyle = CREAM; c.font = font(h, 0.5); c.fillText(q.safe ? "MARGIN OF SAFETY" : "BUY ON MARGIN!", w / 2, h * 0.54); };
  // the dollar pie: q.k = share remaining
  const piePaint = (c, w, h, q) => { c.clearRect(0, 0, w, h); c.fillStyle = "#e8e0c8"; c.fillRect(0, 0, w, h); const cx = w / 2, cy = h * 0.5, r = h * 0.4, k = q.k ?? 1;
    c.fillStyle = "#cfc8b0"; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill(); c.fillStyle = "#b9c4c8"; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); c.closePath(); c.fill();
    c.strokeStyle = "#5a6066"; c.lineWidth = 12; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke(); ctr(c); c.fillStyle = INK; c.font = font(h, 0.2, true); c.fillText("$1", cx, cy - h * 0.06);
    c.font = font(h, 0.1); c.fillStyle = k < 0.99 ? RED : INK; c.fillText(k < 0.99 ? `${Math.round(k * 100)}¢ LEFT` : "100¢", cx, cy + h * 0.14); };
  // the book cover
  const bookPaint = (c, w, h) => { c.fillStyle = "#6a1f24"; c.fillRect(0, 0, w, h); c.strokeStyle = GOLD; c.lineWidth = 14; c.strokeRect(30, 30, w - 60, h - 60); ctr(c);
    c.fillStyle = GOLD; c.font = font(h, 0.13, true); c.fillText("SECURITY", w / 2, h * 0.3); c.fillText("ANALYSIS", w / 2, h * 0.45); c.font = font(h, 0.06, true); c.fillText("GRAHAM & DODD", w / 2, h * 0.66); c.fillText("1934", w / 2, h * 0.78); };
  // typed page
  const pagePaint = (c, w, h, q) => { c.fillStyle = "#fbf8ee"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = font(h, 0.08, true); c.fillText("CHAPTER 1", w / 2, h * 0.12);
    c.fillStyle = "#6a6a72"; const n = Math.floor((q.k ?? 1) * 9); for (let i = 0; i < n; i++) c.fillRect(w * 0.1, h * (0.25 + i * 0.075), w * (0.8 - ((i * 37) % 5) * 0.06), h * 0.025);
    if (q.k >= 1) { c.fillStyle = RED; c.font = font(h, 0.08, true); c.fillText("MARGIN OF SAFETY", w / 2, h * 0.94); } };

  return {
    cast: {
      ben: { jacket: "#2c3e5c", pants: "#2c3e5c", boots: "#1a1414", hat: "hair", hair: "#4a3020", skin: "#f0c8a0", buttons: "#c9a44a" },
      dix: { jacket: "#6a4a3a", pants: "#3a3a40", boots: "#1a1414", hat: "hair", hair: "#ecebe6", skin: "#eab896", moustache: "#ecebe6", buttons: "#c9a44a" },
      stu1: { jacket: "#8a6a3a", pants: "#4a4038", boots: "#2a1a14", hat: "hair", hair: "#2a1a14", skin: "#c88a5a" },
      stu2: { jacket: "#5a6a3a", pants: "#3a3a40", boots: "#2a1a14", hat: "hair", hair: "#c8783a", skin: "#f2c8a4" },
      clerk: { jacket: "#e8e2d0", pants: "#3a3a40", boots: "#1a1414", hat: "cap", cap: "#2f7a4a", capColor: "#2f7a4a", skin: "#e8b48a", moustache: "#5a3a24" },
    },
    sets: {
      // Art Deco elevator lobby: two brass elevators whose floor dials are the fund and the market
      lobby: (B) => {
        B.set.room({ style: "bank", wall: "panel:#2a2438", floor: "tiles:#e8dcc0:#2a2438", w: 9, d: 8, h: 5.0, door: false });
        H.doors = []; H.dials = [];
        for (const [sx, lab] of [[-1.3, "GRAHAM'S FUND"], [1.3, "THE MARKET"]]) {
          B.box(1.6, 2.8, 0.2, "metal:#c9a44a", sx, 0, -3.9); const pair = [];
          for (const dx of [-0.36, 0.36]) pair.push(B.dyn(B.box(0.7, 2.55, 0.06, "metal:#b08a3a", sx + dx, 0.05, -3.76)));
          H.doors.push(pair);
          H.dials.push(live(B, 1.5, 0.95, sx, 3.45, -3.85, dialPaint, { frame: GOLD, init: { label: lab, v: 100 } }));
          for (const k of [0, 1]) B.box(0.12, 4.9, 0.12, "metal:#c9a44a", sx + (k ? 0.95 : -0.95), 0, -3.86);
        }
        B.prop.rug({ x: 0, z: 0, w: 2.4, d: 6, col: "#7a1f2e" }); B.prop.plant({ x: -3.6, z: -3.0 }); B.prop.plant({ x: 3.6, z: -3.0 });
        for (let i = 0; i < 2; i++) B.prop.lamp({ kind: "hang", x: -1.5 + i * 3, y: 5.0, z: -1.0, col: GOLD, cord: 0.8, intensity: 3 });
        B.lamp(0, 4, 2.5, "#ffe6c0", 0.9, 16);
      },
      // the Beresford duplex: tall window over Central Park, sofa, floor lamp
      duplex: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#2f4a5a", floor: "floor:#8a5a34", w: 10, d: 8, h: 4.6, door: false });
        H.view = live(B, 3.4, 2.6, 0, 2.3, -3.93, viewPaint, { frame: "#e8dcc0" });
        for (const sx of [-2.1, 2.1]) B.box(0.7, 3.6, 0.12, "#7a1f2e", sx, 0.4, -3.8);
        const so = B.grp(-2.6, 0, -1.6, 0.4, 1); B.box(2.0, 0.45, 0.8, "#c8a05a", 0, 0, 0, { in: so }); B.box(2.0, 0.6, 0.2, "#c8a05a", 0, 0.45, -0.32, { in: so });
        B.prop.lamp({ kind: "floor", x: 3.2, z: -2.6, col: "#e8d8b0", intensity: 4 }); B.prop.rug({ x: 0, z: -0.8, w: 4, d: 3, col: "#4a6a7a" });
        B.prop.table({ x: 2.2, z: -1.4, w: 0.9, d: 0.6 }); B.prop.plant({ x: -4.2, z: -3.2 });
        B.lamp(0, 3.6, 2.2, "#ffe6c0", 0.7, 14);
      },
      // Columbia lecture hall: chalkboard, lectern, two rows of desks
      columbia: (B) => {
        B.set.room({ style: "library", w: 11, d: 8, h: 4.4, door: false });
        H.chalk = live(B, 3.6, 1.7, 0, 2.6, -3.92, chalkPaint, { frame: "#6a4a30" });
        B.plate(3.4, 0.45, B.textTex("COLUMBIA · 1928", "#1f3f7a", CREAM, 1200, 160), 0, 3.85, -3.9, { d: 0.03 });
        B.box(0.7, 1.1, 0.5, "floor:#6a4630", 1.9, 0, -2.6);
        for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) B.prop.desk({ x: -2.4 + i * 2.4, z: 0.6 + r * 1.6, w: 1.6, col: "floor:#7a5232" });
        for (let i = 0; i < 3; i++) B.prop.lamp({ kind: "hang", x: -3 + i * 3, y: 4.4, z: -0.6, col: "#2f5f3a", cord: 0.7, intensity: 2.6 });
        B.lamp(0, 3.6, 2.6, "#ffe8c8", 0.8, 16);
      },
      // Central Park in the snow, January 1930: a bench, a lamp post, bare trees, the city behind
      park: (B) => {
        B.set.landscape({ kind: "snow", count: 0, mountains: false, seed: 9 });
        B.prop.bench({ x: -0.6, z: -0.4 }); B.prop.lampPost({ x: 1.5, z: -0.8, light: true, intensity: 5 });
        for (let i = 0; i < 9; i++) B.prop.tree({ x: -9 + i * 2.3 + E.hash(i) * 0.8, z: -5 - E.hash(i + 3) * 4, kind: "bare", ry: i });
        for (let i = 0; i < 6; i++) B.facade({ style: "brick", w: 7, x: -18 + i * 7.2, z: -22, seed: 40 + i, floors: 5 + (i % 3) * 2, sign: "" });
        B.prop.fence({ x: 0, z: -2.4, len: 10, col: "#3a3a40" });
      },
      // 1929 brokers' loan desk: brass teller cage, BUY ON MARGIN banner, ledger board, counter
      loans: (B) => {
        B.set.room({ style: "bank", wall: "plaster:#2f6a66", floor: "tiles:#f0e8d4:#1f4a4a", w: 10, d: 8, h: 4.6, door: false });
        B.prop.counter({ x: 0, z: -1.8, w: 5.2, h: 1.1, col: "marble:#e9e2d4", top: "#3a2418" });
        for (let i = 0; i < 11; i++) B.box(0.04, 1.3, 0.04, "metal:#c9a44a", -1.6 + i * 0.4, 1.1, -2.05); B.box(4.2, 0.08, 0.08, "metal:#c9a44a", 0.4, 2.4, -2.05);
        H.banner = live(B, 4.2, 0.62, 0.4, 3.0, -2.05, bannerPaint, { frame: GOLD });
        H.ledger = live(B, 2.4, 1.3, -2.9, 2.3, -3.9, ledgerPaint, { frame: "#3a2418" });
        H.pie = live(B, 1.0, 1.0, 0, 0, 0, piePaint, { frame: "#5a6066" });
        H.stack = B.prop.coinStack({ x: 1.4, y: 1.1, z: -1.7, n: 10, r: 0.16 });
        H.book = B.dyn(B.grp(0, 0, 0, 0, 1)); B.box(1.5, 0.35, 1.05, "#f4efe2", 0, 0, 0, { in: H.book }); B.plate(1.52, 1.07, (() => { const cv = document.createElement("canvas"); cv.width = 760; cv.height = 540; bookPaint(cv.getContext("2d"), 760, 540);
          const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; })(), 0, 0.36, 0, { in: H.book, d: 0.02, rx: -Math.PI / 2 });
        B.plate(1.6, 0.4, B.textTex("LOANS · MARGIN", INK, GOLD, 800, 200), 2.9, 3.4, -3.9, { d: 0.03 });
        for (let i = 0; i < 3; i++) B.prop.lamp({ kind: "hang", x: -3 + i * 3, y: 4.6, z: -0.8, col: "#1f4a4a", cord: 0.8, intensity: 2.8 });
        B.lamp(0, 3.6, 2.4, "#fff0d0", 0.8, 16);
      },
      // cobalt stage: a house tower split into LOAN (red, fixed) and YOURS (green)
      house: (B) => {
        B.set.stage({ floor: "#e8e2f0", back: COBALT });
        B.prop.pedestal({ x: 0, z: -0.8, r: 1.0, h: 0.4 });
        H.loan = B.dyn(B.box(1.4, 1.4, 1.4, "#c8383a", 0, 0.4, -0.8)); B.plate(1.0, 0.36, B.textTex("LOAN", RED, CREAM, 600, 210), 0, 1.1, -0.09, { d: 0.01 });
        H.yours = B.dyn(B.box(1.4, 1.0, 1.4, "#3aa05a", 0, 1.8, -0.8)); H.yoursTag = B.dyn(B.plate(1.0, 0.32, B.textTex("YOURS", GREEN, CREAM, 600, 190), 0, 2.3, -0.09, { d: 0.01 }));
        H.roof = B.dyn(B.grp(0, 2.8, -0.8, 0, 1)); const rf = B.cone(1.25, 0.9, "#6a3a2a", 0, 0, 0, { in: H.roof, seg: 4 }); rf.rotation.y = Math.PI / 4;
        B.box(0.25, 0.5, 0.25, "#8a4a3a", 0.4, 0.2, 0, { in: H.roof });
        B.lamp(0, 5, 3, "#fff6e0", 1.0, 16);
      },
      // small 1934 study: desk, typewriter, lamp, the growing manuscript
      study: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#5a5a3a", floor: "floor:#6a4630", w: 8, d: 7, h: 3.8, windows: [2.2], door: false });
        B.prop.desk({ x: 0, z: -2.2, w: 2.0 }); B.prop.lamp({ kind: "desk", x: -0.7, y: 0.78, z: -2.4, intensity: 4 });
        const tw = B.grp(0.15, 0.78, -2.2, 0, 1); B.box(0.6, 0.16, 0.4, "#2a2a30", 0, 0, 0, { in: tw }); B.box(0.62, 0.08, 0.1, "#3a3a42", 0, 0.2, -0.15, { in: tw }); B.box(0.4, 0.28, 0.02, "#fbf8ee", 0, 0.22, -0.12, { in: tw });
        H.ms = B.dyn(B.box(0.3, 0.3, 0.4, "#fbf8ee", 0.7, 0.78, -2.2)); H.page = live(B, 0.8, 1.05, 0, 0, 0, pagePaint, { frame: "#c8c0a8" });
        B.prop.shelf({ x: -3.2, z: -3.2, w: 1.4, h: 2.4 }); 
        B.lamp(0, 3.0, 1.8, "#ffe0b0", 0.5, 12);
      },
    },
    shots: (() => {
      const tLost = W(0, "lost"), tSeventy0 = W(0, "seventy"), tFund0 = W(0, "fund."),
        tStill = W(1, "still"), tBeat1 = W(1, "beat"), tMarket1 = W(1, "market."),
        tImagine = W(2, "Imagine"), tBen = W(2, "Ben"), tNine = W(2, "nineteen"),
        tTeach = W(3, "teach"), tColumbia = W(3, "Columbia,"), tLive = W(3, "live"), tDuplex = W(3, "duplex"), tPark = W(3, "Park."),
        tThen4 = W(4, "Then"), tCrash = W(4, "crash."), tYou4 = W(4, "You"), tDown4 = W(4, "down"), tPct4 = W(4, "percent."),
        tAn = W(5, "An"), tSays = W(5, "says:"), tSell = W(5, "sell"), tDebts = W(5, "debts."),
        tIgnore = W(6, "ignore"), tHim = W(6, "him."),
        tThirty7 = W(7, "thirty"), tHalf = W(7, "half"), tLeft = W(7, "left."),
        tBy = W(8, "By"), tSeventy8 = W(8, "seventy"), tDollar = W(8, "dollar"), tGone = W(8, "gone."),
        tSo9 = W(9, "So"), tBeat9 = W(9, "beat"), tMuch = W(9, "much?"),
        tYou10 = W(10, "You"), tHouse10 = W(10, "house"), tMortgage = W(10, "mortgage."),
        tFalls = W(11, "falls,"), tLoan11 = W(11, "loan"), tDoesnt = W(11, "doesn't."), tOnly = W(11, "Only"), tShrinks = W(11, "shrinks."),
        tOwed = W(12, "owed"), tMillion = W(12, "million,"), tDebt12 = W(12, "debt"), tNever = W(12, "never"), tFell = W(12, "fell."),
        tSo13 = W(13, "So"), tFour = W(13, "thirty-four,"), tWrite = W(13, "write"), tSecurity = W(13, "Security"), tAnalysis = W(13, "Analysis."),
        tOn = W(14, "On"), tMargin14 = W(14, "margin", 0), tBorrowed = W(14, "borrowed"), tMoney = W(14, "money."), tGave = W(14, "gave"), tNew = W(14, "new"), tMeaning = W(14, "meaning:"),
        tMarginB = W(14, "margin", 1), tSafety = W(14, "safety."),
        tFollow = W(15, "Follow");

      // ---- helpers ----
      const hide = (o) => { o.p.visible = false; };
      const lobby = (f, fund, mkt, shake = 0) => { H.dials[0].draw({ label: "GRAHAM'S FUND", v: fund, big: fund < 40 }); H.dials[1].draw({ label: "THE MARKET", v: mkt, big: mkt < 40 });
        H.doors.forEach((p, j) => p.forEach((d, i) => { d.position.x += Math.sin(f * 1.7 + i + j) * 0.012 * shake; })); };
      const loans = (f, o = {}) => { H.banner.draw({ safe: !!o.safe }); H.ledger.draw(o.led ?? { r1: "1929", v1: "", r2: "", v2: "" });
        if (o.pie !== undefined) { H.pie.p.visible = true; H.pie.p.position.set(0.0, 1.5, -1.6); H.pie.p.rotation.set(-0.75, 0, 0); H.pie.draw({ k: o.pie }); } else hide(H.pie);
        const n = o.coins ?? 10; H.stack.coins.forEach((c, i) => { c.visible = i < n; });
        if (o.book !== undefined) { H.book.visible = true; H.book.position.set(0.25, 1.12 + o.book, -1.6); H.book.rotation.set(0, 0.15, 0); } else H.book.visible = false; };
      const house = (k) => { const yh = Math.max(0.02, 1.0 - 0.75 * k), loanH = 1.4; // the house loses ~22%; the loan block never moves
        H.yours.scale.y = yh; H.yours.position.y = 0.4 + loanH; H.yoursTag.position.y = 0.4 + loanH + yh / 2; H.yoursTag.scale.setScalar(Math.max(0.3, Math.min(1, yh * 1.6)));
        H.roof.position.y = 0.4 + loanH + yh; };
      const study = (f, k, page) => { H.ms.scale.y = 0.2 + 1.8 * k; H.ms.position.y = 0.78 + 0.15 * (0.2 + 1.8 * k) - 0.15;
        if (page) { H.page.p.visible = true; H.page.p.position.set(...page); H.page.p.rotation.set(-0.25, 0, 0); H.page.draw({ k: Math.min(1, k * 1.2) }); } else hide(H.page); };

      const fundV = (f) => f < tLost ? 100 : E.lerp(100, 30, E.easeOut(E.prog(f, tLost, tSeventy0 + 8)));

      return [
        // 0 · frame 0: the fund's elevator dial plunges; the camera drops with the needle
        { set: "lobby", f: 0, light: "interior", cam: CAM.keys([[0, { p: [-1.3, 4.3, 2.6], t: [-1.3, 3.8, -3.8], fov: 40 }], [1, { p: [-0.7, 2.4, 3.4], t: [-1.0, 2.6, -3.8], fov: 44 }]]),
          act: (S, u, f) => { lobby(f, f < tLost ? E.lerp(100, 88, E.prog(f, 0, tLost)) : fundV(f), 100, 1);
            S.fx("speed", { x: -1.3, y: 3.0, z: -3.4, w: 0.6, h: 1.0, dir: "down" }); S.sfx("whoosh", 1);
          } },
        // 1 · seventy percent: insert on the dial, the needle slams to 30
        { set: "lobby", word: [0, "seventy"], lead: 2, light: "interior", steady: true, coc: 11, cam: CAM.fit([-1.3, 3.45, -3.8], { w: 1.8, a0: -4, a1: 3, elev: 2, push: 0.12 }),
          act: (S, u, f) => { lobby(f, fundV(f), 100, 1); S.kick(tSeventy0 + 8, 0.08); S.pop("impact", tSeventy0 + 8, 30, { x: -1.3, y: 2.65, z: -3.5, w: 1.4, h: 0.5, text: "−70%" }); } },
        // 2 · And he still beat the market: whip right, the market's dial falls even further
        { set: "lobby", word: [1, "And"], lead: 2, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0, 2.9, -3.6], { w: 4.0, a0: 4, a1: -3, elev: 3, push: 0.08 }),
          act: (S, u, f) => { lobby(f, 30, E.lerp(100, 26, E.easeOut(E.prog(f, tStill - 6, tBeat1 + 6))), 1); S.kick(tBeat1 + 6, 0.06);
            S.pop("label", tMarket1 - 4, 40, { x: 0, y: 1.6, z: -3.2, w: 2.2, h: 0.36, text: "THE MARKET: −74%", bg: RED, col: CREAM, hold: true }); } },
        // 3 · …the market: Ben between the doors, a dazed half grin
        { set: "lobby", word: [1, "market."], lead: 2, light: "interior", cam: CAM.fit([0, 1.35, -1.6], { w: 2.4, a0: -10, a1: -4, elev: 5, push: 0.1 }),
          act: (S, u, f) => { lobby(f, 30, 26); S.actor("ben", { x: 0, z: -1.6, expr: "relief_open", prop: "shrug", look: 0 }); S.pop("stars", tMarket1 + 6, 24, { x: 0, y: 2.0, z: -1.5, w: 0.7, h: 0.3 }); } },
        // 4 · Imagine you're Ben Graham in 1929: dissolve to the Beresford duplex at night, Ben at the tall window
        { set: "duplex", word: [2, "Imagine"], trans: "dissolve", light: "lamp", cam: CAM.fit([0.4, 1.6, -2.4], { w: 3.6, a0: 14, a1: 6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.view.draw({}); S.actor("ben", { x: 0.9, z: -2.4, expr: "smile", look: -0.4, prop: "chin" });
            S.pop("label", tBen - 2, 70, { x: 0.9, y: 2.35, z: -2.3, w: 1.6, h: 0.34, text: "BEN GRAHAM · 1929", bg: NAVY, col: CREAM, hold: true }); } },
        // 5 · You teach at Columbia: whip to the lecture hall, Ben points at PRICE vs VALUE, students listen
        { set: "columbia", word: [3, "You"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0, 1.6, -1.6], { w: 4.6, a0: -10, a1: -2, elev: 7, push: 0.08 }),
          act: (S, u, f) => { H.chalk.draw({}); S.actor("ben", { x: -1.0, z: -2.6, expr: "grin", prop: "point", look: 0.6 });
            S.actor("stu1", { x: -1.0, z: 0.9, mode: "sit", expr: "smile", look: -0.2 }); S.actor("stu2", { x: 1.2, z: 0.9, mode: "sit", expr: "neutral", look: -0.4 }); } },
        // 6 · and live in a duplex over Central Park: whip back to the duplex, golden, wide with the park view
        { set: "duplex", word: [3, "and"], lead: 2, trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0, 1.9, -2.6], { w: 5.0, a0: -8, a1: 4, elev: 5, push: 0.06 }),
          act: (S, u, f) => { H.view.draw({ gold: true }); S.actor("ben", { x: -0.6, z: -2.2, expr: "laugh", prop: "up", look: 0.2 });
            S.pop("label", tDuplex, 50, { x: 0, y: 3.9, z: -3.6, w: 2.4, h: 0.36, text: "CENTRAL PARK VIEW", bg: GOLD, col: INK, hold: true }); S.pop("sparks", tPark, 20, { x: 0, y: 2.6, z: -3.6, w: 1.6, h: 0.6 }); } },
        // 7 · Then the crash: smash to the loan desk in danger light, banner swings, ledger turns red
        { set: "loans", word: [4, "Then"], trans: "smash", light: "danger", cam: CAM.fit([0, 2.1, -1.8], { w: 4.6, a0: 8, a1: -2, elev: 4, push: 0.1, roll: 0.03 }),
          act: (S, u, f) => { loans(f, { led: { title: "OCTOBER 1929", r1: "STOCKS", v1: "▼▼▼", r2: "", v2: "" } }); H.banner.p.rotation.z = 0.08 * Math.sin(f * 0.5);
            S.actor("clerk", { x: 0.6, z: -2.6, expr: "shock", prop: "fists", look: 0.2 }); S.pop("impact", tCrash, 26, { x: 0, y: 1.9, z: -1.2, w: 1.6, h: 0.6, text: "CRASH!" }); S.kick(tCrash, 0.14); } },
        // 8 · You end the year down twenty percent: insert on the ledger board
        { set: "loans", word: [4, "You"], lead: 2, light: "interior", steady: true, coc: 11, cam: CAM.fit([-2.9, 2.3, -3.8], { w: 2.9, a0: 4, a1: 0, elev: 0, push: 0.08 }),
          act: (S, u, f) => { loans(f, { led: { r1: "1929", v1: f >= tDown4 ? "−20%" : "", r2: "", v2: "" } }); S.pop("burst", tPct4, 14, { x: -2.3, y: 2.4, z: -3.7, w: 0.8, h: 0.4 }); } },
        // 9 · An old man says: flash (January 1930) to snowy Central Park, the old man on the bench, Ben walking by
        { set: "park", word: [5, "An"], trans: "flash", light: "cold", snow: 0.6, cam: CAM.fit([0, 1.3, -0.2], { w: 3.8, a0: 14, a1: 6, elev: 5, push: 0.08 }),
          act: (S, u, f) => { S.snow(0.6); S.actor("dix", { x: -0.6, z: -0.3, mode: "sit", expr: "stern", look: 0.5, prop: "point" });
            const k = E.easeOut(E.prog(f, tAn - 10, tSays)); S.actor("ben", { x: E.lerp(2.6, 1.0, k), z: 0.3, mode: k < 1 ? "stroll" : "stand", phase: f * 0.05, expr: "smile", look: -0.5 });
            S.pop("label", tAn, 50, { x: 0.3, y: 2.6, z: -0.3, w: 1.8, h: 0.34, text: "JANUARY 1930", bg: NAVY, col: CREAM, hold: true }); } },
        // 10 · sell out, pay off your debts: close on the old man, speech bubble
        { set: "park", word: [5, "sell"], lead: 4, light: "cold", coc: 10, cam: CAM.fit([-0.5, 1.15, -0.3], { w: 1.9, a0: 16, a1: 10, elev: 3, push: 0.12 }),
          act: (S, u, f) => { S.snow(0.5); S.actor("dix", { x: -0.6, z: -0.3, mode: "sit", expr: "stern", look: 0.6, prop: "point" });
            S.say("Sell out! Pay your debts!", tSell - 6, 50, { x: -0.1, y: 1.9, z: -0.1, w: 1.1, h: 0.42, tail: "left" }); } },
        // 11 · You ignore him: Ben smiles politely, waves, strolls away through the snow
        { set: "park", word: [6, "You"], lead: 2, light: "cold", cam: CAM.fit([0.6, 1.3, 0.0], { w: 3.0, a0: -14, a1: -6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { S.snow(0.5); const k = E.prog(f, tIgnore, tHim + 30); S.actor("dix", { x: -0.6, z: -0.3, mode: "sit", expr: "pained", look: 0.4 });
            S.actor("ben", { x: E.lerp(1.0, 2.2, k), z: 0.3, mode: k > 0 ? "stroll" : "stand", phase: f * 0.05, expr: "smile_closed", prop: "wave", wave: (f * 0.06) % 1, look: -0.3 });
            S.pop("label", tIgnore, 30, { x: 1.4, y: 2.3, z: 0.3, w: 1.2, h: 0.32, text: "NO, THANKS", bg: GOLD, col: INK, hold: true }); } },
        // 12 · Nineteen thirty takes half of what's left: whip to the loan desk, the ledger turns −50%, half the coin stack vanishes
        { set: "loans", word: [7, "Nineteen"], trans: "whip", dir: 1, light: "storm", cam: CAM.fit([0.8, 1.6, -1.8], { w: 3.0, a0: -10, a1: -4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const gone = f >= tHalf + 4; loans(f, { coins: gone ? 4 : 8, led: { r1: "1930", v1: f >= tHalf ? "−50%" : "", r2: "", v2: "" } });
            S.actor("clerk", { x: -0.3, z: -2.6, expr: "nervous", look: 0.4 }); S.pop("puff", tHalf + 4, 20, { x: 1.4, y: 1.6, z: -1.6, w: 0.8, h: 0.6 });
            S.pop("label", tThirty7 - 2, 40, { x: 1.4, y: 2.15, z: -1.6, w: 1.0, h: 0.32, text: "1930: −50%", bg: RED, col: CREAM, hold: true }); } },
        // 13 · By 1932, seventy cents of every dollar is gone: insert, the silver dollar on the counter loses 70% of its pie
        { set: "loans", word: [8, "By"], trans: "dissolve", light: "interior", steady: true, coc: 12, cam: CAM.fit([0, 1.5, -1.6], { w: 1.5, a0: -4, a1: 3, elev: 30, push: 0.1 }),
          act: (S, u, f) => { const k = E.lerp(1, 0.3, E.ss(E.prog(f, tSeventy8, tGone + 4))); loans(f, { pie: k });
            S.pop("label", tBy, 60, { x: 0, y: 2.1, z: -1.95, w: 0.7, h: 0.2, text: "1932", bg: NAVY, col: CREAM, hold: true }); S.pop("puff", tGone + 2, 18, { x: 0.2, y: 1.25, z: -1.4, w: 0.8, h: 0.5 }); } },
        // 14 · So how does a man who beat the market lose that much?: whip to the lecture hall at night, chalkboard with "?"
        { set: "columbia", word: [9, "So"], trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([-0.4, 1.9, -2.6], { w: 3.8, a0: 10, a1: 4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.chalk.draw({ mode: "why" }); S.actor("ben", { x: -1.4, z: -2.6, expr: "nervous", prop: "chin", look: 0.6 });
            S.pop("question", tMuch, 30, { x: 1.2, y: 1.4, z: -2.4, w: 0.5, h: 0.7 }); S.pop("ring", tBeat9, 20, { x: 0, y: 2.8, z: -3.8, w: 1.6, h: 0.5 }); } },
        // 15 · You see, it's like a house with a big mortgage: push-through into the cobalt stage, the house tower on its pedestal
        { set: "house", word: [10, "You"], trans: "zoom", light: K.backdrop(COBALT, { hemi: 1.5 }), cam: CAM.fit([0.2, 1.6, -0.6], { w: 4.2, a0: -10, a1: 2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { house(0); S.actor("ben", { x: 1.5, z: 0.4, expr: "grin", prop: "point", look: -0.5 });
            S.pop("label", tMortgage - 2, 40, { x: 0, y: 3.95, z: -0.5, w: 1.8, h: 0.36, text: "BIG MORTGAGE", bg: RED, col: CREAM, hold: true }); } },
        // 16 · The house falls, the loan doesn't: the tower sinks, the red LOAN block stays exactly the same
        { set: "house", word: [11, "The"], lead: 2, light: K.backdrop(COBALT, { hemi: 1.5 }), cam: CAM.fit([0, 1.7, -0.6], { w: 3.0, a0: 8, a1: 2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { house(E.ss(E.prog(f, tFalls - 10, tLoan11 + 6))); S.pop("arrow", tFalls - 4, 30, { x: 1.2, y: 2.4, z: -0.4, w: 0.4, h: 0.6, dir: "down" });
            S.pop("label", tDoesnt - 2, 40, { x: 0, y: 1.1, z: 0.05, w: 1.5, h: 0.32, text: "LOAN: SAME", bg: NAVY, col: CREAM, hold: true }); } },
        // 17 · Only your part shrinks: close on the thin green sliver, Ben shocked beside it
        { set: "house", word: [11, "Only"], lead: 2, light: K.backdrop(COBALT, { hemi: 1.5 }), coc: 10, cam: CAM.fit([0.5, 1.7, -0.3], { w: 2.5, a0: -14, a1: -8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { house(1); S.actor("ben", { x: 1.0, z: 0.4, expr: f >= tShrinks ? "shock" : "nervous", prop: "point", look: -0.6 }); S.pop("ring", tShrinks, 20, { x: 0, y: 2.0, z: -0.05, w: 1.2, h: 0.3 });
            S.pop("label", tShrinks, 40, { x: 0, y: 2.6, z: 0.0, w: 1.4, h: 0.32, text: "YOURS: HALVED", bg: GREEN, col: CREAM, hold: true }); } },
        // 18 · You owed about two million: whip to the loan desk, the ledger: STOCKS falling, DEBT $2,000,000 frozen
        { set: "loans", word: [12, "You"], trans: "whip", dir: 1, light: "interior", steady: true, coc: 10, cam: CAM.fit([-2.9, 2.3, -3.8], { w: 2.9, a0: -4, a1: 0, elev: 0, push: 0.06 }),
          act: (S, u, f) => { const tick = Math.floor(E.prog(f, tOwed, tNever) * 4); loans(f, { led: { title: "GRAHAM JOINT ACCOUNT", r1: "STOCKS", v1: ["▼", "▼▼", "▼▼▼", "▼▼▼▼", "▼▼▼▼"][tick], r2: "DEBT", v2: f >= tMillion - 2 ? "$2,000,000" : "" } });
            S.pop("burst", tMillion, 14, { x: -2.3, y: 2.0, z: -3.7, w: 1.0, h: 0.4 }); } },
        // 19 · and that debt never fell: the clerk stamps a padlock on the DEBT line; Ben slumps at the cage
        { set: "loans", word: [12, "and"], lead: 2, light: "interior", cam: CAM.fit([-0.6, 1.5, -1.4], { w: 3.0, a0: 12, a1: 6, elev: 5, push: 0.1 }),
          act: (S, u, f) => { loans(f, { coins: 3, led: { r1: "STOCKS", v1: "▼▼▼▼", r2: "DEBT", v2: "$2,000,000" } });
            S.actor("ben", { x: -1.0, z: -1.1, expr: f >= tFell ? "dazed" : "nervous", prop: f >= tFell ? "shrug" : undefined, look: 0.4 }); S.actor("clerk", { x: 0.6, z: -2.6, expr: "stern", prop: "paper", look: -0.4 });
            S.pop("label", tNever - 2, 40, { x: -0.2, y: 2.15, z: -1.4, w: 1.6, h: 0.34, text: "NEVER FELL", bg: RED, col: CREAM, hold: true }); S.kick(tFell, 0.06); } },
        // 20 · So in 1934: dissolve to the small study, Ben typing, the manuscript grows
        { set: "study", word: [13, "So"], trans: "dissolve", light: "lamp", cam: CAM.fit([0.2, 1.25, -2.0], { w: 2.6, a0: -14, a1: -6, elev: 8, push: 0.1 }),
          act: (S, u, f) => { study(f, E.prog(f, tSo13, tSecurity)); S.actor("ben", { x: -0.3, z: -2.85, expr: "stern", prop: "paper", look: 0.2 });
            S.pop("label", tFour - 4, 50, { x: 0.2, y: 2.25, z: -2.2, w: 0.9, h: 0.34, text: "1934", bg: GOLD, col: INK, hold: true }); S.pop("page", tWrite, 30, { x: 0.6, y: 1.6, z: -2.0, w: 0.4, h: 0.5 }); } },
        // 21 · you write Security Analysis: insert, the finished page with MARGIN OF SAFETY, then the book
        { set: "study", word: [13, "Security"], lead: 4, light: "lamp", steady: true, coc: 12, cam: CAM.fit([0, 1.72, -1.0], { w: 1.3, a0: -3, a1: 3, elev: 3, push: 0.1 }),
          act: (S, u, f) => { study(f, 1, [0, 1.72, -1.0]); S.pop("sparks", tAnalysis, 20, { x: 0, y: 1.2, z: -1.15, w: 0.8, h: 0.3 }); } },
        // 22 · On Wall Street, margin meant borrowed money: whip to the golden loan desk, the clerk under BUY ON MARGIN
        { set: "loans", word: [14, "On"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0.5, 2.1, -2.2], { w: 3.2, a0: 8, a1: 2, elev: 4, push: 0.08 }),
          act: (S, u, f) => { loans(f, { led: { title: "WALL STREET", r1: "MARGIN =", v1: "", r2: "BORROWED $", v2: "" } }); S.actor("clerk", { x: 0.4, z: -2.6, expr: "grin", prop: "up", look: 0.1 });
            S.say("Buy on margin!", tMargin14 - 4, 44, { x: 1.4, y: 2.05, z: -2.0, w: 1.3, h: 0.46, tail: "left" }); S.pop("ring", tBorrowed, 20, { x: 0, y: 3.0, z: -1.95, w: 2.6, h: 0.6 }); } },
        // 23 · You gave it a new meaning: Ben walks in carrying the thick book, the banner shivers
        { set: "loans", word: [14, "You"], lead: 2, light: "golden", cam: CAM.fit([-0.6, 1.45, -1.0], { w: 3.0, a0: -12, a1: -6, elev: 5, push: 0.1 }),
          act: (S, u, f) => { loans(f); const k = E.easeOut(E.prog(f, tGave - 16, tNew)); S.actor("ben", { x: E.lerp(-2.4, -0.9, k), z: -0.8, mode: k < 1 ? "stroll" : "stand", phase: f * 0.05, expr: "grin", prop: "hold", look: 0.4 });
            S.actor("clerk", { x: 0.6, z: -2.6, expr: "shock", look: -0.5 }); S.pop("label", tNew - 2, 30, { x: -0.9, y: 2.3, z: -0.8, w: 1.4, h: 0.32, text: "NEW MEANING", bg: GOLD, col: INK, hold: true }); } },
        // 24 · margin of safety (finale): the giant book slams onto the counter, the banner flips to MARGIN OF SAFETY
        { set: "loans", word: [14, "margin", 1], lead: 3, light: "golden", cam: CAM.fit([0.1, 2.1, -1.8], { w: 3.7, a0: -4, a1: 3, elev: 6, push: 0.06 }),
          act: (S, u, f) => { const k = E.easeIn(E.prog(f, tMarginB - 4, tSafety)); const hit = f >= tSafety; loans(f, { book: E.lerp(3.2, 0, k), safe: hit });
            S.actor("clerk", { x: 1.2, z: -2.6, expr: hit ? "dazed" : "shock", prop: hit ? "shrug" : undefined, look: -0.4 }); S.actor("ben", { x: -0.95, z: -1.0, expr: hit ? "laugh" : "grin", prop: hit ? "fists" : undefined, look: 0.3 });
            S.kick(tSafety, 0.24); S.pop("puff", tSafety, 24, { x: -0.2, y: 1.3, z: -1.4, w: 2.2, h: 0.8 }); S.pop("impact", tSafety, 30, { x: 0.1, y: 2.0, z: -1.3, w: 2.2, h: 0.7, text: "SAFETY!" }); } },
        // 25 · Follow…: calm golden duplex, Ben low in frame, pleased, pointing up at the card
        { set: "duplex", word: [15, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.6, 1.95, -1.2], { w: 2.6, a0: -6, a1: -8, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.view.draw({ gold: true }); S.actor("ben", { x: 0.6, z: -1.2, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
