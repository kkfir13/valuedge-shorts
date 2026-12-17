// "Four in a Hundred" — Hendrik Bessembinder, "Do stocks outperform Treasury bills?" (Journal of Financial Economics 2018;
// CRSP U.S. common stocks 1926-2016): about 58% of stocks had lifetime buy-and-hold returns below one-month Treasury bills;
// the median stock stayed in the database 7.5 years; the best ~4% of companies (1,092) account for the entire net gain;
// 86 stocks for half of it; the other ~96% together matched T-bills. Mechanism: skewness (a loss stops at -100%, a gain
// does not) plus compounding. Sources: the JFE abstract (RePEc), ASU W. P. Carey news and blog pages, Alpha Architect,
// O'Connell et al. (Strathclyde 2026).
// Invented for illustration: Lucky Lou, the barker, the fair, the piggy-bank race, the station board names, the cards,
// the orchard and the scale. The professor is never shown (living person): only his archive and magnifying glass.
// Worlds: a 1920s fairground midway at night with a giant raffle drum of every stock (frame 0: tickets fly at the camera);
// the fair's pig-race pen; a card-catalogue archive hall with a wall of 26,000 stock tiles; a railway station hall whose
// departure board lists and delists stocks; a kid's bedroom with a trading-card pack (analogy); a golden orchard of 100
// potted saplings (mechanism, push-through); a plum stage with a giant balance scale (twist and payoff).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#c8383a", GREEN = "#2f8a52", NAVY = "#1c2a52", PLUM = "#5a2a5a", TEAL = "#1f6f6a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;

  // ---- painters ----
  const NAMES = ["RADIO CORP", "ICE & COAL", "ZEPPELIN LINES", "BUGGY WHIP CO", "SODA FOUNTAIN", "TYPEWRITER INC", "AIR MAIL CO", "ROLLER RINK"];
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#16181f"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = GOLD; c.font = font(h, 0.085); c.fillText("STOCK EXCHANGE · DEPARTURES", w / 2, h * 0.08);
    NAMES.slice(0, 6).forEach((n, i) => { const y = h * (0.22 + i * 0.13); c.textAlign = "left"; c.fillStyle = "#e8e4d8"; c.font = font(h, 0.07); c.fillText(n, w * 0.05, y);
      const gone = (q.k ?? 0) > i / 6; c.textAlign = "right"; c.fillStyle = gone ? "#ff6a5a" : "#7ee08a"; c.fillText(gone ? "DELISTED" : "LISTED", w * 0.95, y); }); };
  const gridPaint = (c, w, h, q) => { c.fillStyle = "#efe6cf"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = font(h, 0.08); c.fillText("EVERY US STOCK · 1926–2016", w / 2, h * 0.07);
    const cols = 26, rows = 14, cw = (w * 0.92) / cols, ch = (h * 0.74) / rows;
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const i = r * cols + k, red = E.hash(i * 3.7 + 1) < 0.58 * Math.min(1, q.red ?? 0);
      c.fillStyle = red ? "#d8473f" : "#4a7aa8"; c.fillRect(w * 0.04 + k * cw + 2, h * 0.15 + r * ch + 2, cw - 4, ch - 4); }
    if (q.note) { c.fillStyle = RED; c.font = font(h, 0.075); c.fillText(q.note, w / 2, h * 0.94); } };
  const billPaint = (c, w, h) => { c.fillStyle = "#e9f0e2"; c.fillRect(0, 0, w, h); c.strokeStyle = "#2f6a4a"; c.lineWidth = 18; c.strokeRect(14, 14, w - 28, h - 28); ctr(c);
    c.fillStyle = "#2f6a4a"; c.font = font(h, 0.13, true); c.fillText("TREASURY BILL", w / 2, h * 0.24); c.font = font(h, 0.1, true); c.fillText("ONE MONTH", w / 2, h * 0.46);
    c.fillStyle = INK; c.font = font(h, 0.2); c.fillText("I.O.U.", w / 2, h * 0.74); };
  const cardPaint = (c, w, h, q) => { const rare = q.kind === "rare"; c.fillStyle = rare ? GOLD : "#c9c6bd"; c.fillRect(0, 0, w, h); c.strokeStyle = rare ? "#fff6c8" : "#8a877e"; c.lineWidth = 22; c.strokeRect(11, 11, w - 22, h - 22); ctr(c);
    c.fillStyle = rare ? "#c8383a" : "#7a776e"; c.font = font(h, rare ? 0.42 : 0.2); c.fillText(rare ? "★" : "DUD", w / 2, h * 0.45); c.fillStyle = INK; c.font = font(h, 0.1); c.fillText(rare ? "RARE" : q.name ?? "", w / 2, h * 0.82); };

  return {
    cast: {
      lou: { jacket: "#d9a23a", pants: "#3b3f52", boots: "#3a2418", hat: "bowler", skin: "#f2c8a0", moustache: "#6a4a2a", buttons: "#5a3a24" },
      barker: { jacket: "#c8383a", pants: "#2a2d38", boots: "#1a1414", hat: "tophat", skin: "#c98a5c", buttons: GOLD, pins: true },
    },
    sets: {
      // 1920s fairground midway at night: striped tents, light-bulb signs, the giant raffle drum of every stock
      fair: (B) => {
        B.set.landscape({ kind: "meadow", count: 8, seed: 11, clear: 14 });
        B.box(8, 0.03, 60, "dirt", 0, 0, -10, { cast: false });
        const tent = (x, z, c1, c2, s = 1) => { const g = B.grp(x, 0, z, 0, s); B.cyl(1.8, 1.8, 2.0, `stripes:${c1}:${c2}`, 0, 0, 0, { in: g, seg: 16 }); B.cone(2.1, 1.8, c1, 0, 2.0, 0, { in: g, seg: 16 }); B.ball(0.12, GOLD, 0, 3.9, 0, { in: g }); };
        tent(-5.5, -6, "#c8383a", "#f6f1e4"); tent(5.8, -9, "#2f5fb5", "#f6f1e4"); tent(-6.5, -16, "#2f8a52", "#f2c14e", 1.2); tent(7, -18, "#c8383a", "#f2c14e", 1.3);
        B.prop.bulbSign({ x: 0, y: 4.4, z: -7.5, w: 5.2, h: 0.9, text: "STOCK RAFFLE", bg: "#2a1a2a", fg: "#ffd84a" });
        for (const sx of [-2.5, 2.5]) B.box(0.16, 4.4, 0.16, "#3a2a20", sx, 0, -7.5);
        // the drum: a striped cylinder on a stand, axis along x
        B.box(0.2, 2.0, 0.2, "#5a3a24", -1.5, 0, -5); B.box(0.2, 2.0, 0.2, "#5a3a24", 1.5, 0, -5); B.box(3.4, 0.2, 1.4, "planks:#7a4a2c", 0, 0, -5);
        H.drum = B.dyn(B.grp(0, 2.25, -5, 0, 1)); const dc = B.cyl(1.05, 1.05, 2.6, "stripes:#f2c14e:#c8383a", 0, -1.3, 0, { in: H.drum, seg: 20 }); dc.rotation.z = Math.PI / 2; dc.position.set(1.3, 0, 0);
        B.plate(2.0, 0.6, B.textTex("EVERY US STOCK", NAVY, CREAM, 900, 270), 0, 0, 1.07, { in: H.drum, d: 0.02 });
        for (const [x, z] of [[-3.6, -2], [3.6, -2], [-3.6, -12], [3.6, -12]]) B.prop.lampPost({ x, z, glow: "#ffd890", light: true, intensity: 6 });
        // pig-race pen, further down the midway
        B.prop.fence({ x: 0, z: -26, len: 8 }); B.prop.fence({ x: -4, z: -23, len: 6, ry: Math.PI / 2 }); B.prop.fence({ x: 4, z: -23, len: 6, ry: Math.PI / 2 });
        B.box(8, 0.04, 6, "sand:#c8a070", 0, 0, -23, { cast: false });
        B.box(0.3, 0.03, 6, "#f4efe2", -2.6, 0.01, -23, { cast: false });
        for (const sx of [-2.6]) { B.box(0.1, 1.6, 0.1, "#e8e2d0", sx, 0, -25.6); B.box(0.1, 1.6, 0.1, "#e8e2d0", sx, 0, -20.4); }
        B.plate(1.2, 0.35, B.textTex("FINISH", RED, CREAM, 700, 200), -2.6, 1.7, -23, { d: 0.03, ry: Math.PI / 2 });
        B.prop.sign({ x: 0, y: 0, z: -26.3, w: 2.6, h: 0.5, text: "THE BIG RACE", bg: GOLD, fg: INK, post: true });
        for (let i = 0; i < 3; i++) B.prop.crate({ x: 1.2 + i * 0.9, z: -25.4, label: "HAY" });
        H.pig = B.prop.piggy({ x: 2.4, z: -23.9, ry: Math.PI, size: 0.9 });
        H.pigSign = B.dyn(B.plate(0.9, 0.3, B.textTex("T-BILLS", "#2f6a4a", CREAM, 600, 200), 2.4, 1.2, -23.9, { d: 0.02 }));
        // Lou's stock: a little rocket cart
        H.rocket = B.dyn(B.grp(2.4, 0, -22.5, 0, 1)); B.cyl(0.22, 0.22, 1.0, RED, 0, 0.3, 0, { in: H.rocket, rz: Math.PI / 2 }).position.set(-0.5, 0.42, 0);
        B.cone(0.22, 0.4, CREAM, -0.7, 0.42, 0, { in: H.rocket }).rotation.z = Math.PI / 2;
        for (const wx of [-0.3, 0.3]) for (const wz of [-0.22, 0.22]) B.cyl(0.12, 0.12, 0.06, "#222", wx, 0.12, wz, { in: H.rocket, rx: Math.PI / 2 });
        B.plate(0.8, 0.22, B.textTex("LOU'S STOCK", NAVY, CREAM, 700, 200), 0, 0.75, 0.05, { in: H.rocket, d: 0.02 });
        B.lamp(0, 6, 0, "#ffc890", 0.7, 30); B.lamp(0, 5, -20, "#ffd8a0", 0.8, 20);
      },
      // archive hall: card-catalogue cabinets and the wall of every stock
      archive: (B) => {
        B.set.room({ style: "library", w: 11, d: 8, h: 4.6, door: false });
        H.grid = live(B, 5.6, 3.0, 0, 2.5, -3.9, gridPaint, { frame: "#4a2e1c" });
        for (const sx of [-4.2, 4.2]) { const cab = B.grp(sx, 0, -3.0, 0, 1); B.box(1.6, 2.4, 0.9, "floor:#7a5232", 0, 0, 0, { in: cab });
          for (let r = 0; r < 6; r++) for (let k = 0; k < 3; k++) { B.box(0.44, 0.3, 0.04, "#a8784a", -0.5 + k * 0.5, 0.2 + r * 0.36, 0.46, { in: cab }); B.box(0.12, 0.05, 0.03, "#c9a44a", -0.5 + k * 0.5, 0.33 + r * 0.36, 0.49, { in: cab }); } }
        B.prop.table({ x: 0, z: -1.2, w: 2.6, d: 1.0 });
        for (let i = 0; i < 6; i++) B.box(0.3, 0.02 + i * 0.012, 0.42, "#f6f1e4", -0.8 + i * 0.3, 0.78, -1.2);
        H.glass = B.dyn(B.grp(0.3, 0.95, -1.1, 0, 1)); B.cyl(0.24, 0.24, 0.04, "#c9a44a", 0, 0, 0, { in: H.glass, rx: Math.PI / 2, seg: 24 }); B.cyl(0.21, 0.21, 0.05, "glass:#cfe8f4", 0, 0, 0, { in: H.glass, rx: Math.PI / 2, seg: 24 }); B.cyl(0.03, 0.03, 0.35, "#5a3a24", 0.22, -0.4, 0, { in: H.glass, rz: 0.6 });
        H.bill = live(B, 1.1, 0.6, 1.0, 0.82, -1.0, billPaint, { frame: "#2f6a4a", rx: -Math.PI / 2.4 });
        B.prop.lamp({ kind: "desk", x: -1.0, y: 0.78, z: -1.5, intensity: 4 });
        for (let i = 0; i < 2; i++) B.prop.lamp({ kind: "hang", x: -2 + i * 4, y: 4.6, z: -1.2, col: "#2f5f3a", cord: 0.8, intensity: 2.6 });
        B.lamp(0, 3.6, 2.4, "#ffe8c8", 0.8, 16);
      },
      // railway station hall: the departure board of listings, a big clock, a train at the platform
      station: (B) => {
        B.set.room({ style: "bank", wall: "brick:#9a5a42", floor: "tiles:#d8cfbc:#5a4a3a", w: 14, d: 10, h: 7, door: false });
        H.board = live(B, 4.8, 3.0, -1.4, 3.0, -4.9, boardPaint, { frame: "#2a2a30" });
        H.clock = B.prop.clock({ x: 3.0, y: 5.4, z: -4.9, r: 0.8 });
        B.plate(4.6, 0.6, B.textTex("CENTRAL STATION", NAVY, CREAM, 1200, 160), -1.4, 6.2, -4.88, { d: 0.03 });
        H.train = B.dyn(B.grp(5.2, 0, 0, 0, 1)); B.box(2.4, 2.6, 14, "metal:#2f5f4a", 0, 0.3, -1, { in: H.train });
        for (let i = 0; i < 6; i++) B.plate(0.9, 0.8, "glass:#ffe8a8:lit", -1.22, 1.9, 4.5 - i * 2.2, { in: H.train, d: 0.02, ry: -Math.PI / 2 });
        B.box(2.6, 0.2, 14, "#1a1a1a", 0, 2.9, -1, { in: H.train });
        B.box(3, 0.25, 30, "concrete:#a8a49c", 5.2, 0, -1, { cast: false });
        B.prop.bench({ x: -3.6, z: -1.6 }); B.prop.bench({ x: -0.4, z: -2.2 });
        for (let i = 0; i < 3; i++) B.prop.lamp({ kind: "hang", x: -4 + i * 3.4, y: 7, z: -1.6, col: "#3a3a40", cord: 1.6, intensity: 3.2 });
        B.lamp(0, 5, 3, "#fff0d0", 0.9, 22);
      },
      // a kid's bedroom: bed, posters, a trading-card pack
      bedroom: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#3f7aa8", floor: "floor:#a8743f", w: 8, d: 7, h: 3.6, windows: [2.4], door: false });
        const bed = B.grp(-0.4, 0, -2.2, 0, 1); B.box(2.6, 0.5, 1.6, "#7a4a2c", 0, 0, 0, { in: bed }); B.box(2.5, 0.18, 1.5, "#f6f1e4", 0, 0.5, 0, { in: bed }); B.box(2.5, 0.08, 1.52, "stripes:#c8383a:#f2c14e", 0.2, 0.62, 0, { in: bed }); B.box(0.12, 1.1, 1.6, "#7a4a2c", -1.3, 0, 0, { in: bed });
        B.prop.poster({ x: -1.8, y: 1.5, z: -3.45, w: 0.9, h: 1.2, text: "ROCKET!", bg: "#f2c14e", fg: RED }); B.prop.poster({ x: 0.2, y: 1.6, z: -3.45, w: 0.8, h: 1.0, text: "★", bg: TEAL, fg: CREAM });
        B.prop.rug({ x: 0, z: -0.3, w: 2.6, d: 1.8, col: "#2f8a52" }); B.prop.desk({ x: 2.6, z: -2.6, w: 1.4 }); B.prop.lamp({ kind: "desk", x: 2.9, y: 0.78, z: -2.7, intensity: 4 });
        H.box = B.dyn(B.grp(-0.9, 0.71, -1.9, 0.2, 1)); B.box(0.5, 0.3, 0.36, "#2f5fb5", 0, 0, 0, { in: H.box }); B.plate(0.44, 0.16, B.textTex("CARDS", GOLD, NAVY, 600, 220), 0, 0.15, 0.185, { in: H.box, d: 0.01 });
        H.cards = []; for (let i = 0; i < 6; i++) { const rare = i === 4; const cd = live(B, 0.32, 0.44, -0.1 + (i % 3) * 0.42, 0.75, -2.05 + Math.floor(i / 3) * 0.5, cardPaint, { frame: rare ? GOLD : "#8a877e", rx: -Math.PI / 2, init: { kind: rare ? "rare" : "dud", name: ["DUD", "MEH", "DUD", "NOPE", "", "DUD"][i] } }); H.cards.push(cd); }
        H.bigCard = live(B, 0.6, 0.84, 0.6, 1.25, -1.0, cardPaint, { frame: GOLD, init: { kind: "rare" } });
        B.lamp(0, 3.0, 2.0, "#ffe8c8", 0.8, 14);
      },
      // golden orchard: a grid of 100 potted saplings; four grow into giants
      orchard: (B) => {
        B.set.landscape({ kind: "farm", count: 10, seed: 41, clear: 16 });
        H.pots = []; H.giants = [];
        const GI = new Set([23, 47, 68, 81]);
        for (let i = 0; i < 100; i++) { const x = -4.5 + (i % 10), z = -1 - Math.floor(i / 10); B.cyl(0.16, 0.12, 0.24, "#b8643a", x, 0, z, { seg: 10 });
          if (GI.has(i)) { const t = B.prop.tree({ x, y: 0.2, z, kind: "oak", ry: i, s: 0.08, col: "#4f9a3a" }); H.giants.push({ t, x, z }); }
          else if (i === 15) { H.wither = B.dyn(B.grp(x, 0.24, z, 0, 1)); B.cyl(0.02, 0.025, 0.3, "#6a4a2a", 0, 0, 0, { in: H.wither }); B.ball(0.14, "leaves:#6aa83a", 0, 0.36, 0, { in: H.wither }); H.witherX = x; H.witherZ = z; }
          else { B.cyl(0.02, 0.025, 0.25, "#6a4a2a", x, 0.24, z); B.ball(0.11, "leaves:#6aa83a", x, 0.55, z); } }
        H.zero = B.plate(1.6, 0.3, B.textTex("ZERO", "#3a2a20", CREAM, 600, 120), H.witherX, 0.16, H.witherZ + 0.45, { d: 0.02 });
        B.lamp(0, 8, 6, "#ffe0a0", 0.8, 40);
      },
      // plum stage: a giant balance scale
      scale: (B) => {
        B.set.stage({ floor: "#3a1a3a", back: PLUM });
        B.prop.pedestal({ x: 0, z: -0.6, r: 1.0, h: 0.3, col: "#e8dcc8" });
        H.scale = B.prop.scale({ x: 0, y: 0.3, z: -0.6, s: 3.2 });
        H.pile = B.dyn(B.grp(0, 0, 0, 0, 1, H.scale.pans[0]));
        for (let i = 0; i < 24; i++) B.box(0.07, 0.1, 0.02, i % 3 ? "#9a968e" : "#b8b4aa", -0.2 + (i % 6) * 0.08, -0.47 + Math.floor(i / 6) * 0.07, (E.hash(i) - 0.5) * 0.15, { in: H.pile });
        B.plate(0.5, 0.12, B.textTex("96 IN 100", "#3a3a40", CREAM, 600, 150), 0, -0.1, 0.1, { in: H.pile, d: 0.01 });
        H.spig = B.prop.piggy({ x: 2.5, y: 16, z: -0.6, ry: -Math.PI / 2, size: 1.1 });
        H.spigSign = B.dyn(B.plate(1.3, 0.38, B.textTex("T-BILLS", "#2f6a4a", CREAM, 700, 200), 2.5, 17.4, -0.1, { d: 0.02 }));
        for (let i = 0; i < 30; i++) B.ball(0.04, "#ffe8b0", -12 + E.hash(i) * 24, 4 + E.hash(i + 9) * 10, -12 - E.hash(i + 4) * 1.5, { cast: false });
        B.lamp(0, 7, 5, "#ffd0f0", 1.0, 24);
      },
    },
    shots: (() => {
      const tMost = W(0, "Most"), tLost = W(0, "lost"), tBoring = W(0, "boring"), tBills0 = W(0, "bills."),
        tA1 = W(1, "A"), tChecked = W(1, "checked"), tEvery1 = W(1, "every"), tNineteen = W(1, "nineteen"),
        tImagine = W(2, "Imagine"), tLucky = W(2, "Lucky"), tPicking = W(2, "picking"), tRandom = W(2, "random."),
        tThe3 = W(3, "The"), tJust3 = W(3, "just"), tSeven = W(3, "seven"), tYears = W(3, "years."),
        tAnd4 = W(4, "And"), tHalf4 = W(4, "half"), tWorse = W(4, "worse"), tOneMonth = W(4, "one-month"), tIOU = W(4, "IOU."),
        tLous = W(5, "Lou's"), tLoses = W(5, "loses"), tRace = W(5, "race"), tSleeping = W(5, "sleeping"), tBank = W(5, "bank."),
        tSo6 = W(6, "So"), tAnyone = W(6, "anyone"), tRich = W(6, "rich?"),
        tYou7 = W(7, "You"), tPack = W(7, "pack"), tCards7 = W(7, "cards."),
        tMost8 = W(8, "Most"), tDuds = W(8, "duds,"), tShiny = W(8, "shiny"), tWorth = W(8, "worth"), tBox = W(8, "box."),
        tA9 = W(9, "A"), tLose9 = W(9, "lose"), tPaid = W(9, "paid,"), tWinner = W(9, "winner"), tHundredfold = W(9, "hundredfold."),
        tJust10 = W(10, "Just"), tEighty = W(10, "eighty-six"), tHalf10 = W(10, "half"), tWealth = W(10, "wealth."),
        tThe11 = W(11, "The"), tCame = W(11, "came"), tFour = W(11, "four"), tHundred = W(11, "hundred."),
        tAnd12 = W(12, "And"), tNinety = W(12, "ninety-six,"), tTogether = W(12, "together?"),
        tThey = W(13, "They"), tTied = W(13, "tied"), tTreasury13 = W(13, "Treasury"), tBills13 = W(13, "bills."),
        tWould = W(14, "Would");

      // ---- helpers ----
      const fair = (f, o = {}) => { H.drum.rotation.x = (o.spin ?? 1) * f * 0.12; };
      const race = (f, k, kr) => { H.pig.position.x = E.lerp(2.4, -3.2, k); H.pigSign.position.x = H.pig.position.x; H.pig.rotation.z = 0.03 * Math.sin(f * 0.1);
        H.rocket.position.x = E.lerp(2.4, -0.6, kr) ; H.rocket.position.y = Math.abs(Math.sin(f * 0.5)) * 0.12; H.rocket.rotation.z = 0.15 * Math.sin(f * 0.7); };
      const grow = (k) => H.giants.forEach(({ t }, i) => t.scale.setScalar(E.lerp(0.08, 1.15 + i * 0.12, Math.max(0, Math.min(1, k)))));
      const scl = (a) => H.scale.tilt(a);

      return [
        // 0 · frame 0: the camera rushes up the night midway toward the spinning raffle drum, tickets flying at the lens; hook title
        { set: "fair", f: 0, light: "neon", cam: CAM.keys([[0, { p: [0.6, 2.4, 9], t: [0, 2.6, -6], fov: 50 }], [1, { p: [0.3, 2.3, 1.6], t: [0, 2.2, -5], fov: 46 }]]),
          act: (S, u, f) => { fair(f); S.actor("barker", { x: 1.9, z: -4.6, expr: "laugh", prop: "wave", wave: (f * 0.06) % 1, look: -0.3 });
            for (let i = 0; i < 4; i++) S.fx("paper", { x: -1.2 + i * 0.8, y: 2.4 + 0.4 * Math.sin(f * 0.1 + i), z: -3.6 + ((f * 0.12 + i * 1.7) % 6), w: 0.5, h: 0.35 });
            S.pop("label", 0, 64, { x: 0, y: 4.0, z: -2.2, w: 3.6, h: 0.7, text: "MOST STOCKS LOST TO CASH", bg: RED, col: CREAM, hold: true }); S.sfx("whoosh", 1); } },
        // 1 · lost to boring Treasury bills: whip down the midway to the pig pen, a fat piggy bank sleeping by a T-BILLS sign
        { set: "fair", word: [0, "lost"], trans: "whip", dir: 1, light: "neon", coc: 9, cam: CAM.fit([2.3, 0.8, -23.9], { w: 2.4, a0: 22, a1: 14, elev: 8, push: 0.1 }),
          act: (S, u, f) => { fair(f); race(f, 0, 0); S.pop("zz", tBoring, 50, { x: 2.0, y: 1.7, z: -23.9, w: 0.6, h: 0.6, hold: true }); S.pop("label", tBills0 - 2, 30, { x: 2.3, y: 2.25, z: -23.9, w: 1.6, h: 0.32, text: "BASICALLY CASH", bg: GOLD, col: INK, hold: true }); } },
        // 2 · A finance professor checked every US stock: whip into the archive hall, the wall of stock tiles, a magnifying glass sweeps
        { set: "archive", word: [1, "A"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([0, 2.2, -2.6], { w: 6.4, a0: -10, a1: -2, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.grid.draw({}); H.glass.position.x = 0.3 + 0.5 * Math.sin(f * 0.07); S.pop("label", tChecked, 60, { x: 0, y: 4.35, z: -3.6, w: 4.0, h: 0.42, text: "A FINANCE PROFESSOR'S CHECK", bg: NAVY, col: CREAM, hold: true }); } },
        // 3 · every US stock since 1926: insert on the tile wall, the glass sweeps over it
        { set: "archive", word: [1, "every"], lead: 2, light: "lamp", steady: true, coc: 11, cam: CAM.fit([0.6, 2.6, -3.9], { w: 2.4, a0: 6, a1: -4, elev: 0, push: 0.1 }),
          act: (S, u, f) => { H.grid.draw({}); S.pop("label", tNineteen - 4, 60, { x: 0.6, y: 1.6, z: -3.7, w: 2.0, h: 0.34, text: "25,000+ STOCKS", bg: RED, col: CREAM, hold: true }); S.pop("ring", tEvery1, 20, { x: 0.6, y: 2.6, z: -3.8, w: 1.4, h: 1.4 }); } },
        // 4 · Imagine you're Lucky Lou: dissolve back to the fair, Lou in front of the drum, the barker grins
        { set: "fair", word: [2, "Imagine"], trans: "dissolve", light: "neon", cam: CAM.fit([0.2, 1.6, -3.6], { w: 4.0, a0: -12, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { fair(f); S.actor("lou", { x: -0.6, z: -3.0, expr: "grin", look: 0.3 }); S.actor("barker", { x: 1.2, z: -3.4, expr: "laugh", prop: "point", look: -0.4 });
            S.pop("label", tLucky, 60, { x: -0.6, y: 2.25, z: -3.0, w: 1.7, h: 0.34, text: "LUCKY LOU (YOU)", bg: GOLD, col: INK, hold: true }); S.say("Pick any one!", tImagine, 34, { x: 1.4, y: 2.4, z: -3.4, w: 1.3, h: 0.46, tail: "left" }); } },
        // 5 · picking one at random: close, Lou pulls a ticket out of the drum, sparkles
        { set: "fair", word: [2, "picking"], lead: 2, light: "neon", coc: 10, cam: CAM.fit([-0.4, 1.7, -3.4], { w: 2.2, a0: 14, a1: 8, elev: 4, push: 0.12 }),
          act: (S, u, f) => { fair(f, { spin: f < tPicking + 10 ? 1 : 0 }); S.actor("lou", { x: -0.6, z: -3.0, expr: "laugh", prop: "paper", look: 0.2 });
            S.pop("sparks", tPicking + 6, 20, { x: -0.3, y: 1.6, z: -2.7, w: 0.8, h: 0.5 }); S.say("This one!", tRandom - 6, 30, { x: -0.1, y: 2.35, z: -2.8, w: 1.0, h: 0.42, tail: "left" }); } },
        // 6 · The typical stock stayed listed: whip to the railway station hall, the departure board
        { set: "station", word: [3, "The"], trans: "whip", dir: -1, light: "interior", cam: CAM.fit([-0.6, 2.6, -3.0], { w: 7.0, a0: -10, a1: -2, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.board.draw({ k: 0 }); H.clock.time(9 + (f - S.a) * 0.01); S.actor("lou", { x: -2.6, z: -1.2, expr: "neutral", prop: "paper", look: 0.4 }); } },
        // 7 · just seven and a half years: close on the board, names flip to DELISTED, the train pulls away
        { set: "station", word: [3, "just"], lead: 2, light: "interior", coc: 9, cam: CAM.fit([0.4, 2.6, -3.2], { w: 6.4, a0: 14, a1: 6, elev: 2, push: 0.06 }),
          act: (S, u, f) => { const k = E.prog(f, tSeven, tYears + 12); H.board.draw({ k: Math.floor(k * 6) / 6 + 0.001 }); H.clock.time(9 + k * 7.5); H.train.position.z = -E.easeIn(E.prog(f, tYears - 6, tYears + 30)) * 20;
            S.pop("label", tSeven - 2, 50, { x: -1.4, y: 1.05, z: -4.6, w: 3.6, h: 0.5, text: "TYPICAL STAY: 7½ YEARS", bg: GOLD, col: INK, hold: true }); S.sfx("whoosh", tYears); } },
        // 8 · And more than half did worse: whip back to the archive, tiles turn red
        { set: "archive", word: [4, "And"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([0, 2.4, -3.0], { w: 5.8, a0: 8, a1: 0, elev: 3, push: 0.08 }),
          act: (S, u, f) => { const k = E.prog(f, tHalf4 - 6, tWorse + 10); H.grid.draw({ red: Math.round(k * 10) / 10, note: k >= 1 ? "58% LOST TO T-BILLS" : "" });
            S.pop("label", tWorse, 50, { x: 0, y: 4.35, z: -3.6, w: 3.4, h: 0.42, text: "MORE THAN HALF", bg: RED, col: CREAM, hold: true }); } },
        // 9 · than a one-month government IOU: insert on the Treasury bill lying on the table
        { set: "archive", word: [4, "one-month"], lead: 3, light: "lamp", steady: true, coc: 12, cam: CAM.fit([1.0, 0.85, -1.0], { w: 1.4, a0: 4, a1: -4, elev: 40, push: 0.1 }),
          act: (S, u, f) => { H.grid.draw({ red: 1, note: "58% LOST TO T-BILLS" }); S.pop("stars", tIOU, 22, { x: 1.0, y: 1.0, z: -1.0, w: 1.0, h: 0.4 }); } },
        // 10 · Lou's thrilling stock loses a race: whip to the pig-race pen, the rocket cart sputters, the piggy bank slides along asleep
        { set: "fair", word: [5, "Lou's"], trans: "whip", dir: -1, light: "neon", cam: CAM.fit([0, 1.0, -22.6], { w: 6.4, a0: 8, a1: 2, elev: 12, push: 0.06 }),
          act: (S, u, f) => { const k = E.prog(f, tLous, tBank + 6); race(f, k * 0.62, Math.min(1, k * 1.6) * (k > 0.55 ? 0.6 : 1));
            S.actor("lou", { x: 3.3, z: -20.4, expr: "laugh", prop: "fists", look: -0.6 }); S.fx("smoke", { x: H.rocket.position.x + 0.6, y: 0.5, z: -22.5, w: 0.7, h: 0.7 });
            S.pop("zz", tLous, 60, { x: H.pig.position.x, y: 1.6, z: -23.9, w: 0.5, h: 0.5, hold: true }); } },
        // 11 · to a sleeping piggy bank: low at the finish, the snoozing pig crosses first, the rocket conks out, Lou's jaw drops
        { set: "fair", word: [5, "sleeping"], lead: 2, light: "neon", steady: true, coc: 9, cam: CAM.fit([-2.2, 0.8, -23.3], { w: 3.0, a0: 18, a1: 10, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const k = E.prog(f, tSleeping - 10, tBank + 4); race(f, 0.62 + k * 0.4, 0.6); H.rocket.rotation.z = 0.5; H.rocket.position.y = 0;
            S.fx("smoke", { x: -0.2, y: 0.6, z: -22.5, w: 0.9, h: 0.9 }); S.pop("zz", tSleeping, 40, { x: H.pig.position.x, y: 1.5, z: -23.9, w: 0.5, h: 0.5, hold: true });
            S.kick(tBank, 0.08); S.pop("impact", tBank, 26, { x: -2.2, y: 2.0, z: -23.0, w: 1.6, h: 0.5, text: "PIG WINS" }); } },
        // 12 · So how did the stock market make anyone rich?: dissolve to Lou on a hay crate under the lights, question marks
        { set: "fair", word: [6, "So"], lead: 2, trans: "dissolve", light: "neon", cam: CAM.fit([2.4, 1.3, -19.8], { w: 2.8, a0: 20, a1: 10, elev: 6, push: 0.1 }),
          act: (S, u, f) => { race(0, 1, 0.6); S.actor("lou", { x: 2.2, z: -19.6, expr: "shock", prop: "shrug", look: 0.2 }); S.say("How?!", tSo6, 30, { x: 1.6, y: 2.3, z: -19.4, w: 0.8, h: 0.42, tail: "right" });
            S.pop("question", tAnyone, 40, { x: 2.8, y: 2.2, z: -19.6, w: 0.5, h: 0.7, hold: true }); } },
        // 13 · …make anyone rich?: crane up over the midway, the bulb sign glowing
        { set: "fair", word: [6, "anyone"], lead: 2, light: "neon", cam: CAM.crane([0, 2.6, -7], 9, 2.4, 6.5, 0.15),
          act: (S, u, f) => { fair(f); S.pop("question", tRich, 30, { x: 0, y: 5.6, z: -7.4, w: 0.8, h: 1.0 }); } },
        // 14 · You see, it's like a pack of trading cards: whip into a kid's bedroom, Lou rips open a pack
        { set: "bedroom", word: [7, "You"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([-0.4, 1.1, -1.4], { w: 3.0, a0: -10, a1: -4, elev: 10, push: 0.08 }),
          act: (S, u, f) => { H.box.rotation.z = f >= tPack ? 0.4 : 0; S.actor("lou", { x: 0.5, z: -0.6, mode: "sit", expr: "grin", prop: "hold", look: -0.5 });
            S.pop("burst", tPack, 16, { x: -0.8, y: 1.1, z: -1.8, w: 0.8, h: 0.6 }); H.bigCard.p.visible = false; } },
        // 15 · Most cards are duds: top-down on the bed, grey cards, DUD stamps
        { set: "bedroom", word: [8, "Most"], lead: 2, light: "golden", steady: true, coc: 11, cam: CAM.fit([0.3, 0.75, -1.8], { w: 1.6, a0: 0, a1: 6, elev: 35, push: 0.08 }),
          act: (S, u, f) => { H.bigCard.p.visible = false; H.cards[4].p.visible = f >= tShiny; S.pop("word", tDuds - 4, 30, { x: 0.3, y: 1.1, z: -1.5, w: 1.0, h: 0.35, text: "DUD", col: "#7a776e" }); } },
        // 16 · but one shiny card: the rare card glows
        { set: "bedroom", word: [8, "shiny"], lead: 3, light: "golden", steady: true, coc: 12, cam: CAM.fit([0.74, 0.78, -1.55], { w: 0.9, a0: 0, a1: 4, elev: 35, push: 0.1 }),
          act: (S, u, f) => { H.bigCard.p.visible = false; S.fx("glow", { x: 0.74, y: 0.8, z: -1.55, w: 0.8, h: 0.8 }); S.pop("sparks", tShiny, 20, { x: 0.74, y: 0.9, z: -1.55, w: 0.8, h: 0.5 }); } },
        // 17 · is worth more than the whole box: Lou holds the rare card up next to the box, laughing
        { set: "bedroom", word: [8, "worth"], lead: 2, light: "golden", cam: CAM.fit([0.2, 1.2, -0.9], { w: 2.4, a0: 12, a1: 6, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.cards[4].p.visible = false; S.actor("lou", { x: -0.3, z: -0.6, mode: "sit", expr: "laugh", prop: "up", look: 0.4 }); S.fx("glow", { x: 0.6, y: 1.25, z: -0.95, w: 0.9, h: 0.9 });
            S.pop("label", tBox - 6, 40, { x: 0.2, y: 2.05, z: -0.9, w: 2.2, h: 0.34, text: "WORTH MORE THAN THE BOX", bg: GOLD, col: INK, hold: true }); } },
        // 18 · A stock can only lose what you paid: push-through into the golden orchard, one sapling withers down to ZERO
        { set: "orchard", word: [9, "A"], trans: "zoom", light: "golden", coc: 9, cam: CAM.fit([0.5, 0.5, -1.8], { w: 2.2, a0: -10, a1: -4, elev: 14, push: 0.1 }),
          act: (S, u, f) => { grow(0); const k = E.prog(f, tLose9, tPaid); H.wither.scale.set(1, Math.max(0.05, 1 - k), 1); H.wither.rotation.z = 0.5 * k;
            S.pop("arrow", tLose9, 30, { x: H.witherX - 0.5, y: 0.9, z: H.witherZ, w: 0.3, h: 0.5, dir: "down" });
            S.pop("label", tPaid - 4, 40, { x: H.witherX, y: 1.3, z: H.witherZ, w: 1.8, h: 0.32, text: "MAX LOSS: WHAT YOU PAID", bg: RED, col: CREAM, hold: true }); } },
        // 19 · but a winner can grow a hundredfold: a sapling shoots up into a giant tree, the camera cranes up with it
        { set: "orchard", word: [9, "but"], lead: 2, light: "golden", cam: CAM.keys([[0, { p: [-1.6, 0.9, 3.0], t: [-1.5, 0.6, -3], fov: 44 }], [1, { p: [-2.2, 3.0, 6.0], t: [-1.5, 2.6, -3], fov: 46 }]]),
          act: (S, u, f) => { H.wither.scale.set(1, 0.05, 1); grow(E.easeOut(E.prog(f, tWinner - 4, tHundredfold + 10)));
            S.pop("label", tHundredfold - 2, 40, { x: -1.5, y: 4.6, z: -3.0, w: 1.6, h: 0.6, text: "×100", bg: GREEN, col: CREAM, hold: true }); S.pop("sparks", tHundredfold, 20, { x: -1.5, y: 3.2, z: -3.0, w: 2, h: 1 }); } },
        // 20 · Just eighty-six stocks made half of all the wealth: whip to a wide orchard, gold coins rain from the giants
        { set: "orchard", word: [10, "Just"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0, 1.6, -5.5], { w: 12, a0: 14, a1: 6, elev: 14, push: 0.06 }),
          act: (S, u, f) => { H.wither.scale.set(1, 0.05, 1); grow(1); H.giants.forEach(({ x, z }, i) => S.pop("coin", tEighty + i * 4, 40, { x, y: 3.2, z, w: 1.2, h: 1.2 }));
            S.actor("lou", { x: 3.0, z: 0.3, expr: "shock", look: -0.5 });
            S.pop("label", tHalf10 - 2, 50, { x: 0, y: 5.6, z: -5.5, w: 4.6, h: 0.8, text: "86 STOCKS = HALF", bg: GOLD, col: INK, hold: true }); } },
        // 21 · The whole net gain came: low among the pots, the four giants glow
        { set: "orchard", word: [11, "The"], lead: 2, trans: "dissolve", light: "golden", cam: CAM.fit([0, 1.2, -4.5], { w: 6.0, a0: -24, a1: -14, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.wither.scale.set(1, 0.05, 1); grow(1); H.giants.forEach(({ x, z }, i) => S.pop("glow", tCame + i * 3, 40, { x, y: 2.6, z, w: 2.2, h: 2.2, hold: true })); } },
        // 22 · from about four companies in every hundred: overhead on the 10x10 grid, 4 IN 100
        { set: "orchard", word: [11, "four"], lead: 3, light: "golden", steady: true, cam: CAM.fit([0, 0.5, -5.5], { w: 10.5, a0: 0, a1: 4, elev: 72, push: 0.06 }),
          act: (S, u, f) => { H.wither.scale.set(1, 0.05, 1); grow(1); S.pop("label", tFour, 60, { x: 0, y: 10.0, z: -5.5, w: 6.0, h: 1.3, text: "4 IN 100", bg: GREEN, col: CREAM, hold: true });
            H.giants.forEach(({ x, z }, i) => S.pop("ring", tFour + i * 3, 20, { x, y: 4, z, w: 2.2, h: 2.2 })); } },
        // 23 · And the other ninety-six, all together? (twist): whip to the plum stage, the giant scale tips under the pile of 96
        { set: "scale", word: [12, "And"], trans: "whip", dir: -1, light: K.backdrop(PLUM, { hemi: 1.3 }), cam: CAM.fit([0, 3.4, -0.6], { w: 7.6, a0: -8, a1: 2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { scl(0.22 * E.easeOut(E.prog(f, tAnd12, tNinety + 6))); S.actor("lou", { x: -0.3, z: 2.6, expr: "nervous", prop: "chin", look: -0.4, scale: 1 });
            S.pop("question", tTogether, 40, { x: -2.3, y: 4.0, z: -0.4, w: 0.7, h: 0.9, hold: true }); } },
        // 24 · They only tied: closer on the low pan of 96, the empty high pan waits
        { set: "scale", word: [13, "They"], lead: 2, light: K.backdrop(PLUM, { hemi: 1.3 }), cam: CAM.fit([0.2, 3.6, -0.6], { w: 7.4, a0: 10, a1: 4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { scl(0.22); S.actor("lou", { x: -0.6, z: 2.6, expr: "nervous", look: -0.3 }); } },
        // 25 · the Treasury bills. (finale): the sleeping piggy bank drops onto the high pan; the scale slams level — TIE!
        { set: "scale", word: [13, "Treasury"], lead: 3, trans: "smash", light: K.backdrop(PLUM, { hemi: 1.3 }), cam: CAM.fit([0.6, 3.6, -0.6], { w: 8.2, a0: -6, a1: 0, elev: 5, push: 0.08 }),
          act: (S, u, f) => { const land = tBills13 + 2, k = E.easeIn(E.prog(f, tTreasury13 - 4, land)); const after = Math.max(0, f - land);
            const a = f < land ? 0.22 : 0.22 * Math.exp(-after * 0.2) * Math.cos(after * 0.5) * 0.25; scl(a);
            const panY = 0.3 + 1.4 * 3.2 - 0.52 * 3.2 + 2.5 * Math.sin(-a) * 0.0; H.spig.position.y = E.lerp(12, panY, k); H.spigSign.position.y = H.spig.position.y + 1.4;
            S.actor("lou", { x: -0.6, z: 2.6, expr: f >= land ? "shock" : "nervous", look: -0.2 });
            S.kick(land, 0.24); S.pop("impact", land, 30, { x: 0, y: 6.4, z: -0.3, w: 2.6, h: 0.9, text: "TIE!" }); S.pop("zz", land + 6, 40, { x: 2.5, y: panY + 1.4, z: -0.4, w: 0.5, h: 0.5, hold: true }); } },
        // 26 · cta: calm golden orchard, Lou low in frame, pleased, pointing up at the card
        { set: "orchard", word: [14, "Would"], lead: 2, steady: true, light: "golden", cam: CAM.fit([3.0, 1.95, 0.6], { w: 2.6, a0: -6, a1: -8, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.wither.scale.set(1, 0.05, 1); grow(1); S.actor("lou", { x: 3.0, z: 0.6, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
