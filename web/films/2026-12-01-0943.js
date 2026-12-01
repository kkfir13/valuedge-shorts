// "The Auditor's Snowball" — Anne Scheiber (1893–1995). TIME (Epperson, Dec 18 1995), AP/Seattle Times (Dec 4 1995), J. Weekly
// (Dec 8 1995), Detroit Jewish News (Jan 19 1996), Motley Fool/Nasdaq: an IRS auditor who was never promoted and never earned more
// than $4,000 a year; auditing returns showed her that big estates were built on common stocks; she retired during World War II
// with $5,000, bought blue chips (Coca-Cola, Schering-Plough / Bristol-Myers, Paramount), wore the same black coat and hat, lived in
// a small Manhattan studio with peeling paint, reinvested dividends, rarely sold, and died in January 1995 aged 101 worth $22 million.
// Mr. Pruitt (the boss) and the clerks are invented illustrations.
// Worlds: a 1940s audit hall (mint walls, rows of desks with green lamps, towers of returns, PROMOTIONS board, a giant rubber stamp);
// Anne's tiny studio (peeling plaster, narrow bed, dusty bookcase, coat hook, shoebox of share certificates, telephone); a snowy
// 1940s "company row" (soda bottling works, drug maker, movie studio with a bulb marquee); a snowy hill (metaphor: a snowball that
// grows as it rolls, grabbing coins); and an orange "dividend press" stage (certificates drop coins that turn into more certificates).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const PI = Math.PI;
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#c8392f", GREEN = "#2f7a4a", CREAM = "#f4ecd8", MINT = "#8ab8a0", NAVY = "#1f3a6a";
  const ORANGE = K.backdrop("#e0793a");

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

  // PROMOTIONS board: three men ticked, A. SCHEIBER with a dash; q.never writes NEVER in red
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#2a3a30"; c.fillRect(0, 0, w, h); c.strokeStyle = "#a8783a"; c.lineWidth = 22; c.strokeRect(11, 11, w - 22, h - 22);
    center(c, "PROMOTIONS", w / 2, h * 0.15, Math.round(h * 0.12), GOLD, "Arial Black");
    const rows = [["R. HALE", "✓"], ["T. DUNN", "✓"], ["W. ROSS", "✓"], ["A. SCHEIBER", q.never ? "NEVER" : "—"]];
    rows.forEach(([n, m], i) => { const y = h * (0.34 + i * 0.165), hot = i === 3 && q.hi; if (hot) { c.fillStyle = "rgba(242,193,78,0.35)"; c.fillRect(w * 0.06, y - h * 0.07, w * 0.88, h * 0.14); }
      center(c, n, w * 0.1, y, Math.round(h * 0.1), "#f4efe2", "Arial", "left"); center(c, m, w * 0.86, y, Math.round(h * 0.1), m === "✓" ? "#7ad08a" : m === "NEVER" ? "#ff6a5a" : "#f4efe2", "Arial Black"); }); };
  // a tax return on the desk: header, a few small lines, then STOCKS lines highlighted progressively (q.k 0..1); q.stamp adds the red stamp
  const returnPaint = (c, w, h, q) => { c.fillStyle = "#f8f4e6"; c.fillRect(0, 0, w, h); c.fillStyle = "#c8d8c0"; c.fillRect(0, 0, w, h * 0.13);
    center(c, "ESTATE TAX RETURN", w / 2, h * 0.065, Math.round(h * 0.06), INK, "Arial Black");
    const rows = [["Salary", "small"], ["House", "some"], ["STOCKS", "$$$$$$"], ["Savings", "a little"], ["STOCKS", "$$$$$$$$"]];
    rows.forEach(([a, b], i) => { const y = h * (0.24 + i * 0.13), hot = a === "STOCKS" && (q.k ?? 0) > (i === 2 ? 0.2 : 0.6);
      if (hot) { c.fillStyle = "rgba(255,214,74,0.85)"; c.fillRect(w * 0.05, y - h * 0.05, w * 0.9, h * 0.1); }
      center(c, a, w * 0.08, y, Math.round(h * 0.06), INK, "Arial", "left"); center(c, b, w * 0.92, y, Math.round(h * 0.06), hot ? GREEN : "#5a5a5a", "Arial Black", "right");
      c.strokeStyle = "#b8b0a0"; c.lineWidth = 3; c.beginPath(); c.moveTo(w * 0.05, y + h * 0.055); c.lineTo(w * 0.95, y + h * 0.055); c.stroke(); });
    if (q.stamp) { c.save(); c.translate(w * 0.52, h * 0.86); c.rotate(-0.12); c.strokeStyle = RED; c.lineWidth = 18; c.strokeRect(-w * 0.36, -h * 0.075, w * 0.72, h * 0.15);
      center(c, "STOCKS", 0, 0, Math.round(h * 0.11), RED, "Arial Black"); c.restore(); } };
  // the snowball label: $5,000 growing to $22 MILLION
  const ballPaint = (c, w, h, q) => { c.clearRect(0, 0, w, h); c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h); const t = q.t ?? "$5,000"; let fs = Math.round(h * 0.56); c.font = `bold ${fs}px Arial Black`; const mw = c.measureText(t).width; if (mw > w * 0.9) fs = Math.floor((fs * w * 0.9) / mw); center(c, t, w / 2, h * 0.54, fs, GREEN, "Arial Black"); };

  return {
    cast: {
      anne: { jacket: "#1d1b22", pants: "#1d1b22", boots: "#141218", dress: "#1d1b22", hat: "bowler", capColor: "#1d1b22", skin: "#f2d0b4", buttons: "#5a5a60" },
      anneW: { jacket: "#4a5a7a", pants: "#3a3f52", boots: "#2a1a14", dress: "#4a5a7a", hat: "hair", hair: "#5a3a28", skin: "#f2d0b4", buttons: CREAM },
      pruitt: { jacket: "#6a5a48", pants: "#4a4038", boots: "#2a1a14", hat: "hair", hair: "#9a9a9a", skin: "#f0c09a", moustache: "#7a7a7a", buttons: GOLD, build: "stout" },
      clerk1: { jacket: "#e8e2d2", pants: "#4a4a52", boots: "#1a1a1e", hat: "cap", cap: "#3a8a5a", skin: "#e8b890" },
      clerk2: { jacket: "#d8d2c2", pants: "#3a3a40", boots: "#1a1a1e", hat: "cap", cap: "#3a8a5a", skin: "#c89068", moustache: "#2a1a10" },
    },
    sets: {
      // the 1940s audit hall
      irs: (B) => {
        B.set.room({ style: "office", w: 10, d: 8, h: 3.6, door: false, wall: "wallpaper:" + MINT, floor: "tiles:#d8d0bc:#5a6a5a", windows: [3.6] });
        B.plate(4.6, 0.5, tt(B, "INTERNAL REVENUE · AUDIT DIVISION", CREAM, NAVY, 4.6, 0.5), 0.8, 3.0, -3.97, { d: 0.03, edge: NAVY });
        H.board = live(B, 2.0, 1.5, -2.9, 1.85, -3.95, boardPaint, { frame: "#a8783a", init: {} });
        H.clock = B.prop.clock({ x: 2.2, y: 2.4, z: -3.95, r: 0.32 });
        for (let i = 0; i < 4; i++) B.box(0.7, 1.4, 0.6, "metal:#7a8a7a", 2.8 + i * 0.72, 0, -3.6); // filing cabinets
        for (const [x, z] of [[-2.6, -1.9], [2.8, -1.9], [-2.6, 0.4], [2.8, 0.4]]) { B.prop.desk({ x, z, w: 1.6, col: "floor:#8a6a48" }); B.prop.lamp({ kind: "desk", x: x + 0.5, y: 0.81, z: z - 0.2, glow: "#bfe8a0" });
          for (let k = 0; k < 7; k++) B.box(0.42, 0.04, 0.3, k % 2 ? "#f4efe2" : "#e8e0c8", x - 0.4, 0.81 + k * 0.045, z); }
        // Anne's desk, front and centre, with a tower of returns and the live return on top
        B.prop.desk({ x: 0.3, z: -0.9, w: 1.8, col: "floor:#8a6a48" }); B.prop.lamp({ kind: "desk", x: 0.95, y: 0.81, z: -1.1, glow: "#bfe8a0", intensity: 5 });
        H.tower = []; for (let k = 0; k < 14; k++) H.tower.push(B.dyn(B.box(0.42, 0.045, 0.3, k % 2 ? "#f4efe2" : "#e8e0c8", -0.35, 0.81 + k * 0.05, -0.85)));
        H.paper = live(B, 0.62, 0.8, 0.35, 0.83, -0.8, returnPaint, { frame: "#b8b0a0", init: {}, rx: -PI / 2 });
        H.flyer = B.dyn(B.box(0.42, 0.05, 0.3, "#fff8e0", -0.35, 2.6, 1.2));
        H.cash = B.dyn(B.grp(-0.15, 0.81, -0.6, 0, 1)); B.box(0.3, 0.04, 0.16, "#e8d8b0", 0, 0, 0, { in: H.cash }); B.plate(0.22, 0.1, tt(B, "PAY", "#e8d8b0", INK, 0.22, 0.1), 0, 0.045, 0, { in: H.cash, d: 0.005, rx: -PI / 2 }); H.cash.visible = false;
        // the giant rubber stamp over Anne's desk (payoff)
        H.stamp = B.dyn(B.grp(0.35, 3.0, -0.8, 0, 1)); B.box(0.6, 0.16, 0.5, RED, 0, 0, 0, { in: H.stamp }); B.box(0.5, 0.2, 0.4, "#5a3a24", 0, 0.16, 0, { in: H.stamp }); B.cyl(0.07, 0.07, 0.5, "#5a3a24", 0, 0.36, 0, { in: H.stamp, seg: 12 }); B.ball(0.16, "#5a3a24", 0, 0.9, 0, { in: H.stamp }); H.stamp.visible = false;
        B.prop.plant({ x: -4.2, z: -3.3 }); B.prop.lamp({ kind: "hang", x: 0, y: 3.6, z: -1.2, col: "#2a4a3a", cord: 1.0 });
        B.lamp(0, 3.0, 1.8, "#f4fff0", 3.2, 10);
      },
      // Anne's tiny studio: peeling plaster, a narrow bed, a dusty bookcase, a coat hook, a shoebox of certificates, a telephone
      flat: (B) => {
        B.set.room({ style: "home", w: 5.4, d: 4.6, h: 3.0, door: false, wall: "plaster:#c8bc98", floor: "floor:#7a5a3e", windows: [1.5] });
        for (const [x, y, w, h] of [[-1.9, 2.3, 0.7, 0.4], [-0.6, 2.6, 0.5, 0.3], [0.4, 1.0, 0.45, 0.6], [2.2, 2.0, 0.6, 0.35], [-2.3, 1.2, 0.4, 0.5]]) B.plate(w, h, "plaster:#9a8a68", x, y, -2.27, { d: 0.01 });
        B.box(0.9, 0.45, 2.0, "#7a5a3e", -2.1, 0, -1.2); B.box(0.86, 0.12, 1.9, "#d8ccb4", -2.1, 0.45, -1.2); B.box(0.86, 0.18, 0.3, "#f4efe2", -2.1, 0.57, -2.0); // bed
        B.prop.shelf({ x: 2.2, z: -2.05, w: 1.1, h: 2.0 }); B.prop.chair({ x: 0.9, z: -0.9, ry: 0.4, col: "#6a4a3a" });
        B.prop.table({ x: 0.1, z: -1.5, w: 1.0, d: 0.7, h: 0.75, col: "#8a6a48" });
        H.phone = B.prop.phone({ x: 0.45, y: 0.75, z: -1.6 });
        H.box = B.dyn(B.grp(-0.15, 0.75, -1.45, 0.1, 1)); B.box(0.5, 0.18, 0.32, "#c8a878", 0, 0, 0, { in: H.box });
        H.certs = []; for (let i = 0; i < 6; i++) { const c = B.dyn(B.plate(0.34, 0.22, tt(B, ["SHARES", "STOCK", "SHARES"][i % 3], "#f4ecd0", GREEN, 0.34, 0.22), -0.12 + i * 0.02, 0.2 + i * 0.012, 0, { in: H.box, d: 0.005, rx: -1.2 })); H.certs.push(c); }
        H.money = B.prop.cash({ x: 0.15, y: 0.75, z: -1.3, n: 4 });
        B.box(0.08, 0.08, 0.08, "#5a3a24", -0.9, 1.75, -2.25); B.box(0.5, 1.0, 0.12, "#1d1b22", -0.9, 0.75, -2.2); B.cyl(0.2, 0.2, 0.12, "#1d1b22", -0.9, 1.78, -2.18, { seg: 16 }); // coat + hat on the hook
        B.prop.rug({ x: 0.2, z: -0.4, w: 2.0, d: 1.3, col: "#6a3a3a" }); B.prop.lamp({ kind: "floor", x: 1.6, z: -1.6, glow: "#ffd9a0" });
        B.lamp(0, 2.6, 1.2, "#ffe6c0", 2.6, 8);
      },
      // a snowy 1940s company row: soda bottling works, a drug maker, a movie studio with a bulb marquee
      row: (B) => {
        B.set.landscape({ kind: "snow", count: 8, clear: 18, seed: 9 });
        B.box(40, 0.03, 4, "concrete:#c8c4bc", 0, 0, -1.6);
        B.facade({ style: "brick", w: 6, x: -6.6, z: -4, sign: "", seed: 3 }); B.facade({ style: "shop", w: 6, x: 0, z: -4, sign: "", seed: 7 }); B.facade({ style: "brick", w: 6, x: 6.6, z: -4, sign: "", seed: 11 });
        B.plate(4.4, 0.8, tt(B, "SODA BOTTLING CO.", "#d23a3a", "#ffffff", 4.4, 0.8), -6.6, 3.0, -3.9, { d: 0.05, edge: "#ffffff" });
        B.plate(4.4, 0.8, tt(B, "DRUG MAKER · LABS", "#ffffff", "#2f6a9a", 4.4, 0.8), 0, 3.0, -3.9, { d: 0.05, edge: "#2f6a9a" });
        B.prop.bulbSign({ x: 6.6, y: 2.6, z: -3.85, w: 4.4, h: 0.9, text: "MOVIE STUDIO", bg: "#2a1a2a", fg: "#ffd84a" });
        H.bottle = B.dyn(B.grp(-5.2, 0, -2.6, 0, 1)); B.cyl(0.22, 0.26, 1.0, "#5ab07a", 0, 0, 0, { in: H.bottle, seg: 16 }); B.cyl(0.1, 0.2, 0.4, "#5ab07a", 0, 1.0, 0, { in: H.bottle, seg: 16 }); B.cyl(0.11, 0.11, 0.08, RED, 0, 1.4, 0, { in: H.bottle, seg: 16 });
        H.pill = B.dyn(B.grp(1.4, 0, -2.6, 0, 1)); B.cyl(0.3, 0.3, 0.8, "#f4efe2", 0, 0, 0, { in: H.pill, seg: 16 }); B.cyl(0.32, 0.32, 0.22, "#2f6a9a", 0, 0.8, 0, { in: H.pill, seg: 16 });
        H.reel = B.dyn(B.grp(5.2, 1.0, -2.6, 0, 1)); B.cyl(0.6, 0.6, 0.12, "#3a3a40", 0, 0, 0, { in: H.reel, seg: 24, rx: PI / 2 }); for (let i = 0; i < 5; i++) B.ball(0.12, "#c8ccd4", Math.cos(i * 1.256) * 0.35, Math.sin(i * 1.256) * 0.35, 0.08, { in: H.reel });
        B.box(0.12, 1.0, 0.12, "#3a3a40", 5.2, 0, -2.6);
        for (const x of [-3.3, 3.3, 10]) B.prop.lampPost({ x, z: -1.0 }); B.prop.bench({ x: 9.6, z: -1.6 });
        B.box(40, 0.25, 0.6, "snow", 0, 0, -0.1); // snowbank along the kerb
      },
      // snowy hill (metaphor): a long slope descending to +x; the snowball rolls down it
      hill: (B) => {
        B.set.landscape({ kind: "snow", count: 30, clear: 36, seed: 13 });
        const slope = B.grp(0, 0, 0, 0, 1); slope.rotation.z = -0.22; B.box(46, 1.0, 14, "snow", 0, -1.0, 0, { in: slope });
        H.ball = B.dyn(B.grp(0, 0, 0, 0, 1)); B.ball(1, "snow", 0, 0, 0, { in: H.ball, seg: 28 });
        H.studs = []; for (let i = 0; i < 12; i++) { const a = i * 2.4, b = (i * 1.3) % PI - PI / 2, s = B.dyn(B.grp(Math.cos(a) * Math.cos(b) * 0.97, Math.sin(b) * 0.97, Math.sin(a) * Math.cos(b) * 0.97, 0, 1));
          B.cyl(0.13, 0.13, 0.04, GOLD, 0, 0, 0, { in: s, seg: 14 }); s.lookAt(0, 0, 0); s.rotateX(PI / 2); H.ball.add(s); H.studs.push(s); }
        H.tag = live(B, 1.5, 0.5, 0, 0, 0, ballPaint, { frame: GREEN, init: {} });
        for (let i = 0; i < 9; i++) B.cyl(0.14, 0.14, 0.04, GOLD, -12 + i * 1.5, -(-12 + i * 1.5) * Math.tan(0.22) + 0.02, 1.2 - (i % 3) * 0.9, { seg: 14 });
        B.prop.tree({ x: -14, z: -4.5, kind: "pine" }); B.prop.tree({ x: -9, z: -5.5, kind: "pine" }); B.prop.tree({ x: -4, z: -6, kind: "pine" }); B.prop.fence({ x: 4, z: -3, len: 6 });
      },
      // the dividend press (metaphor): a stack of certificates on a pedestal; coins drop out and come back as more certificates
      press: (B) => {
        B.set.stage({ floor: "#5a2a1a", back: "#e0793a" });
        B.prop.pedestal({ x: 0, z: -1.2, r: 1.3, h: 0.5, col: CREAM, trim: GOLD });
        H.stack = []; for (let i = 0; i < 18; i++) { const s = B.dyn(B.grp(0, 0.5 + i * 0.12, -1.2, (i % 3 - 1) * 0.06, 1)); B.box(1.5, 0.1, 1.0, i % 2 ? "#f4ecd0" : "#e8dcb8", 0, 0, 0, { in: s }); B.box(1.3, 0.11, 0.82, "#3a8a5a", 0, 0, 0, { in: s }); B.box(1.2, 0.115, 0.72, i % 2 ? "#f4ecd0" : "#e8dcb8", 0, 0, 0, { in: s }); H.stack.push(s); }
        B.plate(1.6, 0.42, tt(B, "MORE SHARES", "#f4ecd0", GREEN, 1.6, 0.42), 0, 0.12, 0.12, { d: 0.02, edge: GREEN });
        H.pile = B.prop.coinStack({ x: 2.3, z: -0.4, r: 0.32, n: 12 });
        B.plate(1.3, 0.4, tt(B, "DIVIDENDS", GOLD, INK, 1.3, 0.4), 2.3, 0.05, 0.1, { d: 0.02, edge: INK });
        B.lamp(0, 5, 3, "#fff0e0", 6, 18);
      },
    },
    shots: (() => {
      const tReturns = W(0, "returns,"), tNever = W(0, "never"), tPromoted = W(0, "promoted."), tAnne = W(1, "Anne"), tFour = W(1, "four"), tYear = W(1, "year.");
      const tSecret = W(2, "secret:"), tStocks = W(2, "stocks."), tWar = W(3, "War"), tRetired = W(3, "retired"), tFive = W(3, "five"), tShares = W(3, "shares.");
      const tSoda = W(4, "soda"), tDrug = W(4, "drug"), tMovie = W(4, "movie"), tNothing = W(5, "nothing."), tCoat = W(6, "coat,"), tHat = W(6, "hat,"), tTiny = W(6, "tiny");
      const tMillions = W(7, "millions?"), tSnowball = W(8, "snowball"), tDown = W(8, "downhill."), tGrabs = W(8, "grabs."), tDividend = W(9, "dividend"), tPaid = W(9, "paid"), tDividends = W(9, "dividends.");
      const tRarely = W(10, "rarely"), tSold = W(10, "sold."), tFifty = W(10, "fifty"), tRoll = W(10, "roll."), tOne = W(11, "one,"), tTwenty = W(11, "twenty-two"), tDollars = W(11, "dollars.");
      const tNeverP = W(12, "never"), tHer = W(12, "her."), tShowed = W(12, "showed"), tAnswer = W(12, "answer.");
      const anneDesk = (S, o = {}) => S.actor("anneW", { x: 0.3, z: -1.55, look: 0, ...o });
      const tower = (n) => H.tower.forEach((b, k) => { b.visible = k < n; });
      // snowball position on the slope: x from -15 to 1.5, radius grows
      const slopeY = (x) => -x * Math.tan(0.22);
      const ballAt = (k, r0 = 0.35, r1 = 2.6) => { const x = E.lerp(-15, 1.5, k), r = E.lerp(r0, r1, k ** 1.4); H.ball.position.set(x, Math.max(0, slopeY(x)) + r, 0.4); H.ball.scale.setScalar(r); H.ball.rotation.z = -(x + 15) / Math.max(0.4, r) * 0.9;
        H.studs.forEach((s, i) => { s.visible = k > 0.15 + i * 0.06; }); H.tag.p.position.set(x, Math.max(0, slopeY(x)) + 2 * r + 0.45, 0.4 + 0.2); return { x, r }; };
      const pressStack = (n) => H.stack.forEach((s, i) => { s.visible = i < n; });
      return [
        // 0 · frame 0: a fresh return flies in and slaps onto the tower; the camera rides down to Anne reading under the green lamp
        { set: "irs", f: 0, light: "office", steady: true, cam: CAM.move({ p: [-0.4, 2.6, 2.8], t: [-0.3, 1.6, -0.8], fov: 46 }, { p: [0.2, 1.55, 2.5], t: [0.2, 1.25, -1.0], fov: 42 }, "ss"),
          act: (S, u, f) => { tower(13); const k = E.ss(E.prog(f, 0, 18)); H.flyer.position.set(-0.35, E.lerp(2.6, 1.46, k), E.lerp(1.2, -0.85, k)); H.flyer.rotation.y = 3 * (1 - k); H.paper.draw({});
            anneDesk(S, { expr: f < 20 ? "nervous" : "neutral", prop: "paper" }); S.kick(18, 0.08); S.pop("puff", 18, 16, { x: -0.35, y: 1.5, z: -0.7, w: 0.8, h: 0.3 });
            S.pop("label", tReturns - 6, 36, { x: -0.6, y: 2.3, z: -0.6, w: 1.4, h: 0.38, text: "TAX RETURNS", bg: "#ffffff", col: INK }); } },
        // 1 · and she never got promoted.: whip to the PROMOTIONS board — three ticks, her dash; the boss: "Maybe next year."
        { set: "irs", word: [0, "and"], lead: 3, trans: "whip", dir: -1, light: "office", cam: CAM.fit([-2.6, 1.75, -3.2], { w: 3.0, a0: 12, a1: 6, elev: 2, push: 0.08 }),
          act: (S, u, f) => { tower(14); H.board.draw({ hi: f >= tNever }); S.actor("pruitt", { x: -1.75, z: -3.1, expr: "grin", prop: "point", look: -0.5 });
            S.say("Maybe next year.", tNever - 2, 40, { x: -2.3, y: 2.75, z: -2.8, w: 1.4, h: 0.4, tail: "right" }); S.pop("label", tPromoted - 2, 26, { x: -3.3, y: 1.1, z: -3.3, w: 1.2, h: 0.3, text: "NOT PROMOTED", bg: RED, col: "#ffffff" }); } },
        // 2 · Meet Anne Scheiber, a tax auditor: dissolve — Anne at her desk, pen up; name tag pops
        { set: "irs", word: [1, "Meet"], lead: 3, trans: "dissolve", light: "office", cam: CAM.fit([0.3, 1.35, -1.2], { w: 2.4, a0: -14, a1: -8, elev: 4, push: 0.08 }),
          act: (S, u, f) => { tower(14); H.paper.draw({}); anneDesk(S, { expr: "smile", prop: "paper" });
            S.pop("label", tAnne - 2, 50, { x: 0.3, y: AH + 0.85, z: -1.3, w: 1.5, h: 0.38, text: "ANNE SCHEIBER", bg: GOLD, col: INK }); S.pop("label", W(1, "auditor") - 2, 30, { x: 0.3, y: AH + 0.4, z: -1.2, w: 1.0, h: 0.3, text: "IRS AUDITOR", bg: "#ffffff", col: INK }); } },
        // 3 · earning at most four thousand a year.: insert — a thin pay envelope on the desk; $4,000 MAX
        { set: "irs", word: [1, "earning"], lead: 3, steady: true, coc: 11, light: "office", cam: CAM.fit([-0.1, 0.95, -0.6], { w: 1.2, a0: 12, a1: 6, e0: 34, e1: 30, push: 0.1 }),
          act: (S, u, f) => { tower(14); H.cash.visible = true; S.pop("label", tFour - 3, 40, { x: -0.1, y: 1.35, z: -0.5, w: 1.1, h: 0.3, text: "MAX $4,000 / YEAR", bg: "#ffffff", col: INK }); S.pop("coin", tYear - 2, 18, { x: 0.15, y: 1.0, z: -0.5, w: 0.12, h: 0.12, rise: 0.3 }); } },
        // 4 · Every return told her one: Anne leafing through returns; pages flutter up
        { set: "irs", word: [2, "Every"], lead: 3, trans: "whip", dir: 1, light: "office", cam: CAM.fit([0.1, 1.25, -1.1], { w: 2.0, a0: 16, a1: 10, elev: 6, push: 0.1 }),
          act: (S, u, f) => { tower(Math.max(4, 14 - Math.floor((f - S.a) / 5))); H.paper.draw({}); anneDesk(S, { expr: "neutral", prop: "paper", look: -0.3 });
            for (let i = 0; i < 4; i++) S.pop("page", S.a + 4 + i * 7, 22, { x: -0.3 + i * 0.12, y: 1.3, z: -0.8, w: 0.28, h: 0.28, rise: 0.5 }); } },
        // 5 · secret: big fortunes were built on stocks.: insert on the return — the STOCKS lines light up
        { set: "irs", word: [2, "secret:"], lead: 3, steady: true, coc: 12, light: "office", cam: CAM.fit([0.35, 0.84, -0.8], { w: 0.95, a0: 0, a1: 2, e0: 70, e1: 66, push: 0.08 }),
          act: (S, u, f) => { tower(4); H.paper.draw({ k: Math.round(10 * E.ss(E.prog(f, W(2, "fortunes") - 4, W(2, "built")))) / 10 });
            S.pop("label", W(2, "big") - 2, 34, { x: 0.35, y: 1.15, z: -1.0, w: 0.9, h: 0.22, text: "BIG FORTUNES", bg: GOLD, col: INK }); } },
        // 6 · ...on stocks.: Anne's face — a bulb pops above her head: STOCKS!
        { set: "irs", word: [2, "built"], lead: 3, steady: true, coc: 10, light: "office", cam: CAM.fit([0.3, 1.55, -1.5], { w: 1.3, a0: -8, a1: -4, elev: 2, push: 0.1 }),
          act: (S, u, f) => { tower(4); anneDesk(S, { expr: f >= tStocks ? "grin" : "neutral", prop: "point", look: 0.2 }); S.kick(tStocks, 0.1);
            S.pop("bulb", tStocks - 3, 34, { x: 0.3, y: AH + 0.75, z: -1.4, w: 0.4, h: 0.5 }); S.pop("impact", tStocks, 30, { x: 0.3, y: 0.95, z: -0.9, w: 0.95, h: 0.38, text: "STOCKS!" }); } },
        // 7 · In World War Two, she retired: flash (time jump) — Anne in her black coat and hat walks out past the board
        { set: "irs", word: [3, "In"], lead: 2, trans: "flash", light: "golden", cam: CAM.fit([-0.6, 1.3, -1.6], { w: 3.6, a0: -6, a1: 2, elev: 4, push: 0.05 }),
          act: (S, u, f) => { tower(14); H.board.draw({}); const k = E.ss(E.prog(f, tRetired - 10, tRetired + 30)); S.actor("anne", { x: E.lerp(0.6, -1.4, k), z: -1.9, side: k > 0 && k < 1, flip: true, mode: k > 0 && k < 1 ? "march" : "stand", phase: f * 0.06, expr: "smile", look: -0.3 });
            S.pop("label", tWar - 4, 40, { x: -0.6, y: 2.75, z: -1.6, w: 1.6, h: 0.38, text: "WORLD WAR II", bg: "#ffffff", col: INK }); S.pop("label", tRetired - 2, 32, { x: -0.6, y: 2.3, z: -1.5, w: 1.1, h: 0.34, text: "RETIRED", bg: GOLD, col: INK }); } },
        // 8 · with five thousand dollars: whip to her studio — the savings on the table; $5,000
        { set: "flat", word: [3, "with"], lead: 3, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.1, 1.15, -1.4], { w: 2.0, a0: -10, a1: -4, elev: 8, push: 0.1 }),
          act: (S, u, f) => { S.actor("anne", { x: 0.0, z: -2.0, expr: "grin", prop: "hold", look: 0.2 }); S.pop("impact", tFive, 34, { x: 0.5, y: 2.2, z: -1.6, w: 0.9, h: 0.38, text: "$5,000" }); } },
        // 9 · and bought shares.: insert — certificates flick up out of the shoebox
        { set: "flat", word: [3, "bought"], lead: 2, steady: true, coc: 11, light: "interior", cam: CAM.fit([-0.15, 0.95, -1.4], { w: 1.0, a0: 8, a1: 3, e0: 32, e1: 28, push: 0.1 }),
          act: (S, u, f) => { H.money.visible = false; H.certs.forEach((c, i) => { const k = E.back(E.prog(f, S.a + i * 3, S.a + i * 3 + 8)); c.position.y = 0.2 + i * 0.012 + 0.08 * k; });
            S.pop("sparks", tShares, 18, { x: -0.15, y: 1.05, z: -1.35, w: 0.6, h: 0.3, col: GOLD }); S.pop("label", tShares - 2, 24, { x: -0.15, y: 1.42, z: -1.3, w: 0.6, h: 0.18, text: "SHARES", bg: "#ffffff", col: GREEN }); } },
        // 10 · A soda company,: whip to the snowy company row — the soda works; a giant bottle hops
        { set: "row", word: [4, "A"], lead: 3, trans: "whip", dir: -1, light: "cold", snow: 0.6, cam: CAM.fit([-6.0, 2.2, -2.8], { w: 4.6, a0: -8, a1: -3, elev: 4, push: 0.06 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tSoda - 4, tSoda + 6)); H.bottle.position.y = 0.4 * Math.sin(k * PI); S.pop("label", tSoda - 2, 26, { x: -6.6, y: 3.9, z: -3.5, w: 1.0, h: 0.4, text: "SODA", bg: "#ffffff", col: RED }); } },
        // 11 · a drug maker,: whip along the row — the drug maker; a pill bottle pops its cap
        { set: "row", word: [4, "drug"], lead: 3, trans: "whip", dir: 1, light: "cold", snow: 0.6, cam: CAM.fit([0.6, 2.2, -2.8], { w: 4.6, a0: -6, a1: -2, elev: 4, push: 0.06 }),
          act: (S, u, f) => { S.pop("sparks", tDrug + 4, 18, { x: 1.4, y: 1.3, z: -2.4, w: 0.8, h: 0.4, col: "#9ad8ff" }); S.pop("label", tDrug - 2, 26, { x: 0, y: 3.9, z: -3.5, w: 1.6, h: 0.4, text: "MEDICINE", bg: "#ffffff", col: "#2f6a9a" }); } },
        // 12 · a movie studio.: whip — the marquee lights blink; Anne in front holding a certificate; stars
        { set: "row", word: [4, "a", 2], lead: 2, trans: "whip", dir: 1, light: "dusk", snow: 0.5, cam: CAM.fit([6.2, 2.0, -2.3], { w: 4.2, a0: -10, a1: -4, elev: 4, push: 0.07 }),
          act: (S, u, f) => { H.reel.rotation.z = -f * 0.15; S.actor("anne", { x: 6.9, z: -1.6, expr: "laugh", prop: "paper", look: -0.4 }); S.pop("stars", tMovie, 26, { x: 6.6, y: 3.4, z: -3.4, w: 2.6, h: 0.8 }); } },
        // 13 · Then she did almost nothing.: dissolve to the studio — Anne in the chair; the clock spins (time passes); zzz
        { set: "flat", word: [5, "Then"], lead: 3, trans: "dissolve", light: "lamp", cam: CAM.fit([0.8, 1.2, -1.0], { w: 2.6, a0: 18, a1: 12, elev: 6, push: 0.06 }),
          act: (S, u, f) => { S.actor("anne", { x: 0.9, z: -0.9, mode: "sit", expr: "smile_closed", look: -0.3, headTilt: 0.1 }); S.pop("zz", W(5, "almost") - 2, 32, { x: 1.3, y: 1.7, z: -0.8, w: 0.4, h: 0.4 });
            S.pop("label", tNothing - 4, 26, { x: 0.6, y: 2.25, z: -1.2, w: 1.5, h: 0.34, text: "ALMOST NOTHING", bg: "#ffffff", col: INK }); } },
        // 14 · Same black coat,: whip to the snowy row — Anne walks past in her black coat; label
        { set: "row", word: [6, "Same"], lead: 3, trans: "whip", dir: -1, light: "cold", snow: 0.8, cam: CAM.fit([1.8, 1.15, -0.9], { w: 3.0, a0: -6, a1: 0, elev: 4, push: 0.06 }),
          act: (S, u, f) => { const k = E.prog(f, S.a, S.a + 40); S.actor("anne", { x: E.lerp(0.8, 2.4, k), z: -1.3, side: true, mode: "march", phase: f * 0.06, expr: "neutral" });
            S.pop("label", tCoat - 4, 30, { x: 1.8, y: 2.3, z: -1.1, w: 1.4, h: 0.36, text: "SAME COAT", bg: "#ffffff", col: INK }); } },
        // 15 · same hat,: close on Anne's face and hat under the lamp post; snow
        { set: "row", word: [6, "same", 1], lead: 2, steady: true, coc: 10, light: "cold", snow: 0.8, cam: CAM.fit([2.4, 1.6, -1.3], { w: 1.2, a0: 6, a1: 2, elev: 2, push: 0.08 }),
          act: (S, u, f) => { S.actor("anne", { x: 2.4, z: -1.3, expr: "smile", look: 0.1 }); S.pop("label", tHat - 3, 24, { x: 2.4, y: 2.25, z: -1.1, w: 1.0, h: 0.3, text: "SAME HAT", bg: GOLD, col: INK }); } },
        // 16 · same tiny studio.: dissolve to the studio wide — peeling plaster, dust puffs off the bookcase
        { set: "flat", word: [6, "same", 2], lead: 2, trans: "dissolve", light: "interior", cam: CAM.fit([0, 1.35, -1.2], { w: 4.6, a0: -4, a1: 2, elev: 8, push: 0.05 }),
          act: (S, u, f) => { S.actor("anne", { x: -0.6, z: -0.8, expr: "smile", prop: "hold", look: 0.2 }); S.pop("puff", tTiny, 22, { x: 2.2, y: 2.1, z: -1.8, w: 0.9, h: 0.4 });
            S.pop("label", tTiny - 2, 28, { x: 0, y: 2.6, z: -1.6, w: 1.4, h: 0.34, text: "TINY STUDIO", bg: "#ffffff", col: INK }); } },
        // 17 · So how does five thousand become millions?: Anne holds a certificate up; $5,000 → MILLIONS?; question mark
        { set: "flat", word: [7, "So"], lead: 3, trans: "smash", light: "lamp", cam: CAM.fit([0.0, 1.45, -1.4], { w: 1.8, a0: 10, a1: 4, elev: 2, push: 0.12 }),
          act: (S, u, f) => { S.actor("anne", { x: 0.0, z: -1.7, expr: f >= tMillions ? "shock" : "neutral", prop: "paper", look: 0 }); S.pop("label", W(7, "five") - 2, 50, { x: -0.45, y: 2.4, z: -1.5, w: 0.8, h: 0.3, text: "$5,000", bg: "#ffffff", col: GREEN });
            S.pop("label", tMillions - 2, 32, { x: 0.4, y: 2.0, z: -1.4, w: 1.0, h: 0.32, text: "MILLIONS?", bg: GOLD, col: INK }); S.pop("question", tMillions, 22, { x: 0.6, y: 1.6, z: -1.3, w: 0.3, h: 0.45 }); } },
        // 18 · You see, it's a snowball: push THROUGH the certificate into the snowy hill — a little $5,000 snowball at the top
        { set: "hill", word: [8, "You"], lead: 3, trans: "zoom", light: "cold", cam: CAM.fit([-14.6, 3.7, 0.4], { w: 3.2, a0: -14, a1: -8, elev: 6, push: 0.08 }),
          act: (S, u, f) => { ballAt(0.02 * E.prog(f, S.a, S.a + 40), 0.35, 2.6); H.tag.draw({ t: "$5,000" }); S.actor("anne", { x: -15.6, y: slopeY(-15.6), z: 0.0, expr: "grin", prop: "point", look: 0.4 }); } },
        // 19 · rolling downhill.: follow the snowball down the slope as it grows
        { set: "hill", word: [8, "rolling"], lead: 3, trans: "cut", light: "cold", cam: (u, lf, f) => { const k = 0.02 + 0.3 * E.prog(f, W(8, "rolling") - 3, W(8, "The") - 3), x = E.lerp(-15, 1.5, k); return { p: [x - 1.0, slopeY(x) + 2.2, 6.0], t: [x + 0.6, slopeY(x) + 0.7, 0.4], fov: 44 }; },
          act: (S, u, f) => { const k = 0.02 + 0.3 * E.prog(f, W(8, "rolling") - 3, W(8, "The") - 3); ballAt(k); H.tag.draw({ t: "$5,000" }); S.pop("puff", tDown, 18, { x: H.ball.position.x - 0.6, y: slopeY(H.ball.position.x) + 0.2, z: 0.6, w: 1.2, h: 0.4 }); } },
        // 20 · The bigger it gets, the more it grabs.: wide — the ball swells, coins on the slope stick to it; GRABS
        { set: "hill", word: [8, "The"], lead: 3, trans: "dissolve", light: "golden", cam: (u, lf, f) => { const k = 0.32 + 0.3 * E.prog(f, W(8, "The") - 3, W(9, "Every")), x = E.lerp(-15, 1.5, k); return { p: [x + 1.5, slopeY(x) + 3.0, 9.5], t: [x, slopeY(x) + 1.3, 0.4], fov: 44 }; },
          act: (S, u, f) => { const k = 0.32 + 0.3 * E.prog(f, W(8, "The") - 3, W(9, "Every")); ballAt(k); H.tag.draw({ t: "$$$" }); S.kick(tGrabs, 0.08);
            for (let i = 0; i < 3; i++) S.pop("coin", W(8, "more") + i * 4, 16, { x: H.ball.position.x + 1, y: H.ball.position.y, z: 1.6, w: 0.25, h: 0.25, rise: 0.3 }); S.pop("label", tGrabs - 3, 26, { x: H.ball.position.x, y: H.ball.position.y + 2.2, z: 1.2, w: 1.3, h: 0.4, text: "GRABS MORE", bg: GOLD, col: INK }); } },
        // 21 · Every dividend bought more shares,: whip to the dividend press — coins pop out of the stack
        { set: "press", word: [9, "Every"], lead: 3, trans: "whip", dir: 1, light: ORANGE, cam: CAM.fit([0.9, 1.3, -0.8], { w: 4.0, a0: -10, a1: -4, elev: 6, push: 0.06 }),
          act: (S, u, f) => { pressStack(8 + Math.floor(3 * E.prog(f, W(9, "bought"), W(9, "shares,")))); for (let i = 0; i < 4; i++) S.pop("coin", tDividend + i * 5, 18, { x: 0.6 + i * 0.35, y: 1.8, z: -0.6, w: 0.25, h: 0.25, rise: 0.4 });
            S.pop("arrow", W(9, "bought") - 2, 26, { x: 1.4, y: 1.4, z: -0.5, w: 0.25, h: 0.4, dir: "up" }); S.pop("label", tDividend - 2, 30, { x: 2.3, y: 2.1, z: -0.3, w: 1.2, h: 0.36, text: "DIVIDEND", bg: GOLD, col: INK }); } },
        // 22 · which paid more dividends.: closer — the stack grows faster, more coins; confetti
        { set: "press", word: [9, "which"], lead: 3, steady: true, light: ORANGE, cam: CAM.fit([0.3, 1.7, -1.0], { w: 3.0, a0: 8, a1: 3, elev: 4, push: 0.1 }),
          act: (S, u, f) => { pressStack(11 + Math.floor(7 * E.prog(f, tPaid, tDividends + 6))); for (let i = 0; i < 6; i++) S.pop("coin", tPaid + i * 3, 16, { x: -0.8 + i * 0.35, y: 2.6, z: -0.5, w: 0.22, h: 0.22, rise: 0.5 });
            S.kick(tDividends, 0.08); S.pop("confetti", tDividends, 26, { x: 0, y: 3.0, z: -0.8, w: 2.4, h: 1.0 }); } },
        // 23 · She rarely sold.: whip to the studio — the phone rings; Anne waves it off: "No, thank you."
        { set: "flat", word: [10, "She"], lead: 3, trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([0.3, 1.35, -1.6], { w: 2.0, a0: 12, a1: 6, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.phone.rotation.z = f < tRarely + 10 ? 0.08 * Math.sin(f * 2.2) : 0; S.pop("ring", S.a + 2, 18, { x: 0.45, y: 1.3, z: -1.5, w: 0.5, h: 0.5 });
            S.actor("anne", { x: -0.2, z: -1.9, expr: "stern", prop: "shrug", look: 0.4 }); S.say("No, thank you.", tRarely - 2, 34, { x: -0.2, y: 2.45, z: -1.7, w: 1.4, h: 0.4, tail: "right" }); } },
        // 24 · For fifty years, she let it roll.: dissolve to the hill — the huge snowball thunders down the long slope; 50 YEARS
        { set: "hill", word: [10, "For"], lead: 3, trans: "dissolve", light: (u) => K.mixLight(K.light("golden"), K.light("dusk"), u), cam: CAM.fit([-3.0, 3.0, 0.4], { w: 10, a0: -4, a1: 2, elev: 6, push: 0.04 }),
          act: (S, u, f) => { ballAt(0.62 + 0.3 * E.prog(f, S.a, tRoll + 10)); H.tag.draw({ t: "$$$$$" }); S.pop("label", tFifty - 3, 50, { x: -3.0, y: 7.6, z: 0.4, w: 3.2, h: 0.95, text: "50 YEARS", bg: "#ffffff", col: INK }); S.kick(tRoll, 0.08); } },
        // 25 · At one hundred and one,: flash (time jump) — dusk at the bottom of the hill, the giant ball comes to rest; 101
        { set: "hill", word: [11, "At"], lead: 2, trans: "flash", light: "dusk", cam: CAM.fit([1.5, 2.6, 0.4], { w: 7.0, a0: 0, a1: 4, elev: 4, push: 0.05 }),
          act: (S, u, f) => { ballAt(0.94 + 0.06 * E.ss(E.prog(f, S.a, tOne))); H.tag.draw({ t: "$$$$$$" }); S.kick(tOne, 0.15); S.pop("puff", tOne, 22, { x: 2.5, y: 0.4, z: 1.6, w: 3.0, h: 0.8 });
            S.pop("label", W(11, "hundred") - 3, 50, { x: 0.6, y: 6.2, z: 1.6, w: 1.6, h: 0.6, text: "AGE 101", bg: "#ffffff", col: INK }); } },
        // 26 · she died worth twenty-two million dollars.: push on the giant ball — its tag flips to $22 MILLION; glow
        { set: "hill", word: [11, "she"], lead: 3, steady: true, light: "dusk", cam: CAM.fit([1.5, 5.2, 0.4], { w: 3.0, a0: 4, a1: 0, elev: 2, push: 0.1 }),
          act: (S, u, f) => { ballAt(1); H.tag.draw({ t: f >= tTwenty - 2 ? "$22 MILLION" : "$$$$$$" }); S.kick(tTwenty, 0.12); 
            S.pop("sparks", tDollars, 24, { x: 1.5, y: 5.7, z: 1.0, w: 2.4, h: 0.6, col: GOLD }); } },
        // 27 · The tax office never promoted her.: whip to the audit hall at night — the board: A. SCHEIBER  NEVER; the boss shrugs
        { set: "irs", word: [12, "The"], lead: 3, trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([-2.6, 1.75, -3.2], { w: 3.0, a0: -8, a1: -3, elev: 2, push: 0.08 }),
          act: (S, u, f) => { tower(14); H.board.draw({ hi: true, never: f >= tNeverP }); S.actor("pruitt", { x: -1.55, z: -3.1, expr: "nervous", prop: "shrug", look: -0.4 }); S.kick(tNeverP + 4, 0.06); } },
        // 28 · It just showed her the answer.: Anne's old desk — the giant stamp slams STOCKS onto the return: THUD on "answer."
        { set: "irs", word: [12, "It"], lead: 3, trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([0.35, 1.2, -0.8], { w: 1.9, a0: -12, a1: -6, e0: 30, e1: 26, push: 0.08 }),
          act: (S, u, f) => { tower(14); H.stamp.visible = true; const k = E.prog(f, tShowed, tAnswer); H.stamp.position.y = f < tAnswer ? 0.86 + 2.1 * (1 - E.ss(k)) ** 1.5 + 0.25 * Math.sin(Math.min(1, k) * PI) : 0.86 + 0.25 * E.ss(E.prog(f, tAnswer + 8, tAnswer + 20));
            H.paper.draw({ k: 1, stamp: f >= tAnswer }); S.kick(tAnswer, 0.35); S.pop("impact", tAnswer, 30, { x: 0.35, y: 1.85, z: -0.5, w: 1.1, h: 0.45, text: "THUD!" }); S.pop("puff", tAnswer, 16, { x: 0.35, y: 0.9, z: -0.6, w: 1.2, h: 0.3 }); } },
        // 29 · Follow for tomorrow's true market story.: calm snowy row at dusk — Anne under a lamp post, smiling, points up at the card
        { set: "row", word: [13, "Follow"], lead: 2, steady: true, light: "dusk", snow: 0.4, cam: CAM.fit([9.0, 2.15, -0.9], { w: 2.4, a0: -16, a1: -13, elev: 2, push: 0.03 }),
          act: (S, u, f) => { S.actor("anne", { x: 9.0, z: -1.0, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
