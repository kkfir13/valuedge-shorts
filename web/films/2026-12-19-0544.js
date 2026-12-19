// "The Top Rung" — Samuel Insull's Chicago utility pyramid. Insull ran Chicago's power and sold shares of his companies to his
// own customers and employees; Insull Utility Investments (top of the pyramid) opened in 1929 at $30 a share and rose to $147;
// his throne-shaped Civic Opera House opened on 4 Nov 1929, six days after the crash; the empire went into receivership in April
// 1932 and investors lost an estimated $750-800 million, while the operating utilities kept running. The structure was layers
// of holding companies, each owning the next, financed mostly with borrowed money, so lenders were paid first.
// Sources: American Heritage, encyclopedia.com (Insull trial 1934), Lyric Opera of Chicago, Wikipedia, TIME archive (1932, 1938),
// PBS (Harold Platt interview), Novel Investor, EBSCO.
// Invented for illustration: Hazel (you, a customer-shareholder), the salesman, the bankers, the guest, every set, sign, gauge,
// ladder and prop. Insull is a generic cartoon executive in a top hat, not a likeness.
// Worlds: a 1929 Chicago night street under power lines (lamps popping on as a spark races down the wire); Hazel's front porch
// with its electric meter; her 1920s parlour with a giant share-price gauge (golden, then storm); the throne-shaped opera house
// at sunset; a golden back yard with a ladder on a ladder on a ladder; a crimson stage where companies are stacked on companies.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a3a", GREEN = "#2f8a4a", NAVY = "#1c2a52", CRIMSON = "#6a1f2a";
  const AH = 1.62;

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;
  const glowM = (B, c) => new B.THREE.MeshBasicMaterial({ color: c, fog: false });

  // ---- painters ----
  const certPaint = (c, w, h, q) => { c.fillStyle = q.bg ?? "#f4ecd2"; c.fillRect(0, 0, w, h); c.strokeStyle = q.edge ?? "#2f7a4a"; c.lineWidth = h * 0.07; c.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h - h * 0.1);
    c.lineWidth = h * 0.015; c.strokeRect(h * 0.14, h * 0.14, w - h * 0.28, h - h * 0.28); ctr(c); c.fillStyle = "#1f4a32";
    c.font = font(h, 0.13, true); c.fillText("INSULL UTILITY", w / 2, h * 0.33); c.fillText("INVESTMENTS", w / 2, h * 0.48);
    c.font = font(h, 0.1, true); c.fillText("ONE SHARE · 1929", w / 2, h * 0.68);
    if (q.void) { c.save(); c.translate(w / 2, h / 2); c.rotate(-0.25); c.strokeStyle = RED; c.lineWidth = h * 0.04; c.strokeRect(-w * 0.36, -h * 0.17, w * 0.72, h * 0.34); c.fillStyle = RED; c.font = font(h, 0.2); c.fillText("WORTHLESS", 0, h * 0.01); c.restore(); } };
  const gaugePaint = (c, w, h, q) => { const v = q.v ?? 30; c.fillStyle = "#3a2a1c"; c.fillRect(0, 0, w, h); const cx = w / 2, cy = h * 0.56, r = w * 0.4;
    c.fillStyle = "#f6efdc"; c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill(); c.strokeStyle = "#c9a44a"; c.lineWidth = w * 0.03; c.stroke(); ctr(c);
    const ang = (val) => Math.PI * (0.8 + 1.4 * (val / 150));
    c.strokeStyle = "#3a2a1c"; c.lineWidth = w * 0.008; c.fillStyle = "#3a2a1c"; c.font = font(w, 0.055);
    for (let t = 0; t <= 150; t += 30) { const a = ang(t); c.beginPath(); c.moveTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86); c.lineTo(cx + Math.cos(a) * r * 0.97, cy + Math.sin(a) * r * 0.97); c.stroke();
      c.fillText(String(t), cx + Math.cos(a) * r * 0.7, cy + Math.sin(a) * r * 0.7); }
    c.fillStyle = "#c9a44a"; c.font = font(w, 0.07, true); c.fillText("PRICE PER SHARE", cx, h * 0.08);
    const a = ang(v); c.strokeStyle = v < 5 ? RED : "#b02a2a"; c.lineWidth = w * 0.025; c.lineCap = "round"; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * r * 0.8, cy + Math.sin(a) * r * 0.8); c.stroke();
    c.fillStyle = "#3a2a1c"; c.beginPath(); c.arc(cx, cy, w * 0.035, 0, Math.PI * 2); c.fill();
    c.fillStyle = v >= 140 ? GREEN : v < 5 ? RED : "#3a2a1c"; c.font = font(w, 0.12); c.fillText("$" + Math.round(v), cx, cy + r * 0.48); };
  const meterPaint = (c, w, h, q) => { c.fillStyle = "#e8e4da"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = font(h, 0.16); c.fillText("ELECTRIC", w / 2, h * 0.18);
    for (let i = 0; i < 4; i++) { const x = w * (0.2 + i * 0.2), y = h * 0.55, r = w * 0.085; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
      const a = (q.t ?? 0) * (i % 2 ? -1 : 1) * (1 + i) + i; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.85); c.stroke(); } };
  const tierPaint = (c, w, h, q) => { c.fillStyle = q.bg ?? NAVY; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = q.col ?? CREAM; const t = q.t ?? "";
    c.font = font(h, Math.min(0.5, (1.5 * w / h) / Math.max(5, t.length))); c.fillText(t, w / 2, h * 0.54); };

  // a wooden ladder: group with its origin at the foot, 3 m tall
  const ladder = (B, parent, x, y, z) => { const g = B.dyn(B.grp(x, y, z, 0, 1, parent)); for (const sx of [-0.3, 0.3]) B.box(0.08, 3.0, 0.08, "#b8844a", sx, 0, 0, { in: g });
    for (let i = 0; i < 8; i++) B.box(0.62, 0.05, 0.06, "#c8945a", 0, 0.3 + i * 0.36, 0, { in: g }); return g; };

  return {
    cast: {
      hazel: { jacket: "#3f7a8a", dress: "#d86a5a", pants: "#3b3f52", boots: "#3a2418", hat: "hair", hair: "#8a4a24", skin: "#f2c8a0", buttons: CREAM },
      insull: { jacket: "#22222c", pants: "#22222c", boots: "#0e0c12", hat: "tophat", skin: "#f0c8a8", moustache: "#d8d4cc", buttons: GOLD, build: "stout" },
      salesman: { jacket: "#8a6a3a", pants: "#4a3a2a", boots: "#2a1a14", hat: "cap", cap: "#3a5a8a", capColor: "#3a5a8a", skin: "#c98a5c", buttons: CREAM },
      banker: { jacket: "#3a3a48", pants: "#2a2a34", boots: "#0e0c12", hat: "bowler", skin: "#e8b890", moustache: "#3a2a1a", buttons: GOLD },
      guest: { jacket: "#1a1a22", dress: "#b03a5a", pants: "#1a1a22", boots: "#1a1414", hat: "hair", hair: "#2a1a14", skin: "#d8a070" },
    },
    sets: {
      // 1929 Chicago night street: lit shop fronts, power poles with two wires on the left, lamp posts on the right, a switch box
      night: (B) => {
        B.set.street({ style: ["brick", "shop"], lit: true, signs: ["HOTEL", "RADIO", "DRUGS", "CIGARS", "DINER", "THEATRE", "BANK", "SHOES", "NEWS", "TAILOR"], seed: 29, length: 70 });
        for (const z of [8, 0, -8, -16, -24, -32]) { B.cyl(0.11, 0.14, 6, "#4a3424", -4.0, 0, z); B.box(1.2, 0.1, 0.1, "#4a3424", -4.0, 5.55, z); for (const sx of [-0.5, 0.5]) B.cyl(0.04, 0.05, 0.14, "#d8e8f0", -4.0 + sx, 5.65, z); }
        for (const x of [-4.5, -3.5]) B.box(0.03, 0.03, 72, "#14141a", x, 5.76, 0);
        H.spark = B.dyn(B.ball(0.14, glowM(B, "#fff6b0"), -3.5, 5.8, -30, { cast: false }));
        H.lamps = [6, -2, -10, -18, -26].map((z) => { B.cyl(0.06, 0.09, 3.4, "#2a2d36", 4.0, 0, z); B.box(0.36, 0.08, 0.36, "#2a2d36", 4.0, 3.75, z); B.ball(0.17, "#4a4a52", 4.0, 3.55, z);
          const on = B.dyn(B.ball(0.19, glowM(B, "#ffe8a8"), 4.0, 3.55, z, { cast: false })); return { z, on }; });
        // the switch box on the pole at z = 0
        B.box(0.55, 0.85, 0.22, "metal:#5a626a", -3.72, 1.2, 0.18); B.plate(0.4, 0.14, B.textTex("POWER", "#c9a44a", INK, 512, 180), -3.72, 1.92, 0.3, { d: 0.02 });
        H.lever = B.dyn(B.grp(-3.72, 1.62, 0.32, 0, 1)); B.cyl(0.03, 0.03, 0.45, "#c8ccd2", 0, 0, 0, { in: H.lever }); B.ball(0.07, RED, 0, 0.47, 0, { in: H.lever });
        H.cert = live(B, 0.62, 0.42, 3.05, 0.95, -0.95, certPaint, { frame: "#c9a44a" });
        B.lamp(4.0, 3.4, -2, "#ffe0a0", 5, 10); B.lamp(4.0, 3.4, 6, "#ffe0a0", 5, 10); B.lamp(-2, 5, 2, "#c8d8ff", 2, 16);
      },
      // Hazel's front porch: a victorian house, the electric meter by the door, a garden path and fence
      porch: (B) => {
        B.ground("grass", 300, 300, { tile: 8 }); B.box(1.4, 0.03, 8, "concrete:#d8d0c0", 0, 0, 4.5);
        B.facade({ style: "victorian", w: 8, z: -1, seed: 4, col: "#e8d8a0" });
        B.box(0.9, 0.12, 0.6, "#d8d0c0", 0, 0, 0.95);
        B.box(0.5, 0.62, 0.22, "#8a8f96", -1.75, 1.25, -0.88); H.meter = live(B, 0.4, 0.3, -1.75, 1.6, -0.76, meterPaint, { frame: "#5a5e66" });
        for (const x of [-4, -2.5, 2.5, 4]) { B.box(0.08, 0.9, 0.08, CREAM, x, 0, 3.2); } for (const sx of [-1, 1]) B.box(2.4, 0.06, 0.05, CREAM, sx * 3.25, 0.7, 3.2);
        B.prop.tree({ x: -5.5, z: 1.5, kind: "oak" }); B.prop.bush({ x: 3.5, z: 0.6 }); B.prop.bush({ x: -3.2, z: 0.6 });
        H.pcert = live(B, 0.5, 0.34, 0.75, 1.15, 1.35, certPaint, { frame: "#c9a44a" });
        B.lamp(0, 3, 3, "#fff0d8", 0.6, 14);
      },
      // 1920s parlour: green wallpaper, the giant share-price gauge, a radio cabinet, a floor lamp, an armchair, a framed picture
      parlor: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#4a6a5a", floor: "floor:#8a5a3a", w: 8, d: 6, h: 3.6, windows: [2.5], door: false });
        H.gauge = live(B, 1.5, 1.5, -0.7, 1.95, -2.92, gaugePaint, { frame: "#8a6a3a", init: { v: 30 } });
        B.box(0.9, 1.1, 0.5, "planks:#6a4024", 1.2, 0, -2.6); B.plate(0.6, 0.45, "#c8a878", 1.2, 0.7, -2.34, { d: 0.02 }); B.ball(0.05, GOLD, 1.05, 0.35, -2.33); B.ball(0.05, GOLD, 1.35, 0.35, -2.33);
        B.prop.lamp({ kind: "floor", x: -2.6, z: -2.2 }); B.prop.chair({ x: 2.6, z: -1.5, ry: -0.6 }); B.prop.rug({ x: 0, z: -0.6, w: 3.2, d: 2.2, col: "#8a2a3a" });
        H.frame = B.dyn(B.plate(0.7, 0.55, B.textTex("HOME", "#e8d8b0", "#5a3a24", 512, 400), 1.2, 2.25, -2.94, { d: 0.04, edge: "#c9a44a" }));
        H.cash = live(B, 0.5, 0.34, -1.55, 1.15, -0.95, certPaint, { frame: "#c9a44a" });
        B.lamp(0, 3, 1.5, "#ffe8c8", 1.0, 12); B.lamp(-2.6, 1.7, -2.0, "#ffd890", 2.5, 6);
      },
      // the throne-shaped opera house at sunset: a tall central tower (the chair back), two lower wings (the arms), red carpet
      opera: (B) => {
        B.ground("concrete:#c8bca8", 400, 400, { tile: 6 });
        const ST = "concrete:#d8cdb6";
        B.box(9, 26, 6, ST, 0, 0, -13); B.box(9.4, 0.8, 6.4, "#c9b48a", 0, 26, -13);
        B.box(4.6, 13, 14, ST, -7, 0, -7); B.box(4.6, 13, 14, ST, 7, 0, -7); for (const sx of [-7, 7]) B.box(5, 0.6, 14.4, "#c9b48a", sx, 13, -7);
        B.box(9, 6.5, 7, ST, 0, 0, -6.5);
        for (let r = 0; r < 12; r++) for (let c = 0; c < 5; c++) B.plate(0.8, 1.0, B.P.windowTex(E.hash(r * 9 + c) > 0.35), -3.2 + c * 1.6, 8.2 + r * 1.45, -9.97, { d: 0.04 });
        for (const sx of [-7, 7]) for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) B.plate(0.8, 1.0, B.P.windowTex(E.hash(r * 5 + c + sx) > 0.4), sx - 0.9 + c * 1.8, 2.2 + r * 1.7, 0.02, { d: 0.04 });
        for (let i = 0; i < 6; i++) B.cyl(0.25, 0.28, 5.2, "#efe6d2", -3.6 + i * 1.44, 0, -2.8);
        B.box(9.2, 0.6, 1.2, "#e8dcc4", 0, 5.2, -2.8);
        B.prop.bulbSign({ x: 0, y: 5.85, z: -2.15, text: "CIVIC OPERA · AIDA", w: 5.2, h: 0.75 });
        B.box(2.4, 0.03, 9, "#b02a2a", 0, 0, 1.5); for (let i = 0; i < 3; i++) B.box(9, 0.18, 0.5, "#e8dcc4", 0, i * 0.18, -2.2 - i * 0.5);
        for (const sx of [-3.4, 3.4]) B.prop.lampPost({ x: sx, z: 3.0 });
        B.lamp(0, 4, 2, "#ffd8a0", 3, 14);
      },
      // golden back yard: meadow, the house side, a fence, the three stacked ladders
      yard: (B) => {
        B.set.landscape({ kind: "meadow", seed: 12, clear: 9, count: 18 });
        B.facade({ style: "victorian", w: 7, x: -7.5, z: -7, ry: 0.5, seed: 7, col: "#a8c8d8" });
        B.prop.fence({ x: -2, z: -6, len: 12 });
        H.L1 = ladder(B, B.G, 0.8, 0, -1.6); H.L2 = ladder(B, H.L1, 0, 3, 0); H.L3 = ladder(B, H.L2, 0, 3, 0);
        B.prop.bush({ x: 3.2, z: -2.6 }); B.prop.tree({ x: 5.5, z: -5, kind: "oak" });
        B.cyl(0.35, 0.3, 0.4, "#8a8f96", -1.6, 0, -0.4); // a paint bucket
      },
      // crimson stage: four tiers of companies stacked on companies, bulbs on the bottom tier, loan bags at each ledge
      pyramid: (B) => {
        B.set.stage({ floor: "#3a1418", back: CRIMSON });
        const tiers = [[3.2, 1.3, "POWER PLANTS", "#2f5a8a", CREAM], [2.5, 1.1, "HOLDING CO.", "#4a3a6a", CREAM], [1.9, 1.0, "HOLDING CO.", "#4a3a6a", CREAM], [1.3, 0.9, "YOUR SHARES", GOLD, INK]];
        let y = 0; H.tiers = tiers.map(([w, h, t, bg, col], i) => { const g = B.dyn(B.grp(0, y, -1.5, 0, 1)); B.box(w, h, 2.2, "panel:" + (i ? "#5a3a2a" : "#3a4a5a"), 0, 0, 0, { in: g });
          live(B, w * 0.92, h * 0.6, 0, h * 0.5, 1.115, tierPaint, { in: g, frame: "#c9a44a", init: { t, bg, col } });
          const r = { g, y0: y, h, w }; y += h; return r; });
        H.bulbs = []; for (let i = 0; i < 6; i++) H.bulbs.push(B.dyn(B.ball(0.07, glowM(B, "#ffe9a0"), -1.25 + i * 0.5, 1.14, -0.38, { cast: false })));
        H.bags = [1, 2, 3].map((i) => { const t = H.tiers[i], g = B.dyn(B.grp(t.w / 2 + 0.2, t.y0, -0.6, 0, 1)); B.ball(0.2, "#c8a46a", 0, 0.2, 0, { in: g, sy: 1.1 }); B.cyl(0.05, 0.09, 0.12, "#a8844a", 0, 0.4, 0, { in: g });
          B.plate(0.36, 0.14, B.textTex("LOAN", CREAM, RED, 512, 200), 0, 0.22, 0.21, { in: g, d: 0.02 }); return g; });
        B.lamp(0, 6, 4, "#ffe0d0", 1.0, 22); B.lamp(-3, 2, 2, "#ffd890", 2, 8);
      },
    },
    shots: (() => {
      const tShares0 = W(0, "shares"), tStill = W(0, "still"), tWorth = W(0, "worthless"), tPaper = W(0, "paper."),
        tChicago = W(1, "Chicago,"), tTwenty = W(1, "twenty-nine."), tSamuel = W(1, "Samuel"), tInsull1 = W(1, "Insull"), tPower1 = W(1, "power."),
        tSells = W(2, "sells"), tCust = W(2, "customers."), tLike = W(2, "Like"), tYou2 = W(2, "you."),
        tThirty = W(3, "thirty"), tOne3 = W(3, "one"), tForty = W(3, "forty-seven."),
        tCrash = W(4, "crash,"), tOpens = W(4, "opens"), tThrone = W(4, "throne-shaped"), tHouse = W(4, "house."),
        tThirtyTwo = W(5, "thirty-two"), tCollapses = W(5, "collapses."), tInvestors = W(5, "Investors"), tSeven = W(5, "seven"), tDollars5 = W(5, "dollars."),
        tPower6 = W(6, "power"), tHumming = W(6, "humming."), tSo = W(6, "So"), tHow = W(6, "how"), tLose = W(6, "lose?"),
        tSee = W(7, "see,"), tLad1 = W(7, "ladder"), tLad2 = W(7, "ladder", 1), tLad3 = W(7, "ladder", 2),
        tBottom8 = W(8, "bottom"), tWobbles = W(8, "wobbles"), tInch = W(8, "inch."), tTop8 = W(8, "top"), tSwings = W(8, "swings"), tYard = W(8, "yard."),
        tStacked = W(9, "stacked"), tComp1 = W(9, "companies"), tOn9 = W(9, "on"), tComp2 = W(9, "companies", 1), tMostly = W(9, "mostly"), tBorrowed = W(9, "borrowed"), tMoney = W(9, "money."),
        tPower10 = W(10, "power"), tBottom10 = W(10, "bottom."), tYou10 = W(10, "You"), tTop10 = W(10, "top."),
        tShook = W(11, "shook,"), tLenders = W(11, "lenders"), tPaid11 = W(11, "paid"), tFirst = W(11, "first."),
        tEveryone = W(12, "Everyone"), tBelow = W(12, "below"), tPaid12 = W(12, "paid."), tYou12 = W(12, "You", 1), tTopR = W(12, "top"), tRung = W(12, "rung."),
        tWould = W(13, "Would");

      // ---- helpers ----
      const NL = K.light("night", { hemi: 1.25 });
      const sparkZ = (f) => -30 + 36 * E.easeOut(E.prog(f, 0, 64));
      const street = (f, o = {}) => { const sz = o.sz ?? 99; H.lamps.forEach((l) => { l.on.visible = o.all || sz > l.z - 0.5; }); H.spark.position.z = o.sparkZ ?? -60; H.spark.visible = o.sparkZ != null;
        H.cert.p.visible = !!o.cert; H.cert.draw({ void: !!o.void }); };
      const gauge = (v) => H.gauge.draw({ v });
      const PS = K.backdrop(CRIMSON, { hemi: 1.3 });
      // tiers drop in one by one: k[i] in 0..1
      const tiers = (ks, shake = 0, f = 0) => { let ang = 0; H.tiers.forEach((t, i) => { const k = ks[i] ?? 1; t.g.visible = k > 0.001; t.g.position.y = t.y0 + 4 * (1 - E.easeIn(Math.min(1, k)));
        ang += shake * 0.012 * (i + 1) * Math.sin(f * 0.9 + i); t.g.rotation.z = ang; t.g.position.x = -Math.sin(ang) * t.y0; }); };
      const topY = () => H.tiers[3].y0 + H.tiers[3].h;
      // ladders: a1,a2,a3 rotations (radians); returns the world position of the top of the stack
      const ladders = (n, a1 = 0, a2 = 0, a3 = 0) => { H.L2.visible = n >= 2; H.L3.visible = n >= 3; H.L1.rotation.z = a1; H.L2.rotation.z = a2; H.L3.rotation.z = a3;
        const t1 = a1, t2 = a1 + a2, t3 = t2 + a3; return { x: 0.8 - 3 * (Math.sin(t1) + Math.sin(t2) + Math.sin(t3)), y: 3 * (Math.cos(t1) + Math.cos(t2) + Math.cos(t3)), ang: t3 }; };

      return [
        // 0 · frame 0: a spark races down the power line toward camera, street lamps pop on as it passes; hook title
        { set: "night", f: 0, light: NL, steady: true,
          cam: (u, lf, f) => { const z = sparkZ(f); return { p: [-0.6, 4.4, z + 7.5], t: [-3.0, 4.6, z - 3], fov: 46 }; },
          act: (S, u, f) => { const z = sparkZ(f); street(f, { sz: z, sparkZ: z }); H.spark.position.z = z; S.fx("glow", { x: -3.5, y: 5.8, z, w: 0.9, h: 0.9 });
            S.sfx("whoosh", 1); H.lamps.forEach((l, i) => { let ft = 0; while (ft < 80 && sparkZ(ft) <= l.z - 0.5) ft++; if (l.z > -30) S.pop("sparks", Math.max(1, ft), 12, { x: 4.0, y: 3.55, z: l.z, w: 0.7, h: 0.7, sfx: i === 1 }); });
            S.pop("label", 0, 66, { x: -1.75, y: 5.75, z: z + 2.2, w: 2.6, h: 0.56, text: "LIGHTS ON. SHARES GONE.", bg: GOLD, col: INK, hold: true }); } },
        // 1 · Your shares still turned to worthless paper: Hazel under a lamp, her share certificate gets WORTHLESS stamped, paper bits
        { set: "night", word: [0, "still"], lead: 2, light: NL, cam: CAM.fit([3.0, 1.35, -1.1], { w: 2.2, a0: -14, a1: -6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { street(f, { all: true, cert: true, void: f >= tWorth + 4 }); S.actor("hazel", { x: 3.0, z: -1.3, expr: f >= tWorth + 4 ? "shock" : "smile", prop: "hold", look: 0.2 });
            S.kick(tWorth + 4, 0.08); S.pop("impact", tWorth + 4, 18, { x: 3.55, y: 0.75, z: -0.8, w: 0.7, h: 0.28, text: "STAMP!" });
            S.pop("paper", tPaper, 30, { x: 3.2, y: 1.6, z: -0.8, w: 1.3, h: 1.0 }); } },
        // 2 · Chicago, 1929: whip, crane high above the lit street, power lines running into the distance
        { set: "night", word: [1, "Chicago,"], trans: "whip", dir: 1, light: NL, coc: 1, cam: CAM.keys([[0, { p: [1.5, 9.5, 14], t: [0, 2, -20], fov: 46 }], [1, { p: [0.5, 11, 11], t: [0, 2, -22], fov: 44 }]]),
          act: (S, u, f) => { street(f, { all: true }); S.pop("label", tChicago + 6, 70, { x: 0, y: 7.2, z: 2, w: 3.6, h: 0.8, text: "CHICAGO · 1929", bg: NAVY, col: CREAM, hold: true }); } },
        // 3 · Samuel Insull runs the city's power: Insull at the POWER switch box throws the lever; the street flares
        { set: "night", word: [1, "Samuel"], lead: 2, light: (u) => K.mixLight(NL, K.light("night", { hemi: 1.7, sunI: 1.6 }), E.ss(E.prog(u, 0.6, 0.8))), cam: CAM.fit([-3.4, 1.5, 0.6], { w: 2.4, a0: 16, a1: 8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { street(f, { all: true }); const k = E.ss(E.prog(f, tPower1 - 8, tPower1)); H.lever.rotation.x = -0.9 + 1.8 * k;
            S.actor("insull", { x: -3.0, z: 0.75, expr: f >= tPower1 ? "grin" : "smile", prop: "point", look: -0.5 });
            S.pop("label", tInsull1, 46, { x: -3.1, y: 2.45, z: 1.0, w: 1.7, h: 0.32, text: "SAMUEL INSULL", bg: NAVY, col: CREAM, hold: true });
            S.pop("zap", tPower1, 18, { x: -3.72, y: 1.9, z: 0.5, w: 0.7, h: 0.7 }); S.pop("sparks", tPower1 + 2, 16, { x: -3.72, y: 2.0, z: 0.5, w: 1.0, h: 1.0, sfx: false }); } },
        // 4 · He sells shares to his customers: dissolve to Hazel's porch; a salesman offers her a share certificate
        { set: "porch", word: [2, "He"], trans: "dissolve", light: "golden", cam: CAM.fit([0.35, 1.3, 0.3], { w: 3.0, a0: -16, a1: -8, elev: 5, push: 0.08 }),
          act: (S, u, f) => { H.meter.draw({ t: f * 0.08 }); S.actor("hazel", { x: -0.3, y: 0.12, z: -0.4, expr: "smile", look: 0.5 }); S.actor("salesman", { x: 0.95, z: 1.15, expr: "grin", prop: "hold", look: -0.5 });
            H.pcert.p.position.set(0.85, 1.15, 1.5); S.say("Shares, ma'am?", tSells - 2, 48, { x: 0.55, y: 2.35, z: 1.2, w: 1.3, h: 0.44, tail: "right" });
            S.pop("ring", tCust, 20, { x: -1.75, y: 1.6, z: -0.7, w: 0.7, h: 0.6 }); } },
        // 5 · Like you.: push in on Hazel taking the certificate, delighted; label HAZEL (YOU)
        { set: "porch", word: [2, "Like"], lead: 2, light: "golden", cam: CAM.fit([-0.3, 1.45, -0.3], { w: 1.6, a0: -6, a1: -12, elev: 2, push: 0.12 }),
          act: (S, u, f) => { H.meter.draw({ t: f * 0.08 }); S.actor("hazel", { x: -0.3, y: 0.12, z: -0.4, expr: "grin", prop: "hold", look: 0.1 }); H.pcert.p.position.set(-0.3, 1.2, -0.02);
            S.pop("label", tLike, 34, { x: -0.3, y: 2.25, z: -0.3, w: 1.2, h: 0.28, text: "HAZEL (YOU)", bg: NAVY, col: CREAM, hold: true }); S.pop("stars", tYou2, 18, { x: -0.75, y: 1.75, z: -0.2, w: 0.5, h: 0.35 }); } },
        // 6 · His top company's shares leap from thirty dollars: whip to the parlour, the giant gauge starts at $30 and climbs
        { set: "parlor", word: [3, "His"], trans: "whip", dir: -1, light: "interior", cam: CAM.fit([-0.4, 1.6, -1.6], { w: 3.2, a0: 10, a1: 4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { gauge(30 + 40 * E.ss(E.prog(f, tThirty + 6, tOne3))); H.cash.p.visible = false; S.actor("hazel", { x: 0.65, z: -1.6, expr: "smile", prop: "point", look: -0.6 });
            S.pop("label", tThirty - 2, 30, { x: -0.7, y: 3.0, z: -2.6, w: 0.9, h: 0.34, text: "$30", bg: CREAM, col: INK, hold: true }); } },
        // 7 · to one forty-seven: insert on the gauge, the needle races to $147; sparks, arrow up, Hazel cheers
        { set: "parlor", word: [3, "one"], lead: 6, light: "interior", coc: 10, cam: CAM.fit([-0.4, 1.85, -2.4], { w: 2.1, a0: 6, a1: 0, elev: 2, push: 0.12 }),
          act: (S, u, f) => { gauge(70 + 77 * E.back(E.prog(f, tOne3 - 4, tForty + 6))); H.cash.p.visible = false; S.actor("hazel", { x: 0.55, z: -1.95, expr: "laugh", prop: "up", look: -0.4 });
            S.pop("sparks", tForty + 6, 20, { x: -0.7, y: 2.2, z: -2.7, w: 1.6, h: 1.4 }); S.pop("arrow", tForty, 30, { x: -1.7, y: 1.9, z: -2.6, w: 0.3, h: 0.7, dir: "up" });
            S.pop("word", tForty + 6, 30, { x: -0.7, y: 3.05, z: -2.5, w: 1.1, h: 0.45, text: "$147!", col: "#4fd18b" }); } },
        // 8 · Six days after the crash: whip to the opera house at sunset; NOV 4, 1929 and 6 DAYS AFTER THE CRASH
        { set: "opera", word: [4, "Six"], trans: "whip", dir: 1, light: "sunset", cam: CAM.fit([0, 11, -7], { h: 30, a0: -12, a1: -4, elev: 4, push: 0.06 }),
          act: (S, u, f) => { S.pop("label", W(4, "Six") + 2, 44, { x: 0, y: 21, z: -2, w: 9, h: 1.7, text: "6 DAYS AFTER THE CRASH", bg: RED, col: CREAM, hold: true });
            S.pop("label", tCrash + 4, 40, { x: 0, y: 2.6, z: 4, w: 6, h: 1.3, text: "NOV 4, 1929", bg: GOLD, col: INK, hold: true }); } },
        // 9 · he opens a throne-shaped opera house: tilt up the tower; Insull and a guest on the red carpet; "Bravo!"
        { set: "opera", word: [4, "throne-shaped"], lead: 4, light: "sunset", cam: CAM.fit([0, 4.6, -1], { h: 10.5, a0: 10, a1: 4, elev: -8, push: 0.06 }),
          act: (S, u, f) => { S.actor("insull", { x: 0.7, z: 1.4, expr: "grin", prop: "wave", wave: (f * 0.1) % 1, look: -0.2 }); S.actor("guest", { x: -0.8, z: 1.8, expr: "laugh", prop: "up", look: 0.5 });
            S.say("Bravo!", tOpens, 34, { x: -1.0, y: 2.6, z: 1.9, w: 0.9, h: 0.42, tail: "right" }); S.pop("ring", tHouse, 22, { x: 0, y: 14, z: -9, w: 9, h: 7 }); S.pop("label", tThrone + 4, 40, { x: 0, y: 7.6, z: -1, w: 3.6, h: 0.7, text: "\"INSULL'S THRONE\"", bg: NAVY, col: GOLD, hold: true }); } },
        // 10 · By 1932 it collapses: flash to the parlour in storm light; 1932; the needle slams to $0, the picture falls
        { set: "parlor", word: [5, "By"], trans: "flash", light: "storm", cam: CAM.fit([0.1, 1.7, -1.8], { w: 3.4, a0: -6, a1: 0, elev: 3, push: 0.08 }),
          act: (S, u, f) => { const k = E.easeIn(E.prog(f, tCollapses - 4, tCollapses + 4)); gauge(147 * (1 - k)); H.cash.p.visible = false;
            const fk = E.easeIn(E.prog(f, tCollapses + 2, tCollapses + 12)); H.frame.position.y = 2.25 - 2.0 * fk; H.frame.rotation.z = 0.6 * fk;
            S.actor("hazel", { x: 0.9, z: -1.5, expr: f >= tCollapses ? "shock" : "nervous", prop: f >= tCollapses ? "fists" : null, look: -0.6 });
            S.pop("label", tThirtyTwo - 4, 50, { x: 1.3, y: 3.0, z: -2.6, w: 0.9, h: 0.4, text: "1932", bg: RED, col: CREAM, hold: true });
            S.kick(tCollapses + 2, 0.14); S.pop("impact", tCollapses + 2, 22, { x: -0.7, y: 1.2, z: -2.3, w: 1.1, h: 0.4, text: "CRASH!" }); } },
        // 11 · Investors lose over $700 million: Hazel, dazed, her savings fly out of the window as bills; OVER $700,000,000 LOST
        { set: "parlor", word: [5, "Investors"], lead: 2, light: "storm", cam: CAM.fit([1.3, 1.5, -1.6], { w: 2.6, a0: -18, a1: -10, elev: 4, push: 0.1 }),
          act: (S, u, f) => { gauge(0); H.frame.position.y = 0.25; H.frame.rotation.z = 0.6; H.cash.p.visible = false; S.actor("hazel", { x: 1.0, z: -1.2, expr: "dazed", prop: "shrug", look: 0.4 });
            for (let t = tInvestors; t < tDollars5 + 6; t += 7) S.pop("bill", t, 22, { x: 1.6 + 0.4 * Math.sin(t), y: 1.6, z: -1.6, w: 0.35, h: 0.25, rise: 1.2, sfx: t === tInvestors });
            S.pop("label", tSeven - 4, 56, { x: 1.2, y: 2.55, z: -1.4, w: 1.9, h: 0.36, text: "OVER $700,000,000 LOST", bg: RED, col: CREAM, hold: true }); } },
        // 12 · The power plants keep humming: whip to the night street, every lamp lit, the spark still racing down the wire; HMMM
        { set: "night", word: [6, "The"], trans: "whip", dir: -1, light: NL, cam: CAM.fit([-1.0, 3.6, -6], { w: 9, a0: 10, a1: 2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { const z = -30 + 34 * E.prog(f, S.a, tSo); street(f, { all: true, sparkZ: z }); S.fx("glow", { x: -3.5, y: 5.8, z, w: 0.8, h: 0.8 });
            S.pop("word", tHumming, 26, { x: 0, y: 6.4, z: -6, w: 3.2, h: 0.9, text: "HMMMM", col: "#ffe39a" }); } },
        // 13 · So how did you lose?: Hazel under the lamp with her worthless certificate, shrugging; question marks
        { set: "night", word: [6, "So"], lead: 2, light: NL, cam: CAM.fit([3.0, 1.35, -1.1], { w: 2.0, a0: 16, a1: 8, elev: 3, push: 0.1 }),
          act: (S, u, f) => { street(f, { all: true, cert: true, void: true }); S.actor("hazel", { x: 3.0, z: -1.3, expr: "nervous", prop: "shrug", look: -0.3 }); H.cert.p.position.set(3.0, 0.9, -0.9);
            S.pop("question", tHow, 26, { x: 3.4, y: 2.1, z: -1.1, w: 0.35, h: 0.45 }); S.pop("question", tLose, 24, { x: 2.6, y: 2.2, z: -1.1, w: 0.35, h: 0.45, sfx: false }); } },
        // 14 · You see, picture a ladder: whip to the golden yard; Hazel beside one ladder, pointing
        { set: "yard", word: [7, "You"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0.2, 1.6, -1.2], { w: 3.2, a0: -14, a1: -6, elev: 4, push: 0.06 }),
          act: (S, u, f) => { ladders(1); S.actor("hazel", { x: -0.5, z: -1.0, expr: "smile", prop: "point", look: 0.6 }); S.pop("ring", tLad1, 20, { x: 0.8, y: 1.5, z: -1.5, w: 1.0, h: 3.2 }); } },
        // 15 · a ladder on a ladder on a ladder: tilt up as a second and third ladder pop onto the stack
        { set: "yard", word: [7, "ladder", 1], lead: 3, light: "golden", cam: CAM.keys([[0, { p: [1.6, 2.2, 8.5], t: [0.8, 3.0, -1.6], fov: 46 }], [1, { p: [1.9, 3.6, 13], t: [0.8, 4.7, -1.6], fov: 46 }]]),
          act: (S, u, f) => { const n = f >= tLad3 - 2 ? 3 : 2; ladders(n); S.actor("hazel", { x: -0.5, z: -1.0, expr: "nervous", look: 0.4 });
            S.pop("puff", tLad2, 14, { x: 0.8, y: 3.0, z: -1.4, w: 1.0, h: 0.6, sfx: true }); S.pop("puff", tLad3 - 2, 14, { x: 0.8, y: 6.0, z: -1.4, w: 1.0, h: 0.6 }); S.kick(tLad3, 0.04); } },
        // 16 · The bottom wobbles an inch.: insert on the feet of the stack, a tiny wobble; 1 INCH
        { set: "yard", word: [8, "The"], lead: 2, light: "golden", coc: 10, cam: CAM.fit([0.8, 0.55, -1.6], { w: 1.8, a0: 20, a1: 14, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const a = 0.012 * Math.sin(f * 0.5) * E.prog(f, tWobbles - 6, tWobbles + 4); ladders(3, a); S.pop("label", tInch - 2, 30, { x: 1.6, y: 0.9, z: -1.2, w: 0.8, h: 0.3, text: "1 INCH", bg: CREAM, col: INK, hold: true }); } },
        // 17 · The top swings a yard.: the top of the stack, Hazel clinging and swinging wide; "Whoa!"; 1 YARD
        { set: "yard", word: [8, "top"], lead: 4, light: "golden", cam: (u, lf, f) => { const p = ladders(3, 0.02 * Math.sin(f * 0.25), 0.03 * Math.sin(f * 0.25 + 0.4), 0.04 * Math.sin(f * 0.25 + 0.8));
            return { p: [p.x * 0.5 + 1.2, 8.2 + 0.4 * u, 6.2], t: [0.8, 8.4, -1.6], fov: 44 }; },
          act: (S, u, f) => { const p = ladders(3, 0.02 * Math.sin(f * 0.25), 0.03 * Math.sin(f * 0.25 + 0.4), 0.04 * Math.sin(f * 0.25 + 0.8));
            S.actor("hazel", { x: p.x, y: p.y, z: -1.45, expr: "shock", prop: "fists", tilt: -p.ang * 57 });
            S.say("Whoa!", tTop8, 32, { x: p.x - 0.9, y: p.y + 2.0, z: -1.3, w: 0.8, h: 0.4, tail: "right" }); S.pop("sweat", tSwings, 26, { x: p.x + 0.35, y: p.y + 1.6, z: -1.3, w: 0.3, h: 0.3, pop: false });
            S.pop("label", tYard - 2, 30, { x: p.x + 1.3, y: p.y + 0.8, z: -1.2, w: 0.9, h: 0.32, text: "1 YARD", bg: RED, col: CREAM, hold: true }); } },
        // 18 · Insull stacked companies on companies: push through into the crimson stage; tiers drop in one by one on the words
        { set: "pyramid", word: [9, "Insull"], trans: "zoom", light: PS, cam: CAM.fit([0, 2.6, -1.5], { h: 7.4, a0: -10, a1: 2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { const d = (t) => E.prog(f, t - 8, t); tiers([d(tStacked), d(tComp1 + 4), d(tOn9 + 2), d(tComp2 + 4)]); H.bags.forEach((b) => (b.visible = false));
            for (const t of [tStacked, tComp1 + 4, tOn9 + 2, tComp2 + 4]) { S.kick(t, 0.05); S.pop("puff", t, 14, { x: 0, y: 0.3, z: 0, w: 2.6, h: 0.5, col: "#ffffff", sfx: t === tStacked }); } } },
        // 19 · mostly with borrowed money: bankers appear at the ledges with LOAN bags under each tier; BORROWED
        { set: "pyramid", word: [9, "mostly"], lead: 2, light: PS, cam: CAM.fit([0, 2.8, -1.5], { h: 7.6, a0: -18, a1: -10, elev: 6, push: 0.06 }),
          act: (S, u, f) => { tiers([1, 1, 1, 1]); H.bags.forEach((b, i) => { const k = E.back(E.prog(f, tMostly + i * 4, tMostly + i * 4 + 8)); b.scale.setScalar(Math.max(0.01, k)); });
            S.pop("label", tBorrowed - 2, 40, { x: 0, y: 5.6, z: -0.6, w: 1.8, h: 0.42, text: "BORROWED", bg: RED, col: CREAM, hold: true });
            for (let i = 0; i < 3; i++) S.pop("coin", tMostly + i * 4, 14, { x: H.tiers[i + 1].w / 2 + 0.2, y: H.tiers[i + 1].y0 + 0.7, z: -0.4, w: 0.25, h: 0.25, sfx: i === 0 }); } },
        // 20 · The power plants sat at the bottom.: dissolve close on the bottom tier, its bulbs glowing and humming
        { set: "pyramid", word: [10, "The"], trans: "dissolve", light: PS, coc: 9, cam: CAM.fit([0.2, 1.0, -1.5], { w: 3.8, a0: 14, a1: 8, elev: 4, push: 0.08 }),
          act: (S, u, f) => { tiers([1, 1, 1, 1]); H.bulbs.forEach((b, i) => b.scale.setScalar(1 + 0.25 * Math.sin(f * 0.4 + i)));
            S.pop("ring", tPower10, 22, { x: 0, y: 0.6, z: -0.3, w: 3.4, h: 1.0 }); S.pop("word", tBottom10 - 4, 26, { x: 0.2, y: 2.75, z: -0.2, w: 1.4, h: 0.45, text: "HMMM", col: "#ffe39a" }); } },
        // 21 · You sat on top.: crane up the stack to Hazel standing on the gold YOUR SHARES tier
        { set: "pyramid", word: [10, "You"], lead: 2, light: PS, cam: CAM.keys([[0, { p: [1.0, 4.0, 4.6], t: [0.1, 4.2, -1.5], fov: 44 }], [1, { p: [0.8, 5.0, 3.8], t: [0.1, 5.0, -1.5], fov: 44 }]]),
          act: (S, u, f) => { tiers([1, 1, 1, 1]); S.actor("hazel", { x: 0.2, y: topY(), z: -1.2, expr: "smile", prop: "wave", wave: (f * 0.12) % 1, look: 0.2 });
            S.pop("label", tTop10 - 4, 34, { x: 0.95, y: topY() + 1.75, z: -1.0, w: 0.7, h: 0.3, text: "YOU", bg: GOLD, col: INK, hold: true }); } },
        // 22 · When it shook, the lenders got paid first.: smash; the stack shakes (tiny at the bottom, wild at the top), coins burst
        //      up from the power companies and the bankers at each ledge catch them; LENDERS FIRST (music stops)
        { set: "pyramid", word: [11, "When"], trans: "smash", light: (u) => K.mixLight(PS, K.light("danger"), 0.55), cam: CAM.fit([0, 3.4, -1.5], { h: 8.4, a0: -8, a1: 4, elev: 5, push: 0.06 }),
          act: (S, u, f) => { const sh = E.prog(f, tShook - 6, tShook + 2); tiers([1, 1, 1, 1], 1.6 * sh, f); const ang = H.tiers[3].g.rotation.z;
            S.actor("hazel", { x: 0.2 - Math.sin(ang) * topY(), y: topY(), z: -1.2, expr: "shock", prop: "fists", tilt: -ang * 57 });
            [1, 2, 3].forEach((i) => { const t = H.tiers[i]; S.actor("banker", { key: "b" + i, x: -t.w / 2 - 0.12, y: t.y0, z: -0.65, expr: f >= tLenders + i * 3 ? "grin" : "neutral", prop: f >= tLenders + i * 3 ? "up" : "hold", scale: 0.8 }); });
            for (let t = tShook; t < tFirst + 4; t += 4) S.pop("coin", t, 18, { x: -1.0 + ((t * 7) % 5) * 0.5, y: 1.3, z: -0.3, w: 0.22, h: 0.22, rise: 2.2, sfx: t === tShook });
            S.kick(tShook, 0.12); S.pop("label", tPaid11 - 2, 40, { x: 0, y: 7.0, z: -0.4, w: 2.2, h: 0.45, text: "LENDERS FIRST", bg: RED, col: CREAM, hold: true }); } },
        // 23 · Everyone below you got paid.: dissolve; bankers hold up their coins, sparkles at each ledge; Hazel on top, empty-handed
        { set: "pyramid", word: [12, "Everyone"], trans: "dissolve", light: PS, cam: CAM.fit([-0.3, 3.4, -1.5], { h: 8.4, a0: 10, a1: 4, elev: 5, push: 0.06 }),
          act: (S, u, f) => { tiers([1, 1, 1, 1]); S.actor("hazel", { x: 0.2, y: topY(), z: -1.2, expr: "nervous", prop: "shrug", look: -0.3 });
            [1, 2, 3].forEach((i) => { const t = H.tiers[i]; S.actor("banker", { key: "b" + i, x: -t.w / 2 - 0.12, y: t.y0, z: -0.65, expr: "laugh", prop: "up", scale: 0.8 });
              S.pop("sparks", tBelow + i * 4, 16, { x: -t.w / 2 - 0.12, y: t.y0 + 1.4, z: -0.5, w: 0.6, h: 0.6, sfx: i === 1 }); });
            S.pop("label", tPaid12, 26, { x: 1.0, y: topY() + 1.5, z: -1.0, w: 0.6, h: 0.32, text: "$0", bg: CREAM, col: RED, hold: true }); } },
        // 24 · You were the top rung.: the gold top tier snaps off and drops with Hazel; CRASH on "rung."
        { set: "pyramid", word: [12, "You", 1], lead: 2, light: PS, cam: CAM.fit([0.7, 2.9, -1.5], { h: 7.6, a0: 14, a1: 18, elev: 4, push: 0.05 }),
          act: (S, u, f) => { tiers([1, 1, 1, 1]); const hit = tRung + 1, k = E.easeIn(E.prog(f, tTopR - 2, hit)), top = H.tiers[3];
            top.g.position.x = 1.6 * k; top.g.position.y = top.y0 * (1 - k); top.g.rotation.z = -0.5 * k + (f >= hit ? 0.5 : 0);
            const hy = (top.y0 + top.h) * (1 - k);
            S.actor("hazel", { x: 0.2 + 1.6 * k, y: f >= hit ? 0.3 : hy, z: -1.0, expr: f >= hit ? "dazed" : "shock", prop: f >= hit ? null : "fists", mode: f >= hit ? "fall" : "stand", tilt: f >= hit ? 0 : -30 * k });
            [1, 2].forEach((i) => { const t = H.tiers[i]; S.actor("banker", { key: "b" + i, x: -t.w / 2 - 0.12, y: t.y0, z: -0.65, expr: f >= hit ? "shock" : "grin", prop: "up", scale: 0.8 }); });
            S.kick(hit, 0.2); S.pop("impact", hit, 26, { x: 1.5, y: 3.4, z: -0.4, w: 1.6, h: 0.55, text: "CRASH!" }); S.pop("puff", hit - 1, 22, { x: 1.8, y: 0.5, z: -0.6, w: 2.4, h: 1.2, col: "#ffffff", sfx: false });
            S.pop("stars", hit + 6, 24, { x: 1.8, y: 2.0, z: -0.6, w: 0.8, h: 0.4 }); } },
        // 25 · question shot: the calm golden yard, the ladders lying in the grass; Hazel faces camera in the lower half, points up
        { set: "yard", word: [13, "Would"], light: "golden", steady: true, cam: CAM.fit([0.2, 1.0, 0.4], { w: 3.0, a0: -4, a1: -6, elev: 2, push: 0.03, dy: 1.5 }),
          act: (S, u, f) => { ladders(3, -1.52, 0, 0); H.L1.position.set(1.4, 0.05, -1.4); S.actor("hazel", { x: 0.2, z: 0.4, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
