// "The Factory Never Missed the Penalty" — Edmans, García & Norli, "Sports Sentiment and Stock Returns", Journal of Finance
// 62(4), 2007: after a national team's loss in the World Cup elimination stage, the losing country's stock market has a
// next-day abnormal return of about −49 basis points (≈ half a percent); 1,162 international matches, 1973–2004; the loss
// effect is stronger in small stocks; a loss effect also after cricket, rugby and basketball games; wins bring no matching
// rise (paper; econpapers/Penn abstracts; London Business School "Think"; Alpha Architect).
// Invented for illustration (framed with "imagine"): Benny the fan-investor, his team (no real country, teal/orange), the
// striker and keeper, the bicycle factory and Rosa the welder, the boss's email, every sign, label and score.
// Worlds: a floodlit night stadium (penalty spot, goal with net, crowd stands, scoreboard); Benny's blue living room with a
// TV, an orange sofa and a GO TEAM pennant; a morning city plaza with a giant market screen and a newsstand; the study's
// archive room (a wall of 1,162 match cards, a globe, a bars display, a cabinet of sports balls); a brick BIKE WORKS
// factory with a conveyor of bicycles; Benny's bright Monday office with the email on his monitor; inside Benny's head
// (mind control room with GLUM/CHEER signs and a SELL lever under a rain cloud).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#d8402e", GOLD = "#f2c14e", CREAM = "#f4efe2", TEAL = "#1f8a8a", ORANGE = "#f07a2a", GRASS = "#3f8f3a";

  const tex = (B, w, h, paint) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; paint(cv.getContext("2d"), w, h); const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const tt = (B, s, bg, fg, pw, ph, font = "Arial") => tex(B, 1024, Math.round((1024 * ph) / pw), (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h); const lines = s.split("\n"); let fs = Math.round((h * 0.62) / lines.length); g.font = `bold ${fs}px ${font}`;
    const mw = Math.max(...lines.map((l) => g.measureText(l).width)); if (mw > w * 0.86) fs = Math.floor((fs * w * 0.86) / mw);
    g.font = `bold ${fs}px ${font}`; g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12 + 4)); });
  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, t, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); t.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };

  // crowd in the stands: rows of heads in team colours
  const crowd = (g, w, h) => { g.fillStyle = "#1c2238"; g.fillRect(0, 0, w, h); const cols = [TEAL, ORANGE, CREAM, "#f2c14e", "#e8b890", "#8a5a3a", TEAL, ORANGE];
    for (let r = 0; r < 6; r++) for (let i = 0; i < 64; i++) { const x = (i + (r % 2) * 0.5) * (w / 64), y = h * (0.12 + r * 0.16); g.fillStyle = cols[(i * 7 + r * 3) % cols.length]; g.beginPath(); g.arc(x, y + 10, w / 150, 0, 7); g.fill();
      g.fillStyle = ["#f2d2b0", "#c89060", "#8a5a3a", "#f0c8a0"][(i + r) % 4]; g.beginPath(); g.arc(x, y - 6, w / 210, 0, 7); g.fill(); } };
  const net = (g, w, h) => { g.fillStyle = "#16302a"; g.fillRect(0, 0, w, h); g.strokeStyle = "#e8f0ec"; g.lineWidth = 3; for (let x = 0; x <= w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } };
  // scoreboard: q.t text lines, q.bg
  const boardPaint = (c, w, h, q) => { c.fillStyle = q.bg ?? "#101418"; c.fillRect(0, 0, w, h); c.strokeStyle = GOLD; c.lineWidth = 12; c.strokeRect(10, 10, w - 20, h - 20);
    const lines = (q.t ?? "PENALTIES").split("\n"); c.fillStyle = q.fg ?? "#ffd25a"; c.textAlign = "center"; c.textBaseline = "middle";
    lines.forEach((l, i) => { c.font = `bold ${Math.round(h * (lines.length > 1 ? 0.3 : 0.42))}px "Courier New", monospace`; c.fillText(l, w / 2, h * ((i + 1) / (lines.length + 1)) + 4); }); };
  // the living-room TV: a pitch with a goal, plus a caption strip
  const tvPaint = (c, w, h, q) => { c.fillStyle = "#3f8f3a"; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#3a8636" : "#46993f"; c.fillRect((i * w) / 8, 0, w / 8, h); }
    c.fillStyle = "#e8f0ec"; c.fillRect(w * 0.3, h * 0.2, w * 0.4, 8); c.fillRect(w * 0.3, h * 0.2, 8, h * 0.35); c.fillRect(w * 0.7 - 8, h * 0.2, 8, h * 0.35);
    c.fillStyle = "#ffffff"; c.beginPath(); c.arc(w * (q.bx ?? 0.5), h * (q.by ?? 0.75), h * 0.05, 0, 7); c.fill();
    c.fillStyle = q.red ? RED : "#101418"; c.fillRect(0, h * 0.8, w, h * 0.2); c.fillStyle = "#ffffff"; c.font = `bold ${Math.round(h * 0.13)}px Arial`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(q.t ?? "LIVE · PENALTIES", w / 2, h * 0.9); };
  // the email on Benny's monitor: identical words, q.angry tints it red and shakes the letters
  const mailPaint = (c, w, h, q) => { const a = !!q.angry; c.fillStyle = a ? "#5a1414" : "#f6f8fa"; c.fillRect(0, 0, w, h); c.fillStyle = a ? "#a82a2a" : "#3f6fb5"; c.fillRect(0, 0, w, h * 0.16);
    c.fillStyle = "#ffffff"; c.font = `bold ${Math.round(h * 0.09)}px Arial`; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText("INBOX · MONDAY", w * 0.05, h * 0.08);
    c.fillStyle = a ? "#ffd0c8" : "#1d1a26"; c.font = `bold ${Math.round(h * 0.085)}px Arial`; c.fillText("From: The Boss", w * 0.06, h * 0.28);
    const j = (k) => (a ? Math.sin(k * 12.9 + (q.s ?? 0)) * 6 : 0); c.font = `bold ${Math.round(h * (a ? 0.15 : 0.12))}px Arial`; c.fillStyle = a ? "#ff6a5a" : "#1d1a26";
    c.fillText("Benny,", w * 0.06 + j(1), h * 0.5 + j(2)); c.fillText("see me at ten.", w * 0.06 + j(3), h * 0.7 + j(4)); };
  // the archive wall: 1,162 little match cards
  const wallPaint = (c, w, h) => { c.fillStyle = "#24364a"; c.fillRect(0, 0, w, h); const cols = 46, rows = 26, cw = w / cols, ch = h / rows;
    for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) { const n = r * cols + i; if (n >= 1162) continue; const lost = (n * 37) % 9 < 4; c.fillStyle = lost ? "#e8d8d0" : "#e8f0e4"; c.fillRect(i * cw + 2, r * ch + 2, cw - 4, ch - 4);
      c.fillStyle = lost ? RED : GRASS; c.fillRect(i * cw + 2, r * ch + ch - 7, cw - 4, 5); c.fillStyle = INK; c.beginPath(); c.arc(i * cw + cw / 2, r * ch + ch * 0.4, cw * 0.18, 0, 7); c.fill(); } };
  const pennant = (g, w, h) => { g.fillStyle = TEAL; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h / 2); g.lineTo(0, h); g.closePath(); g.fill(); g.fillStyle = ORANGE; g.fillRect(0, 0, w * 0.12, h);
    g.fillStyle = "#ffffff"; g.font = `bold ${Math.round(h * 0.3)}px Arial`; g.textBaseline = "middle"; g.fillText("GO TEAM!", w * 0.17, h / 2); };

  // a bicycle side-on (front toward +x)
  const bike = (B, x, y, z, col, parent) => { const g = B.dyn(B.grp(x, y, z, 0, 1, parent));
    for (const wx of [-0.42, 0.42]) { B.cyl(0.3, 0.3, 0.04, "#22242a", 0, 0, 0, { in: g, rx: Math.PI / 2, seg: 22 }).position.set(wx, 0.3, 0); B.cyl(0.24, 0.24, 0.045, "#d8dce2", 0, 0, 0, { in: g, rx: Math.PI / 2, seg: 22 }).position.set(wx, 0.3, 0); }
    B.box(0.72, 0.05, 0.05, col, 0.02, 0.6, 0, { in: g }); const st = B.box(0.05, 0.36, 0.05, col, -0.24, 0.28, 0, { in: g }); st.rotation.z = 0.12;
    const dt = B.box(0.05, 0.5, 0.05, col, -0.02, 0.27, 0, { in: g }); dt.rotation.z = -0.95; const cs = B.box(0.05, 0.42, 0.04, col, -0.42, 0.29, 0, { in: g }); cs.rotation.z = -1.5;
    B.box(0.05, 0.34, 0.05, "#3a3a40", 0.4, 0.3, 0, { in: g }).rotation.z = -0.25; B.box(0.04, 0.04, 0.34, "#3a3a40", 0.33, 0.66, 0, { in: g }); B.box(0.22, 0.05, 0.1, "#1d1a26", -0.3, 0.66, 0, { in: g });
    return g; };

  return {
    cast: {
      benny: { jacket: TEAL, pants: "#3a4a6a", boots: "#2a2a30", hat: "hair", hair: "#5a3a24", skin: "#f0c8a0", buttons: ORANGE, pins: ORANGE },
      striker: { jacket: TEAL, pants: "#f4efe2", boots: "#1a1a1a", hat: "hair", hair: "#1a1a1a", skin: "#c89060", buttons: ORANGE },
      keeper: { jacket: "#e8c23a", pants: "#2a2a30", boots: "#1a1a1a", hat: "cap", cap: "#2a2a30", capColor: "#2a2a30", skin: "#f2c6a0", buttons: "#2a2a30" },
      rosa: { jacket: "#3f5f8a", pants: "#2f3f5a", boots: "#3a2418", hat: "hardhat", cap: GOLD, capColor: GOLD, hair: "#2a1a12", skin: "#d8a070", buttons: GOLD, build: "stout" },
    },
    sets: {
      // floodlit night stadium: pitch, goal with net, stands full of fans, scoreboard
      stadium: (B) => {
        B.ground("grass", 300, 300);
        for (let i = 0; i < 10; i++) B.box(60, 0.012, 2.5, i % 2 ? "#3a8a36" : "#46993f", 0, 0.004, 4 - i * 2.5, { cast: false });
        B.box(14, 0.02, 0.1, "#f4f6f2", 0, 0.012, -8, { cast: false }); for (const sx of [-4.5, 4.5]) B.box(0.1, 0.02, 5, "#f4f6f2", sx, 0.012, -5.5, { cast: false }); B.box(9.1, 0.02, 0.1, "#f4f6f2", 0, 0.012, -3, { cast: false });
        B.cyl(0.12, 0.12, 0.02, "#f4f6f2", 0, 0.012, 1.0, { seg: 16, cast: false });
        // goal: posts, bar, net
        for (const sx of [-2.6, 2.6]) B.cyl(0.07, 0.07, 2.3, "#ffffff", sx, 0, -8, { seg: 12 }); H.bar = B.dyn(B.box(5.34, 0.13, 0.13, "#ffffff", 0, 2.3, -8));
        H.net = B.dyn(B.plate(5.2, 2.3, tex(B, 512, 256, net), 0, 1.15, -9.2, { d: 0.02 })); for (const sx of [-2.6, 2.6]) B.plate(1.2, 2.3, tex(B, 128, 256, net), sx, 1.15, -8.6, { d: 0.02, ry: Math.PI / 2 });
        // stands
        const ct = tex(B, 1024, 256, crowd); for (let i = 0; i < 6; i++) { B.box(60, 1.2, 2.2, "concrete:#5a6070", 0, i * 1.2, -15 - i * 2.2, { cast: false }); B.plate(60, 1.1, ct, 0, i * 1.2 + 1.75, -14.2 - i * 2.2, { d: 0.02 }); }
        B.box(60, 2.2, 0.3, "stripes:#1f8a8a:#f07a2a", 0, 0, -13.2, { cast: false });
        H.score = live(B, 5.4, 1.8, 0, 9.6, -24, boardPaint, { frame: "#2a2d36", init: { t: "PENALTIES\n3 - 3" } });
        for (const [x, z] of [[-14, -14], [14, -14]]) { B.cyl(0.2, 0.3, 16, "#5a6070", x, 0, z, { seg: 10 }); B.box(3.4, 1.6, 0.4, "#fffbe0", x, 16, z); }
        B.lamp(-8, 12, -6, "#fff6dc", 2.2, 40); B.lamp(8, 12, -6, "#fff6dc", 2.2, 40); B.lamp(0, 6, 6, "#fff6dc", 1.4, 30);
        H.ball = B.dyn(B.ball(0.14, "#ffffff", 0, 0.14, 1.0)); for (let i = 0; i < 5; i++) B.ball(0.045, "#1d1a26", Math.cos(i * 1.26) * 0.11, Math.sin(i * 1.26) * 0.11, 0.06, { in: H.ball, cast: false });
      },
      // Benny's living room: blue wallpaper, orange sofa, the TV, a GO TEAM pennant
      home: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#3f5a7a", floor: "floor:#9a6b42", w: 8, d: 6, h: 3.2, windows: [2.7], door: false });
        B.prop.rug({ x: 0, z: -0.4, w: 3.4, d: 2.2, col: "#c8843a" });
        H.sofa = B.dyn(B.grp(0, 0, -1.9, 0, 1)); B.box(2.6, 0.45, 0.9, "carpet:#e07a3a", 0, 0, 0, { in: H.sofa }); B.box(2.6, 0.55, 0.22, "carpet:#d06a2a", 0, 0.45, -0.34, { in: H.sofa });
        for (const sx of [-1.38, 1.38]) B.box(0.2, 0.68, 0.9, "carpet:#d06a2a", sx, 0, 0, { in: H.sofa });
        B.plate(1.6, 0.5, tex(B, 512, 160, pennant), -1.9, 2.25, -2.95, { d: 0.01 });
        B.prop.lamp({ kind: "floor", x: -2.6, z: -2.2, intensity: 4, dist: 7 }); B.prop.plant({ x: 3.2, z: -2.4 });
        B.box(1.1, 0.4, 0.6, "floor:#6a4630", 0, 0, -0.6); B.cyl(0.22, 0.16, 0.12, "#f4efe2", 0.2, 0.4, -0.6, { seg: 16 });
        H.tv = live(B, 1.6, 0.95, 2.2, 1.35, -2.9, tvPaint, { frame: "#16161c" }); B.box(1.3, 0.85, 0.45, "floor:#5a3a24", 2.2, 0, -2.75);
        H.ball2 = hide(B.dyn(B.ball(0.14, "#ffffff", 0, 3, -1.8))); for (let i = 0; i < 5; i++) B.ball(0.045, "#1d1a26", Math.cos(i * 1.26) * 0.11, Math.sin(i * 1.26) * 0.11, 0.06, { in: H.ball2, cast: false });
        B.lamp(0, 2.8, 0.8, "#ffe0b0", 1.3, 9); B.lamp(2.2, 1.4, -2.2, "#9ad8ff", 0.9, 5);
      },
      // morning city plaza: a giant market screen on a stand, a newsstand
      plaza: (B) => {
        B.set.city({ seed: 12 });
        H.big = B.prop.screen({ x: 0, z: -5, y0: 2.3, w: 4.4, h: 2.7, stand: true, label: "MARKET", ticker: "" });
        B.box(0.5, 2.3, 0.4, "#2a2d36", -1.6, 0, -5.05); B.box(0.5, 2.3, 0.4, "#2a2d36", 1.6, 0, -5.05);
        H.kiosk = B.dyn(B.grp(-3.2, 0, -2.4, 0.5, 1)); B.box(1.6, 1.1, 1.0, "planks:#2f6a4a", 0, 0, 0, { in: H.kiosk }); B.box(1.8, 0.1, 1.2, "#c0353a", 0, 2.1, 0, { in: H.kiosk });
        for (const sx of [-0.8, 0.8]) B.box(0.06, 1.0, 0.06, "#2a2d36", sx, 1.1, 0.5, { in: H.kiosk });
        B.plate(1.3, 0.5, tt(B, "KNOCKED\nOUT!", CREAM, RED, 1.3, 0.5), 0, 1.5, 0.52, { in: H.kiosk, d: 0.01 });
        for (const sx of [-3.8, 3.8]) B.prop.lampPost({ x: sx, z: -1.2 }); B.prop.bench({ x: 2.8, z: -2.2, ry: -0.4 }); B.prop.tree({ x: 5.5, z: -6, kind: "oak" });
      },
      // the study's archive room: a wall of 1,162 match cards, a globe, a bars display, a cabinet of sports balls
      archive: (B) => {
        B.set.room({ style: "office", wall: "panel:#3a5a4a", floor: "carpet:#5a3a3a", w: 10, d: 7, h: 3.6, windows: [], door: false });
        B.plate(6.2, 2.0, tex(B, 1536, 496, wallPaint), -1.2, 2.25, -3.45, { d: 0.03, edge: GOLD });
        B.prop.sign({ x: -1.2, y: 3.3, z: -3.4, w: 2.6, h: 0.34, text: "1973 – 2004", bg: CREAM, fg: INK });
        B.box(6.0, 0.9, 0.6, "floor:#6a4630", -1.2, 0, -3.0);
        H.cricket = B.dyn(B.ball(0.16, "#b8202a", -3.2, 1.06, -3.0)); B.box(0.34, 0.02, 0.02, CREAM, -3.37, 1.06, -2.85).rotation.y = 0;
        H.rugby = B.dyn(B.ball(0.2, "#a8582a", -1.2, 1.1, -3.0, { sx: 1.6 })); B.box(0.22, 0.03, 0.02, CREAM, -1.31, 1.18, -2.8);
        H.basket = B.dyn(B.ball(0.26, "#e8762a", 0.8, 1.16, -3.0)); B.box(0.02, 0.5, 0.02, INK, 0.8, 0.91, -2.74); B.box(0.5, 0.02, 0.02, INK, 0.55, 1.16, -2.74);
        for (const [x, t] of [[-3.2, "CRICKET"], [-1.2, "RUGBY"], [0.8, "BASKETBALL"]]) B.plate(1.0, 0.22, tt(B, t, GOLD, INK, 1.0, 0.22), x, 0.55, -2.69, { d: 0.01 });
        B.prop.desk({ x: 3.1, z: -2.2, w: 1.6 }); H.globe = B.prop.globe({ x: 3.4, y: 0.78, z: -2.2 }); B.prop.lamp({ kind: "desk", x: 2.6, y: 0.78, z: -2.3, intensity: 3, dist: 5 });
        H.bars = B.prop.bars3d({ x: 3.0, z: -0.6, vals: [0.25, 0.7], cols: ["#e88a7a", RED], bw: 0.6, gap: 0.45, h: 1.6 });
        B.plate(0.7, 0.2, tt(B, "BIG", CREAM, INK, 0.7, 0.2), 2.47, 0.12, -0.25, { d: 0.01 }); B.plate(0.7, 0.2, tt(B, "SMALL", CREAM, RED, 0.7, 0.2), 3.53, 0.12, -0.25, { d: 0.01 });
        B.prop.lamp({ kind: "hang", x: -1.2, y: 3.6, z: -1.6, cord: 0.6, intensity: 4, dist: 8 });
      },
      // BIKE WORKS: brick factory, conveyor of bicycles
      factory: (B) => {
        B.set.room({ style: "factory", w: 10, d: 8, h: 4.6, windows: [-3.2, 0, 3.2], door: false });
        B.prop.sign({ x: 0, y: 3.55, z: -3.85, w: 3.0, h: 0.6, text: "BIKE WORKS", bg: GOLD, fg: INK });
        B.box(9, 0.72, 1.0, "metal:#4a4e56", 0, 0, -1.4); B.box(9, 0.04, 0.92, "stripes:#2a2a2e:#3a3a40", 0, 0.72, -1.4);
        H.bikes = []; for (let i = 0; i < 6; i++) H.bikes.push(bike(B, -4 + i * 1.6, 0.76, -1.4, [RED, TEAL, ORANGE, "#3f6fb5", GOLD, "#6a3a8a"][i]));
        H.hero = bike(B, 0, 0, 0.6, TEAL);
        for (const sx of [-3, 0, 3]) B.prop.lamp({ kind: "hang", x: sx, y: 4.6, z: -1.2, cord: 0.9, intensity: 3, dist: 7, col: "#3a3e46" });
        B.prop.crate({ x: -4.0, z: -3.2, label: "WHEELS" }); B.prop.crate({ x: 4.0, z: -3.2, label: "FRAMES" });
      },
      // Benny's bright Monday office: desk, monitor with the email, wall clock, calendar
      office: (B) => {
        B.set.room({ style: "modern", w: 8, d: 6, h: 3.2, windows: [-2.6, 2.6], door: false, lit: true });
        B.prop.desk({ x: 0.3, z: -1.6, w: 2.0, col: "#e8e4dc" });
        H.mail = live(B, 0.9, 0.56, 0.75, 1.14, -1.75, mailPaint, { frame: "#1d1a26", init: { angry: false } }); B.box(0.08, 0.32, 0.08, "#2a2d36", 0.75, 0.81, -1.85);
        B.prop.clock({ x: -1.4, y: 2.4, z: -2.9, r: 0.3, time: 9.0 }); B.prop.sign({ x: 1.6, y: 2.2, z: -2.9, w: 1.0, h: 0.32, text: "MONDAY", bg: RED, fg: "#fff" });
        B.prop.plant({ x: -2.8, z: -2.3 }); B.prop.chair({ x: 0.3, z: -1.1, ry: Math.PI });
        H.cloud = hide(B.dyn(B.grp(-0.35, 2.05, -1.3, 0, 0.26))); B.prop.cloud3d({ col: "#6a6f7a", in: H.cloud });
      },
      // inside Benny's head: the mind control room, a rain cloud over the desk
      mind: (B) => {
        H.mind = B.set.mind({ left: "GLUM", right: "CHEER", eye: "#8a9ab0" });
        H.mcloud = B.dyn(B.grp(0, 3.0, -1.6, 0, 0.42)); B.prop.cloud3d({ col: "#5a5f6a", in: H.mcloud });
        H.drops = []; for (let i = 0; i < 14; i++) H.drops.push(B.dyn(B.box(0.03, 0.16, 0.03, "#8ac8ff", -1.2 + (i % 7) * 0.4, 2.6, -1.6 + Math.floor(i / 7) * 0.3, { cast: false })));
        B.plate(0.7, 0.24, tt(B, "SELL", RED, "#fff", 0.7, 0.24), -1.6, 0.6, -1.15, { d: 0.01 });
        B.lamp(0, 3.4, 0.5, "#cfefff", 1.2, 9);
      },
    },
    shots: (() => {
      const tKnock = W(0, "knocked"), tStock = W(0, "stock"), tFalls = W(0, "falls"), tNext = W(0, "next"), tDay = W(0, "day."),
        tThree = W(1, "Three"), tThou = W(1, "thousand"), tAcross = W(1, "across"), tDec = W(1, "decades."),
        tImag = W(2, "Imagine"), tBenny = W(2, "Benny,"), tSmall2 = W(2, "small"), tPort = W(2, "portfolio."),
        tPen = W(3, "Penalty"), tShoot = W(3, "shootout."), tSends = W(3, "sends"), tOrbit = W(3, "orbit."),
        tOut = W(4, "out"), tCup4 = W(4, "Cup."),
        tAvg = W(5, "average,"), tDrops = W(5, "drops"), tHalf = W(5, "half"), tDay5 = W(5, "day."),
        tSmall6 = W(6, "Small"), tHard = W(6, "hardest."),
        tWhy = W(7, "Why"), tMissed = W(7, "missed"), tBike = W(7, "bicycle"), tFact = W(7, "factory"), tLess = W(7, "less?"),
        tSee = W(8, "see,"), tMon = W(8, "Monday"), tSounds = W(8, "sounds"), tFur = W(8, "furious."),
        tSame = W(9, "Same"), tDiff = W(9, "Different"), tMood9 = W(9, "mood."),
        tPrices = W(10, "Prices"), tPeople = W(10, "people,"), tBring = W(10, "bring"), tMood = W(10, "mood"), tWork = W(10, "work."),
        tCricket = W(11, "cricket,"), tRugby = W(11, "rugby"), tBasket = W(11, "basketball"), tToo = W(11, "too."),
        tWins = W(12, "wins?"), tNo = W(12, "No"), tRally = W(12, "rally."),
        tNever = W(13, "never"), tPenalty = W(13, "penalty."), tIts = W(13, "Its"), tDid = W(13, "did.");
      const NIGHT = K.light("night", { hemi: 1.9, sunI: 1.9, fogNear: 40, fogFar: 160 });
      const down = (x) => 0.75 - 0.5 * x * x - 0.04 * Math.sin(x * 14);
      const flat = (x) => 0.5 + 0.02 * Math.sin(x * 12);
      const belt = (f) => H.bikes.forEach((b, i) => { b.position.x = (((i * 1.6 + f * 0.025) % 9.6) + 9.6) % 9.6 - 4.8; });
      const ball = (p, r = [0, 0, 0]) => { H.ball.position.set(p[0], p[1], p[2]); H.ball.rotation.set(r[0], r[1], r[2]); };
      return [
        // 0 · frame 0: the ball is already flying at the goal, the keeper dives and punches it away — KNOCKED OUT
        { set: "stadium", f: 0, light: NIGHT, cam: (u, lf, f) => { const k = E.ss(E.prog(f, 0, 30)); return { p: [E.lerp(0.6, 1.6, k), E.lerp(1.0, 1.7, k), E.lerp(0.0, -1.6, k)], t: [E.lerp(0.4, 0.6, k), E.lerp(0.9, 1.3, k), -8], fov: 46 }; },
          act: (S, u, f) => { const k = E.prog(f, 0, 22), back = E.prog(f, 22, 60);
            if (f < 22) ball([E.lerp(0.2, 1.3, k), E.lerp(0.4, 1.3, k), E.lerp(-1.5, -7.6, k)], [f * 0.4, 0, 0]); else ball([1.3 + 2.5 * back, 1.3 + 1.6 * back - 2.2 * back * back, -7.6 + 3 * back], [f * 0.3, 0, 0]);
            S.actor("keeper", { x: E.lerp(0, 0.9, E.easeOut(E.prog(f, 4, 22))), y: 0.3 * Math.sin(Math.PI * E.prog(f, 4, 30)), z: -7.6, expr: f < 22 ? "stern" : "grin", prop: "up", tilt: -30 * E.prog(f, 4, 20) });
            H.score.draw({ t: f < tKnock - 2 ? "PENALTIES\n3 - 4" : "KNOCKED\nOUT", bg: f < tKnock - 2 ? "#101418" : "#5a1414" }); S.kick(22, 0.1); S.sfx("whoosh", 0);
            S.pop("impact", 22, 18, { x: 1.3, y: 1.8, z: -7.4, w: 1.0, h: 0.45, text: "SAVED!" });
            S.pop("label", tKnock - 4, 52, { x: 0.75, y: 2.35, z: -6.0, w: 1.6, h: 0.4, text: "KNOCKED OUT", bg: RED, col: "#ffffff", hold: true }); } },
        // 1 · your stock market falls the next day: whip to the morning plaza, the giant screen slides red
        { set: "plaza", word: [0, "stock"], lead: 4, trans: "whip", dir: 1, light: "cold", cam: CAM.fit([0, 2.9, -4.4], { w: 5.6, a0: -12, a1: -4, e0: 4, e1: 2, push: 0.08 }),
          act: (S, u, f) => { const k = E.prog(f, tStock, tDay); H.big.draw({ curve: down, t: 0.25 + 0.75 * k, down: f >= tFalls, label: "STOCK MARKET", ticker: "NEXT DAY ▼" });
            S.pop("arrow", tFalls - 2, 40, { x: 1.6, y: 3.6, z: -4.6, w: 0.6, h: 0.8, dir: "down", hold: true });
            S.pop("label", tNext - 2, 30, { x: -0.6, y: 1.7, z: -3.4, w: 1.4, h: 0.34, text: "NEXT DAY", bg: CREAM, col: INK, hold: true }); } },
        // 2 · Three finance researchers…: dissolve to the archive room, glide along the wall of match cards
        { set: "archive", beat: 1, trans: "dissolve", light: "office", cam: CAM.fit([-0.6, 1.8, -2.6], { w: 4.6, a0: -18, a1: -6, e0: 6, e1: 3, push: 0.08 }),
          act: (S, u, f) => { H.bars.visible = false; S.pop("label", tThree - 2, 60, { x: -1.2, y: 0.95, z: -2.2, w: 2.2, h: 0.36, text: "THE STUDY", bg: GOLD, col: INK, hold: true }); S.pop("page", tThree + 10, 30, { x: 1.2, y: 1.6, z: -2.0, w: 0.5, h: 0.6 }); } },
        // 3 · over a thousand national-team matches: close on the card wall
        { set: "archive", word: [1, "thousand"], light: "office", coc: 10, cam: CAM.fit([-1.4, 2.2, -3.4], { w: 2.4, a0: 10, a1: 2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.bars.visible = false; S.pop("label", tThou - 2, 50, { x: -1.4, y: 2.25, z: -2.9, w: 1.8, h: 0.4, text: "1,162 MATCHES", bg: CREAM, col: INK, hold: true }); } },
        // 4 · across three decades: the globe spins; 1973 – 2004
        { set: "archive", word: [1, "across"], trans: "whip", dir: 1, light: "office", coc: 10, cam: CAM.fit([3.3, 1.2, -2.2], { w: 1.6, a0: -14, a1: -4, elev: 8, push: 0.1 }),
          act: (S, u, f) => { H.bars.visible = false; H.globe.sph.rotation.y = f * 0.12; S.pop("label", tAcross + 4, 40, { x: 3.2, y: 1.85, z: -1.9, w: 1.3, h: 0.3, text: "3 DECADES", bg: GOLD, col: INK, hold: true }); } },
        // 5 · Imagine you're Benny, a fan…: dissolve to the living room, Benny on the orange sofa in his teal jersey
        { set: "home", beat: 2, trans: "dissolve", light: "lamp", cam: CAM.fit([0, 1.3, -1.7], { w: 3.0, a0: -10, a1: -2, e0: 6, e1: 3, push: 0.1 }),
          act: (S, u, f) => { H.tv.draw({ t: "LIVE · PENALTIES" }); S.actor("benny", { x: 0, y: 0.1, z: -1.75, mode: "sit", expr: "grin", prop: "fists", look: 0.4 });
            S.pop("label", tBenny - 4, 50, { x: -0.6, y: 2.2, z: -1.5, w: 1.0, h: 0.32, text: "BENNY", bg: GOLD, col: INK, hold: true }); } },
        // 6 · with a small stock portfolio: close, Benny shows his little portfolio page
        { set: "home", word: [2, "small"], light: "lamp", coc: 11, cam: CAM.fit([0, 1.25, -1.75], { w: 1.5, a0: 6, a1: 0, elev: 2, push: 0.12 }),
          act: (S, u, f) => { H.tv.draw({ t: "LIVE · PENALTIES" }); S.actor("benny", { x: 0, y: 0.1, z: -1.75, mode: "sit", expr: "smile", prop: "paper", look: 0 });
            S.pop("label", tSmall2, 40, { x: 0, y: 2.0, z: -1.5, w: 1.3, h: 0.28, text: "MY LITTLE PORTFOLIO", bg: CREAM, col: TEAL, hold: true }); } },
        // 7 · Penalty shootout: whip to the stadium, wide behind the striker at the spot, keeper bouncing on the line
        { set: "stadium", beat: 3, trans: "whip", dir: -1, light: NIGHT, cam: CAM.fit([0, 1.3, -3.5], { w: 6.0, a0: 4, a1: -2, e0: 4, e1: 3, push: 0.08 }),
          act: (S, u, f) => { ball([0, 0.14, 1.0]); H.score.draw({ t: "PENALTIES\n3 - 3" }); S.actor("striker", { x: -0.35, z: 1.5, expr: "stern", look: 0 });
            S.actor("keeper", { x: 0.5 * Math.sin(f * 0.18), y: 0.08 * Math.abs(Math.sin(f * 0.36)), z: -7.8, expr: "grin", prop: "up" });
            S.pop("label", tPen - 2, 50, { x: 0, y: 3.0, z: -5, w: 2.6, h: 0.5, text: "PENALTY SHOOTOUT", bg: GOLD, col: INK, hold: true }); } },
        // 8 · Your striker sends the ball into orbit: the kick, the camera tilts up after the ball into the night sky
        { set: "stadium", word: [3, "sends"], light: NIGHT, cam: (u, lf, f) => { const k = E.ss(E.prog(f, tSends + 4, tOrbit + 10)); return { p: [0.9, 1.2, 4.2], t: [0, E.lerp(1.0, 7.5, k), E.lerp(-2, -9, k)], fov: 44 }; },
          act: (S, u, f) => { const k = E.prog(f, tSends + 4, tOrbit + 16); ball(f < tSends + 4 ? [0, 0.14, 1.0] : [0.3 * k, 0.14 + 14 * Math.pow(k, 1.3), 1.0 - 12 * k], [f * 0.5, 0, f * 0.2]);
            S.actor("striker", { x: -0.35 + 0.3 * E.prog(f, tSends - 8, tSends + 4), z: 1.5, expr: f < tOrbit ? "stern" : "shock", prop: f > tSends + 6 ? "up" : null, look: 0 }); S.kick(tSends + 4, 0.1);
            S.pop("stars", tOrbit, 30, { x: 0.3, y: 14, z: -11, w: 2.0, h: 2.0 }); S.pop("label", tOrbit, 30, { x: 0.3, y: 12.2, z: -10.5, w: 2.6, h: 0.7, text: "ORBIT!", bg: ORANGE, col: "#ffffff", hold: true }); } },
        // 9 · You're out of the World Cup: smash to the living room, Benny leaps up in shock; OUT!
        { set: "home", beat: 4, trans: "smash", light: "lamp", cam: CAM.fit([0, 1.45, -1.6], { w: 2.2, a0: 8, a1: 2, elev: 4, push: 0.14, roll: 2 }),
          act: (S, u, f) => { H.tv.draw({ t: "OUT OF THE CUP", red: true, by: 0.1 }); S.actor("benny", { x: 0, z: -1.5, expr: "shock", prop: "fists", look: 0 }); S.kick(tOut, 0.16);
            S.pop("impact", tOut, 30, { x: 0, y: 2.35, z: -1.3, w: 1.1, h: 0.5, text: "OUT!" }); } },
        // 10 · On average, the losing country's market drops…: whip to the morning plaza, Benny walks past the red screen
        { set: "plaza", beat: 5, trans: "whip", dir: 1, light: "cold", cam: CAM.fit([0, 2.4, -3.6], { w: 5.0, a0: 14, a1: 6, e0: 6, e1: 3, push: 0.08 }),
          act: (S, u, f) => { const k = E.prog(f, S.a, tDrops + 6); H.big.draw({ curve: down, t: 0.3 + 0.7 * k, down: true, label: "STOCK MARKET", ticker: "THE MORNING AFTER" });
            S.actor("benny", { x: E.lerp(-1.6, 0.6, u), z: -2.6, mode: "stroll", phase: f * 0.05, expr: "nervous", prop: "paper", look: 0.3 }); S.kick(tDrops, 0.08);
            S.pop("arrow", tDrops - 2, 40, { x: 1.7, y: 3.7, z: -4.6, w: 0.6, h: 0.8, dir: "down", hold: true }); } },
        // 11 · about half a percent: insert on the big screen; ABOUT −0.5 %
        { set: "plaza", word: [5, "half"], light: "cold", coc: 10, steady: true, cam: CAM.fit([0, 3.7, -5], { w: 3.4, a0: 0, a1: 3, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.big.draw({ curve: down, t: 1, down: true, label: "MARKET  -0.5%", ticker: "AVERAGE, DAY AFTER A KNOCKOUT LOSS" });
            S.pop("label", tHalf - 2, 50, { x: 0, y: 2.65, z: -4.6, w: 2.0, h: 0.4, text: "ABOUT −0.5%", bg: RED, col: "#ffffff", hold: true }); } },
        // 12 · Small companies fall hardest: whip to the archive bars, the SMALL bar grows tall
        { set: "archive", beat: 6, trans: "whip", dir: -1, light: "office", cam: CAM.fit([3.0, 1.0, -0.6], { w: 2.4, a0: -10, a1: -2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.bars.grow([E.back(E.prog(f, S.a, S.a + 14)), E.back(E.prog(f, tSmall6 + 6, tHard + 4))]);
            S.pop("label", S.a + 2, 60, { x: 3.0, y: 2.15, z: -0.4, w: 1.9, h: 0.32, text: "HOW FAR THEY FELL", bg: CREAM, col: INK, hold: true });
            S.pop("impact", tHard, 24, { x: 3.55, y: 1.65, z: -0.3, w: 0.9, h: 0.4, text: "OUCH!" }); } },
        // 13 · Why would a missed penalty make a bicycle factory…: whip to BIKE WORKS, bicycles roll down the line, Rosa welds
        { set: "factory", beat: 7, trans: "whip", dir: 1, light: "office", cam: CAM.fit([0, 1.4, -1.4], { w: 4.6, a0: -14, a1: -4, e0: 8, e1: 4, push: 0.1 }),
          act: (S, u, f) => { belt(f); S.actor("rosa", { x: -1.4, z: -0.6, expr: "smile", prop: "hold", look: 0.4 }); S.pop("sparks", S.a + 6, 40, { x: -0.9, y: 1.0, z: -1.0, w: 0.4, h: 0.4 });
            S.pop("label", tBike - 2, 40, { x: 1.2, y: 2.6, z: -1.2, w: 1.7, h: 0.34, text: "BIKE FACTORY", bg: GOLD, col: INK, hold: true }); } },
        // 14 · worth less?: close on a finished bike, a price tag and a big question mark
        { set: "factory", word: [7, "factory"], light: "office", coc: 11, cam: CAM.fit([0, 0.8, 0.6], { w: 1.8, a0: 12, a1: 4, elev: 6, push: 0.12 }),
          act: (S, u, f) => { belt(f); S.pop("label", tFact + 4, 40, { x: 0.0, y: 1.35, z: 0.9, w: 1.1, h: 0.28, text: "WORTH LESS?", bg: RED, col: "#ffffff", hold: true });
            S.pop("question", tLess - 4, 30, { x: -0.55, y: 1.45, z: 0.9, w: 0.35, h: 0.5, hold: true }); } },
        // 15 · You see, your team loses…: whip to the bright Monday office, Benny slumps at his desk
        { set: "office", beat: 8, trans: "whip", dir: -1, light: "office", cam: CAM.fit([0.1, 1.35, -1.5], { w: 2.8, a0: -12, a1: -4, e0: 8, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.mail.draw({ angry: false }); S.actor("benny", { x: -0.35, z: -1.0, expr: "pained", look: 0.5 }); } },
        // 16 · on Monday your boss's email sounds furious: close on the monitor — same words, now red and shaking; storm cloud
        { set: "office", word: [8, "Monday"], light: "storm", coc: 10, cam: CAM.fit([0.25, 1.4, -1.5], { w: 1.9, a0: 14, a1: 6, elev: 4, push: 0.12, roll: 2 }),
          act: (S, u, f) => { const ang = f >= tSounds; H.mail.draw({ angry: ang, s: ang ? Math.floor(f / 2) : 0 }); H.cloud.visible = ang;
            S.actor("benny", { x: -0.35, z: -1.0, expr: ang ? "nervous" : "pained", look: 0.6 }); S.pop("sweat", tFur, 24, { x: -0.05, y: AH + 0.25, z: -0.9, w: 0.2, h: 0.3 });
            S.pop("label", tMon - 2, 30, { x: -0.6, y: 2.25, z: -1.2, w: 1.0, h: 0.3, text: "MONDAY", bg: CREAM, col: INK, hold: true });
            S.pop("impact", tFur, 26, { x: 0.75, y: 1.95, z: -1.5, w: 1.1, h: 0.42, text: "FURIOUS?!" }); } },
        // 17 · Same email. Different mood.: dissolve to the same desk in sunny light, the email calm, Benny relaxed
        { set: "office", beat: 9, trans: "dissolve", light: "golden", coc: 10, cam: CAM.fit([0.25, 1.4, -1.5], { w: 1.9, a0: 4, a1: -2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.mail.draw({ angry: false }); S.actor("benny", { x: -0.35, z: -1.0, expr: f >= tDiff ? "smile" : "neutral", look: 0.6 });
            S.pop("label", tSame - 2, 60, { x: 0.6, y: 1.75, z: -1.4, w: 0.9, h: 0.24, text: "SAME EMAIL", bg: CREAM, col: INK, hold: true });
            S.pop("label", tDiff - 2, 40, { x: 0.15, y: 2.1, z: -0.9, w: 1.2, h: 0.28, text: "DIFFERENT MOOD", bg: GOLD, col: INK, hold: true }); } },
        // 18 · Prices are set by people…: push THROUGH into Benny's head — the control room under a rain cloud
        { set: "mind", beat: 10, trans: "zoom", light: "mind", cam: CAM.fit([-0.6, 1.6, -1.4], { w: 4.0, a0: -10, a1: 4, e0: 8, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.drops.forEach((d, i) => { d.position.y = 2.7 - ((f * 0.06 + i * 0.37) % 2.0); });
            S.actor("benny", { key: "mini", x: -1.9, z: -0.7, expr: "nervous", prop: "point", look: 0.6 });
            S.pop("label", tPrices - 2, 50, { x: 0.2, y: 2.15, z: -0.8, w: 2.2, h: 0.36, text: "PRICES = PEOPLE", bg: CREAM, col: INK, hold: true }); } },
        // 19 · and people bring their mood to work: close, mini-Benny yanks the red SELL lever
        { set: "mind", word: [10, "bring"], light: "mind", coc: 10, cam: CAM.fit([-2.0, 1.25, -1.2], { w: 1.9, a0: 12, a1: 4, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.drops.forEach((d, i) => { d.position.y = 2.7 - ((f * 0.06 + i * 0.37) % 2.0); }); H.mind.levers[0].rotation.x = 0.9 * E.back(E.prog(f, tMood - 4, tMood + 6));
            S.actor("benny", { key: "mini", x: -2.4, z: -0.9, expr: f >= tMood ? "pained" : "nervous", prop: "point", look: 0.6 }); S.kick(tMood + 2, 0.08);
            S.pop("label", tMood - 2, 40, { x: -1.7, y: 1.95, z: -1.0, w: 1.4, h: 0.3, text: "BAD MOOD", bg: "#5a5f6a", col: "#ffffff", hold: true }); } },
        // 20 · cricket, rugby and basketball losses too: whip to the archive's ball cabinet, red arrows over each ball
        { set: "archive", beat: 11, trans: "whip", dir: 1, light: "office", cam: CAM.fit([-1.2, 1.25, -3.0], { w: 4.6, a0: -6, a1: 2, e0: 8, e1: 5, push: 0.08 }),
          act: (S, u, f) => { H.bars.visible = false; H.basket.scale.set(1, 1, 1);
            for (const [x, t0] of [[-3.2, tCricket], [-1.2, tRugby], [0.8, tBasket]]) S.pop("arrow", t0 - 2, 90, { x, y: 1.85, z: -2.8, w: 0.45, h: 0.6, dir: "down", hold: true }); } },
        // 21 · …basketball losses too: close on the basketball as it sags flat
        { set: "archive", word: [11, "basketball"], light: "office", coc: 11, cam: CAM.fit([0.8, 1.2, -3.0], { w: 1.4, a0: 10, a1: 2, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.bars.visible = false; const k = E.ss(E.prog(f, tBasket + 8, tToo + 6)); H.basket.scale.set(1 + 0.25 * k, 1 - 0.45 * k, 1 + 0.25 * k); H.basket.position.y = 1.16 - 0.1 * k;
            S.pop("arrow", S.a, 80, { x: 0.8, y: 1.75, z: -2.8, w: 0.45, h: 0.6, dir: "down", hold: true, pop: false }); S.pop("puff", tToo, 18, { x: 0.8, y: 1.15, z: -2.7, w: 0.6, h: 0.4 }); } },
        // 22 · And when your team wins?: whip to the stadium, the striker scores, the net bulges, confetti
        { set: "stadium", beat: 12, trans: "whip", dir: -1, light: NIGHT, cam: CAM.fit([0, 1.4, -6.2], { w: 4.2, a0: 10, a1: 2, e0: 6, e1: 3, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, S.a, S.a + 14); ball(k < 1 ? [E.lerp(0, -1.8, k), E.lerp(0.14, 1.6, k), E.lerp(1.0, -8.9, k)] : [-1.8, 1.6, -8.9]); H.net.position.z = -9.2 - (k >= 1 ? 0.25 * Math.exp(-(f - S.a - 14) * 0.15) : 0);
            H.score.draw({ t: "GOAL!\nWIN", bg: "#14501e" }); S.actor("striker", { x: 0.6, z: -5.0, expr: "laugh", prop: "up", look: 0 }); S.actor("keeper", { x: -1.4, y: 0, z: -7.9, expr: "pained", tilt: 25 });
            S.pop("confetti", S.a + 14, 50, { x: 0, y: 2.6, z: -5, w: 3.0, h: 2.0 }); S.pop("label", tWins - 2, 30, { x: 0.6, y: 2.3, z: -4.8, w: 1.2, h: 0.4, text: "WIN!", bg: GOLD, col: INK, hold: true }); } },
        // 23 · No matching rally.: hard cut to the plaza screen, a flat line under a grey sky
        { set: "plaza", word: [12, "No"], light: "storm", steady: true, coc: 9, cam: CAM.fit([0, 3.6, -5], { w: 3.6, a0: -2, a1: 1, elev: 2, push: 0.06 }),
          act: (S, u, f) => { H.big.draw({ curve: flat, t: Math.min(1, 0.3 + (f - S.a) / 30), down: false, label: "STOCK MARKET", ticker: "THE DAY AFTER A WIN" });
            S.pop("label", tNo, 50, { x: 0, y: 2.65, z: -4.6, w: 1.8, h: 0.4, text: "NO RALLY", bg: "#3a3f4a", col: "#ffffff", hold: true }); } },
        // 24 · The factory never missed a penalty: back at BIKE WORKS, calm, bikes roll on, Rosa gives a thumbs-up
        { set: "factory", beat: 13, trans: "dissolve", light: "office", cam: CAM.fit([-0.4, 1.4, -0.8], { w: 3.4, a0: 10, a1: 2, e0: 6, e1: 3, push: 0.08 }),
          act: (S, u, f) => { belt(f); S.actor("rosa", { x: -1.0, z: -0.3, expr: "smile_closed", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.3), look: 0 });
            S.pop("label", tNever - 2, 50, { x: -0.4, y: 2.45, z: -0.4, w: 2.0, h: 0.32, text: "BUSINESS AS USUAL", bg: GOLD, col: INK, hold: true }); } },
        // 25 · Its owners did.: the living room, Benny glum on the sofa — the orbiting ball drops out of the sky onto his head: BONK
        { set: "home", word: [13, "Its"], trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([0, 1.45, -1.75], { w: 2.2, a0: -6, a1: 0, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.tv.draw({ t: "OUT OF THE CUP", red: true }); const k = E.prog(f, tDid - 10, tDid), hit = f >= tDid; H.ball2.visible = true;
            H.ball2.position.set(0.05, hit ? 1.95 + 0.6 * Math.sin(Math.min(1, (f - tDid) / 14) * Math.PI) - 0.9 * Math.max(0, (f - tDid - 14) / 10) : 3.4 - 1.5 * k * k, hit ? -1.6 + 0.04 * (f - tDid) : -1.7);
            S.actor("benny", { x: 0, y: 0.1, z: -1.75, mode: "sit", expr: hit ? "dazed" : "pained", look: 0 }); S.kick(tDid, 0.3);
            S.pop("impact", tDid, 26, { x: 0.45, y: 2.35, z: -1.5, w: 1.0, h: 0.45, text: "BONK!" }); S.pop("stars", tDid + 2, 30, { x: 0, y: 2.0, z: -1.5, w: 0.8, h: 0.4 }); } },
        // 26 · Follow…: calm living room, Benny stands facing us and points up at the follow card, framed low
        { set: "home", word: [14, "Follow"], lead: 2, steady: true, light: "lamp", cam: CAM.fit([0, 1.95, -1.4], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.tv.draw({ t: "NEXT MATCH SOON" }); S.actor("benny", { x: 0, z: -1.2, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
