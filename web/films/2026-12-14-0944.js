// "Not Very Honorable" — Louis Bachelier's 1900 thesis on Paris Bourse prices.
// Documented (Taqqu, "Bachelier and his times"; NYRB 2010 on Samuelson; Wikipedia; Courtault et al. "Louis Bachelier on
// the centenary of Theorie de la speculation"; the thesis itself, Annales ENS 1900): Bachelier worked at the Paris Bourse
// while studying; his thesis (defended 29 March 1900, Henri Poincare examiner) studied the French 3% rente and set the
// speculator's mathematical expectation at zero; grade "honorable", not "tres honorable"; Einstein's 1905 Brownian-motion
// equations were identical; around 1955 L. J. Savage mailed postcards to colleagues about it and Paul Samuelson read it.
// Invented for illustration: the top-hatted traders on the steps, their lines, the crystal ball, the supermarket, the
// shoppers, every sign, board and prop; prices on the board are illustrative.
// Worlds: the columned Paris Bourse steps in golden light (the "coulisse" under the peristyle); Louis's Paris attic at
// night; a wood-panelled Sorbonne exam hall; a violet stage with a giant water tank of jiggling specks (1905, metaphor);
// a bright supermarket with three checkout lanes (analogy); a 1950s American campus street at sunset with a blue mailbox.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a32", GREEN = "#2f9a52", NAVY = "#1f2f5a",
    VIOLET = "#3a2a6a", STONE = "#e6dcc6";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;
  // deterministic jagged "random walk" for the zigzag drawings
  const walk = (n, seed) => { const v = [0]; for (let i = 1; i < n; i++) { const s = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453; v.push(v[i - 1] + ((s - Math.floor(s)) - 0.5)); } return v; };
  const ZZ = walk(60, 3);
  const zig = (c, x0, y0, w, h, k, col, lw) => { const n = Math.max(2, Math.round(ZZ.length * k)); let lo = Infinity, hi = -Infinity; ZZ.forEach((v) => { lo = Math.min(lo, v); hi = Math.max(hi, v); });
    c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = "round"; c.beginPath(); for (let i = 0; i < n; i++) { const x = x0 + (w * i) / (ZZ.length - 1), y = y0 + h - (h * (ZZ[i] - lo)) / (hi - lo); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); };

  // painters
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#1e2a22"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#f2f0e0"; c.font = font(h, 0.13, true); c.fillText("RENTE 3 %", w / 2, h * 0.16);
    c.fillStyle = q.col ?? "#ffd84a"; c.font = font(h, 0.34); c.fillText(q.p ?? "101,20", w / 2, h * 0.52);
    if (q.arrow) { c.fillStyle = q.arrow === "up" ? "#5fd07a" : "#ff6a5a"; c.font = font(h, 0.2); c.fillText(q.arrow === "up" ? "▲" : "▼", w * 0.88, h * 0.52); }
    c.fillStyle = "#c8c4b0"; c.font = font(h, 0.09, true); c.fillText(q.sub ?? "PARIS · 1900", w / 2, h * 0.85); };
  const paperPaint = (c, w, h, q) => { c.fillStyle = "#fbf6e6"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = font(h, 0.07, true); c.fillText(q.title ?? "THÉORIE DE LA SPÉCULATION", w / 2, h * 0.09);
    zig(c, w * 0.08, h * 0.2, w * 0.84, h * 0.4, q.k ?? 1, q.ink ?? "#2a4a9a", 8);
    if (q.zero) { c.fillStyle = RED; c.font = font(h, 0.3, true); c.fillText("= 0", w / 2, h * 0.8); }
    else { c.fillStyle = "#4a4a5a"; c.font = font(h, 0.06, true); for (let i = 0; i < 3; i++) c.fillRect(w * 0.12, h * (0.7 + i * 0.08), w * (0.76 - i * 0.12), h * 0.02); }
    if (q.stamp) { c.save(); c.translate(w * 0.5, h * 0.78); c.rotate(-0.18); c.strokeStyle = RED; c.lineWidth = 12; c.strokeRect(-w * 0.38, -h * 0.08, w * 0.76, h * 0.16); c.fillStyle = RED; c.font = font(h, 0.09); c.fillText("HONORABLE", 0, 0); c.restore(); } };
  const chalkPaint = (c, w, h, q) => { c.fillStyle = "#24382c"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#f2f0e0"; c.font = font(h, 0.14, true); c.fillText("1905", w / 2, h * 0.14);
    zig(c, w * 0.08, h * 0.28, w * 0.84, h * 0.45, q.k ?? 1, "#f2f0e0", 9); c.fillStyle = "#ffd84a"; c.font = font(h, 0.1, true); c.fillText(q.sub ?? "SPECKS IN WATER", w / 2, h * 0.86); };
  const cardPaint = (c, w, h) => { c.fillStyle = "#f4ead0"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = NAVY; c.font = font(h, 0.2, true); c.fillText("BACHELIER", w / 2, h * 0.32); c.fillText("1900", w / 2, h * 0.62);
    c.strokeStyle = RED; c.lineWidth = 8; c.strokeRect(w * 0.78, h * 0.08, w * 0.16, h * 0.3); };

  const topHat = (B, g, col = "#1a1a22") => { B.cyl(0.2, 0.2, 0.02, col, 0, 0, 0, { in: g, seg: 20 }); B.cyl(0.12, 0.12, 0.28, col, 0, 0.02, 0, { in: g, seg: 20 }); B.cyl(0.125, 0.125, 0.05, "#7a2a2a", 0, 0.04, 0, { in: g, seg: 20 }); };

  return {
    cast: {
      louis: { jacket: "#3a3e5a", pants: "#2a2c3a", boots: "#1a1a20", hat: "hair", hair: "#2a1a12", skin: "#f2c8a2", moustache: "#2a1a12", buttons: "#d8c8a0" },
      poincare: { jacket: "#2a2a30", pants: "#2a2a30", boots: "#1a1a20", hat: "hair", hair: "#8a8a90", skin: "#ecc29e", moustache: "#9a9aa0", buttons: GOLD, build: "stout" },
      trader: { jacket: "#4a3a2a", pants: "#2a2a30", boots: "#1a1a20", hat: "tophat", skin: "#eec4a0", moustache: "#5a3a24", buttons: "#c8c8d0" },
      trader2: { jacket: "#2f3f5a", pants: "#2a2a30", boots: "#1a1a20", hat: "tophat", skin: "#e8b894", buttons: "#c8c8d0", build: "stout" },
      einstein: { jacket: "#6a5a4a", pants: "#4a4038", boots: "#2a1a10", hat: "hair", hair: "#ececf0", skin: "#f0c6a0", moustache: "#d8d8dc" },
      jimmie: { jacket: "#6a6a72", pants: "#4a4a52", boots: "#2a2a30", hat: "hair", hair: "#3a2a1e", skin: "#f0c8a4", buttons: "#d8d8e0" },
      shopper: { jacket: "#d86a4a", pants: "#3a4a6a", boots: "#2a2a30", hat: "cap", cap: "#3f7fd0", capColor: "#3f7fd0", skin: "#e8b894" },
      shopper2: { jacket: "#4aa86a", pants: "#4a3a2a", boots: "#2a2a30", hat: "hair", hair: "#7a4a2a", skin: "#f0c8a0", build: "stout" },
    },
    sets: {
      // the columned Paris Bourse, traders on the steps
      bourse: (B) => {
        B.ground("marble", 60, 60);
        for (let i = 0; i < 4; i++) B.box(9.0, 0.18, 0.5, "marble", 0, i * 0.18, -1.2 - i * 0.5);
        B.box(9.0, 0.1, 4, "marble", 0, 0.72, -5.0);
        for (let i = 0; i < 8; i++) { const x = -3.85 + i * 1.1; B.cyl(0.26, 0.3, 4.4, "plaster:#ece2cc", x, 0.8, -3.6, { seg: 18 }); B.box(0.7, 0.18, 0.7, STONE, x, 0.8, -3.6); B.box(0.7, 0.18, 0.7, STONE, x, 5.15, -3.6); }
        B.box(9.4, 0.9, 1.0, "plaster:#e6dcc6", 0, 5.3, -3.6); B.box(9.6, 0.2, 1.2, STONE, 0, 6.2, -3.6);
        B.box(9.0, 5.4, 0.3, "plaster:#d8ccb0", 0, 0.8, -6.0);
        for (let i = 0; i < 4; i++) B.prop.window({ x: -3.3 + i * 2.2, y: 2.0, z: -5.8, w: 0.9, h: 2.2, lit: true });
        B.prop.sign({ x: 0, y: 5.42, z: -3.08, text: "BOURSE DE PARIS", bg: STONE, fg: "#3a2a1a", w: 4.2, h: 0.62, edge: "#c8b890" });
        H.board = live(B, 1.6, 1.1, -1.9, 1.7, 0.2, boardPaint, { frame: "#5a3a24" }); B.box(0.08, 1.2, 0.08, "#5a3a24", -2.5, 0, 0.2); B.box(0.08, 1.2, 0.08, "#5a3a24", -1.3, 0, 0.2);
        H.hat = B.dyn(B.grp(0, 1.6, 0.4, 0, 1)); topHat(B, H.hat);
        // fortune table with a crystal ball (shown only when asked)
        H.ft = B.dyn(B.grp(1.5, 0, 0.6, 0, 1)); B.cyl(0.42, 0.42, 0.06, "#6a2a5a", 0, 0.72, 0, { in: H.ft, seg: 24 }); B.cyl(0.06, 0.1, 0.72, "#3a2418", 0, 0, 0, { in: H.ft });
        B.cyl(0.14, 0.18, 0.08, GOLD, 0, 0.78, 0, { in: H.ft });
        H.ballMat = new B.THREE.MeshBasicMaterial({ color: "#9fd8ff", transparent: true, opacity: 0.78 });
        H.ball = B.dyn(B.ball(0.24, H.ballMat, 0, 1.08, 0, { in: H.ft, seg: 24 }));
        H.ftSign = B.dyn(B.plate(0.9, 0.22, B.textTex("TOMORROW'S PRICE", "#6a2a5a", GOLD, 900, 220), 0, 0.5, 0.43, { in: H.ft, d: 0.02 }));
        H.card = B.dyn(B.grp(0, 0, 0, 0, 1)); B.plate(0.42, 0.28, (() => { const cv = document.createElement("canvas"); cv.width = 600; cv.height = 400; cardPaint(cv.getContext("2d"), 600, 400); const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; })(), 0, 0, 0, { in: H.card, d: 0.01, edge: "#c8b890" });
        H.paperN = B.dyn(B.grp(0, 0, 0, 0, 1)); B.plate(0.5, 0.36, B.textTex("NEWS", "#f2ede0", INK, 500, 360), 0, 0, 0, { in: H.paperN, d: 0.01 });
        H.tele = B.dyn(B.grp(0, 0, 0, 0, 1)); B.plate(0.7, 0.36, B.textTex("SURPRISE!", "#ffd84a", RED, 700, 360), 0, 0, 0, { in: H.tele, d: 0.01, edge: RED });
        B.prop.lampPost({ x: -4.2, z: 1.2 }); B.prop.lampPost({ x: 4.2, z: 1.2 });
        B.lamp(0, 4, 3, "#fff0d8", 1.0, 16);
      },
      // Louis's attic at night
      attic: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#5a4a6a", floor: "floor:#7a5236", w: 6, d: 5, h: 3.0, windows: [1.6], door: false });
        B.prop.desk({ x: -0.3, z: -1.6, w: 1.9 }); B.prop.chair({ x: -0.3, z: -0.9, col: "#6a3a2a" });
        B.prop.lamp({ kind: "desk", x: -1.0, y: 0.81, z: -1.8, col: "#2f6a4a", glow: "#ffe0a0", intensity: 6 });
        H.paper = live(B, 0.8, 0.56, -0.1, 0.83, -1.55, paperPaint, { frame: "#c8b890", rx: -Math.PI / 2 + 0.25 });
        H.paperUp = live(B, 0.9, 0.64, 0, 0, 0, paperPaint, { frame: "#c8b890", init: { zero: true } });
        for (let i = 0; i < 5; i++) B.box(0.36, 0.03, 0.26, "#f4efe2", 0.6 + (i % 2) * 0.05, 0.81 + i * 0.03, -1.75);
        B.prop.shelf({ x: -2.2, z: -2.3, w: 1.2, h: 1.8 }); H.clk = B.prop.clock({ x: 0.6, y: 2.3, z: -2.44, r: 0.22 });
        B.prop.poster({ x: 2.6, y: 1.0, z: -2.44, w: 0.6, h: 0.8, text: "PARIS", bg: "#e8d8b0", fg: NAVY });
        B.lamp(-1.0, 1.4, -1.6, "#ffd8a0", 1.2, 8);
      },
      // wood-panelled Sorbonne exam hall
      hall: (B) => {
        B.set.room({ style: "library", wall: "panel:#6a3e2a", floor: "tiles:#e2d6bc:#7a5a3a", w: 8, d: 6, h: 3.8, windows: [-2.8, 2.8], door: false });
        B.box(3.2, 0.8, 0.8, "westwood:#5a3622", 0, 0, -1.9); B.box(3.3, 0.06, 0.9, "#2f6a3a", 0, 0.8, -1.9);
        B.prop.sign({ x: 0, y: 3.0, z: -2.94, text: "SORBONNE · 1900", bg: INK, fg: GOLD, w: 2.6, h: 0.42, edge: "#c8a050" });
        H.lect = B.dyn(B.grp(0.9, 0, 0.2, 0, 1)); B.box(0.5, 1.0, 0.4, "westwood:#6a4026", 0, 0, 0, { in: H.lect });
        H.thesis = live(B, 0.62, 0.86, 0.9, 1.12, 0.45, paperPaint, { frame: "#c8b890", rx: -0.5 });
        H.stamp = B.dyn(B.grp(0.9, 2.2, 0.55, 0, 1)); B.box(0.36, 0.14, 0.24, RED, 0, 0, 0, { in: H.stamp }); B.cyl(0.04, 0.04, 0.3, "#5a3a24", 0, 0.14, 0, { in: H.stamp }); B.ball(0.08, "#5a3a24", 0, 0.48, 0, { in: H.stamp });
        B.prop.lamp({ kind: "hang", x: 0, y: 3.8, z: -1.5, col: "#2f5f3a" }); B.lamp(0, 3, 1.2, "#fff0d8", 1.0, 12);
      },
      // violet stage: giant water tank, jiggling specks (1905)
      tank: (B) => {
        B.set.stage({ floor: "#2a1e4a", back: VIOLET });
        const gm = new B.THREE.MeshBasicMaterial({ color: "#7ec8f0", transparent: true, opacity: 0.32 });
        B.box(2.6, 1.9, 1.0, gm, 0.4, 0.35, -0.6, { cast: false }); B.box(2.7, 0.35, 1.1, "metal:#5a6070", 0.4, 0, -0.6); B.box(2.7, 0.08, 1.1, "metal:#8a909c", 0.4, 2.25, -0.6);
        H.specks = []; for (let i = 0; i < 34; i++) H.specks.push(B.dyn(B.ball(0.05, i % 3 ? "#ffd84a" : "#ff9a4a", 0, 0, 0, { cast: false })));
        H.chalk = live(B, 1.3, 1.0, -1.6, 1.6, -0.9, chalkPaint, { frame: "#5a3a24" });
        B.prop.sign({ x: 0.4, y: 3.2, z: -1.4, text: "1905", bg: INK, fg: GOLD, w: 1.2, h: 0.45, edge: GOLD });
        B.lamp(0, 4, 2.5, "#e8e0ff", 1.2, 14);
      },
      // bright supermarket, three checkout lanes
      market: (B) => {
        B.set.room({ style: "modern", wall: "plaster:#f2efe6", floor: "tiles:#f4f4f4:#d8dce8", w: 9, d: 8, h: 3.6, windows: [], door: false });
        for (const x of [-3, 0, 3]) B.prop.shelf({ x, z: -3.6, w: 2.6, h: 2.0, fill: "bottles" });
        for (let i = 0; i < 3; i++) { const x = -2.0 + i * 2.0; B.box(0.6, 0.9, 1.8, "#e8e8ee", x + 0.55, 0, -0.6); B.box(0.5, 0.05, 1.7, "#2a2d36", x + 0.55, 0.9, -0.6);
          B.prop.sign({ x: x + 0.55, y: 2.6, z: -1.2, text: String(i + 1), bg: [RED, GREEN, "#3f7fd0"][i], fg: CREAM, w: 0.5, h: 0.5, edge: "#2a2d36" }); }
        B.prop.sign({ x: 0, y: 3.2, z: -3.9, text: "SUPERMARKET", bg: RED, fg: CREAM, w: 3.2, h: 0.5, edge: "#8a1a1a" });
        B.lamp(0, 3.4, 0.5, "#ffffff", 1.3, 14);
      },
      // 1950s campus street at sunset, blue mailbox
      campus: (B) => {
        B.set.street({ style: ["brick", "victorian"], signs: ["POST OFFICE", "BOOKS", "DINER", "LIBRARY", "BARBER", "CAFE"], lit: true, seed: 55 });
        H.box = B.dyn(B.grp(0.9, 0, 2.6, 0, 1)); B.box(0.5, 0.75, 0.45, "#2f4a8a", 0, 0.3, 0, { in: H.box }); B.cyl(0.25, 0.25, 0.45, "#2f4a8a", 0, 1.05, 0, { in: H.box, rx: Math.PI / 2 });
        for (const sx of [-0.2, 0.2]) B.box(0.06, 0.3, 0.06, "#1a2a4a", sx, 0, 0, { in: H.box });
        B.plate(0.4, 0.14, B.textTex("U.S. MAIL", "#2f4a8a", CREAM, 400, 140), 0, 0.75, 0.24, { in: H.box, d: 0.01 });
        H.cards = []; for (let i = 0; i < 12; i++) { const g = B.dyn(B.grp(0, 0, 0, 0, 1)); B.plate(0.3, 0.2, "#f4ead0", 0, 0, 0, { in: g, d: 0.01, edge: "#c8b890" }); B.plate(0.12, 0.08, RED, 0.08, 0.04, 0.006, { in: g, d: 0.005 }); H.cards.push(g); }
        B.prop.tree({ kind: "oak", x: -3.6, z: 1.5, col: "#d8803a" }); B.prop.tree({ kind: "oak", x: 3.8, z: -2.5, col: "#c8602a" }); B.prop.lampPost({ x: -3.4, z: 3.5 });
      },
    },
    shots: (() => {
      const tFrench = W(0, "Frenchman"), tProved = W(0, "proved"), tPred = W(0, "predicted."),
        tImagine = W(1, "Imagine"), tLouis = W(1, "Louis"), tParis = W(1, "Paris"), tExch = W(1, "exchange."),
        tMen = W(2, "Men"), tShout = W(2, "shout"), tUp1 = W(2, "up,"), tDown = W(2, "down,"), tUp2 = W(2, "up."), tYou2 = W(2, "You"), tWig = W(2, "wiggles"), tMath = W(2, "math."),
        tYour = W(3, "Your"), tHenri = W(3, "Henri"), tGrades = W(3, "grades"), tHon1 = W(3, "honorable."), tNot = W(3, "Not"), tVery = W(3, "very"), tHon2 = W(3, "honorable.", 1),
        tFive = W(4, "Five"), tEin = W(4, "Einstein"), tSame = W(4, "same"), tSpecks = W(4, "specks"), tWater = W(4, "water."),
        tWhy = W(5, "Why"), tPredict = W(5, "predict"), tPrice5 = W(5, "price?"),
        tSee = W(6, "see,"), tCheck = W(6, "checkout"), tLines = W(6, "lines."),
        tOne = W(7, "One"), tFaster = W(7, "faster,"), tEvery = W(7, "everybody"), tJumps = W(7, "jumps"), tNot7 = W(7, "not"), tAny = W(7, "anymore."),
        tPrices = W(8, "Prices"), tKnows = W(8, "knows"), tAlready = W(8, "already"), tPriced = W(8, "priced"), tIn8 = W(8, "in."),
        tOnly = W(9, "Only"), tSurp = W(9, "surprises"), tMove = W(9, "move"), tThey = W(9, "they"), tJig = W(9, "jiggle"), tSpecks9 = W(9, "specks."),
        tBach = W(10, "Bachelier's"), tRule = W(10, "rule:"), tGain = W(10, "gain"), tZero = W(10, "zero."),
        tIn11 = W(11, "In"), tFifties = W(11, "fifties,"), tStat = W(11, "statistician"), tFinds = W(11, "finds"), tMails = W(11, "mails"), tPost = W(11, "postcards"), tIt = W(11, "it."),
        tHalf = W(12, "Half"), tCentury = W(12, "century"), tGot = W(12, "got"), tNews = W(12, "news."),
        tNobody = W(13, "Nobody"), tPredicted = W(13, "predicted"), tThat = W(13, "that."),
        tFollow = W(14, "Follow.");

      // ---- helpers ----
      const priceAt = (f) => { const i = Math.floor(f / 7); const v = 101.2 + 0.6 * Math.sin(i * 1.7) + 0.35 * Math.sin(i * 3.1); return v.toFixed(2).replace(".", ","); };
      const bourse = (f, o = {}) => { H.board.draw({ p: o.p ?? priceAt(f), arrow: o.arrow, col: o.col, sub: o.sub });
        H.hat.visible = !!o.hat; if (o.hat) { const k = E.clamp(o.hat); H.hat.position.set(E.lerp(-0.6, 0.9, k), 1.6 + 2.6 * Math.sin(Math.PI * k), E.lerp(0.4, 0.8, k)); H.hat.rotation.set(k * 5, k * 3, k * 6); }
        H.ft.visible = !!o.ft; H.ball.visible = !(o.smash > 0); H.ballMat.color.set(o.ballCol ?? "#9fd8ff");
        H.card.visible = !!o.card; if (o.card) { H.card.position.set(...o.card); H.card.rotation.set(o.cardR ?? 0, (o.cardR ?? 0) * 0.6, (o.cardR ?? 0) * 0.4); }
        H.paperN.visible = !!o.news; if (o.news) H.paperN.position.set(...o.news);
        H.tele.visible = !!o.tele; if (o.tele) H.tele.position.set(...o.tele); };
      const attic = (f, o = {}) => { H.paper.draw({ k: o.k ?? 1 }); H.paperUp.p.visible = !!o.up; if (o.up) { H.paperUp.p.position.set(...o.up); H.paperUp.draw({ zero: o.zero ?? true, k: 1 }); } H.clk.time(o.h ?? 23.2); };
      const hall = (f, o = {}) => { H.thesis.draw({ k: 1, stamp: !!o.stamped }); const s = E.clamp(o.stamp ?? 0); H.stamp.position.y = E.lerp(2.2, 1.2, E.easeIn(s)) + (o.stamped ? 0.5 * E.clamp(o.lift ?? 0) : 0); H.stamp.visible = o.stampOn ?? true; };
      const tank = (f, o = {}) => { const a = o.amp ?? 1; H.chalk.draw({ k: o.k ?? 1, sub: o.sub });
        H.specks.forEach((s, i) => { const bx = 0.4 + ((i * 0.618) % 1 - 0.5) * 2.2, by = 0.55 + ((i * 0.377) % 1) * 1.5, bz = -0.6 + ((i * 0.733) % 1 - 0.5) * 0.7;
          const jx = 0.06 * a * (Math.sin(f * 0.9 + i * 7.1) + Math.sin(f * 1.37 + i * 3.3) * 0.7 + Math.sin(f * 0.23 + i) * 1.6);
          const jy = 0.06 * a * (Math.sin(f * 1.13 + i * 5.7) + Math.sin(f * 0.61 + i * 2.9) * 0.8 + Math.sin(f * 0.19 + i * 4) * 1.4);
          s.position.set(E.clamp(bx + jx, -0.8, 1.6), E.clamp(by + jy, 0.42, 2.15), bz + 0.04 * a * Math.sin(f * 0.8 + i)); s.scale.setScalar(o.big ?? 1); }); };
      const lanes = [-1.45, 0.55, 2.55];
      const shoppers = (S, f, rush, o = {}) => { // queues: lane 1 and 2 long; lane 3 short; rush moves four people into lane 3
        const q = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0]];
        q.forEach(([ln, k], i) => { const moves = (i === 2 || i === 5 || i === 4 || i === 1) ? E.ss(E.clamp(rush * 1.2 - (i % 3) * 0.1)) : 0;
          const tgtK = 1 + Math.max(0, [1, 2, 4, 5].indexOf(i));
          const x0 = lanes[ln] - 0.4, z0 = 0.5 + k * 0.75, x1 = lanes[2] - 0.4, z1 = 0.5 + (moves ? tgtK * 0.7 : 0);
          const x = E.lerp(x0, x1, moves), z = E.lerp(z0, z1, moves);
          S.actor(i % 2 ? "shopper2" : "shopper", { key: "s" + i, x, z, expr: moves > 0.1 && moves < 0.95 ? "grin" : o.mad && ln === 2 ? "pained" : "neutral", mode: moves > 0.05 && moves < 0.95 ? "stroll" : "stand", phase: f * 0.08 + i, look: 0 }); }); };

      return [
        // 0 · frame 0: a top hat flies up over the Bourse steps, board flickering, camera cranes down
        { set: "bourse", f: 0, light: "golden", steady: true, cam: CAM.fit([0, 1.9, 0], { w: 4.2, a0: -14, a1: -4, e0: 22, e1: 6, push: 0.12 }),
          act: (S, u, f) => { bourse(f, { hat: E.prog(f, 0, 40) }); S.actor("trader", { key: "a", x: -0.6, z: 0.4, expr: "laugh", prop: "up", look: 0.2 }); S.actor("trader2", { key: "b", x: 0.7, z: -0.4, expr: "grin", look: -0.3 });
            S.pop("label", 12, 60, { x: 0.3, y: 3.3, z: 0, w: 1.1, h: 0.42, text: "1900", bg: INK, col: GOLD, hold: true }); } },
        // 1 · a Frenchman proved the market can't be predicted: Louis on the steps, board spins, question mark
        { set: "bourse", word: [0, "Frenchman"], lead: 2, light: "golden", cam: CAM.fit([-0.6, 1.5, 0.6], { w: 2.6, a0: 12, a1: 6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { bourse(f, { p: f > tPred ? "?" : priceAt(f * 3) }); S.actor("louis", { x: -0.3, z: 0.9, expr: f > tProved ? "smile" : "neutral", prop: "paper", look: 0.2 });
            S.pop("question", tPred + 2, 30, { x: -1.6, y: 2.6, z: 0.3, w: 0.4, h: 0.55 }); S.pop("bulb", tProved, 20, { x: -0.1, y: 2.05, z: 0.9, w: 0.3, h: 0.35 }); } },
        // 2 · Imagine you're Louis Bachelier: dissolve, medium on Louis among traders, name label
        { set: "bourse", word: [1, "Imagine"], trans: "dissolve", light: "golden", cam: CAM.fit([0.1, 1.45, 0.8], { w: 2.4, a0: -10, a1: -4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { bourse(f); S.actor("louis", { x: 0.1, z: 1.0, expr: "smile", look: 0 }); S.actor("trader", { key: "a", x: -0.9, z: 0.2, expr: "grin", prop: "point", look: 0.3 });
            S.pop("label", tLouis - 2, 70, { x: 0.1, y: 2.15, z: 1.0, w: 1.6, h: 0.34, text: "LOUIS BACHELIER", bg: GOLD, col: INK, hold: true }); } },
        // 3 · at the Paris stock exchange: wide crane on the columned Bourse façade
        { set: "bourse", word: [1, "Paris"], lead: 2, light: "golden", cam: CAM.keys([[0, { p: [0.4, 1.2, 7.5], t: [0, 2.6, -3], fov: 42 }], [1, { p: [0.1, 2.4, 6.8], t: [0, 4.2, -3.4], fov: 42 }]]),
          act: (S, u, f) => { bourse(f); for (let i = 0; i < 3; i++) S.actor(i % 2 ? "trader2" : "trader", { key: "w" + i, x: -1.6 + i * 1.3, y: 0.72, z: -1.8 - (i % 2) * 0.5, expr: "grin", look: 0 });
            S.actor("louis", { x: 0.3, z: 0.8, expr: "smile", look: 0 }); } },
        // 4 · Men in top hats shout bond prices: whip onto the shouting traders
        { set: "bourse", word: [2, "Men"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([-0.2, 1.55, 0.2], { w: 2.8, a0: 18, a1: 10, elev: 5, push: 0.1 }),
          act: (S, u, f) => { bourse(f, { p: priceAt(f * 2) }); S.actor("trader", { key: "a", x: -0.8, z: 0.3, expr: "laugh", prop: "up", look: 0.3 }); S.actor("trader2", { key: "b", x: 0.5, z: -0.1, expr: "grin", prop: "point", look: -0.3 });
            S.say("Rente! Cent un!", tShout - 4, 44, { x: -0.3, y: 2.35, z: 0.4, w: 1.25, h: 0.42, tail: "left" }); } },
        // 5 · up, down, up: insert on the price board, arrows on each word
        { set: "bourse", word: [2, "up,"], lead: 2, light: "golden", steady: true, coc: 11, cam: CAM.fit([-1.9, 1.75, 0.2], { w: 2.0, a0: -4, a1: 3, elev: 2, push: 0.1 }),
          act: (S, u, f) => { const st = f < tDown ? ["101,25", "up"] : f < tUp2 ? ["100,95", "down"] : ["101,10", "up"]; bourse(f, { p: st[0], arrow: st[1], col: st[1] === "up" ? "#7fe08f" : "#ff7a6a" });
            S.pop("arrow", tUp1, 14, { x: -2.4, y: 2.55, z: 0.4, w: 0.25, h: 0.4, dir: "up" }); S.pop("arrow", tDown, 14, { x: -1.9, y: 2.55, z: 0.4, w: 0.25, h: 0.4, dir: "down" }); S.pop("arrow", tUp2, 14, { x: -1.4, y: 2.55, z: 0.4, w: 0.25, h: 0.4, dir: "up" }); } },
        // 6 · You turn the wiggles into math: whip to the attic at night, the zigzag draws itself
        { set: "attic", word: [2, "You"], trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([-0.2, 1.15, -1.2], { w: 2.3, a0: 16, a1: 8, elev: 14, push: 0.1 }),
          act: (S, u, f) => { attic(f, { k: E.ss(E.prog(f, tYou2, tMath + 6)) }); S.actor("louis", { x: -0.3, z: -0.9, mode: "sit", expr: f > tMath ? "grin" : "neutral", prop: "paper", look: 0 });
            S.pop("bulb", tMath, 22, { x: -0.3, y: 1.75, z: -0.8, w: 0.3, h: 0.36 }); } },
        // 7 · Your examiner, Henri Poincaré: the Sorbonne hall, Poincaré behind the green table
        { set: "hall", word: [3, "Your"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.3, 1.5, -1.0], { w: 2.4, a0: -10, a1: -4, elev: 5, push: 0.08 }),
          act: (S, u, f) => { hall(f, { stampOn: false }); S.actor("poincare", { x: -0.3, z: -2.2, expr: "stern", look: 0 }); S.actor("louis", { x: 1.15, z: 0.9, expr: "nervous", look: -0.6 });
            S.pop("label", tHenri - 2, 46, { x: -0.3, y: 2.35, z: -2.0, w: 1.6, h: 0.34, text: "HENRI POINCARÉ", bg: CREAM, col: INK, hold: true, w: 2.0, h: 0.42 }); } },
        // 8 · grades it honorable: insert on the thesis, the stamp slams HONORABLE
        { set: "hall", word: [3, "grades"], lead: 2, light: "interior", coc: 11, cam: CAM.fit([0.9, 1.2, 0.4], { w: 1.4, a0: -6, a1: -2, elev: 18, push: 0.08 }),
          act: (S, u, f) => { const s = E.prog(f, tHon1 - 8, tHon1); hall(f, { stamp: s, stamped: f >= tHon1, lift: E.prog(f, tHon1 + 2, tHon1 + 12) }); S.kick(tHon1, 0.1);
            S.pop("stars", tHon1 + 1, 14, { x: 0.9, y: 1.25, z: 0.55, w: 0.6, h: 0.3 }); } },
        // 9 · Not very honorable: two-shot, Poincaré's verdict, TRÈS crossed out, Louis pained
        { set: "hall", word: [3, "Not"], lead: 2, light: "interior", cam: CAM.fit([0.3, 1.5, -0.9], { w: 2.6, a0: 14, a1: 8, elev: 4, push: 0.08 }),
          act: (S, u, f) => { hall(f, { stampOn: false, stamped: true }); S.actor("poincare", { x: -0.4, z: -2.2, expr: "stern", prop: "point", look: 0.5 }); S.actor("louis", { x: 1.2, z: 0.9, expr: f > tVery ? "pained" : "nervous", look: -0.6 });
            S.say("Honorable.", tNot - 8, 30, { x: -0.7, y: 2.4, z: -1.9, w: 1.5, h: 0.58, tail: "right" });
            S.pop("label", tVery, 40, { x: 0.6, y: 2.45, z: -0.6, w: 1.5, h: 0.34, text: "TRÈS HONORABLE ✗", bg: RED, col: CREAM, hold: true }); S.pop("sweat", tHon2, 18, { x: 1.4, y: 1.75, z: 1.0, w: 0.2, h: 0.3 }); } },
        // 10 · Five years later, Einstein: flash time jump to the violet tank stage
        { set: "tank", word: [4, "Five"], trans: "flash", light: K.backdrop(VIOLET), cam: CAM.fit([-0.2, 1.4, -0.3], { w: 3.4, a0: -12, a1: -5, elev: 6, push: 0.08 }),
          act: (S, u, f) => { tank(f, { k: E.ss(E.prog(f, S.a, tSame)) }); S.actor("einstein", { x: -0.9, z: 0.2, expr: "smile", prop: "point", look: 0.5 });
            S.pop("label", tEin - 2, 40, { x: -0.9, y: 2.15, z: 0.3, w: 1.5, h: 0.34, text: "ALBERT EINSTEIN", bg: CREAM, col: INK, hold: true }); } },
        // 11 · the same math: insert on the chalkboard zigzag, SAME MATH
        { set: "tank", word: [4, "same"], lead: 2, light: K.backdrop(VIOLET), steady: true, coc: 11, cam: CAM.fit([-1.6, 1.95, -0.6], { w: 1.6, a0: -4, a1: 2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { tank(f, {}); S.pop("label", tSame, 30, { x: -1.6, y: 2.75, z: -0.6, w: 1.1, h: 0.3, text: "SAME MATH", bg: GOLD, col: INK, hold: true }); } },
        // 12 · for specks jiggling in water: insert into the tank, specks jiggle
        { set: "tank", word: [4, "specks"], lead: 2, light: K.backdrop(VIOLET), coc: 11, cam: CAM.fit([0.4, 1.3, -0.4], { w: 1.8, a0: 8, a1: 2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { tank(f, { amp: 1.2, big: 1.3 }); S.pop("ring", tWater, 16, { x: 0.4, y: 1.3, z: 0, w: 0.6, h: 0.6 }); } },
        // 13 · Why can't anyone predict tomorrow's price?: whip to the Bourse, a trader peers into a crystal ball
        { set: "bourse", word: [5, "Why"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([1.1, 1.4, 0.8], { w: 2.4, a0: -14, a1: -6, elev: 6, push: 0.1 }),
          act: (S, u, f) => { bourse(f, { ft: true, ballCol: f > tPredict ? "#c8a8ff" : "#9fd8ff" }); S.actor("trader", { key: "a", x: 0.75, z: 1.25, expr: "nervous", prop: "chin", look: 0.4 });
            S.pop("question", tPredict, 24, { x: 1.5, y: 1.75, z: 0.7, w: 0.3, h: 0.42 }); S.pop("question", tPrice5, 24, { x: 0.4, y: 2.2, z: 1.2, w: 0.35, h: 0.5 }); S.pop("glow", tPredict - 2, 30, { x: 1.5, y: 1.08, z: 0.6, w: 0.6, h: 0.6 }); } },
        // 14 · You see, think of supermarket checkout lines: whip to the bright supermarket
        { set: "market", word: [6, "You"], trans: "whip", dir: -1, light: "office", cam: CAM.fit([0.5, 1.4, 1.0], { w: 4.4, a0: -10, a1: -4, elev: 8, push: 0.08 }),
          act: (S, u, f) => { shoppers(S, f, 0); S.pop("label", tCheck - 2, 40, { x: 0.5, y: 2.9, z: 0, w: 1.7, h: 0.36, text: "CHECKOUT", bg: GREEN, col: CREAM, hold: true }); } },
        // 15 · One looks faster: insert on lane 3, glow, FASTER?
        { set: "market", word: [7, "One"], lead: 2, light: "office", cam: CAM.fit([2.3, 1.3, 0.6], { w: 2.4, a0: 10, a1: 4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { shoppers(S, f, 0); S.pop("glow", tOne, 30, { x: 2.55, y: 1.0, z: -0.3, w: 1.0, h: 1.0 }); S.pop("label", tFaster - 2, 34, { x: 2.4, y: 2.25, z: 0.3, w: 1.0, h: 0.34, text: "FASTER?", bg: GOLD, col: INK, hold: true }); } },
        // 16 · everybody jumps in, and it's not faster anymore: the crowd rushes into lane 3
        { set: "market", word: [7, "everybody"], lead: 2, light: "office", cam: CAM.fit([1.2, 1.4, 1.2], { w: 3.8, a0: 16, a1: 8, elev: 8, push: 0.08 }),
          act: (S, u, f) => { shoppers(S, f, E.prog(f, tEvery, tNot7), { mad: f > tAny }); S.kick(tJumps + 4, 0.05);
            S.pop("speed", tJumps, 20, { x: 1.0, y: 1.0, z: 1.0, w: 1.4, h: 0.6, dir: 1 }); S.pop("label", tAny - 2, 40, { x: 2.0, y: 2.7, z: 0.6, w: 1.5, h: 0.36, text: "NOT ANYMORE", bg: RED, col: CREAM, hold: true }); } },
        // 17 · Prices work the same way: dissolve back to the Bourse board, the NEWS paper slides in
        { set: "bourse", word: [8, "Prices"], trans: "dissolve", light: "golden", cam: CAM.fit([-1.5, 1.6, 0.6], { w: 2.6, a0: 10, a1: 4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tKnows - 10, tKnows + 6)); bourse(f, { p: f > tKnows ? "101,60" : "101,20", news: [E.lerp(-0.2, -1.2, k), 1.5, 0.6] });
            S.actor("trader2", { key: "b", x: -0.75, z: 1.2, expr: f > tKnows ? "grin" : "neutral", prop: "hold", look: -0.4 }); S.pop("label", tKnows - 2, 30, { x: -0.6, y: 2.45, z: 0.8, w: 1.4, h: 0.32, text: "EVERYONE KNOWS", bg: CREAM, col: INK, hold: true }); } },
        // 18 · is already priced in: insert on the board, the price has already moved
        { set: "bourse", word: [8, "already"], lead: 2, light: "golden", steady: true, coc: 11, cam: CAM.fit([-1.9, 1.75, 0.2], { w: 2.0, a0: 4, a1: -2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { bourse(f, { p: "101,60", col: "#ffd84a" }); S.pop("label", tPriced - 2, 30, { x: -1.9, y: 2.55, z: 0.4, w: 1.4, h: 0.3, text: "ALREADY PRICED IN", bg: GOLD, col: INK, hold: true }); } },
        // 19 · Only surprises move it: smash, a SURPRISE! telegram slaps the board, price jumps, traders shocked
        { set: "bourse", word: [9, "Only"], trans: "smash", light: K.light("golden", { sat: 1.3 }), cam: CAM.fit([-1.2, 1.6, 0.6], { w: 2.8, a0: -14, a1: -6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const k = E.easeIn(E.prog(f, tSurp - 6, tSurp + 2)); bourse(f, { p: f > tMove ? "99,40" : "101,60", arrow: f > tMove ? "down" : undefined, col: f > tMove ? "#ff7a6a" : undefined, tele: [-1.9, E.lerp(3.2, 1.95, k), 0.35] });
            S.kick(tSurp + 2, 0.12); S.actor("trader", { key: "a", x: -0.85, z: 1.2, expr: f > tSurp ? "shock" : "neutral", look: -0.4 }); S.actor("trader2", { key: "b", x: -0.15, z: 0.8, expr: f > tMove ? "shock" : "neutral", look: -0.5 });
            S.pop("exclaim", tMove, 18, { x: -0.6, y: 2.1, z: 1.2, w: 0.25, h: 0.4 }); } },
        // 20 · and they jiggle like those specks: push-through into the tank, specks jiggle hard
        { set: "tank", word: [9, "they"], trans: "zoom", light: K.backdrop(VIOLET), cam: CAM.fit([0.4, 1.3, -0.5], { w: 2.4, a0: -6, a1: 6, elev: 4, push: 0.14 }),
          act: (S, u, f) => { tank(f, { amp: 1.8, big: 1.4 }); S.pop("label", tJig, 34, { x: 0.4, y: 2.6, z: -0.2, w: 1.1, h: 0.36, text: "RANDOM", bg: GOLD, col: INK, hold: true }); S.pop("sparks", tSpecks9, 16, { x: 0.4, y: 1.4, z: 0, w: 1.0, h: 0.6 }); } },
        // 21 · Bachelier's rule: the speculator's expected gain is zero: whip to the attic, Louis holds up his page
        { set: "attic", word: [10, "Bachelier's"], trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([0.1, 1.45, -0.4], { w: 2.2, a0: -12, a1: -6, elev: 4, push: 0.08 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tRule, tGain)); attic(f, { up: [0.55, E.lerp(0.9, 1.45, k), -0.15], zero: true }); S.actor("louis", { x: -0.25, z: -0.3, expr: "grin", prop: "point", look: 0.5 });
            S.pop("label", tRule - 2, 40, { x: 0.0, y: 2.35, z: -0.2, w: 1.5, h: 0.32, text: "EXPECTED GAIN", bg: CREAM, col: INK, hold: true }); } },
        // 22 · zero.: insert on the page — a big red = 0, ring pop
        { set: "attic", word: [10, "zero."], lead: 3, light: "lamp", steady: true, coc: 12, cam: CAM.fit([0.55, 1.45, -0.15], { w: 1.2, a0: -3, a1: 2, elev: 1, push: 0.1 }),
          act: (S, u, f) => { attic(f, { up: [0.55, 1.45, -0.15], zero: true }); S.pop("ring", tZero, 16, { x: 0.55, y: 1.25, z: 0, w: 0.5, h: 0.5 }); S.kick(tZero + 2, 0.05); } },
        // 23 · In the fifties, a statistician finds the thesis: flash time jump to the 1950s campus street at sunset
        { set: "campus", word: [11, "In"], trans: "flash", light: "sunset", cam: CAM.fit([0.4, 1.3, 2.6], { w: 3.0, a0: -14, a1: -6, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.cards.forEach((c) => (c.visible = false)); S.actor("jimmie", { x: -0.1, z: 2.7, expr: f > tFinds ? "grin" : "neutral", prop: "paper", look: 0.2 });
            S.pop("label", tFifties - 2, 50, { x: -0.1, y: 2.25, z: 2.7, w: 1.0, h: 0.36, text: "1950s", bg: INK, col: GOLD, hold: true }); S.pop("bulb", tFinds + 2, 20, { x: 0.25, y: 2.0, z: 2.7, w: 0.3, h: 0.36 }); } },
        // 24 · and mails postcards about it: postcards stream out of the mailbox into the sky
        { set: "campus", word: [11, "mails"], lead: 2, light: "sunset", cam: CAM.fit([0.5, 1.8, 2.8], { w: 2.6, a0: 12, a1: 6, e0: 2, e1: 12, push: 0.06 }),
          act: (S, u, f) => { H.cards.forEach((c, i) => { const k = E.clamp((f - tMails - i * 4) / 40); c.visible = k > 0; if (k > 0) { c.position.set(0.9 + 1.6 * k * Math.sin(i * 1.3), 1.2 + 3.2 * k, 2.6 - 2.5 * k * ((i % 3) * 0.5 + 0.3)); c.rotation.set(f * 0.1 + i, i, Math.sin(f * 0.2 + i) * 0.5); } });
            S.actor("jimmie", { x: 0.2, z: 3.0, expr: "laugh", prop: "up", look: 0.3 }); S.say("Read this!", tMails - 6, 34, { x: -0.4, y: 2.25, z: 3.1, w: 1.0, h: 0.38, tail: "right" }); } },
        // 25 · Half a century late, the market got the news: dissolve to the Bourse in cold light, a postcard flutters down
        { set: "bourse", word: [12, "Half"], trans: "dissolve", light: "cold", cam: CAM.fit([0.2, 1.6, 0.8], { w: 3.0, a0: 10, a1: 4, elev: 8, push: 0.08 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tHalf, tGot + 8)); bourse(f, { card: [E.lerp(0.9, 0.35, k) + 0.15 * Math.sin(f * 0.15), E.lerp(4.0, 1.45, k), 1.0], cardR: (1 - k) * Math.sin(f * 0.2) });
            S.actor("trader", { key: "a", x: 0.0, z: 1.0, expr: "neutral", prop: "up", look: 0.1 }); S.pop("label", tCentury - 2, 50, { x: -0.4, y: 3.0, z: 0.6, w: 1.9, h: 0.34, text: "HALF A CENTURY LATE", bg: CREAM, col: INK, hold: true }); } },
        // 26 · got the news.: insert, the trader reads the card, shock
        { set: "bourse", word: [12, "got"], lead: 2, light: "cold", coc: 11, cam: CAM.fit([0.1, 1.55, 1.1], { w: 1.5, a0: -8, a1: -3, elev: 3, push: 0.1 }),
          act: (S, u, f) => { bourse(f, { card: [0.3, 1.45, 1.3], cardR: 0 }); S.actor("trader", { key: "a", x: 0.0, z: 1.0, expr: f > tNews ? "shock" : "neutral", prop: "hold", look: 0.1 }); S.pop("exclaim", tNews, 18, { x: -0.3, y: 2.05, z: 1.0, w: 0.22, h: 0.36 }); } },
        // 27 · Nobody could have predicted that.: the trader leans on the crystal ball — it shatters on "that."
        { set: "bourse", word: [13, "Nobody"], lead: 2, light: "cold", cam: CAM.fit([1.1, 1.35, 0.9], { w: 2.3, a0: 12, a1: 6, elev: 5, push: 0.1 }),
          act: (S, u, f) => { bourse(f, { ft: true, smash: f >= tThat + 2 ? 1 : 0, ballCol: f > tPredicted ? "#ffd84a" : "#9fd8ff" }); S.actor("trader", { key: "a", x: 0.6, z: 1.3, expr: f > tThat + 2 ? "shock" : "nervous", prop: "chin", look: 0.5 });
            S.kick(tThat + 2, 0.16); S.pop("impact", tThat + 2, 26, { x: 1.5, y: 1.55, z: 0.7, w: 1.0, h: 0.55, text: "CRASH!" }); S.pop("stars", tThat + 3, 20, { x: 1.5, y: 1.2, z: 0.7, w: 0.9, h: 0.6 }); } },
        // 28 · Follow…: calm golden Bourse steps, Louis low in frame, smiling, pointing up at the card
        { set: "bourse", word: [14, "Follow."], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.2, 1.7, 0.9], { w: 2.6, a0: -8, a1: -10, elev: 2, push: 0.03 }),
          act: (S, u, f) => { bourse(f, { p: "101,20" }); S.actor("louis", { x: 0.2, z: 1.0, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
