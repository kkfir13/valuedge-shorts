// "The Coat-Check Ticket" — Nate Most (1914-2004), a physicist who served in the U.S. Navy as a submarine acoustics
// specialist and later worked in commodities, was head of new product development at the American Stock Exchange
// (74 in February 1988). After the SEC's report on the October 1987 crash suggested a product for trading a basket of
// stocks, he modelled one on the commodity warehouse receipt. He pitched it to Jack Bogle (Vanguard, the first index
// fund for individual investors, 1976), who politely declined: trading would add costs. The SPDR ("Spider", ticker SPY,
// Standard & Poor's Depositary Receipts) launched on the AMEX in January 1993, when Most was 79; about one million
// shares traded on day one; today State Street calls it the world's most traded ETF.
// Sources: Institutional Investor (2013), InvestmentNews, Financial Planning (2004 obituary), inkl/Bloomberg, Royal London
// "A brief history of ETFs", etf.com "SPY at 25", Financial History magazine 143, ETF Stream, State Street (SSGA).
// Invented for illustration: YOU (an AMEX junior), Twitchy Ted, the coat-check attendant, the warehouse clerk, the coat
// check (analogy), the cartoon spider (the nickname), the chalkboard drawings. No logos, no fund prices.
// Worlds: a late-1980s Manhattan street at night; the AMEX new-products lab (chalkboard, CRT terminal); a WWII submarine
// sonar room; Bogle's wood-panelled office with a ship model; a 1980s theatre coat check (analogy); a commodity warehouse
// that turns into a warehouse of stocks (metaphor); a navy launch stage with a spider and a giant ticket; a night city
// plaza; Twitchy Ted's modern trading den.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#e0403a", GOLD = "#f2c14e", CREAM = "#f4efe2", NAVY = "#1f2a4a", GREEN = "#2f9a5a", TEAL = "#1f5a64", CHALK = "#2a3a34";

  const tt = (B, s, bg, fg, pw, ph, font = "Arial") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
    g.fillStyle = bg; g.fillRect(0, 0, w, h); const lines = s.split("\n"); let fs = Math.round((h * 0.62) / lines.length); g.font = `bold ${fs}px ${font}`;
    const mw = Math.max(...lines.map((l) => g.measureText(l).width)); if (mw > w * 0.86) fs = Math.floor((fs * w * 0.86) / mw);
    g.font = `bold ${fs}px ${font}`; g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12 + 4));
    const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };

  // a ticket: cream stub with a perforated edge; q.t = text, q.n = number
  const ticketPaint = (c, w, h, q) => { c.fillStyle = q.bg ?? "#f6e7b8"; c.fillRect(0, 0, w, h); c.strokeStyle = "#b0402a"; c.lineWidth = 12; c.strokeRect(16, 16, w - 32, h - 32);
    c.fillStyle = "#b0402a"; for (let y = 30; y < h - 20; y += 34) { c.beginPath(); c.arc(w * 0.22, y, 7, 0, 7); c.fill(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.2)}px Arial`; c.fillText(q.t ?? "TICKET", w * 0.6, h * 0.36);
    c.fillStyle = "#b0402a"; c.font = `bold ${Math.round(h * (q.small ? 0.13 : 0.3))}px Arial`; c.fillText(q.n ?? "No. 500", w * 0.6, h * 0.7);
    c.save(); c.translate(w * 0.11, h / 2); c.rotate(-Math.PI / 2); c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.11)}px Arial`; c.fillText(q.side ?? "ADMIT ONE", 0, 0); c.restore(); };
  // the lab chalkboard: q.k 0..1 draws a crowd of little company boxes, then an arrow into ONE TICKET
  const chalkPaint = (c, w, h, q) => { c.fillStyle = CHALK; c.fillRect(0, 0, w, h); c.strokeStyle = "#e8eee8"; c.fillStyle = "#e8eee8"; c.lineWidth = 6; c.textAlign = "center"; c.textBaseline = "middle";
    const k = q.k ?? 0, n = Math.floor(40 * Math.min(1, k * 1.6));
    for (let i = 0; i < n; i++) { const x = w * (0.06 + (i % 8) * 0.055), y = h * (0.2 + Math.floor(i / 8) * 0.14); c.strokeRect(x, y, w * 0.04, h * 0.1); }
    c.font = `bold ${Math.round(h * 0.09)}px Arial`; if (k > 0.15) c.fillText("THE WHOLE MARKET", w * 0.27, h * 0.1);
    if (k > 0.65) { c.beginPath(); c.moveTo(w * 0.52, h * 0.5); c.lineTo(w * 0.68, h * 0.5); c.stroke(); c.beginPath(); c.moveTo(w * 0.68, h * 0.42); c.lineTo(w * 0.73, h * 0.5); c.lineTo(w * 0.68, h * 0.58); c.stroke(); }
    if (k > 0.8) { c.strokeStyle = "#f2c14e"; c.lineWidth = 8; c.strokeRect(w * 0.76, h * 0.36, w * 0.2, h * 0.28); c.fillStyle = "#f2c14e"; c.font = `bold ${Math.round(h * 0.08)}px Arial`; c.fillText("ONE", w * 0.86, h * 0.45); c.fillText("TICKET", w * 0.86, h * 0.56); }
    if (q.title) { c.fillStyle = "#e8eee8"; c.font = `bold ${Math.round(h * 0.09)}px Arial`; c.fillText(q.title, w * 0.5, h * 0.88); } };
  // sonar screen: green rings expand from the centre, a blip
  const sonarPaint = (c, w, h, q) => { c.fillStyle = "#06180e"; c.fillRect(0, 0, w, h); c.strokeStyle = "#2a8a4a"; c.lineWidth = 3; c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.moveTo(0, h / 2); c.lineTo(w, h / 2); c.stroke();
    const t = q.t ?? 0; for (let i = 0; i < 3; i++) { const r = ((t + i / 3) % 1) * w * 0.5; c.strokeStyle = `rgba(90,255,140,${1 - ((t + i / 3) % 1)})`; c.lineWidth = 8; c.beginPath(); c.arc(w / 2, h / 2, r, 0, 7); c.stroke(); }
    if (q.blip) { c.fillStyle = "#9affb8"; c.beginPath(); c.arc(w * 0.7, h * 0.32, 18, 0, 7); c.fill(); } };
  // the warehouse receipt / the stocks receipt
  const receiptPaint = (c, w, h, q) => { c.fillStyle = CREAM; c.fillRect(0, 0, w, h); c.strokeStyle = q.stocks ? "#1f4f8a" : "#7a5a2a"; c.lineWidth = 16; c.strokeRect(20, 20, w - 40, h - 40);
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.13)}px Georgia`; c.fillText("WAREHOUSE RECEIPT", w / 2, h * 0.2);
    c.fillStyle = q.stocks ? "#1f4f8a" : "#7a5a2a"; c.font = `bold ${Math.round(h * 0.17)}px Arial`; c.fillText(q.stocks ? "500 STOCKS" : "GRAIN · LOT 7", w / 2, h * 0.5);
    c.fillStyle = "#5a5a5a"; c.font = `bold ${Math.round(h * 0.09)}px Arial`; c.fillText("THIS RECEIPT CAN BE SOLD", w / 2, h * 0.76); };
  // the launch counter board
  const countPaint = (c, w, h, q) => { c.fillStyle = "#101626"; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = GOLD; c.font = `bold ${Math.round(h * 0.16)}px Arial`;
    c.fillText("SHARES TRADED · DAY ONE", w / 2, h * 0.22); c.fillStyle = "#5fe08a"; c.font = `bold ${Math.round(h * 0.36)}px Courier New`;
    c.fillText(Math.round(q.n ?? 0).toLocaleString("en-US"), w / 2, h * 0.62); };
  // the giant SPY ticket
  const spyPaint = (c, w, h, q) => { ticketPaint(c, w, h, { t: "SPY", n: "S&P 500 DEPOSITARY RECEIPT", small: true, side: "SPIDER", bg: "#f8e08a" }); };

  return {
    cast: {
      you: { jacket: "#c8962e", pants: "#3a3d52", boots: "#3a2418", hat: "hair", hair: "#6a3a1a", skin: "#f2c6a0", buttons: "#7a5a1a" },
      nate: { jacket: "#7a5a3a", pants: "#4a4038", boots: "#2a1a12", hat: "hair", hair: "#ebebeb", skin: "#f0c8a8", moustache: "#e0e0e0", buttons: "#c9a44a" },
      navy: { jacket: "#24304a", pants: "#24304a", boots: "#111118", hat: "cap", cap: "#f4f4f0", capColor: "#f4f4f0", skin: "#f0c8a8", buttons: "#e8e4dc" },
      bogle: { jacket: NAVY, pants: NAVY, boots: "#1a1a22", hat: "hair", hair: "#f4f4f4", skin: "#f2c4a4", buttons: GOLD },
      ted: { jacket: RED, pants: "#3a4a6a", boots: "#f4f4f4", hat: "beanie", cap: "#2a2d36", skin: "#e8b48a", buttons: "#f4f4f4" },
      attendant: { jacket: "#8a2a3a", pants: "#2a2228", boots: "#1a1a22", hat: "hair", hair: "#2a1a12", skin: "#d89a70", buttons: GOLD },
      clerk: { jacket: "#8a6a3a", pants: "#5a4a3a", boots: "#3a2418", hat: "cap", cap: "#5a4a3a", skin: "#f0c09a", moustache: "#5a3a24" },
    },
    sets: {
      // the AMEX new-products lab: chalkboard, CRT terminal, filing cabinets, a desk, venetian-blind window
      lab: (B) => {
        B.set.room({ style: "office", wall: "panel:#c8b48a", floor: "carpet:#5a6a7a", w: 9, d: 7, h: 3.2, windows: [3.0], door: false, lit: true });
        H.chalk = live(B, 3.2, 1.6, -0.9, 1.8, -3.42, chalkPaint, { frame: "#6a4a2a" });
        B.prop.desk({ x: 1.4, z: -1.1, w: 1.8 });
        B.box(0.55, 0.42, 0.45, "#d8d0b8", 1.6, 0.81, -1.25); B.plate(0.4, 0.28, tt(B, "> AMEX\n> NEW PRODUCTS", "#0a1a10", "#5fe08a", 0.4, 0.28, "Courier New"), 1.6, 1.03, -1.02, { d: 0.005 });
        B.box(0.5, 0.04, 0.2, "#d8d0b8", 1.6, 0.81, -0.85);
        for (const x of [-3.9, -3.3]) { B.box(0.55, 1.3, 0.6, "metal:#8a929a", x, 0, -3.0); for (const y of [0.35, 0.75, 1.1]) B.box(0.2, 0.04, 0.02, "#c9c9c9", x, y, -2.69); }
        B.prop.chair({ x: 1.4, z: -0.4, ry: Math.PI, col: "#3a3a44" }); B.prop.plant({ x: 3.8, z: -3.0 });
        H.labClock = B.prop.clock({ x: 2.4, y: 2.5, z: -3.44, r: 0.28, time: 10.2 });
        H.pile = B.dyn(B.grp(1.4, 0.81, -1.0, 0, 1)); const cols = ["#5f8fb8", RED, GOLD, GREEN, "#8a5ab8", "#e88a3a", "#3aa8a8", "#b85a7a"];
        for (let i = 0; i < 44; i++) { const lay = Math.floor(i / 11), j = i % 11, s = 0.12 + (i % 3) * 0.03; B.box(s, s * (1.2 + (i % 2) * 0.6), s, cols[i % 8], -0.75 + j * 0.15 + (lay % 2) * 0.05, lay * 0.17, -0.25 + (lay % 2) * 0.12 + ((i * 7) % 3) * 0.05, { in: H.pile }); }
        hide(H.pile);
        H.labTicket = live(B, 0.3, 0.15, 0.85, 0.86, -0.75, ticketPaint, { frame: "#b0402a", rx: -Math.PI / 2, init: { t: "ONE TICKET", n: "500 CO.", small: true } }); hide(H.labTicket.p);
        B.lamp(0, 2.9, 1.2, "#fff4e0", 1.3, 9);
      },
      // WWII submarine sonar room: riveted metal, pipes, a round sonar screen, red night lamp
      sub: (B) => {
        B.set.room({ style: "vault", wall: "metal:#5a6a6a", floor: "metal:#3a4448", w: 6, d: 5, h: 2.6, door: false });
        for (let i = 0; i < 4; i++) B.cyl(0.07, 0.07, 6, i % 2 ? "#a87a3a" : "#8a929a", 0, 2.25 - i * 0.14, -2.3 + i * 0.1, { rz: Math.PI / 2 });
        B.box(1.6, 0.9, 0.6, "metal:#4a565a", 0.2, 0, -2.1);
        H.sonar = live(B, 0.8, 0.8, 0.2, 1.4, -1.78, sonarPaint, { frame: "#2a3236" });
        for (const x of [-1.6, 1.9]) B.cyl(0.32, 0.32, 0.08, "#c9a44a", x, 1.6, -2.45, { rx: Math.PI / 2, seg: 24 });
        for (const x of [-1.6, 1.9]) B.cyl(0.24, 0.24, 0.1, "#2a5a6a", x, 1.6, -2.42, { rx: Math.PI / 2, seg: 24 });
        B.lamp(0.2, 2.2, 0.6, "#ff7a5a", 1.2, 7); B.lamp(0.2, 1.4, -1.2, "#6aff9a", 0.8, 4);
      },
      // Bogle's office: green wallpaper, wood desk, ship model on a shelf, window, plant, desk lamp
      office: (B) => {
        B.set.room({ style: "office", w: 8, d: 7, h: 3.2, windows: [-2.4], door: false });
        B.prop.desk({ x: 0, z: -1.2, w: 2.0, col: "floor:#5a3a24" }); B.prop.lamp({ kind: "desk", x: -0.7, y: 0.78, z: -1.3, intensity: 3, dist: 5 });
        B.box(1.6, 0.06, 0.35, "#5a3a24", 2.0, 1.55, -3.3); const sh = B.grp(2.0, 1.58, -3.3, 0, 0.11); B.prop.ship({ in: sh, col: "#6a3e24" });
        B.prop.shelf({ x: 2.6, z: -3.25, w: 1.4, h: 1.4 }); B.prop.plant({ x: -3.2, z: -2.8 });
        H.folder = B.dyn(B.grp(0, 0.79, -0.9, 0, 1)); B.box(0.42, 0.03, 0.3, "#e8c878", 0, 0, 0, { in: H.folder }); B.plate(0.3, 0.1, tt(B, "THE IDEA", "#e8c878", INK, 0.3, 0.1), 0, 0.02, 0, { in: H.folder, d: 0.004, rx: -Math.PI / 2 });
        H.offClock = B.prop.clock({ x: 0.2, y: 2.45, z: -3.44, r: 0.26, time: 3.1 });
        B.lamp(0, 2.8, 1.6, "#fff0d8", 1.2, 9);
      },
      // 1980s theatre coat check: counter with a bell, a rail of coats, a tip jar marked FEES
      coat: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#7a2a3a", floor: "tiles:#f0e6d0:#2a2228", w: 8, d: 7, h: 3.2, door: false });
        B.prop.counter({ x: 0, z: -1.0, w: 3.4, h: 1.05, col: "panel:#5a3a24", top: "#2a1a12" });
        B.prop.sign({ x: 0, y: 2.3, z: -3.4, w: 1.8, h: 0.45, text: "COAT CHECK", bg: GOLD, fg: "#5a1a22", edge: "#c9a44a" });
        B.cyl(0.03, 0.03, 4.4, "#c9a44a", 0, 2.0, -2.7, { rz: Math.PI / 2 }); const cc = ["#3a4a6a", "#8a5a3a", "#2a2a2a", "#6a7a4a", "#a83a3a", "#5a4a6a", "#c8a878", "#2a4a3a"];
        for (let i = 0; i < 8; i++) { B.box(0.36, 1.0, 0.16, cc[i], -1.75 + i * 0.5, 0.95, -2.7); B.cyl(0.006, 0.006, 0.05, "#c9a44a", -1.75 + i * 0.5, 1.95, -2.7); }
        H.myCoat = B.dyn(B.grp(-0.55, 0, 0.05, 0, 1)); B.box(0.4, 1.05, 0.16, "#3a7a8a", 0, 0.45, 0, { in: H.myCoat }); hide(H.myCoat);
        H.jar = B.dyn(B.grp(1.3, 1.05, -0.95, 0, 1)); B.cyl(0.12, 0.12, 0.26, "#cfe8f4", 0, 0, 0, { in: H.jar }); B.plate(0.2, 0.07, tt(B, "FEES", CREAM, RED, 0.2, 0.07), 0, 0.14, 0.125, { in: H.jar, d: 0.003 });
        H.jarCoins = []; for (let i = 0; i < 10; i++) H.jarCoins.push(hide(B.dyn(B.cyl(0.06, 0.06, 0.02, GOLD, 1.3 + ((i * 37) % 7 - 3) * 0.012, 1.06 + i * 0.022, -0.95, { seg: 14 }))));
        B.cyl(0.06, 0.08, 0.06, "#c9a44a", -1.3, 1.05, -0.95); B.ball(0.03, "#c9a44a", -1.3, 1.12, -0.95);
        H.tk = live(B, 0.26, 0.13, 0, 1.1, -0.6, ticketPaint, { frame: "#b0402a", init: { t: "TICKET", n: "No. 500" } }); hide(H.tk.p);
        H.coatClock = B.prop.clock({ x: 2.6, y: 2.4, z: -3.44, r: 0.3, time: 7.0 });
        B.lamp(0, 2.8, 1.0, "#ffe8c0", 1.3, 9);
      },
      // a commodity warehouse: grain sacks and crates, a big receipt on a stand; later shelves of stock boxes
      wh: (B) => {
        B.set.room({ style: "factory", wall: "planks:#9a7a52", floor: "planks:#8a6a4a", w: 12, d: 10, h: 5, windows: [-3, 3], door: false });
        H.sacks = B.dyn(B.grp(0, 0, 0, 0, 1));
        for (let i = 0; i < 18; i++) { const x = -4 + (i % 6) * 0.7, y = Math.floor(i / 6) * 0.42, z = -3.6; B.ball(0.36, "#d8c08a", x + (Math.floor(i / 6) % 2) * 0.35, 0.3 + y, z, { in: H.sacks, sy: 0.65 }); }
        for (let i = 0; i < 6; i++) B.prop.crate({ x: 2.2 + (i % 3) * 0.85, y: Math.floor(i / 3) * 0.8, z: -3.6, size: 0.8, label: "GRAIN", in: H.sacks });
        H.stocks = B.dyn(B.grp(0, 0, 0, 0, 1)); const cols = ["#5f8fb8", RED, GOLD, GREEN, "#8a5ab8", "#e88a3a", "#3aa8a8"];
        for (const sx of [-2.6, 2.6]) { B.box(3.2, 0.06, 0.6, "#5a3a24", sx, 0.6, -3.6, { in: H.stocks }); B.box(3.2, 0.06, 0.6, "#5a3a24", sx, 1.4, -3.6, { in: H.stocks }); B.box(3.2, 0.06, 0.6, "#5a3a24", sx, 2.2, -3.6, { in: H.stocks });
          for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) B.box(0.28, 0.5, 0.4, cols[(i + r * 3) % 7], sx - 1.4 + i * 0.35, 0.66 + r * 0.8, -3.6, { in: H.stocks }); }
        hide(H.stocks);
        H.receipt = live(B, 1.5, 0.95, 0.2, 1.35, -1.2, receiptPaint, { frame: "#5a3a24" }); B.box(0.08, 0.9, 0.08, "#5a3a24", 0.2, 0, -1.25);
        B.lamp(0, 4.4, 0, "#ffe0a8", 1.6, 14);
      },
      // launch stage: navy backdrop, JANUARY 1993 banner, a pedestal for the giant ticket, a spider on a thread, a counter board
      launch: (B) => {
        B.set.stage({ floor: "#e8dcc8", back: "#23306a" });
        B.prop.pedestal({ x: 0, z: -1.2, r: 0.9, h: 0.5 });
        H.banner = B.dyn(B.plate(3.6, 0.6, tt(B, "JANUARY 1993", GOLD, INK, 3.6, 0.6), 0, 4.1, -2.8, { d: 0.04, edge: "#c9a44a" }));
        H.spy = live(B, 1.6, 0.8, 0, 1.5, -1.2, spyPaint, { frame: "#b0402a" });
        H.spider = B.dyn(B.grp(-1.7, 3.6, -0.8, 0, 1)); B.cyl(0.008, 0.008, 4, "#e8e8e8", 0, 0.25, 0, { in: H.spider, cast: false });
        B.ball(0.32, "#3a2a5a", 0, 0, 0, { in: H.spider }); B.ball(0.2, "#4a3a6a", 0, -0.38, 0.06, { in: H.spider });
        for (const sx of [-1, 1]) { B.ball(0.075, "#ffffff", sx * 0.08, -0.36, 0.23, { in: H.spider }); B.ball(0.035, INK, sx * 0.08, -0.36, 0.29, { in: H.spider }); }
        for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) { const l = B.cyl(0.03, 0.025, 0.7, "#3a2a5a", sx * 0.42, 0.1 - i * 0.14, 0, { in: H.spider }); l.rotation.z = sx * (1.1 + i * 0.2); }
        H.counter = live(B, 2.4, 0.8, 0, 2.7, -2.75, countPaint, { frame: "#c9a44a" });
        H.globe = hide(B.prop.globe({ x: 0, y: 0.5, z: -1.2, s: 1.7 }));
        B.lamp(0, 4.5, 3, "#fff0d8", 1.6, 12); B.lamp(-2, 3, 0, "#a8c8ff", 0.8, 8);
      },
      // Twitchy Ted's modern trading den: three screens, a big red TRADE button, mugs, a window, a clock
      den: (B) => {
        B.set.room({ style: "modern", w: 8, d: 7, h: 3.0, windows: [-2.2, 2.2], door: false, lit: true });
        B.prop.desk({ x: 0, z: -1.6, w: 2.4, col: "#2a2d36" });
        H.scr = [-0.8, 0, 0.8].map((x, i) => B.prop.screen({ x, y: 0.82, z: -1.85, w: 0.7, h: 0.45, curve: (t) => 0.5 + 0.35 * Math.sin(t * (9 + i * 4)) }));
        H.btn = B.dyn(B.grp(0.55, 0.81, -1.3, 0, 1)); B.cyl(0.14, 0.16, 0.05, "#2a2d36", 0, 0, 0, { in: H.btn }); H.cap = B.dyn(B.cyl(0.11, 0.11, 0.07, RED, 0, 0.05, 0, { in: H.btn }));
        for (let i = 0; i < 5; i++) B.cyl(0.05, 0.045, 0.1, ["#f4f4f4", "#3a7a8a", GOLD][i % 3], -1.0 + i * 0.12, 0.81, -1.2 - (i % 2) * 0.1, { seg: 12 });
        H.denClock = B.prop.clock({ x: 0, y: 2.4, z: -3.44, r: 0.3, time: 9.0 });
        H.pileT = []; for (let i = 0; i < 16; i++) H.pileT.push(hide(B.dyn(B.plate(0.2, 0.1, tt(B, "SPY", "#f8e08a", "#b0402a", 0.2, 0.1), 0, 1.0, -1.2, { d: 0.004 }))));
        B.lamp(0, 2.6, 1.0, "#e8f0ff", 1.3, 9);
      },
    },
    shots: (() => {
      const tFather = W(0, "father"), tIdea = W(0, "idea,"), tSaid = W(0, "said"), tNo = W(0, "no."), tEight = W(1, "eighties,"), tAmer = W(1, "American"),
        tSeventy = W(2, "seventy-four,"), tSubs = W(2, "submarines"), tNavy = W(2, "Navy."), tWhole = W(3, "whole"), tOne3 = W(3, "one"), tTicket3 = W(3, "ticket."),
        tFive = W(4, "five"), tTicket4 = W(4, "ticket?"), tCoat5 = W(5, "coat"), tHand = W(6, "hand"), tCoat6 = W(6, "coat,"), tTicket6 = W(6, "ticket"), tChange = W(6, "change"),
        tRec = W(7, "receipts."), tWh2 = W(7, "warehouse", 1), tStocks = W(7, "stocks."), tKing = W(8, "king."), tPolite = W(9, "polite,"), tFirm = W(9, "firm."),
        tAllDay = W(9, "all"), tCosts = W(9, "costs."), tJan = W(10, "January,"), tAlmost = W(10, "almost"), tLaunch = W(10, "launches"), tSpider = W(10, "Spider"),
        tMillion = W(11, "million"), tTrade11 = W(11, "trade."), tMost = W(12, "most"), tEarth = W(12, "Earth."), tLong = W(13, "long,"), tBogle13 = W(13, "Bogle"), tWould = W(13, "would.");
      const ticketBounce = (p, f, a) => { p.scale.setScalar(Math.max(0.01, E.back(E.prog(f, a, a + 10)))); };
      return [
        // 0 · hook: frame 0, a folder slides across the desk toward Bogle, who looks up from his desk; FATHER OF THE INDEX FUND
        { set: "office", f: 0, light: "interior", cam: CAM.fit([0, 1.3, -1.4], { w: 2.4, a0: -12, a1: -2, e0: 8, e1: 4, push: 0.18 }),
          act: (S, u, f) => { const k = E.easeOut(E.prog(f, 0, 14)); H.folder.position.set(E.lerp(0.9, 0, k), 0.79, E.lerp(-0.2, -0.9, k)); H.folder.rotation.y = 0.8 * (1 - k); S.sfx("whoosh", 0);
            S.actor("bogle", { x: 0, z: -1.85, expr: f > 12 ? "smile" : "neutral", look: 0.1 });
            S.pop("label", tFather - 2, 60, { x: 0, y: 2.45, z: -1.4, w: 2.2, h: 0.36, text: "FATHER OF THE INDEX FUND", bg: GOLD, col: INK, hold: true }); } },
        // 1 · was offered the next big idea: whip to Nate across the desk holding up a glowing ticket; bulb
        { set: "office", word: [0, "offered"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.2, 1.35, -0.2], { w: 2.2, a0: 28, a1: 18, elev: 4, push: 0.14 }),
          act: (S, u, f) => { S.actor("nate", { x: 0.6, z: -0.2, expr: "grin", prop: "up", look: -0.4 }); S.actor("bogle", { key: "b2", x: -0.45, z: -1.85, expr: "neutral", look: 0.5 });
            S.pop("bulb", tIdea - 4, 34, { x: 0.65, y: AH + 0.75, z: -0.1, w: 0.35, h: 0.45 }); S.pop("label", tIdea - 2, 30, { x: 0.3, y: 2.55, z: -0.1, w: 1.6, h: 0.32, text: "THE NEXT BIG IDEA", bg: CREAM, col: INK, hold: true }); } },
        // 2 · and he said no: smash, close on Bogle, polite head shake; bubble
        { set: "office", word: [0, "he"], trans: "smash", light: "interior", coc: 10, cam: CAM.fit([0, 1.45, -1.85], { w: 1.5, a0: -4, a1: 2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("bogle", { x: 0, z: -1.85, expr: "smile_closed", headTilt: 8 * Math.sin((f - S.a) * 0.45), look: 0 });
            S.say("No, thank you.", tSaid - 2, 30, { x: 0.05, y: AH + 0.45, z: -1.6, w: 0.75, h: 0.32, tail: "left" }); } },
        // 3 · late eighties, AMEX: whip to the new-products lab at night, wide, city lights in the window; LATE 1980s
        { set: "lab", beat: 1, trans: "whip", dir: -1, light: K.mixLight(K.light("office"), K.light("night"), 0.6), cam: CAM.fit([0.6, 1.5, -1.2], { w: 3.2, a0: 18, a1: 6, e0: 10, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.chalk.draw({ k: 0 }); S.actor("you", { x: 0.9, z: -0.3, expr: "smile", prop: "paper", look: 0.4 });
            S.pop("label", tEight - 4, 60, { x: 0.3, y: 2.6, z: -1.0, w: 2.6, h: 0.42, text: "NEW YORK · LATE 1980s", bg: GOLD, col: INK, hold: true }); } },
        // 4 · at the American Stock Exchange: dissolve into the new-products lab, you at the CRT; YOU
        { set: "lab", word: [1, "American"], trans: "dissolve", light: "office", cam: CAM.fit([1.2, 1.3, -0.6], { w: 2.2, a0: -16, a1: -6, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.chalk.draw({ k: 0 }); S.actor("you", { x: 0.9, z: -0.3, expr: "smile", prop: "paper", look: 0.4 }); H.labClock.time(10 + u * 0.3);
            S.pop("label", tAmer + 6, 40, { x: 0.9, y: 2.4, z: -0.2, w: 0.6, h: 0.26, text: "YOU", bg: GOLD, col: INK, hold: true });
            S.pop("label", tAmer + 2, 50, { x: 1.4, y: 2.0, z: -2.6, w: 2.0, h: 0.3, text: "AMERICAN STOCK EXCHANGE", bg: NAVY, col: "#ffffff", hold: true }); } },
        // 5 · Nate Most, seventy-four: cut to Nate at the chalkboard, chalk in hand; NATE MOST · 74
        { set: "lab", beat: 2, light: "office", cam: CAM.fit([-0.7, 1.5, -2.4], { w: 2.4, a0: 10, a1: 2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.chalk.draw({ k: 0.1 }); S.actor("nate", { x: -0.2, z: -2.4, expr: "grin", prop: "point", look: -0.4 });
            S.pop("label", tSeventy - 6, 40, { x: -0.6, y: 2.55, z: -2.2, w: 1.4, h: 0.32, text: "NATE MOST · 74", bg: CREAM, col: INK, hold: true }); } },
        // 6 · once listened for submarines in the Navy: whip to the WWII sonar room, young Nate at the scope; PING
        { set: "sub", word: [2, "once"], trans: "whip", dir: 1, light: "night", cam: CAM.fit([0.2, 1.35, -1.3], { w: 2.0, a0: -18, a1: -8, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.sonar.draw({ t: Math.round(((f - S.a) / 30) * 12) / 12 % 1, blip: f >= tSubs }); S.actor("navy", { x: -0.45, z: -1.2, expr: "nervous", prop: "chin", look: 0.6 });
            S.pop("word", tSubs + 4, 24, { x: 0.3, y: 2.1, z: -1.4, w: 0.8, h: 0.3, text: "PING!", col: "#7affa8" }); S.pop("label", tNavy - 4, 30, { x: -0.3, y: 2.25, z: -1.0, w: 1.3, h: 0.28, text: "U.S. NAVY · WWII", bg: NAVY, col: "#ffffff", hold: true }); } },
        // 7 · Now he wants the whole stock market in one ticket: back to the lab, the chalkboard fills, arrow into ONE TICKET
        { set: "lab", beat: 3, trans: "whip", dir: -1, light: "office", cam: CAM.fit([-0.5, 1.6, -2.2], { w: 3.6, a0: -6, a1: 4, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.chalk.draw({ k: Math.round(20 * E.prog(f, tWhole - 6, tTicket3 + 4)) / 20 }); S.actor("nate", { x: 0.35, z: -2.0, expr: "laugh", prop: "point", look: -0.6 });
            S.pop("stars", tTicket3, 20, { x: 0.35, y: 2.2, z: -3.3, w: 0.6, h: 0.4 }); } },
        // 8 · But how do you fit five hundred companies: night-blue, a mountain of little companies lands on your desk; you shocked
        { set: "lab", beat: 4, trans: "smash", light: (u) => K.mixLight(K.light("office"), K.light("night"), 0.55), cam: CAM.fit([1.3, 1.25, -0.8], { w: 2.4, a0: 16, a1: 8, elev: 8, push: 0.1 }),
          act: (S, u, f) => { H.pile.visible = true; const k = E.back(E.prog(f, S.a, S.a + 10)); H.pile.scale.set(1, Math.max(0.01, k), 1); S.kick(S.a + 6, 0.08);
            S.actor("you", { x: 0.6, z: -0.3, expr: "shock", prop: "shrug", look: 0.5 });
            S.pop("label", tFive - 2, 46, { x: 1.4, y: 2.2, z: -0.8, w: 1.6, h: 0.34, text: "500 COMPANIES", bg: RED, col: "#ffffff", hold: true }); } },
        // 9 · into one ticket?: insert, a tiny ticket beside the mountain; question mark
        { set: "lab", word: [4, "one"], light: (u) => K.mixLight(K.light("office"), K.light("night"), 0.55), steady: true, coc: 12, cam: CAM.fit([1.0, 0.95, -0.8], { w: 1.0, a0: -8, a1: -2, elev: 22, push: 0.12 }),
          act: (S, u, f) => { H.pile.visible = true; H.labTicket.p.visible = true; H.labTicket.draw({ t: "ONE TICKET", n: "500 CO.", small: true }); ticketBounce(H.labTicket.p, f, S.a);
            S.pop("question", tTicket4 - 2, 30, { x: 0.85, y: 1.35, z: -0.7, w: 0.3, h: 0.45, hold: true }); } },
        // 10 · You see, it's a coat check: push THROUGH the ticket into the coat-check room; the attendant behind the counter
        { set: "coat", beat: 5, trans: "zoom", light: "lamp", cam: CAM.fit([0, 1.4, -1.6], { w: 3.4, a0: -10, a1: 0, e0: 10, e1: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("attendant", { x: 0, z: -1.7, expr: "smile", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.3), look: 0 }); H.coatClock.time(7);
            S.pop("sparks", tCoat5 + 2, 16, { x: 0, y: 2.5, z: -3.2, w: 2.0, h: 0.7 }); } },
        // 11 · You hand over the coat: you at the counter, the coat travels to the rail, a ticket pops into your hand
        { set: "coat", beat: 6, light: "lamp", cam: CAM.fit([-0.2, 1.35, -0.6], { w: 2.6, a0: -22, a1: -12, elev: 4, push: 0.12 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tHand, tCoat6 + 6)); H.myCoat.visible = true; H.myCoat.position.set(E.lerp(-0.55, 0.0, k), E.lerp(0, 0.6, k), E.lerp(0.05, -2.4, k));
            S.actor("you", { x: -0.75, z: 0.1, expr: "smile", prop: "hold", look: 0.5 }); S.actor("attendant", { x: 0.2, z: -1.7, expr: "smile", prop: "hold", look: -0.3 });
            H.tk.p.visible = f >= tCoat6 + 4; if (H.tk.p.visible) { H.tk.p.position.set(-0.4, 1.25, -0.3); ticketBounce(H.tk.p, f, tCoat6 + 4); } H.tk.draw({ t: "TICKET", n: "No. 500" }); } },
        // 12 · and the ticket can change hands: insert, the ticket slides from your hand to Twitchy Ted's; arrows
        { set: "coat", word: [6, "ticket"], light: "lamp", steady: true, coc: 11, cam: CAM.fit([0, 1.3, 0.1], { w: 2.3, a0: 4, a1: -4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { S.actor("you", { x: -0.7, z: 0.1, expr: "grin", prop: "hold", look: 0.6 }); S.actor("ted", { x: 0.75, z: 0.1, expr: "laugh", prop: "hold", look: -0.6 });
            const k = E.ss(E.prog(f, tChange - 6, tChange + 14)); H.tk.p.visible = true; H.tk.p.position.set(E.lerp(-0.42, 0.45, k), 1.2 + 0.18 * Math.sin(k * Math.PI), 0.35); H.tk.p.scale.setScalar(1); H.tk.draw({ t: "TICKET", n: "No. 500" });
            S.pop("label", tChange - 2, 40, { x: 0.6, y: 2.05, z: 0.4, w: 0.95, h: 0.24, text: "TWITCHY TED", bg: RED, col: "#ffffff", hold: true }); } },
        // 13 · Commodity traders did it with warehouse receipts: whip to the warehouse, grain sacks, the clerk shows the receipt
        { set: "wh", beat: 7, trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0, 1.6, -1.8], { w: 4.6, a0: -14, a1: -4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.receipt.draw({ stocks: false }); S.actor("clerk", { x: -1.1, z: -1.1, expr: "grin", prop: "point", look: 0.5 });
            S.pop("label", tRec - 6, 50, { x: 0.2, y: 2.25, z: -1.0, w: 1.6, h: 0.3, text: "SELL THE RECEIPT", bg: CREAM, col: INK, hold: true }); } },
        // 14 · Nate's warehouse holds stocks: dissolve, the sacks become shelves of stock boxes; the receipt now reads 500 STOCKS
        { set: "wh", word: [7, "Nate's"], trans: "dissolve", light: "golden", cam: CAM.fit([0.2, 1.6, -1.6], { w: 4.2, a0: 8, a1: 2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.sacks.visible = false; H.stocks.visible = true; H.receipt.draw({ stocks: f >= tWh2 }); S.actor("nate", { x: 1.3, z: -1.0, expr: "laugh", prop: "up", look: -0.4 });
            S.pop("sparks", tStocks - 2, 16, { x: 0.2, y: 1.9, z: -1.0, w: 1.2, h: 0.6 }); } },
        // 15 · He pitches Jack Bogle: whip to Bogle's office, Nate presents the folder across the desk
        { set: "office", beat: 8, trans: "whip", dir: -1, light: "interior", cam: CAM.fit([0, 1.3, -1.0], { w: 3.0, a0: 16, a1: 6, elev: 8, push: 0.1 }),
          act: (S, u, f) => { S.actor("bogle", { x: 0, z: -1.85, expr: "smile", look: 0.4 }); S.actor("nate", { x: 0.95, z: -0.3, expr: "grin", prop: "hold", look: -0.5 }); } },
        // 16 · the index fund king: close on Bogle, a gold label and stars
        { set: "office", word: [8, "index"], light: "interior", coc: 10, cam: CAM.fit([0, 1.5, -1.85], { w: 1.6, a0: -8, a1: -2, elev: 2, push: 0.12 }),
          act: (S, u, f) => { S.actor("bogle", { x: 0, z: -1.85, expr: "smile_closed", look: 0 });
            S.pop("label", tKing - 10, 30, { x: 0, y: 2.35, z: -1.6, w: 1.3, h: 0.28, text: "INDEX FUND KING", bg: GOLD, col: INK, hold: true }); S.pop("stars", tKing, 20, { x: 0, y: 2.6, z: -1.6, w: 0.6, h: 0.3 }); } },
        // 17 · Bogle is polite, and firm: two-shot, Bogle smiles then turns firm; bubble
        { set: "office", beat: 9, light: "interior", cam: CAM.fit([0.4, 1.35, -1.0], { w: 2.6, a0: -18, a1: -10, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("bogle", { x: 0, z: -1.85, expr: f >= tFirm ? "stern" : "smile", prop: f >= tFirm ? "shrug" : undefined, look: 0.4 });
            S.actor("nate", { x: 0.95, z: -0.3, expr: f >= tFirm ? "nervous" : "smile", prop: "hold", look: -0.5 });
            S.say("Trading adds costs.", tPolite, 40, { x: 0.15, y: AH + 0.65, z: -1.6, w: 1.3, h: 0.5, tail: "left" }); } },
        // 18 · Trading all day just adds costs: whip to the coat check in fast-forward, the ticket zips back and forth, coins drop into FEES
        { set: "coat", word: [9, "Trading"], trans: "whip", dir: 1, light: (u) => K.mixLight(K.light("lamp"), K.light("night"), 0.5 + 0.5 * Math.sin(u * 12)), cam: CAM.fit([0.3, 1.25, -0.4], { w: 2.4, a0: 10, a1: 4, elev: 8, push: 0.1 }),
          act: (S, u, f) => { const t = (f - S.a) / 9; H.tk.p.visible = true; H.tk.p.scale.setScalar(1); H.tk.p.position.set(0.45 * Math.sin(t * Math.PI), 1.2 + 0.12 * Math.abs(Math.cos(t * Math.PI)), 0.35); H.tk.draw({ t: "TICKET", n: "No. 500" });
            S.actor("you", { x: -0.7, z: 0.1, expr: "nervous", prop: "hold", look: 0.6 }); S.actor("ted", { x: 0.75, z: 0.1, expr: "laugh", prop: "hold", look: -0.6 });
            S.actor("attendant", { x: 0.9, z: -1.7, expr: "grin", look: 0.2 }); H.coatClock.time(7 + (f - S.a) * 0.25);
            const n = Math.min(10, Math.floor((f - S.a) / 4.5)); H.jarCoins.forEach((c, i) => { c.visible = i < n; });
            S.pop("label", tCosts - 2, 30, { x: 1.3, y: 1.75, z: -0.8, w: 0.9, h: 0.28, text: "COSTS", bg: RED, col: "#ffffff", hold: true }); S.pop("coin", tAllDay, 20, { x: 1.3, y: 1.5, z: -0.8, w: 0.25, h: 0.25 }); } },
        // 19 · January, 1993: whip to the launch stage, the banner drops in
        { set: "launch", beat: 10, trans: "whip", dir: -1, light: K.backdrop("#23306a"), cam: CAM.fit([0, 2.6, -1.2], { h: 4.2, a0: -8, a1: 2, e0: -4, e1: 4, push: 0.08 }),
          act: (S, u, f) => { H.banner.position.y = 4.1 + 2 * (1 - E.back(E.prog(f, S.a, S.a + 12))); H.counter.draw({ n: 0 }); H.spider.position.y = 7; H.spy.p.position.y = 0.6; S.kick(S.a + 10, 0.06); } },
        // 20 · Nate, almost eighty: Nate steps onto the stage, beaming; ALMOST 80
        { set: "launch", word: [10, "Nate,"], light: K.backdrop("#23306a"), cam: CAM.fit([1.0, 1.4, 0.2], { w: 2.2, a0: 14, a1: 6, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.spider.position.y = 7; H.spy.p.position.y = 0.6; S.actor("nate", { x: 1.0, z: 0.3, expr: "laugh", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.35), look: 0 });
            S.pop("label", tAlmost, 40, { x: 1.0, y: 2.45, z: 0.4, w: 1.0, h: 0.3, text: "ALMOST 80", bg: GOLD, col: INK, hold: true }); } },
        // 21 · launches the Spider anyway: the giant SPY ticket rises from the pedestal, the spider drops down on its thread, confetti
        { set: "launch", word: [10, "launches"], trans: "whip", dir: 1, light: K.backdrop("#23306a"), cam: CAM.fit([-0.4, 1.9, -1.0], { w: 3.6, a0: -6, a1: 4, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.spy.p.position.y = E.lerp(0.6, 1.6, E.back(E.prog(f, tLaunch, tLaunch + 14))); H.spider.position.y = E.lerp(7, 2.4, E.back(E.prog(f, tSpider - 4, tSpider + 8)));
            S.actor("nate", { x: 1.2, z: 0.0, expr: "laugh", prop: "up", look: -0.4 }); S.pop("confetti", tSpider, 40, { x: 0, y: 2.8, z: -0.6, w: 3.4, h: 2.0, pop: false });
            S.pop("label", tSpider + 4, 40, { x: -1.7, y: 1.55, z: -0.5, w: 1.3, h: 0.28, text: "SPDR = SPIDER", bg: CREAM, col: INK, hold: true }); } },
        // 22 · Day one, about a million shares trade: the counter board rolls up to 1,000,000; Nate and you cheer
        { set: "launch", beat: 11, light: K.backdrop("#23306a"), cam: CAM.fit([0, 2.0, -1.4], { w: 3.4, a0: 6, a1: -2, e0: -6, e1: 0, push: 0.1 }),
          act: (S, u, f) => { H.spy.p.position.y = 1.6; H.spider.position.y = 2.4 + 0.08 * Math.sin(f * 0.2); const k = E.ss(E.prog(f, S.a + 4, tMillion + 6)); H.counter.draw({ n: Math.round(k * 1000) * 1000 });
            S.actor("nate", { x: 1.3, z: -0.3, expr: "laugh", prop: "fists", look: -0.3 }); S.actor("you", { x: -1.3, z: -0.3, expr: "laugh", prop: "up", look: 0.3 });
            S.say("A million!", tTrade11 - 4, 28, { x: 1.3, y: AH + 0.7, z: -0.2, w: 0.8, h: 0.36, tail: "left" }); } },
        // 23 · Today it's the most traded fund on Earth: whip to the stage in neon, a giant globe, the SPY ticket orbiting it; label
        { set: "launch", beat: 12, trans: "whip", dir: -1, light: "neon", cam: CAM.fit([0, 1.8, -1.2], { h: 4.6, a0: -8, a1: 6, e0: 2, e1: 6, push: 0.08 }),
          act: (S, u, f) => { H.banner.visible = false; H.counter.p.visible = false; H.spider.visible = false; H.globe.visible = true; H.globe.sph.rotation.y = (f - S.a) * 0.05;
            const a = (f - S.a) * 0.09; H.spy.p.position.set(1.1 * Math.sin(a), 1.9 + 0.2 * Math.sin(a * 2), -1.2 + 1.1 * Math.cos(a)); H.spy.p.rotation.y = a * 0.5; H.spy.p.scale.setScalar(0.7);
            S.pop("label", tMost - 2, 60, { x: 0, y: 3.2, z: -0.4, w: 2.3, h: 0.42, text: "MOST TRADED FUND ON EARTH", bg: GOLD, col: INK, hold: true }); S.pop("burst", tEarth, 16, { x: 0, y: 1.9, z: -0.6, w: 2.6, h: 1.6 }); } },
        // 24 · People trade it all day long: Ted's den, clicking frantically, day and night flicker past the windows, the clock spins
        { set: "den", beat: 13, trans: "whip", dir: 1, light: (u) => K.mixLight(K.light("office"), K.light("night"), 0.5 + 0.5 * Math.sin(u * 14)), cam: CAM.fit([0, 1.3, -1.4], { w: 2.6, a0: -10, a1: -2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.denClock.time(9 + (f - S.a) * 0.35); H.cap.position.y = 0.05 - ((f - S.a) % 6 < 3 ? 0.03 : 0); S.actor("ted", { x: 0, y: 0.05, z: -0.95, mode: "sit", expr: "laugh", prop: "fists", tilt: 5 * Math.sin(f * 0.9), look: 0 });
            H.scr.forEach((s, i) => s.draw({ t: 1, curve: (x) => 0.5 + 0.35 * Math.sin(x * (9 + i * 4) + (f - S.a) * 0.3), ck: f })); } },
        // 25 · exactly like Bogle said they would: dissolve to Bogle at his desk, a knowing smile, finger up
        { set: "office", word: [13, "exactly"], trans: "dissolve", light: "lamp", coc: 10, cam: CAM.fit([0, 1.5, -1.85], { w: 1.6, a0: 6, a1: 0, elev: 2, push: 0.1 }),
          act: (S, u, f) => { S.actor("bogle", { x: 0, z: -1.85, expr: "smile_closed", prop: "point", look: 0.2 }); } },
        // 26 · would.: SMASH back to Ted, he slams the big red TRADE button, tickets explode out of the desk; TRADE!
        { set: "den", word: [13, "would."], lead: 8, trans: "smash", light: "danger", cam: CAM.fit([0.2, 1.2, -1.2], { w: 2.0, a0: 12, a1: 6, elev: 10, push: 0.1 }),
          act: (S, u, f) => { H.cap.position.y = f >= tWould ? 0.01 : 0.05; S.actor("ted", { x: 0, y: 0.05, z: -0.95, mode: "sit", expr: f >= tWould ? "shock" : "laugh", prop: "fists", look: 0.2 });
            H.pileT.forEach((p, i) => { const t = Math.max(0, f - tWould) / 30; p.visible = f >= tWould; const a = i * 2.4; p.position.set(0.55 + Math.cos(a) * 1.6 * t, 0.95 + 3.2 * t - 4.5 * t * t + 0.5, -1.3 + Math.sin(a) * 0.9 * t); p.rotation.z = a + t * 6; });
            S.kick(tWould, 0.25); S.pop("impact", tWould, 30, { x: 0.3, y: 2.0, z: -1.0, w: 1.4, h: 0.5, text: "TRADE!" }); S.pop("burst", tWould, 14, { x: 0.55, y: 1.1, z: -1.2, w: 1.6, h: 1.0 }); } },
        // 27 · Follow…: calm golden lab, you face us, pleased, pointing up at the follow card, framed low
        { set: "lab", word: [14, "Follow."], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.4, 2.25, 0.6], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.chalk.draw({ k: 0 }); S.actor("you", { x: 0.4, z: 0.8, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
