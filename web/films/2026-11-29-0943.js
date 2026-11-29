// "The Year Nobody Could Sell" — July 31, 1914: war breaks out in Europe, foreign investors dump American stocks to get
// gold, and the New York Stock Exchange closes for four and a half months (stocks reopen December 12, 1914). Papers agree
// not to print off-exchange prices; a cash-only "outlaw" market of brokers trades in New Street behind the Exchange.
// 1915 becomes the Dow's best calendar year on record (+81.66%).
// Worlds: 1914 Wall Street with a columned Exchange whose giant bronze doors slam and get chained (summer morning, then
// December snow), your 1914 study (rolltop desk, glass-dome stock ticker, newspaper, framed share certificate), a dusk
// harbor with a black steamship bound for London (crates of U.S. STOCKS out, gold bars in), the narrow New Street alley
// full of bowler-hatted cash brokers, a teal "house" metaphor stage (a cottage with a blank price tag, rent into the
// mailbox, a working factory next door), and a crimson thermometer stage where the 1915 Dow mercury boils over.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const PI = Math.PI;
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#d23a3a", GREEN = "#2f9a5a", BRONZE = "#8a5a2a", TEAL = "#2a6a72", CRIMSON = "#7a1f2e";
  const HOUSE = K.backdrop(TEAL), HEAT = K.backdrop(CRIMSON);
  const cl = (x) => Math.max(0, Math.min(1, x));

  const tt = (B, s, bg, fg, pw, ph, font = "Georgia") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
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
  const center = (c, txt, x, y, fs, col, font = "Georgia") => { c.fillStyle = col; c.font = `bold ${fs}px ${font}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, x, y); };
  const prism = (B, w, h, d, m, x, y, z, inG) => { const sh = new B.THREE.Shape([new B.THREE.Vector2(-w / 2, 0), new B.THREE.Vector2(w / 2, 0), new B.THREE.Vector2(0, h)]);
    const me = new B.THREE.Mesh(new B.THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false }), B.mat(m)); me.position.set(x, y, z - d / 2); me.castShadow = true; me.receiveShadow = true; (inG || B.G).add(me); return me; };
  const torus = (B, r, t, col, x, y, z, inG, rx = 0, ry = 0) => { const me = new B.THREE.Mesh(new B.THREE.TorusGeometry(r, t, 8, 20), B.mat(col)); me.position.set(x, y, z); me.rotation.set(rx, ry, 0); me.castShadow = true; (inG || B.G).add(me); return me; };

  // painters
  const paperPaint = (c, w, h, q) => { c.fillStyle = "#f2ede0"; c.fillRect(0, 0, w, h); c.fillStyle = INK; c.fillRect(w * 0.05, h * 0.03, w * 0.9, h * 0.006);
    center(c, "THE DAILY LEDGER", w / 2, h * 0.08, Math.round(h * 0.06), INK, "Times New Roman"); c.fillRect(w * 0.05, h * 0.13, w * 0.9, h * 0.006);
    if (q.mode === "prices") { center(c, "STOCK PRICES", w / 2, h * 0.24, Math.round(h * 0.075), INK, "Times New Roman");
      for (let i = 0; i < 7; i++) { const y = h * (0.36 + i * 0.075); c.fillStyle = "#8a8478"; c.fillRect(w * 0.1, y, w * 0.38, h * 0.022); c.fillStyle = "#c8c2b4"; c.fillRect(w * 0.6, y, w * 0.3, h * 0.022); }
      if (q.stamp) { c.save(); c.translate(w / 2, h * 0.6); c.rotate(-0.2); c.strokeStyle = RED; c.lineWidth = 16; c.strokeRect(-w * 0.42, -h * 0.07, w * 0.84, h * 0.14); center(c, "NOT PRINTED", 0, 6, Math.round(h * 0.08), RED, "Arial"); c.restore(); }
    } else { center(c, "WAR IN", w / 2, h * 0.27, Math.round(h * 0.12), INK, "Times New Roman"); center(c, "EUROPE!", w / 2, h * 0.41, Math.round(h * 0.12), RED, "Times New Roman");
      center(c, "JULY 31, 1914", w / 2, h * 0.53, Math.round(h * 0.045), INK, "Times New Roman");
      c.fillStyle = "#9a9488"; for (let i = 0; i < 9; i++) for (const sx of [0.08, 0.53]) c.fillRect(w * sx, h * (0.6 + i * 0.04), w * 0.39, h * 0.014); } };
  const certPaint = (c, w, h, q) => { c.fillStyle = "#e8f0dc"; c.fillRect(0, 0, w, h); c.strokeStyle = "#2f6a4a"; c.lineWidth = 18; c.strokeRect(14, 14, w - 28, h - 28); c.lineWidth = 5; c.strokeRect(40, 40, w - 80, h - 80);
    center(c, "ONE SHARE", w / 2, h * 0.24, Math.round(h * 0.14), "#2f6a4a"); center(c, "COMMON STOCK", w / 2, h * 0.42, Math.round(h * 0.08), INK);
    c.fillStyle = "#c8a44a"; c.beginPath(); c.arc(w * 0.78, h * 0.72, h * 0.12, 0, 2 * PI); c.fill(); center(c, "1914", w * 0.78, h * 0.72, Math.round(h * 0.06), INK); };
  const tagPaint = (c, w, h, q) => { c.fillStyle = q.bg ?? "#fff8e4"; c.fillRect(0, 0, w, h); const tx = q.t ?? "PRICE: ?"; let fs = Math.round(h * 0.42); c.font = `bold ${fs}px Arial`; const mw = c.measureText(tx).width; if (mw > w * 0.88) fs = Math.floor((fs * w * 0.88) / mw); center(c, tx, w / 2, h * 0.55, fs, q.col ?? INK, "Arial"); };
  const calPaint = (c, w, h, q) => { c.fillStyle = "#fbfaf2"; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, h * 0.3); center(c, q.m ?? "JULY", w / 2, h * 0.16, Math.round(h * 0.2), "#ffffff", "Arial");
    center(c, q.d ?? "31", w / 2, h * 0.62, Math.round(h * 0.42), INK, "Arial"); center(c, "1914", w / 2, h * 0.9, Math.round(h * 0.1), "#5a5e66", "Arial"); };
  const scalePaint = (c, w, h) => { c.fillStyle = "#fbf3e4"; c.fillRect(0, 0, w, h); c.strokeStyle = INK; c.lineWidth = 6;
    for (let i = 0; i <= 8; i++) { const y = h * (0.95 - i * 0.11); c.beginPath(); c.moveTo(w * 0.62, y); c.lineTo(w * 0.95, y); c.stroke(); if (i % 2 === 0) center(c, "+" + i * 10 + "%", w * 0.32, y, Math.round(w * 0.2), INK, "Arial"); } };

  // the columned Exchange with two bronze door leaves, a chain and a padlock
  const exchange = (B, z) => { const g = B.grp(0, 0, z, 0, 1);
    B.box(17, 0.5, 3.0, "marble:#e9e2d4", 0, 0, 1.0, { in: g }); B.box(15, 0.4, 2.4, "marble:#e9e2d4", 0, 0.5, 0.7, { in: g });
    B.box(16, 12, 3, "marble:#e2dacb", 0, 0, -1.6, { in: g });
    for (let i = 0; i < 6; i++) { const x = -6.25 + i * 2.5; B.cyl(0.42, 0.48, 7.2, "marble:#f2ece0", x, 0.9, 1.1, { in: g, seg: 16 }); B.box(1.1, 0.3, 1.1, "#e8e0d0", x, 8.1, 1.1, { in: g }); }
    B.box(16.2, 1.2, 2.4, "marble:#e9e2d4", 0, 8.4, 0.8, { in: g });
    B.plate(9, 0.85, tt(B, "STOCK EXCHANGE", "#e9e2d4", "#3a3226", 9, 0.85, "Times New Roman"), 0, 9.0, 2.02, { in: g, d: 0.02, edge: "#e9e2d4" });
    prism(B, 16.6, 2.6, 2.6, "marble:#efe8dc", 0, 9.6, 0.8, g);
    B.box(3.4, 4.4, 0.3, "#3a2a1a", 0, 0.9, -0.05, { in: g });
    const leaf = (sx) => { const lg = B.dyn(B.grp(sx * 1.6, 0.9, 0.12, 0, 1, g)); B.box(1.6, 4.3, 0.14, "metal:" + BRONZE, -sx * 0.8, 0, 0, { in: lg });
      for (const yy of [1.1, 2.4, 3.6]) B.box(1.3, 0.08, 0.04, "#c9a44a", -sx * 0.8, yy, 0.09, { in: lg }); B.ball(0.08, "#e8c86a", -sx * 1.45, 2.1, 0.1, { in: lg }); return lg; };
    H.leafL = leaf(-1); H.leafR = leaf(1);
    H.chain = B.dyn(B.grp(0, 3.0, 0.32, 0, 1, g)); for (let i = 0; i < 14; i++) torus(B, 0.12, 0.03, "metal:#8a8e96", -1.5 + i * 0.23, 0, 0, H.chain, 0, i % 2 ? PI / 2 : 0); hide(H.chain);
    H.lock = B.dyn(B.grp(0, 2.75, 0.42, 0, 1, g)); B.box(0.5, 0.45, 0.16, GOLD, 0, -0.22, 0, { in: H.lock }); B.ball(0.05, INK, 0, -0.1, 0.09, { in: H.lock });
    H.shackle = B.dyn(B.grp(0, 0, 0, 0, 1, H.lock)); torus(B, 0.17, 0.04, "metal:#c9c9d0", 0, 0.2, 0, H.shackle); hide(H.lock);
    H.closed = B.dyn(B.grp(0, 6.4, 0.6, 0, 1, g)); B.plate(3.6, 1.1, tt(B, "CLOSED", "#fbf3dc", RED, 3.6, 1.1, "Arial"), 0, 0, 0, { in: H.closed, d: 0.06, edge: RED }); hide(H.closed);
    H.calW = live(B, 1.2, 1.4, 2.4, 1.9, -10.6, calPaint, { frame: INK, init: { m: "JULY", d: "31" } }); hide(H.calW.p);
    return g; };

  // a black steamship bound for London
  const steamer = (B, x, z) => { const g = B.grp(x, 0, z, 0.15, 1);
    B.box(11, 2.2, 3.0, "#1f2128", 0, -0.6, 0, { in: g }); B.box(11.05, 0.35, 3.05, "#b8322a", 0, -0.6, 0, { in: g }); prism(B, 3.0, 2.0, 2.2, "#1f2128", 5.5, -0.6, 0, g).rotation.z = -PI / 2;
    B.box(5.5, 1.3, 2.2, "#f2ece0", -0.8, 1.6, 0, { in: g }); for (let i = 0; i < 6; i++) B.cyl(0.16, 0.16, 0.05, "#3a4a5a", -3.2 + i * 0.9, 2.2, 1.11, { in: g, rx: PI / 2, seg: 12 });
    for (const fx of [-1.8, 0.6]) { B.cyl(0.5, 0.55, 2.4, "#c8322a", fx, 2.9, 0, { in: g, seg: 16 }); B.cyl(0.52, 0.52, 0.5, "#1f2128", fx, 4.8, 0, { in: g, seg: 16 }); }
    B.plate(3.2, 0.5, tt(B, "S.S. LONDON", "#1f2128", "#f2ece0", 3.2, 0.5), 2.4, 0.9, 1.52, { in: g, d: 0.02, edge: "#1f2128" });
    return g; };

  // a broker in a bowler, cash slips in hand
  return {
    cast: {
      you: { jacket: "#7a5a3a", pants: "#4a3a2a", boots: "#2a1a10", hat: "bowler", skin: "#f5c9a0", moustache: "#5a3a24", buttons: "#e8d8a8" },
      gus: { jacket: "#2a3a6a", pants: "#2a3a6a", boots: "#141418", hat: "cap", cap: "#2a3a6a", skin: "#e8bc94", moustache: "#7a5a3a", buttons: GOLD, build: "stout" },
      pip: { jacket: "#1f2128", pants: "#4a4a52", boots: "#141418", hat: "tophat", skin: "#f8d8c0", moustache: "#c8c4bc", buttons: "#c9c9d0", build: "stout" },
      sully: { jacket: "#3a6a3a", pants: "#3b3f52", boots: "#3a2418", hat: "bowler", skin: "#f0c09a", moustache: "#2a1a10", buttons: GOLD },
      bro1: { jacket: "#4a4a5a", pants: "#2a2d38", boots: "#141418", hat: "bowler", skin: "#d8a878", buttons: "#f4f1ea" },
      bro2: { jacket: "#6a3a2a", pants: "#3a3f52", boots: "#3a2418", hat: "bowler", skin: "#ffe2c2", moustache: "#c8a060" },
      bro3: { jacket: "#2f4a6a", pants: "#3b3f52", boots: "#3a2418", hat: "cap", cap: "#8a7a5a", skin: "#c89068" },
      tenant: { jacket: "#c25a7a", pants: "#3b3f52", boots: "#5a3b2a", hat: "bonnet", hair: "#5a3a24", dress: "#c25a7a", skin: "#ffe2c2" },
    },
    sets: {
      // 1914 Wall Street: brick and stone fronts, cobbles, the columned Exchange at the end with its bronze doors
      wall: (B) => {
        B.set.street({ style: ["brick", "shop"], ground: "cobble", length: 34, road: 9, seed: 21, end: false, signs: ["BANK", "BROKERS", "TRUST CO.", "BONDS", "CAFE", "NEWS"] });
        exchange(B, -14);
        B.prop.lampPost({ x: -4.2, z: -7 }); B.prop.lampPost({ x: 4.2, z: -7 });
        H.tape = []; for (let i = 0; i < 12; i++) H.tape.push(B.dyn(B.plate(0.08, 0.7, "#f4efe2", 0, 0, 0, { d: 0.005 })));
        B.lamp(0, 9, -6, "#fff2d8", 5, 22);
      },
      // your 1914 study: green wallpaper, rolltop desk, glass-dome ticker, newspaper, framed certificate
      study: (B) => {
        B.set.room({ style: "office", w: 7, d: 6, h: 3.6, door: false, wall: "wallpaper:#3f6a4a", windows: [2.2] });
        B.prop.desk({ x: -0.3, z: -1.6, w: 1.9 }); B.box(1.9, 0.8, 0.5, "floor:#6a4630", -0.3, 0.81, -1.95);
        B.cyl(0.12, 0.18, 0.9, "#4a3020", 1.3, 0, -1.4, { seg: 12 }); B.cyl(0.22, 0.22, 0.12, "#c9a44a", 1.3, 0.9, -1.4, { seg: 16 }); B.ball(0.2, "glass:#cfe8ff", 1.3, 1.15, -1.4);
        H.tickTape = B.dyn(B.plate(0.07, 0.6, "#f4efe2", 1.3, 0.75, -1.15, { d: 0.005 }));
        H.paper = live(B, 0.62, 0.84, -0.5, 0.95, -1.45, paperPaint, { frame: "#c8c2b4", init: {} }); H.paper.p.rotation.x = -0.25; H.paper.p.userData.base.r.copy(H.paper.p.rotation);
        H.cert = live(B, 1.5, 1.0, -0.4, 2.3, -2.94, certPaint, { frame: "#6a4630" });
        H.ctag = live(B, 0.9, 0.3, -0.4, 1.62, -2.92, tagPaint, { frame: INK, init: { t: "PRICE: $ ?" } });
        B.prop.chair({ x: -0.3, z: -0.8, col: "#5a3a24" }); B.prop.lamp({ kind: "desk", x: 0.45, y: 0.78, z: -1.8 }); B.prop.plant({ x: -2.9, z: -2.4 }); B.prop.shelf({ x: -2.6, z: -2.75, w: 1.2, h: 2.0 });
        B.lamp(0, 3.2, 0.5, "#ffe8c0", 4, 10);
      },
      // a dusk harbor: a dock, crates of U.S. STOCKS, a steamship for London, gold bars that appear
      dock: (B) => {
        B.ground("water", 400, 400, { tile: 10, y: -0.4 }); B.prop.dock({ x: 0, z: 1, len: 12 });
        steamer(B, -6.5, -4.5);
        H.crates = []; for (let i = 0; i < 5; i++) H.crates.push(B.prop.crate({ x: (i % 2) * 0.9 - 0.5, y: 0.7 + (i > 3 ? 0.8 : 0), z: 2.0 - Math.floor(i / 2) * 1.0, size: 0.8, label: "U.S. STOCKS" }));
        H.gold = B.prop.goldBars({ x: 0.8, y: 0.7, z: 3.4, n: 6 }); hide(H.gold);
        B.prop.cloud3d({ x: -10, y: 12, z: -30 }); B.prop.cloud3d({ x: 12, y: 14, z: -36, seed: 3 });
        B.lamp(2, 5, 6, "#ffd8a0", 4, 16);
      },
      // New Street, behind the Exchange: a narrow alley packed with cash brokers
      newst: (B) => {
        B.set.street({ style: ["brick"], ground: "cobble", length: 30, road: 4.5, seed: 44, end: false, signs: ["", "", "", ""] });
        B.prop.sign({ x: 1.9, z: -2.5, text: "NEW ST.", post: true, w: 1.4, h: 0.45, bg: "#1f3a2a", fg: "#f4efe2" });
        B.box(1.4, 0.9, 0.7, "planks:#8a6a4a", -1.2, 0, -1.6); B.plate(1.2, 0.3, tt(B, "CASH ONLY", "#fbf3dc", RED, 1.2, 0.3, "Arial"), -1.2, 0.62, -1.24, { d: 0.02 });
        H.cashN = B.prop.cash({ x: -1.2, y: 0.9, z: -1.6, n: 4 });
        B.lamp(0, 6, 2, "#fff2d8", 3, 14);
      },
      // teal metaphor stage: a cottage with a blank price tag, a mailbox for rent, a factory next door that keeps working
      house: (B) => {
        B.set.stage({ floor: "#d8e8e2", back: TEAL });
        B.box(3.2, 2.4, 2.6, "plaster:#f4e6c8", 0, 0, 0); prism(B, 3.7, 1.5, 3.0, "shingles:#8a3a2a", 0, 2.4, 0);
        B.box(0.45, 1.1, 0.45, "brick:#a5503a", 0.9, 2.9, -0.3); H.door = B.prop.door({ x: 0, z: 1.31, w: 0.8, h: 1.6, col: "planks:#2f6a8a" });
        for (const sx of [-1, 1]) B.prop.window({ x: sx * 1.0, y: 0.9, z: 1.32, w: 0.6, h: 0.7, lit: true });
        H.htag = B.dyn(B.grp(-1.2, 2.3, 1.5, 0, 1)); B.cyl(0.006, 0.006, 0.4, "#2a2a2a", 0, -0.2, 0, { in: H.htag, seg: 4 }); H.htagL = live(B, 0.9, 0.38, 0, -0.42, 0, tagPaint, { in: H.htag, frame: INK, init: { t: "PRICE: ?" } });
        B.box(0.06, 1.0, 0.06, "#4a3020", 1.9, 0, 1.6); B.box(0.36, 0.28, 0.5, "#2f5aa8", 1.9, 1.0, 1.6); B.plate(0.3, 0.12, tt(B, "RENT", "#2f5aa8", "#ffffff", 0.3, 0.12, "Arial"), 1.9, 1.14, 1.86, { d: 0.01 });
        // the factory next door
        B.box(3.4, 2.6, 2.6, "brick:#8a4a3a", 5.2, 0, -0.6); for (let i = 0; i < 3; i++) prism(B, 1.13, 0.7, 2.6, "metal:#5a5e66", 5.2 - 1.13 + i * 1.13, 2.6, -0.6);
        for (const sx of [4.2, 6.2]) B.cyl(0.25, 0.3, 2.6, "brick:#7a3a30", sx, 2.6, -1.4, { seg: 12 });
        B.plate(2.2, 0.45, tt(B, "THE COMPANY", "#241726", GOLD, 2.2, 0.45, "Arial"), 5.2, 2.1, 0.72, { d: 0.03 });
        H.gear = B.dyn(B.grp(5.2, 1.1, 0.75, 0, 1)); B.cyl(0.45, 0.45, 0.1, "metal:#c9a44a", 0, 0, 0, { in: H.gear, rx: PI / 2, seg: 20 }); for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * PI; B.box(0.16, 0.16, 0.1, "metal:#c9a44a", Math.cos(a) * 0.5, Math.sin(a) * 0.5 - 0.08, 0, { in: H.gear }); }
        H.last = live(B, 1.5, 0.7, 1.4, 3.4, 1.6, tagPaint, { frame: INK, init: { t: "LAST TRADE", bg: "#fbf3dc", col: "#2f5aa8" } }); hide(H.last.p);
        B.lamp(0, 7, 5, "#fff6e8", 7, 20); B.lamp(4, 3, 3, "#e8fff8", 3, 10);
      },
      // crimson stage: a giant thermometer of the Dow, 1915
      heat: (B) => {
        B.set.stage({ floor: "#f0dcd8", back: CRIMSON });
        B.prop.pedestal({ x: 0, z: 0, r: 1.0, h: 0.3, col: "#ffffff", trim: GOLD });
        B.cyl(0.32, 0.32, 5.6, "#eef6ff", 0, 0.75, 0, { seg: 20 }); B.ball(0.6, RED, 0, 0.75, 0);
        H.merc = B.dyn(B.grp(0, 0.75, 0.0, 0, 1)); B.cyl(0.36, 0.36, 1, RED, 0, 0, 0.0, { in: H.merc, seg: 16 });
        live(B, 1.1, 5.0, -0.95, 3.4, 0.05, scalePaint, { frame: INK });
        B.plate(1.6, 0.6, tt(B, "DOW · 1915", "#fbf3dc", CRIMSON, 1.6, 0.6, "Arial"), 0, 7.0, 0.2, { d: 0.04 });
        H.cal = live(B, 1.1, 1.3, 2.0, 1.2, 0.4, calPaint, { frame: INK, init: { m: "1915", d: "★" } });
        B.lamp(0, 8, 4, "#fff0f0", 7, 20); B.lamp(-2.5, 3, 3, "#ffd8c8", 3, 10);
      },
    },
    shots: (() => {
      const doorsAt = (open) => { H.leafL.rotation.y = -1.3 * open; H.leafR.rotation.y = 1.3 * open; };
      const tapeFall = (f, x0, z0) => H.tape.forEach((p, i) => { const y = 10 - ((f * (0.06 + 0.01 * (i % 4)) + i * 0.9) % 10); p.position.set(x0 + ((i * 1.37) % 5) - 2.5, y, z0 + ((i * 0.71) % 3) - 1.5); p.rotation.set(0.3 * Math.sin(f * 0.1 + i), f * 0.05 + i, 0.4 * Math.sin(f * 0.08 + i)); });
      const level = (pct) => 1.15 + 4.4 * (pct / 80);
      const setMerc = (pct) => { const top = level(pct); H.merc.scale.y = top - 0.75; };
      const tShut = W(13, "shut.");
      return [
        // 0 · frame 0: ticker tape tumbling, camera diving down Wall Street at the Exchange as its bronze doors swing shut; 1914
        { set: "wall", f: 0, light: "golden", steady: true, cam: CAM.move({ p: [1.5, 7.5, 8], t: [0, 4.5, -14], fov: 42 }, { p: [0.6, 2.6, -4.5], t: [0, 2.8, -14], fov: 40 }, "ss"),
          act: (S, u, f) => { tapeFall(f, 0, -6); doorsAt(1 - 0.6 * E.ss(E.prog(f, 0, W(0, "stopped")))); S.actor("gus", { x: 2.4, z: -12.2, expr: "stern", look: -0.5 });
            S.pop("label", W(0, "nineteen") - 2, 50, { x: 0, y: 6.6, z: -11.4, w: 2.6, h: 0.8, text: "1914", bg: "#ffffff", col: INK }); } },
        // 1 · …by locking the doors.: low insert — the doors slam, the chain and padlock snap on; LOCKED!
        { set: "wall", word: [0, "stopped"], lead: 3, steady: true, coc: 10, light: "golden", cam: CAM.fit([0, 2.6, -13.4], { w: 4.2, a0: 14, a1: 6, elev: 4, push: 0.12 }),
          act: (S, u, f) => { const t = W(0, "doors."); doorsAt(f < t ? 0.4 * (1 - E.easeIn(E.prog(f, S.a, t))) : 0); S.kick(t, 0.25);
            H.chain.visible = f >= t + 4; H.lock.visible = f >= t + 4; H.shackle.position.y = f < t + 10 ? 0.12 : 0; S.actor("gus", { x: 2.3, z: -12.2, expr: f > t ? "grin" : "stern", prop: f > t ? "point" : "fists", look: -0.6 });
            S.pop("impact", t + 1, 30, { x: 0.2, y: 4.2, z: -12.8, w: 2.2, h: 0.8, text: "SLAM!" }); S.pop("label", t + 10, 28, { x: 0, y: 2.0, z: -12.7, w: 1.4, h: 0.4, text: "LOCKED", bg: GOLD, col: INK }); } },
        // 2 · Imagine it's July thirty-first.: whip into your study — you at the desk; the calendar says JULY 31
        { set: "study", word: [1, "Imagine"], lead: 3, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([-0.1, 1.4, -1.4], { w: 3.4, a0: -16, a1: -8, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.tickTape.position.y = 0.75 - 0.1 * Math.sin(f * 0.4); S.actor("you", { x: -0.3, z: -0.75, expr: "smile", look: 0.3 });
            S.pop("label", W(1, "July") - 3, 60, { x: 0.9, y: 2.5, z: -1.2, w: 1.5, h: 0.42, text: "JULY 31, 1914", bg: "#ffffff", col: INK, hold: true }); } },
        // 3 · War just broke out in Europe.: insert on the newspaper — WAR IN EUROPE!
        { set: "study", word: [1, "War"], lead: 3, steady: true, coc: 11, light: "interior", cam: CAM.fit([-0.5, 1.0, -1.45], { w: 0.95, a0: 6, a1: 0, elev: 18, push: 0.12 }),
          act: (S, u, f) => { H.paper.draw({}); S.kick(W(1, "War") + 2, 0.12); S.pop("exclaim", W(1, "Europe.") - 3, 24, { x: -0.1, y: 1.35, z: -1.3, w: 0.15, h: 0.25 }); } },
        // 4 · Europeans are dumping American stocks…: whip to the dusk harbor — Lord Pip hurls crates of U.S. STOCKS at the London ship
        { set: "dock", word: [2, "Europeans"], lead: 3, trans: "whip", dir: -1, light: "sunset", cam: CAM.fit([-1.2, 1.8, 0.5], { w: 6.4, a0: 24, a1: 14, e0: 8, e1: 5, push: 0.08 }),
          act: (S, u, f) => { const t = W(2, "dumping"); H.crates.forEach((c, i) => { const k = E.easeOut(E.prog(f, t + i * 5, t + i * 5 + 18)); c.position.x = E.lerp(c.userData.base.p.x, -4.5, k); c.position.y = c.userData.base.p.y + 2.2 * Math.sin(k * PI); c.rotation.z = k * 3; });
            S.actor("pip", { x: 1.0, z: 1.2, expr: "grin", prop: f > t ? "point" : "hold", look: -0.6 });
            S.pop("label", W(2, "American") - 3, 50, { x: -1.0, y: 3.4, z: 1.0, w: 2.4, h: 0.45, text: "SELL AMERICA!", bg: "#ffffff", col: RED }); } },
        // 5 · …to turn them into gold.: insert — gold bars land on the dock beside Pip
        { set: "dock", word: [2, "turn"], lead: 3, steady: true, light: "sunset", cam: CAM.fit([0.6, 1.3, 3.4], { w: 2.0, a0: -14, a1: -6, elev: 8, push: 0.12 }),
          act: (S, u, f) => { const t = W(2, "gold."); H.crates.forEach((c) => { c.visible = false; }); H.gold.visible = f >= t - 4; H.gold.position.y = 0.7 + 1.5 * (1 - E.easeIn(E.prog(f, t - 4, t)));
            S.kick(t, 0.12); S.actor("pip", { x: 0.0, z: 3.5, expr: f > t ? "laugh" : "grin", prop: "up", look: 0.5 });
            S.pop("label", t - 2, 30, { x: 0.9, y: 1.6, z: 3.6, w: 0.9, h: 0.3, text: "GOLD", bg: GOLD, col: INK }); S.pop("sparks", t, 20, { x: 0.8, y: 0.9, z: 3.6, w: 1.0, h: 0.6 }); } },
        // 6 · So the Stock Exchange just closes.: whip to Wall Street — Gus slams the CLOSED sign over the chained doors
        { set: "wall", word: [3, "So"], lead: 3, trans: "whip", dir: 1, light: "day", cam: CAM.fit([0, 4.0, -12.5], { w: 8.0, a0: -10, a1: -4, e0: 2, e1: 6, push: 0.08 }),
          act: (S, u, f) => { const t = W(3, "closes."); doorsAt(0); H.chain.visible = true; H.lock.visible = true; H.closed.visible = f >= t - 6; H.closed.position.y = 6.4 + 3 * (1 - E.easeIn(E.prog(f, t - 6, t)));
            S.kick(t, 0.2); S.actor("gus", { x: 2.4, z: -12.0, expr: "stern", prop: "point", look: -0.5 }); S.actor("bro1", { x: -2.4, z: -10.5, expr: f > t ? "shock" : "neutral", look: 0.3, key: "a" });
            S.pop("impact", t + 1, 26, { x: 0, y: 7.6, z: -12.6, w: 2.4, h: 0.8, text: "CLOSED!" }); } },
        // 7 · For four and a half months.: dissolve — the calendar beside the doors flips AUG… NOV, light sinks to dusk
        { set: "wall", word: [3, "For"], lead: 3, trans: "dissolve", light: (u) => K.mixLight(K.light("day"), K.light("dusk"), u), cam: CAM.fit([1.8, 1.9, -10.6], { w: 3.4, a0: -10, a1: -4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { doorsAt(0); H.chain.visible = true; H.lock.visible = true; H.closed.visible = true; H.calW.p.visible = true;
            const ms = ["AUG", "SEP", "OCT", "NOV", "DEC"], k = Math.min(4, Math.floor(E.prog(f, S.a + 6, W(3, "months.") + 6) * 4.99)); H.calW.draw({ m: ms[k], d: k === 4 ? "12" : "?" });
            S.actor("gus", { x: 1.0, z: -10.9, expr: "dazed", look: 0.4, mode: "sit" }); S.pop("label", W(3, "half") - 3, 46, { x: 2.0, y: 3.2, z: -10.4, w: 1.8, h: 0.42, text: "4½ MONTHS", bg: "#ffffff", col: INK, hold: true }); } },
        // 8 · Your shares have no price.: cut to your study — you hold up the certificate's tag: PRICE: $ ?
        { set: "study", word: [4, "Your"], lead: 3, light: "lamp", cam: CAM.fit([0.1, 1.8, -1.8], { w: 3.0, a0: 10, a1: 4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("you", { x: 0.95, z: -1.0, expr: "nervous", prop: "point", look: -0.6 }); S.pop("question", W(4, "price.") - 2, 30, { x: -0.4, y: 1.95, z: -2.8, w: 0.35, h: 0.45 }); } },
        // 9 · Newspapers agree not to print one.: insert — the paper's price table, stamped NOT PRINTED
        { set: "study", word: [4, "Newspapers"], lead: 3, steady: true, coc: 11, light: "lamp", cam: CAM.fit([-0.5, 1.0, -1.45], { w: 0.95, a0: -6, a1: 0, elev: 18, push: 0.12 }),
          act: (S, u, f) => { const t = W(4, "print"); H.paper.draw({ mode: "prices", stamp: f >= t }); S.kick(t, 0.12); } },
        // 10 · A few brokers trade in the street out back…: whip to New Street — bowler-hatted brokers trading in the alley
        { set: "newst", word: [5, "A"], lead: 3, trans: "whip", dir: -1, light: "day", cam: CAM.fit([0, 1.6, -2.2], { w: 4.6, a0: 8, a1: 2, e0: 10, e1: 6, push: 0.08 }),
          act: (S, u, f) => { const b = (i) => 0.4 + 0.6 * Math.abs(Math.sin(f * 0.25 + i));
            S.actor("bro1", { x: -1.4, z: -2.6, expr: "grin", prop: "wave", wave: b(0) }); S.actor("bro2", { x: 0.2, z: -3.2, expr: "laugh", prop: "up" }); S.actor("bro3", { x: 1.2, z: -2.2, expr: "stern", prop: "point", look: -0.5 });
            S.actor("sully", { x: -0.3, z: -1.6, expr: "grin", prop: "wave", wave: b(2) });
            S.pop("label", W(5, "street") - 3, 46, { x: 0.9, y: 2.6, z: -1.8, w: 1.8, h: 0.4, text: "NEW STREET", bg: "#1f3a2a", col: "#ffffff" }); } },
        // 11 · …cash only.: close on Sully at the CASH ONLY crate — "Cash only!"
        { set: "newst", word: [5, "cash"], lead: 3, light: "day", cam: CAM.fit([-0.8, 1.3, -1.6], { w: 2.2, a0: -14, a1: -8, elev: 4, push: 0.14 }),
          act: (S, u, f) => { S.actor("sully", { x: -0.3, z: -1.6, expr: "stern", prop: "fists", look: -0.4 }); S.say("Cash only!", W(5, "cash") - 4, 34, { x: 0.1, y: AH + 0.7, z: -1.4, w: 1.1, h: 0.44, tail: "left" });
            S.pop("dollar", W(5, "only.") - 2, 20, { x: -1.2, y: 1.4, z: -1.3, w: 0.3, h: 0.3, rise: 0.4 }); } },
        // 12 · So what's your stock worth now?: back in the study at night — you, shrugging at the empty tag
        { set: "study", word: [6, "So"], lead: 3, light: "night", cam: CAM.fit([0.3, 1.7, -1.3], { w: 2.4, a0: -12, a1: -6, elev: 2, push: 0.16 }),
          act: (S, u, f) => { S.actor("you", { x: 0.75, z: -0.9, expr: "shock", prop: "shrug", look: -0.2 }); S.pop("label", W(6, "worth") - 3, 34, { x: -0.4, y: 3.05, z: -2.8, w: 0.9, h: 0.32, text: "WORTH?", bg: "#ffffff", col: INK }); } },
        // 13 · You see, think about your house.: push through the certificate into the teal stage — the cottage
        { set: "house", word: [7, "You"], lead: 3, trans: "zoom", light: HOUSE, cam: CAM.fit([0.3, 1.6, 0.6], { w: 5.6, a0: 16, a1: 6, e0: 10, e1: 6, push: 0.1 }),
          act: (S, u, f) => { H.gear.rotation.z = -f * 0.05; S.actor("you", { x: -0.9, z: 2.0, expr: "smile", look: 0.4 });
            S.pop("label", W(7, "house.") - 3, 30, { x: 0.0, y: 4.5, z: 1.0, w: 1.6, h: 0.42, text: "YOUR HOUSE", bg: "#ffffff", col: INK }); S.pop("smoke", S.a + 4, 50, { x: 0.9, y: 4.3, z: -0.3, w: 0.6, h: 0.8 }); } },
        // 14 · Nobody shouts a price at your front door each morning.: close at the door — the tag hangs blank; NO DAILY PRICE
        { set: "house", word: [8, "Nobody"], lead: 3, light: HOUSE, cam: CAM.fit([-0.2, 1.4, 1.4], { w: 3.0, a0: -10, a1: -4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.htag.rotation.z = 0.15 * Math.sin(f * 0.08); S.actor("you", { x: 0.6, z: 2.0, expr: "smile_closed", prop: "shrug", look: -0.4 });
            S.pop("label", W(8, "door") - 3, 40, { x: -0.6, y: 2.95, z: 1.7, w: 1.6, h: 0.34, text: "NO DAILY PRICE", bg: RED, col: "#ffffff" }); } },
        // 15 · It still has a roof, and rent coming in.: the tenant drops rent coins in the mailbox
        { set: "house", word: [9, "It"], lead: 3, light: HOUSE, cam: CAM.fit([1.4, 1.6, 1.4], { w: 3.0, a0: 14, a1: 6, elev: 6, push: 0.12 }),
          act: (S, u, f) => { const t = W(9, "rent"); S.actor("tenant", { x: 2.5, z: 2.0, expr: "smile", prop: t - 4 < f ? "point" : "hold", look: -0.5 });
            S.pop("label", W(9, "roof,") - 3, 30, { x: 0.3, y: 4.3, z: 1.2, w: 1.0, h: 0.32, text: "ROOF ✓", bg: GREEN, col: "#ffffff" });
            for (let i = 0; i < 3; i++) S.pop("coin", t + i * 5, 16, { x: 1.9, y: 1.4, z: 1.9, w: 0.22, h: 0.22, rise: -0.3 }); S.pop("label", W(9, "in.") - 2, 26, { x: 1.9, y: 1.75, z: 1.9, w: 0.8, h: 0.28, text: "RENT +", bg: "#2f5aa8", col: "#ffffff" }); } },
        // 16 · A price is just the last trade.: dissolve — a LAST TRADE ticket floats up over the roof
        { set: "house", word: [10, "A"], lead: 3, trans: "dissolve", light: HOUSE, cam: CAM.fit([1.4, 2.9, 1.3], { w: 3.8, a0: -2, a1: 4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.last.p.visible = true; H.last.p.position.y = 3.4 + 0.3 * E.back(E.prog(f, S.a, S.a + 14)) + 0.05 * Math.sin(f * 0.1); H.last.draw({ t: "LAST TRADE", bg: "#fbf3dc", col: "#2f5aa8" });
            S.pop("label", W(10, "trade.") - 3, 26, { x: 1.4, y: 2.75, z: 1.8, w: 1.4, h: 0.3, text: "= PRICE", bg: "#ffffff", col: INK }); } },
        // 17 · The company keeps working anyway.: pan to the factory — gear spinning, both stacks smoking; STILL WORKING
        { set: "house", word: [10, "The"], lead: 3, light: HOUSE, cam: CAM.fit([5.2, 2.0, 0.2], { w: 4.4, a0: -14, a1: -4, e0: 4, e1: 8, push: 0.1 }),
          act: (S, u, f) => { H.gear.rotation.z = -f * 0.12; for (const [sx, d] of [[4.2, 0], [6.2, 9]]) S.pop("smoke", S.a + d, 60, { x: sx, y: 5.6, z: -1.4, w: 0.7, h: 1.0, rise: 0.8 });
            S.pop("label", W(10, "working") - 3, 40, { x: 5.2, y: 3.0, z: 0.9, w: 2.0, h: 0.4, text: "STILL WORKING", bg: GREEN, col: "#ffffff" }); } },
        // 18 · In December, the doors finally swing open.: whip to Wall Street in snow — chain off, the bronze doors swing open
        { set: "wall", word: [11, "In"], lead: 3, trans: "whip", dir: 1, light: "cold", cam: CAM.fit([0, 3.2, -12.6], { w: 6.2, a0: 8, a1: 2, e0: 4, e1: 2, push: 0.1 }),
          act: (S, u, f) => { S.snow(0.7); const t = W(11, "swing"); doorsAt(0.9 * E.back(E.prog(f, t - 2, W(11, "open.") + 4))); H.chain.visible = false; H.lock.visible = false;
            S.actor("gus", { x: 2.4, z: -12.0, expr: "grin", prop: "wave", wave: 0.6 + 0.4 * Math.sin(f * 0.3), look: -0.5 });
            S.pop("label", W(11, "December,") - 3, 46, { x: -1.6, y: 5.6, z: -11.6, w: 2.0, h: 0.5, text: "DEC 12, 1914", bg: "#ffffff", col: INK });
            S.pop("glow", W(11, "open.") - 2, 30, { x: 0, y: 2.6, z: -13.6, w: 2.4, h: 3.0 }); } },
        // 19 · …open.: brokers march in through the open doors
        { set: "wall", word: [11, "open."], lead: 2, light: "cold", cam: CAM.fit([0, 1.8, -11.2], { w: 4.6, a0: -22, a1: -14, elev: 4, push: 0.1 }),
          act: (S, u, f) => { S.snow(0.7); doorsAt(0.9); for (const [id, x0, d] of [["bro1", -3.6, 0], ["bro2", -2.6, 6], ["sully", -1.7, 12], ["you", -4.4, 18]]) { const k = E.prog(f, S.a + d, S.a + d + 50); if (k < 0.97) S.actor(id, { x: E.lerp(x0, -0.2, k), z: E.lerp(-9.6, -12.8, k), expr: "grin", side: true, mode: "march", phase: f * 0.06 }); } } },
        // 20 · And nineteen fifteen becomes…: smash to the crimson stage — the Dow thermometer starts to climb; 1915
        { set: "heat", word: [12, "And"], lead: 2, trans: "smash", light: HEAT, cam: CAM.fit([0, 2.8, 0], { w: 4.8, a0: -14, a1: -6, e0: 6, e1: 10, push: 0.08 }),
          act: (S, u, f) => { setMerc(30 * E.ss(E.prog(f, S.a, W(12, "best")))); S.pop("label", W(12, "fifteen") - 3, 40, { x: 1.8, y: 2.6, z: 0.6, w: 1.2, h: 0.42, text: "1915", bg: "#ffffff", col: CRIMSON }); } },
        // 21 · …the Dow's best year ever,: tilt up the climbing mercury — BEST YEAR EVER
        { set: "heat", word: [12, "best"], lead: 3, light: HEAT, cam: (u, lf, f) => { const y = level(30 + 40 * E.ss(u)); return { p: [1.6, y + 0.3, 7.0], t: [-0.3, y, 0], fov: 40 }; },
          act: (S, u, f) => { setMerc(30 + 40 * E.ss(u)); S.pop("label", W(12, "ever,") - 3, 30, { x: 0.9, y: level(66) + 0.6, z: 0.6, w: 1.9, h: 0.42, text: "BEST YEAR EVER", bg: GOLD, col: INK }); } },
        // 22 · …up over eighty percent.: the mercury hits the top; +81.66% bursts out, confetti
        { set: "heat", word: [12, "up"], lead: 3, light: HEAT, cam: CAM.fit([0, 5.0, 0], { w: 3.2, a0: 10, a1: 4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { const t = W(12, "eighty"); setMerc(70 + 11.66 * E.back(E.prog(f, S.a, t))); S.kick(t + 2, 0.2);
            S.pop("impact", t, 34, { x: 0.4, y: 6.0, z: 0.8, w: 1.9, h: 0.7, text: "+81.66%" }); S.pop("confetti", t + 2, 40, { x: 0, y: 6.0, z: 0.4, w: 3.0, h: 2.0 }); } },
        // 23 · Its best year ever…: wide — you cheer beside the boiling thermometer
        { set: "heat", word: [13, "Its"], lead: 3, light: HEAT, cam: CAM.fit([0.6, 2.8, 0.6], { w: 5.0, a0: 18, a1: 10, elev: 6, push: 0.08 }),
          act: (S, u, f) => { setMerc(81.66); S.actor("you", { x: 1.6, z: 1.4, expr: "laugh", prop: "up", look: -0.5 }); S.pop("stars", S.a + 4, 30, { x: 0, y: 6.4, z: 0.4, w: 1.6, h: 0.6 }); } },
        // 24 · …came right after the market was…: whip back to summer Wall Street — the doors swinging shut again
        { set: "wall", word: [13, "came"], lead: 3, trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0, 3.0, -12.4], { w: 6.4, a0: -6, a1: 0, e0: 3, e1: 5, push: 0.1 }),
          act: (S, u, f) => { tapeFall(f, 0, -9); doorsAt(1 - 0.7 * E.ss(E.prog(f, S.a, W(13, "locked")))); S.actor("gus", { x: 2.4, z: -12.0, expr: "stern", prop: "fists", look: -0.5 });
            S.pop("label", W(13, "after") - 3, 40, { x: -1.8, y: 5.2, z: -11.6, w: 1.6, h: 0.45, text: "JULY 1914", bg: "#ffffff", col: INK }); } },
        // 25 · …locked shut.: insert — the doors SLAM, the padlock snaps shut, shake
        { set: "wall", word: [13, "locked"], lead: 3, steady: true, coc: 10, light: "golden", cam: CAM.fit([0, 2.7, -13.5], { w: 2.8, a0: 10, a1: 4, elev: 2, push: 0.14 }),
          act: (S, u, f) => { doorsAt(f < tShut ? 0.3 * (1 - E.easeIn(E.prog(f, S.a, tShut))) : 0); H.chain.visible = f >= tShut; H.lock.visible = f >= tShut; H.shackle.position.y = f < tShut + 3 ? 0.14 : 0;
            S.kick(tShut, 0.35); S.pop("impact", tShut, 30, { x: 0.1, y: 3.7, z: -12.9, w: 1.9, h: 0.7, text: "SLAM!" }); S.pop("puff", tShut + 1, 18, { x: 0, y: 0.9, z: -12.8, w: 3.0, h: 0.8 }); } },
      ];
    })(),
  };
};
