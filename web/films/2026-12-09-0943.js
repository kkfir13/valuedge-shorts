// "Worse Than Zero" — the City of Glasgow Bank failure, 1878.
// Documented: the bank (Glasgow) reported 133 branches and announced a 12 per cent dividend in June 1878 (University of
// Glasgow Archives; Wikipedia); it closed on 1-2 October 1878 (Glasgow Archives; Electric Scotland history; Wikipedia);
// its balance sheets were falsified (directors convicted, 1879); accountants found a deficiency of over £5 million
// (£5.19m; Bank of England Quarterly Bulletin 2015; Electric Scotland; Glasgow Archives); its shareholders had unlimited
// liability; the liquidators called £500 per share (Nov 1878; BoE; Electric Scotland "£500 per cent") and then £2,250 per
// share (April 1879; BoE; The Spectator 12 April 1879); most shareholders were ruined; the Companies Act 1879 introduced
// reserve liability, capping what a shareholder could be made to pay (BoE; LSE research).
// Invented for illustration: Hamish the grocer, his shop, Mrs Mac, his friend Rab, the frying-pan ledger, the gauge
// shaft and every sign and place design. No logos, no real person appears.
// Worlds: Hamish's 1878 grocery (counter, barrels, shelves, framed share); a grey Glasgow street of brick and stone ending
// at the marble bank front (cold day, storm morning); the bank's marble banking hall (teller counter, branch map);
// a lamplit back office with a stove and a ledger frying in a pan; Rab's blue parlour (analogy); and a deep-green
// metaphor stage: a giant value gauge (+ / £0 / −£500 / −£2,750) with a platform that sinks, a safe of BANK DEBTS chained
// under it, and a steel LIMIT beam that slides in.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#c8323a", GOLD = "#f2c14e", CREAM = "#f6f1e4", GREEN = "#2f8a5a", DEEP = "#24503f", STONE = "#d6cfc0", TARTAN = "#2f5a8a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };
  const tx = (B, s, bg, fg, w, h) => B.textTex(s, bg, fg, 1024, Math.round((1024 * h) / w));
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };

  // bank share certificate (optionally stamped)
  const certPaint = (c, w, h, q) => { c.fillStyle = "#f3ead0"; c.fillRect(0, 0, w, h); c.strokeStyle = "#2a4a7a"; c.lineWidth = 30; c.strokeRect(16, 16, w - 32, h - 32); c.lineWidth = 7; c.strokeRect(56, 56, w - 112, h - 112);
    ctr(c); c.fillStyle = "#1f3a66"; c.font = `bold ${Math.round(h * 0.1)}px Georgia, serif`; c.fillText(q.top ?? "CITY OF GLASGOW BANK", w / 2, h * 0.27);
    c.font = `bold ${Math.round(h * 0.16)}px Georgia, serif`; c.fillText(q.t ?? "ONE SHARE", w / 2, h * 0.52); c.font = `italic ${Math.round(h * 0.09)}px Georgia, serif`; c.fillText(q.y ?? "£100 · 1878", w / 2, h * 0.75);
    if (q.s) { c.save(); c.translate(w / 2, h * 0.52); c.rotate(-0.22); c.strokeStyle = RED; c.fillStyle = RED; c.lineWidth = 16; c.strokeRect(-w * 0.42, -h * 0.13, w * 0.84, h * 0.26);
      c.font = `bold ${Math.round(h * 0.15)}px "Arial Black", sans-serif`; c.fillText(q.s, 0, 4); c.restore(); } };
  // liquidators' letter
  const letterPaint = (c, w, h, q) => { c.fillStyle = "#fbf7ee"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.065)}px Georgia, serif`; c.fillText("THE LIQUIDATORS", w / 2, h * 0.1);
    c.font = `${Math.round(h * 0.05)}px Georgia, serif`; c.fillText("City of Glasgow Bank", w / 2, h * 0.18); c.fillStyle = "#b8b0a0"; for (let i = 0; i < 3; i++) c.fillRect(w * 0.12, h * (0.26 + i * 0.05), w * 0.76, h * 0.012);
    c.fillStyle = RED; c.font = `bold ${Math.round(h * 0.15)}px "Arial Black", sans-serif`; c.fillText(q.a ?? "PAY £500", w / 2, h * 0.53); c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.085)}px Georgia, serif`; c.fillText(q.b ?? "FOR EVERY SHARE", w / 2, h * 0.7);
    c.font = `italic ${Math.round(h * 0.055)}px Georgia, serif`; c.fillText(q.d ?? "November 1878", w / 2, h * 0.86); };
  // branch map: a rough Scotland outline filling with dots
  const mapPaint = (c, w, h, q) => { c.fillStyle = "#e9f1f4"; c.fillRect(0, 0, w, h); c.fillStyle = "#8fbf7a"; c.beginPath();
    const pts = [[0.42, 0.08], [0.58, 0.1], [0.66, 0.2], [0.6, 0.3], [0.7, 0.42], [0.66, 0.55], [0.74, 0.66], [0.66, 0.8], [0.52, 0.92], [0.4, 0.86], [0.32, 0.72], [0.38, 0.6], [0.28, 0.5], [0.34, 0.38], [0.26, 0.26], [0.34, 0.16]];
    pts.forEach(([x, y], i) => (i ? c.lineTo(w * x, h * y) : c.moveTo(w * x, h * y))); c.closePath(); c.fill(); c.strokeStyle = "#4a7a4a"; c.lineWidth = 6; c.stroke();
    const n = q.n ?? 0; for (let i = 0; i < n; i++) { const a = Math.sin(i * 12.9898) * 43758.5453, b = Math.sin(i * 78.233) * 12345.678; const fx = a - Math.floor(a), fy = b - Math.floor(b);
      const x = 0.36 + fx * 0.3, y = 0.2 + fy * 0.62; c.fillStyle = RED; c.beginPath(); c.arc(w * x, h * y, w * 0.012, 0, 7); c.fill(); }
    ctr(c); c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.075)}px Georgia, serif`; c.fillText(`${n} BRANCHES`, w / 2, h * 0.96 - h * 0.02); };
  // ledger page
  const ledgerPaint = (c, w, h, q) => { c.fillStyle = "#f4ecd6"; c.fillRect(0, 0, w, h); c.strokeStyle = "#c8a8a8"; c.lineWidth = 3; for (let i = 1; i < 12; i++) { c.beginPath(); c.moveTo(0, h * i / 12); c.lineTo(w, h * i / 12); c.stroke(); }
    c.strokeStyle = RED; c.beginPath(); c.moveTo(w * 0.62, 0); c.lineTo(w * 0.62, h); c.stroke(); ctr(c); c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.09)}px Georgia, serif`; c.fillText("LEDGER · 1878", w / 2, h * 0.1);
    c.fillStyle = q.red ? RED : INK; c.font = `bold ${Math.round(h * 0.17)}px "Arial Black", sans-serif`; c.fillText(q.t ?? "", w / 2, h * 0.5); c.font = `bold ${Math.round(h * 0.12)}px Georgia, serif`; c.fillText(q.b ?? "", w / 2, h * 0.75); };
  // the paper Rab wants signed
  const loanPaint = (c, w, h, q) => { c.fillStyle = "#fbf7ee"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.1)}px Georgia, serif`; c.fillText("RAB'S LOAN", w / 2, h * 0.14);
    c.font = `${Math.round(h * 0.07)}px Georgia, serif`; c.fillText("I will pay what Rab owes", w / 2, h * 0.32); c.font = `bold ${Math.round(h * 0.12)}px Georgia, serif`; c.fillText("LIMIT:", w * 0.36, h * 0.55);
    if (q.none) { c.fillStyle = RED; c.font = `bold ${Math.round(h * 0.14)}px "Arial Black", sans-serif`; c.fillText("NONE", w * 0.68, h * 0.55); } else { c.fillStyle = "#9a9080"; c.fillRect(w * 0.52, h * 0.6, w * 0.34, h * 0.012); }
    c.strokeStyle = INK; c.lineWidth = 6; c.fillStyle = "#9a9080"; c.fillRect(w * 0.15, h * 0.84, w * 0.7, h * 0.01); const k = q.sig ?? 0;
    if (k > 0) { c.beginPath(); for (let i = 0; i <= 40 * k; i++) { const x = w * (0.2 + 0.6 * (i / 40)), y = h * (0.78 + 0.04 * Math.sin(i * 0.9)); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } };
  // value gauge for the metaphor stage: world y 0..7.2; zero at y=4.2
  const Y0 = 4.2, Y5 = 3.2, Y27 = 0.55;
  const gaugePaint = (c, w, h) => { const Y = (y) => ((7.2 - y) / 7.2) * h; c.fillStyle = "#f2ecdc"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#cfe8cf"; c.fillRect(0, 0, w, Y(Y0)); c.fillStyle = "#f3c9c4"; c.fillRect(0, Y(Y0), w, h - Y(Y0));
    c.fillStyle = INK; c.fillRect(0, Y(Y0) - 8, w, 16); ctr(c);
    c.font = `bold ${Math.round(w * 0.1)}px "Arial Black", sans-serif`; c.fillStyle = GREEN; c.fillText("+", w * 0.18, Y(6.2)); c.fillStyle = INK; c.fillText("£0", w * 0.17, Y(Y0) - w * 0.08);
    c.fillStyle = RED; c.font = `bold ${Math.round(w * 0.065)}px "Arial Black", sans-serif`; c.fillText("−£500", w * 0.18, Y(Y5) + w * 0.06); c.fillRect(0, Y(Y5) - 4, w * 0.36, 8);
    c.fillText("−£2,750", w * 0.2, Y(Y27) + w * 0.08); c.fillRect(0, Y(Y27) - 4, w * 0.4, 8);
    c.fillStyle = "#c9b8a8"; for (let y = 0.3; y < 7.2; y += 0.3) c.fillRect(w * 0.88, Y(y) - 2, w * 0.12, 4); };

  // a flying envelope
  const envelope = (B) => { const g = hide(B.dyn(B.grp(0, 0, 0, 0, 1))); B.box(0.44, 0.03, 0.3, "#fbf7ee", 0, 0, 0, { in: g }); B.ball(0.04, RED, 0, 0.03, 0, { in: g, sy: 0.4 }); return g; };

  return {
    cast: {
      hamish: { jacket: "#3a6a4a", pants: "#4a3a2a", boots: "#2a1e16", hat: "cap", cap: "#6a5a44", capColor: "#6a5a44", skin: "#f2c9a0", moustache: "#b8642a", build: "stout", buttons: GOLD },
      mrsmac: { jacket: "#7a3a5a", pants: "#3b3f52", boots: "#2a2a2a", hat: "bonnet", cap: "#e8dcc0", hair: "#8a8a8a", dress: "#7a3a5a", skin: "#f0c8a8" },
      teller: { jacket: "#22252e", pants: "#22252e", boots: "#111111", hat: "hair", hair: "#3a2a1e", skin: "#e8b890", moustache: "#3a2a1e", buttons: GOLD },
      rab: { jacket: "#8a3a2a", pants: "#4a4a3a", boots: "#2a1e16", hat: "bowler", cap: "#2a2a30", skin: "#e8b890", moustache: "#4a3a2a" },
      gent: { jacket: "#2a2d3a", pants: "#2a2d3a", boots: "#111111", hat: "tophat", cap: "#1a1a22", skin: "#f0c8a8", moustache: "#9a9a9a" },
      lass: { jacket: "#3a5a8a", pants: "#3b3f52", boots: "#2a2a2a", hat: "bonnet", cap: "#d8c8a8", hair: "#7a4a2a", dress: "#3a5a8a", skin: "#f5d0b0" },
      worker: { jacket: "#6a5a3a", pants: "#3a3a30", boots: "#2a2a2a", hat: "cap", cap: "#3a3a3a", capColor: "#3a3a3a", skin: "#d8a070" },
    },
    sets: {
      // Hamish's grocery, Glasgow 1878
      shop: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#5a6a3a", w: 10, d: 8, h: 4.2, windows: [-3.4], doorX: 3.6 });
        B.prop.counter({ x: -0.5, z: -1.6, w: 5, col: "planks:#7a5232", top: "#3a2418" });
        B.prop.shelf({ x: -2.4, z: -3.75, w: 2.2, fill: "bottles" }); B.prop.shelf({ x: 0.3, z: -3.75, w: 2.2 });
        for (let i = 0; i < 8; i++) B.box(0.22, 0.3, 0.22, ["#c8323a", "#e8c070", "#3a6a8a", "#f4efe2"][i % 4], -3.2 + i * 0.22, 2.2, -3.65);
        B.prop.barrel({ x: -3.9, z: -0.4 }); B.prop.barrel({ x: -3.2, z: 0.3 }); B.prop.crate({ x: 3.4, z: -1.2, label: "OATS" }); B.prop.crate({ x: 3.6, z: -0.3, label: "TEA" }); B.prop.crate({ x: 3.4, y: 0.8, z: -1.2, label: "SUGAR" });
        B.plate(3.6, 0.55, tx(B, "HAMISH · GROCER", "#2a3a2a", GOLD, 3.6, 0.55), -1.0, 3.6, -3.92, { d: 0.04, edge: GOLD });
        H.wall = live(B, 0.8, 0.55, 2.0, 2.7, -3.9, certPaint, { frame: "#c9a44a" });
        H.cert = live(B, 0.5, 0.34, -0.2, 1.13, -1.45, certPaint, { frame: "#c9a44a" });
        H.env = envelope(B); H.env2 = envelope(B);
        H.letter = live(B, 0.62, 0.8, 0, 1.6, -1.2, letterPaint, { frame: "#d8d0c0" }); hide(H.letter.p);
        H.coin = hide(B.prop.coin({ x: 0, y: 0, z: 0, r: 0.08 }));
        B.prop.lamp({ kind: "hang", x: -0.5, y: 4.2, z: -1.4, cord: 1.2, col: "#c9a44a", intensity: 3, dist: 10 }); B.lamp(0, 3.4, 2.5, "#fff0d8", 1.4, 10);
      },
      // grey Glasgow street ending at the bank's marble front
      street: (B) => {
        B.set.street({ style: ["brick", "victorian"], seed: 78, length: 30, signs: ["DRAPER", "TEA ROOM", "BOOTMAKER", "INN", "PRINTER", "CHEMIST", "TOBACCO", "BAKER"], ground: "cobble", end: false });
        B.box(11, 8.5, 2, "marble:" + STONE, 0, 0, -16); B.box(11.4, 0.5, 2.4, "marble:#c8c0b0", 0, 8.5, -16);
        for (const cx of [-4, -2.2, 2.2, 4]) B.cyl(0.32, 0.36, 6, "marble:#ece6da", cx, 0.5, -14.7, { seg: 16 });
        B.box(11, 0.5, 1.6, "marble:#c8c0b0", 0, 0, -14.4); B.box(10, 0.5, 1.4, "marble:#d8d0c4", 0, 6.5, -14.8);
        B.plate(7.2, 0.8, tx(B, "CITY OF GLASGOW BANK", "#24324a", GOLD, 7.2, 0.8), 0, 7.4, -14.95, { d: 0.05, edge: GOLD });
        H.door = B.prop.door({ x: 0, y: 0.5, z: -14.94, w: 2.4, h: 3.4, col: "planks:#3a2418" });
        H.closed = hide(B.dyn(B.plate(1.3, 0.55, tx(B, "CLOSED", CREAM, RED, 1.3, 0.55), 0, 2.4, -14.82, { d: 0.03, edge: RED })));
        B.prop.lampPost({ x: 3.6, z: -8 }); B.prop.lampPost({ x: -3.6, z: -4 });
      },
      // the marble banking hall
      hall: (B) => {
        B.set.room({ style: "bank", w: 12, d: 9, h: 5.5, door: false });
        for (const cx of [-4.8, 4.8]) for (const cz of [-3.6, 0]) B.cyl(0.38, 0.42, 5.5, "marble:#ece6da", cx, 0, cz, { seg: 18 });
        B.prop.counter({ x: 0.6, z: -1.9, w: 5.2, h: 1.2, col: "marble:#cbbfa8", top: "panel:#5a3a24" });
        for (const gx of [-1.9, 3.1]) B.box(0.08, 1.2, 0.08, "#c9a44a", gx, 1.2, -1.9);
        B.plate(6.4, 0.7, tx(B, "CITY OF GLASGOW BANK", "#24324a", GOLD, 6.4, 0.7), 0.6, 4.6, -4.42, { d: 0.04, edge: GOLD });
        H.map = live(B, 2.2, 2.6, -3.1, 2.6, -4.4, mapPaint, { frame: "#5a3a24", init: { n: 0 } });
        H.coins = B.prop.coinStack({ x: 0.2, y: 1.2, z: -1.75, n: 12, r: 0.12 });
        H.cert = live(B, 0.5, 0.34, 0, 1.4, 0, certPaint, { frame: "#c9a44a" });
        for (const lx of [-2, 2.6]) B.prop.lamp({ kind: "hang", x: lx, y: 5.5, z: -1.2, cord: 1.6, col: "#c9a44a", intensity: 3, dist: 11 });
        B.prop.rug({ x: 0.4, z: 0.6, w: 4, d: 2.4, col: "#8c2b3a" }); B.lamp(0, 4, 3, "#fff0d8", 1.4, 12);
      },
      // a lamplit back office with a stove: the ledger fries in a pan
      office: (B) => {
        B.set.room({ style: "office", w: 8, d: 6, h: 3.8, windows: [-2.6], door: false });
        B.box(1.3, 0.95, 0.9, "#2a2a2e", 0, 0, -2.3); B.cyl(0.12, 0.12, 3.0, "#2a2a2e", 0, 0.95, -2.6); B.box(0.7, 0.45, 0.05, "#120c0a", 0, 0.2, -1.84);
        H.fire = B.dyn(B.grp(0, 0.22, -1.82, 0, 0.6)); B.cone(0.24, 0.55, "#ff7a2a", -0.16, 0, 0, { in: H.fire }); B.cone(0.28, 0.7, "#ffb03a", 0.1, 0, 0, { in: H.fire }); B.cone(0.14, 0.4, "#ffe27a", 0.04, 0, 0.05, { in: H.fire });
        B.lamp(0, 0.7, -1.2, "#ff9a4a", 4, 6);
        H.pan = B.dyn(B.grp(0, 0.97, -2.2, 0, 1)); B.cyl(0.42, 0.36, 0.1, "#3a3a40", 0, 0, 0, { in: H.pan, seg: 22 }); B.box(0.6, 0.05, 0.08, "#3a3a40", 0.68, 0.06, 0, { in: H.pan });
        H.book = B.dyn(B.grp(0, 0.1, 0, 0, 1, H.pan)); B.box(0.52, 0.12, 0.38, "#8a2a2a", 0, 0, 0, { in: H.book }); B.box(0.48, 0.1, 0.35, "#f4ecd6", 0.02, 0.01, 0, { in: H.book });
        B.prop.desk({ x: 2.2, z: -2.1, w: 1.8 }); B.prop.lamp({ kind: "desk", x: 2.9, y: 0.78, z: -2.3, intensity: 4 });
        H.ledger = live(B, 0.95, 0.65, 2.0, 1.15, -2.05, ledgerPaint, { frame: "#8a2a2a", rx: -0.25 });
        B.prop.chair({ x: 2.2, z: -1.3, ry: Math.PI }); B.prop.shelf({ x: -2.6, z: -2.75 });
      },
      // Rab's blue parlour (analogy)
      parlour: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#3a5a7a", w: 8, d: 6, h: 3.6, windows: [2.4], door: false });
        B.prop.rug({ x: 0, z: -0.8, w: 3.6, d: 2.4, col: TARTAN });
        B.prop.table({ x: 0, z: -1.5, w: 1.4, d: 0.8 }); B.prop.chair({ x: -1.1, z: -1.5, ry: Math.PI / 2 }); B.prop.chair({ x: 1.1, z: -1.5, ry: -Math.PI / 2 });
        B.cyl(0.04, 0.04, 0.22, CREAM, -0.45, 0.78, -1.6); B.ball(0.05, "#ffd27a", -0.45, 1.04, -1.6); B.lamp(-0.45, 1.1, -1.4, "#ffc27a", 3, 6);
        B.box(1.9, 1.6, 0.45, "brick:#8a4a3a", -2.4, 0, -2.75); B.box(1.1, 0.9, 0.1, "#1a0f0a", -2.4, 0.1, -2.5); B.box(2.1, 0.12, 0.55, "planks:#4a2e1c", -2.4, 1.6, -2.72);
        H.pfire = B.dyn(B.grp(-2.4, 0.12, -2.45, 0, 0.8)); B.cone(0.24, 0.55, "#ff7a2a", -0.16, 0, 0, { in: H.pfire }); B.cone(0.28, 0.7, "#ffb03a", 0.1, 0, 0, { in: H.pfire }); B.lamp(-2.4, 0.7, -1.8, "#ff9a4a", 4, 7);
        H.loan = live(B, 0.62, 0.48, 0, 1.15, -1.3, loanPaint, { frame: "#c9b89a" });
        H.pen = B.dyn(B.grp(0, 0, 0, 0, 1)); B.cyl(0.012, 0.006, 0.22, INK, 0, 0, 0, { in: H.pen, rz: 0.6 });
      },
      // deep-green metaphor stage: the value gauge, the sinking platform, BANK DEBTS safe, the LIMIT beam
      shaft: (B) => {
        B.set.stage({ floor: "#d8cfbf", back: DEEP });
        B.plate(3.2, 7.2, (() => { const cv = document.createElement("canvas"); cv.width = 512; cv.height = 1152; gaugePaint(cv.getContext("2d"), 512, 1152); const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; })(), 0, 3.6, -2.3, { d: 0.08, edge: "#3a3a40" });
        H.plat = B.dyn(B.grp(0.7, Y0, -1.2, 0, 1)); B.box(1.5, 0.14, 1.2, "planks:#8a5a34", 0, -0.14, 0, { in: H.plat });
        H.debt = B.dyn(B.grp(2.2, Y0 - 1.9, -1.2, 0, 1)); B.prop.safe({ x: 0, z: 0, size: 1.0, in: H.debt, col: "#3a3f48" });
        B.plate(0.95, 0.3, tx(B, "BANK DEBTS", RED, CREAM, 0.95, 0.3), 0, 0.82, 0.47, { in: H.debt, d: 0.02 });
        B.cyl(0.03, 0.03, 1.5, "metal:#8a8f96", -0.2, 1.1, 0, { in: H.debt, rz: 0.55, seg: 6 });
        H.minis = [-2.6, -3.9, 3.6].map((mx, i) => { const g = B.dyn(B.grp(mx, Y0, -0.6 + i * 0.2, 0, 1)); B.box(1.0, 0.12, 0.9, "planks:#8a5a34", 0, -0.12, 0, { in: g }); return g; });
        H.cap = hide(B.dyn(B.grp(6, Y0 - 0.3, -1.2, 0, 1))); B.box(2.4, 0.3, 1.4, "metal:#8a8f96", 0, -0.15, 0, { in: H.cap }); B.plate(1.2, 0.26, tx(B, "LIMIT", INK, GOLD, 1.2, 0.26), 0, 0, 0.71, { in: H.cap, d: 0.02 });
        H.share = live(B, 0.6, 0.4, 0.7, 6, -1.0, certPaint, { frame: "#c9a44a", init: { top: "ANY COMPANY", t: "ONE SHARE", y: "TODAY" } }); hide(H.share.p);
        H.cert = live(B, 0.5, 0.34, 0, 0, 0, certPaint, { frame: "#c9a44a" }); hide(H.cert.p);
        B.lamp(0, 7, 3, "#fff0d8", 1.6, 16);
      },
    },
    shots: (() => {
      const tShare0 = W(0, "share"), tBill = W(0, "bill."), tGlas = W(1, "Glasgow,"), tYou1 = W(1, "You're"), tHam1 = W(1, "Hamish,"), tGrocer = W(1, "grocer"), tCity = W(1, "City"), tShares1 = W(1, "shares."),
        tA2 = W(2, "A"), tHund2 = W(2, "hundred"), tBr = W(2, "branches."), tA2b = W(2, "A", 1), tTwelve = W(2, "twelve"), tDiv = W(2, "dividend."),
        tHam3 = W(3, "Hamish"), tBrags = W(3, "brags"), tCust = W(3, "customers"), tPay3 = W(3, "pay"), tStop = W(3, "stop."),
        tThen4 = W(4, "Then,"), tOct = W(4, "October"), tDoors = W(4, "doors"), tShut = W(4, "shut."),
        tThe5 = W(5, "The"), tCooked = W(5, "cooked."), tOver = W(5, "Over"), tMill = W(5, "million"), tShort = W(5, "short."),
        tWorth = W(6, "Worthless"), tSo6 = W(6, "So"), tWorse = W(6, "worse"), tZero6 = W(6, "zero?"),
        tA7 = W(7, "A"), tLetter = W(7, "letter."), tFive7 = W(7, "five"), tPounds7 = W(7, "pounds"), tEvery = W(7, "every"), tOwn = W(7, "own."),
        tThen8 = W(8, "Then"), tAnother = W(8, "another."), tTwo = W(8, "Two"), tFifty = W(8, "fifty"), tMore = W(8, "more."),
        tYou9 = W(9, "You"), tCo = W(9, "co-signing"), tLoan = W(9, "loan"), tNo = W(9, "no"), tLimit = W(9, "limit."),
        tThe10 = W(10, "The"), tDebts10 = W(10, "debts"), tShH = W(10, "shareholders'"), tDebts10b = W(10, "debts."),
        tMost = W(11, "Most"), tRuined = W(11, "ruined."),
        tThe12 = W(12, "The"), tLaw = W(12, "law"), tCapped = W(12, "capped"), tOwe = W(12, "owe."),
        tToday = W(13, "Today,"), tWorst = W(13, "worst"), tHit = W(13, "hit"), tZero13 = W(13, "zero."),
        tIn = W(14, "In"), tGlas14 = W(14, "Glasgow,"), tZero14 = W(14, "zero"), tHappy = W(14, "happy"), tEnd = W(14, "ending."), tFollow = W(15, "Follow.");

      // envelope flight from the shop door to the counter (frame 0)
      const envAt = (k) => { const s = E.ss(k); return [E.lerp(3.6, 0.45, s), E.lerp(2.1, 1.14, s) + 0.7 * Math.sin(Math.PI * s), E.lerp(-3.5, -1.45, s)]; };
      const env0 = (f) => envAt(E.prog(f, 0, 40));
      // hamish behind his counter
      const ham = (S, o) => S.actor("hamish", { x: -0.5, z: -2.4, ...o });
      const shopBase = () => { H.cert.p.visible = true; H.cert.p.position.set(-0.2, 1.13, -1.45); H.cert.p.rotation.set(-Math.PI / 2, 0, 0.15); };
      // platform helpers on the shaft stage
      const shaft = (py, o = {}) => { H.plat.position.y = py; H.debt.visible = o.debt !== false; H.debt.position.y = py - 1.9; H.debt.visible = H.debt.visible && py - 1.9 > 0.2;
        H.minis.forEach((m, i) => { m.position.y = o.minis ? o.minis[i] : Y0; m.visible = o.minisOn !== false; }); };
      const minisActors = (S, o = {}) => { const cast = ["gent", "lass", "worker"]; H.minis.forEach((m, i) => S.actor(cast[i], { x: m.position.x, y: m.position.y, z: m.position.z, scale: 0.8, expr: o.expr?.[i] ?? "nervous", look: i === 2 ? -0.4 : 0.4, key: "m" + i })); };

      return [
        // 0 · frame 0: an envelope swoops in from the shop door, the camera follows it to the counter where Hamish's share lies; BILL
        { set: "shop", f: 0, light: "interior", steady: true,
          cam: (u, lf, f) => { const e = env0(f), k = E.ss(E.prog(f, 30, 58)); return { p: [E.lerp(e[0] + 0.9, 0.6, k), E.lerp(e[1] + 0.35, 1.95, k), E.lerp(e[2] + 1.7, 1.6, k)], t: [E.lerp(e[0], -0.2, k), E.lerp(e[1], 1.55, k), E.lerp(e[2], -1.8, k)], fov: 44, roll: 0 }; },
          act: (S, u, f) => { shopBase(); const e = env0(f); H.env.visible = true; H.env.position.set(...e); H.env.rotation.set(0, f * 0.25 * (1 - E.prog(f, 0, 40)), 0);
            if (f < 38) S.fx("speed", { x: e[0] + 0.4, y: e[1], z: e[2] - 0.3, w: 0.5, h: 0.25 });
            ham(S, { expr: f > tBill ? "shock" : f > 40 ? "nervous" : "smile", prop: f > tBill ? "shrug" : "hold", look: 0.1 });
            S.pop("label", tShare0, 40, { x: -0.9, y: 2.45, z: -1.6, w: 0.9, h: 0.3, text: "1 SHARE", bg: CREAM, col: "#1f3a66" });
            S.pop("label", tBill - 2, 30, { x: 0.6, y: 2.5, z: -1.5, w: 0.9, h: 0.4, text: "BILL", bg: RED, col: "#ffffff", hold: true, spin: 0.2 }); S.kick(40, 0.08); S.kick(tBill, 0.14); } },
        // 1 · Glasgow, 1878: whip to a grey stone street; Hamish strolls toward the marble bank; GLASGOW · 1878
        { set: "street", word: [1, "Glasgow,"], trans: "whip", dir: 1, light: "cold", cam: CAM.fit([0, 2.6, -4], { w: 5.2, a0: -12, a1: -4, e0: 8, e1: 5, push: 0.1 }),
          act: (S, u, f) => { H.door.leaf.rotation.y = -1.3; S.actor("hamish", { x: 0.4, z: -2.0 - 0.8 * u, mode: "stroll", phase: f * 0.05, expr: "grin", look: -0.2 });
            S.actor("gent", { x: -1.6, z: -5.5, expr: "neutral", look: 0.3 }); S.actor("lass", { x: 2.2, z: -7, expr: "smile", look: -0.3 });
            S.pop("label", tGlas + 4, 56, { x: 0, y: 4.3, z: -4.5, w: 2.2, h: 0.46, text: "GLASGOW · 1878", bg: CREAM, col: INK, hold: true }); } },
        // 2 · You're Hamish, a grocer: the shop, Hamish behind his counter tips his cap; HAMISH
        { set: "shop", word: [1, "You're"], light: "interior", cam: CAM.fit([-0.5, 1.7, -2.2], { w: 2.4, a0: -12, a1: -4, elev: 5, push: 0.12 }),
          act: (S, u, f) => { shopBase(); ham(S, { expr: "grin", prop: f > tGrocer ? "point" : "wave", wave: (f * 0.08) % 1, look: 0 });
            S.pop("label", tHam1 - 2, 44, { x: -0.5, y: 2.6, z: -2.2, w: 1.0, h: 0.34, text: "HAMISH", bg: GOLD, col: INK, hold: true }); S.pop("label", tGrocer, 26, { x: -1.4, y: 2.2, z: -2.0, w: 0.9, h: 0.28, text: "GROCER", bg: CREAM, col: INK }); } },
        // 3 · holding City of Glasgow Bank shares: whip into the marble banking hall, Hamish holds his share up proudly
        { set: "hall", word: [1, "City"], trans: "whip", dir: -1, light: "interior", cam: CAM.fit([0, 2.6, -2.0], { w: 4.6, a0: 14, a1: 6, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.cert.p.position.set(-0.55, 2.05, -0.3); H.cert.p.rotation.set(0, 0.15, 0); S.actor("hamish", { x: -0.8, z: -0.6, expr: "grin", prop: "up", look: 0.2 }); S.actor("teller", { x: 1.2, z: -2.6, expr: "smile", look: -0.3 });
            S.pop("sparks", tShares1, 18, { x: -0.55, y: 2.1, z: -0.2, w: 0.7, h: 0.5 }); } },
        // 4 · A hundred and thirty-three branches: the branch map on the wall fills with red dots; 133
        { set: "hall", word: [2, "A"], light: "interior", coc: 10, cam: CAM.fit([-3.1, 2.5, -4.3], { w: 2.6, a0: 8, a1: 2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.map.draw({ n: Math.round(133 * E.ss(E.prog(f, tHund2, tBr))) }); S.pop("label", tBr - 4, 30, { x: -3.1, y: 4.1, z: -4.1, w: 1.0, h: 0.42, text: "133", bg: GOLD, col: INK, hold: true }); S.kick(tBr, 0.06); } },
        // 5 · A twelve percent dividend: the teller slides a pile of coins to Hamish; 12% DIVIDEND
        { set: "hall", word: [2, "A", 1], light: "interior", cam: CAM.fit([0.2, 1.7, -1.6], { w: 2.8, a0: -14, a1: -6, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.cert.p.visible = false; const k = E.ss(E.prog(f, tA2b, tDiv)); H.coins.coins.forEach((c) => { c.position.z = E.lerp(0, 0.35, k); });
            S.actor("teller", { x: 1.2, z: -2.6, expr: "grin", prop: "point", look: -0.5 }); S.actor("hamish", { x: -0.6, z: -0.9, expr: f > tDiv ? "laugh" : "grin", prop: "fists", look: 0.4 });
            S.pop("label", tTwelve, 50, { x: 0.3, y: 2.7, z: -1.6, w: 1.7, h: 0.4, text: "12% DIVIDEND", bg: GOLD, col: INK, hold: true }); S.pop("coin", tDiv, 24, { x: 0.2, y: 1.8, z: -1.3, w: 0.8, h: 0.6 }); } },
        // 6 · Hamish brags so much: back in the shop, Hamish waves his share at a customer; "Twelve percent, lass!"
        { set: "shop", word: [3, "Hamish"], trans: "dissolve", light: "interior", cam: CAM.fit([-0.5, 1.75, -1.9], { w: 2.9, a0: 16, a1: 8, elev: 5, push: 0.1 }),
          act: (S, u, f) => { H.cert.p.visible = true; H.cert.p.position.set(-0.05, 2.15 + 0.05 * Math.sin(f * 0.5), -2.2); H.cert.p.rotation.set(0, 0, 0.12 * Math.sin(f * 0.4));
            ham(S, { expr: "laugh", prop: "up", look: 0.4 }); S.actor("mrsmac", { x: 0.7, z: -0.8, expr: "neutral", look: -0.6 });
            S.say("Twelve percent!", tBrags - 4, 34, { x: -1.0, y: AH + 1.0, z: -2.3, w: 1.0, h: 0.4, tail: "right" }); } },
        // 7 · customers pay him to stop: Mrs Mac slaps a coin on the counter; "Please, stop!"; Hamish blinks
        { set: "shop", word: [3, "customers"], light: "interior", cam: CAM.fit([0.1, 1.7, -1.5], { w: 3.0, a0: -10, a1: -4, elev: 5, push: 0.1 }),
          act: (S, u, f) => { shopBase(); H.coin.visible = true; const k = E.prog(f, tPay3, tPay3 + 10); H.coin.position.set(0.55, E.lerp(1.6, 1.15, k * k), -1.45); H.coin.rotation.set(Math.PI / 2 * k, 0, 0);
            ham(S, { expr: f > tStop ? "shock" : "grin", prop: "hold", look: 0.4 }); S.actor("mrsmac", { x: 0.8, z: -0.8, expr: "stern", prop: "point", look: -0.6 });
            S.say("Please, stop!", tCust, 36, { x: 0.55, y: AH + 0.95, z: -0.8, w: 1.0, h: 0.4, tail: "left" }); S.kick(tPay3 + 10, 0.06); S.pop("stars", tStop, 18, { x: -0.5, y: 2.1, z: -2.2, w: 0.5, h: 0.3 }); } },
        // 8 · Then, one October morning: whip to the street in storm light, a crowd waits at the bank; OCTOBER 1878
        { set: "street", word: [4, "Then,"], trans: "whip", dir: 1, light: "storm", cam: CAM.fit([0, 2.6, -11], { w: 5.6, a0: 14, a1: 6, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.door.leaf.rotation.y = -1.3; S.actor("hamish", { x: 0.3, z: -11.2, expr: "nervous", look: 0.2 }); S.actor("gent", { x: -1.3, z: -12, expr: "nervous", look: -0.2 });
            S.actor("lass", { x: 1.7, z: -12.3, expr: "nervous", look: 0.3 }); S.actor("worker", { x: -2.6, z: -11.3, expr: "neutral", look: 0.4 });
            S.pop("label", tOct - 4, 50, { x: 0, y: 5.4, z: -12, w: 2.4, h: 0.46, text: "OCTOBER 1878", bg: CREAM, col: INK, hold: true }); } },
        // 9 · the doors stay shut: close on the great door, it swings shut with a slam; CLOSED
        { set: "street", word: [4, "doors"], light: "storm", cam: CAM.fit([0, 2.3, -14.6], { w: 3.6, a0: -8, a1: 0, elev: 4, push: 0.12 }),
          act: (S, u, f) => { const k = E.prog(f, tDoors, tShut); H.door.leaf.rotation.y = -1.3 * (1 - k * k); H.closed.visible = f >= tShut;
            S.actor("hamish", { x: 0.9, z: -13.2, expr: f > tShut ? "shock" : "nervous", look: -0.3 }); S.kick(tShut, 0.28); S.pop("puff", tShut, 16, { x: 0, y: 0.8, z: -14.4, w: 2.4, h: 0.5 }); S.pop("impact", tShut + 2, 26, { x: 0, y: 4.4, z: -14.3, w: 1.4, h: 0.5, text: "SLAM!" }); } },
        // 10 · The books were cooked: a lamplit back office, the bank's ledger sizzles in a frying pan on the stove; COOKED
        { set: "office", word: [5, "The"], trans: "dissolve", light: "lamp", cam: CAM.fit([0, 1.2, -2.2], { w: 1.9, a0: 16, a1: 6, e0: 22, e1: 16, push: 0.1 }),
          act: (S, u, f) => { H.fire.scale.y = 0.6 + 0.12 * Math.sin(f * 0.7); H.book.position.y = 0.1 + 0.03 * Math.abs(Math.sin(f * 0.6)); H.pan.rotation.z = 0.03 * Math.sin(f * 0.5);
            S.fx("smoke", { x: 0, y: 1.5, z: -2.2, w: 0.7, h: 0.9 }); S.pop("sparks", tCooked, 16, { x: 0, y: 1.2, z: -2.1, w: 0.6, h: 0.4 });
            S.pop("label", tCooked - 4, 40, { x: 0, y: 2.0, z: -2.0, w: 1.4, h: 0.36, text: "COOKED BOOKS", bg: RED, col: "#ffffff", hold: true }); } },
        // 11 · Over five million pounds short: insert on the ledger page by the desk lamp; £5,000,000 + SHORT
        { set: "office", word: [5, "Over"], light: "lamp", coc: 11, steady: true, cam: CAM.fit([2.0, 1.15, -2.05], { w: 1.15, a0: 6, a1: 0, elev: 10, push: 0.1 }),
          act: (S, u, f) => { H.ledger.draw(f < tMill ? { t: "£5,000,000", b: "", red: 0 } : { t: "£5,000,000 +", b: f > tShort - 2 ? "SHORT" : "", red: 1 }); S.kick(tShort, 0.1); S.pop("arrow", tShort, 26, { x: 2.5, y: 1.5, z: -1.9, w: 0.18, h: 0.3, dir: "down" }); } },
        // 12 · Worthless shares: back in the shop under storm light, a red stamp hits Hamish's framed share: WORTHLESS
        { set: "shop", word: [6, "Worthless"], trans: "smash", light: "storm", coc: 10, cam: CAM.fit([1.5, 2.1, -3.0], { w: 2.6, a0: 8, a1: 2, elev: 3, push: 0.1 }),
          act: (S, u, f) => { shopBase(); H.wall.draw({ s: f > tWorth + 4 ? "WORTHLESS" : "" }); S.actor("hamish", { x: 1.2, z: -2.5, expr: "pained", look: 0.5 }); S.kick(tWorth + 4, 0.16); S.pop("burst", tWorth + 4, 16, { x: 2.0, y: 2.7, z: -3.8, w: 0.9, h: 0.6 }); } },
        // 13 · So what's worse than zero?: Hamish, finger on chin, a question mark; WORSE THAN £0?
        { set: "shop", word: [6, "So"], light: "storm", cam: CAM.fit([-0.5, 1.7, -2.3], { w: 2.0, a0: -8, a1: 0, elev: 4, push: 0.12 }),
          act: (S, u, f) => { shopBase(); H.wall.draw({ s: "WORTHLESS" }); ham(S, { expr: "nervous", prop: "chin", look: 0.3, headTilt: 8 });
            S.pop("question", tSo6 + 4, 40, { x: 0.0, y: AH + 1.0, z: -2.3, w: 0.32, h: 0.46 }); S.pop("label", tWorse, 40, { x: -0.5, y: 2.75, z: -2.1, w: 1.5, h: 0.34, text: "WORSE THAN £0?", bg: CREAM, col: RED, hold: true }); } },
        // 14 · A letter.: an envelope rockets in through the door and smacks Hamish on the forehead
        { set: "shop", word: [7, "A"], light: "storm", cam: CAM.fit([-0.2, 1.8, -2.4], { w: 2.4, a0: 10, a1: 4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { shopBase(); H.wall.draw({ s: "WORTHLESS" }); const k = E.prog(f, tA7 - 4, tLetter + 4); H.env.visible = true; H.env.position.set(E.lerp(3.6, -0.45, k), E.lerp(2.0, 2.05, k), E.lerp(-3.6, -2.2, k)); H.env.rotation.set(Math.PI / 2 * k, f * 0.3 * (1 - k), 0);
            ham(S, { expr: k >= 1 ? "dazed" : "nervous", prop: k >= 1 ? "shrug" : "hold", look: 0.4 }); S.kick(tLetter + 4, 0.18); S.pop("stars", tLetter + 4, 22, { x: -0.5, y: 2.3, z: -2.2, w: 0.6, h: 0.3 }); } },
        // 15 · Pay five hundred pounds for every share you own: insert on the letter; PAY £500 FOR EVERY SHARE
        { set: "shop", word: [7, "five"], light: "storm", coc: 11, steady: true, cam: CAM.fit([0, 1.6, -1.2], { w: 0.95, a0: -4, a1: 2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.letter.p.visible = true; H.letter.p.position.set(0, 1.6, -1.2); H.letter.p.rotation.set(0, 0, 0.03 * Math.sin(f * 0.6)); H.letter.draw({ a: f < tPounds7 ? "PAY £5.." : "PAY £500", b: f > tEvery - 2 ? "FOR EVERY SHARE" : "" }); S.kick(tPounds7, 0.08); } },
        // 16 · Then another.: a second envelope drops from above onto Hamish's head
        { set: "shop", word: [8, "Then"], trans: "flash", light: "storm", cam: CAM.fit([-0.5, 1.9, -2.4], { w: 2.2, a0: -10, a1: -4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { shopBase(); const k = E.prog(f, tThen8, tAnother + 4); H.env2.visible = true; H.env2.position.set(-0.5, E.lerp(4.0, 3.32, k * k), -2.4); H.env2.rotation.set(0, f * 0.2, 0);
            ham(S, { expr: k >= 1 ? "dazed" : "shock", prop: "shrug", look: 0.2 }); S.kick(tAnother + 4, 0.14); } },
        // 17 · Two thousand two hundred and fifty more.: insert on letter two; PAY £2,250 MORE; thump on "more."
        { set: "shop", word: [8, "Two"], light: "storm", coc: 11, steady: true, cam: CAM.fit([0, 1.6, -1.2], { w: 0.95, a0: 4, a1: -2, elev: 2, push: 0.12 }),
          act: (S, u, f) => { H.letter.p.visible = true; H.letter.p.position.set(0, 1.6, -1.2); H.letter.p.rotation.set(0, 0, -0.04); H.letter.draw({ a: f < tFifty ? "PAY £2,..." : "PAY £2,250", b: f > tMore - 2 ? "MORE" : "PER SHARE", d: "April 1879" });
            S.kick(tMore, 0.2); S.pop("impact", tMore, 28, { x: 0, y: 2.05, z: -1.1, w: 0.8, h: 0.3, text: "MORE!" }); } },
        // 18 · You see, it's like: whip to Rab's blue parlour; Rab pushes a paper across the table; "Just sign here."
        { set: "parlour", word: [9, "You"], trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([0, 1.5, -1.5], { w: 3.0, a0: -10, a1: -4, elev: 5, push: 0.1 }),
          act: (S, u, f) => { H.pfire.scale.y = 0.8 + 0.1 * Math.sin(f * 0.7); H.pen.visible = false; S.actor("rab", { x: 0.9, z: -1.9, expr: "grin", prop: "point", look: -0.5 }); S.actor("hamish", { x: -0.9, z: -1.1, expr: "smile", look: 0.5 });
            S.say("Just sign here.", tYou9, 34, { x: 0.5, y: AH + 1.0, z: -1.9, w: 1.0, h: 0.4, tail: "left" }); } },
        // 19 · co-signing a friend's loan with no limit: insert, Hamish's pen signs, LIMIT: NONE pops red
        { set: "parlour", word: [9, "co-signing"], light: "lamp", coc: 11, steady: true, cam: CAM.fit([0, 1.15, -1.3], { w: 0.85, a0: -6, a1: 0, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, tCo, tLoan); H.loan.draw({ sig: Math.round(k * 10) / 10, none: f >= tLimit - 2 ? 1 : 0 }); H.pen.visible = k < 1; H.pen.position.set(E.lerp(-0.18, 0.2, k), 1.0 + 0.02 * Math.sin(f), -1.25);
            S.kick(tLimit, 0.12); S.pop("label", tNo - 2, 34, { x: 0, y: 1.55, z: -1.2, w: 0.6, h: 0.16, text: "NO LIMIT", bg: RED, col: "#ffffff", hold: true }); } },
        // 20 · The bank's debts were the shareholders' debts: push THROUGH into the green gauge stage; the BANK DEBTS safe drags Hamish's platform below zero
        { set: "shaft", word: [10, "The"], trans: "zoom", light: K.backdrop(DEEP), cam: CAM.fit([0.6, 3.9, -1.2], { w: 4.6, a0: -8, a1: 0, e0: 6, e1: 3, push: 0.08 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tShH, tDebts10b + 6)); const py = E.lerp(Y0, Y5, k); shaft(py); minisActors(S);
            S.actor("hamish", { x: 0.7, y: py, z: -1.2, expr: f > tShH ? "shock" : "nervous", prop: "shrug", look: 0.3 });
            S.pop("label", tDebts10 - 2, 40, { x: 2.2, y: py - 0.2, z: -0.4, w: 1.2, h: 0.3, text: "THEIR DEBTS", bg: RED, col: "#ffffff", hold: true }); S.kick(tDebts10b + 2, 0.14); } },
        // 21 · Most of them were ruined.: wide, the other shareholders' platforms plunge to the floor; RUINED
        { set: "shaft", word: [11, "Most"], light: K.backdrop(DEEP), cam: CAM.fit([0, 3.2, -1.0], { w: 8.4, a0: 6, a1: 0, e0: 4, e1: 2, push: 0.05 }),
          act: (S, u, f) => { const m = [0, 1, 2].map((i) => E.lerp(Y0, Y27, Math.min(1, Math.pow(E.prog(f, tMost + i * 6, tRuined + i * 4), 2)))); shaft(Y5, { minis: m }); minisActors(S, { expr: m.map((y) => (y < 1 ? "dazed" : "shock")) });
            S.actor("hamish", { x: 0.7, y: Y5, z: -1.2, expr: "pained", look: 0 }); S.kick(tRuined + 8, 0.2); S.pop("impact", tRuined, 30, { x: 0, y: 6.4, z: -1.0, w: 2.2, h: 0.6, text: "RUINED" }); } },
        // 22 · The next year, a new law: dissolve, the stage goes golden; 1879 · NEW LAW
        { set: "shaft", word: [12, "The"], trans: "dissolve", light: K.backdrop("#2f6a52"), cam: CAM.fit([1.6, 4.0, -1.2], { w: 5.2, a0: 10, a1: 4, e0: 4, e1: 2, push: 0.08 }),
          act: (S, u, f) => { shaft(Y0, { minisOn: false, debt: false }); H.cap.visible = true; H.cap.position.x = 6; S.actor("hamish", { x: 0.7, y: Y0, z: -1.2, expr: "nervous", prop: "chin", look: 0.5 });
            S.pop("label", tThe12 + 4, 50, { x: 3.0, y: 6.3, z: -1.0, w: 2.2, h: 0.44, text: "1879 · NEW LAW", bg: GOLD, col: INK, hold: true }); } },
        // 23 · capped what shareholders could owe: the steel LIMIT beam slides in under the platform and clangs into place
        { set: "shaft", word: [12, "capped"], light: K.backdrop("#2f6a52"), cam: CAM.fit([1.2, 4.3, -1.2], { w: 3.6, a0: -10, a1: -4, e0: 2, e1: 0, push: 0.1 }),
          act: (S, u, f) => { shaft(Y0, { minisOn: false, debt: false }); H.cap.visible = true; const k = E.prog(f, tCapped - 2, tCapped + 14); H.cap.position.x = E.lerp(6, 0.7, E.ss(k));
            S.actor("hamish", { x: 0.7, y: Y0, z: -1.2, expr: k >= 1 ? "relief" : "nervous", prop: k >= 1 ? "point" : "chin", look: 0.4 }); S.kick(tCapped + 14, 0.2); S.pop("sparks", tCapped + 14, 18, { x: 1.9, y: Y0 - 0.3, z: -0.4, w: 0.6, h: 0.4 });
            S.pop("label", tCapped + 12, 50, { x: 0.7, y: Y0 - 0.9, z: -0.3, w: 1.3, h: 0.34, text: "CAPPED", bg: INK, col: GOLD, hold: true }); } },
        // 24 · Today, the worst a share can do is hit zero. (twist, music stops): today's share drops onto the beam and stops dead at £0
        { set: "shaft", word: [13, "Today,"], light: K.light("office"), cam: CAM.fit([0.5, 4.4, -1.2], { w: 2.8, a0: 4, a1: 0, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { shaft(Y0, { minisOn: false, debt: false }); H.cap.visible = true; H.cap.position.x = 0.7; H.share.p.visible = true; const k = E.prog(f, tWorst, tHit + 4);
            H.share.p.position.set(0.7, E.lerp(7.0, Y0 + 0.02, k * k), -1.1); H.share.p.rotation.set(-Math.PI / 2 * E.ss(k), 0, 0.3 * (1 - k));
            S.kick(tHit + 4, 0.1); S.pop("label", tZero13 - 2, 40, { x: 0.7, y: Y0 + 0.9, z: -0.9, w: 0.9, h: 0.42, text: "£0", bg: CREAM, col: INK, hold: true }); S.pop("label", tToday + 2, 40, { x: 0.7, y: 6.2, z: -1.0, w: 1.2, h: 0.36, text: "TODAY", bg: GOLD, col: INK, hold: true }); } },
        // 25 · In Glasgow, zero was the happy ending. (finale): sepia 1878 stage, no beam; Hamish smiles at £0 ... and on "ending." the platform drops to −£2,750: SMASH
        { set: "shaft", word: [14, "In"], trans: "dip", light: K.backdrop("#6a4a2a"), steady: true, cam: CAM.fit([0.6, 3.1, -1.2], { w: 4.2, a0: 4, a1: 0, e0: 4, e1: 2, push: 0.04 }),
          act: (S, u, f) => { const k = E.prog(f, tEnd - 2, tEnd + 6); const py = E.lerp(Y0, Y27, k * k); shaft(py, { minisOn: false, debt: false }); H.cap.visible = false;
            H.cert.p.visible = true; H.cert.p.position.set(1.05, py + 1.15, -0.85); H.cert.p.rotation.set(0, -0.2, 0);
            S.actor("hamish", { x: 0.7, y: py, z: -1.2, expr: f > tEnd + 6 ? "dazed" : f > tHappy - 4 ? "smile_closed" : "smile", prop: "hold", look: 0.2 });
            S.pop("label", tIn + 2, 40, { x: 0.6, y: 6.4, z: -1.0, w: 1.8, h: 0.4, text: "GLASGOW · 1878", bg: CREAM, col: INK, hold: true });
            if (f > tEnd + 6) S.fx("stars", { x: 0.7, y: py + 1.9, z: -1.1, w: 0.6, h: 0.3 });
            S.kick(tEnd + 6, 0.38); S.pop("impact", tEnd + 6, 34, { x: 1.4, y: 2.1, z: -0.6, w: 1.6, h: 0.5, text: "−£2,750" }); S.pop("puff", tEnd + 6, 18, { x: 0.7, y: 0.3, z: -1.0, w: 2.0, h: 0.5 }); } },
        // 26 · Follow…: calm golden shop; Hamish behind his counter smiles and points up at the follow card, framed low
        { set: "shop", word: [15, "Follow."], lead: 2, steady: true, light: "golden", cam: CAM.fit([-0.5, 2.3, -1.0], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { shopBase(); H.wall.draw({}); ham(S, { expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
