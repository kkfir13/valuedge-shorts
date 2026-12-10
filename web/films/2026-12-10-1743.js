// "The Crash Put It on Sale" — John J. Raskob's August 1929 "$15 a month" plan, retested by Benjamin Graham in 1949.
// Documented: Raskob's interview "Everybody Ought to Be Rich" ran in the Ladies' Home Journal in August 1929 (Teaching
// American History; Novel Investor; HNN); Raskob was a General Motors finance executive (Investing.com review; Zweig note);
// the plan was $15 a month in good common stocks -> at least $80,000 after twenty years (TAH; Novel Investor; HNN; Graham);
// the Dow peaked at 381.17 on Sept 3, 1929 and closed at 41.22 on July 8, 1932, 89% below its peak (Fed History; MoneyWeek);
// Benjamin Graham (The Intelligent Investor, 1949) calculated the plan would have been worth about $8,500 at the start of
// 1949 against about $3,600 of contributions, and called it a case for buying regularly in good and bad markets (Graham;
// Siegel via Zweig "just under $9,000"; Novel Investor backtest $9,952).
// Invented for illustration: Frank the mechanic, the neighbour wrapping fish in the magazine, the apple stall, the
// indigo metaphor stage with the giant Dow chart and the SALE tag, every face, sign and set design, the chart's shape
// between the documented 381 and 41.
// Worlds: a 1929 Manhattan street with a newsstand; Raskob's walnut office with a skyline window and a blackboard; Frank's
// brick garage with a car, a workbench and a STOCKS jar; Graham's 1949 lamp-lit study with an adding machine and a
// blackboard; an apple stall at an open-air market (analogy); an indigo metaphor stage (giant Dow chart, a coin chute,
// a stack of share certificates, a giant SALE tag).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#d8402e", GOLD = "#f2c14e", CREAM = "#f6f1e4", INDIGO = "#2b2d6e", GREEN = "#2f7a4a", CASH = "#6fae5e", NAVY = "#24324f", APPLE = "#d23a2e";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };
  const tx = (B, s, bg, fg, w, h) => B.textTex(s, bg, fg, 1024, Math.round((1024 * h) / w));
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };

  // magazine cover: q.crash turns it into the CRASH headline poster
  const coverPaint = (c, w, h, q) => { c.fillStyle = q.crash ? "#f2ede0" : CREAM; c.fillRect(0, 0, w, h); ctr(c);
    if (q.crash) { c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.07)}px Georgia, serif`; c.fillText("OCTOBER 1929", w / 2, h * 0.1);
      c.fillStyle = RED; c.font = `bold ${Math.round(h * 0.24)}px "Arial Black", sans-serif`; c.fillText("CRASH!", w / 2, h * 0.42);
      c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.08)}px Georgia, serif`; c.fillText("STOCKS PLUNGE", w / 2, h * 0.7); return; }
    c.fillStyle = RED; c.fillRect(0, 0, w, h * 0.16); c.fillStyle = CREAM; c.font = `bold ${Math.round(h * 0.08)}px Georgia, serif`; c.fillText("AUGUST 1929", w / 2, h * 0.08);
    c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.115)}px Georgia, serif`;
    ["EVERYBODY", "OUGHT TO BE", "RICH"].forEach((s, i) => c.fillText(s, w / 2, h * (0.3 + i * 0.15)));
    c.fillStyle = GREEN; c.fillRect(w * 0.12, h * 0.75, w * 0.76, h * 0.15); c.fillStyle = CREAM; c.font = `bold ${Math.round(h * 0.075)}px "Arial Black", sans-serif`; c.fillText("$15 A MONTH", w / 2, h * 0.825); };
  // chalk blackboard: q.lines = array of [text, colour]
  const chalkPaint = (c, w, h, q) => { c.fillStyle = "#1f3a2e"; c.fillRect(0, 0, w, h); ctr(c); const L = q.lines ?? [];
    L.forEach(([s, col], i) => { c.fillStyle = col ?? "#f4f0e2"; c.font = `bold ${Math.round(h * (L.length > 2 ? 0.2 : 0.24))}px "Comic Sans MS", "Arial Black", sans-serif`; c.fillText(s, w / 2, h * ((i + 0.5) / Math.max(L.length, 2)) + (L.length === 1 ? h * 0.25 : 0)); }); };
  // wall calendar
  const calPaint = (c, w, h, q) => { c.fillStyle = CREAM; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, h * 0.3); ctr(c); c.fillStyle = "#ffffff"; c.font = `bold ${Math.round(h * 0.2)}px Georgia, serif`; c.fillText(q.m ?? "AUG", w / 2, h * 0.15);
    c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.4)}px "Arial Black", sans-serif`; c.fillText(String(q.y ?? 1929), w / 2, h * 0.66); };
  // price sign at the apple stall
  const pricePaint = (c, w, h, q) => { c.fillStyle = q.cheap ? GOLD : CREAM; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.26)}px Georgia, serif`; c.fillText("APPLES", w / 2, h * 0.26);
    c.fillStyle = q.cheap ? RED : INK; c.font = `bold ${Math.round(h * 0.46)}px "Arial Black", sans-serif`; c.fillText(q.p ?? "10¢", w / 2, h * 0.68); };
  // giant Dow chart. q.k = how much of the line is drawn, q.low marks 41, q.zone shades the crash years
  const DOW = [[1929.6, 350], [1929.67, 381], [1929.87, 230], [1930.3, 294], [1930.95, 165], [1931.5, 140], [1931.95, 78], [1932.5, 41], [1933.5, 100], [1935, 120], [1937.1, 194], [1938.2, 99],
    [1939.7, 155], [1942.3, 93], [1944, 150], [1946.4, 212], [1947.3, 165], [1949.0, 177]];
  const chartPaint = (c, w, h, q) => { c.fillStyle = "#14183a"; c.fillRect(0, 0, w, h); ctr(c);
    const X = (y) => w * 0.08 + ((y - 1929.6) / 19.4) * w * 0.86, Y = (v) => h * 0.86 - (v / 400) * h * 0.66;
    c.strokeStyle = "#3a4078"; c.lineWidth = 3; for (let v = 0; v <= 400; v += 100) { c.beginPath(); c.moveTo(w * 0.08, Y(v)); c.lineTo(w * 0.95, Y(v)); c.stroke(); }
    c.fillStyle = "#f4f0e2"; c.font = `bold ${Math.round(h * 0.075)}px "Arial Black", sans-serif`; c.fillText("THE DOW", w / 2, h * 0.08);
    c.font = `bold ${Math.round(h * 0.05)}px Georgia, serif`; c.fillStyle = "#b8bce8"; c.fillText("1929", X(1929.9), h * 0.94); c.fillText("1949", X(1948.6), h * 0.94);
    if (q.zone) { c.fillStyle = "rgba(242,193,78,0.22)"; c.fillRect(X(1930.6), h * 0.15, X(1934) - X(1930.6), h * 0.71); }
    const k = q.k ?? 1, end = 1929.6 + 19.4 * k; c.strokeStyle = q.red ? "#ff6a5a" : "#7ae08a"; c.lineWidth = 12; c.lineJoin = "round"; c.beginPath();
    for (let i = 0; i < DOW.length; i++) { const [y, v] = DOW[i]; if (y > end) { const [y0, v0] = DOW[i - 1]; const t = (end - y0) / (y - y0); c.lineTo(X(end), Y(v0 + (v - v0) * t)); break; } i ? c.lineTo(X(y), Y(v)) : c.moveTo(X(y), Y(v)); }
    c.stroke();
    if (q.top) { c.fillStyle = "#ffffff"; c.beginPath(); c.arc(X(1929.67), Y(381), 16, 0, 7); c.fill(); c.font = `bold ${Math.round(h * 0.07)}px "Arial Black", sans-serif`; c.fillText("381", X(1929.67) + w * 0.07, Y(381) - h * 0.02); }
    if (q.low) { c.fillStyle = "#ff6a5a"; c.beginPath(); c.arc(X(1932.5), Y(41), 18, 0, 7); c.fill(); c.font = `bold ${Math.round(h * 0.07)}px "Arial Black", sans-serif`; c.fillText("41", X(1932.5) + w * 0.06, Y(41) - h * 0.04); }
    if (q.buys) for (let i = 0; i < 9; i++) { const y = 1930.7 + i * 0.36; c.fillStyle = GOLD; c.beginPath(); c.arc(X(y), h * 0.9, 12, 0, 7); c.fill(); } };
  // big result board in Graham's study
  const resultPaint = (c, w, h, q) => { c.fillStyle = "#1f3a2e"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#f4f0e2"; c.font = `bold ${Math.round(h * 0.13)}px "Comic Sans MS", "Arial Black", sans-serif`;
    c.fillText("$15 A MONTH, 1929-1949", w / 2, h * 0.14);
    if (q.paid) { c.fillStyle = "#cfd2c8"; c.font = `bold ${Math.round(h * 0.15)}px "Comic Sans MS", sans-serif`; c.fillText("PAID IN: $3,600", w / 2, h * 0.42); }
    if (q.worth) { c.fillStyle = GOLD; c.font = `bold ${Math.round(h * 0.2)}px "Comic Sans MS", "Arial Black", sans-serif`; c.fillText("WORTH: $8,500", w / 2, h * 0.74); } };

  // newsstand kiosk: roof, counter, racks of covers (plates); returns {g, covers}
  const newsstand = (B, x, z, ry) => { const g = B.grp(x, 0, z, ry, 1); B.box(2.8, 1.0, 1.0, "planks:#2f5a4a", 0, 0, 0, { in: g }); B.box(3.2, 0.12, 1.5, "#c9a44a", 0, 2.6, 0.1, { in: g });
    B.box(0.1, 1.6, 0.1, "#2f5a4a", -1.35, 1.0, 0.4, { in: g }); B.box(0.1, 1.6, 0.1, "#2f5a4a", 1.35, 1.0, 0.4, { in: g }); B.box(2.8, 1.6, 0.08, "planks:#2f5a4a", 0, 1.0, -0.45, { in: g });
    B.plate(2.6, 0.32, tx(B, "NEWS · MAGAZINES", RED, CREAM, 2.6, 0.32), 0, 2.88, 0.86, { in: g, d: 0.04, edge: GOLD });
    const cols = ["#3f8fe0", "#e07a32", "#a84a8a", "#2f7a4a", "#f2c14e"]; for (let i = 0; i < 6; i++) B.box(0.34, 0.46, 0.03, cols[i % 5], -1.15 + i * 0.46, 1.95, -0.38, { in: g });
    for (let i = 0; i < 5; i++) B.box(0.4, 0.05 + (i % 3) * 0.03, 0.55, ["#f2ede0", "#e8dcc0", "#f4efe2"][i % 3], -1.0 + i * 0.5, 1.0, 0.1, { in: g });
    return g; };
  const certStack = (B, x, z, n, s = 1) => { const g = B.dyn(B.grp(x, 0, z, 0, s)); const sheets = [];
    for (let i = 0; i < n; i++) sheets.push(B.dyn(B.box(0.9, 0.07, 0.62, i % 2 ? "#e8f0dc" : "#dfe8cf", ((i * 7) % 5 - 2) * 0.015, i * 0.075, ((i * 3) % 5 - 2) * 0.012, { in: g })));
    B.plate(0.7, 0.22, tx(B, "SHARES", GREEN, CREAM, 0.7, 0.22), 0, 0.12, 0.33, { in: g, d: 0.01 }); return { g, sheets }; };
  const appleHeap = (B, g, n, w, d, y0) => { const out = []; for (let i = 0; i < n; i++) out.push(B.dyn(B.ball(0.09, i % 5 === 0 ? "#e8b83a" : APPLE, ((i * 37) % 11 / 10 - 0.5) * w, y0 + Math.floor(i / 12) * 0.12, ((i * 53) % 7 / 6 - 0.5) * d, { in: g, seg: 10 }))); return out; };

  return {
    cast: {
      frank: { jacket: "#3f6fa0", pants: "#33557a", boots: "#3a2418", hat: "cap", cap: "#2a3a52", capColor: "#2a3a52", skin: "#f2c8a0", buttons: "#c9a44a", patch: true },
      raskob: { jacket: "#2a2d38", pants: "#2a2d38", boots: "#111111", hat: "hair", hair: "#7a6a5a", skin: "#f0c8a8", buttons: "#c9ccd2", pins: true },
      graham: { jacket: "#4a4a58", pants: "#3a3a44", boots: "#1a1a1a", hat: "hair", hair: "#cfcac0", skin: "#f0caa8", buttons: "#c9ccd2" },
      fishman: { jacket: "#e8e4dc", pants: "#4a5466", boots: "#2a2a2a", hat: "cap", cap: "#5a7a8a", capColor: "#5a7a8a", skin: "#e8b890", moustache: "#8a5a34" },
      reader: { jacket: "#8a3b2a", pants: "#3a3a40", boots: "#3a2418", hat: "bowler", cap: "#3a2a20", skin: "#f2cdb0" },
      lady: { jacket: "#3f8fe0", pants: "#3a3a40", boots: "#3a2418", hat: "bonnet", cap: "#f2c14e", dress: "#3f8fe0", skin: "#f5d0b0" },
      grocer: { jacket: "#f4efe2", pants: "#5a4a3a", boots: "#3a2418", hat: "cap", cap: GREEN, capColor: GREEN, skin: "#c88a5a", moustache: "#2a1a10" },
    },
    sets: {
      // 1929 Manhattan street with a newsstand and a fish cart
      street: (B) => {
        B.set.street({ style: ["brick", "shop", "victorian"], seed: 29, signs: ["BARBER", "DINER", "HARDWARE", "BAKERY", "TAILOR", "HOTEL"] });
        newsstand(B, -1.4, -3.0, 0);
        H.cover = live(B, 1.0, 1.35, -0.55, 1.85, -2.45, coverPaint, { frame: "#3a2418", init: {} });
        H.fly = hide(B.dyn(B.plate(0.7, 0.95, tx(B, "RICH!", CREAM, RED, 0.7, 0.95), 0, 2, 0, { d: 0.02, edge: RED })));
        H.cart = B.grp(2.2, 0, -1.2, -0.3, 1); B.box(1.8, 0.8, 1.0, "planks:#8a6a4a", 0, 0.1, 0, { in: H.cart }); B.box(1.9, 0.08, 1.1, "#e8f0f4", 0, 0.9, 0, { in: H.cart });
        for (let i = 0; i < 6; i++) B.ball(0.13, "#8aa8b8", -0.6 + i * 0.24, 1.02, (i % 2) * 0.2 - 0.1, { in: H.cart, sx: 2.3, sy: 0.7, seg: 10 });
        for (const sx of [-0.7, 0.7]) B.cyl(0.25, 0.25, 0.08, "#3a2a20", sx, 0.0, 0.55, { in: H.cart, rx: Math.PI / 2 });
        B.plate(1.2, 0.3, tx(B, "FRESH FISH", NAVY, CREAM, 1.2, 0.3), 0, 0.5, 0.52, { in: H.cart, d: 0.03 });
        H.wrap = hide(B.dyn(B.plate(0.5, 0.66, tx(B, "RICH", CREAM, RED, 0.5, 0.66), 0, 0, 0, { d: 0.01, edge: RED })));
        B.prop.lampPost({ x: -3.4, z: 0.5 });
      },
      // Raskob's walnut office: skyline window, desk, blackboard, calendar
      office: (B) => {
        B.set.room({ style: "office", wall: "panel:#7a5236", floor: "carpet:#6a2a2a", w: 9, d: 7, h: 4.2, door: false, windows: [] });
        B.plate(3.0, 2.0, "#8fc0e8", -2.2, 2.3, -3.45, { d: 0.05, edge: "#3a2418" });
        for (let i = 0; i < 7; i++) B.box(0.32, 0.6 + ((i * 7) % 5) * 0.25, 0.04, "#5a6a8a", -3.4 + i * 0.4, 1.3, -3.4);
        B.box(0.22, 2.0, 0.04, "#4a5878", -2.0, 1.3, -3.38); B.cone(0.11, 0.3, "#4a5878", -2.0, 3.3, -3.38, { seg: 4 });
        B.prop.desk({ x: 0.3, z: -1.2, w: 2.0 }); B.prop.chair({ x: 0.3, z: -2.0, col: "#5a2a2a" }); B.prop.phone({ x: 1.0, y: 0.81, z: -1.2 }); B.prop.lamp({ kind: "desk", x: -0.4, y: 0.81, z: -1.3 });
        H.chalk = live(B, 2.2, 1.4, 2.4, 2.2, -3.42, chalkPaint, { frame: "#5a3a24", init: { lines: [] } });
        H.ocal = live(B, 0.7, 0.85, 3.9, 2.3, -3.42, calPaint, { frame: "#5a3a24", init: { m: "AUG", y: 1929 } });
        H.ocoins = B.prop.coinStack({ x: 0.9, y: 0.81, z: -0.95, n: 10, r: 0.12 });
        B.prop.lamp({ kind: "hang", x: 0, y: 4.2, z: -0.8, cord: 1.2, col: GOLD, intensity: 3, dist: 10 }); B.lamp(0, 3, 3, "#fff0d8", 1.3, 12);
      },
      // Frank's brick garage: car, workbench, STOCKS jar, calendar
      garage: (B) => {
        B.set.room({ style: "factory", wall: "brick:#9a5a44", floor: "concrete:#a8a49c", w: 10, d: 8, h: 4.4, door: false, windows: [-3.2] });
        H.car = B.prop.car({ x: -1.6, z: -1.8, ry: 0.25, col: "#2f3a4a" });
        B.prop.counter({ x: 2.3, z: -3.2, w: 3.2, h: 0.95, col: "planks:#8a5a34", top: "#5a3a24" });
        for (let i = 0; i < 6; i++) B.box(0.06, 0.5, 0.04, "metal:#8a9098", 1.2 + i * 0.4, 1.6 + (i % 2) * 0.1, -3.9);
        B.plate(2.6, 0.4, tx(B, "FRANK'S GARAGE", RED, CREAM, 2.6, 0.4), 2.3, 3.4, -3.9, { d: 0.04, edge: GOLD });
        H.jar = B.dyn(B.grp(2.6, 0.95, -3.0, 0, 1)); B.cyl(0.2, 0.2, 0.42, "glass:#cfe8f0", 0, 0, 0, { in: H.jar, seg: 16 }); B.cyl(0.21, 0.21, 0.06, "#c9a44a", 0, 0.42, 0, { in: H.jar, seg: 16 });
        B.plate(0.34, 0.14, tx(B, "STOCKS", GREEN, CREAM, 0.34, 0.14), 0, 0.22, 0.205, { in: H.jar, d: 0.005 });
        H.jarCoins = B.prop.coinStack({ in: H.jar, n: 8, r: 0.12 }).coins;
        H.gcal = live(B, 0.8, 0.95, 1.45, 2.3, -3.82, calPaint, { frame: "#5a3a24", init: { m: "AUG", y: 1929 } });
        B.prop.barrel({ x: 4.0, z: -2.2 }); B.prop.crate({ x: -4.0, z: -2.8, size: 0.7, label: "PARTS" });
        B.prop.lamp({ kind: "hang", x: 1.5, y: 4.4, z: -1.6, cord: 1.4, col: "#e8e0c0", intensity: 3, dist: 10 }); B.lamp(0, 3, 3, "#fff0d8", 1.2, 12);
      },
      // Graham's 1949 study: books, desk, adding machine, result blackboard
      study: (B) => {
        B.set.room({ style: "library", w: 9, d: 7, h: 4.0, door: false, windows: [] });
        B.prop.desk({ x: -0.4, z: -1.0, w: 2.0, col: "floor:#4a2e1c" }); B.prop.chair({ x: -0.4, z: -1.8, col: "#3a2418" });
        H.adder = B.dyn(B.grp(0.1, 0.81, -0.85, -0.2, 1)); B.box(0.5, 0.2, 0.45, "metal:#5a6a72", 0, 0, 0, { in: H.adder }); B.box(0.46, 0.14, 0.2, "metal:#4a5a62", 0, 0.2, -0.12, { in: H.adder });
        for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) B.ball(0.025, CREAM, -0.15 + i * 0.1, 0.22, 0.03 + j * 0.06, { in: H.adder, seg: 8 });
        H.tape = B.dyn(B.plate(0.12, 0.6, "#fbf7ea", 0, 0.62, -0.24, { in: H.adder, d: 0.005, edge: "#e8e0c8" }));
        H.board = live(B, 2.6, 1.6, 1.9, 2.2, -3.42, resultPaint, { frame: "#3a2418", init: {} });
        H.scal = live(B, 0.7, 0.85, -2.6, 2.5, -3.42, calPaint, { frame: "#3a2418", init: { m: "JAN", y: 1949 } });
        H.small = B.prop.cash({ x: 0.45, y: 0.81, z: -0.7, n: 2, s: 0.8 }); H.big = B.dyn(B.grp(-0.45, 0.81, -0.75, 0, 1)); B.prop.cash({ in: H.big, n: 6, s: 0.8 });
        B.prop.lamp({ kind: "desk", x: -1.1, y: 0.81, z: -1.2 }); B.lamp(-1, 2, 0.5, "#ffd890", 2.2, 8); B.lamp(0, 3, 3, "#fff0d8", 0.9, 12);
      },
      // apple stall at an open-air market (analogy)
      market: (B) => {
        B.set.street({ style: ["village", "shop"], seed: 41, ground: "cobble", signs: ["MARKET", "BUTCHER", "DAIRY", "CAFE"] });
        H.stall = B.grp(0, 0, -2.0, 0, 1); B.box(2.6, 0.9, 1.0, "planks:#a87a4a", 0, 0, 0, { in: H.stall });
        for (const sx of [-1.2, 1.2]) B.box(0.08, 2.2, 0.08, "#5a3a24", sx, 0.9, 0.4, { in: H.stall }); B.box(2.9, 0.1, 1.4, "stripes:#d23a2e:#f4efe2", 0, 3.1, 0.1, { in: H.stall });
        for (const sx of [-0.7, 0.7]) { const cr = B.grp(sx, 0.9, 0, 0, 1, H.stall); B.box(0.9, 0.3, 0.7, "planks:#c9a46a", 0, 0, 0, { in: cr }); appleHeap(B, cr, 24, 0.75, 0.55, 0.32); }
        H.price = live(B, 0.9, 0.6, 0, 2.3, -1.55, pricePaint, { frame: "#5a3a24", init: { p: "10¢" } });
        H.bag = B.dyn(B.grp(-0.9, 0, -0.9, 0, 1)); B.box(0.5, 0.06, 0.4, "#c8a070", 0, 0.72, 0, { in: H.bag }); B.prop.stool({ x: -0.9, z: -0.9, col: "#5a3a24" });
        H.bagBody = B.dyn(B.box(0.5, 0.55, 0.4, "#c8a070", -0.9, 0.78, -0.9)); H.bagApples = appleHeap(B, H.bag, 14, 0.4, 0.3, 1.0);
      },
      // indigo metaphor stage: giant Dow chart, coin chute, share stack, SALE tag
      stage: (B) => {
        B.set.stage({ floor: "#d8d2e8", back: INDIGO });
        H.chart = live(B, 6.0, 3.6, 0, 2.7, -3.2, chartPaint, { frame: GOLD, init: { k: 0 } });
        H.chute = B.dyn(B.grp(2.0, 0, -1.2, 0, 1)); B.box(0.16, 2.6, 0.16, "metal:#8a9098", 0, 0, 0, { in: H.chute }); B.cone(0.45, 0.6, "metal:#c9a44a", 0, 2.6, 0, { in: H.chute, seg: 12 });
        const st = certStack(B, 2.0, 0.2, 30, 1.0); H.stack = st;
        H.sale = B.dyn(B.grp(2.0, 0, 0.2, 0, 1)); B.plate(1.9, 1.0, tx(B, "SALE", RED, CREAM, 1.9, 1.0), 0, 0, 0, { in: H.sale, d: 0.08, edge: GOLD }); B.cyl(0.015, 0.015, 6, "#e8e4dc", 0, 0.5, 0, { in: H.sale, seg: 6 });
        B.ball(0.08, GOLD, 0, 0.42, 0.05, { in: H.sale, seg: 10 });
        H.cloud = B.prop.cloud3d({ x: -1.6, y: 5.2, z: -1.8, s: 0.6, col: "#6a6a7a" });
        B.prop.pedestal({ x: 2.0, z: 0.2, r: 0.75, h: 0.1, col: "#f4efe2" });
        B.lamp(0, 7, 3, "#fff0d8", 1.6, 16);
      },
    },
    shots: (() => {
      const t29 = W(0, "twenty-nine,"), tMill = W(0, "millionaire"), tRich0 = W(0, "rich"), tFif0 = W(0, "fifteen"), tMonth0 = W(0, "month."),
        tJohn = W(1, "John"), tMag1 = W(1, "magazine:"), tEvery = W(1, "everybody"), tRich1 = W(1, "rich."),
        tFif2 = W(2, "Fifteen"), tStocks2 = W(2, "stocks,"), tTwenty = W(2, "twenty"), tEighty = W(2, "eighty"), tDollars2 = W(2, "dollars."),
        tImagine = W(3, "Imagine"), tFrank = W(3, "Frank,"), tSign = W(3, "sign"),
        tThen = W(4, "Then"), tCrash4 = W(4, "crash."),
        tBy = W(5, "By"), tThirty = W(5, "thirty-two,"), tDown = W(5, "down"), tNinety = W(5, "ninety"), tPct = W(5, "percent."),
        tYour6 = W(6, "Your"), tWrap = W(6, "wrap"), tFish = W(6, "fish"),
        tSo = W(7, "So"), tKeep = W(7, "keep"), tPaying = W(7, "paying?"),
        tIn8 = W(8, "In"), tForty = W(8, "forty-nine,"), tBen = W(8, "Benjamin"), tNumbers = W(8, "numbers."),
        tYou9 = W(9, "You"), tApples9 = W(9, "apples"), tCoin9 = W(9, "coin"), tWeek = W(9, "week."),
        tWhen = W(10, "When"), tCheap10 = W(10, "cheap,"), tFills = W(10, "fills"), tBag = W(10, "bag."),
        tYour11 = W(11, "Your"), tCheap11 = W(11, "cheap"), tFif11 = W(11, "fifteen"), tFar = W(11, "far"), tShares11 = W(11, "shares."),
        tGrahams = W(12, "Graham's"), tAbout = W(12, "about"), tE85 = W(12, "eighty-five"), t36 = W(12, "thirty-six"), tPaid = W(12, "paid"),
        tThe13 = W(13, "The"), tBreak = W(13, "break"), tPlan = W(13, "plan."), tIt = W(13, "It"), tSale = W(13, "sale."),
        tFollow = W(14, "Follow");

      const streetBase = (o = {}) => { H.cover.draw(o.crash ? { crash: 1 } : {}); H.fly.visible = false; H.wrap.visible = false; };
      const stageBase = (o = {}) => { H.sale.position.y = 9; H.sale.rotation.z = 0; const n = o.n ?? 30; H.stack.sheets.forEach((s, i) => (s.visible = i < n)); H.cloud.visible = !!o.cloud; };
      const jarTo = (n) => H.jarCoins.forEach((c, i) => (c.visible = i < n));
      const bagTo = (n) => { H.bagApples.forEach((a, i) => (a.visible = i < n)); };

      return [
        // 0 · frame 0: a magazine spins down out of the sky; the camera rushes down the 1929 street after it to the newsstand — 1929
        { set: "street", f: 0, light: "day", steady: true,
          cam: CAM.keys([[0, { p: [0.6, 2.6, 9.0], t: [0, 3.0, 2.0], fov: 52 }], [0.55, { p: [0.2, 2.0, 3.2], t: [-0.6, 1.8, -2.4], fov: 46 }], [1, { p: [-0.3, 1.9, 1.4], t: [-0.7, 1.75, -2.6], fov: 40 }]]),
          act: (S, u, f) => { streetBase(); const k = E.prog(f, 0, 40); H.fly.visible = k < 1; H.fly.position.set(E.lerp(0.8, -0.55, k), E.lerp(5.5, 1.9, E.ss(k)), E.lerp(4, -2.3, k)); H.fly.rotation.set(0.3 * Math.sin(k * 6), 0.5 * Math.sin(k * 5), k * Math.PI * 4);
            S.actor("reader", { x: -2.4, z: -1.6, expr: f > 40 ? "grin" : "neutral", prop: "paper", look: 0.4 }); S.actor("lady", { x: 0.7, z: -1.4, expr: "smile", look: -0.4 });
            S.pop("ring", 40, 12, { x: -0.55, y: 1.85, z: -2.3, w: 0.8, h: 0.8 }); S.pop("label", t29 - 2, 40, { x: -0.6, y: 3.05, z: -2.2, w: 1.0, h: 0.36, text: "1929", bg: GOLD, col: INK, hold: true }); } },
        // 1 · a millionaire: whip to Raskob's office; coins burst off his desk as he grins — MILLIONAIRE
        { set: "office", word: [0, "millionaire"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.3, 1.4, -1.6], { w: 2.8, a0: -12, a1: -4, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.chalk.draw({ lines: [] }); S.actor("raskob", { x: 0.3, z: -1.95, expr: "grin", prop: "fists", look: 0 });
            S.pop("coin", tMill + 4, 18, { x: 0.9, y: 1.4, z: -0.9, w: 0.35, h: 0.35, rise: 0.6 }); S.pop("coin", tMill + 9, 18, { x: -0.3, y: 1.4, z: -0.9, w: 0.3, h: 0.3, rise: 0.6 });
            S.pop("label", tMill, 66, { x: 0.3, y: 2.55, z: -1.7, w: 1.7, h: 0.36, text: "MILLIONAIRE", bg: GOLD, col: INK, hold: true }); S.pop("sparks", tRich0, 14, { x: 0.3, y: 2.0, z: -1.6, w: 1.6, h: 0.5 }); } },
        // 2 · on fifteen dollars a month: closer; Raskob holds up one finger, a $15 bill flutters — $15 A MONTH
        { set: "office", word: [0, "fifteen"], light: "interior", coc: 9, cam: CAM.fit([0.4, 1.5, -1.7], { w: 1.9, a0: 14, a1: 6, elev: 3, push: 0.12 }),
          act: (S, u, f) => { H.chalk.draw({ lines: [] }); S.actor("raskob", { x: 0.3, z: -1.95, expr: "smile", prop: "up", look: 0.3 });
            S.pop("bill", tFif0 + 2, 26, { x: 0.85, y: 1.7, z: -1.4, w: 0.42, h: 0.22, rise: 0.3 });
            S.pop("label", tFif0 - 2, 90, { x: 0.35, y: 2.42, z: -1.7, w: 1.6, h: 0.34, text: "$15 A MONTH", bg: CASH, col: INK, hold: true }); } },
        // 3 · General Motors' John Raskob: dissolve to the office wide; Raskob at the skyline window — JOHN J. RASKOB
        { set: "office", word: [1, "John"], lead: 4, trans: "dissolve", light: "interior", cam: CAM.fit([-1.4, 1.5, -2.2], { w: 3.0, a0: -14, a1: -6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.chalk.draw({ lines: [] }); S.actor("raskob", { x: -1.3, z: -2.4, expr: "smile", prop: "point", look: -0.5 });
            S.pop("label", tJohn - 2, 36, { x: -1.2, y: 2.45, z: -2.1, w: 1.9, h: 0.34, text: "JOHN J. RASKOB", bg: INK, col: CREAM, hold: true }); } },
        // 4 · told a magazine: everybody ought to be rich: whip to the newsstand cover; push in; buyers grab copies
        { set: "street", word: [1, "magazine:"], trans: "whip", dir: -1, light: "day", cam: CAM.fit([-0.6, 1.75, -2.3], { w: 2.2, a0: 10, a1: 3, elev: 2, push: 0.16 }),
          act: (S, u, f) => { streetBase(); S.actor("reader", { x: -1.6, z: -1.6, expr: "laugh", prop: "paper", look: 0.4 });
            S.pop("ring", tEvery, 12, { x: -0.55, y: 1.85, z: -2.3, w: 1.1, h: 1.1 }); S.pop("dollar", tRich1, 18, { x: 0.3, y: 2.2, z: -2.0, w: 0.4, h: 0.4, rise: 0.5 }); } },
        // 5 · Fifteen a month in good stocks: dissolve to Raskob's blackboard; chalk writes $15 / MONTH
        { set: "office", word: [2, "Fifteen"], trans: "dissolve", light: "interior", cam: CAM.fit([2.1, 1.8, -2.6], { w: 2.9, a0: -10, a1: -3, elev: 3, push: 0.1 }),
          act: (S, u, f) => { const L = [["$15 / MONTH", "#f4f0e2"]]; if (f >= tTwenty) L.push(["x 20 YEARS", "#cfe8d0"]); H.chalk.draw({ lines: L });
            S.actor("raskob", { x: 1.35, z: -2.3, expr: "grin", prop: "point", look: 0.6 }); S.pop("paper", tStocks2, 14, { x: 1.8, y: 1.9, z: -3.0, w: 0.3, h: 0.22, rise: 0.4 }); } },
        // 6 · eighty thousand dollars: the board adds = $80,000; confetti, Raskob laughs
        { set: "office", word: [2, "eighty"], light: "interior", coc: 9, cam: CAM.fit([2.0, 2.0, -2.8], { w: 2.4, a0: 6, a1: 1, elev: 2, push: 0.12 }),
          act: (S, u, f) => { H.chalk.draw({ lines: [["$15 / MONTH", "#f4f0e2"], ["x 20 YEARS", "#cfe8d0"], ["= $80,000", GOLD]] });
            S.actor("raskob", { x: 1.1, z: -2.6, expr: "laugh", prop: "up", look: 0.4 }); S.kick(tEighty + 2, 0.1);
            S.pop("confetti", tEighty, 30, { x: 2.4, y: 2.6, z: -3.0, w: 2.0, h: 1.2 }); S.pop("burst", tEighty, 14, { x: 2.4, y: 1.8, z: -3.1, w: 1.8, h: 0.8 }); } },
        // 7 · Imagine you're Frank, a mechanic: whip to the garage; Frank wipes his hands by the car — FRANK
        { set: "garage", word: [3, "Imagine"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.6, 1.4, -1.2], { w: 2.8, a0: -14, a1: -6, elev: 5, push: 0.12 }),
          act: (S, u, f) => { jarTo(0); H.gcal.draw({ m: "AUG", y: 1929 }); S.actor("frank", { x: 0.6, z: -1.1, expr: "smile", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.3), look: -0.2 });
            S.pop("label", tFrank - 2, 34, { x: 0.6, y: 2.45, z: -1.0, w: 1.9, h: 0.34, text: "FRANK · MECHANIC", bg: NAVY, col: CREAM, hold: true }); } },
        // 8 · and you sign up: insert on the STOCKS jar; a coin drops in — $15
        { set: "garage", word: [3, "sign"], light: "interior", coc: 11, steady: true, cam: CAM.fit([2.45, 1.35, -2.9], { w: 1.5, a0: -10, a1: -4, e0: 12, e1: 8, push: 0.1 }),
          act: (S, u, f) => { jarTo(f > tSign + 8 ? 1 : 0); H.gcal.draw({ m: "AUG", y: 1929 }); S.actor("frank", { x: 2.0, z: -2.5, expr: "grin", prop: "hold", look: 0.4 });
            S.pop("coin", tSign - 2, 12, { x: 2.6, y: 1.9, z: -2.9, w: 0.22, h: 0.22, rise: -0.5 }); S.pop("label", tSign + 4, 20, { x: 2.75, y: 2.05, z: -2.9, w: 0.6, h: 0.26, text: "$15", bg: CASH, col: INK, hold: true }); } },
        // 9 · Then the crash.: smash to the street in a storm; the cover becomes a CRASH! poster; papers fly; the reader recoils
        { set: "street", word: [4, "Then"], trans: "smash", light: "storm", cam: CAM.fit([-0.9, 1.7, -2.0], { w: 2.8, a0: -10, a1: 2, elev: 3, push: 0.14 }),
          act: (S, u, f) => { streetBase({ crash: 1 }); S.actor("reader", { x: -1.9, z: -1.5, expr: "shock", prop: "fists", look: 0.4 });
            for (let i = 0; i < 4; i++) S.pop("paper", tThen + i * 3, 18, { x: -1.4 + i * 0.5, y: 1.6 + (i % 2) * 0.4, z: -1.4, w: 0.36, h: 0.26, rise: 0.6 });
            S.kick(tCrash4, 0.26); } },
        // 10 · By 1932 the Dow is down: whip to the indigo stage; the giant chart draws from 381 down to 41
        { set: "stage", word: [5, "By"], trans: "whip", dir: -1, light: K.backdrop(INDIGO), cam: CAM.fit([-1.4, 2.6, -3.0], { w: 3.6, a0: -6, a1: 0, elev: 2, push: 0.08 }),
          act: (S, u, f) => { stageBase({ n: 0 }); H.chute.visible = false; H.chart.draw({ k: 0.15 * E.ss(E.prog(f, tBy, tPct)), top: 1, low: f > tNinety, red: 1 });
            S.pop("label", tThirty - 2, 60, { x: -1.4, y: 4.75, z: -2.9, w: 1.5, h: 0.4, text: "1929 → 1932", bg: CREAM, col: INK, hold: true }); } },
        // 11 · almost ninety percent: closer on the plunge — −89%!
        { set: "stage", word: [5, "ninety"], light: K.backdrop(INDIGO), coc: 9, cam: CAM.fit([-1.9, 2.2, -3.0], { w: 2.8, a0: 6, a1: 1, elev: 1, push: 0.12 }),
          act: (S, u, f) => { stageBase({ n: 0 }); H.chute.visible = false; H.chart.draw({ k: 0.15, top: 1, low: 1, red: 1 });
            S.kick(tPct, 0.22); S.pop("impact", tNinety + 2, 30, { x: -1.6, y: 3.0, z: -2.6, w: 1.3, h: 0.5, text: "−89%" }); S.pop("arrow", tNinety - 4, 30, { x: -2.6, y: 2.6, z: -2.6, w: 0.32, h: 0.55, dir: "down" }); } },
        // 12 · Your neighbours wrap fish in that magazine: dissolve to the street, cold light; the fishmonger wraps a fish in the RICH cover, Frank aghast
        { set: "street", word: [6, "Your"], trans: "dissolve", light: "cold", cam: CAM.fit([1.6, 1.5, -1.0], { w: 2.9, a0: 12, a1: 5, elev: 4, push: 0.1 }),
          act: (S, u, f) => { streetBase({ crash: 1 }); const k = E.prog(f, tWrap, tFish + 10); H.wrap.visible = f > tWrap - 4; H.wrap.position.set(1.95, 1.35 + 0.1 * Math.sin(k * 6), -0.7); H.wrap.rotation.set(-0.25, -0.3, 0.15 * Math.sin(k * 9));
            S.actor("fishman", { x: 2.6, z: -1.95, expr: "laugh", prop: "hold", look: -0.3 }); S.actor("frank", { x: 0.9, z: -0.6, expr: "shock", look: 0.5 });
            S.say("Nice paper!", tWrap - 2, 34, { x: 2.75, y: AH + 0.75, z: -1.8, w: 1.0, h: 0.4, tail: "left" }); } },
        // 13 · So what if you just keep paying?: dissolve to the garage at night; Frank drops another coin in the jar; calendar 1932 — ?
        { set: "garage", word: [7, "So"], trans: "dissolve", light: "night", cam: CAM.fit([2.2, 1.4, -2.5], { w: 2.2, a0: 10, a1: 4, elev: 5, push: 0.12 }),
          act: (S, u, f) => { jarTo(f > tKeep + 6 ? 4 : 3); H.gcal.draw({ m: "JUL", y: 1932 }); S.actor("frank", { x: 1.8, z: -2.3, expr: "stern", prop: "hold", look: 0.4 });
            S.pop("coin", tKeep - 4, 12, { x: 2.6, y: 1.9, z: -2.9, w: 0.22, h: 0.22, rise: -0.5 }); S.pop("question", tPaying, 24, { x: 1.4, y: 2.45, z: -2.2, w: 0.4, h: 0.5 }); } },
        // 14 · In 1949: flash (time jump) to Graham's lamp-lit study — 1949
        { set: "study", word: [8, "In"], trans: "flash", light: "lamp", cam: CAM.fit([-0.5, 1.5, -1.0], { w: 3.2, a0: -12, a1: -5, elev: 5, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({}); H.tape.scale.y = 0.4; H.tape.position.y = 0.42; H.small.visible = false; H.big.visible = false;
            S.actor("graham", { x: -1.25, z: -0.75, expr: "neutral", prop: "chin", look: 0.4 });
            S.pop("label", tForty - 2, 70, { x: -0.4, y: 2.4, z: -1.2, w: 1.0, h: 0.38, text: "1949", bg: GOLD, col: INK, hold: true }); } },
        // 15 · value investing pioneer Benjamin Graham ran the numbers: the adding machine clatters, the tape spills out — BENJAMIN GRAHAM
        { set: "study", word: [8, "Benjamin"], lead: 14, light: "lamp", coc: 9, cam: CAM.fit([-0.4, 1.4, -0.8], { w: 2.3, a0: 12, a1: 5, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.board.draw({}); const k = E.prog(f, tBen, tNumbers + 8); H.tape.scale.y = 0.4 + 1.6 * k; H.tape.position.y = 0.42 + 0.48 * k; H.small.visible = false; H.big.visible = false;
            S.actor("graham", { x: -0.95, z: -0.55, expr: "smile", prop: "point", look: 0.6 });
            if (f > tBen && f < tNumbers + 6 && (f - tBen) % 4 === 0) S.sfx("tap", f);
            S.pop("label", tBen - 2, 56, { x: -0.6, y: 2.35, z: -0.8, w: 2.0, h: 0.32, text: "BENJAMIN GRAHAM", bg: INK, col: CREAM, hold: true }); } },
        // 16 · You see, it's like buying apples: whip to the market; Frank at the apple stall, one coin held up — ONE COIN
        { set: "market", word: [9, "You"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([-0.3, 1.5, -1.2], { w: 3.0, a0: -12, a1: -4, elev: 5, push: 0.1 }),
          act: (S, u, f) => { H.price.draw({ p: "10¢" }); bagTo(1); H.bagBody.scale.y = 0.3; S.actor("grocer", { x: 0.6, z: -2.9, expr: "smile", look: -0.3 });
            S.actor("frank", { x: -0.7, z: -0.4, expr: "smile", prop: "up", look: 0.3 });
            S.pop("coin", tCoin9 - 2, 30, { x: -0.55, y: 2.1, z: -0.2, w: 0.26, h: 0.26, hold: true }); S.pop("label", tCoin9 + 2, 30, { x: -0.5, y: 2.55, z: -0.3, w: 1.2, h: 0.3, text: "ONE COIN", bg: GOLD, col: INK, hold: true }); } },
        // 17 · every week: insert on the price sign, 10¢, and one lonely apple in the bag
        { set: "market", word: [9, "every"], light: "golden", coc: 11, steady: true, cam: CAM.fit([-0.4, 1.6, -1.2], { w: 2.0, a0: 10, a1: 4, e0: 10, e1: 6, push: 0.1 }),
          act: (S, u, f) => { H.price.draw({ p: "10¢" }); bagTo(1); H.bagBody.scale.y = 0.3; S.actor("grocer", { x: 0.6, z: -2.9, expr: "neutral", look: -0.4 });
            S.pop("label", tWeek - 4, 22, { x: -0.9, y: 1.3, z: -0.6, w: 0.9, h: 0.26, text: "1 APPLE", bg: CREAM, col: INK, hold: true }); } },
        // 18 · When they're cheap, the coin fills the whole bag: the sign flips to 2¢, apples pour into the bag — CHEAP!
        { set: "market", word: [10, "When"], light: "golden", cam: CAM.fit([-0.4, 1.5, -1.3], { w: 2.8, a0: -8, a1: -2, elev: 6, push: 0.12 }),
          act: (S, u, f) => { const cheap = f > tCheap10 - 4; H.price.draw({ p: cheap ? "2¢" : "10¢", cheap }); const k = E.prog(f, tFills - 4, tBag); bagTo(1 + Math.round(13 * k)); H.bagBody.scale.y = 0.3 + 0.7 * k;
            S.actor("grocer", { x: 0.6, z: -2.9, expr: cheap ? "grin" : "neutral", look: -0.4 }); S.actor("frank", { x: -1.15, z: -0.3, expr: f > tBag ? "laugh" : "grin", prop: "point", look: 0.5 });
            S.pop("label", tCheap10 - 2, 26, { x: 0.0, y: 2.95, z: -1.6, w: 1.0, h: 0.34, text: "CHEAP!", bg: RED, col: CREAM, hold: true }); S.kick(tBag + 2, 0.12); S.pop("stars", tBag, 16, { x: -0.9, y: 1.6, z: -0.8, w: 0.8, h: 0.5 }); } },
        // 19 · Your crash years were cheap apples: PUSH THROUGH into the stage; the chart's crash valley glows and coins drop down the chute
        { set: "stage", word: [11, "Your"], trans: "zoom", light: K.backdrop(INDIGO), cam: CAM.fit([0.0, 2.5, -2.4], { w: 6.0, a0: -6, a1: -1, elev: 3, push: 0.08 }),
          act: (S, u, f) => { stageBase({ n: 4 + Math.round(8 * E.prog(f, tCheap11 - 6, tFif11)) }); H.chute.visible = true; H.chart.draw({ k: 0.25, top: 1, low: 1, zone: 1, buys: 1 });
            for (let i = 0; i < 3; i++) S.pop("coin", tCheap11 - 6 + i * 8, 12, { x: 2.0, y: 3.4, z: -1.2, w: 0.24, h: 0.24, rise: -1.0 });
            S.pop("label", tCheap11 - 2, 50, { x: -1.0, y: 4.75, z: -2.9, w: 1.9, h: 0.38, text: "CRASH YEARS", bg: GOLD, col: INK, hold: true }); } },
        // 20 · fifteen dollars bought far more shares: the share stack shoots up beside the chute — MORE SHARES
        { set: "stage", word: [11, "fifteen"], light: K.backdrop(INDIGO), cam: CAM.fit([2.0, 1.6, 0.0], { w: 2.6, a0: 10, a1: 4, e0: 10, e1: 6, push: 0.1 }),
          act: (S, u, f) => { stageBase({ n: 8 + Math.round(18 * E.ss(E.prog(f, tFif11, tShares11 + 4))) }); H.chute.visible = true; H.chart.draw({ k: 0.25, top: 1, low: 1, zone: 1, buys: 1 });
            for (let i = 0; i < 4; i++) S.pop("paper", tFar - 4 + i * 5, 14, { x: 2.0, y: 2.6 - i * 0.1, z: -0.6, w: 0.4, h: 0.28, rise: -0.6 });
            S.actor("frank", { x: 1.2, z: 1.1, expr: "laugh", prop: "point", look: 0.5 });
            S.pop("label", tShares11 - 6, 40, { x: 1.4, y: 3.1, z: -0.2, w: 1.8, h: 0.36, text: "MORE SHARES", bg: GREEN, col: CREAM, hold: true }); } },
        // 21 · Graham's answer: dissolve to the study blackboard — PAID IN $3,600 / WORTH $8,500
        { set: "study", word: [12, "Graham's"], trans: "dissolve", light: "lamp", cam: CAM.fit([1.4, 1.7, -2.4], { w: 3.0, a0: -10, a1: -3, elev: 3, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({ paid: 1, worth: f > tE85 - 2 }); H.tape.scale.y = 2.0; H.tape.position.y = 0.9; H.small.visible = false; H.big.visible = false;
            S.actor("graham", { x: 0.75, z: -2.3, expr: "smile", prop: "point", look: 0.6 }); S.pop("sparks", tE85, 14, { x: 1.9, y: 1.7, z: -3.2, w: 2.2, h: 0.4 }); } },
        // 22 · on thirty-six hundred paid in: insert on the desk; a small cash pile and a big one — x2.4
        { set: "study", word: [12, "thirty-six"], light: "lamp", coc: 10, steady: true, cam: CAM.fit([0.0, 1.2, -0.7], { w: 1.7, a0: 8, a1: 3, e0: 14, e1: 10, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({ paid: 1, worth: 1 }); H.small.visible = true; H.big.visible = f > tPaid - 2; H.big.scale.setScalar(E.back(E.prog(f, tPaid - 2, tPaid + 8)) || 0.01);
            S.pop("label", t36, 70, { x: 0.45, y: 1.3, z: -0.55, w: 0.6, h: 0.18, text: "$3,600", bg: CREAM, col: INK, hold: true });
            S.pop("label", tPaid - 4, 40, { x: -0.45, y: 1.6, z: -0.55, w: 0.66, h: 0.2, text: "$8,500", bg: GOLD, col: INK, hold: true }); } },
        // 23 · The crash didn't break your plan: whip to the stage; Frank beside his tall share stack, a grey CRASH cloud overhead
        { set: "stage", word: [13, "The"], trans: "whip", dir: 1, light: K.backdrop(INDIGO), cam: CAM.fit([1.0, 1.9, 0.4], { w: 3.6, a0: -10, a1: -3, elev: 4, push: 0.1 }),
          act: (S, u, f) => { stageBase({ n: 30, cloud: true }); H.chute.visible = true; H.chart.draw({ k: 1, top: 1, low: 1, zone: 1, buys: 1 });
            S.actor("frank", { x: 0.3, z: 1.1, expr: "smile", prop: "fists", look: 0.4 });
            S.pop("label", tBreak - 4, 44, { x: -1.6, y: 4.3, z: -1.4, w: 1.2, h: 0.36, text: "CRASH", bg: "#5a5a6a", col: CREAM, hold: true }); } },
        // 24 · It put the shares on sale.: the giant SALE tag swings down and slams onto the stack on "sale." — ON SALE!
        { set: "stage", word: [13, "It"], light: K.backdrop(INDIGO), cam: CAM.fit([1.2, 2.2, 0.4], { w: 3.6, a0: 6, a1: 1, elev: 3, push: 0.08 }),
          act: (S, u, f) => { stageBase({ n: 30, cloud: true }); H.chute.visible = true; H.chart.draw({ k: 1, top: 1, low: 1, zone: 1, buys: 1 });
            const k = E.prog(f, tSale - 12, tSale); H.sale.position.y = E.lerp(8.5, 3.15, k * k); H.sale.rotation.z = f >= tSale ? 0.12 * Math.sin((f - tSale) * 0.5) * Math.exp(-(f - tSale) * 0.12) : 0.3 * (1 - k);
            S.actor("frank", { x: 0.45, z: 1.3, expr: f >= tSale ? "laugh" : "grin", prop: f >= tSale ? "up" : "fists", look: 0.5 });
            S.kick(tSale, 0.34); S.pop("burst", tSale, 16, { x: 2.0, y: 3.0, z: 0.5, w: 2.4, h: 1.6 });
            S.pop("impact", tSale, 30, { x: 1.2, y: 4.25, z: 0.4, w: 1.5, h: 0.5, text: "ON SALE!" }); } },
        // 25 · Follow…: calm golden garage; Frank smiles at camera and points up at the follow card, framed low
        { set: "garage", word: [14, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([-0.1, 2.55, 0.2], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { jarTo(8); H.gcal.p.visible = false; S.actor("frank", { x: -0.1, z: 0.6, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
