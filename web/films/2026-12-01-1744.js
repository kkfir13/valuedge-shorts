// "The Dividend That Hit Back" — Isaac Le Maire and the first famous bear raid (1609–1610).
// Sources: Wikipedia (Isaac Le Maire; Bear raid), J.M. de Jongh 2010 (Shareholder Activism at the VOC), Gelderblom/de Jong/Jonker
// (ERIM 2010), Yale News 2009, Kent Clark Center 2024, Quartz, Euronews 2025. A founding VOC director and big shareholder, pushed out
// in 1605 after a dispute over money; on 24 Jan 1609 he complained (no dividends, secret accounts); with partners (the Groote
// Compagnie) he sold VOC shares he did not own for later delivery; unfavourable rumours, the price fell; in 1610 Holland banned
// selling shares one does not own and the VOC paid its first dividend, in mace; the price jumped and several partners went bankrupt.
// Invented illustrations: the partners' faces (Pieter, Joost), the herald, the directors' faces, neighbour Hank and the bike.
// Worlds: a 1609 Amsterdam canal with a wooden bridge where shares change hands (live VOC price board, placard post); the VOC
// boardroom (dark panels, black-and-white checker floor, map of the Indies, Isaac's portrait); Isaac's candlelit study on the
// Warmoesstraat (complaint scroll, contracts); the spice harbour (ship, MACE sacks); a modern suburban driveway (analogy: the
// neighbour's red bike); and a lime seesaw stage (metaphor: you sit on the opposite end of the PRICE).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const PI = Math.PI;
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#c8392f", GREEN = "#2f7a4a", CREAM = "#f4ecd8", NAVY = "#1f3a6a";
  const LIME = K.backdrop("#9ad14f");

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
  const center = (c, txt, x, y, fs, col, font = "Arial", align = "center") => { c.fillStyle = col; c.font = `bold ${fs}px ${font}`; c.textAlign = align; c.textBaseline = "middle"; c.fillText(txt, x, y); };
  const fit = (c, txt, x, y, fs, maxw, col, font = "Arial Black") => { c.font = `bold ${fs}px ${font}`; const m = c.measureText(txt).width; if (m > maxw) fs = Math.floor((fs * maxw) / m); center(c, txt, x, y, fs, col, font); };

  // the VOC price board on the bridge: q.s = "falls" | "leaps" | ""
  const pricePaint = (c, w, h, q) => { c.fillStyle = "#1f3a2e"; c.fillRect(0, 0, w, h); c.strokeStyle = "#a8783a"; c.lineWidth = 24; c.strokeRect(12, 12, w - 24, h - 24);
    fit(c, "VOC SHARES", w / 2, h * 0.2, Math.round(h * 0.16), w * 0.8, GOLD);
    if (q.s === "falls") { c.fillStyle = "#ff5a4a"; c.beginPath(); c.moveTo(w * 0.5, h * 0.9); c.lineTo(w * 0.3, h * 0.5); c.lineTo(w * 0.7, h * 0.5); c.closePath(); c.fill(); fit(c, "FALLING", w / 2, h * 0.4, Math.round(h * 0.13), w * 0.7, "#ff8a7a"); }
    else if (q.s === "leaps") { c.fillStyle = "#5ae07a"; c.beginPath(); c.moveTo(w * 0.5, h * 0.42); c.lineTo(w * 0.3, h * 0.8); c.lineTo(w * 0.7, h * 0.8); c.closePath(); c.fill(); fit(c, "LEAPING", w / 2, h * 0.9, Math.round(h * 0.11), w * 0.7, "#8af0a0"); }
    else { fit(c, "STEADY", w / 2, h * 0.6, Math.round(h * 0.16), w * 0.7, "#f4efe2"); } };
  // the complaint scroll: q.n lines shown
  const scrollPaint = (c, w, h, q) => { c.fillStyle = "#f2e6c4"; c.fillRect(0, 0, w, h); c.fillStyle = "#d8c49a"; c.fillRect(0, 0, w, h * 0.06); c.fillRect(0, h * 0.94, w, h * 0.06);
    fit(c, "COMPLAINT", w / 2, h * 0.17, Math.round(h * 0.11), w * 0.8, "#5a2a1a", "Georgia");
    c.strokeStyle = "#5a2a1a"; c.lineWidth = 4; c.beginPath(); c.moveTo(w * 0.15, h * 0.26); c.lineTo(w * 0.85, h * 0.26); c.stroke();
    if ((q.n ?? 0) >= 1) fit(c, "✗ NO DIVIDENDS", w / 2, h * 0.43, Math.round(h * 0.09), w * 0.86, RED);
    if ((q.n ?? 0) >= 2) fit(c, "✗ SECRET ACCOUNTS", w / 2, h * 0.62, Math.round(h * 0.09), w * 0.86, RED);
    c.strokeStyle = "#7a5a3a"; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(w * 0.15, h * (0.75 + i * 0.06)); c.lineTo(w * (0.85 - i * 0.12), h * (0.75 + i * 0.06)); c.stroke(); } };
  // the forward contract: q.sig adds the signatures
  const contractPaint = (c, w, h, q) => { c.fillStyle = "#f4ead0"; c.fillRect(0, 0, w, h); c.strokeStyle = "#5a2a1a"; c.lineWidth = 10; c.strokeRect(20, 20, w - 40, h - 40);
    fit(c, "CONTRACT", w / 2, h * 0.16, Math.round(h * 0.11), w * 0.7, "#5a2a1a", "Georgia");
    fit(c, "I SELL: VOC SHARES", w / 2, h * 0.38, Math.round(h * 0.09), w * 0.82, INK);
    fit(c, "DELIVERY: LATER", w / 2, h * 0.54, Math.round(h * 0.09), w * 0.82, INK);
    if (q.sig) { c.strokeStyle = NAVY; c.lineWidth = 8; c.beginPath(); for (let i = 0; i <= 40; i++) { const x = w * (0.2 + i * 0.015), y = h * 0.8 + Math.sin(i * 0.9) * h * 0.04; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } };
  // the placard on the post: q.ban stamps BANNED across it
  const placardPaint = (c, w, h, q) => { c.fillStyle = "#f4ecd8"; c.fillRect(0, 0, w, h); c.strokeStyle = "#3a2418"; c.lineWidth = 16; c.strokeRect(14, 14, w - 28, h - 28);
    fit(c, "HOLLAND · 1610", w / 2, h * 0.15, Math.round(h * 0.09), w * 0.8, "#3a2418", "Georgia");
    fit(c, "SELLING SHARES", w / 2, h * 0.38, Math.round(h * 0.1), w * 0.84, INK); fit(c, "YOU DON'T OWN", w / 2, h * 0.52, Math.round(h * 0.1), w * 0.84, INK);
    if (q.ban) { c.save(); c.translate(w / 2, h * 0.76); c.rotate(-0.14); c.strokeStyle = RED; c.lineWidth = 16; c.strokeRect(-w * 0.38, -h * 0.09, w * 0.76, h * 0.18); fit(c, "BANNED", 0, 0, Math.round(h * 0.13), w * 0.68, RED); c.restore(); } };
  // map of the Indies on the boardroom wall
  const mapPaint = (c, w, h) => { c.fillStyle = "#7ab0c8"; c.fillRect(0, 0, w, h); c.fillStyle = "#c8b878";
    for (const [x, y, rx, ry] of [[0.2, 0.35, 0.16, 0.12], [0.55, 0.55, 0.12, 0.06], [0.72, 0.45, 0.07, 0.12], [0.85, 0.7, 0.1, 0.05], [0.4, 0.8, 0.08, 0.04]]) { c.beginPath(); c.ellipse(w * x, h * y, w * rx, h * ry, 0.3, 0, PI * 2); c.fill(); }
    c.strokeStyle = "#7a2a1a"; c.setLineDash([16, 12]); c.lineWidth = 6; c.beginPath(); c.moveTo(w * 0.05, h * 0.15); c.bezierCurveTo(w * 0.4, h * 0.3, w * 0.5, h * 0.75, w * 0.72, h * 0.52); c.stroke(); c.setLineDash([]);
    fit(c, "EAST INDIES", w / 2, h * 0.12, Math.round(h * 0.11), w * 0.6, "#3a2418", "Georgia"); };
  // Isaac's portrait: q.x crosses it out
  const portraitPaint = (c, w, h, q) => { c.fillStyle = "#3a2a1e"; c.fillRect(0, 0, w, h); c.strokeStyle = "#c9a44a"; c.lineWidth = 40; c.strokeRect(20, 20, w - 40, h - 40);
    c.fillStyle = "#f0c8a0"; c.beginPath(); c.ellipse(w / 2, h * 0.47, w * 0.18, h * 0.16, 0, 0, PI * 2); c.fill();
    c.fillStyle = "#1d1b22"; c.fillRect(w * 0.32, h * 0.12, w * 0.36, h * 0.2); c.fillRect(w * 0.22, h * 0.3, w * 0.56, h * 0.04);
    c.fillStyle = "#f4efe2"; c.beginPath(); c.ellipse(w / 2, h * 0.7, w * 0.26, h * 0.06, 0, 0, PI * 2); c.fill(); c.fillStyle = "#1d1b22"; c.fillRect(w * 0.22, h * 0.74, w * 0.56, h * 0.14);
    fit(c, "I. LE MAIRE", w / 2, h * 0.92, Math.round(h * 0.06), w * 0.6, GOLD, "Georgia");
    if (q.x) { c.strokeStyle = "#ff3a2a"; c.lineWidth = 46; c.lineCap = "round"; c.beginPath(); c.moveTo(w * 0.15, h * 0.12); c.lineTo(w * 0.85, h * 0.86); c.moveTo(w * 0.85, h * 0.12); c.lineTo(w * 0.15, h * 0.86); c.stroke(); } };

  // a burlap sack of mace
  const sack = (B, x, y, z, s, label, into) => { const g = B.grp(x, y, z, 0, s, into); B.ball(0.42, "#c8a46a", 0, 0.38, 0, { in: g, sy: 1.05 }); B.cone(0.2, 0.26, "#c8a46a", 0, 0.74, 0, { in: g }); B.cyl(0.12, 0.12, 0.05, "#6a3a24", 0, 0.76, 0, { in: g });
    if (label) B.plate(0.46, 0.2, tt(B, label, "#c8a46a", "#7a2a14", 0.46, 0.2), 0, 0.42, 0.42, { in: g, d: 0.01 }); return g; };

  return {
    cast: {
      isaac: { jacket: "#24212c", pants: "#24212c", boots: "#141218", hat: "tophat", capColor: "#1a1820", skin: "#f0c8a0", moustache: "#6a4a2a", buttons: "#f4efe2" },
      pieter: { jacket: "#5a3a5a", pants: "#2a2430", boots: "#1a1218", hat: "tophat", capColor: "#2a2028", skin: "#e8b890", moustache: "#8a5a2a", buttons: GOLD },
      joost: { jacket: "#3a5a4a", pants: "#2a2a2a", boots: "#1a1a1a", hat: "tophat", capColor: "#3a2a20", skin: "#d8a078", buttons: CREAM, build: "stout" },
      dir1: { jacket: "#1a1a20", pants: "#1a1a20", boots: "#101014", hat: "tophat", capColor: "#101014", skin: "#f0c09a", moustache: "#9a9a9a", buttons: "#f4efe2", build: "stout" },
      dir2: { jacket: "#2a2028", pants: "#1a1a20", boots: "#101014", hat: "tophat", capColor: "#2a2028", skin: "#e8b48c", moustache: "#4a3020", buttons: "#f4efe2" },
      herald: { jacket: "#c8392f", pants: "#f4efe2", boots: "#2a1a14", hat: "tricorn", capColor: "#2a1a14", skin: "#f0c8a0", buttons: GOLD },
      hank: { jacket: "#e07a3a", pants: "#3a4a6a", boots: "#f4efe2", hat: "cap", cap: "#2f6ab5", skin: "#c89068" },
    },
    sets: {
      // 1609 Amsterdam: canal down the middle, cobbled quays, gabled houses, a wooden bridge where shares change hands
      canal: (B) => {
        B.set.street({ style: ["village", "brick"], ground: "cobble", seed: 16, signs: ["", "", "", "", "", "", "", ""] });
        B.box(5, 0.04, 90, "water", 0, 0.0, 0); for (const sx of [-1, 1]) B.box(0.25, 0.3, 90, "concrete:#a89a88", sx * 2.6, 0, 0);
        B.box(5.6, 0.22, 2.4, "planks:#8a6a4a", 0, 0.52, -2); for (const sz of [-1, 1]) { B.box(5.6, 0.07, 0.08, "#5a3a24", 0, 0.96, -2 + sz * 1.15); for (let i = 0; i < 6; i++) B.box(0.08, 0.42, 0.08, "#5a3a24", -2.6 + i * 1.04, 0.6, -2 + sz * 1.15); }
        B.box(5.0, 0.5, 0.5, "brick:#8a4a3a", 0, 0.02, -2); // arch footing
        H.price = live(B, 1.5, 1.1, -3.8, 1.6, -3.4, pricePaint, { frame: "#a8783a", init: {} }); B.box(0.1, 1.05, 0.1, "#5a3a24", -4.4, 0, -3.45); B.box(0.1, 1.05, 0.1, "#5a3a24", -3.2, 0, -3.45);
        H.placard = live(B, 1.0, 1.25, 3.7, 1.55, 0.6, placardPaint, { frame: "#3a2418", init: {} }); B.box(0.14, 0.95, 0.14, "#5a3a24", 3.7, 0, 0.55);
        H.flyer = B.plate(0.36, 0.26, tt(B, "SELL", "#f4ead0", RED, 0.36, 0.26), 0, 4, 2, { d: 0.01 }); H.flyer.visible = false; B.dyn(H.flyer);
        B.prop.barrel({ x: -3.4, z: 1.4 }); B.prop.crate({ x: -3.1, z: 2.4, label: "VOC" }); B.prop.lampPost({ x: 3.2, z: -4.2 }); B.prop.bench({ x: 4.6, z: 3.2, ry: -PI / 2 });
        B.prop.tree({ x: -4.2, z: -8, kind: "bare" }); B.prop.tree({ x: 4.2, z: -10, kind: "bare" });
      },
      // the VOC boardroom: dark panels, checker floor, map of the Indies, Isaac's portrait, a door he gets thrown through
      board: (B) => {
        B.set.room({ style: "office", w: 9, d: 7, h: 3.8, door: false, wall: "panel:#5a3a24", floor: "tiles:#f0e8d8:#2a2a2a" });
        B.plate(4.8, 0.5, tt(B, "EAST INDIA COMPANY · AMSTERDAM", "#2a1a10", GOLD, 4.8, 0.5, "Georgia"), -0.6, 3.15, -3.46, { d: 0.03, edge: GOLD });
        live(B, 2.6, 1.6, -1.4, 1.95, -3.46, mapPaint, { frame: "#7a5a2a", init: {} });
        H.portrait = live(B, 0.9, 1.2, 1.4, 1.95, -3.46, portraitPaint, { frame: "#c9a44a", init: {} });
        H.door = B.prop.door({ x: 3.2, z: -3.44, col: "planks:#4a2e1c" });
        B.prop.table({ x: -0.4, z: -1.3, w: 3.4, d: 1.1, col: "floor:#4a2e1c" }); for (let i = 0; i < 4; i++) B.prop.chair({ x: -1.6 + i * 0.8, z: -0.45, ry: PI, col: "#4a2e1c" });
        H.bag = B.prop.moneyBag({ x: -0.4, y: 0.78, z: -1.2, size: 0.6 });
        for (let i = 0; i < 3; i++) B.prop.coinStack({ x: -1.4 + i * 0.35, y: 0.78, z: -1.0, r: 0.08, n: 5 + i * 2 });
        B.prop.lamp({ kind: "hang", x: -0.4, y: 3.8, z: -1.3, col: "#3a2a1a", cord: 0.9, glow: "#ffd28a" }); B.lamp(0, 3.0, 2.0, "#ffe8c8", 3.0, 10);
      },
      // Isaac's candlelit study on the Warmoesstraat
      study: (B) => {
        B.set.room({ style: "home", w: 6, d: 5, h: 3.2, door: false, wall: "plaster:#d8c49a", floor: "floor:#6a4630", windows: [-1.6] });
        B.prop.shelf({ x: 1.9, z: -2.3, w: 1.4, h: 2.2 }); B.prop.globe({ x: 1.0, y: 0, z: -2.0 });
        B.prop.table({ x: 0, z: -1.2, w: 1.9, d: 1.0, h: 0.78, col: "floor:#5a3a24" });
        H.scroll = live(B, 0.7, 0.9, -0.2, 0.8, -1.15, scrollPaint, { frame: "#b8a07a", init: {}, rx: -PI / 2 });
        H.contract = live(B, 0.62, 0.55, 0.5, 0.8, -1.0, contractPaint, { frame: "#b8a07a", init: {}, rx: -PI / 2 });
        H.quill = B.dyn(B.grp(0.1, 0.8, -1.0, 0, 1)); B.box(0.02, 0.32, 0.02, "#f4efe2", 0, 0, 0, { in: H.quill }); B.box(0.07, 0.18, 0.01, "#f4efe2", 0.02, 0.16, 0, { in: H.quill }); H.quill.rotation.z = -0.5;
        B.prop.lamp({ kind: "desk", x: 0.75, y: 0.78, z: -1.5, glow: "#ffb860", intensity: 6 }); B.cyl(0.05, 0.05, 0.22, "#f4efe2", -0.7, 0.78, -1.5); B.ball(0.04, "#ffcc60", -0.7, 1.03, -1.5);
        B.prop.rug({ x: 0, z: -0.3, w: 2.6, d: 1.6, col: "#7a2a2a" }); B.lamp(0, 2.6, 1.0, "#ffd8a0", 2.2, 8);
      },
      // the spice harbour: a VOC ship, dock, crates and mace sacks
      harbor: (B) => {
        B.ground("water", 600, 600, { tile: 10 }); B.prop.dock({ x: 0, z: 2, len: 14 }); B.prop.ship({ x: -6, z: -6, ry: 0.2, col: "#6a3e24", flag: "VOC" });
        B.prop.crate({ x: -0.9, z: 0.4, y: 0.8, label: "NUTMEG" }); B.prop.crate({ x: 0.1, z: -0.2, y: 0.8, label: "PEPPER" }); B.prop.crate({ x: 1.0, z: 0.5, y: 0.8, label: "MACE" });
        for (let i = 0; i < 4; i++) sack(B, -1.0 + i * 0.68, 0.8, 2.2, 0.9, "MACE");
        H.drop = B.dyn(B.grp(0.35, 6, 4.9, 0, 1)); sack(B, 0, 0, 0, 2.0, "MACE", H.drop);
        H.purse = B.prop.moneyBag({ x: 0.35, y: 0.8, z: 4.9, size: 0.55 });
        B.prop.lampPost({ x: 1.35, z: 6.2, y: 0.8 });
      },
      // today: a suburban driveway, the neighbour's red bike
      suburb: (B) => {
        B.set.landscape({ kind: "meadow", count: 14, clear: 14, seed: 4 });
        B.facade({ style: "victorian", w: 7, x: -3.2, z: -5, seed: 5 }); B.facade({ style: "village", w: 6, x: 4.6, z: -5, seed: 8 });
        B.box(3, 0.03, 8, "asphalt", 0.9, 0, -1); B.box(30, 0.04, 2.2, "concrete:#c8c2b8", 0, 0, 3.2); B.prop.fence({ x: -4.2, z: 2.0, len: 5 }); B.prop.fence({ x: 6.2, z: 2.0, len: 5 });
        H.bike = B.dyn(B.grp(1.6, 0, -0.6, 0.15, 1));
        for (const bx of [-0.55, 0.55]) { B.cyl(0.36, 0.36, 0.06, "#2a2a2e", bx, 0.36, 0, { in: H.bike, rx: PI / 2, seg: 24 }); B.cyl(0.24, 0.24, 0.07, "#d8dce2", bx, 0.36, 0, { in: H.bike, rx: PI / 2, seg: 20 }); }
        B.box(1.1, 0.07, 0.07, RED, 0, 0.62, 0, { in: H.bike }); B.box(0.07, 0.5, 0.07, RED, -0.25, 0.36, 0, { in: H.bike }); B.box(0.07, 0.5, 0.07, RED, 0.45, 0.4, 0, { in: H.bike });
        B.box(0.28, 0.06, 0.14, "#2a2a2e", -0.25, 0.86, 0, { in: H.bike }); B.box(0.06, 0.06, 0.5, "#2a2a2e", 0.5, 0.92, 0, { in: H.bike });
        H.tag = B.dyn(B.plate(0.6, 0.34, tt(B, "SOLD!\nDELIVERY: NEXT YEAR", "#fff6c8", RED, 0.6, 0.34), 1.6, 1.25, -0.4, { d: 0.01, edge: RED })); H.tag.visible = false;
        B.prop.tree({ x: -7, z: -3, kind: "oak" }); B.prop.bush({ x: 3.6, z: -2.4 }); B.prop.car({ x: -2.0, z: 0.0, ry: PI / 2, col: "#5a8fc2" });
      },
      // lime seesaw stage (metaphor): PRICE on one end, you on the other
      saw: (B) => {
        B.set.stage({ floor: "#4a7a2a", back: "#9ad14f" });
        B.cone(0.7, 1.0, "#f4efe2", 0, 0, -1, { seg: 4 });
        H.plank = B.dyn(B.grp(0, 1.0, -1, 0, 1)); B.box(7.2, 0.18, 0.9, "planks:#c88a4a", 0, -0.09, 0, { in: H.plank });
        H.block = B.dyn(B.grp(-3.1, 0, -1, 0, 1)); B.box(1.3, 1.3, 1.1, GOLD, 0, 0, 0, { in: H.block }); B.plate(1.1, 0.42, tt(B, "PRICE", "#fff6c8", INK, 1.1, 0.42), 0, 0.68, 0.56, { in: H.block, d: 0.01 });
        H.coins = B.prop.coinStack({ x: 4.6, z: 0.2, r: 0.26, n: 10 });
        B.lamp(0, 6, 4, "#fffbe8", 6, 20);
      },
    },
    shots: (() => {
      const tBet = W(0, "bet"), tStock = W(0, "stock"), tEx = W(0, "ex-director."), tNine = W(1, "nine."), tSixteen = W(1, "sixteen"), tIsaac = W(1, "Isaac"), tBig = W(1, "big"), tDutch = W(1, "Dutch");
      const tKicked = W(2, "kicked"), tOut = W(2, "out"), tMoney = W(2, "money."), tNo = W(3, "no"), tSecret = W(3, "secret"), tAcc = W(3, "accounts.");
      const tPartners = W(4, "partners"), tSell = W(4, "sell"), tOwn = W(4, "own."), tGloomy = W(5, "Gloomy"), tPrice = W(5, "price"), tFalls = W(5, "falls.");
      const tProfit = W(6, "profit"), tValue = W(6, "value?"), tNeighbor = W(7, "neighbor's"), tBike = W(7, "bike"), tDelivery = W(7, "delivery"), tYear = W(7, "year.");
      const tCheap = W(8, "cheap,"), tPocket = W(8, "pocket"), tGap = W(8, "gap."), tPricey = W(9, "pricey,"), tPay = W(9, "pay"), tAnything = W(9, "anything.");
      const tTen = W(10, "ten:"), tHolland = W(10, "Holland"), tBans = W(10, "bans"), tFirst = W(11, "first"), tDividend = W(11, "dividend"), tSpice = W(11, "spice"), tMace = W(11, "mace.");
      const tLeaps = W(12, "leaps."), tBroke = W(12, "broke."), tBegged = W(13, "begged"), tDiv2 = W(13, "dividend."), tGot = W(13, "got"), tRight = W(13, "right"), tWallet = W(13, "wallet.");
      const ON = 0.74; // bridge deck height
      const saw = (S, a) => { H.plank.rotation.z = a; const L = 3.1; H.block.position.set(-L * Math.cos(a), 1.0 - L * Math.sin(a) + 0.09, -1); H.block.rotation.z = a;
        return { x: L * Math.cos(a), y: 1.0 + L * Math.sin(a) + 0.09 }; };
      return [
        // 0 · frame 0: a SELL slip flutters down over the canal into Isaac's hand on the bridge
        { set: "canal", f: 0, light: "golden", steady: true, cam: CAM.move({ p: [0.6, 4.2, 6.5], t: [0, 2.6, -1.4], fov: 46 }, { p: [0.4, 2.0, 3.6], t: [0.1, 1.45, -1.9], fov: 42 }, "ss"),
          act: (S, u, f) => { H.price.draw({}); H.placard.draw({}); H.flyer.visible = true; const k = E.ss(E.prog(f, 0, 26)); H.flyer.position.set(E.lerp(-0.6, 0.35, k) + 0.25 * Math.sin(f * 0.3) * (1 - k), E.lerp(4.0, ON + 1.0, k), E.lerp(1.5, -1.75, k)); H.flyer.rotation.z = 2.4 * (1 - k);
            S.actor("isaac", { x: 0, y: ON, z: -2.0, expr: f < 26 ? "neutral" : "grin", prop: f < 26 ? "up" : "paper", look: 0.1 }); S.kick(26, 0.08);
            S.pop("label", tBet - 4, 40, { x: -0.7, y: ON + 2.45, z: -1.7, w: 1.6, h: 0.38, text: "A BET AGAINST", bg: "#ffffff", col: INK }); S.pop("arrow", tStock - 2, 30, { x: 0.8, y: ON + 1.6, z: -1.6, w: 0.35, h: 0.55, dir: "down" }); } },
        // 1 · came from the company's own ex-director.: whip to the boardroom — Isaac's portrait gets crossed out
        { set: "board", word: [0, "came"], lead: 3, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.9, 1.9, -3.0], { w: 2.6, a0: -10, a1: -4, elev: 2, push: 0.08 }),
          act: (S, u, f) => { H.portrait.draw({ x: f >= tEx }); S.actor("dir1", { x: 0.2, z: -2.4, expr: "stern", prop: "point", look: 0.5 }); S.kick(tEx + 2, 0.08);
            S.pop("label", tEx - 2, 36, { x: 1.4, y: 2.95, z: -3.2, w: 1.4, h: 0.34, text: "EX-DIRECTOR", bg: RED, col: "#ffffff" }); } },
        // 2 · Amsterdam, sixteen oh nine.: dissolve — the canal wide, morning, traders on the bridge
        { set: "canal", word: [1, "Amsterdam,"], lead: 3, trans: "dissolve", light: "day", cam: CAM.fit([0, 2.2, -2.5], { w: 7.0, a0: -6, a1: 2, elev: 8, push: 0.04 }),
          act: (S, u, f) => { H.price.draw({}); H.placard.draw({}); S.actor("pieter", { x: -1.2, y: ON, z: -2.1, expr: "grin", prop: "paper", look: 0.4 }); S.actor("joost", { x: 1.1, y: ON, z: -1.9, expr: "laugh", prop: "point", look: -0.4 });
            S.actor("isaac", { x: -3.6, z: 0.4, side: true, mode: "stroll", phase: f * 0.05 });
            S.pop("label", W(1, "Amsterdam,") - 2, 60, { x: 0, y: 4.0, z: -1.0, w: 3.6, h: 0.8, text: "AMSTERDAM", bg: "#ffffff", col: INK }); S.pop("label", tSixteen - 2, 34, { x: 0, y: 3.2, z: -1.0, w: 1.8, h: 0.65, text: "1609", bg: GOLD, col: INK }); } },
        // 3 · You're Isaac Le Maire,: close on Isaac on the quay — name tag
        { set: "canal", word: [1, "You're"], lead: 3, steady: true, light: "day", cam: CAM.fit([-3.2, 1.45, 0.4], { w: 1.8, a0: 14, a1: 8, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.price.draw({}); S.actor("isaac", { x: -3.2, z: 0.3, expr: "grin", prop: "hold", look: 0.2 }); S.pop("label", tIsaac - 2, 60, { x: -3.2, y: AH + 0.75, z: 0.35, w: 1.6, h: 0.38, text: "ISAAC LE MAIRE", bg: GOLD, col: INK }); } },
        // 4 · a big shareholder of the Dutch East India Company.: the VOC crate and a heap of coins; BIG SHAREHOLDER
        { set: "canal", word: [1, "a"], lead: 2, trans: "whip", dir: -1, light: "day", cam: CAM.fit([-3.2, 1.2, 1.9], { w: 2.4, a0: -16, a1: -10, elev: 6, push: 0.08 }),
          act: (S, u, f) => { S.actor("isaac", { x: -2.6, z: 1.7, expr: "laugh", prop: "point", look: -0.5 }); S.pop("coin", tBig, 30, { x: -3.1, y: 1.4, z: 2.6, w: 0.3, h: 0.3, rise: 0.6 }); S.pop("coin", tBig + 6, 30, { x: -3.4, y: 1.3, z: 2.6, w: 0.3, h: 0.3, rise: 0.6 });
            S.pop("label", tBig - 2, 34, { x: -3.0, y: 2.55, z: 2.0, w: 1.7, h: 0.36, text: "BIG SHAREHOLDER", bg: "#ffffff", col: INK }); S.pop("label", tDutch - 2, 30, { x: -3.0, y: 2.1, z: 2.1, w: 1.7, h: 0.34, text: "DUTCH EAST INDIA CO.", bg: NAVY, col: "#ffffff" }); } },
        // 5 · The board kicked you out: whip to the boardroom — directors point at the door; "Out!"; Isaac tumbles through it
        { set: "board", word: [2, "The"], lead: 3, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([1.0, 1.5, -2.2], { w: 3.8, a0: -12, a1: -6, elev: 4, push: 0.06 }),
          act: (S, u, f) => { H.portrait.draw({ x: true }); const k = E.ss(E.prog(f, tKicked, tOut + 6)); H.door.leaf.rotation.y = -1.6 * E.back(E.prog(f, tKicked - 2, tKicked + 6));
            S.actor("dir1", { x: -1.2, z: -2.2, expr: "stern", prop: "point", look: 0.6 }); S.actor("dir2", { x: -0.2, z: -2.2, expr: "stern", prop: "point", look: 0.6 });
            S.actor("isaac", { x: E.lerp(1.6, 3.2, k), z: E.lerp(-1.6, -3.0, k), mode: f >= tOut ? "fall" : "stand", expr: "shock", tilt: -0.3 * k });
            S.say("Out!", tKicked - 8, 30, { x: -0.7, y: 2.75, z: -2.0, w: 0.9, h: 0.5, tail: "right" }); S.kick(tOut, 0.14); S.pop("impact", tOut, 22, { x: 3.0, y: 1.6, z: -2.6, w: 0.9, h: 0.4, text: "BOOT!" }); } },
        // 6 · over money.: insert — the money bag and coin stacks on the board table
        { set: "board", word: [2, "over"], lead: 2, steady: true, coc: 11, light: "interior", cam: CAM.fit([-0.8, 1.0, -1.1], { w: 1.6, a0: 10, a1: 4, e0: 26, e1: 22, push: 0.1 }),
          act: (S, u, f) => { S.pop("coin", tMoney - 4, 20, { x: -0.6, y: 1.1, z: -0.9, w: 0.2, h: 0.2, rise: 0.4 }); S.pop("label", tMoney - 2, 26, { x: -0.8, y: 1.6, z: -1.0, w: 0.9, h: 0.3, text: "MONEY", bg: GOLD, col: INK }); } },
        // 7 · Your complaint:: whip to the study at night — Isaac writes by candlelight
        { set: "study", word: [3, "Your"], lead: 3, trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([0, 1.3, -1.6], { w: 2.4, a0: -12, a1: -6, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.scroll.draw({ n: 0 }); H.contract.p.visible = false; H.quill.rotation.z = -0.5 + 0.15 * Math.sin(f * 0.8);
            S.actor("isaac", { x: 0, z: -2.0, expr: "stern", prop: "chin", look: 0 }); S.pop("label", W(3, "complaint:") - 2, 30, { x: 0, y: 2.45, z: -1.7, w: 1.4, h: 0.34, text: "COMPLAINT", bg: "#ffffff", col: RED }); } },
        // 8 · no dividends, and secret accounts.: insert from above on the scroll — the lines appear
        { set: "study", word: [3, "no"], lead: 3, steady: true, coc: 12, light: "lamp", cam: CAM.fit([-0.2, 0.82, -1.15], { w: 0.95, a0: 0, a1: 2, e0: 72, e1: 68, push: 0.08 }),
          act: (S, u, f) => { H.contract.p.visible = false; H.scroll.draw({ n: f >= tSecret - 2 ? 2 : 1 }); S.kick(tAcc, 0.06); } },
        // 9 · So you and some partners: dissolve — Isaac and two partners round the table, grinning
        { set: "study", word: [4, "So"], lead: 3, trans: "dissolve", light: "lamp", cam: CAM.fit([0, 1.35, -1.6], { w: 3.0, a0: 10, a1: 4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.scroll.draw({ n: 2 }); S.actor("isaac", { x: 0, z: -2.0, expr: "grin", prop: "point", look: 0.4 }); S.actor("pieter", { x: -1.0, z: -1.8, expr: "grin", look: 0.3 }); S.actor("joost", { x: 1.0, z: -1.8, expr: "laugh", look: -0.3 });
            S.pop("label", tPartners - 2, 30, { x: 0, y: 2.55, z: -1.6, w: 1.3, h: 0.34, text: "PARTNERS", bg: GOLD, col: INK }); } },
        // 10 · sell shares you don't own.: insert — the contract gets signed; NOT OURS
        { set: "study", word: [4, "sell"], lead: 2, steady: true, coc: 12, light: "lamp", cam: CAM.fit([0.5, 0.85, -1.0], { w: 0.95, a0: -4, a1: 0, e0: 64, e1: 60, push: 0.08 }),
          act: (S, u, f) => { H.contract.draw({ sig: f >= W(4, "you") }); H.quill.position.set(0.5 + 0.18 * Math.sin(f * 0.6), 0.85, -0.85); H.quill.rotation.z = -0.4;
            S.kick(tOwn, 0.08); S.pop("label", tOwn - 2, 26, { x: 0.5, y: 1.05, z: -1.1, w: 0.8, h: 0.22, text: "NOT OURS!", bg: RED, col: "#ffffff" }); } },
        // 11 · Gloomy rumours spread,: whip to the bridge under storm light — traders whisper; "Psst! Bad news!"
        { set: "canal", word: [5, "Gloomy"], lead: 3, trans: "whip", dir: 1, light: "storm", cam: CAM.fit([0, 1.6, -2.0], { w: 3.0, a0: 12, a1: 6, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.price.draw({}); S.actor("pieter", { x: -0.6, y: ON, z: -2.0, expr: "whistle", prop: "chin", look: 0.5 }); S.actor("dir2", { key: "trader", x: 0.6, y: ON, z: -2.0, expr: "nervous", look: -0.5 });
            S.say("Psst... bad news!", tGloomy + 4, 34, { x: -0.4, y: ON + 2.25, z: -1.8, w: 1.6, h: 0.45, tail: "right" }); S.pop("sweat", W(5, "spread,"), 20, { x: 0.8, y: ON + 1.85, z: -1.8, w: 0.2, h: 0.25 }); } },
        // 12 · and the price really falls.: the price board flips to a red FALLING arrow
        { set: "canal", word: [5, "and"], lead: 2, steady: true, light: "storm", cam: CAM.fit([-3.8, 1.6, -3.3], { w: 2.0, a0: -14, a1: -8, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.price.draw({ s: f >= tPrice ? "falls" : "" }); S.kick(tFalls, 0.12); S.pop("arrow", tFalls - 2, 26, { x: -2.9, y: 1.6, z: -3.0, w: 0.4, h: 0.6, dir: "down" }); } },
        // 13 · How do you profit when a company loses value?: Isaac at the board, sly grin; question mark
        { set: "canal", word: [6, "How"], lead: 3, trans: "dissolve", light: "dusk", cam: CAM.fit([-3.0, 1.5, -2.5], { w: 2.4, a0: 18, a1: 12, elev: 2, push: 0.08 }),
          act: (S, u, f) => { H.price.draw({ s: "falls" }); S.actor("isaac", { x: -2.8, z: -2.4, expr: f >= tProfit ? "grin" : "neutral", prop: "chin", look: -0.4 });
            S.pop("question", tValue - 2, 24, { x: -2.3, y: AH + 0.75, z: -2.3, w: 0.32, h: 0.5 }); S.pop("label", tProfit - 2, 30, { x: -2.6, y: AH + 1.15, z: -2.2, w: 0.9, h: 0.3, text: "PROFIT?", bg: GOLD, col: INK }); } },
        // 14 · You see, it's like selling your neighbor's bike now,: whip to a modern driveway — Isaac sells Hank's bike; "My bike?!"
        { set: "suburb", word: [7, "You"], lead: 3, trans: "whip", dir: -1, light: "day", cam: CAM.fit([1.7, 1.3, -0.6], { w: 3.6, a0: -14, a1: -8, elev: 4, push: 0.06 }),
          act: (S, u, f) => { S.actor("isaac", { x: 0.6, z: -0.2, expr: "grin", prop: "point", look: 0.5 }); S.actor("hank", { x: 3.0, z: -1.4, expr: f >= tNeighbor ? "shock" : "neutral", look: -0.5 });
            S.say("My bike?!", tBike - 2, 34, { x: 3.0, y: 2.45, z: -1.2, w: 1.1, h: 0.45, tail: "left" }); S.pop("label", tNeighbor - 4, 30, { x: 2.4, y: 2.0, z: -0.9, w: 1.1, h: 0.3, text: "NEIGHBOR", bg: "#ffffff", col: INK }); } },
        // 15 · for delivery next year.: insert — the SOLD tag swings onto the bike
        { set: "suburb", word: [7, "for"], lead: 2, steady: true, coc: 10, light: "day", cam: CAM.fit([1.6, 0.9, -0.5], { w: 1.6, a0: 8, a1: 3, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.tag.visible = true; H.tag.rotation.z = 0.25 * Math.sin((f - tDelivery) * 0.3) * Math.exp(-Math.max(0, f - tDelivery) * 0.05); S.kick(tDelivery, 0.06);
            S.pop("label", tYear - 4, 26, { x: 1.6, y: 1.75, z: -0.4, w: 1.0, h: 0.3, text: "NEXT YEAR", bg: GOLD, col: INK }); } },
        // 16 · If bikes get cheap, you pocket the gap.: push THROUGH into the lime seesaw stage — PRICE sinks, Isaac rises; coins
        { set: "saw", word: [8, "If"], lead: 3, trans: "zoom", light: LIME, cam: CAM.fit([0.1, 1.8, -1], { w: 6.6, a0: 32, a1: 26, elev: 8, push: 0.05 }),
          act: (S, u, f) => { const a = 0.28 * E.back(E.prog(f, tCheap - 8, tCheap + 4)); const p = saw(S, a); S.actor("isaac", { x: p.x, y: p.y, z: -1, expr: f >= tCheap ? "laugh" : "neutral", prop: "up" });
            S.pop("label", tCheap - 2, 30, { x: 0, y: 3.5, z: -0.6, w: 1.4, h: 0.45, text: "CHEAP", bg: "#ffffff", col: RED });
            for (let i = 0; i < 4; i++) S.pop("coin", tPocket + i * 4, 18, { x: p.x - 0.4 + i * 0.25, y: p.y + 2.0, z: -0.6, w: 0.25, h: 0.25, rise: -0.6 }); S.pop("label", tGap - 2, 24, { x: p.x, y: p.y + 2.6, z: -0.6, w: 1.0, h: 0.36, text: "+ GAP", bg: GOLD, col: GREEN }); } },
        // 17 · If they get pricey, you pay anything.: the PRICE end shoots up, Isaac slams down; coins fly away
        { set: "saw", word: [9, "If"], lead: 3, trans: "cut", light: LIME, cam: CAM.fit([0.9, 1.6, -1], { w: 6.4, a0: 20, a1: 26, elev: 6, push: 0.06 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tPricey - 6, tPricey + 2)); const a = E.lerp(0.28, -0.28, k); const p = saw(S, a); S.actor("isaac", { x: p.x, y: p.y, z: -1, expr: f >= tPricey ? "shock" : "laugh", mode: f >= tPricey + 2 ? "fall" : "stand" });
            S.kick(tPricey + 2, 0.18); S.pop("impact", tPricey + 2, 22, { x: p.x, y: 1.0, z: -0.4, w: 0.9, h: 0.4, text: "BONK!" }); S.pop("label", tPricey - 2, 30, { x: 0, y: 3.6, z: -0.6, w: 1.4, h: 0.45, text: "PRICEY", bg: "#ffffff", col: GREEN });
            for (let i = 0; i < 4; i++) S.pop("coin", tPay + i * 4, 18, { x: p.x + 0.3, y: 1.4, z: -0.6, w: 0.25, h: 0.25, rise: 1.4 }); S.pop("label", tAnything - 2, 24, { x: 0.6, y: 2.9, z: -0.6, w: 1.6, h: 0.4, text: "PAY ANYTHING", bg: RED, col: "#ffffff" }); } },
        // 18 · Sixteen ten: Holland bans: flash (time jump) — a herald reads the new law on the quay
        { set: "canal", word: [10, "Sixteen"], lead: 2, trans: "flash", light: "cold", cam: CAM.fit([3.3, 1.5, 0.3], { w: 2.8, a0: -16, a1: -10, elev: 2, push: 0.06 }),
          act: (S, u, f) => { H.placard.draw({}); S.actor("herald", { x: 2.8, z: 0.9, expr: "stern", prop: "paper", look: 0.4 }); S.pop("label", tTen - 3, 50, { x: 3.0, y: 2.7, z: 0.8, w: 1.0, h: 0.4, text: "1610", bg: GOLD, col: INK });
            S.pop("label", tHolland - 2, 30, { x: 2.6, y: 2.25, z: 1.1, w: 1.2, h: 0.34, text: "HOLLAND", bg: "#ffffff", col: NAVY }); } },
        // 19 · selling shares you don't own.: insert — BANNED stamped on the placard
        { set: "canal", word: [10, "bans"], lead: 3, steady: true, coc: 10, light: "cold", cam: CAM.fit([3.7, 1.55, 0.6], { w: 1.4, a0: -6, a1: -2, elev: 1, push: 0.08 }),
          act: (S, u, f) => { H.placard.draw({ ban: f >= tBans + 2 }); S.kick(tBans + 2, 0.2); S.pop("puff", tBans + 2, 16, { x: 3.7, y: 1.3, z: 0.8, w: 0.9, h: 0.3 }); } },
        // 20 · Then the company pays its first dividend ever,: whip to the harbour — the ship unloads; FIRST DIVIDEND
        { set: "harbor", word: [11, "Then"], lead: 3, trans: "whip", dir: 1, light: "golden", cam: CAM.fit([-2.0, 2.6, 0.0], { w: 9.0, a0: 16, a1: 10, elev: 6, push: 0.04 }),
          act: (S, u, f) => { H.drop.visible = false; H.purse.visible = false; S.actor("dir1", { x: 0.6, y: 0.8, z: 3.4, expr: "grin", prop: "point", look: -0.4 });
            S.pop("label", tFirst - 2, 44, { x: -1.0, y: 4.6, z: 0.5, w: 3.0, h: 0.6, text: "FIRST DIVIDEND", bg: GOLD, col: INK }); S.pop("confetti", tDividend, 26, { x: -0.6, y: 3.6, z: 0.6, w: 3.0, h: 1.2 }); } },
        // 21 · in a spice called mace.: insert — the MACE sacks; sparkle
        { set: "harbor", word: [11, "in"], lead: 2, steady: true, coc: 10, light: "golden", cam: CAM.fit([0.0, 1.2, 2.3], { w: 2.4, a0: -6, a1: 0, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.drop.visible = false; H.purse.visible = false; S.pop("sparks", tSpice, 22, { x: 0.0, y: 1.6, z: 2.7, w: 1.6, h: 0.4, col: GOLD }); S.pop("label", tMace - 3, 30, { x: 0.0, y: 2.05, z: 2.7, w: 1.0, h: 0.4, text: "MACE", bg: "#7a2a14", col: "#fff0d0" }); } },
        // 22 · The price leaps.: smash to the bridge — the board flips to a green LEAPING arrow; SQUEEZE
        { set: "canal", word: [12, "The"], lead: 3, trans: "smash", light: "golden", cam: CAM.fit([-3.8, 1.6, -3.3], { w: 2.2, a0: 12, a1: 6, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.price.draw({ s: f >= W(12, "price") ? "leaps" : "falls" }); S.kick(tLeaps, 0.16); S.pop("arrow", tLeaps - 2, 26, { x: -2.9, y: 1.4, z: -3.0, w: 0.4, h: 0.6, dir: "up" });
            S.pop("impact", tLeaps + 4, 22, { x: -3.8, y: 2.55, z: -3.0, w: 1.2, h: 0.4, text: "SQUEEZE!" }); } },
        // 23 · Several partners go broke.: the partners on the bridge, pockets empty, flat on the deck; BROKE
        { set: "canal", word: [12, "Several"], lead: 3, trans: "whip", dir: -1, light: "dusk", cam: CAM.fit([0, 1.4, -2.0], { w: 3.0, a0: -10, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.price.draw({ s: "leaps" }); S.actor("pieter", { x: -0.6, y: ON, z: -2.0, expr: f >= tBroke ? "dazed" : "nervous", prop: "shrug", mode: f >= tBroke ? "fall" : "stand" });
            S.actor("joost", { x: 0.7, y: ON, z: -2.0, expr: "pained", prop: "shrug", look: -0.3 }); S.kick(tBroke, 0.12); S.pop("impact", tBroke, 30, { x: 0, y: ON + 2.0, z: -1.7, w: 1.1, h: 0.42, text: "BROKE!" }); S.pop("stars", tBroke + 2, 26, { x: -0.6, y: ON + 0.9, z: -1.7, w: 0.6, h: 0.3 }); } },
        // 24 · You begged for a dividend.: harbour at dusk — Isaac holds out his purse, pleading
        { set: "harbor", word: [13, "You"], lead: 3, trans: "whip", dir: 1, light: "dusk", cam: CAM.fit([0, 1.6, 4.7], { w: 2.4, a0: 14, a1: 8, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.drop.visible = false; H.purse.position.set(0.35, 0.8, 4.9); S.actor("isaac", { x: -0.35, y: 0.8, z: 4.6, expr: "nervous", prop: "hold", look: 0.3 });
            S.pop("label", tBegged - 2, 36, { x: -0.1, y: 3.0, z: 4.8, w: 1.5, h: 0.36, text: "DIVIDEND, PLEASE", bg: "#ffffff", col: INK }); S.pop("heart", tDiv2, 18, { x: 0.3, y: 2.6, z: 4.9, w: 0.3, h: 0.3 }); } },
        // 25 · You got one, right in the wallet.: a giant MACE sack drops onto his purse — WHAM on "wallet."
        { set: "harbor", word: [13, "You", 1], lead: 2, steady: true, light: "dusk", cam: CAM.fit([0.1, 1.7, 4.8], { w: 3.0, a0: 8, a1: 4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.purse.position.set(0.35, 0.8, 4.9); H.purse.scale.set(1, f >= tWallet ? 0.35 : 1, 1); const k = E.prog(f, tRight - 4, tWallet); H.drop.visible = true; H.drop.position.set(0.35, f >= tWallet ? 0.86 : 0.86 + 5.5 * (1 - k * k), 4.9); H.drop.rotation.z = f >= tWallet ? 0.08 : 0.4 * (1 - k);
            S.actor("isaac", { x: -0.55, y: 0.8, z: 4.6, expr: f >= tWallet ? "dazed" : f >= tGot ? "shock" : "relief", mode: f >= tWallet + 3 ? "fall" : "stand", look: 0.5 });
            S.kick(tWallet, 0.38); S.pop("impact", tWallet, 32, { x: 0.3, y: 3.0, z: 5.0, w: 1.2, h: 0.5, text: "WHAM!" }); S.pop("puff", tWallet, 18, { x: 0.35, y: 1.0, z: 5.2, w: 1.6, h: 0.4 }); S.pop("stars", tWallet + 3, 24, { x: -0.55, y: 1.4, z: 4.8, w: 0.6, h: 0.3 }); } },
        // 26 · Follow. Tomorrow's story has a bigger twist.: calm canal at sunset — Isaac faces us, smiling, points up at the card
        { set: "canal", word: [14, "Follow."], lead: 2, steady: true, light: "sunset", cam: CAM.fit([3.6, 2.15, 2.2], { w: 2.4, a0: 10, a1: 7, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.price.draw({ s: "leaps" }); H.placard.p.visible = false; S.actor("isaac", { x: 3.6, z: 2.0, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
