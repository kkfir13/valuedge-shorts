// "Where Are the Customers' Yachts?" — the old Wall Street joke (an out-of-town visitor at the Battery is shown the bankers'
// and brokers' yachts and asks where the customers' yachts are), which Fred Schwed Jr., a trader who lost heavily in the 1929
// crash, made the title of his 1940 book; then the SEC's own fee example (Investor Bulletin, SEC Pub. No. 164, 2/14): $100,000
// growing 4% a year for 20 years ends near $208,000 with a 0.25% annual fee and near $179,000 with a 1% fee.
// Sources: Wikipedia (Fred Schwed), CFA Institute Financial Analysts Journal (1979), MIT Press Bookstore / Wiley edition,
// Barry Popik (1885 Forest and Stream citation), Novel Investor, investor.gov and sec.gov fee bulletin.
// Invented for illustration: Cousin Clem (you, the visitor), the guide and broker, the clerks, every yacht and its name, the
// 1929 board, the bookshop, the car, all signs and props. Schwed is a generic cartoon writer, not a likeness.
// Worlds: the Battery promenade over the harbour (iron railing, lamp posts, a far green statue, a fleet of yachts and one empty
// CUSTOMERS buoy; golden, dusk and sunset); a 1929 brokerage office (price board, ticker machine); a 1940 bookshop; a brick street
// with Clem's car and its slow leak; a marble government office with a giant adding machine; a teal night stage of two money
// towers, fee taps and a toy yacht that grows.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a3a", GREEN = "#2f9a5a", NAVY = "#1c2a52", TEAL = "#1f4a5a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;
  const money = (v) => "$" + Math.round(v).toLocaleString("en-US");

  // ---- painters ----
  const cardPaint = (c, w, h, q) => { c.fillStyle = q.bg ?? CREAM; c.fillRect(0, 0, w, h); c.strokeStyle = q.edge ?? "#8a6a3a"; c.lineWidth = Math.round(h * 0.08); c.strokeRect(0, 0, w, h); ctr(c);
    const t = q.t ?? "", lines = t.split("|"); c.fillStyle = q.col ?? INK; const L = Math.max(...lines.map((x) => x.length)); const fs = Math.min(lines.length > 1 ? 0.3 : 0.5, (1.3 * w / h) / L, 0.9 / lines.length); c.font = font(h, fs, q.serif);
    lines.forEach((ln, i) => c.fillText(ln, w / 2, h * (0.5 + (i - (lines.length - 1) / 2) * (fs * 1.15)))); };
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#1e2a22"; c.fillRect(0, 0, w, h); c.strokeStyle = "#8a6a3a"; c.lineWidth = 22; c.strokeRect(11, 11, w - 22, h - 22); ctr(c);
    c.fillStyle = "#efe8d8"; c.font = font(h, 0.11, true); c.fillText("STOCKS · OCTOBER 1929", w / 2, h * 0.13);
    const k = q.k ?? 0, rows = [["RAILS", 180], ["STEEL", 260], ["RADIO", 100], ["MOTORS", 90]];
    rows.forEach(([n, p], i) => { const y = h * (0.32 + i * 0.165); c.textAlign = "left"; c.fillStyle = "#efe8d8"; c.font = font(h, 0.095); c.fillText(n, w * 0.08, y);
      c.textAlign = "right"; const v = Math.round(p * (1 - 0.62 * k)); c.fillStyle = k > 0.05 ? "#ff7a6a" : "#9ae0a0"; c.fillText(String(v), w * 0.8, y);
      if (k > 0.05) { c.fillStyle = "#ff7a6a"; c.beginPath(); const ax = w * 0.89; c.moveTo(ax - 22, y - 18); c.lineTo(ax + 22, y - 18); c.lineTo(ax, y + 22); c.fill(); } }); };
  const coverPaint = (c, w, h) => { c.fillStyle = "#1c3a6a"; c.fillRect(0, 0, w, h); c.strokeStyle = "#f2c14e"; c.lineWidth = 18; c.strokeRect(24, 24, w - 48, h - 48); ctr(c);
    c.fillStyle = "#f6f1e4"; c.font = font(h, 0.075, true); ["WHERE ARE", "THE", "CUSTOMERS'", "YACHTS?"].forEach((t, i) => c.fillText(t, w / 2, h * (0.13 + i * 0.085)));
    // a little yacht drawing
    const yx = w / 2, yy = h * 0.66; c.fillStyle = "#f6f1e4"; c.beginPath(); c.moveTo(yx - w * 0.28, yy); c.lineTo(yx + w * 0.3, yy); c.lineTo(yx + w * 0.2, yy + h * 0.06); c.lineTo(yx - w * 0.22, yy + h * 0.06); c.fill();
    c.beginPath(); c.moveTo(yx, yy - h * 0.01); c.lineTo(yx, yy - h * 0.22); c.lineTo(yx + w * 0.2, yy - h * 0.01); c.fill(); c.fillStyle = "#6ab0e0"; c.fillRect(w * 0.12, yy + h * 0.065, w * 0.76, h * 0.02);
    c.fillStyle = "#f2c14e"; c.font = font(h, 0.05, true); c.fillText("FRED SCHWED JR.", w / 2, h * 0.86); };
  const namePaint = (c, w, h, q) => { c.fillStyle = q.bg ?? NAVY; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = q.col ?? GOLD; const t = q.t ?? "";
    c.font = font(h, Math.min(0.62, (1.45 * w / h) / Math.max(4, t.length)), true); c.fillText(t, w / 2, h * 0.54); };
  const tapePaint = (c, w, h, q) => { c.fillStyle = "#fbf8ee"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#3a3a48"; c.font = font(w, 0.13);
    const rows = ["100,000", "× 4%", "× 20 YRS", "– FEES", "= ?"]; const n = q.n ?? 5; rows.slice(0, n).forEach((t, i) => c.fillText(t, w / 2, h * (0.1 + i * 0.18))); };
  const yearPaint = (c, w, h, q) => { c.fillStyle = "#0e1e28"; c.fillRect(0, 0, w, h); c.strokeStyle = GOLD; c.lineWidth = 16; c.strokeRect(8, 8, w - 16, h - 16); ctr(c);
    c.fillStyle = "#f2d38a"; c.font = font(h, 0.42); c.fillText("YEAR " + (q.y ?? 0), w / 2, h * 0.55); };
  const valPaint = (c, w, h, q) => { c.fillStyle = q.bg ?? "#0e1e28"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = q.col ?? "#9af0a8"; c.font = font(h, 0.56); c.fillText(money(q.v ?? 100000), w / 2, h * 0.55); };

  // a cartoon yacht: hull along x (bow at +x), name board on the +z side; returns { g, name }
  const yacht = (B, x, z, s, hull, trim, name, o = {}) => {
    const T3 = B.THREE, g = B.dyn(B.grp(x, -0.8, z, o.ry ?? 0, s));
    const sh = new T3.Shape([[-2.4, 0.9], [2.9, 0.9], [2.0, -0.2], [-2.0, -0.2]].map(([a, b]) => new T3.Vector2(a, b)));
    const m = new T3.Mesh(new T3.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: false }), K.mat(hull)); m.position.set(0, 0, -0.8); m.castShadow = true; g.add(m);
    B.box(4.7, 0.12, 1.64, trim, 0.2, 0.62, 0, { in: g });
    B.box(5.2, 0.06, 1.56, "planks:#c8a070", 0.25, 0.9, 0, { in: g });
    B.box(1.8, 0.6, 1.1, CREAM, -0.6, 0.96, 0, { in: g }); B.plate(1.4, 0.22, "#2a3a52", -0.6, 1.3, 0.56, { in: g, d: 0.02 }); B.box(2.0, 0.08, 1.24, trim, -0.6, 1.56, 0, { in: g });
    B.cyl(0.05, 0.06, 4.0, "#efeae0", 0.55, 0.96, 0, { in: g });
    const sail = new T3.Mesh(new T3.ShapeGeometry(new T3.Shape([[0, 0], [0, 3.4], [1.9, 0]].map(([a, b]) => new T3.Vector2(a, b)))), new T3.MeshToonMaterial({ color: "#fbf7ee", side: T3.DoubleSide }));
    sail.position.set(0.6, 1.35, 0); sail.castShadow = true; g.add(sail);
    B.cyl(0.03, 0.03, 1.9, "#8a6a4a", 1.55, 1.28, 0, { in: g, rz: Math.PI / 2 });
    B.plate(0.5, 0.26, o.flag ?? RED, 0.82, 4.86, 0, { in: g, d: 0.01 });
    const nm = live(B, 2.0, 0.36, 1.2, 0.38, 0.82, namePaint, { in: g, frame: trim, init: { t: name, bg: o.nameBg ?? NAVY, col: o.nameCol ?? GOLD } });
    return { g, name: nm };
  };

  return {
    cast: {
      clem: { jacket: "#a8783a", pants: "#4a4a3a", boots: "#3a2418", hat: "cap", cap: "#5a7a3a", capColor: "#5a7a3a", skin: "#f2c8a0", hair: "#c87a3a", buttons: "#3a2418" },
      guide: { jacket: INK, pants: "#2a2a34", boots: "#0e0c12", hat: "tophat", skin: "#f0c09a", moustache: "#9a9690", buttons: GOLD, build: "stout" },
      broker: { jacket: "#4a4a5a", pants: "#3a3a44", boots: "#1a1414", hat: "bowler", skin: "#d8a070", moustache: "#2a1a14", buttons: CREAM },
      schwed: { jacket: "#5a4a6a", pants: "#2e2a36", boots: "#2a1a14", hat: "hair", hair: "#3a2a1a", moustache: "#3a2a1a", skin: "#f2c8a0", buttons: CREAM },
      clerk: { jacket: "#e8e4dc", pants: "#3a3a44", boots: "#1a1414", hat: "cap", cap: GREEN, capColor: GREEN, skin: "#c98a5c", buttons: INK },
    },
    sets: {
      // the Battery: a stone promenade with an iron railing over the harbour, lamp posts, benches, the yacht fleet, the empty CUSTOMERS buoy
      battery: (B) => {
        B.ground("water", 600, 600, { y: -0.8, tile: 10 });
        B.box(80, 0.8, 16, "concrete:#c8bca8", 0, -0.8, 8); B.box(80, 0.14, 0.5, "#a89c8a", 0, 0, 0.25);
        for (let x = -16; x <= 16; x += 1.2) B.box(0.06, 1.0, 0.06, INK, x, 0, 0.38); for (const y of [0.5, 0.95]) B.box(32.4, 0.05, 0.05, INK, 0, y, 0.38);
        for (const x of [-3.2, 3.2, 9.6, -9.6]) B.prop.lampPost({ x, z: 0.9 });
        for (const x of [-6, 6]) B.prop.bench({ x, z: 1.6, ry: Math.PI });
        H.sign = B.prop.sign({ x: -1.9, z: 1.0, text: "THE BATTERY", post: true, w: 1.5, h: 0.42, bg: "#2a4a3a", fg: CREAM });
        H.fleet = [yacht(B, -5.5, -6.5, 1.0, CREAM, "#2a5aa8", "GOLDEN BULL"), yacht(B, 1.4, -9, 1.1, CREAM, RED, "FAT COMMISSION", { flag: GOLD }),
          yacht(B, 6.5, -6.8, 1.0, NAVY, GOLD, "EASY MONEY", { nameBg: GOLD, nameCol: NAVY }), yacht(B, -10, -12, 1.2, CREAM, GREEN, "THE BROKER"),
          yacht(B, 11, -13, 1.2, "#7a2a2a", CREAM, "PROFIT", { flag: "#2a5aa8" })];
        // the empty CUSTOMERS mooring
        H.buoy = B.dyn(B.grp(-1.2, -0.8, -4.2, 0, 1)); B.ball(0.32, RED, 0, 0.1, 0, { in: H.buoy }); B.cyl(0.035, 0.035, 1.1, "#5a5a60", 0, 0.2, 0, { in: H.buoy });
        B.plate(1.4, 0.34, B.textTex("CUSTOMERS", CREAM, INK, 1000, 240), 0, 1.45, 0, { in: H.buoy, d: 0.03 });
        H.hero = yacht(B, 0, -7, 1.15, CREAM, GOLD, "YOUR 1% FEE", { nameBg: RED, nameCol: CREAM, flag: GOLD });
        // a far green statue on its island
        const st = B.grp(26, -0.9, -80, 0, 3); B.cyl(3, 3.4, 0.6, "#6a7a4a", 0, 0, 0, { in: st }); B.box(1.6, 2.4, 1.6, "#c8bca8", 0, 0.6, 0, { in: st });
        B.cone(0.7, 3.0, "#6fae9a", 0, 3.0, 0, { in: st }); B.ball(0.32, "#6fae9a", 0, 6.25, 0, { in: st }); B.cyl(0.11, 0.11, 1.3, "#6fae9a", 0.42, 5.7, 0, { in: st }); B.ball(0.24, "#ffd25a", 0.42, 7.15, 0, { in: st });
        for (let i = 0; i < 6; i++) B.box(6 + E.hash(i) * 8, 1 + E.hash(i + 3) * 3, 3, "#8a96a8", -60 + i * 22, -0.9, -110 - E.hash(i + 7) * 20);
        B.lamp(0, 4, 4, "#ffe8c8", 0.8, 20);
      },
      // a 1929 brokerage office: green wallpaper, the price board, a ticker machine with tape on the floor, a desk and phone
      office: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#3f5a3a", floor: "floor:#7a5232", w: 8, d: 6, h: 3.6, windows: [2.6], door: false });
        H.board = live(B, 2.8, 1.7, -0.9, 2.05, -2.93, boardPaint, { frame: "#8a6a3a" });
        B.cyl(0.07, 0.12, 1.0, "#3a3a40", 1.3, 0, -1.6); B.cyl(0.24, 0.24, 0.14, "metal:#c9a44a", 1.3, 1.0, -1.6);
        const dome = new B.THREE.Mesh(new B.THREE.SphereGeometry(0.22, 16, 12), new B.THREE.MeshToonMaterial({ color: "#d8f0ff", transparent: true, opacity: 0.3, depthWrite: false })); dome.position.set(1.3, 1.22, -1.6); B.G.add(dome);
        for (let i = 0; i < 6; i++) B.box(0.5 + E.hash(i) * 0.3, 0.04, 0.12, "#f6f1e4", 1.5 + E.hash(i + 1) * 0.5, 0.0 + i * 0.03, -1.2 + E.hash(i + 2) * 0.6, { ry: E.hash(i + 4) * 3 });
        B.prop.desk({ x: -1.6, z: -1.2, w: 1.8 }); B.prop.phone({ x: -2.0, y: 0.81, z: -1.2 }); B.prop.newspaper({ x: -1.2, y: 0.82, z: -1.2, text: "STOCKS", flat: true });
        B.prop.lamp({ kind: "hang", x: 0, y: 3.6, z: -1.2, col: "#2f5f3a", cord: 0.9, intensity: 3 }); B.lamp(0, 3, 2.5, "#ffe8c8", 0.9, 14);
      },
      // a 1940 bookshop: book walls, a display table of the new book, the big cover on the back wall
      books: (B) => {
        B.set.room({ style: "library", w: 9, d: 6.5, h: 3.8, door: false });
        H.cover = live(B, 1.4, 2.0, 0, 1.95, -3.1, coverPaint, { frame: "#3a2418" });
        B.prop.sign({ x: 0, y: 3.15, z: -3.15, text: "NEW BOOKS · 1940", bg: "#8a2a2a", fg: CREAM, w: 2.4, h: 0.42 });
        B.prop.table({ x: 0, z: -1.6, w: 2.4, d: 1.0, col: "floor:#5a3a24" });
        for (let i = 0; i < 5; i++) for (let j = 0; j < 3 + (i % 2); j++) B.box(0.34, 0.06, 0.46, j % 2 ? "#1c3a6a" : "#24457a", -0.9 + i * 0.45, 0.78 + j * 0.065, -1.6);
        H.handbook = live(B, 0.36, 0.5, 0, 1.1, 0, coverPaint, { frame: "#3a2418" });
        for (const x of [-2, 2]) B.prop.lamp({ kind: "hang", x, y: 3.8, z: -1.4, col: "#c9a44a", cord: 0.9, intensity: 2.6 });
        B.lamp(0, 3, 2.5, "#ffe8c8", 0.9, 14);
      },
      // a brick street with Clem's car (the slow leak), a garage and a diner
      street: (B) => {
        B.set.street({ style: "brick", signs: ["GARAGE", "DINER", "HARDWARE", "BAKERY", "BARBER", "NEWS"], seed: 19 });
        H.car = B.prop.car({ x: 0, z: -2, ry: Math.PI / 2, col: "#8a2a3a" });
        H.hub = B.dyn(B.cyl(0.2, 0.2, 0.27, "metal:#d8dce2", -1.2, 0.38 - 0.135, 0.85, { in: H.car, rx: Math.PI / 2, seg: 16 }));
        B.lamp(0, 4, 3, "#fff0d8", 0.6, 20);
      },
      // a marble government office: the commission's plaque, a giant adding machine with a growing paper tape, two clerks' desk
      sec: (B) => {
        B.set.room({ style: "bank", wall: "marble", floor: "tiles:#e8e2d4:#3a3a44", w: 9, d: 7, h: 4.2, door: false });
        live(B, 3.4, 0.9, 0, 3.3, -3.45, cardPaint, { frame: "#c9a44a", init: { t: "SECURITIES AND|EXCHANGE COMMISSION", bg: NAVY, col: "#f2d38a", edge: "#c9a44a", serif: true } });
        B.prop.desk({ x: 0, z: -1.9, w: 3.0, col: "floor:#4a3022" });
        H.adder = B.dyn(B.grp(0, 0.81, -1.9, 0, 1)); B.box(1.5, 0.75, 1.0, "metal:#4a5a62", 0, 0, 0, { in: H.adder }); B.box(1.5, 0.2, 0.6, "metal:#3a4850", 0, 0.75, -0.2, { in: H.adder });
        for (let i = 0; i < 18; i++) B.ball(0.05, i % 6 === 5 ? RED : CREAM, -0.5 + (i % 6) * 0.2, 0.78, 0.15 + Math.floor(i / 6) * 0.12, { in: H.adder });
        H.crank = B.dyn(B.grp(0.82, 0.45, 0, 0, 1, H.adder)); B.cyl(0.03, 0.03, 0.5, "metal:#c8ccd2", 0, 0, 0, { in: H.crank }); B.ball(0.07, RED, 0, 0.52, 0, { in: H.crank });
        H.tape = live(B, 0.5, 1.6, 0, 1.75, -2.05, tapePaint, { frame: "#e8e4dc" });
        B.prop.lamp({ kind: "hang", x: 0, y: 4.2, z: -1.6, col: GREEN, cord: 1.1, intensity: 3 }); B.lamp(0, 3.2, 2.6, "#fff0dc", 0.9, 16);
      },
      // teal night stage: two money towers on pedestals, fee taps, a pipe to a toy yacht that grows, the year board
      stage: (B) => {
        B.set.stage({ floor: "#0f2a34", back: TEAL });
        H.year = live(B, 2.0, 0.7, 0, 4.4, -5.2, yearPaint, { frame: GOLD });
        H.towers = [-1.3, 1.3].map((x, i) => { B.prop.pedestal({ x, z: -2, r: 0.75, h: 0.3, col: "#e8dcc8" });
          const t = B.dyn(B.grp(x, 0.3, -2, 0, 1)); B.box(0.9, 1.0, 0.9, "metal:#e8b83a", 0, 0, 0, { in: t });
          for (let j = 1; j < 10; j++) B.box(0.94, 0.02, 0.94, "#b88a2a", 0, j * 0.1, 0, { in: t });
          const val = live(B, 1.3, 0.36, x, 1.6, -1.5, valPaint, { frame: i ? RED : GREEN, init: { v: 100000 } });
          live(B, 1.2, 0.3, x, 0.18, -1.2, cardPaint, { frame: i ? RED : GREEN, init: { t: i ? "1% FEE" : "0.25% FEE", bg: i ? RED : GREEN, col: CREAM, edge: CREAM } });
          return { t, val, x }; });
        // the fee taps: a small one on the left tower, a big one on the right; a pipe from the right tap to the toy yacht
        H.taps = [-1.3, 1.3].map((x, i) => { const g = B.dyn(B.grp(x + (i ? 0.55 : -0.55), 1.0, -2, 0, 1)); B.cyl(i ? 0.08 : 0.04, i ? 0.08 : 0.04, 0.3, "metal:#c8ccd2", 0, 0, 0, { in: g, rz: Math.PI / 2 }); B.ball(i ? 0.09 : 0.05, RED, 0, 0.12, 0, { in: g }); return g; });
        H.pipe = B.dyn(B.grp(0, 0, 0, 0, 1)); B.cyl(0.07, 0.07, 1.3, "metal:#9aa0a8", 2.6, 0.0, -2, { in: H.pipe }); B.cyl(0.07, 0.07, 0.9, "metal:#9aa0a8", 2.15, 1.12, -2, { in: H.pipe, rz: Math.PI / 2 });
        H.toy = yacht(B, 2.9, -1.3, 0.16, CREAM, GOLD, "FEES", { nameBg: RED, nameCol: CREAM }); H.toy.g.position.y = 0;
        B.ball(0.6, "#2a6a8a", 2.9, -0.55, -1.3, { sy: 0.15 });
        for (let i = 0; i < 30; i++) B.ball(0.04, "#bfe8ff", -12 + E.hash(i) * 24, 4 + E.hash(i + 9) * 10, -12 - E.hash(i + 4) * 1.5, { cast: false });
        B.lamp(0, 6, 4, "#e0f4ff", 1.0, 22);
      },
    },
    shots: (() => {
      const tSmall = W(0, "small"), tYacht0 = W(0, "yacht."),
        tVisitor = W(1, "visitor"), tYork = W(1, "York,"), tWalked = W(1, "walked"), tBattery = W(1, "Battery."),
        tYachts2 = W(2, "Yachts"), tHarbor = W(2, "harbor."), tBankers = W(2, "bankers'"), tBrokers = W(2, "brokers',"), tBeams = W(2, "beams."),
        tAsk = W(3, "ask:"), tWhere3 = W(3, "where"), tCust3 = W(3, "customers'"), tYachts3 = W(3, "yachts?"),
        tFred = W(4, "Fred"), tTrader = W(4, "trader"), tBurned = W(4, "burned"), tTwentyNine = W(4, "twenty-nine,"), tMade = W(4, "made"), tTitle = W(4, "title"), tForty = W(4, "forty."),
        tWhere5 = W(5, "where"), tGo = W(5, "go?"),
        tSee = W(6, "see,"), tFee6 = W(6, "fee"), tSlow = W(6, "slow"), tLeak = W(6, "leak"), tTire = W(6, "tire."),
        tFine = W(7, "Fine"), tDay = W(7, "day,"), tUntil = W(7, "until"), tRiding = W(7, "riding"), tRim = W(7, "rim."),
        tSec = W(8, "Securities"), tRan = W(8, "ran"), tNumbers = W(8, "numbers."),
        tHundred = W(9, "hundred"), tDollars = W(9, "dollars,"), tFour = W(9, "four"), tYear9 = W(9, "year,"), tTwenty = W(9, "twenty"), tYears9 = W(9, "years."),
        tQuarter = W(10, "quarter"), tLeaves10 = W(10, "leaves"), tThousand10 = W(10, "thousand."),
        tOne11 = W(11, "One"), tLeaves11 = W(11, "leaves"), tSeventy = W(11, "seventy-nine."),
        tAlmost = W(12, "Almost"), tThirty = W(12, "thirty"), tGone = W(12, "gone."), tNever = W(12, "never"), tBill = W(12, "bill."),
        tCust13 = W(13, "customers'"), tAlong = W(13, "along."), tSomebody = W(13, "Somebody"), tSailing = W(13, "sailing"), tThem = W(13, "them.");

      // ---- helpers ----
      const bob = (g, f, i, a = 0.06) => { g.position.y += a * Math.sin(f * 0.07 + i * 1.7); g.rotation.z += 0.025 * Math.sin(f * 0.05 + i); };
      const harbor = (f, o = {}) => { H.fleet.forEach((y, i) => bob(y.g, f, i)); bob(H.buoy, f, 7, 0.05); H.hero.g.visible = !!o.hero; H.buoy.visible = o.buoy !== false; H.sign.visible = o.sign !== false;
        H.hero.name.draw({ t: o.name ?? "YOUR 1% FEE", bg: RED, col: CREAM }); };
      const heroDeck = () => -0.8 + 0.96 * 1.15; // world y of the hero yacht's deck when floating
      const car = (o = {}) => { const k = o.flat ?? 0, w = H.car.wheels[1]; w.scale.z = 1 - 0.55 * k; w.position.y = 0.38 * (1 - 0.55 * k); H.hub.position.y = 0.38 * (1 - 0.55 * k);
        H.car.body.position.y = -0.12 * k; H.car.body.rotation.x = 0.05 * k; H.car.position.z = -2 - (o.roll ?? 0); H.car.wheels.forEach((wh) => (wh.rotation.y = -(o.roll ?? 0) * 2.6)); H.hub.rotation.y = -(o.roll ?? 0) * 2.6; };
      const towers = (lv, rv) => { H.towers.forEach((t, i) => { const v = i ? rv : lv, s = v / 100000; t.t.scale.y = s; t.val.draw({ v }); t.val.p.position.y = 0.3 + s + 0.32; }); };
      const grow = (k, fee) => { const r = 1 + 0.04 - fee, tgt = fee < 0.005 ? 208000 : 179000; return 100000 + (tgt - 100000) * (Math.pow(r, 20 * k) - 1) / (Math.pow(r, 20) - 1); };
      const TS = K.backdrop(TEAL, { hemi: 1.25 });
      const heroPath = (f) => { const k = E.easeOut(E.prog(f, 0, 72)); return { x: -2.6 + 2.2 * k, z: -16 + 9 * k }; };

      return [
        // 0 · frame 0: a yacht charges at the camera over the harbour, coins spilling from its stern, then swerves broadside; hook title
        { set: "battery", f: 0, light: "golden", steady: true,
          cam: (u, lf, f) => { const p = heroPath(f); return { p: [p.x + 2.6 - 0.8 * u, 1.3 + 0.4 * u, p.z + 12.5], t: [p.x - 0.2, 1.2, p.z], fov: 44 }; },
          act: (S, u, f) => { harbor(f, { hero: true }); const p = heroPath(f), turn = E.ss(E.prog(f, 52, 76)); H.hero.g.position.set(p.x, -0.8 + 0.07 * Math.sin(f * 0.3), p.z);
            H.hero.g.rotation.y = -Math.PI / 2 * (1 - turn) + 0.05 * turn; H.hero.g.rotation.z = 0.05 * Math.sin(f * 0.25);
            for (let t = 2; t < 60; t += 9) S.pop("coin", t, 22, { x: p.x - 0.8, y: 0.5, z: p.z - 2.4, w: 0.35, h: 0.35, sfx: t === 2 });
            for (let t = 0; t < 70; t += 12) S.pop("puff", t, 18, { x: p.x + 0.4, y: -0.4, z: p.z + 2.6, w: 1.2, h: 0.6, col: "#ffffff", sfx: false });
            S.sfx("whoosh", 1);
            S.pop("label", 0, 64, { x: p.x + 1.15, y: 3.9, z: p.z + 4.5, w: 2.6, h: 0.56, text: "WHO GOT THE YACHT?", bg: GOLD, col: INK, hold: true }); } },
        // 1 · a small yacht.: insert on the name board YOUR 1% FEE; sparkle + ding
        { set: "battery", word: [0, "small"], lead: 2, light: "golden", coc: 10, cam: CAM.fit([0.9, 0.5, -6.2], { w: 3.4, a0: 8, a1: -2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { harbor(f, { hero: true }); H.hero.g.position.set(-0.4, -0.8 + 0.05 * Math.sin(f * 0.2), -7); H.hero.g.rotation.y = 0.05;
            S.pop("sparks", tYacht0, 22, { x: 0.95, y: 0.5, z: -5.9, w: 2.4, h: 0.7 }); S.pop("ring", tYacht0 + 2, 22, { x: 0.95, y: 0.4, z: -5.9, w: 2.6, h: 0.6 }); } },
        // 2 · You're a visitor in old New York: dissolve to the promenade, Clem strolls in with the guide; label
        { set: "battery", word: [1, "You're"], trans: "dissolve", light: "golden", cam: CAM.fit([-0.6, 1.3, 1.4], { w: 4.2, a0: -14, a1: -6, elev: 6, push: 0.06 }),
          act: (S, u, f) => { harbor(f); S.actor("clem", { x: -2.2 + 1.4 * u, z: 1.6, mode: "stroll", phase: f * 0.05, expr: "grin", prop: "hold", look: 0.3 });
            S.actor("guide", { x: -0.6 + 1.2 * u, z: 1.8, mode: "stroll", phase: f * 0.05 + 1, expr: "smile", look: -0.3 });
            S.pop("label", tVisitor - 2, 44, { x: -1.6 + 1.0 * u, y: 2.3, z: 1.6, w: 1.4, h: 0.32, text: "CLEM (YOU)", bg: NAVY, col: CREAM, hold: true });
            S.pop("label", tYork - 6, 40, { x: -0.6, y: 3.1, z: 0.6, w: 2.4, h: 0.44, text: "OLD NEW YORK", bg: GOLD, col: INK, hold: true }); } },
        // 3 · walked down to the Battery.: the guide points at THE BATTERY sign, the water behind
        { set: "battery", word: [1, "walked"], lead: 2, light: "golden", cam: CAM.fit([-1.4, 1.4, 1.2], { w: 3.2, a0: 16, a1: 8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { harbor(f); S.actor("guide", { x: -0.6, z: 1.6, expr: "grin", prop: "point", look: -0.6 }); S.actor("clem", { x: 0.3, z: 1.9, expr: "smile", prop: "hold", look: -0.5 });
            S.pop("ring", tBattery, 22, { x: -1.9, y: 2.25, z: 1.1, w: 1.7, h: 0.6 }); } },
        // 4 · Yachts bob in the harbor.: over the railing, the fleet bobbing in golden light
        { set: "battery", word: [2, "Yachts"], lead: 2, light: "golden", cam: CAM.keys([[0, { p: [-1.0, 1.9, 3.4], t: [0.5, 0.6, -8], fov: 44 }], [1, { p: [0.6, 1.8, 3.0], t: [1.0, 0.7, -8], fov: 42 }]]),
          act: (S, u, f) => { harbor(f); S.pop("sparks", tHarbor, 22, { x: 0.5, y: 1.0, z: -6.5, w: 6, h: 1.0 }); } },
        // 5 · The bankers' and brokers', your guide beams.: the guide and broker proud before the fleet; speech bubble
        { set: "battery", word: [2, "The"], lead: 2, light: "golden", cam: CAM.fit([0.2, 1.4, 1.2], { w: 3.6, a0: -10, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { harbor(f); S.actor("guide", { x: -0.6, z: 1.6, expr: f >= tBeams ? "laugh" : "grin", prop: "point", look: 0.5 }); S.actor("broker", { x: 0.7, z: 1.5, expr: "grin", prop: "up", look: -0.2 });
            S.say("Bankers' and brokers'!", tBankers - 4, 50, { x: -0.2, y: 2.5, z: 1.7, w: 1.6, h: 0.46, tail: "right" }); S.pop("stars", tBeams, 22, { x: -0.6, y: 2.0, z: 1.8, w: 0.9, h: 0.4 }); } },
        // 6 · So you ask: where are the customers' yachts?: Clem, chin in hand, asks
        { set: "battery", word: [3, "So"], lead: 2, light: "golden", cam: CAM.fit([0.4, 1.45, 1.8], { w: 2.4, a0: 14, a1: 8, elev: 3, push: 0.1 }),
          act: (S, u, f) => { harbor(f); S.actor("clem", { x: 0.4, z: 1.9, expr: "neutral", prop: "chin", look: -0.2 });
            S.say("And the customers' yachts?", tWhere3 - 6, 40, { x: 0.45, y: 2.3, z: 2.1, w: 1.5, h: 0.5, tail: "right" }); S.pop("question", tCust3, 24, { x: 0.85, y: 2.0, z: 2.0, w: 0.35, h: 0.45 }); } },
        // 7 · yachts?: the empty CUSTOMERS buoy bobbing alone; the guide and broker sweat
        { set: "battery", word: [3, "yachts?"], lead: 2, light: "golden", coc: 9, cam: CAM.keys([[0, { p: [-0.4, 0.9, -0.4], t: [-1.2, 0.4, -4.2], fov: 42 }], [1, { p: [-0.6, 0.85, -0.9], t: [-1.2, 0.4, -4.2], fov: 42 }]]),
          act: (S, u, f) => { harbor(f); S.pop("label", tYachts3 + 4, 26, { x: -1.2, y: 1.15, z: -3.9, w: 0.8, h: 0.3, text: "EMPTY", bg: RED, col: CREAM, hold: true }); } },
        // 8 · Fred Schwed, a trader: whip to the 1929 office; Schwed at the ticker machine; label
        { set: "office", word: [4, "Fred"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.7, 1.4, -1.3], { w: 3.2, a0: -12, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.board.draw({ k: 0 }); S.actor("schwed", { x: 0.6, z: -1.1, expr: "grin", prop: "paper", look: 0.5 });
            S.pop("label", tFred + 2, 44, { x: 0.9, y: 2.3, z: -0.9, w: 1.6, h: 0.3, text: "FRED SCHWED · TRADER", bg: NAVY, col: CREAM, hold: true });
            for (let i = 0; i < 3; i++) S.pop("tape", tTrader + i * 6, 20, { x: 1.3, y: 1.4 + 0.1 * i, z: -1.5, w: 0.4, h: 0.3, sfx: i === 0 }); } },
        // 9 · burned in 1929: smash — the board crashes, smoke rises from Schwed, danger light; 1929
        { set: "office", word: [4, "burned"], lead: 2, trans: "smash", light: "danger", cam: CAM.fit([-0.2, 1.6, -1.6], { w: 3.6, a0: 8, a1: 2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({ k: E.prog(f, tBurned, tTwentyNine + 10) }); S.actor("schwed", { x: 1.0, z: -1.0, expr: "shock", prop: "fists", look: -0.5 });
            S.kick(tBurned + 2, 0.12); S.pop("smoke", tBurned + 2, 34, { x: 1.0, y: 2.0, z: -0.9, w: 0.9, h: 1.0 });
            S.pop("label", tTwentyNine - 6, 40, { x: -0.9, y: 3.15, z: -2.7, w: 1.0, h: 0.42, text: "1929", bg: RED, col: CREAM, hold: true }); } },
        // 10 · made it his book's title in 1940.: flash to the bookshop; Schwed proudly holds his book under the big cover
        { set: "books", word: [4, "made"], lead: 2, trans: "flash", light: "interior", cam: CAM.fit([0.3, 1.75, -1.6], { w: 3.4, a0: -8, a1: 0, elev: 4, push: 0.08 }),
          act: (S, u, f) => { S.actor("schwed", { x: 0.95, z: -0.5, expr: "laugh", prop: "hold", look: -0.4 }); H.handbook.p.position.set(0.95, 1.0, -0.12);
            S.pop("ring", tTitle, 22, { x: 0, y: 2.3, z: -3.0, w: 1.7, h: 1.2 }); S.pop("label", tForty - 4, 40, { x: -1.4, y: 2.6, z: -2.4, w: 1.0, h: 0.42, text: "1940", bg: GOLD, col: INK, hold: true }); } },
        // 11 · So where did the yachts go?: whip back to the Battery at dusk; Clem at the railing beside the empty buoy, question marks
        { set: "battery", word: [5, "So"], lead: 2, trans: "whip", dir: -1, light: "dusk", cam: CAM.fit([-0.6, 1.0, 0.0], { w: 4.0, a0: 22, a1: 14, elev: 6, push: 0.08 }),
          act: (S, u, f) => { harbor(f); S.actor("clem", { x: 0.2, z: 1.0, expr: "nervous", prop: "shrug", look: -0.7 });
            S.pop("question", tWhere5, 26, { x: 0.5, y: 2.0, z: 1.1, w: 0.35, h: 0.45 }); S.pop("question", tGo, 24, { x: -0.1, y: 2.2, z: 1.1, w: 0.35, h: 0.45 }); } },
        // 12 · You see, a fee: whip to the brick street; Clem proudly beside his car
        { set: "street", word: [6, "You"], trans: "whip", dir: 1, light: "day", cam: CAM.fit([0.7, 1.2, -1.5], { w: 3.8, a0: 30, a1: 24, elev: 6, push: 0.06 }),
          act: (S, u, f) => { car(); S.actor("clem", { x: 1.6, z: -0.6, expr: "grin", prop: "point", look: -0.6 });
            S.pop("label", tFee6, 34, { x: 0.4, y: 2.3, z: -1.6, w: 1.4, h: 0.36, text: "A FEE =", bg: GOLD, col: INK, hold: true }); } },
        // 13 · a slow leak in your tire.: insert on the rear tyre; hiss puffs, it sags a little
        { set: "street", word: [6, "slow"], lead: 2, light: "day", coc: 11, cam: CAM.fit([0.9, 0.45, -0.8], { w: 1.6, a0: 64, a1: 56, elev: 4, push: 0.12 }),
          act: (S, u, f) => { car({ flat: 0.15 * E.prog(f, tSlow, tTire + 10) });
            for (let i = 0; i < 4; i++) S.pop("puff", tLeak + i * 8, 14, { x: 1.05, y: 0.3, z: -0.75, w: 0.25, h: 0.2, col: "#ffffff", sfx: false });
            S.sfx("whoosh", tLeak); S.pop("label", tLeak + 2, 30, { x: 0.95, y: 0.95, z: -0.6, w: 0.9, h: 0.26, text: "SSSS...", bg: CREAM, col: INK, hold: true }); } },
        // 14 · Fine every day,: Clem waves by the car, days tick by; the tyre keeps sagging
        { set: "street", word: [7, "Fine"], lead: 2, light: "day", cam: CAM.fit([0.8, 1.1, -1.4], { w: 3.6, a0: 34, a1: 28, elev: 6, push: 0.08 }),
          act: (S, u, f) => { car({ flat: 0.15 + 0.3 * u }); S.actor("clem", { x: 1.7, z: -0.4, expr: "smile", prop: "wave", wave: (f * 0.12) % 1, look: -0.2 });
            S.pop("label", tFine - 2, 22, { x: 1.6, y: 2.45, z: -0.4, w: 1.2, h: 0.3, text: "DAY 1: FINE", bg: GREEN, col: CREAM, hold: true });
            S.pop("label", tDay, 30, { x: 1.6, y: 2.45, z: -0.4, w: 1.4, h: 0.3, text: "DAY 300: FINE", bg: GREEN, col: CREAM, hold: true }); } },
        // 15 · until you're riding on the rim.: the car rolls and drops onto the rim; sparks, KLUNK, Clem shocked
        { set: "street", word: [7, "riding"], lead: 2, light: "day", cam: CAM.fit([0.6, 0.9, -2.2], { w: 3.8, a0: 46, a1: 40, elev: 5, push: 0.1 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tRim - 6, tRim + 2)); car({ flat: 0.45 + 0.55 * k, roll: 0.8 * u }); S.actor("clem", { x: 1.8, z: -0.6, expr: f >= tRim ? "shock" : "nervous", prop: "fists", look: -0.6 });
            S.kick(tRim + 2, 0.12); S.pop("impact", tRim + 2, 22, { x: 0.6, y: 1.5, z: -1.6, w: 1.2, h: 0.4, text: "KLUNK!" }); S.pop("sparks", tRim + 2, 20, { x: 0.95, y: 0.15, z: -1.2 - 0.8 * u, w: 0.8, h: 0.4 }); } },
        // 16 · The Securities and Exchange Commission: whip to the marble office; clerks at the giant adding machine under the plaque
        { set: "sec", word: [8, "The"], trans: "whip", dir: -1, light: "office", cam: CAM.fit([0, 1.9, -2.2], { w: 4.2, a0: -6, a1: 2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { H.tape.draw({ n: 2 }); S.actor("clerk", { x: -1.25, z: -1.2, expr: "stern", prop: "paper", look: 0.4 }); S.actor("clerk", { key: "c2", x: 1.3, z: -1.2, expr: "neutral", prop: "point", look: -0.4 });
            S.pop("ring", tSec, 24, { x: 0, y: 3.3, z: -3.3, w: 3.6, h: 1.1 }); } },
        // 17 · ran the numbers.: insert on the crank; the tape shoots up with figures; CRUNCH
        { set: "sec", word: [8, "ran"], lead: 2, light: "office", coc: 10, cam: CAM.fit([0.3, 1.5, -1.9], { w: 2.0, a0: 12, a1: 6, elev: 6, push: 0.12 }),
          act: (S, u, f) => { const k = E.prog(f, tRan, tNumbers + 8); H.crank.rotation.x = -1.4 * Math.sin(k * Math.PI * 3); H.tape.draw({ n: 2 + Math.floor(3 * k) }); H.tape.p.position.y = 1.55 + 0.2 * k;
            S.pop("impact", tNumbers, 22, { x: 0.9, y: 2.25, z: -1.6, w: 1.1, h: 0.36, text: "CRUNCH!" }); } },
        // 18 · A hundred thousand dollars: push through the tape into the teal stage; one block of $100,000 (both towers equal)
        { set: "stage", word: [9, "A"], trans: "zoom", light: TS, cam: CAM.keys([[0, { p: [0, 2.2, 8.0], t: [0, 1.2, -2], fov: 44 }], [1, { p: [0, 2.0, 6.6], t: [0, 1.2, -2], fov: 44 }]]),
          act: (S, u, f) => { towers(100000, 100000); H.year.draw({ y: 0 }); H.toy.g.scale.setScalar(0.12);
            S.pop("label", tDollars - 6, 40, { x: 0, y: 2.5, z: -1.4, w: 2.0, h: 0.52, text: "$100,000", bg: GOLD, col: INK, hold: true }); } },
        // 19 · four percent a year, twenty years.: arrows up, both towers rise, the year board races to 20
        { set: "stage", word: [9, "four"], lead: 2, light: TS, cam: CAM.fit([0, 1.6, -2], { w: 4.4, a0: 8, a1: 2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { const k = 0.3 * E.prog(f, tFour, tYears9 + 10); towers(grow(k, 0.0025), grow(k, 0.01)); H.year.draw({ y: Math.round(20 * E.prog(f, tTwenty - 6, tYears9 + 4)) }); H.toy.g.scale.setScalar(0.12);
            S.pop("label", tFour, 30, { x: 0, y: 3.2, z: -1.6, w: 1.4, h: 0.36, text: "+4% A YEAR", bg: GREEN, col: CREAM, hold: true });
            S.pop("arrow", tYear9 - 4, 30, { x: -2.3, y: 1.6, z: -1.8, w: 0.3, h: 0.7, dir: "up" }); S.pop("arrow", tYear9, 30, { x: 2.3, y: 1.6, z: -1.8, w: 0.3, h: 0.7, dir: "up", sfx: false });
            S.pop("ring", tYears9, 20, { x: 0, y: 4.4, z: -5.0, w: 2.2, h: 0.9 }); } },
        // 20 · A quarter percent fee leaves about 208,000.: the left tower, a tiny tap drips; it climbs to $208,000
        { set: "stage", word: [10, "A"], lead: 2, light: TS, cam: CAM.fit([-1.3, 1.6, -2], { w: 2.8, a0: -12, a1: -6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const k = 0.3 + 0.7 * E.ss(E.prog(f, tQuarter, tThousand10 + 2)); towers(grow(k, 0.0025), grow(0.3, 0.01)); H.year.draw({ y: 20 }); H.toy.g.scale.setScalar(0.12);
            for (let t = tQuarter; t < tThousand10; t += 16) S.pop("coin", t, 14, { x: -1.9, y: 0.95, z: -2, w: 0.12, h: 0.12, sfx: false });
            S.pop("sparks", tThousand10 + 2, 22, { x: -1.3, y: 2.6, z: -1.6, w: 1.4, h: 0.6 }); } },
        // 21 · One percent leaves about 179.: the right tower; the big tap gushes coins into the pipe; it stops at $179,000
        { set: "stage", word: [11, "One"], lead: 2, light: TS, cam: CAM.fit([1.6, 1.5, -2], { w: 3.0, a0: 12, a1: 6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const k = 0.3 + 0.7 * E.ss(E.prog(f, tOne11, tSeventy + 4)); towers(grow(1, 0.0025), grow(k, 0.01)); H.year.draw({ y: 20 }); H.toy.g.scale.setScalar(0.12 + 0.06 * k);
            H.taps[1].rotation.x = 0.1 * Math.sin(f * 0.5);
            for (let t = tOne11; t < tSeventy + 10; t += 6) S.pop("coin", t, 14, { x: 2.0, y: 1.15, z: -2, w: 0.18, h: 0.18, sfx: t === tOne11 });
            S.pop("impact", tSeventy + 4, 22, { x: 1.3, y: 2.7, z: -1.6, w: 1.0, h: 0.34, text: "LEAK!" }); } },
        // 22 · Almost thirty thousand gone.: dissolve to the toy yacht at the pipe's end; it grows fat with coins; ALMOST $30,000 (music stops)
        { set: "stage", word: [12, "Almost"], lead: 2, trans: "dissolve", light: TS, coc: 9, cam: CAM.fit([2.7, 0.7, -1.4], { w: 2.2, a0: 16, a1: 8, elev: 8, push: 0.12 }),
          act: (S, u, f) => { towers(grow(1, 0.0025), grow(1, 0.01)); H.year.draw({ y: 20 }); H.toy.g.scale.setScalar(0.18 + 0.12 * E.back(E.prog(f, tThirty, tGone + 6)));
            for (let t = tAlmost; t < tGone + 10; t += 5) S.pop("coin", t, 12, { x: 2.75, y: 0.75, z: -1.7, w: 0.16, h: 0.16, sfx: false });
            S.pop("label", tThirty, 34, { x: 2.8, y: 1.55, z: -1.2, w: 1.5, h: 0.34, text: "ALMOST $30,000", bg: RED, col: CREAM, hold: true }); } },
        // 23 · You never got a bill.: Clem on the stage holding an empty envelope; NO BILL
        { set: "stage", word: [12, "You"], lead: 2, light: TS, cam: CAM.fit([0.4, 1.3, -0.2], { w: 2.4, a0: -10, a1: -4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { towers(grow(1, 0.0025), grow(1, 0.01)); H.year.draw({ y: 20 }); H.toy.g.scale.setScalar(0.3);
            S.actor("clem", { x: 0.4, z: -0.2, expr: "dazed", prop: "shrug", look: 0 });
            S.pop("label", tBill - 2, 30, { x: 0.4, y: 2.25, z: 0.0, w: 1.1, h: 0.32, text: "NO BILL", bg: CREAM, col: INK, hold: true }); } },
        // 24 · The customers' yachts were there all along.: whip to the Battery at sunset; the big yacht sits at the CUSTOMERS buoy, renamed
        { set: "battery", word: [13, "The"], lead: 2, trans: "whip", dir: 1, light: "sunset", cam: CAM.fit([-0.6, 0.9, -5.4], { w: 5.2, a0: -8, a1: 0, elev: 6, push: 0.06 }),
          act: (S, u, f) => { harbor(f, { hero: true, name: "CUSTOMERS' MONEY", sign: false }); H.hero.g.position.set(-1.0, -0.8 + 0.05 * Math.sin(f * 0.1), -5.6); H.hero.g.rotation.y = 0.05;
            S.pop("ring", tCust13 + 2, 24, { x: 0.4, y: 0.45, z: -4.6, w: 2.6, h: 0.6 }); S.pop("sparks", tAlong, 22, { x: -0.6, y: 1.6, z: -5.2, w: 4, h: 1.2 }); } },
        // 25 · Somebody else was sailing them.: the guide at the helm sails it past, waving; its wake soaks Clem on "them." — SPLASH!
        { set: "battery", word: [13, "Somebody"], lead: 2, light: "sunset", cam: CAM.fit([0.2, 1.3, 0.2], { w: 4.6, a0: 18, a1: 10, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const k = E.prog(f, tSomebody - 4, tThem + 18); harbor(f, { hero: true, name: "CUSTOMERS' MONEY", buoy: false, sign: false });
            const hx = -3.2 + 4.6 * k; H.hero.g.position.set(hx, -0.8 + 0.05 * Math.sin(f * 0.2), -2.6); H.hero.g.rotation.y = 0;
            S.actor("guide", { x: hx - 0.9, y: heroDeck(), z: -2.6, expr: "laugh", prop: "wave", wave: (f * 0.15) % 1, look: 0.3 });
            const hit = tThem + 2; S.actor("clem", { x: 1.2, z: 1.3, expr: f >= hit ? "dazed" : "nervous", prop: f >= hit ? "shrug" : "fists", look: -0.6 });
            S.say("Cheers!", tSomebody, 30, { x: hx - 1.3, y: heroDeck() + 2.0, z: -2.4, w: 1.0, h: 0.42, tail: "right" });
            S.kick(hit, 0.16); S.pop("puff", hit - 2, 26, { x: 1.35, y: 1.1, z: 1.4, w: 1.4, h: 1.6, col: "#bfe8ff" }); S.pop("impact", hit, 26, { x: 1.0, y: 2.6, z: 1.4, w: 1.3, h: 0.46, text: "SPLASH!" }); } },
        // 26 · question shot: the calm golden promenade, Clem faces camera in the lower half and points up at the card
        { set: "battery", word: [14, "Do"], light: "golden", steady: true, cam: CAM.fit([0.4, 1.05, 1.6], { w: 3.0, a0: -4, a1: -6, elev: 2, push: 0.03, dy: 0.9 }),
          act: (S, u, f) => { harbor(f, { sign: false }); S.actor("clem", { x: 0.4, z: 1.6, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
