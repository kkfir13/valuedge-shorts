// "The Safety Net That Sold You for a Penny" — the Flash Crash, May 6, 2010. At 2:32 p.m. a fund's automated program
// began selling 75,000 E-Mini futures (~$4.1 billion) without regard to price; buyers vanished and the Dow fell about
// 9% (almost 1,000 points) in minutes. Stop-loss orders, triggered by the fall, turned into sell-at-any-price market
// orders and hit "stub quotes" — placeholder bids at a penny never meant to be filled. A ~$40 stock traded at one cent
// and was back near $40 minutes later. Exchanges cancelled trades 60% or more away from the 2:40 p.m. price (20,000+);
// anything less stood.
// Worlds: a violet "price shaft" metaphor stage (a gold block of YOUR SHARES plunging down a giant price ladder onto a
// copper penny; a STOP-LOSS sign that flips to SELL NOW · ANY PRICE), a sunny 2010 suburban backyard patio (laptop on a
// patio table, grill, a fence with neighbor Hal), a cold glass fund office with a giant SELL computer hammering a red
// button, a city plaza with a giant DOW billboard and an untouched company tower, a night county-fair auction barn
// (auctioneer Earl, empty bleachers, scarecrows holding 1¢ paddles), and an olive "60% rule" stage (a floor ruler, a red
// 60% post, two tickets and giant rubber stamps CANCELED / STANDS).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const PI = Math.PI;
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#d23a3a", GREEN = "#2f9a5a", COPPER = "#c8763a", VIOLET = "#4a2a78", OLIVE = "#5a6a2a";
  const SHAFT = K.backdrop(VIOLET), RULE = K.backdrop(OLIVE);
  const cl = (x) => Math.max(0, Math.min(1, x));

  const tt = (B, s, bg, fg, pw, ph, font = "Arial") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = Math.max(6, Math.min(16, h * 0.06)); g.strokeRect(10, 10, w - 20, h - 20);
    const lines = s.split("\n"); let fs = Math.round((h * 0.56) / lines.length); g.font = `bold ${fs}px ${font}`;
    const mw = Math.max(...lines.map((l) => g.measureText(l).width)); if (mw > w * 0.86) fs = Math.floor((fs * w * 0.86) / mw);
    g.font = `bold ${fs}px ${font}`; g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12 + 4));
    const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const hide = (o) => { o.visible = false; if (o.userData && o.userData.base) o.userData.base.v = false; return o; };
  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 768; cv.height = Math.round((768 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const center = (c, txt, x, y, fs, col, font = "Arial") => { c.fillStyle = col; c.font = `bold ${fs}px ${font}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, x, y); };

  // price ladder geometry on the violet stage: block bottom y from 7.4 (=$40) down to 0.28 (=1¢)
  const YTOP = 7.4, YBOT = 0.28;
  const priceAt = (y) => { const k = cl((y - YBOT) / (YTOP - 0.4 - YBOT)); const p = 0.01 * Math.pow(4013, Math.pow(k, 0.7)); return p; };
  const fmt = (p) => (p < 0.995 ? Math.max(1, Math.round(p * 100)) + "¢" : "$" + p.toFixed(2));
  const tagPaint = (c, w, h, q) => { c.fillStyle = q.red ? "#ffe0dc" : "#fff8e4"; c.fillRect(0, 0, w, h); center(c, q.t ?? "$40.13", w / 2, h * 0.56, Math.round(h * 0.62), q.red ? RED : INK); };
  const ladderPaint = (c, w, h) => { c.fillStyle = "#2a1a4a"; c.fillRect(0, 0, w, h); c.strokeStyle = "#e8dcff"; c.lineWidth = 6;
    const marks = [["$40", 1], ["$30", 0.93], ["$20", 0.83], ["$10", 0.66], ["$1", 0.36], ["10¢", 0.13], ["1¢", 0]];
    for (const [s, k] of marks) { const y = h * (0.97 - k * 0.94); c.beginPath(); c.moveTo(w * 0.62, y); c.lineTo(w * 0.98, y); c.stroke(); center(c, s, w * 0.32, y, Math.round(w * 0.24), k === 0 ? "#ffb06a" : "#f4efff"); } };
  // the STOP-LOSS sign: front and back
  const faceFront = (c, w, h) => { c.fillStyle = "#fbf6e8"; c.fillRect(0, 0, w, h); c.fillStyle = "#2f5aa8"; c.fillRect(0, 0, w, h * 0.26); center(c, "STOP-LOSS", w / 2, h * 0.14, Math.round(h * 0.15), "#ffffff");
    center(c, "SELL AT", w / 2, h * 0.46, Math.round(h * 0.15), INK); center(c, "−10%", w / 2, h * 0.72, Math.round(h * 0.26), "#2f5aa8"); };
  const faceBack = (c, w, h) => { c.fillStyle = RED; c.fillRect(0, 0, w, h); center(c, "SELL NOW.", w / 2, h * 0.34, Math.round(h * 0.2), "#ffffff"); center(c, "ANY PRICE.", w / 2, h * 0.66, Math.round(h * 0.2), "#ffe27a"); };
  // the fund computer's face
  const compPaint = (c, w, h, q) => { c.fillStyle = "#0c1a24"; c.fillRect(0, 0, w, h); c.fillStyle = "#5af0ff"; const ey = h * 0.36, blink = q.blink ? 0.15 : 1;
    for (const sx of [0.32, 0.68]) { c.save(); c.translate(w * sx, ey); if (q.mad) c.rotate(sx < 0.5 ? 0.3 : -0.3); c.fillRect(-w * 0.09, -h * 0.07 * blink, w * 0.18, h * 0.14 * blink); c.restore(); }
    c.strokeStyle = "#5af0ff"; c.lineWidth = 10; c.beginPath(); if (q.grin) c.arc(w / 2, h * 0.58, w * 0.18, 0.15, PI - 0.15); else { c.moveTo(w * 0.34, h * 0.66); c.lineTo(w * 0.66, h * 0.66); } c.stroke();
    c.fillStyle = "#000"; c.fillRect(0, h * 0.82, w, h * 0.18); center(c, q.text ?? "SELL · SELL · SELL", w / 2, h * 0.91, Math.round(h * 0.09), "#ff5a5a", "Courier New"); };
  // tickets on the rule stage
  const ticketPaint = (c, w, h, q) => { c.fillStyle = "#fbfaf2"; c.fillRect(0, 0, w, h); c.strokeStyle = "#9a9a8a"; c.lineWidth = 8; c.strokeRect(8, 8, w - 16, h - 16);
    center(c, q.who ?? "YOU", w / 2, h * 0.14, Math.round(h * 0.1), "#5a5e66"); center(c, "SOLD AT", w / 2, h * 0.3, Math.round(h * 0.08), INK); center(c, q.p ?? "1¢", w / 2, h * 0.47, Math.round(h * 0.16), INK);
    center(c, q.off ?? "−99.9%", w / 2, h * 0.66, Math.round(h * 0.12), RED);
    if (q.stamp) { c.save(); c.translate(w / 2, h * 0.8); c.rotate(-0.18); const col = q.stamp === "CANCELED" ? RED : "#1f6a3a"; c.strokeStyle = col; c.lineWidth = 14; c.strokeRect(-w * 0.42, -h * 0.07, w * 0.84, h * 0.14); center(c, q.stamp, 0, 4, Math.round(h * 0.09), col); c.restore(); } };
  const rulerPaint = (c, w, h) => { c.fillStyle = "#f4e6a0"; c.fillRect(0, 0, w, h); c.strokeStyle = INK; c.lineWidth = 6;
    for (let i = 0; i <= 20; i++) { const x = w * (0.03 + 0.94 * (i / 20)), big = i % 2 === 0; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h * (big ? 0.5 : 0.3)); c.stroke(); if (big) center(c, i * 5 + "%", x, h * 0.75, Math.round(h * 0.28), INK); } };
  const RX = (pct) => -3.0 + 6.0 * (pct / 100); // ruler x position for a percentage

  // a burlap scarecrow holding a 1¢ paddle
  const scarecrow = (B, x, y, z, ry = 0) => { const g = B.dyn(B.grp(x, y, z, ry, 1)); B.box(0.08, 1.5, 0.08, "planks:#7a5a3a", 0, 0, 0, { in: g }); B.box(0.9, 0.07, 0.07, "planks:#7a5a3a", 0, 1.05, 0, { in: g });
    B.box(0.5, 0.65, 0.3, "planks:#8a6a9a", 0, 0.62, 0, { in: g }); B.ball(0.2, "#d8b070", 0, 1.48, 0, { in: g }); B.cone(0.3, 0.12, "#c8a050", 0, 1.6, 0, { in: g, seg: 14 }); B.cone(0.15, 0.22, "#c8a050", 0, 1.66, 0, { in: g, seg: 12 });
    for (const sx of [-0.07, 0.07]) B.box(0.05, 0.05, 0.02, INK, sx, 1.5, 0.19, { in: g }); B.box(0.12, 0.02, 0.02, INK, 0, 1.4, 0.19, { in: g });
    const pad = B.dyn(B.grp(0.42, 1.0, 0.08, 0, 1, g)); B.cyl(0.02, 0.02, 0.5, "#6a4026", 0, 0, 0, { in: pad, seg: 6 }); B.plate(0.36, 0.3, tt(B, "1¢", "#ffffff", COPPER, 0.36, 0.3), 0, 0.62, 0.0, { in: pad, d: 0.02, edge: COPPER });
    return { g, pad }; };

  return {
    cast: {
      you: { jacket: "#3a7ac8", pants: "#c8b48a", boots: "#5a3b2a", hat: "hair", hair: "#5a3a24", skin: "#f5c9a0", buttons: "#f4f1ea" },
      hal: { jacket: "#e2713c", pants: "#4a5a7a", boots: "#3a2418", hat: "hair", hair: "#c8c4bc", skin: "#e8bc94", moustache: "#c8c4bc", build: "stout", buttons: "#ffd84a" },
      earl: { jacket: "#8a3b2a", pants: "#3b3f52", boots: "#3a2418", hat: "cowboy", skin: "#f0c09a", moustache: "#7a5a3a", buttons: GOLD },
      walk1: { jacket: "#2a2d38", pants: "#2a2d38", boots: "#141418", hat: "hair", hair: "#3a2a1a", skin: "#d8a878", buttons: "#f4f1ea" },
      walk2: { jacket: "#7a4a8a", pants: "#3a3f52", boots: "#3a2418", hat: "hair", hair: "#e0b060", dress: "#7a4a8a", skin: "#ffe2c2" },
      walk3: { jacket: "#3a6a5a", pants: "#3b3f52", boots: "#3a2418", hat: "cap", cap: "#e2453c", skin: "#c89068" },
    },
    sets: {
      // violet metaphor stage: a giant price ladder, a gold block of your shares, a copper penny, the flipping STOP-LOSS sign
      shaft: (B) => {
        B.set.stage({ floor: "#d8cce8", back: VIOLET });
        B.box(1.3, 8.3, 0.3, "#1a1030", -1.35, 0, -0.4); H.ladder = live(B, 1.2, 8.0, -1.35, 4.15, -0.22, ladderPaint, { frame: "#e8dcff" });
        for (const sx of [-0.62, 0.62]) B.box(0.08, 8.3, 0.08, "metal:#b8b0d0", sx, 0, -0.1);
        B.prop.coin({ x: 0, y: 0, z: 0, r: 0.62, flat: true, col: COPPER }); B.plate(0.6, 0.26, tt(B, "1¢", COPPER, "#ffffff", 0.6, 0.26), 0, 0.15, 0.7, { d: 0.02, edge: "#7a3a1a" });
        H.blk = B.dyn(B.grp(0, YTOP, 0, 0, 1)); B.box(1.0, 0.8, 0.8, GOLD, 0, 0, 0, { in: H.blk }); B.plate(0.9, 0.2, tt(B, "YOUR SHARES", GOLD, INK, 0.9, 0.2), 0, 0.66, 0.41, { in: H.blk, d: 0.01 });
        H.tag = live(B, 0.86, 0.36, 0, 0.3, 0.42, tagPaint, { in: H.blk, frame: INK });
        H.sign = B.dyn(B.grp(1.1, 0, 1.0, 0, 1)); B.box(0.1, 1.5, 0.1, "metal:#b8b0d0", 0, 0, 0, { in: H.sign });
        H.signFace = B.dyn(B.grp(0, 2.35, 0, 0, 1, H.sign)); live(B, 1.7, 1.5, 0, 0, 0.03, faceFront, { in: H.signFace, frame: INK }); const bk = live(B, 1.7, 1.5, 0, 0, -0.03, faceBack, { in: H.signFace, frame: INK }); bk.p.rotation.y = PI; bk.p.userData.base.r.copy(bk.p.rotation);
        hide(H.sign);
        H.up = hide(B.prop.arrow({ x: 1.1, y: 3.0, z: 0.2, dir: "up", col: GREEN, size: 0.7 }));
        B.lamp(0, 8, 4, "#fff0ff", 7, 20); B.lamp(2.5, 2, 3, "#d8c8ff", 3, 10);
      },
      // a sunny 2010 suburban backyard: house, patio table with a laptop, grill, fence, Hal's yard next door
      patio: (B) => {
        B.set.landscape({ kind: "meadow", count: 10, clear: 14, seed: 33, mountains: false });
        B.facade({ style: "village", w: 9, x: -0.8, z: -4.5, seed: 4, col: "#f0e6d0", sign: "" }); B.facade({ style: "victorian", w: 8, x: 8.5, z: -6.5, seed: 9, col: "#a8c8d8" });
        B.box(6, 0.12, 4, "tiles:#d8c8b0:#c0ae94", -0.6, 0, -1.4, { cast: false });
        B.prop.fence({ x: 3.2, z: -1.0, len: 4.5, col: "#f4efe2", ry: PI / 2 }); B.prop.fence({ x: 5.6, z: -3.3, len: 4.6, col: "#f4efe2" });
        B.prop.table({ x: 0, z: -0.9, w: 1.4, d: 0.9, h: 0.76, col: "planks:#f4efe2" });
        B.box(0.56, 0.03, 0.4, "#3a3d48", 0.15, 0.76, -0.75); H.lap = B.prop.screen({ x: 0.15, y: 0.79, z: -0.92, w: 0.56, h: 0.36, frame: "#3a3d48" }); H.lap.rotation.x = -0.12; H.lap.userData.base.r.copy(H.lap.rotation);
        B.cyl(0.05, 0.05, 0.12, "#f4efe2", -0.4, 0.79, -0.7, { seg: 10 });
        B.cyl(0.35, 0.3, 0.4, "#2a2d36", -2.2, 0.75, -1.8, { seg: 16 }); for (const sx of [-0.15, 0.15]) B.box(0.05, 0.75, 0.05, "#2a2d36", -2.2 + sx, 0, -1.8);
        B.prop.chair({ x: -0.55, z: -1.5, col: "#f4efe2" }); B.prop.plant({ x: 2.4, z: -2.6 }); B.prop.tree({ x: -5.5, z: -2.5, kind: "oak" }); B.prop.tree({ x: 7.5, z: 1.5, kind: "oak" });
        B.lamp(0, 4, 2, "#fff6e0", 3, 12);
      },
      // a cold glass fund office: city windows, a giant computer with a face, a red SELL button and a hammering arm, a clock at 2:32
      fund: (B) => {
        B.set.room({ style: "modern", w: 9, d: 7, h: 4.2, door: false, wall: "concrete:#4a5262", floor: "tiles:#3a3f4a:#2e333c", lit: true, windows: [-3.0, 3.0] });
        B.box(2.4, 3.0, 1.0, "metal:#5a6a7a", 0, 0, -2.9); H.comp = live(B, 1.8, 1.3, 0, 2.15, -2.38, compPaint, { frame: "#9ab8d0" });
        for (let i = 0; i < 6; i++) B.ball(0.05, i % 2 ? "#4fd18b" : "#ff5a5a", -0.9 + i * 0.36, 1.25, -2.38);
        B.cyl(0.4, 0.45, 0.9, "metal:#8a96a6", 1.0, 0, -1.2, { seg: 20 }); H.btn = B.dyn(B.cyl(0.28, 0.28, 0.12, RED, 1.0, 0.9, -1.2, { seg: 20 })); B.plate(0.6, 0.18, tt(B, "SELL", "#ffffff", RED, 0.6, 0.18), 1.0, 0.6, -0.76, { d: 0.01 });
        H.arm = B.dyn(B.grp(1.0, 1.25, -1.2, 0, 1)); B.box(0.12, 2.0, 0.12, "metal:#c9c9d0", 0, 0.25, 0, { in: H.arm }); B.box(0.36, 0.24, 0.36, "metal:#8a96a6", 0, 0, 0, { in: H.arm }); B.box(0.5, 0.12, 0.5, "metal:#5a6a7a", 0, 2.25, 0, { in: H.arm });
        B.prop.clock({ x: 2.7, y: 3.0, z: -3.38, r: 0.36, time: 2.533 }); B.plate(1.8, 0.4, tt(B, "FUND · TRADING", "#1a2a3a", "#cfe8ff", 1.8, 0.4), -2.6, 3.4, -3.38, { d: 0.02 });
        H.tix = []; for (let i = 0; i < 7; i++) H.tix.push(hide(B.dyn(B.plate(0.36, 0.2, tt(B, "SELL", "#fbfaf2", RED, 0.36, 0.2), 0, 1.2, -1.2, { d: 0.005 }))));
        B.lamp(0, 3.6, 0.5, "#dfeeff", 5, 12); B.lamp(0, 2.2, -1.8, "#7af0ff", 2, 5);
      },
      // a city plaza: a giant DOW billboard and the untouched company tower
      plaza: (B) => {
        B.set.city({ seed: 12, lit: false });
        B.box(7.4, 0.3, 0.4, "#2a2d36", 0, 3.0, -6.2); for (const sx of [-3.2, 3.2]) B.box(0.3, 3.0, 0.3, "#2a2d36", sx, 0, -6.2);
        H.board = B.prop.screen({ x: 0, y: 3.4, z: -6.0, w: 7.0, h: 4.0, frame: "#2a2d36" });
        H.hq = B.facade({ style: "modern", w: 9, x: 14, z: -8, ry: -0.5, seed: 5, floors: 12, col: "#7a9ab0", sign: "HQ · OPEN" });
        B.prop.bench({ x: -3, z: 1.5 }); B.prop.lampPost({ x: 3.6, z: 0.5 }); B.prop.tree({ x: -6, z: -1, kind: "oak" });
        B.lamp(0, 6, 2, "#ffffff", 3, 16);
      },
      // a night county-fair auction barn: plank walls, hay bales, empty bleachers, a podium, the barn door, scarecrows with 1¢ paddles
      barn: (B) => {
        B.set.room({ style: "cabin", w: 10, d: 8, h: 5, door: false, wall: "planks:#8a3a2a", floor: "dirt" });
        B.plate(3.2, 0.6, tt(B, "AUCTION TONIGHT", "#f4e6b8", "#8a3a2a", 3.2, 0.6, "Georgia"), 0, 4.1, -3.93, { d: 0.03, edge: "#5a2a1a" });
        for (let r = 0; r < 3; r++) B.box(6.0, 0.45 * (r + 1), 0.8, "planks:#b88a5a", -1.0, 0, -1.7 - r * 0.8, { cast: true });
        for (const [x, z] of [[3.6, -2.8], [4.0, -1.6], [-4.2, 0.6]]) { B.box(0.9, 0.55, 0.6, "#d8b860", x, 0, z); B.box(0.9, 0.04, 0.62, "#b8963a", x, 0.25, z); }
        B.box(1.0, 1.1, 0.7, "planks:#6a3a24", 2.6, 0, 0.0); B.plate(0.8, 0.26, tt(B, "EARL'S", "#2a1a12", GOLD, 0.8, 0.26, "Georgia"), 2.6, 0.8, 0.36, { d: 0.02 });
        H.gavel = B.dyn(B.grp(2.45, 1.12, 0.1, 0, 1)); B.cyl(0.025, 0.025, 0.35, "#6a4026", 0, 0, 0, { in: H.gavel, rz: PI / 2, seg: 8 }); B.cyl(0.07, 0.07, 0.2, "#4a2a18", 0.18, -0.1, 0, { in: H.gavel, seg: 12 });
        H.door = B.prop.door({ x: -4.92, z: 1.6, ry: PI / 2, w: 1.6, h: 2.6, col: "planks:#6a2a1a" });
        H.crows = [scarecrow(B, -2.8, 0.45, -1.7, 0.1), scarecrow(B, -0.6, 0.9, -2.5, 0), scarecrow(B, 1.0, 0.45, -1.7, -0.1)];
        H.ticket = hide(B.dyn(B.plate(0.66, 0.4, tt(B, "YOUR ORDER", "#fbfaf2", "#2f5aa8", 0.66, 0.4), 0, 1.5, 1.0, { d: 0.01, edge: "#2f5aa8" })));
        B.prop.lamp({ kind: "hang", x: 0, y: 4.9, z: -1.0, cord: 1.2, glow: "#ffd890", intensity: 6, dist: 12 }); B.lamp(2.6, 3, 1.0, "#ffd8a0", 3, 8);
      },
      // olive rule stage: a floor ruler 0–100%, a red 60% post, two tickets, two giant rubber stamps
      rule: (B) => {
        B.set.stage({ floor: "#e2e6c8", back: OLIVE });
        live(B, 6.4, 0.5, 0, 0.03, 0.6, rulerPaint, { frame: INK, rx: -PI / 2 });
        B.box(0.12, 3.2, 0.12, RED, RX(60), 0, 0.3); B.plate(0.9, 0.4, tt(B, "60%", RED, "#ffffff", 0.9, 0.4), RX(60), 3.4, 0.3, { d: 0.04 });
        B.box(0.06, 0.02, 2.8, RED, RX(60), 0.02, -0.6, { cast: false });
        H.tYou = live(B, 0.8, 1.1, RX(99), 0.65, -0.3, ticketPaint, { frame: "#9a9a8a", init: { who: "YOU", p: "1¢", off: "−99.9%" } });
        H.tHal = live(B, 0.8, 1.1, RX(59) - 0.5, 0.65, -0.3, ticketPaint, { frame: "#9a9a8a", init: { who: "HAL", p: "$16.45", off: "−59%" } });
        const stamp = (x) => { const g = B.dyn(B.grp(x, 3.2, -0.15, 0, 1)); B.cyl(0.08, 0.1, 0.8, "#6a4026", 0, 0.35, 0, { in: g, seg: 10 }); B.ball(0.18, "#6a4026", 0, 1.2, 0, { in: g }); B.box(1.0, 0.3, 0.5, "#2a2d36", 0, 0, 0, { in: g }); B.box(0.96, 0.06, 0.46, "#8a1f2a", 0, -0.06, 0, { in: g }); return g; };
        H.sYou = stamp(RX(99)); H.sHal = stamp(RX(59) - 0.5);
        B.lamp(0, 6, 4, "#fffbe8", 7, 18); B.lamp(-2.5, 3, 2, "#e8ffd8", 3, 10);
      },
    },
    shots: (() => {
      // the block's fall: from $40 at frame 0 to the penny on "penny."
      const fallY = (f, a, b) => E.lerp(YTOP, YBOT + 0.4, E.easeIn(E.prog(f, a, b)));
      const setBlock = (y) => { H.blk.position.y = y; const p = priceAt(y - 0.4); H.tag.draw({ t: fmt(p), red: p < 39 }); };
      const crash = (x) => (x < 0.55 ? 0.86 + 0.03 * Math.sin(x * 40) : x < 0.75 ? 0.86 - 3.6 * (x - 0.55) : 0.14 + 0.05 * Math.sin(x * 30));
      const tChart = (x) => (x < 0.6 ? 0.82 + 0.03 * Math.sin(x * 30) : 0.82 - 1.2 * (x - 0.6));
      const lapFlat = (x) => 0.8 + 0.04 * Math.sin(x * 22);
      return [
        // 0 · frame 0: the gold block of YOUR SHARES is already plunging down the price ladder; MAY 6, 2010
        { set: "shaft", f: 0, light: SHAFT, steady: true, cam: (u, lf, f) => { const y = fallY(f, 0, W(0, "penny.")); return { p: [2.4, y + 1.1, 5.6], t: [-0.3, y + 0.2, 0], fov: 40 }; },
          act: (S, u, f) => { setBlock(fallY(f, 0, W(0, "penny."))); S.pop("speed", 2, 40, { x: 0.0, y: fallY(f, 0, W(0, "penny.")) + 1.0, z: 0.4, w: 0.9, h: 1.2 });
            S.pop("label", W(0, "May") - 2, 56, { x: 0.1, y: fallY(f, 0, W(0, "penny.")) + 1.6, z: 0.6, w: 1.3, h: 0.36, text: "MAY 6, 2010", bg: "#ffffff", col: INK }); } },
        // 1 · …sold for one penny.: low insert at the bottom — the block slams onto the copper penny; 1¢!
        { set: "shaft", word: [0, "sold"], lead: 3, steady: true, coc: 10, light: SHAFT, cam: CAM.fit([0, 0.9, 0], { w: 2.6, a0: 18, a1: 10, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const t = W(0, "penny."); setBlock(fallY(f, 0, t)); S.kick(t + 1, 0.22); S.pop("impact", t, 26, { x: 0.3, y: 1.9, z: 0.6, w: 1.1, h: 0.5, text: "1¢!" }); S.pop("puff", t + 1, 20, { x: 0, y: 0.4, z: 0.4, w: 2.2, h: 0.7 }); S.pop("coin", t + 3, 18, { x: 0.9, y: 1.0, z: 0.6, w: 0.35, h: 0.35, rise: 0.4 }); } },
        // 2 · Imagine you own it.: whip to the sunny backyard — you at the patio laptop with coffee, Hal over the fence
        { set: "patio", word: [1, "Imagine"], lead: 3, trans: "whip", dir: 1, light: "spring", cam: CAM.fit([1.7, 1.3, -1.6], { w: 5.6, a0: -12, a1: -5, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.lap.draw({ curve: lapFlat, t: 1, label: "$40.13", ticker: "MAY 6 · 2:30 PM" }); S.actor("you", { x: -0.45, z: -1.0, expr: "smile", look: 0.4 });
            S.actor("hal", { x: 4.3, z: -2.4, expr: "grin", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.3), look: -0.6 });
            S.pop("label", W(1, "you") - 2, 40, { x: -0.45, y: 2.25, z: -0.9, w: 0.8, h: 0.3, text: "YOU", bg: "#ffffff", col: INK }); } },
        // 3 · Your stop-loss says…: insert on the laptop — STOP-LOSS −10% order card
        { set: "patio", word: [2, "Your"], lead: 3, steady: true, coc: 11, light: "spring", cam: CAM.fit([0.15, 1.0, -0.9], { w: 1.1, a0: 8, a1: 2, elev: 12, push: 0.12 }),
          act: (S, u, f) => { H.lap.draw({ curve: lapFlat, t: 1, label: "STOP-LOSS SET", ticker: "IF −10%: SELL" });
            S.pop("label", W(2, "stop-loss") - 2, 46, { x: 0.15, y: 1.42, z: -0.8, w: 0.9, h: 0.24, text: "STOP-LOSS: −10%", bg: "#2f5aa8", col: "#ffffff", hold: true }); } },
        // 4 · …drop ten percent, and sell.: medium on you, proud — "Safety net!"
        { set: "patio", word: [2, "drop"], lead: 3, light: "spring", cam: CAM.fit([-0.4, 1.5, -1.0], { w: 1.8, a0: 16, a1: 8, elev: 3, push: 0.14 }),
          act: (S, u, f) => { S.actor("you", { x: -0.45, z: -1.0, expr: "grin", prop: f > W(2, "sell.") - 4 ? "up" : "point", look: 0.4 });
            S.say("Safety net!", W(2, "ten") - 2, 44, { x: -0.25, y: AH + 0.75, z: -0.9, w: 1.1, h: 0.44, tail: "left" }); } },
        // 5 · At two thirty-two…: whip to the cold fund office — the giant computer wakes; 2:32 PM
        { set: "fund", word: [3, "At"], lead: 3, trans: "whip", dir: -1, light: "cold", cam: CAM.fit([0, 1.8, -2.0], { w: 4.2, a0: -14, a1: -6, e0: 8, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.comp.draw({ blink: f < S.a + 10, text: "READY" }); S.pop("label", W(3, "two") - 3, 50, { x: 0, y: 3.85, z: -1.6, w: 1.4, h: 0.42, text: "2:32 PM", bg: "#ffffff", col: INK, hold: true });
            S.pop("label", W(3, "fund's") - 2, 40, { x: 0, y: 0.6, z: -0.4, w: 1.8, h: 0.32, text: "A FUND'S COMPUTER", bg: "#cfe8ff", col: INK }); } },
        // 6 · …starts selling four billion dollars of futures: insert — the arm hammers SELL, tickets fly
        { set: "fund", word: [3, "selling"], lead: 3, steady: true, coc: 10, light: "cold", cam: CAM.fit([0.6, 1.3, -1.4], { w: 2.8, a0: 18, a1: 10, elev: 10, push: 0.12 }),
          act: (S, u, f) => { const ph = (f - S.a) % 8, dn = ph < 3; H.arm.position.y = dn ? 1.0 : 1.3; H.btn.position.y = dn ? 0.86 : 0.9; if ((f - S.a) % 16 === 0) S.sfx("kick", f);
            H.comp.draw({ mad: true, text: "SELL · SELL · SELL" });
            H.tix.forEach((p, i) => { const t0 = S.a + i * 7, k = E.prog(f, t0, t0 + 20); p.visible = f >= t0 && k < 1; p.position.set(0.8 + 0.25 * (i % 3) + 1.2 * k * (i % 2 ? 1 : -1), 1.1 + 1.6 * k - 1.2 * k * k, -1.0 + 1.2 * k); p.rotation.z = k * 4 * (i % 2 ? 1 : -1); });
            S.pop("label", W(3, "four") - 3, 60, { x: 0.4, y: 2.55, z: -0.9, w: 1.5, h: 0.38, text: "$4 BILLION", bg: GOLD, col: INK, hold: true }); } },
        // 7 · …whatever the price.: close on the computer face, grinning — "Any price!"
        { set: "fund", word: [3, "whatever"], lead: 3, light: "cold", cam: CAM.fit([0, 2.1, -2.4], { w: 2.2, a0: -6, a1: 0, elev: 2, push: 0.16, roll: 2 }),
          act: (S, u, f) => { H.comp.draw({ mad: true, grin: true, text: "PRICE: ANY" }); S.say("Any price!", W(3, "whatever") - 2, 34, { x: 0.55, y: 3.05, z: -2.2, w: 1.1, h: 0.44, tail: "left" }); } },
        // 8 · In minutes, the Dow falls…: whip to the plaza — the DOW billboard line plunges, people look up
        { set: "plaza", word: [4, "In"], lead: 3, trans: "whip", dir: 1, light: "day", cam: CAM.fit([0, 3.4, -4.5], { w: 7.6, a0: -10, a1: -4, e0: -4, e1: 0, push: 0.08 }),
          act: (S, u, f) => { const k = E.prog(f, S.a, W(4, "points.")); H.board.draw({ curve: crash, t: 0.5 + 0.5 * k, label: "DOW", down: k > 0.15, ticker: "DJIA ▼ " + Math.round(k * 9) + "%" });
            for (const [id, x, z, ph] of [["walk1", -1.4, -1.6, 0], ["walk2", 0.3, -1.2, 1], ["walk3", 1.6, -1.8, 2]]) S.actor(id, { x, z, expr: k > 0.3 ? "shock" : "neutral", look: 0, headTilt: -0.15 }); } },
        // 9 · …almost a thousand points.: push to the board — −1,000 smashes in; shake
        { set: "plaza", word: [4, "thousand"], lead: 4, steady: true, light: "day", cam: CAM.fit([0, 5.4, -6.0], { w: 4.2, a0: -4, a1: 2, elev: 0, push: 0.12, roll: -3 }),
          act: (S, u, f) => { H.board.draw({ curve: crash, t: 1, label: "DOW", down: true, ticker: "DJIA ▼ 9%" }); S.kick(W(4, "points.") - 2, 0.2);
            S.pop("impact", W(4, "thousand") - 2, 30, { x: 0.6, y: 6.1, z: -5.4, w: 2.2, h: 0.8, text: "DOW −9%!" }); } },
        // 10 · Your stock slides.: dissolve to the patio — the laptop line slides, you sweat
        { set: "patio", word: [5, "Your"], lead: 3, trans: "dissolve", light: "golden", cam: CAM.fit([-0.1, 1.3, -1.0], { w: 2.4, a0: 12, a1: 4, elev: 5, push: 0.12 }),
          act: (S, u, f) => { const k = E.prog(f, S.a, W(5, "fires.")); H.lap.draw({ curve: tChart, t: 0.6 + 0.4 * k, label: "$" + (40.13 - 4.5 * k).toFixed(2), down: true, ticker: "STOP-LOSS: ARMED" });
            S.actor("you", { x: -0.45, z: -1.0, expr: "nervous", look: 0.5 }); S.pop("sweat", W(5, "slides.") - 2, 24, { x: -0.2, y: 1.8, z: -0.9, w: 0.2, h: 0.3 }); } },
        // 11 · Your safety net fires.: insert on the laptop — STOP TRIGGERED, zap
        { set: "patio", word: [5, "fires."], lead: 3, steady: true, coc: 11, light: "golden", cam: CAM.fit([0.15, 1.0, -0.9], { w: 1.0, a0: -6, a1: 0, elev: 10, push: 0.15 }),
          act: (S, u, f) => { H.lap.draw({ curve: tChart, t: 1, label: "SELLING…", down: true, ticker: "STOP TRIGGERED" }); S.kick(W(5, "fires.") + 1, 0.12);
            S.pop("zap", W(5, "fires."), 18, { x: 0.15, y: 1.2, z: -0.7, w: 0.8, h: 0.6 }); S.pop("label", W(5, "fires.") + 2, 22, { x: 0.15, y: 1.42, z: -0.7, w: 0.8, h: 0.24, text: "SELL!", bg: RED, col: "#ffffff" }); } },
        // 12 · And your shares sell for one cent.: smash to the violet shaft — the block drops the whole ladder; SOLD: 1¢
        { set: "shaft", word: [6, "And"], lead: 2, trans: "smash", light: SHAFT, cam: CAM.fit([-0.4, 2.6, 0], { w: 4.6, a0: -20, a1: -12, e0: 10, e1: 4, push: 0.06 }),
          act: (S, u, f) => { const t = W(6, "cent."); const y = fallY(f, S.a + 6, t); setBlock(y); S.kick(t + 1, 0.2);
            S.pop("impact", t, 28, { x: 0.4, y: 1.9, z: 0.7, w: 1.3, h: 0.5, text: "SOLD: 1¢" }); S.pop("puff", t + 1, 20, { x: 0, y: 0.4, z: 0.4, w: 2.2, h: 0.7 }); } },
        // 13 · How?: back on the patio — you in shock, a question mark
        { set: "patio", word: [7, "How?"], lead: 3, light: "golden", cam: CAM.fit([-0.45, 1.5, -1.0], { w: 1.5, a0: -10, a1: -4, elev: 2, push: 0.18 }),
          act: (S, u, f) => { H.lap.draw({ curve: tChart, t: 1, label: "SOLD @ $0.01", down: true }); S.actor("you", { x: -0.45, z: -1.0, expr: "shock", prop: "shrug", look: 0.2 });
            S.pop("question", W(7, "How?") - 2, 30, { x: 0.1, y: 2.0, z: -0.9, w: 0.4, h: 0.55 }); } },
        // 14 · Nothing about the company changed.: whip to the plaza — the company tower, calm, sunny; SAME COMPANY
        { set: "plaza", word: [7, "Nothing"], lead: 3, trans: "whip", dir: -1, light: "day", cam: CAM.fit([13.6, 4.6, -7.4], { w: 9.5, a0: -32, a1: -24, e0: -4, e1: 0, push: 0.06 }),
          act: (S, u, f) => { S.pop("label", W(7, "company") - 3, 40, { x: 13.2, y: 6.3, z: -6.2, w: 3.2, h: 0.75, text: "SAME COMPANY", bg: "#ffffff", col: INK, hold: true });
            S.pop("label", W(7, "changed.") - 2, 26, { x: 13.2, y: 5.4, z: -6.2, w: 3.2, h: 0.65, text: "NOTHING CHANGED", bg: GREEN, col: "#ffffff" }); } },
        // 15 · You see, a stop-loss…: push through to the violet stage — the STOP-LOSS sign rises in front of you
        { set: "shaft", word: [8, "You"], lead: 3, trans: "zoom", light: SHAFT, cam: CAM.fit([0.6, 1.8, 1.0], { w: 3.4, a0: 14, a1: 6, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.blk.visible = false; H.sign.visible = true; H.sign.position.y = -1.6 + 1.6 * E.back(E.prog(f, S.a, S.a + 14));
            S.actor("you", { x: -0.1, z: 1.3, expr: "smile_closed", prop: "point", look: 0.6 }); } },
        // 16 · …doesn't mean sell at ten percent down.: close on the sign front
        { set: "shaft", word: [8, "doesn't"], lead: 3, steady: true, coc: 9, light: SHAFT, cam: CAM.fit([1.1, 2.3, 1.0], { w: 2.3, a0: -6, a1: 0, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.blk.visible = false; H.sign.visible = true; S.pop("label", W(8, "mean") - 2, 24, { x: 1.1, y: 3.3, z: 1.2, w: 0.9, h: 0.3, text: "NOT THIS", bg: "#ffffff", col: INK }); } },
        // 17 · It means sell now, at any price.: the sign flips — SELL NOW. ANY PRICE.; you flinch
        { set: "shaft", word: [8, "It"], lead: 3, light: SHAFT, cam: CAM.fit([0.75, 2.0, 1.0], { w: 3.6, a0: 8, a1: 3, elev: 4, push: 0.1, roll: 2 }),
          act: (S, u, f) => { H.blk.visible = false; H.sign.visible = true; const t = W(8, "sell", 2); H.signFace.rotation.y = PI * E.back(E.prog(f, t - 6, t + 4)); S.kick(t + 3, 0.16);
            S.actor("you", { x: -0.1, z: 1.3, expr: f > t ? "shock" : "smile_closed", prop: f > t ? "shrug" : "point", look: 0.6 }); S.pop("exclaim", t + 3, 20, { x: 0.3, y: 2.1, z: 1.4, w: 0.3, h: 0.5 }); } },
        // 18 · Like yelling sold…: whip to the night auction barn — Earl yells SOLD!, gavel bang
        { set: "barn", word: [9, "Like"], lead: 3, trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([2.6, 1.6, 0.3], { w: 2.4, a0: -16, a1: -8, elev: 4, push: 0.12 }),
          act: (S, u, f) => { const t = W(9, "sold"); H.gavel.rotation.z = f < t ? 0.9 * E.ss(E.prog(f, t - 8, t)) : 0; S.kick(t + 1, 0.1);
            S.actor("earl", { x: 2.6, z: -0.6, expr: f > t ? "laugh" : "grin", prop: "up", look: -0.3 }); S.say("SOLD!", t - 2, 30, { x: 2.0, y: AH + 0.85, z: -0.3, w: 0.9, h: 0.5, tail: "right" });
            S.pop("label", W(9, "Like") - 2, 40, { x: 3.2, y: 2.45, z: -0.4, w: 1.0, h: 0.3, text: "EARL", bg: "#ffffff", col: INK }); } },
        // 19 · …after every real bidder has gone home.: wide — the last bidders stroll out, the barn door swings shut
        { set: "barn", word: [9, "after"], lead: 3, light: "lamp", cam: CAM.fit([-1.6, 1.6, 0.0], { w: 6.0, a0: 14, a1: 6, e0: 8, e1: 5, push: 0.06 }),
          act: (S, u, f) => { const d = E.ss(E.prog(f, S.a, W(9, "home.") - 4)), tc = W(9, "home.");
            for (const [id, x0, k] of [["walk1", -1.5, 0], ["walk2", -0.4, 8], ["walk3", 0.6, 16]]) { const dd = E.ss(E.prog(f, S.a + k, tc - 8 + k * 0.3)); if (dd < 0.98) S.actor(id, { x: E.lerp(x0, -4.6, dd), z: E.lerp(0.4, 1.6, dd), expr: "smile_closed", side: true, flip: true, mode: "march", phase: f * 0.05 }); }
            H.door.leaf.rotation.y = f < tc ? -1.3 : -1.3 * (1 - E.easeIn(E.prog(f, tc, tc + 5))); S.kick(tc + 5, 0.12); S.pop("puff", tc + 5, 16, { x: -4.6, y: 1.2, z: 1.6, w: 1.0, h: 1.4 });
            S.actor("earl", { x: 2.6, z: -0.6, expr: "grin", prop: "up", look: -0.5 }); } },
        // 20 · The only bids left were…: dissolve — glide along the bleachers: scarecrows holding 1¢ paddles
        { set: "barn", word: [10, "The"], lead: 3, trans: "dissolve", light: (u) => K.mixLight(K.light("lamp"), K.light("night"), 0.3), cam: CAM.fit([-0.8, 1.9, -1.9], { w: 4.4, a0: 22, a1: -10, elev: 6, push: 0.06 }),
          act: (S, u, f) => { H.crows.forEach((c, i) => { c.pad.rotation.z = 0.12 * Math.sin(f * 0.15 + i); });
            S.pop("label", W(10, "bids") - 3, 46, { x: -0.6, y: 3.25, z: -2.0, w: 1.6, h: 0.36, text: "BIDS LEFT", bg: "#ffffff", col: INK, hold: true }); } },
        // 21 · …fake penny placeholders, never meant to be filled.: insert on one scarecrow's 1¢ paddle — PLACEHOLDER
        { set: "barn", word: [10, "placeholders,"], lead: 4, steady: true, coc: 11, light: "lamp", cam: CAM.fit([-0.4, 2.3, -2.4], { w: 2.1, a0: -10, a1: -4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.pop("label", W(10, "placeholders,") - 2, 60, { x: -0.45, y: 3.1, z: -2.2, w: 1.3, h: 0.3, text: "PLACEHOLDER", bg: "#f4e6b8", col: "#8a3a2a", hold: true });
            S.pop("label", W(10, "never") - 2, 30, { x: -0.45, y: 1.75, z: -2.1, w: 1.4, h: 0.28, text: "NEVER FILLED", bg: RED, col: "#ffffff" }); } },
        // 22 · Your order grabbed one.: your order ticket flies in and sticks to the scarecrow's paddle — MATCHED!
        { set: "barn", word: [11, "Your"], lead: 3, light: "lamp", cam: CAM.fit([-0.3, 2.2, -2.0], { w: 2.0, a0: 16, a1: 8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const t = W(11, "one."), k = E.easeOut(E.prog(f, S.a, t)); H.ticket.visible = true; H.ticket.position.set(E.lerp(2.0, -0.18, k), E.lerp(1.3, 2.52, k) + 0.4 * Math.sin(k * PI), E.lerp(1.2, -2.38, k)); H.ticket.rotation.z = (1 - k) * 6;
            S.kick(t + 1, 0.14); S.pop("impact", t, 24, { x: -0.2, y: 3.2, z: -2.0, w: 1.1, h: 0.45, text: "MATCHED!" }); } },
        // 23 · Minutes later, the stock was back near forty.: whip to the violet shaft — the block springs back up; green arrow
        { set: "shaft", word: [12, "Minutes"], lead: 3, trans: "whip", dir: -1, light: SHAFT, cam: (u, lf, f) => { const y = E.lerp(YBOT + 0.4, YTOP - 0.3, E.ss(E.prog(f, W(12, "stock") - 4, W(12, "forty.")))); return { p: [2.6, y + 1.0, 5.4], t: [-0.3, y + 0.1, 0], fov: 40 }; },
          act: (S, u, f) => { const y = E.lerp(YBOT + 0.4, YTOP - 0.3, E.ss(E.prog(f, W(12, "stock") - 4, W(12, "forty.")))); setBlock(y); H.up.visible = true; H.up.position.y = y - 1.0;
            S.pop("label", W(12, "forty.") - 2, 30, { x: 0.9, y: y + 1.3, z: 0.6, w: 1.4, h: 0.4, text: "BACK ≈ $40", bg: GREEN, col: "#ffffff", hold: true }); } },
        // 24 · So the exchanges canceled every trade…: dissolve to the olive rule stage — the stamp slams CANCELED on your ticket
        { set: "rule", word: [13, "So"], lead: 2, trans: "dissolve", light: RULE, cam: CAM.fit([1.2, 1.5, 0.0], { w: 5.0, a0: -10, a1: -4, e0: 12, e1: 8, push: 0.06 }),
          act: (S, u, f) => { const t = W(13, "canceled"), k = E.easeIn(E.prog(f, t - 6, t)); H.sYou.position.y = f < t ? E.lerp(3.2, 1.25, k) : 1.25 + 1.9 * E.ss(E.prog(f, t + 6, t + 18));
            H.tYou.draw({ who: "YOU", p: "1¢", off: "−99.9%", stamp: f >= t ? "CANCELED" : undefined }); S.kick(t, 0.16); S.pop("impact", t, 24, { x: RX(99), y: 2.2, z: 0.2, w: 1.4, h: 0.5, text: "CANCELED!" }); } },
        // 25 · …over sixty percent off.: low along the ruler to the red 60% post
        { set: "rule", word: [13, "over"], lead: 3, steady: true, coc: 9, light: RULE, cam: CAM.fit([RX(60), 1.2, 0.5], { w: 2.6, a0: 28, a1: 20, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.tYou.draw({ who: "YOU", p: "1¢", off: "−99.9%", stamp: "CANCELED" }); S.pop("label", W(13, "sixty") - 2, 34, { x: RX(60) + 0.25, y: 1.6, z: 0.6, w: 1.3, h: 0.32, text: "60% OR MORE", bg: RED, col: "#ffffff" }); } },
        // 26 · Yours too.: you beside your cancelled ticket — relief; "Phew!"
        { set: "rule", word: [13, "Yours"], lead: 3, light: RULE, cam: CAM.fit([RX(99) - 0.3, 1.4, 0.2], { w: 2.2, a0: -14, a1: -8, elev: 3, push: 0.14 }),
          act: (S, u, f) => { H.tYou.draw({ who: "YOU", p: "1¢", off: "−99.9%", stamp: "CANCELED" }); S.actor("you", { x: RX(99) - 0.85, z: 0.3, expr: "relief_open", prop: "up", look: 0.4 });
            S.say("Phew!", W(13, "Yours") - 1, 26, { x: RX(99) - 0.55, y: AH + 0.7, z: 0.4, w: 0.8, h: 0.42, tail: "right" }); } },
        // 27 · But your neighbor sold fifty-nine percent down.: whip to the patio fence — Hal holds his ticket, −59%
        { set: "patio", word: [14, "But"], lead: 3, trans: "whip", dir: 1, light: "golden", cam: CAM.fit([3.9, 1.5, -2.3], { w: 2.4, a0: -24, a1: -16, elev: 3, push: 0.12 }),
          act: (S, u, f) => { S.actor("hal", { x: 4.1, z: -2.4, expr: f > W(14, "down.") ? "nervous" : "grin", prop: "paper", look: -0.4 });
            S.pop("label", W(14, "neighbor") - 2, 40, { x: 4.1, y: 2.4, z: -2.2, w: 1.6, h: 0.3, text: "HAL, NEXT DOOR", bg: "#ffffff", col: INK });
            S.pop("label", W(14, "fifty-nine") - 2, 40, { x: 3.4, y: 1.4, z: -2.0, w: 0.9, h: 0.36, text: "−59%", bg: RED, col: "#ffffff", hold: true }); } },
        // 28 · His trade stood.: the olive stage — Hal's ticket just short of the 60% line; the giant stamp slams STANDS, Hal falls flat
        { set: "rule", word: [14, "His"], lead: 3, trans: "cut", light: RULE, cam: CAM.fit([RX(59) - 0.6, 1.5, 0.1], { w: 3.0, a0: 14, a1: 8, elev: 6, push: 0.12 }),
          act: (S, u, f) => { const t = W(14, "stood."), k = E.easeIn(E.prog(f, t - 7, t)); H.sHal.position.y = f < t ? E.lerp(3.2, 1.25, k) : 1.25; H.tYou.draw({ who: "YOU", p: "1¢", off: "−99.9%", stamp: "CANCELED" });
            H.tHal.draw({ who: "HAL", p: "$16.45", off: "−59%", stamp: f >= t ? "STANDS" : undefined });
            S.actor("hal", { x: RX(59) - 1.35, z: 0.35, expr: f >= t ? "dazed" : "nervous", mode: f >= t + 2 ? "fall" : "stand", look: 0.4 });
            S.kick(t, 0.3); S.pop("impact", t, 26, { x: RX(59) - 0.5, y: 2.3, z: 0.3, w: 1.3, h: 0.5, text: "STANDS!" }); S.pop("stars", t + 3, 22, { x: RX(59) - 1.35, y: 0.8, z: 0.5, w: 0.8, h: 0.4 }); } },
      ];
    })(),
  };
};
