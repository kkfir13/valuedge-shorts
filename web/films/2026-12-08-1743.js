// "They Were Refunds" — Ivar Kreuger, the Match King, and the dividends paid out of capital (1917-1932).
// Kreuger's group made about two thirds of the world's matches (Fortune 1933; Wikipedia); governments borrowed from him
// in exchange for match monopolies (Wikipedia loan list; Kramer & Previts; KPBS/Partnoy); Kreuger & Toll paid dividends
// of 20 per cent or more (Fortune 1933; Wikipedia "25% dividend record"); he died in Paris on 12 March 1932 and Price,
// Waterhouse audited the books (TIME 1933; Kramer & Previts); forged Italian government bonds (TIME; Fortune); the group
// paid in dividends more than four times what it earned, out of contributed capital (Senate testimony of George O. May in
// Kramer & Previts; Wikipedia 151 MSEK earned vs 668 MSEK paid 1917-1932).
// Invented for illustration: Gus the neighbour and his cigars, "you", the buddy and the ten dollars on the dock, the
// diplomats, the accountants' faces, every sign and the look of every room.
// Worlds: a Swedish match factory (conveyor of matchboxes, crates, a globe); a marble ministry hall with a long signing
// table; a sunny 1920s American front porch (mailbox, cheques, a little table) at noon, sunset and gold; a rainy Paris
// night street with one lit window; an auditors' mustard-walled ledger room; a lake dock at golden hour (analogy);
// an ochre metaphor stage with the KREUGER & TOLL money machine and EARNED / PAID OUT bars.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#c8323a", GOLD = "#f2c14e", CREAM = "#f6f1e4", BLUE = "#2f5fb5", GREEN = "#2f8a5a", OCHRE = "#b8742a", MINT = "#d8ecd0", MATCH = "#e8b83a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };
  const tx = (B, s, bg, fg, w, h) => B.textTex(s, bg, fg, 1024, Math.round((1024 * h) / w));
  const chq = (B, s = "DIVIDEND  $", w = 0.42, h = 0.2) => tx(B, s, MINT, GREEN, w, h);

  // a matchbox: yellow tray with a blue label
  const mbox = (B, x, y, z, s = 1, inG) => { const g = B.dyn(B.grp(x, y, z, 0, s, inG)); B.box(0.55, 0.16, 0.34, MATCH, 0, 0, 0, { in: g });
    B.plate(0.46, 0.12, tx(B, "MATCHES", BLUE, CREAM, 0.46, 0.12), 0, 0.08, 0.172, { in: g, d: 0.005 }); return g; };
  // Paris window: lit or dark
  const winPaint = (c, w, h, q) => { c.fillStyle = q.on ? "#ffd77a" : "#1a2236"; c.fillRect(0, 0, w, h); if (q.on) { c.fillStyle = "#ffeeb8"; c.fillRect(w * 0.1, h * 0.1, w * 0.8, h * 0.5); }
    c.strokeStyle = "#2a1e18"; c.lineWidth = 40; c.strokeRect(0, 0, w, h); c.lineWidth = 26; c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.moveTo(0, h * 0.45); c.lineTo(w, h * 0.45); c.stroke(); };
  // ornate bond certificate
  const bondPaint = (c, w, h) => { c.fillStyle = "#f3e6c4"; c.fillRect(0, 0, w, h); c.strokeStyle = "#6a7a3a"; c.lineWidth = 30; c.strokeRect(20, 20, w - 40, h - 40); c.lineWidth = 8; c.strokeRect(60, 60, w - 120, h - 120);
    c.fillStyle = "#3a4a2a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `bold ${Math.round(h * 0.13)}px Georgia, serif`; c.fillText("ITALIAN GOVERNMENT", w / 2, h * 0.3); c.fillText("BOND", w / 2, h * 0.48);
    c.font = `italic ${Math.round(h * 0.08)}px Georgia, serif`; c.fillText("signed ~~~~", w / 2, h * 0.75); c.fillStyle = "#b8303a"; c.beginPath(); c.arc(w * 0.82, h * 0.75, h * 0.09, 0, 7); c.fill(); };

  return {
    cast: {
      kreuger: { jacket: "#23263a", pants: "#23263a", boots: "#111111", hat: "hair", hair: "#3a2a1e", skin: "#f0c8a8", buttons: "#c9a44a", pins: CREAM },
      gus: { jacket: "#c8642a", pants: "#5a4a3a", boots: "#3a2418", hat: "bowler", cap: "#3a2a1e", skin: "#f2c9a0", moustache: "#6a4a2a", build: "stout", buttons: GOLD },
      you: { jacket: BLUE, pants: "#3a3a48", boots: "#2a2a2a", hat: "cap", cap: "#e0b030", capColor: "#e0b030", skin: "#c8925a" },
      buddy: { jacket: "#4a8a4a", pants: "#5a4a3a", boots: "#2a2a2a", hat: "beanie", cap: RED, capColor: RED, skin: "#f0c6a0" },
      dip1: { jacket: "#1a1a22", pants: "#2a2a30", boots: "#111111", hat: "tophat", cap: "#1a1a22", skin: "#e8b888", moustache: "#2a1a14", pins: RED },
      dip2: { jacket: "#4a4a5a", pants: "#3a3a44", boots: "#111111", hat: "bowler", cap: "#2a2a30", skin: "#f2cca8", moustache: "#8a8a8a", build: "stout", pins: GOLD },
      dip3: { jacket: "#5a2a3a", pants: "#3a2a30", boots: "#111111", hat: "hair", hair: "#d8d8d8", skin: "#f0c8a8", moustache: "#d8d8d8", pins: BLUE },
      worker: { jacket: "#3a5a8a", pants: "#2a3a5a", boots: "#2a2a2a", hat: "cap", cap: "#2a3a5a", capColor: "#2a3a5a", skin: "#f0c8a8" },
      acct1: { jacket: "#4a4a40", pants: "#3a3a34", boots: "#1a1a1a", hat: "cap", cap: GREEN, capColor: GREEN, skin: "#f0c8a8", moustache: "#3a2a1e" },
      acct2: { jacket: "#6a5040", pants: "#3a3028", boots: "#1a1a1a", hat: "cap", cap: GREEN, capColor: GREEN, skin: "#d8a878" },
      inv1: { jacket: "#8a5ab0", pants: "#30283a", boots: "#2a2a2a", hat: "hair", hair: "#c8642a", skin: "#f5c9a0" },
      inv2: { jacket: GREEN, pants: "#3a3a30", boots: "#2a2a2a", hat: "bowler", cap: "#2a2a2a", skin: "#a8744a" },
    },
    sets: {
      // Swedish match factory: brick hall, conveyor of matchboxes, crates, a giant striker box on a table, a globe
      factory: (B) => {
        B.set.room({ style: "factory", w: 12, d: 10, h: 5.5, windows: [-3.2, 3.2], door: false });
        B.box(9, 0.85, 1.0, "metal:#5a5e66", 0, 0, -1.8); B.box(9, 0.05, 0.9, "#2a2a30", 0, 0.85, -1.8);
        H.belt = []; for (let i = 0; i < 9; i++) H.belt.push(mbox(B, -4 + i, 0.9, -1.8));
        B.plate(5.2, 0.6, tx(B, "MATCH WORKS · SWEDEN", GOLD, INK, 5.2, 0.6), 0, 4.4, -4.82, { d: 0.04, edge: GOLD });
        for (const [cx, n] of [[-5.0, 3], [-4.1, 2], [4.4, 3], [5.2, 2]]) for (let j = 0; j < n; j++) B.prop.crate({ x: cx, y: j * 0.8, z: -3.8, label: "MATCHES" });
        B.prop.table({ x: 0, z: 0.8, w: 2.2, d: 1.2 });
        B.box(1.4, 0.45, 0.9, MATCH, 0, 0.78, 0.8); B.plate(1.2, 0.3, tx(B, "MATCHES", BLUE, CREAM, 1.2, 0.3), 0, 1.0, 1.255, { d: 0.01 });
        B.plate(0.86, 0.36, "#6a3a24", 0.705, 1.0, 0.8, { d: 0.01, ry: Math.PI / 2 });
        H.match = B.dyn(B.grp(0.8, 0.95, 1.2, 0, 1)); B.cyl(0.035, 0.035, 1.0, "#efd8a8", 0, 0, 0, { in: H.match }); B.ball(0.08, RED, 0, 1.02, 0, { in: H.match, sy: 1.3 });
        B.prop.pedestal({ x: 3.4, z: -0.4, r: 0.55, h: 0.8 }); H.globe = B.prop.globe({ x: 3.4, y: 0.8, z: -0.4, s: 2.0 });
        H.cheap = B.dyn(B.grp(-2.6, 0, 0.2, 0.2, 1)); B.box(1.1, 0.55, 0.7, MATCH, 0, 0, 0, { in: H.cheap }); B.plate(0.9, 0.24, tx(B, "MATCHES", BLUE, CREAM, 0.9, 0.24), 0, 0.3, 0.355, { in: H.cheap, d: 0.01 });
        B.plate(0.4, 0.3, tx(B, "1¢", CREAM, RED, 0.4, 0.3), 0.3, 0.75, 0.2, { in: H.cheap, d: 0.01, edge: RED });
        for (const cx of [-2.5, 2.5]) B.prop.lamp({ kind: "hang", x: cx, y: 5.5, z: -0.6, cord: 1.4, col: "#5a5e66", intensity: 3.0, dist: 10 });
        B.lamp(0, 3.8, 2.5, "#ffe8c8", 1.6, 10);
      },
      // marble ministry hall: long signing table, money bags, a scroll, red carpet, columns
      ministry: (B) => {
        B.set.room({ style: "bank", w: 12, d: 9, h: 5.5, windows: [-3.6, 3.6], door: false });
        B.prop.rug({ x: 0, z: 0, w: 3, d: 7, col: "#8c2a3a" });
        for (const sx of [-4.6, 4.6]) B.cyl(0.35, 0.4, 5.5, "marble:#e9e2d4", sx, 0, -3.4, { seg: 18 });
        B.plate(4.4, 0.6, tx(B, "MINISTRY OF FINANCE", "#2a3a5a", GOLD, 4.4, 0.6), 0, 4.3, -4.3, { d: 0.04, edge: GOLD });
        B.prop.table({ x: 0, z: -1.3, w: 4.0, d: 1.1, col: "floor:#5a3a24" });
        H.bags = [-1.1, 0, 1.1].map((bx) => B.prop.moneyBag({ x: bx, y: 0.78, z: -1.2, size: 0.55 }));
        H.scroll = hide(B.dyn(B.plate(0.8, 0.5, tx(B, "MATCH MONOPOLY", CREAM, RED, 0.8, 0.5), 0, 1.3, -1.8, { d: 0.01, edge: "#c9a44a" })));
        for (const cx of [-2.4, 2.4]) B.prop.lamp({ kind: "hang", x: cx, y: 5.5, z: -0.8, cord: 1.4, col: "#c9a44a", intensity: 3.0, dist: 10 });
        B.lamp(0, 3.6, 2.6, "#fff0d8", 1.6, 10);
      },
      // 1920s American front porch: clapboard house, porch deck, mailbox, little table with a cheque, trees
      porch: (B) => {
        B.set.landscape({ kind: "meadow", seed: 9, clear: 12, hills: true, count: 14 });
        B.facade({ style: "village", w: 9, x: 0, z: -4.2, seed: 41, sign: "" });
        B.box(8, 0.25, 2.4, "planks:#b88a5a", 0, 0, -3.0);
        for (const sx of [-3.7, 3.7]) B.cyl(0.08, 0.08, 2.7, CREAM, sx, 0.25, -2.0);
        B.box(8.2, 0.15, 2.6, "#7a3a2a", 0, 2.95, -3.0);
        B.box(0.1, 1.0, 0.1, "#5a3a24", 2.2, 0, -0.6); B.box(0.36, 0.3, 0.5, BLUE, 2.2, 1.0, -0.6); B.plate(0.32, 0.12, tx(B, "GUS", CREAM, INK, 0.32, 0.12), 2.2, 1.15, -0.34, { d: 0.01 });
        B.prop.table({ x: 0.9, y: 0.25, z: -2.5, w: 1.0, d: 0.7, col: "planks:#e8e0d0" });
        H.chq = B.dyn(B.plate(0.5, 0.24, chq(B, "DIVIDEND  $", 0.5, 0.24), 0.9, 1.04, -2.45, { d: 0.005, rx: -Math.PI / 2 }));
        H.chqR = hide(B.dyn(B.plate(0.5, 0.24, tx(B, "REFUND", "#ffe8e0", RED, 0.5, 0.24), 0.9, 1.05, -2.45, { d: 0.005, rx: -Math.PI / 2 })));
        H.stamp = hide(B.dyn(B.grp(0.9, 2.2, -2.45, 0, 1))); B.box(0.6, 0.22, 0.34, "#6a3a24", 0, 0, 0, { in: H.stamp }); B.box(0.62, 0.05, 0.36, RED, 0, -0.04, 0, { in: H.stamp }); B.cyl(0.06, 0.06, 0.4, "#5a3a24", 0, 0.22, 0, { in: H.stamp }); B.ball(0.12, "#7a4a2c", 0, 0.66, 0, { in: H.stamp });
        H.cheques = []; for (let i = 0; i < 9; i++) H.cheques.push(hide(B.dyn(B.plate(0.42, 0.2, chq(B), 0, 2, 0, { d: 0.005 }))));
        for (const [tx_, tz] of [[-7, -6], [7.5, -5], [-9, -1]]) B.prop.tree({ x: tx_, z: tz, kind: "oak" });
        B.prop.fence({ x: -6, z: -1.2, len: 4 }); B.prop.fence({ x: 6.2, z: -1.2, len: 4 });
      },
      // Paris, a rainy night street; one lit window at the end of the street
      paris: (B) => {
        B.set.street({ style: ["shop", "brick"], seed: 7, length: 30, signs: ["CAFÉ", "HÔTEL", "BOULANGERIE", "PHARMACIE", "TABAC", "LIBRAIRIE", "BISTRO", "FLEURS"], ground: "cobble", lit: true });
        H.win = live(B, 1.4, 1.7, 0, 4.4, -16.85, winPaint, { frame: "#2a1e18", init: { on: 1 } });
        B.prop.lampPost({ x: -3.2, z: -4, light: true }); B.prop.lampPost({ x: 3.2, z: -11, light: true });
        B.prop.sign({ x: -3.6, z: -7.5, post: true, w: 1.7, h: 0.45, text: "PARIS", bg: "#2a3a5a", fg: CREAM });
      },
      // auditors' room: mustard wallpaper, desk with a giant ledger, filing cabinets, green hanging lamps
      audit: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#8a7a3a", floor: "floor:#5a3a24", w: 9, d: 7, h: 4.2, windows: [3.0], door: false });
        B.prop.desk({ x: 0, z: -1.4, w: 2.2 });
        B.box(1.0, 0.12, 0.7, "#efe6cc", 0, 0.81, -1.3);
        H.cover = B.dyn(B.grp(-0.5, 0.94, -1.3, 0, 1)); B.box(1.02, 0.04, 0.74, "#2f5a3a", 0.51, 0, 0, { in: H.cover }); B.plate(0.6, 0.16, tx(B, "LEDGER", GOLD, "#2f5a3a", 0.6, 0.16), 0.51, 0.025, 0, { in: H.cover, d: 0.004, rx: -Math.PI / 2 });
        H.bond = live(B, 0.9, 0.6, 0, 1.0, -1.3, bondPaint, { frame: "#c9a44a" }); H.bond.p.visible = false; H.bond.p.userData.base.v = false;
        for (let i = 0; i < 4; i++) B.box(0.7, 1.5, 0.55, "metal:#6a7280", -3.6 + i * 0.75, 0, -3.1);
        for (let i = 0; i < 5; i++) B.box(0.45, 0.2 + i * 0.07, 0.35, "#efe6cc", 2.6 + (i % 2) * 0.5, 0, -2.6 + i * 0.3);
        B.plate(1.6, 0.4, tx(B, "AUDIT · 1932", CREAM, INK, 1.6, 0.4), 0, 3.2, -3.46, { d: 0.03, edge: GOLD });
        for (const cx of [-1.2, 1.2]) B.prop.lamp({ kind: "hang", x: cx, y: 4.2, z: -1.2, cord: 1.4, col: GREEN, intensity: 3.0, dist: 7 });
      },
      // lake dock at golden hour: grass shore, water, a wooden dock, pines
      lake: (B) => {
        B.set.landscape({ kind: "meadow", seed: 4, count: 0, clear: 12 });
        B.ground("water", 300, 150, { z: -80, y: 0.04 });
        B.prop.dock({ x: 0, z: -6, len: 10 });
        for (const [px, pz] of [[-6, -2], [-8, 0], [6.5, -3], [8, 1], [-30, -60], [-22, -62], [20, -58], [30, -64], [10, -66]]) B.prop.tree({ x: px, z: pz, kind: "pine" });
        H.bill = hide(B.dyn(B.plate(0.4, 0.2, tx(B, "$10", MINT, GREEN, 0.4, 0.2), 0, 2, 0, { d: 0.005 })));
        H.ones = [0, 1].map(() => hide(B.dyn(B.plate(0.36, 0.18, tx(B, "$1", MINT, GREEN, 0.36, 0.18), 0, 2, 0, { d: 0.005 }))));
      },
      // ochre metaphor stage: the KREUGER & TOLL money machine (funnel in, dividend chute out) and EARNED / PAID OUT bars
      stage: (B) => {
        B.set.stage({ floor: "#efe4cc", back: OCHRE });
        B.box(2.4, 1.7, 1.4, RED, 0.4, 0, -2.2); B.plate(2.1, 0.42, tx(B, "KREUGER & TOLL", GOLD, INK, 2.1, 0.42), 0.4, 1.15, -1.48, { d: 0.02, edge: GOLD });
        B.cyl(0.85, 0.28, 0.7, "metal:#9aa3ad", 0.4, 1.7, -2.2, { seg: 20 });
        B.plate(1.5, 0.34, tx(B, "NEW MONEY", CREAM, INK, 1.5, 0.34), 0.4, 3.0, -2.2, { d: 0.02 }); B.box(0.05, 0.5, 0.05, "#5a5e66", 0.4, 2.4, -2.25);
        B.box(1.3, 0.12, 0.5, "metal:#9aa3ad", 2.2, 0.85, -1.9); B.plate(1.2, 0.28, tx(B, "DIVIDENDS", GREEN, "#ffffff", 1.2, 0.28), 2.2, 0.55, -1.62, { d: 0.02 });
        H.bars = B.prop.bars3d({ x: -2.9, z: -0.6, vals: [0.23, 1], cols: [GREEN, GOLD], bw: 0.8, gap: 0.5, h: 2.8 });
        B.plate(0.95, 0.26, tx(B, "EARNED", CREAM, GREEN, 0.95, 0.26), -3.55, 0.15, -0.12, { d: 0.02 }); B.plate(1.05, 0.26, tx(B, "PAID OUT", CREAM, "#8a5a10", 1.05, 0.26), -2.25, 0.15, -0.12, { d: 0.02 });
        H.coins = []; for (let i = 0; i < 6; i++) H.coins.push(hide(B.prop.coin({ r: 0.13 })));
        B.lamp(0, 5, 3, "#fff0d8", 1.6, 14);
      },
    },
    shots: (() => {
      const tDiv = W(0, "dividend"), tPaid = W(0, "paid"), tOwn0 = W(0, "own"), tMoney0 = W(0, "money."), tIts = W(1, "It's"), tIvar = W(1, "Ivar"), tEmp = W(1, "empire."),
        tHis2 = W(2, "His"), tTwo2 = W(2, "two"), tMat2 = W(2, "matches."), tWhole = W(3, "Whole"), tBorrow = W(3, "borrow"), tGive = W(3, "give"), tMono = W(3, "monopolies."),
        tHis4 = W(4, "His"), tTwenty = W(4, "twenty"), tMore = W(4, "more."), tYour5 = W(5, "Your"), tGus = W(5, "Gus"), tCig = W(5, "cigars"), tChk = W(5, "checks."),
        tSo6 = W(6, "So"), tPenny = W(6, "penny"), tMuch = W(6, "much?"), tIn = W(7, "In"), tDies = W(7, "dies,"), tAcct = W(7, "accountants"), tOpen = W(7, "open"),
        tThey8 = W(8, "They"), tForged = W(8, "forged"), tBonds = W(8, "bonds."), tYou9 = W(9, "You"), tTen = W(9, "ten"), tEvery = W(9, "every"), tTwo9 = W(9, "two"),
        tFeels = W(10, "Feels"), tInt = W(10, "interest,"), tUntil = W(10, "until"), tGone = W(10, "gone."), tKr11 = W(11, "Kreuger's"), tFour = W(11, "four"), tEarned = W(11, "earned."),
        tThe12 = W(12, "The"), tOwn12 = W(12, "own"), tThose = W(13, "Those"), tWeren = W(13, "weren't"), tProf = W(13, "profits."), tThey14 = W(14, "They"), tRef = W(14, "refunds."), tFollow = W(15, "Follow");
      // money-machine coins: up into the funnel from investors, then out of the chute back to them
      const INV = [[1.5, 0.3], [2.5, 0.5], [3.5, 0.3]];
      const coinLoop = (f, f0) => H.coins.forEach((c, i) => { const per = 40, k = (((f - f0 - i * 13) % per) + per) % per / per, [ix, iz] = INV[i % 3];
        c.visible = f - f0 - i * 13 > 0; const up = k < 0.5, q = up ? k * 2 : (k - 0.5) * 2;
        if (up) c.position.set(E.lerp(ix, 0.4, q), E.lerp(1.3, 2.3, q) + 0.8 * Math.sin(Math.PI * q), E.lerp(iz, -2.2, q)); else c.position.set(E.lerp(2.8, ix, q), E.lerp(0.95, 1.3, q) + 0.5 * Math.sin(Math.PI * q), E.lerp(-1.8, iz, q));
        c.rotation.set(f * 0.2, f * 0.13, 0); });
      return [
        // 0 · frame 0: a giant match strikes along the striker, flares; a matchbox on the belt bursts with gold coins — DIVIDEND
        { set: "factory", f: 0, light: "interior", steady: true,
          cam: (u, lf, f) => { const k = E.ss(E.prog(f, 0, tPaid)); return { p: [E.lerp(2.3, 0.6, k), E.lerp(1.7, 1.9, k), E.lerp(3.4, 4.4, k)], t: [E.lerp(0.8, 0.2, k), E.lerp(1.6, 1.5, k), E.lerp(0.9, 0.4, k)], fov: 42, roll: 0 }; },
          act: (S, u, f) => { const k = E.ss(E.prog(f, 0, 14)), r = E.ss(E.prog(f, 16, 46)); H.match.position.set(0.8 + 0.1 * r, 0.95 + 0.4 * r, E.lerp(1.2, 0.45, k)); H.match.rotation.set(0, 0, E.lerp(-0.6, 0.2, r));
            const a = H.match.rotation.z, hx = H.match.position.x - Math.sin(a) * 1.02, hy = H.match.position.y + Math.cos(a) * 1.02, hz = H.match.position.z;
            S.pop("sparks", 9, 16, { x: hx, y: hy, z: hz, w: 0.6, h: 0.6 }); if (f > 10) { S.fx("glow", { x: hx, y: hy + 0.12, z: hz, w: 0.45, h: 0.6, col: "#ffb030" }); S.fx("smoke", { x: hx, y: hy + 0.5, z: hz, w: 0.3, h: 0.4 }); }
            for (let i = 0; i < 4; i++) S.pop("coin", tDiv - 6 + i * 4, 30, { x: -0.4 + i * 0.25, y: 1.5, z: 0.9, w: 0.22, h: 0.22, rise: 0.9, sfx: i === 0 });
            S.pop("label", tDiv, 50, { x: 0.35, y: 2.35, z: 0.6, w: 1.3, h: 0.34, text: "DIVIDEND", bg: GOLD, col: INK, hold: true }); } },
        // 1 · was paid with your own money: whip to the porch, Gus pulls a fat cheque out of his mailbox — FROM: YOU
        { set: "porch", word: [0, "paid"], trans: "whip", dir: 1, light: "noon", cam: CAM.fit([1.7, 1.5, -0.8], { w: 2.4, a0: -10, a1: -2, e0: 6, e1: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("gus", { x: 1.4, z: -1.0, expr: f > tMoney0 + 4 ? "shock" : "grin", prop: "hold", look: 0.3 });
            S.pop("label", tPaid, 70, { x: 1.4, y: 2.4, z: -0.8, w: 1.1, h: 0.28, text: "DIVIDEND  $", bg: MINT, col: GREEN, hold: true });
            S.pop("label", tOwn0 - 2, 40, { x: 1.4, y: 2.05, z: -0.7, w: 1.1, h: 0.3, text: "FROM: YOU", bg: RED, col: "#ffffff", hold: true }); S.kick(tMoney0, 0.1); } },
        // 2 · It's the roaring twenties and you own a piece: wide porch, you wave a share certificate next to Gus; confetti
        { set: "porch", word: [1, "It's"], light: "noon", cam: CAM.fit([0.2, 1.5, -1.4], { w: 3.7, a0: 8, a1: -2, e0: 8, e1: 5, push: 0.1 }),
          act: (S, u, f) => { S.actor("gus", { x: -1.0, y: 0.25, z: -2.6, expr: "laugh", prop: "fists", look: 0.4 }); S.actor("you", { x: 1.3, z: -0.9, expr: "grin", prop: "paper", look: -0.3 });
            S.pop("confetti", tIts, 50, { x: 0, y: 3.2, z: -1.5, w: 4, h: 1.2 }); S.pop("label", tIts + 6, 70, { x: -0.6, y: 3.3, z: -1.6, w: 1.4, h: 0.34, text: "THE 1920s", bg: GOLD, col: INK, hold: true }); } },
        // 3 · Ivar Kreuger's match empire: whip into the factory, Kreuger strides along the belt; IVAR KREUGER / THE MATCH KING
        { set: "factory", word: [1, "Ivar"], trans: "whip", dir: -1, light: "interior", cam: CAM.fit([-0.6, 1.6, -1.0], { w: 3.0, a0: -14, a1: -4, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.belt.forEach((b, i) => { b.position.x = ((-4 + i + f * 0.02 + 4.5) % 9) - 4.5; }); S.actor("kreuger", { x: -1.2 + 0.8 * u, z: -0.9, mode: "stroll", phase: f * 0.05, expr: "smile", look: 0 });
            S.pop("label", tIvar - 2, 40, { x: -0.8, y: 2.35, z: -0.7, w: 1.4, h: 0.32, text: "IVAR KREUGER", bg: CREAM, col: INK, hold: true });
            S.pop("label", tEmp - 4, 30, { x: -0.8, y: 2.35, z: -0.65, w: 1.6, h: 0.34, text: "THE MATCH KING", bg: GOLD, col: INK, hold: true }); } },
        // 4 · His factories: crane up over the conveyor, matchboxes streaming, workers at the belt
        { set: "factory", word: [2, "His"], light: "interior", cam: CAM.keys([[0, { p: [3.6, 2.7, 1.6], t: [-0.4, 1.0, -2.0], fov: 42 }], [1, { p: [2.8, 2.3, 2.2], t: [-0.6, 1.1, -2.0], fov: 42 }]]),
          act: (S, u, f) => { H.belt.forEach((b, i) => { b.position.x = ((-4 + i + f * 0.03 + 4.5) % 9) - 4.5; }); S.actor("worker", { key: "w1", x: -2.0, z: -2.7, expr: "smile", prop: "hold", look: 0.2 }); S.actor("worker", { key: "w2", x: 1.6, z: -2.7, expr: "grin", prop: "hold", look: -0.2 }); S.actor("kreuger", { x: 0.7, z: -0.6, expr: "grin", prop: "point", look: 0.4 }); } },
        // 5 · two thirds of the world's matches: dolly to the spinning globe; 2/3 OF THE WORLD'S MATCHES
        { set: "factory", word: [2, "two"], light: "interior", coc: 10, cam: CAM.fit([3.0, 1.9, -0.4], { w: 2.4, a0: 14, a1: 4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.globe.sph.rotation.y = f * 0.04; S.actor("kreuger", { x: 2.2, z: -0.5, expr: "grin", prop: "point", look: 0.6 });
            S.pop("label", tTwo2, 60, { x: 3.1, y: 3.15, z: -0.3, w: 1.0, h: 0.4, text: "2/3", bg: RED, col: "#ffffff", hold: true });
            S.pop("label", tMat2 - 4, 30, { x: 3.1, y: 2.78, z: -0.2, w: 1.6, h: 0.28, text: "OF THE WORLD'S MATCHES", bg: CREAM, col: INK, hold: true }); } },
        // 6 · Whole countries borrow his money: whip to the marble ministry, bags of money slide across to three diplomats
        { set: "ministry", word: [3, "Whole"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([-0.3, 1.6, -1.4], { w: 4.6, a0: -8, a1: 2, e0: 8, e1: 5, push: 0.1 }),
          act: (S, u, f) => { H.bags.forEach((b, i) => { const k = E.back(E.prog(f, tBorrow - 4 + i * 5, tBorrow + 12 + i * 5)); b.position.x = E.lerp(-1.9, -1.1 + i * 1.1, k); });
            S.actor("dip1", { x: -1.1, z: -2.2, expr: f > tBorrow + 8 ? "grin" : "neutral", look: 0 }); S.actor("dip2", { x: 0, z: -2.3, expr: f > tBorrow + 12 ? "laugh" : "neutral", look: 0 }); S.actor("dip3", { x: 1.1, z: -2.2, expr: f > tBorrow + 16 ? "smile" : "neutral", look: 0 });
            S.actor("kreuger", { x: -2.5, z: -0.6, expr: "smile", prop: "point", look: 0.6 }); S.pop("label", tBorrow, 50, { x: 0, y: 2.6, z: -1.4, w: 1.0, h: 0.32, text: "LOANS", bg: GOLD, col: INK, hold: true }); } },
        // 7 · and give him their match monopolies: the diplomat hands Kreuger the MATCH MONOPOLY scroll — "Deal!" — thump
        { set: "ministry", word: [3, "give"], light: "office", cam: CAM.fit([-1.4, 1.55, -1.3], { w: 3.0, a0: -10, a1: -4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.bags.forEach((b, i) => { b.position.x = -1.1 + i * 1.1; }); const k = E.ss(E.prog(f, tGive, tMono)); H.scroll.visible = true; H.scroll.position.set(E.lerp(-0.6, -1.85, k), 1.35 + 0.15 * Math.sin(Math.PI * k), E.lerp(-1.9, -0.75, k));
            S.actor("dip1", { x: -0.6, z: -2.2, expr: "grin", prop: "hold", look: -0.5 }); S.actor("kreuger", { x: -2.2, z: -0.7, expr: f > tMono ? "laugh" : "grin", prop: "hold", look: 0.5 });
            S.say("Deal!", tGive + 4, 34, { x: -0.3, y: AH + 0.65, z: -2.0, w: 0.8, h: 0.4, tail: "left" }); S.kick(tMono + 4, 0.12); S.pop("stars", tMono + 4, 20, { x: -1.9, y: 1.6, z: -0.6, w: 0.8, h: 0.5 }); } },
        // 8 · His company pays dividends: cut to the porch, cheques rain into Gus's arms
        { set: "porch", word: [4, "His"], light: "noon", cam: CAM.fit([1.6, 1.6, -0.9], { w: 2.8, a0: 10, a1: 2, e0: 8, e1: 5, push: 0.1 }),
          act: (S, u, f) => { H.cheques.forEach((c, i) => { const k = E.prog(f, tHis4 + i * 4, tHis4 + 18 + i * 4); c.visible = k > 0; c.position.set(1.0 + 0.25 * Math.sin(i * 2.1), E.lerp(3.4, 1.15 + 0.04 * i, E.ss(k)), -0.75); c.rotation.set(0, 0, Math.sin(i * 1.7) * (1 - k) * 2); });
            S.actor("gus", { x: 1.4, z: -1.0, expr: "laugh", prop: "hold", look: 0 }); } },
        // 9 · twenty percent and more: close on Gus laughing; 20%+ pops; thump on "more."
        { set: "porch", word: [4, "twenty"], light: "noon", coc: 10, cam: CAM.fit([1.4, 1.55, -1.0], { w: 1.7, a0: -6, a1: 2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("gus", { x: 1.4, z: -1.0, expr: "laugh", prop: "up", look: 0 }); S.pop("label", tTwenty, 50, { x: 1.4, y: 2.25, z: -0.8, w: 0.9, h: 0.42, text: "20% +", bg: GOLD, col: INK, hold: true }); S.kick(tMore, 0.12); S.pop("dollar", tMore, 24, { x: 1.4, y: 2.0, z: -0.7, w: 0.9, h: 0.5 }); } },
        // 10 · Your neighbor Gus: wide from the lawn, Gus on the porch with the cheques; label GUS
        { set: "porch", word: [5, "Your"], trans: "dissolve", light: "golden", cam: CAM.fit([0.1, 1.6, -2.4], { w: 3.0, a0: 10, a1: 2, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { S.actor("gus", { x: -0.2, y: 0.25, z: -2.5, expr: "grin", prop: "hold", look: 0 }); S.pop("label", tGus - 2, 46, { x: -0.2, y: 2.4, z: -2.3, w: 0.8, h: 0.3, text: "GUS", bg: CREAM, col: INK, hold: true }); } },
        // 11 · lights his cigars with the dividend checks: close, a cheque burns at the cigar; "Plenty more!"
        { set: "porch", word: [5, "cigars"], light: "golden", coc: 10, cam: CAM.fit([0.0, 1.85, -2.4], { w: 1.8, a0: -8, a1: 0, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("gus", { x: -0.2, y: 0.25, z: -2.5, expr: "laugh", prop: "hold", look: 0.2 }); S.fx("glow", { x: 0.15, y: 1.65, z: -2.2, w: 0.3, h: 0.45, col: "#ffb030" }); S.fx("smoke", { x: 0.15, y: 2.05, z: -2.2, w: 0.35, h: 0.5 });
            S.pop("label", tChk - 6, 40, { x: 0.35, y: 1.42, z: -2.15, w: 0.6, h: 0.22, text: "DIVIDEND $", bg: MINT, col: GREEN, hold: true }); S.say("Plenty more!", tCig + 4, tChk - tCig + 16, { x: 0.3, y: AH + 0.95, z: -2.3, w: 1.0, h: 0.42, tail: "left" }); } },
        // 12 · So how do penny matches pay that much?: dissolve to the factory at night, you scratch your chin by a 1¢ box
        { set: "factory", word: [6, "So"], trans: "dissolve", light: "lamp", cam: CAM.fit([-2.0, 1.4, 0.0], { w: 2.5, a0: 12, a1: 4, e0: 6, e1: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("you", { x: -1.6, z: -0.3, expr: "nervous", prop: "chin", look: -0.4, headTilt: 8 }); S.pop("label", tPenny, 50, { x: -2.6, y: 1.25, z: 0.6, w: 0.7, h: 0.3, text: "1¢ A BOX", bg: CREAM, col: RED, hold: true });
            S.pop("question", tMuch - 4, 26, { x: -1.6, y: AH + 0.6, z: -0.2, w: 0.32, h: 0.46 }); } },
        // 13 · In March 1932, Kreuger dies: flash to a rainy Paris night street, the lit window at the end goes dark
        { set: "paris", word: [7, "In"], trans: "flash", light: "night", cam: CAM.keys([[0, { p: [0, 1.7, 3], t: [0, 3.6, -17], fov: 40 }], [1, { p: [0, 2.6, -4], t: [0, 4.2, -17], fov: 40 }]]),
          act: (S, u, f) => { H.win.draw({ on: f < tDies + 2 ? 1 : 0 }); S.pop("label", tIn + 4, 60, { x: 0, y: 6.0, z: -15, w: 3.0, h: 0.6, text: "PARIS · MARCH 1932", bg: CREAM, col: INK, hold: true }); } },
        // 14 · and accountants open his books: the auditors' room, two accountants swing the giant ledger open
        { set: "audit", word: [7, "accountants"], light: "lamp", cam: CAM.fit([0, 1.5, -1.6], { w: 2.8, a0: -8, a1: 2, e0: 10, e1: 7, push: 0.1 }),
          act: (S, u, f) => { H.cover.rotation.z = Math.PI * E.back(E.prog(f, tOpen - 2, tOpen + 16)); S.actor("acct1", { x: -0.9, z: -2.1, expr: "stern", prop: "point", look: 0.4 }); S.actor("acct2", { x: 0.9, z: -2.1, expr: "neutral", prop: "chin", look: -0.4 });
            S.pop("puff", tOpen + 8, 18, { x: 0, y: 1.1, z: -1.2, w: 0.9, h: 0.4 }); S.pop("label", tAcct, 50, { x: 0, y: 2.55, z: -1.8, w: 1.2, h: 0.3, text: "AUDITORS", bg: CREAM, col: GREEN, hold: true }); } },
        // 15 · They find forged Italian bonds: close, the bond lifts out of the ledger, FORGED stamps on it; accountants shocked
        { set: "audit", word: [8, "They"], light: "lamp", coc: 10, cam: CAM.fit([0, 1.45, -1.4], { w: 2.0, a0: 8, a1: 0, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.cover.rotation.z = Math.PI; const k = E.ss(E.prog(f, tThey8, tForged)); H.bond.p.visible = true; H.bond.p.position.set(0, E.lerp(0.95, 1.45, k), E.lerp(-1.3, -1.0, k)); H.bond.p.rotation.set(E.lerp(-Math.PI / 2, -0.15, k), 0, 0);
            const sh = f > tForged; S.actor("acct1", { x: -0.75, z: -2.0, expr: sh ? "shock" : "stern", prop: sh ? "shrug" : "hold", look: 0.4 }); S.actor("acct2", { x: 0.75, z: -2.0, expr: sh ? "shock" : "nervous", prop: sh ? "shrug" : "chin", look: -0.4 });
            S.pop("label", tForged, 40, { x: 0.1, y: 1.5, z: -0.9, w: 0.9, h: 0.3, text: "FORGED", bg: RED, col: "#ffffff", hold: true, spin: 0.2 }); S.kick(tForged, 0.16); } },
        // 16 · You see, lend a buddy ten dollars: whip to a lake dock at golden hour, a $10 bill flies from you to your buddy
        { set: "lake", word: [9, "You"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0, 1.6, -8.4], { w: 2.8, a0: -8, a1: 2, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tTen - 4, tTen + 14)); H.bill.visible = true; H.bill.position.set(E.lerp(-0.45, 0.45, k), 1.85 + 0.3 * Math.sin(Math.PI * k), -8.3); H.bill.rotation.set(0, 0, 0.3 * Math.sin(f * 0.3) * (1 - k));
            S.actor("you", { x: -0.65, y: 0.8, z: -8.6, expr: "smile", prop: k < 1 ? "hold" : "point", look: 0.4 }); S.actor("buddy", { x: 0.65, y: 0.8, z: -8.6, expr: "grin", prop: "hold", look: -0.4 }); } },
        // 17 · and every week he hands you two back: closer, two $1 bills hop back to you; WEEK 1… WEEK 2…
        { set: "lake", word: [9, "every"], light: "golden", coc: 10, cam: CAM.fit([0, 1.55, -8.5], { w: 2.0, a0: 10, a1: 2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.bill.visible = false; H.ones.forEach((b, i) => { const k = E.ss(E.prog(f, tTwo9 - 8 + i * 5, tTwo9 + 8 + i * 5)); b.visible = k > 0; b.position.set(E.lerp(0.45, -0.45, k), 1.8 + 0.08 * i + 0.3 * Math.sin(Math.PI * k), -8.3); });
            S.actor("you", { x: -0.6, y: 0.8, z: -8.6, expr: f > tTwo9 ? "grin" : "smile", prop: "hold", look: 0.4 }); S.actor("buddy", { x: 0.6, y: 0.8, z: -8.6, expr: "smile", prop: "hold", look: -0.4 });
            S.pop("label", tEvery, 28, { x: 0, y: 2.55, z: -8.4, w: 0.8, h: 0.26, text: "WEEK 1", bg: CREAM, col: INK }); S.pop("label", tEvery + 28, 36, { x: 0, y: 2.55, z: -8.4, w: 0.8, h: 0.26, text: "WEEK 2", bg: CREAM, col: INK, hold: true }); } },
        // 18 · Feels like interest: you laugh, fanning the bills; INTEREST!
        { set: "lake", word: [10, "Feels"], light: "golden", cam: CAM.fit([-0.4, 1.5, -8.6], { w: 1.8, a0: -10, a1: -2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.ones.forEach((b, i) => { b.visible = true; b.position.set(-0.3 + i * 0.12, 1.4 + i * 0.04, -8.35); b.rotation.set(0, 0, 0.2 * i); }); S.actor("you", { x: -0.5, y: 0.8, z: -8.7, expr: "laugh", prop: "hold", look: 0.2 });
            S.pop("label", tInt - 4, 40, { x: -0.5, y: 2.3, z: -8.5, w: 1.0, h: 0.3, text: "INTEREST!", bg: GOLD, col: INK, hold: true }); } },
        // 19 · until the ten is gone: the buddy turns out empty pockets — "All gone!" — $0, you shocked, puff
        { set: "lake", word: [10, "until"], light: "golden", cam: CAM.fit([0.1, 1.55, -8.5], { w: 2.6, a0: 8, a1: 0, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { S.actor("you", { x: -0.65, y: 0.8, z: -8.6, expr: f > tGone ? "shock" : "smile", prop: f > tGone ? "shrug" : "hold", look: 0.4 }); S.actor("buddy", { x: 0.65, y: 0.8, z: -8.6, expr: "nervous", prop: "shrug", look: -0.4 });
            S.say("All gone!", tUntil + 2, 34, { x: 0.55, y: AH + 1.4, z: -8.5, w: 0.9, h: 0.38, tail: "left" }); S.pop("label", tGone - 2, 30, { x: 0.65, y: 1.25, z: -8.3, w: 0.5, h: 0.28, text: "$0", bg: RED, col: "#ffffff", hold: true }); S.pop("puff", tGone, 16, { x: 0.65, y: 1.1, z: -8.3, w: 0.7, h: 0.4 }); } },
        // 20 · Kreuger's group paid out: push THROUGH into the ochre stage, the money machine; Kreuger by the bars
        { set: "stage", word: [11, "Kreuger's"], trans: "zoom", light: K.backdrop(OCHRE), cam: CAM.fit([-1.0, 1.5, -1.0], { w: 4.4, a0: -6, a1: 4, e0: 8, e1: 6, push: 0.1 }),
          act: (S, u, f) => { H.bars.grow([E.ss(E.prog(f, tKr11, tKr11 + 20)), 0.25 * E.ss(E.prog(f, tKr11 + 10, tKr11 + 30))]); S.actor("kreuger", { x: -1.0, z: -0.5, expr: "grin", prop: "point", look: 0.6 }); coinLoop(f, tKr11); } },
        // 21 · more than four times what it earned: close on the bars, PAID OUT shoots up past four EARNED bars; 4× +
        { set: "stage", word: [11, "four"], light: K.backdrop(OCHRE), coc: 10, cam: CAM.fit([-2.9, 1.7, -0.6], { w: 2.9, a0: 10, a1: 2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.bars.grow([1, 0.25 + 0.75 * E.back(E.prog(f, tFour - 4, tFour + 14))]); S.pop("label", tFour, 50, { x: -2.25, y: 3.35, z: -0.4, w: 0.9, h: 0.42, text: "4× +", bg: RED, col: "#ffffff", hold: true }); S.kick(tFour + 10, 0.12);
            S.pop("label", tEarned - 4, 30, { x: -3.55, y: 1.15, z: -0.3, w: 0.5, h: 0.3, text: "1×", bg: CREAM, col: GREEN, hold: true }); } },
        // 22 · The rest was the investors' own money: wide stage, investors' coins go into the funnel and come back out of the DIVIDENDS chute
        { set: "stage", word: [12, "The"], light: K.backdrop(OCHRE), cam: CAM.fit([1.6, 1.6, -0.8], { w: 4.6, a0: 10, a1: 2, e0: 8, e1: 6, push: 0.08 }),
          act: (S, u, f) => { H.bars.grow(1); coinLoop(f, tThe12 - 30); S.actor("gus", { x: INV[0][0], z: INV[0][1], expr: "grin", prop: "up", look: -0.3 }); S.actor("inv1", { x: INV[1][0], z: INV[1][1], expr: "smile", prop: "up", look: -0.3 }); S.actor("inv2", { x: INV[2][0], z: INV[2][1], expr: "grin", prop: "up", look: -0.4 });
            S.pop("label", tOwn12 - 4, 40, { x: 2.0, y: 3.2, z: -0.6, w: 2.0, h: 0.32, text: "INVESTORS' OWN MONEY", bg: CREAM, col: RED, hold: true }); } },
        // 23 · Those fat dividends weren't profits.: back on the porch at sunset, Gus stares at his cheque — PROFIT? then ✗
        { set: "porch", word: [13, "Those"], trans: "dissolve", light: "sunset", cam: CAM.fit([0.6, 1.5, -2.5], { w: 2.3, a0: -6, a1: 2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("gus", { x: 0.3, y: 0.25, z: -3.0, expr: f > tWeren ? "nervous" : "smile", prop: "hold", look: 0.2 });
            S.pop("label", tThose + 6, tWeren - tThose, { x: 0.3, y: 2.45, z: -2.8, w: 1.0, h: 0.3, text: "PROFIT?", bg: MINT, col: GREEN }); S.pop("label", tWeren, 50, { x: 0.45, y: 2.4, z: -2.75, w: 1.1, h: 0.3, text: "NOT PROFIT", bg: RED, col: "#ffffff", hold: true }); } },
        // 24 · They were refunds.: smash to the porch table, a giant rubber stamp slams REFUND onto the cheque; Gus dazed
        { set: "porch", word: [14, "They"], trans: "smash", light: "sunset", steady: true, cam: CAM.fit([0.55, 1.4, -2.5], { w: 2.2, a0: 6, a1: 2, e0: 12, e1: 10, push: 0.06 }),
          act: (S, u, f) => { H.stamp.visible = true; const k = E.prog(f, tRef - 10, tRef); H.stamp.position.y = f < tRef ? E.lerp(2.2, 1.08, k * k) : 1.08 + 0.5 * E.ss(E.prog(f, tRef + 8, tRef + 24)); H.chqR.visible = f >= tRef; H.chq.visible = f < tRef;
            S.actor("gus", { x: 0.05, y: 0.25, z: -2.75, expr: f > tRef ? "dazed" : "nervous", prop: "shrug", look: 0.4 });
            S.kick(tRef, 0.34); S.pop("impact", tRef, 30, { x: 1.0, y: 1.55, z: -2.1, w: 1.1, h: 0.45, text: "REFUND!" }); S.pop("burst", tRef, 18, { x: 0.9, y: 1.1, z: -2.3, w: 1.2, h: 0.5 }); } },
        // 25 · Follow…: calm golden porch, Gus smiles and points up at the follow card, framed low
        { set: "porch", word: [15, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.0, 2.3, -1.6], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.chq.visible = false; H.chqR.visible = true; H.stamp.visible = true; H.stamp.position.y = 1.6; S.actor("gus", { x: 0.0, y: 0.25, z: -2.3, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
