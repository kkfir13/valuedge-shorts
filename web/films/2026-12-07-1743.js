// "You Bought the Water" — U.S. Steel, 1901. Charles Schwab pitched one giant steel company to J. P. Morgan at the
// University Club dinner, 12 Dec 1900 (American Heritage; EBSCO; PMHB). Carnegie wrote his price on a slip of paper —
// $480 million (AH; EBSCO) — and Morgan said "I accept this price"; Morgan congratulated him on being the richest man in
// the world (EBSCO; Spectator). Carnegie's own share was paid in 5% gold bonds of the new corporation (AH; Berglund 1907;
// Spectator). U.S. Steel: America's first billion-dollar company, ~$1.4 billion (PMHB; GFD; AH); the Bureau of Corporations
// valued the property at ~$682 million, about half (EBSCO; econlife); critics called it watered stock (PMHB; Time);
// the common traded around $50 in 1901 and below $10 by 1904 (GFD; econlife; Time).
// Invented for illustration: Hank (framed with "imagine"), the taco truck, the glass tank, the golf-green staging of the
// slip, all signs/labels and the look of every room.
// Worlds: a riverside steel mill at dusk (molten pour); the cream-and-gold University Club banquet hall; a golf green;
// Morgan's black-panelled library with a fireplace; a 1901 Broad Street curb market with a chalk price board (sunny,
// sunset and stormy); a beach taco truck; a navy metaphor stage with a giant glass tank of steel and water.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#d8402e", GOLD = "#f2c14e", CREAM = "#f4efe2", NAVY = "#1f2f5a", STEEL = "#8d96a3", WATER = "#3f8fd0", GREEN = "#2f7a4a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };
  const tx = (B, s, bg, fg, w, h) => B.textTex(s, bg, fg, 1024, Math.round((1024 * h) / w));

  // chalk price board: q.p = price text, q.down = red
  const chalk = (c, w, h, q) => { c.fillStyle = "#26342c"; c.fillRect(0, 0, w, h); c.strokeStyle = "#8a6a44"; c.lineWidth = 26; c.strokeRect(0, 0, w, h);
    c.fillStyle = "#f4f0e6"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `bold ${Math.round(h * 0.17)}px Georgia`; c.fillText("U.S. STEEL", w / 2, h * 0.22);
    c.fillStyle = "#e8e0c8"; c.fillRect(w * 0.1, h * 0.36, w * 0.8, 5);
    c.fillStyle = q.down ? "#ff6a5a" : "#f4f0e6"; c.font = `bold ${Math.round(h * ((q.p ?? "50").length > 5 ? 0.19 : 0.3))}px Georgia`; c.fillText(q.p ?? "50", w / 2, h * 0.64);
    if (q.sub) { c.font = `bold ${Math.round(h * 0.11)}px Georgia`; c.fillStyle = "#f2c14e"; c.fillText(q.sub, w / 2, h * 0.88); } };
  // the price slip: q.n characters of the price written so far
  const slipPaint = (c, w, h, q) => { c.fillStyle = "#f6f0dc"; c.fillRect(0, 0, w, h); c.strokeStyle = "#b8b0a0"; c.lineWidth = 3; for (let y = h * 0.3; y < h; y += h * 0.18) { c.beginPath(); c.moveTo(20, y); c.lineTo(w - 20, y); c.stroke(); }
    const s = "$480,000,000".slice(0, q.n ?? 12); c.fillStyle = "#2a2a6a"; c.textAlign = "left"; c.textBaseline = "middle"; c.font = `italic bold ${Math.round(h * 0.3)}px Georgia`; c.fillText(s, w * 0.07, h * 0.52);
    c.font = `italic ${Math.round(h * 0.13)}px Georgia`; c.fillStyle = "#4a4a6a"; c.fillText("my price —", w * 0.07, h * 0.18); };
  // a bond certificate texture (gold border, 5% GOLD BOND)
  let bondT = null;
  const bondTex = (B) => { if (bondT) return bondT; const w = 512, h = 340, cv = document.createElement("canvas"); cv.width = w; cv.height = h; const c = cv.getContext("2d");
    c.fillStyle = "#fbf3d8"; c.fillRect(0, 0, w, h); c.strokeStyle = "#c9962a"; c.lineWidth = 22; c.strokeRect(14, 14, w - 28, h - 28); c.lineWidth = 4; c.strokeRect(36, 36, w - 72, h - 72);
    c.fillStyle = "#7a5410"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "bold 60px Georgia"; c.fillText("GOLD BOND", w / 2, h * 0.38); c.font = "bold 46px Georgia"; c.fillText("5% INTEREST", w / 2, h * 0.64);
    bondT = new B.THREE.CanvasTexture(cv); bondT.colorSpace = B.THREE.SRGBColorSpace; return bondT; };

  return {
    cast: {
      carnegie: { jacket: "#2a2a34", pants: "#3a3a44", boots: "#1a1a1a", hat: "hair", hair: "#f2f0ea", moustache: "#f2f0ea", skin: "#f2c8a8", buttons: "#c9a44a" },
      schwab: { jacket: "#1d1d24", pants: "#24242c", boots: "#14141a", hat: "hair", hair: "#4a3424", skin: "#f0c6a0", buttons: "#c9ccd2", build: "stout" },
      morgan: { jacket: "#14141a", pants: "#2a2a30", boots: "#0e0e12", hat: "tophat", cap: "#121216", skin: "#e8b8a0", moustache: "#3a2a24", buttons: GOLD, build: "stout" },
      hank: { jacket: "#8a6a3a", pants: "#3a3f52", boots: "#3a2418", hat: "cap", cap: "#3f5a8a", capColor: "#3f5a8a", skin: "#f2c9a0", buttons: CREAM },
      tito: { jacket: "#f4efe2", pants: "#2f4a7a", boots: "#2a2a2a", hat: "cap", cap: RED, capColor: RED, skin: "#c8925a", moustache: "#2a1a14" },
      insp1: { jacket: "#5a5e6a", pants: "#3a3e4a", boots: "#1a1a1a", hat: "bowler", cap: "#2a2a2e", skin: "#f0c8a8", moustache: "#6a4a2a" },
      insp2: { jacket: "#6a4a34", pants: "#3a2e24", boots: "#1a1a1a", hat: "bowler", cap: "#3a2a1e", skin: "#e0b088" },
    },
    sets: {
      // riverside steel mill at dusk: brick sheds, smokestacks, a ladle that pours molten steel into a mould
      mill: (B) => {
        B.ground("dirt", 300, 300);
        const wtr = B.ground("water", 300, 60, { z: -40, y: 0.02 });
        B.box(14, 6.5, 5, "brick:#7a3a30", 0, 0, -8.5); B.box(14.4, 0.4, 5.4, "metal:#4a4e56", 0, 6.5, -8.5); B.plate(3.2, 3.6, "#2a1208", 0, 1.8, -5.98, { d: 0.04, edge: "#3a3a40" }); B.lamp(0, 1.5, -5.5, "#ff8a2a", 2.0, 8);
        B.prop.sign({ x: 0, y: 4.4, z: -5.9, w: 3.4, h: 0.55, text: "CARNEGIE STEEL", bg: INK, fg: GOLD });
        for (const [sx, h] of [[-4.5, 14], [-2.5, 12], [3.8, 15]]) { B.cyl(0.55, 0.7, h, "brick:#6a3028", sx, 0, -10.5, { seg: 14 }); }
        H.smoke = []; for (let i = 0; i < 8; i++) H.smoke.push(B.dyn(B.ball(0.8, "#c8b8b0", 0, 14, -8.5, { cast: false })));
        // ladle on a pivot
        H.ladle = B.dyn(B.grp(-1.2, 1.9, -2.6, 0, 1)); B.cyl(0.55, 0.42, 0.8, "metal:#3a3a40", 0, -0.4, 0, { in: H.ladle, seg: 18 }); B.cyl(0.5, 0.5, 0.06, "#ffb02a", 0, 0.38, 0, { in: H.ladle, seg: 18 });
        for (const sz of [-0.6, 0.6]) B.box(0.08, 1.6, 0.08, "#2a2a30", 0, -0.2, sz, { in: H.ladle });
        for (const sx of [-1.75, -0.65]) B.box(0.14, 2.4, 0.14, "metal:#4a4e56", sx, 0, -2.6); B.box(1.4, 0.14, 1.5, "metal:#4a4e56", -1.2, 2.35, -2.6);
        H.stream = hide(B.dyn(B.box(0.16, 1.4, 0.16, "#ffa62a", -0.62, 0.3, -2.6, { cast: false })));
        B.box(1.2, 0.35, 0.9, "metal:#2a2a30", -0.4, 0, -2.6); H.melt = B.dyn(B.box(1.0, 0.04, 0.7, "#ff8a1a", -0.4, 0.33, -2.6, { cast: false }));
        B.lamp(-0.6, 1.0, -2.0, "#ff9a3a", 2.6, 8); B.lamp(2, 3, 1, "#ffd8b0", 0.8, 10);
        B.prop.crate({ x: 2.4, z: -2.8, label: "STEEL" }); B.prop.barrel({ x: 3.3, z: -2.2 });
      },
      // the University Club banquet hall: cream walls, long white table, candelabra, chandeliers
      dinner: (B) => {
        B.set.room({ style: "home", wall: "plaster:#e8d8b8", floor: "carpet:#7a2a34", w: 11, d: 8, h: 4.2, windows: [-3.4, 3.4], door: false });
        B.box(11, 1.1, 0.08, "panel:#c9a44a", 0, 0, -3.95);
        B.prop.table({ x: 0, z: -1.6, w: 4.6, d: 1.1, col: "#f6f2e8" });
        for (const cx of [-1.6, 1.8]) { B.cyl(0.05, 0.1, 0.35, GOLD, cx, 0.78, -1.6, { seg: 10 }); B.ball(0.05, "#ffe8a0", cx, 1.16, -1.6, { cast: false }); }
        for (const px of [-1.9, -0.7, 0.7, 1.9]) { B.cyl(0.16, 0.16, 0.02, "#ffffff", px, 0.79, -1.25, { seg: 18 }); if (Math.abs(px) > 1) B.prop.bottle({ x: px + 0.25, y: 0.78, z: -1.45, col: "#6a1a2a" }); }
        for (const cx of [-2.2, 2.2]) B.prop.lamp({ kind: "hang", x: cx, y: 4.2, z: -1.6, cord: 0.7, col: GOLD, intensity: 3.2, dist: 7 });
        B.prop.sign({ x: 0, y: 3.0, z: -3.9, w: 2.6, h: 0.45, text: "UNIVERSITY CLUB", bg: NAVY, fg: GOLD });
        for (const cx of [-2.6, 2.6]) B.prop.chair({ x: cx, z: -1.6, ry: (cx < 0 ? 1 : -1) * Math.PI / 2 });
      },
      // a golf green: flag pin, putting green, golf bag; later the bond coupons
      golf: (B) => {
        B.set.landscape({ kind: "meadow", hills: true, seed: 12, clear: 10 });
        B.cyl(4, 4, 0.04, "grass:#7ac85a", 0, 0, -2, { seg: 40, cast: false });
        B.cyl(0.03, 0.03, 2.2, "#f4efe2", 1.6, 0, -3.2); H.flag = B.dyn(B.plate(0.7, 0.45, RED, 1.95, 1.95, -3.2, { d: 0.01 }));
        B.cyl(0.09, 0.09, 0.02, "#1a1a1a", 1.6, 0.03, -3.2, { seg: 14 });
        H.bag = B.dyn(B.grp(-1.6, 0, -2.4, 0, 1)); B.cyl(0.18, 0.2, 0.9, "#8a4a2a", 0, 0, 0, { in: H.bag, seg: 12 }); for (let i = 0; i < 3; i++) B.cyl(0.02, 0.02, 0.5, "#c9ccd2", -0.08 + i * 0.08, 0.9, 0, { in: H.bag });
        H.slip = live(B, 0.62, 0.36, 0, 1.3, -1.6, slipPaint, { frame: "#c8b898", init: { n: 0 } }); hide(H.slip.p);
        H.bond = hide(B.dyn(B.plate(0.55, 0.36, bondTex(B), 0, 1.2, -1.6, { d: 0.006 })));
        H.chair = B.dyn(B.grp(0.6, 0, -2.2, 0, 1)); B.box(0.7, 0.06, 0.6, "stripes:#2f6a4a:#f4efe2", 0, 0.4, 0, { in: H.chair }); B.box(0.7, 0.7, 0.06, "stripes:#2f6a4a:#f4efe2", 0, 0.45, -0.3, { in: H.chair }); hide(H.chair);
        H.hatcoins = B.prop.coinStack({ x: 1.1, y: 0.02, z: -1.5, r: 0.12, n: 10 }); hide(H.hatcoins);
      },
      // Morgan's black-panelled library: fireplace, red rug, portrait, desk
      library: (B) => {
        B.set.room({ style: "office", wall: "panel:#211a1a", floor: "floor:#3a2418", w: 9, d: 7, h: 4, windows: [], door: false });
        B.prop.rug({ x: 0, z: -1.3, w: 4, d: 3, col: "#8a2a2a" });
        B.box(2.2, 1.3, 0.6, "marble:#d8d0c4", 0, 0, -3.2); B.box(1.2, 0.8, 0.3, "#1a1010", 0, 0.1, -2.95); H.fire = B.dyn(B.cone(0.3, 0.5, "#ff9a2a", 0, 0.15, -2.95, { cast: false }));
        B.lamp(0, 0.6, -2.4, "#ff9a3a", 2.4, 7);
        B.plate(1.2, 1.4, tx(B, "", "#4a3a2a", "#000", 1.2, 1.4), 0, 2.6, -3.42, { d: 0.05, edge: GOLD });
        for (const sx of [-3, 3]) B.prop.shelf({ x: sx, z: -3.2, w: 1.6, h: 2.6 });
        B.prop.desk({ x: 1.6, z: -1.4, w: 1.4 }); B.prop.lamp({ kind: "desk", x: 2.0, y: 0.78, z: -1.6, intensity: 3, dist: 5 });
        H.lslip = hide(B.dyn(B.plate(0.5, 0.3, tx(B, "$480M", "#f6f0dc", "#2a2a6a", 0.5, 0.3), 0, 1.3, -1.0, { d: 0.005 })));
        B.prop.chair({ x: -1.4, z: -1.4, col: "#6a1a1a" });
      },
      // 1901 Broad Street curb market: brick fronts, a chalk price board on an easel, hats in the crowd
      curb: (B) => {
        B.set.street({ style: ["brick", "shop"], seed: 19, signs: ["BROKERS", "BANK", "STOCKS", "TELEGRAPH", "BONDS", "CAFE"], ground: "cobble" });
        H.board = live(B, 1.4, 1.0, 1.3, 1.35, -2.0, chalk, { frame: "#6a4a2a", init: { p: "$50" } });
        for (const sx of [0.9, 1.7]) B.box(0.06, 1.4, 0.06, "#6a4a2a", sx, 0, -2.08);
        B.prop.lampPost({ x: -3.2, z: -1.5 });
        B.prop.sign({ x: -1.6, y: 3.2, z: -5.5, w: 2.6, h: 0.5, text: "BROAD ST. · 1901", bg: CREAM, fg: INK });
        H.paper = hide(B.prop.newspaper({ x: 0.2, y: 0.9, z: -1.3, s: 0.75, text: "CARNEGIE\nTAKES\nBONDS" }));
        H.cert = hide(B.dyn(B.plate(0.45, 0.3, tx(B, "STEEL", "#e8f0e4", GREEN, 0.45, 0.3), 0, 1.2, -1.2, { d: 0.005 })));
        H.puddle = B.cyl(1.2, 1.2, 0.02, "water", -0.6, 0.02, -1.0, { seg: 24, cast: false }); hide(B.dyn(H.puddle));
      },
      // a sunny beach with a taco truck
      truck: (B) => {
        B.set.landscape({ kind: "beach", seed: 3, clear: 9 });
        H.truck = B.dyn(B.grp(0, 0, -3.0, 0, 1));
        B.box(4.2, 2.2, 2.0, "#f2a03a", 0, 0.45, 0, { in: H.truck }); B.box(4.25, 0.3, 2.05, "#e05a3a", 0, 2.65, 0, { in: H.truck });
        B.box(1.8, 0.9, 0.06, "#2a2a2e", 0.2, 1.5, 1.0, { in: H.truck }); B.box(2.0, 0.08, 0.5, "#d8d0c0", 0.2, 1.45, 1.2, { in: H.truck });
        const aw = B.box(2.2, 0.06, 0.9, "stripes:#e05a3a:#f4efe2", 0.2, 2.45, 1.35, { in: H.truck }); aw.rotation.x = 0.3;
        B.plate(1.6, 0.4, tx(B, "TACOS", "#f4efe2", "#e05a3a", 1.6, 0.4), -1.0, 2.0, 1.03, { in: H.truck, d: 0.01 });
        B.box(4.2, 0.45, 1.9, "#3a3a40", 0, 0.12, 0, { in: H.truck }); for (const wx of [-1.4, 1.4]) for (const wz of [-1.02]) B.cyl(0.42, 0.42, 0.2, "#2a2a2e", wx, 0.42, wz, { in: H.truck, rx: Math.PI / 2, seg: 18 }).position.set(wx, 0.42, wz);
        H.coins = []; for (let i = 0; i < 6; i++) H.coins.push(hide(B.prop.coin({ x: 0, y: 1.6, z: -1.6, r: 0.11 })));
        B.prop.sign({ x: 2.9, z: -1.2, post: true, w: 1.6, h: 0.45, text: "LENDER", bg: GOLD, fg: INK });
      },
      // navy metaphor stage: a giant glass tank labelled U.S. STEEL, steel ingots and water inside
      tank: (B) => {
        B.set.stage({ floor: "#d8d4e0", back: NAVY });
        B.prop.pedestal({ x: 0, z: -2.0, r: 1.9, h: 0.35, col: "#e8e4f0" });
        const tk = B.grp(0, 0.35, -2.0, 0, 1); H.tank = B.dyn(tk);
        for (const sx of [-1.1, 1.1]) for (const sz of [-0.8, 0.8]) B.box(0.1, 3.0, 0.1, "metal:#c9ccd2", sx, 0, sz, { in: tk });
        for (const y of [0, 2.95]) { B.box(2.3, 0.08, 0.1, "metal:#c9ccd2", 0, y, 0.8, { in: tk }); B.box(2.3, 0.08, 0.1, "metal:#c9ccd2", 0, y, -0.8, { in: tk }); for (const sx of [-1.1, 1.1]) B.box(0.1, 0.08, 1.7, "metal:#c9ccd2", sx, y, 0, { in: tk }); }
        B.box(2.2, 0.06, 1.6, "#c9ccd2", 0, 0, 0, { in: tk });
        H.ingots = B.dyn(B.grp(0, 0.06, 0, 0, 1, tk)); for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) B.box(0.62, 0.26, 1.3, (r + c) % 2 ? "metal:#8d96a3" : "metal:#7a8290", (c - 1) * 0.68, r * 0.28, 0, { in: H.ingots });
        H.water = B.dyn(B.box(2.12, 1.45, 1.5, "water", 0, 1.46, 0, { in: tk, cast: false }));
        B.plate(2.4, 0.55, tx(B, "$1.4 BILLION", GOLD, INK, 2.4, 0.55), 0, 3.85, -2.0, { d: 0.05, edge: INK });
        H.wave = hide(B.dyn(B.ball(1.0, "water", 0, 0.6, -0.6, { cast: false })));
        H.steelBar = hide(B.dyn(B.box(0.8, 0.3, 0.4, "metal:#8d96a3", 0, 1.0, 0)));
        B.lamp(0, 5, 3, "#fff0d8", 1.6, 14);
      },
    },
    shots: (() => {
      const tBil = W(0, "billion-dollar"), tTook = W(0, "took"), tStock0 = W(0, "stock."), tYork = W(1, "York,"), tCharles = W(2, "Charles"), tGiant = W(2, "giant"), tJ = W(2, "J."),
        tCar3 = W(3, "Carnegie"), tSlip = W(3, "slip:"), tHalf3 = W(3, "half"), tMor4 = W(4, "Morgan"), tI = W(4, "I"), tPrice = W(4, "price."), tThen = W(5, "Then"), tRich = W(5, "richest"),
        tCar6 = W(6, "Carnegie"), tBonds = W(6, "bonds."), tImag = W(7, "Imagine"), tHank = W(7, "Hank,"), tBuying = W(7, "buying"), tFifty = W(7, "fifty"), tWhy = W(8, "Why"), tStock8 = W(8, "stock?"),
        tYou9 = W(9, "You"), tLend = W(9, "lend"), tPaid = W(9, "paid"), tOwn = W(10, "Own"), tLeft = W(10, "left."), tWhats = W(11, "What's"), tInv = W(11, "investigators"), tValued = W(11, "valued"), tAbout = W(11, "about"), tHalf11 = W(11, "half."),
        tCritics = W(12, "Critics"), tWater12 = W(12, "water."), tBy = W(13, "By"), tBelow = W(13, "below"), tTen = W(13, "ten"), tCars = W(14, "Carnegie's"), tPaying = W(14, "paying."),
        tMor15 = W(15, "Morgan"), tYou15 = W(15, "You"), tWater15 = W(15, "water.");
      const smoke = (f) => H.smoke.forEach((p, i) => { const t = ((f + i * 11) % 88) / 88, sx = [-4.5, -2.5, 3.8][i % 3]; p.position.set(sx + 2.5 * t, 13.5 + 5 * t, -10.5); p.scale.setScalar(0.6 + 1.8 * t); });
      const pour = (f, f0) => { const k = E.ss(E.prog(f, f0, f0 + 12)); H.ladle.rotation.z = -0.95 * k; H.stream.visible = k > 0.7; H.stream.scale.y = 0.6 + 0.4 * Math.sin(f * 0.9) * 0.1 + 0.4; H.melt.scale.y = 1; H.melt.position.y = 0.33 + 0.0 * k; };
      const tankFill = (steel, water) => { H.ingots.scale.y = Math.max(0.02, steel); H.water.scale.y = Math.max(0.01, water); H.water.visible = water > 0.03; H.water.position.y = 1.46 + 0.0; };
      const curbCrowd = (S, f) => { S.actor("insp2", { key: "b1", x: -2.4, z: -3.6, expr: "smile", prop: "paper", look: 0.3 }); S.actor("insp1", { key: "b2", x: 3.0, z: -4.0, expr: "grin", prop: "point", look: -0.4 }); };
      return [
        // 0 · frame 0: the ladle tips and molten steel pours at Carnegie's riverside mill; 1901
        { set: "mill", f: 0, light: "dusk", cam: CAM.fit([0.0, 1.4, -2.2], { w: 3.8, a0: -18, a1: -6, e0: 8, e1: 4, push: 0.16 }),
          act: (S, u, f) => { smoke(f); pour(f, 0); S.sfx("whoosh", 0); S.pop("sparks", 6, 30, { x: -0.5, y: 0.6, z: -2.2, w: 1.2, h: 0.9 }); S.pop("sparks", 40, 30, { x: -0.3, y: 0.5, z: -2.1, w: 1.0, h: 0.8 });
            S.actor("carnegie", { x: 1.0, z: -1.9, expr: "smile", prop: "point", look: -0.6, scale: 0.92 });
            S.pop("label", 10, 70, { x: 0.1, y: 2.9, z: -1.8, w: 1.0, h: 0.34, text: "1901", bg: GOLD, col: INK, hold: true }); } },
        // 1 · first billion-dollar company: whip to Broad Street, the chalk board shows $1,400,000,000
        { set: "curb", word: [0, "billion-dollar"], lead: 4, trans: "whip", dir: 1, light: "day", cam: CAM.fit([0.6, 1.8, -2.0], { w: 3.8, a0: -14, a1: -4, e0: 8, e1: 4, push: 0.12 }),
          act: (S, u, f) => { H.board.draw({ p: "$1.4 BILLION", sub: "NEW COMPANY" }); curbCrowd(S, f); S.actor("hank", { x: -0.6, z: -1.6, expr: "shock", prop: "point", look: 0.5 });
            S.pop("label", tBil, 46, { x: 0.3, y: 2.7, z: -1.2, w: 1.9, h: 0.34, text: "BILLION-DOLLAR COMPANY", bg: RED, col: "#ffffff", hold: true }); S.kick(tBil + 2, 0.1); } },
        // 2 · He took none of its stock: back at the mill, Carnegie waves away a stock certificate — bubble
        { set: "mill", word: [0, "took"], trans: "whip", dir: -1, light: "dusk", coc: 10, cam: CAM.fit([1.0, 1.55, -1.9], { w: 1.7, a0: 10, a1: 2, elev: 3, push: 0.12 }),
          act: (S, u, f) => { smoke(f); pour(f, -40); S.actor("carnegie", { x: 1.0, z: -1.9, expr: "stern", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.5), look: 0, scale: 0.92 });
            S.say("No stock, thanks.", tTook - 2, 46, { x: 1.4, y: AH + 0.55, z: -1.7, w: 1.0, h: 0.36, tail: "left" }); } },
        // 3 · New York, 1900: dissolve to the University Club banquet hall, wide
        { set: "dinner", beat: 1, trans: "dissolve", light: "lamp", cam: CAM.fit([0, 1.5, -1.6], { w: 4.4, a0: -10, a1: -2, e0: 10, e1: 6, push: 0.08 }),
          act: (S, u, f) => { S.actor("morgan", { x: 0.5, y: 0.0, z: -2.35, mode: "sit", expr: "neutral", look: -0.2 }); S.actor("schwab", { x: -0.6, z: -2.4, expr: "smile", prop: "hold", look: 0.3 });
            S.actor("insp1", { key: "g1", x: -1.7, z: -2.3, mode: "sit", expr: "smile", look: 0.3 }); S.actor("insp2", { key: "g2", x: 1.6, z: -2.3, mode: "sit", expr: "smile", look: -0.3 });
            S.pop("label", tYork - 6, 60, { x: 0, y: 2.85, z: -1.5, w: 2.2, h: 0.38, text: "NEW YORK · DEC 1900", bg: CREAM, col: INK, hold: true }); } },
        // 4 · Charles Schwab pitches one giant steel company: Schwab stands with arms up; ONE GIANT STEEL CO.
        { set: "dinner", word: [2, "Charles"], light: "lamp", cam: CAM.fit([-0.5, 1.6, -2.2], { w: 2.4, a0: -16, a1: -8, e0: 6, e1: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("schwab", { x: -0.6, z: -2.4, expr: f > tGiant ? "laugh" : "grin", prop: f > tGiant ? "up" : "point", look: 0.4 }); S.actor("morgan", { x: 0.5, z: -2.35, mode: "sit", expr: "neutral", look: -0.4 });
            S.pop("label", tCharles - 2, 40, { x: -0.6, y: 2.55, z: -2.0, w: 1.6, h: 0.32, text: "CHARLES SCHWAB", bg: CREAM, col: INK, hold: true });
            S.pop("label", tGiant - 2, 40, { x: -0.2, y: 2.95, z: -1.9, w: 2.0, h: 0.4, text: "ONE GIANT STEEL CO.", bg: GOLD, col: INK, hold: true }); } },
        // 5 · to J. P. Morgan: close on Morgan listening, chin in hand
        { set: "dinner", word: [2, "J."], light: "lamp", coc: 11, cam: CAM.fit([0.5, 1.15, -2.35], { w: 1.4, a0: 10, a1: 4, elev: 2, push: 0.14 }),
          act: (S, u, f) => { S.actor("morgan", { x: 0.5, z: -2.35, mode: "sit", expr: "smile_closed", prop: "chin", look: -0.2 });
            S.pop("label", tJ, 36, { x: 0.5, y: 1.95, z: -2.1, w: 1.3, h: 0.3, text: "J. P. MORGAN", bg: CREAM, col: INK, hold: true }); } },
        // 6 · Carnegie scribbles his price: whip to the golf green, Carnegie writes on a slip
        { set: "golf", word: [3, "Carnegie"], trans: "whip", dir: 1, light: "day", cam: CAM.fit([0.1, 1.35, -1.9], { w: 1.9, a0: -12, a1: -4, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.slip.p.visible = true; H.slip.p.position.set(0.3, 1.2, -1.75); H.slip.p.scale.setScalar(0.6); H.slip.draw({ n: Math.min(12, Math.max(0, Math.floor((f - tCar3 - 12) / 3))) });
            S.actor("carnegie", { x: 0, z: -2.0, expr: "grin", prop: "hold", look: 0.2, scale: 0.92 }); } },
        // 7 · on a slip: nearly half a billion: insert on the slip; NEARLY HALF A BILLION
        { set: "golf", word: [3, "slip:"], light: "day", steady: true, coc: 12, cam: CAM.fit([0, 1.3, -1.6], { w: 0.95, a0: 0, a1: 4, elev: 8, push: 0.08 }),
          act: (S, u, f) => { H.slip.p.visible = true; H.slip.p.position.set(0, 1.3, -1.6); H.slip.p.scale.setScalar(1); H.slip.draw({ n: Math.min(12, 3 + Math.floor((f - tSlip) / 2)) });
            S.pop("label", tHalf3 - 2, 44, { x: 0, y: 1.62, z: -1.5, w: 0.8, h: 0.17, text: "NEARLY HALF A BILLION", bg: RED, col: "#ffffff", hold: true }); } },
        // 8 · Morgan says: I accept this price — whip to the black library, Morgan reads the slip; bubble; kick on "price."
        { set: "library", word: [4, "Morgan"], trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([0.1, 1.5, -1.3], { w: 2.0, a0: 12, a1: 4, e0: 6, e1: 4, push: 0.12 }),
          act: (S, u, f) => { H.fire.scale.y = 1 + 0.2 * Math.sin(f * 0.6); H.lslip.visible = true; H.lslip.position.set(0.02, 1.08, -1.0);
            S.actor("morgan", { x: 0, z: -1.5, expr: f > tPrice ? "grin" : "stern", prop: "hold", look: 0.1 });
            S.say("I accept this price.", tI - 4, 44, { x: 0.55, y: AH + 0.6, z: -1.3, w: 1.1, h: 0.4, tail: "left" }); S.kick(tPrice + 2, 0.12); } },
        // 9 · Then he hails Carnegie as the world's richest man: wide library, handshake, confetti; WORLD'S RICHEST MAN
        { set: "library", word: [5, "Then"], trans: "dissolve", light: "lamp", cam: CAM.fit([0, 1.4, -1.4], { w: 3.0, a0: -8, a1: 2, e0: 8, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.fire.scale.y = 1 + 0.2 * Math.sin(f * 0.6); S.actor("morgan", { x: 0.55, z: -1.5, expr: "laugh", prop: "point", look: -0.5 }); S.actor("carnegie", { x: -0.55, z: -1.5, expr: f > tRich ? "laugh" : "smile", prop: "fists", look: 0.4, scale: 0.92 });
            S.pop("confetti", tRich, 40, { x: 0, y: 2.4, z: -1.3, w: 2.2, h: 1.2 });
            S.pop("label", tRich - 4, 50, { x: -0.3, y: 2.75, z: -1.3, w: 1.8, h: 0.4, text: "WORLD'S RICHEST MAN", bg: GOLD, col: INK, hold: true }); } },
        // 10 · Carnegie takes his share in bonds: golf green golden, he holds up a GOLD BOND
        { set: "golf", word: [6, "Carnegie"], trans: "whip", dir: 1, light: "golden", coc: 10, cam: CAM.fit([0, 1.45, -2.0], { w: 1.8, a0: 8, a1: 0, elev: 3, push: 0.12 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tBonds - 10, tBonds + 2)); H.bond.visible = true; H.bond.position.set(0.35, 1.2 + 0.7 * k, -1.8);
            S.actor("carnegie", { x: -0.1, z: -2.0, expr: "grin", prop: "up", look: 0.3, scale: 0.92 });
            S.pop("label", tBonds - 2, 40, { x: 0.35, y: 2.45, z: -1.7, w: 1.0, h: 0.28, text: "BONDS, NOT STOCK", bg: CREAM, col: INK, hold: true }); } },
        // 11 · Imagine you're Hank, a clerk: whip to Broad Street, Hank with his savings; HANK, A CLERK
        { set: "curb", word: [7, "Imagine"], trans: "whip", dir: -1, light: "day", cam: CAM.fit([-0.4, 1.4, -1.6], { w: 2.4, a0: -10, a1: -2, e0: 6, e1: 4, push: 0.12 }),
          act: (S, u, f) => { H.board.draw({ p: "$50" }); curbCrowd(S, f); S.actor("hank", { x: -0.4, z: -1.6, expr: "grin", prop: "hold", look: 0.3 });
            S.pop("label", tHank - 4, 40, { x: -0.4, y: 2.45, z: -1.4, w: 1.3, h: 0.32, text: "HANK, A CLERK", bg: GOLD, col: INK, hold: true }); } },
        // 12 · buying the stock: Hank takes a U.S. STEEL COMMON certificate, delighted
        { set: "curb", word: [7, "buying"], light: "day", coc: 10, cam: CAM.fit([-0.3, 1.5, -1.5], { w: 1.5, a0: 10, a1: 4, elev: 3, push: 0.12 }),
          act: (S, u, f) => { H.board.draw({ p: "$50" }); H.cert.visible = true; H.cert.position.set(0.2, 1.05, -1.2); S.actor("hank", { x: -0.4, z: -1.6, expr: "laugh", prop: "hold", look: 0 }); S.pop("coin", tBuying + 4, 18, { x: -0.1, y: 1.9, z: -1.3, w: 0.3, h: 0.3 }); } },
        // 13 · about fifty dollars: insert on the chalk board, $50
        { set: "curb", word: [7, "fifty"], light: "day", steady: true, coc: 11, cam: CAM.fit([1.3, 1.85, -2.0], { w: 1.6, a0: 4, a1: 0, elev: 2, push: 0.08 }),
          act: (S, u, f) => { H.board.draw({ p: "$50", sub: "COMMON STOCK" }); S.kick(tFifty + 2, 0.06); S.pop("arrow", tFifty, 30, { x: 2.15, y: 1.9, z: -1.9, w: 0.3, h: 0.5, dir: "up" }); } },
        // 14 · Why would the seller skip America's hottest stock?: sunset street, Hank reads CARNEGIE TAKES BONDS, question mark
        { set: "curb", word: [8, "Why"], trans: "dissolve", light: "sunset", cam: CAM.fit([-0.1, 1.45, -1.6], { w: 2.0, a0: -6, a1: 4, e0: 6, e1: 3, push: 0.12 }),
          act: (S, u, f) => { H.board.draw({ p: "$50" }); S.pop("label", tWhy - 4, 80, { x: -0.1, y: 2.55, z: -1.3, w: 1.7, h: 0.32, text: "NEWS: CARNEGIE TAKES BONDS", bg: CREAM, col: INK, hold: true }); S.actor("hank", { x: -0.4, z: -1.6, expr: "nervous", prop: "paper", look: 0.2, headTilt: 6 });
            S.pop("question", tStock8 - 6, 40, { x: 0.25, y: AH + 0.55, z: -1.4, w: 0.35, h: 0.5, hold: true }); } },
        // 15 · You see, lend money to a food truck: whip to the beach taco truck, Hank hands Tito the loan
        { set: "truck", word: [9, "You"], trans: "whip", dir: 1, light: "noon", cam: CAM.fit([0.0, 1.4, -1.2], { w: 3.4, a0: -12, a1: -4, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { S.actor("tito", { x: -1.1, z: -1.4, expr: "smile", prop: "wave", wave: 0.6, look: 0.4 }); S.actor("hank", { x: 1.1, z: -1.0, expr: "smile", prop: "point", look: -0.6 });
            S.pop("label", tLend - 2, 50, { x: 0.5, y: 2.6, z: -0.9, w: 1.2, h: 0.32, text: "YOUR LOAN", bg: GOLD, col: INK, hold: true }); S.pop("dollar", tLend + 4, 24, { x: 1.0, y: 1.6, z: -0.9, w: 0.35, h: 0.35 }); } },
        // 16 · and you get paid first: coins fly out of the window straight to Hank; PAID FIRST
        { set: "truck", word: [9, "paid"], light: "noon", coc: 10, cam: CAM.fit([0.7, 1.5, -1.2], { w: 2.2, a0: 14, a1: 6, elev: 3, push: 0.12 }),
          act: (S, u, f) => { H.coins.forEach((c, i) => { const k = E.prog(f, tPaid - 6 + i * 3, tPaid + 8 + i * 3); c.visible = k > 0 && k < 1; c.position.set(E.lerp(0.2, 1.05, k), 1.7 + 0.6 * Math.sin(k * Math.PI), E.lerp(-1.95, -0.95, k)); c.rotation.y = f * 0.4; });
            S.actor("tito", { x: -1.1, z: -1.4, expr: "smile", prop: "point", look: 0.6 }); S.actor("hank", { x: 1.1, z: -1.0, expr: "laugh", prop: "hold", look: -0.4 });
            S.pop("label", tPaid - 2, 40, { x: 0.75, y: 2.5, z: -0.8, w: 1.2, h: 0.32, text: "PAID FIRST", bg: GREEN, col: "#ffffff", hold: true }); } },
        // 17 · Own the truck, and you get whatever's left: close on Tito, the owner, holding one lonely coin; WHAT'S LEFT
        { set: "truck", word: [10, "Own"], trans: "whip", dir: -1, light: "noon", coc: 10, cam: CAM.fit([-1.1, 1.75, -1.4], { w: 1.6, a0: -6, a1: 2, elev: 3, push: 0.12 }),
          act: (S, u, f) => { S.actor("tito", { x: -1.1, z: -1.4, expr: f > tLeft ? "nervous" : "smile", prop: "shrug", look: 0 });
            S.pop("label", tOwn - 2, 40, { x: -1.1, y: 2.75, z: -1.2, w: 0.9, h: 0.3, text: "OWNER", bg: CREAM, col: INK, hold: true });
            S.pop("coin", tLeft - 4, 30, { x: -0.75, y: 1.3, z: -1.1, w: 0.22, h: 0.22, hold: true }); S.pop("label", tLeft - 2, 30, { x: -1.1, y: 2.45, z: -1.1, w: 1.1, h: 0.28, text: "WHAT'S LEFT", bg: RED, col: "#ffffff", hold: true }); } },
        // 18 · What's left?: push THROUGH into the navy stage, the glass tank labelled U.S. STEEL $1.4 BILLION, still empty
        { set: "tank", word: [11, "What's"], trans: "zoom", light: K.backdrop(NAVY), cam: CAM.fit([0, 2.0, -2.0], { w: 4.2, a0: -10, a1: 0, e0: 10, e1: 6, push: 0.1 }),
          act: (S, u, f) => { tankFill(0.02, 0.01); S.pop("question", tWhats + 4, 26, { x: 0, y: 2.0, z: -1.0, w: 0.4, h: 0.6 }); } },
        // 19 · Government investigators later valued the property: two inspectors with a ruler, steel ingots rise
        { set: "tank", word: [11, "investigators"], light: K.backdrop(NAVY), cam: CAM.fit([0, 1.6, -1.4], { w: 3.4, a0: 10, a1: 2, e0: 8, e1: 5, push: 0.1 }),
          act: (S, u, f) => { tankFill(0.05 + 0.95 * E.ss(E.prog(f, tValued - 4, tValued + 26)), 0.01);
            S.actor("insp1", { x: -1.0, z: -0.3, expr: "stern", prop: "paper", look: 0.4 }); S.actor("insp2", { x: 1.0, z: -0.3, expr: "nervous", prop: "point", look: -0.4 });
            S.pop("label", tInv - 6, 50, { x: 0, y: 2.6, z: -0.4, w: 2.0, h: 0.3, text: "GOVERNMENT INVESTIGATORS", bg: CREAM, col: INK, hold: true }); } },
        // 20 · at about half: steel fills half the tank; REAL PROPERTY ≈ HALF
        { set: "tank", word: [11, "about"], light: K.backdrop(NAVY), steady: true, cam: CAM.fit([0, 1.9, -2.0], { w: 3.0, a0: 2, a1: 0, e0: 4, e1: 3, push: 0.06 }),
          act: (S, u, f) => { tankFill(1, 0.01); S.kick(tHalf11, 0.08);
            S.pop("label", tHalf11 - 4, 40, { x: 0, y: 2.2, z: -1.1, w: 1.8, h: 0.4, text: "REAL PROPERTY ≈ HALF", bg: GOLD, col: INK, hold: true }); } },
        // 21 · Critics called the rest water: the top half floods with water; WATER
        { set: "tank", word: [12, "Critics"], trans: "dissolve", light: K.backdrop(NAVY), cam: CAM.fit([0, 2.1, -2.0], { w: 3.4, a0: -6, a1: 4, e0: 6, e1: 10, push: 0.08 }),
          act: (S, u, f) => { tankFill(1, 0.02 + 0.98 * E.ss(E.prog(f, tCritics + 4, tWater12))); S.pop("puff", tWater12, 18, { x: 0, y: 3.3, z: -1.1, w: 1.2, h: 0.6 });
            S.pop("label", tWater12 - 2, 30, { x: 0, y: 2.8, z: -1.0, w: 1.2, h: 0.4, text: "WATER", bg: WATER, col: "#ffffff", hold: true }); } },
        // 22 · By 1904: smash to the stormy street, Hank under rain; 1904
        { set: "curb", word: [13, "By"], trans: "smash", light: "storm", cam: CAM.fit([0.2, 1.5, -1.8], { w: 3.2, a0: 10, a1: 2, e0: 6, e1: 4, push: 0.1, roll: 2 }),
          act: (S, u, f) => { H.board.draw({ p: "$50", down: true }); H.puddle.visible = true; S.snow(0.8); S.actor("hank", { x: -0.4, z: -1.6, expr: "nervous", prop: "hold", look: 0.4 });
            S.pop("label", tBy, 50, { x: -0.4, y: 2.5, z: -1.4, w: 0.9, h: 0.34, text: "1904", bg: CREAM, col: INK, hold: true }); } },
        // 23 · your share sells below ten dollars: insert on the board, $50 → UNDER $10, red arrow down; Hank shocked
        { set: "curb", word: [13, "below"], light: "storm", coc: 9, cam: CAM.fit([0.75, 1.6, -1.8], { w: 2.2, a0: 6, a1: 0, elev: 3, push: 0.1 }),
          act: (S, u, f) => { H.board.draw(f >= tTen ? { p: "UNDER $10", down: true, sub: "was $50" } : { p: "$50", down: true }); H.puddle.visible = true; S.snow(0.8);
            S.actor("hank", { x: 0.05, z: -1.3, expr: f >= tTen ? "shock" : "nervous", prop: "shrug", look: 0.5 }); S.kick(tTen, 0.14); S.pop("arrow", tTen, 30, { x: 2.15, y: 1.6, z: -1.9, w: 0.35, h: 0.6, dir: "down" }); } },
        // 24 · Carnegie's bonds kept paying: dissolve to the golf green at golden hour, Carnegie in a deck chair, coins drop into his hat
        { set: "golf", word: [14, "Carnegie's"], trans: "dissolve", light: "golden", cam: CAM.fit([0.6, 1.0, -2.1], { w: 2.4, a0: -10, a1: -2, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.chair.visible = true; H.hatcoins.visible = true; H.hatcoins.coins.forEach((c, i) => { c.visible = i < 2 + Math.floor((f - tCars) / 7); });
            S.actor("carnegie", { x: 0.6, y: 0.1, z: -2.1, mode: "sit", expr: "smile_closed", prop: "hold", look: 0.2, scale: 0.92 });
            for (let i = 0; i < 4; i++) S.pop("coin", tCars + 4 + i * 12, 14, { x: 1.1, y: 1.4, z: -1.5, w: 0.22, h: 0.22, rise: -0.4 });
            S.pop("label", tPaying - 4, 40, { x: 0.6, y: 2.25, z: -1.9, w: 1.4, h: 0.3, text: "INTEREST: PAID", bg: GREEN, col: "#ffffff", hold: true }); } },
        // 25 · Morgan bought the steel: navy stage, Morgan pats the ingot half of the tank
        { set: "tank", word: [15, "Morgan"], trans: "whip", dir: 1, light: K.backdrop(NAVY), cam: CAM.fit([0, 1.4, -0.9], { w: 2.6, a0: -12, a1: -4, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { tankFill(1, 1); S.actor("morgan", { x: -0.7, z: -0.4, expr: "grin", prop: "point", look: 0.6 });
            S.pop("label", tMor15, 30, { x: -0.6, y: 1.1, z: -0.7, w: 1.0, h: 0.28, text: "STEEL", bg: STEEL, col: INK, hold: true }); } },
        // 26 · You bought the water: Hank before the tank — on "water." the tank bursts, SPLASH! he is drenched
        { set: "tank", word: [15, "You"], light: K.backdrop(NAVY), cam: CAM.fit([0.2, 1.6, -0.7], { w: 2.6, a0: 6, a1: 0, e0: 6, e1: 4, push: 0.12 }),
          act: (S, u, f) => { const burst = f >= tWater15, k = E.prog(f, tWater15, tWater15 + 10); tankFill(1, burst ? Math.max(0.05, 1 - k) : 1);
            H.wave.visible = burst && k < 1; H.wave.position.set(0.2, 0.6, E.lerp(-1.2, -0.3, k)); H.wave.scale.set(1.6 * k + 0.2, 1.2 * k + 0.2, 1.0);
            S.actor("hank", { x: 0.35, z: -0.5, expr: burst ? "shock" : "grin", prop: burst ? "shrug" : "point", look: burst ? 0 : -0.5 });
            S.kick(tWater15, 0.3); S.pop("impact", tWater15, 26, { x: 0.3, y: 2.55, z: -0.4, w: 1.4, h: 0.5, text: "SPLASH!" }); S.pop("puff", tWater15, 18, { x: 0.3, y: 1.2, z: -0.3, w: 1.4, h: 1.0 }); } },
        // 27 · Follow…: calm Broad Street at golden hour, Hank (smiling, a puddle at his feet) points up at the follow card, framed low
        { set: "curb", word: [16, "Follow."], lead: 2, steady: true, light: "golden", cam: CAM.fit([-0.4, 2.25, -1.6], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.board.draw({ p: "$50" }); H.puddle.visible = true; S.actor("hank", { x: -0.4, z: -1.4, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
