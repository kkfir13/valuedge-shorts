// "The Prize Was in the Sack" — the Bazacle mill company of Toulouse (1372-1946), the oldest documented shareholding company.
// Sources: NBER w20199 / JFE 2019 (Le Bris, Goetzmann, Pouget: founded 1372, grain distributions, 1709 ice destroyed the dam and
// prices fell, ~5% average dividend yield, near-zero real capital appreciation), NBER w21335 (1/16 of grain milled, talhas and
// seized shares, the engineer who took half the shares), Quartz 2014 (freely sold shares, 1/16 fee, floods/plagues/revolution,
// 1709 ice floes and price fall), Yale SOM 2014, Wikipedia (dividend paid in kind, Garonne, nationalised 1946).
// Invented for illustration: Bernat the shareholder, Peira the buyer, Guilhem the farmer, the notary, Dr. Rosa the economist,
// the flying sack, the apple orchard, the amber dividend stage with the empty PRICE trophy.
// Worlds: the Garonne weir with three pink-brick mills and turning water wheels; the mill floor with millstones and the row of
// sixteen sacks; a pink-brick Toulouse market street with the notary's price board; the frozen river of 1709; an economist's
// modern office with ledger towers and a flat price chart; an old apple orchard; an amber stage with a sack chute and a trophy.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#e0403a", GREEN = "#2fae5a", GRAIN = "#e3c27a", BRICK = "#c97a5a";
  const AMBER = K.backdrop("#d98f3a");

  const tt = (B, s, bg, fg, pw, ph, font = "Arial Black") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
    g.fillStyle = bg; g.fillRect(0, 0, w, h); const lines = s.split("\n"); let fs = Math.round((h * 0.62) / lines.length); g.font = `bold ${fs}px ${font}`;
    const mw = Math.max(...lines.map((l) => g.measureText(l).width)); if (mw > w * 0.86) fs = Math.floor((fs * w * 0.86) / mw);
    g.font = `bold ${fs}px ${font}`; g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12 + 4));
    const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const fit = (c, txt, x, y, fs, maxw, col, font = "Arial Black") => { c.font = `bold ${fs}px ${font}`; const m = c.measureText(txt).width; if (m > maxw) fs = Math.floor((fs * maxw) / m);
    c.fillStyle = col; c.font = `bold ${fs}px ${font}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, x, y); };
  const board = (bg, fg) => (c, w, h, q) => { c.fillStyle = q.bg ?? bg; c.fillRect(0, 0, w, h); fit(c, q.t ?? "", w / 2, h * 0.53, Math.round(h * 0.62), w * 0.9, q.c ?? fg); };
  // flat price chart 1372 -> 1946 (real price wiggles around one level); k = how much of the line is drawn
  const chart = (c, w, h, q) => { c.fillStyle = "#14161c"; c.fillRect(0, 0, w, h); fit(c, q.title ?? "REAL SHARE PRICE", w / 2, h * 0.12, Math.round(h * 0.1), w * 0.85, GOLD);
    c.strokeStyle = "#5a6070"; c.lineWidth = 4; c.beginPath(); c.moveTo(w * 0.08, h * 0.85); c.lineTo(w * 0.94, h * 0.85); c.moveTo(w * 0.08, h * 0.85); c.lineTo(w * 0.08, h * 0.22); c.stroke();
    fit(c, "1372", w * 0.12, h * 0.93, Math.round(h * 0.07), w * 0.2, "#c8ccd8"); fit(c, "1946", w * 0.9, h * 0.93, Math.round(h * 0.07), w * 0.2, "#c8ccd8");
    const k = q.k ?? 1, n = 60; c.strokeStyle = "#5cf08f"; c.lineWidth = 9; c.lineJoin = "round"; c.beginPath();
    for (let i = 0; i <= n * k; i++) { const x = w * (0.08 + 0.86 * (i / n)), y = h * (0.55 + 0.09 * Math.sin(i * 1.7) * Math.cos(i * 0.6) + (i > 33 && i < 37 ? 0.18 : 0)); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); };

  // a grain sack (bottom at y)
  const sack = (B, x, y, z, s = 1, col = GRAIN, parent) => { const g = B.grp(x, y, z, 0, s, parent); B.ball(0.3, col, 0, 0.34, 0, { in: g, sy: 1.2, sx: 0.95, sz: 0.85 });
    B.cyl(0.08, 0.13, 0.14, col, 0, 0.66, 0, { in: g }); B.cyl(0.09, 0.09, 0.04, "#7a4a2a", 0, 0.7, 0, { in: g }); B.ball(0.1, col, 0, 0.84, 0, { in: g, sy: 0.7 }); return B.dyn(g); };
  // a water wheel facing +z (rotate .rotation.z)
  const wheel = (B, x, y, z) => { const g = B.dyn(B.grp(x, y, z, 0, 1)); const rim = B.cyl(1.0, 1.0, 0.1, "planks:#6a4a2a", 0, -0.05, 0, { in: g, rx: Math.PI / 2, seg: 22 }); rim.position.set(0, 0, 0);
    const hub = B.cyl(0.2, 0.2, 0.3, "#3a2a1a", 0, 0, 0, { in: g, rx: Math.PI / 2, seg: 12 }); hub.position.set(0, 0, 0.08);
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, p = B.box(0.12, 0.42, 0.42, "planks:#9a6a3a", 0, 0, 0, { in: g }); p.position.set(Math.cos(a) * 1.02, Math.sin(a) * 1.02, 0.1); p.rotation.z = a; }
    for (let i = 0; i < 5; i++) { const sp = B.box(0.08, 2.0, 0.06, "#5a3a24", 0, 0, 0, { in: g }); sp.position.set(0, 0, 0.1); sp.rotation.z = (i / 5) * Math.PI; } return g; };
  // a pink-brick mill house on the weir with a wheel in front
  const mill = (B, x, z, sign) => { B.box(3.0, 2.6, 2.6, "brick:" + BRICK, x, 0.7, z); const r = B.cone(2.25, 1.3, "#8a3a2a", x, 3.3, z, { seg: 4 }); r.rotation.y = Math.PI / 4;
    B.plate(0.8, 0.85, "planks:#4a2e1c", x, 2.55, z + 1.31, { d: 0.04, edge: "#3a2418" }); for (const sx of [-0.95, 0.95]) B.plate(0.55, 0.6, "#2a2430", x + sx, 1.75, z + 1.31, { d: 0.03, edge: "#e8d8c0" });
    if (sign) B.plate(1.7, 0.36, tt(B, sign, "#f4efe2", "#5a2a1a", 1.7, 0.36), x, 1.2, z + 1.33, { d: 0.03, edge: "#5a3a24" });
    return wheel(B, x + 1.0, 0.75, z + 1.65); };

  return {
    cast: {
      bernat: { jacket: "#8a3b2a", pants: "#4a4434", boots: "#4a2e1c", hat: "cap", cap: "#2f5a8a", skin: "#f2c8a0", moustache: "#5a3a24", buttons: "#e8d8a8" },
      peira: { jacket: "#3a6a8a", pants: "#3a6a8a", boots: "#4a2a2a", hat: "bonnet", dress: "#3a6a8a", skin: "#f5d0b0", buttons: "#f2c14e" },
      guilhem: { jacket: "#6a7a3a", pants: "#5a4a34", boots: "#3a2418", hat: "hair", hair: "#3a2a1a", skin: "#c99067", build: "stout" },
      miller: { jacket: "#ece4d4", pants: "#b8ab94", boots: "#5a3a24", hat: "cap", cap: "#f4efe2", skin: "#f0c09a", moustache: "#8a6a4a" },
      notary: { jacket: "#2a2a3a", pants: "#2a2a3a", boots: "#1a1a22", hat: "wig", skin: "#ecd0b6", buttons: "#c9a44a" },
      rosa: { jacket: "#2f4a6a", pants: "#2a2f3a", boots: "#2a2020", hat: "hair", hair: "#2a1a14", skin: "#a8724a", buttons: "#e8e0c8" },
    },
    sets: {
      // the Garonne weir: grass bank, river, a long stone weir with three pink-brick mills and turning water wheels
      garonne: (B) => {
        B.set.landscape({ kind: "meadow", hills: true, count: 18, clear: 14, seed: 9 });
        H.river = B.dyn(B.ground("water", 300, 13, { z: -9.5, y: 0.04, tile: 6 }));
        B.box(44, 0.7, 1.8, "concrete:#a8998a", 0, 0, -7.1);
        H.wheels = [mill(B, -4.6, -7.6), mill(B, 0, -7.6, "BAZACLE"), mill(B, 4.6, -7.6)];
        B.box(0.12, 0.12, 1.1, "#5a3a24", 0, 3.05, -5.9); // hoist beam
        H.banner = B.dyn(B.plate(5.2, 0.7, tt(B, "ONE COMPANY · 1372", GOLD, INK, 5.2, 0.7), 0, 4.95, -5.7, { d: 0.05, edge: "#5a3a24" })); H.banner.visible = false; H.banner.userData.base.v = false;
        H.fsack = sack(B, 0, 2.5, -5.6, 0.9);
        H.rest = sack(B, 0.75, 0, 0.9, 0.9); H.rest.visible = false; H.rest.userData.base.v = false;
        B.prop.fence({ x: -3.2, z: -1.2, len: 3.6, col: "#8a6a4a" }); B.prop.bush({ x: 3.4, z: -1.6 }); B.prop.rock({ x: -2.2, z: -2.2, r: 0.5 });
        B.lamp(0, 6, 3, "#fff0d8", 2.0, 16);
      },
      // the mill floor: two millstones, a hopper, a row of sixteen sacks, the dividend sack
      millroom: (B) => {
        B.set.room({ style: "cabin", w: 8, d: 7, h: 3.4, door: false, windows: [2.6] });
        B.cyl(0.9, 0.9, 0.32, "concrete:#8a847a", -1.5, 0, -1.9, { seg: 28 });
        H.stone = B.dyn(B.grp(-1.5, 0.32, -1.9, 0, 1)); B.cyl(0.82, 0.82, 0.26, "concrete:#a49e94", 0, 0, 0, { in: H.stone, seg: 28 }); B.box(0.14, 0.06, 0.8, "#5a5048", 0.35, 0.26, 0, { in: H.stone });
        const hop = B.cone(0.55, 0.7, "planks:#8a5a34", -1.5, 0.75, -1.9, { seg: 4 }); hop.rotation.x = Math.PI; hop.position.y = 1.1;
        H.row = []; for (let i = 0; i < 16; i++) H.row.push(sack(B, -2.85 + i * 0.38, 0, -3.0 + (i % 2) * 0.12, 0.62));
        H.gsack = sack(B, 1.6, 0, -1.6, 0.85, "#e8b84a");
        B.prop.barrel({ x: 3.4, z: -1.3 }); B.prop.crate({ x: 3.3, z: -0.4, size: 0.6, label: "WHEAT" }); B.prop.table({ x: -3.0, z: 0.4, w: 1.2, d: 0.7 });
        B.lamp(0, 3.0, 0.6, "#fff0d0", 1.8, 10);
      },
      // a pink-brick Toulouse market street with the notary's share-price board and a market stall
      toulouse: (B) => {
        B.set.street({ style: ["brick", "shop"], signs: ["NOTARY", "BAKER", "CLOTH", "INN", "GRAIN", "WINE"], ground: "cobble", length: 36, seed: 3 });
        H.pboard = live(B, 1.5, 1.0, 2.5, 2.0, -1.8, (c, w, h, q) => { c.fillStyle = "#1e2a22"; c.fillRect(0, 0, w, h); fit(c, "SHARE PRICE", w / 2, h * 0.2, Math.round(h * 0.18), w * 0.85, "#f4efe2");
          fit(c, q.p ?? "HIGH", w / 2, h * 0.62, Math.round(h * 0.4), w * 0.85, q.c ?? "#5cf08f"); }, { frame: "#5a3a24", init: {}, ry: -0.5 });
        B.box(0.08, 1.5, 0.08, "#5a3a24", 2.5, 0, -1.85);
        B.prop.table({ x: -1.7, z: -1.8, w: 1.4, d: 0.8, col: "planks:#8a5a34" }); for (const sx of [-2.1, -1.7, -1.3]) sack(B, sx, 0.78, -1.8, 0.45);
        H.scroll = B.dyn(B.plate(0.55, 0.38, tt(B, "SHARE", "#f6ecd0", "#5a2a1a", 0.55, 0.38), 0, 1.15, 0, { d: 0.02, edge: "#c9a44a" }));
        H.bill = B.dyn(B.plate(0.5, 0.34, tt(B, "REPAIRS\nPAY!", "#f6ecd0", RED, 0.5, 0.34), 0, 1.15, 0, { d: 0.02, edge: "#8a2a1a" })); H.bill.visible = false; H.bill.userData.base.v = false;
        B.prop.lampPost({ x: -2.8, z: -0.6 });
        B.lamp(0, 5, 3, "#fff0d8", 2.0, 14);
      },
      // the frozen Garonne of 1709: snow banks, ice slabs, the weir in segments, one mill behind
      ice: (B) => {
        B.set.landscape({ kind: "snow", count: 14, clear: 14, seed: 4 });
        B.ground("water", 300, 13, { z: -9.5, y: 0.04, tile: 6 });
        H.seg = []; for (let i = 0; i < 12; i++) H.seg.push(B.dyn(B.box(1.95, 0.7, 1.8, "concrete:#a8a29a", -11 + i * 2, 0, -7.1)));
        mill(B, -4.6, -7.6); B.box(30, 0.25, 30, "snow", 0, 0, -25);
        H.slabs = [[-2.2, 0.0], [0.2, 0.6], [2.3, -0.4], [-0.9, 1.2], [1.3, 1.7]].map(([x, d], i) => { const s = B.dyn(B.box(1.6 + (i % 2) * 0.4, 0.5, 1.3, "#bcd8f2", x, 0.0, -12 - d)); s.rotation.y = (i - 2) * 0.15; return s; });
        B.lamp(0, 6, 3, "#eef6ff", 1.6, 16);
      },
      // a modern economist's office: towers of old ledgers, a desk, the flat price chart on the wall
      study: (B) => {
        B.set.room({ style: "office", w: 8, d: 6.5, h: 3.3, door: false, windows: [-2.6] });
        B.prop.desk({ x: -0.4, z: -1.6, w: 2.0, col: "#6a4a30" });
        for (const [x, z, h] of [[-2.9, -2.6, 2.1], [-2.3, -2.7, 1.5], [-3.0, -1.8, 1.2], [2.9, -2.4, 1.8], [3.1, -1.6, 1.0]]) B.box(0.55, h, 0.45, "books", x, 0, z);
        for (let i = 0; i < 4; i++) B.box(0.5, 0.09, 0.35, ["#7a3a2a", "#3a5a3a", "#8a6a2a", "#3a3a6a"][i], -0.8, 0.78 + i * 0.09, -1.6);
        H.chart = live(B, 2.3, 1.5, 0.9, 1.85, -3.18, chart, { frame: "#2a2d36", init: {} });
        B.prop.plant({ x: 2.4, z: -2.8 }); B.lamp(0, 3.0, 0.5, "#fff4e0", 1.6, 10);
      },
      // an old apple orchard: a thick old tree heavy with apples, a basket, a fence, hills
      orchard: (B) => {
        B.set.landscape({ kind: "farm", hills: true, count: 16, clear: 10, seed: 12 });
        B.cyl(0.34, 0.6, 2.4, "bark", 0, 0, -2.6, { seg: 10 }); for (const [x, y, z, r] of [[0, 3.1, -2.6, 1.6], [1.2, 2.7, -2.4, 1.1], [-1.2, 2.7, -2.5, 1.15], [0.2, 4.0, -2.7, 1.1], [-0.4, 2.9, -1.6, 0.9]]) B.ball(r, "leaves:#4f8a3a", x, y, z, { seg: 14 });
        for (const [x, y, z] of [[0.9, 2.3, -1.4], [-0.8, 2.2, -1.3], [0.3, 2.0, -1.1], [-1.6, 2.6, -1.9], [1.7, 2.6, -1.8], [0.6, 3.4, -1.5], [-0.3, 3.6, -1.7]]) B.ball(0.13, "#d8322a", x, y, z);
        H.apples = [[-0.3, -1.0], [0.25, -1.05], [0.0, -0.9], [0.45, -0.95]].map(([x, z]) => B.dyn(B.ball(0.13, "#d8322a", x, 2.0, z)));
        H.basket = B.cyl(0.42, 0.32, 0.38, "planks:#b8843a", 0.1, 0, -0.9, { seg: 14 });
        B.prop.fence({ x: 0, z: -5.5, len: 12, col: "#9a7a52" });
        B.lamp(0, 6, 3, "#fff0d8", 2.0, 16);
      },
      // amber stage (metaphor): a chute pours dividend sacks onto a growing pile; a year counter; a pedestal with the empty PRICE trophy
      stage: (B) => {
        B.set.stage({ floor: "#7a4a22", back: "#d98f3a" });
        B.cyl(0.35, 0.35, 4.0, "metal:#8a8f96", -2.4, 2.6, -1.4, { seg: 14 }); B.cyl(0.42, 0.42, 0.15, "metal:#c9a44a", -2.4, 2.5, -1.4, { seg: 14 });
        H.pile = []; let n = 0; for (let row = 0; row < 5; row++) for (let i = 0; i < 6 - row; i++) { H.pile.push(sack(B, -3.1 + i * 0.5 + row * 0.25, row * 0.5, -1.0 - (n % 2) * 0.12, 0.7)); n++; }
        H.drop = sack(B, -2.4, 2.3, -1.4, 0.7);
        H.year = live(B, 1.3, 0.5, -1.1, 3.7, -2.4, board("#14161c", GOLD), { frame: GOLD, init: { t: "1372" } });
        H.chart = live(B, 2.0, 1.3, 2.0, 2.6, -2.6, chart, { frame: GOLD, init: {} });
        B.prop.pedestal({ x: 1.1, z: -0.2, r: 0.55, h: 0.8, col: "#5a3a1a", trim: GOLD });
        H.cup = B.dyn(B.grp(1.1, 0.8, -0.2, 0, 1)); B.cyl(0.22, 0.26, 0.06, "metal:#e8b83a", 0, 0, 0, { in: H.cup }); B.cyl(0.05, 0.05, 0.3, "metal:#e8b83a", 0, 0.06, 0, { in: H.cup });
        B.cyl(0.38, 0.16, 0.5, "metal:#f2c14e", 0, 0.36, 0, { in: H.cup, open: true, seg: 20 }); B.plate(0.46, 0.17, tt(B, "PRICE", "#1d1a26", GOLD, 0.46, 0.17), 0, 0.6, 0.3, { in: H.cup, d: 0.02, edge: GOLD });
        H.big = sack(B, 1.1, 6, -0.2, 2.2, "#e8b84a"); H.big.visible = false; H.big.userData.base.v = false;
        B.lamp(0, 6, 4, "#fff4e0", 4, 18);
      },
    },
    shots: (() => {
      const tStock = W(0, "stock"), tDiv0 = W(0, "dividends"), tWheat0 = W(0, "wheat.");
      const tToul = W(1, "Toulouse,"), tThir = W(1, "thirteen"), tMerge = W(1, "merge"), tComp = W(1, "company.");
      const tAmst = W(2, "Amsterdam,"), tSell = W(2, "sell"), tAny = W(2, "anyone.");
      const tFarmer = W(3, "farmer"), tGrinds = W(3, "grinds"), tOne3 = W(3, "one"), tSixteen = W(3, "sixteen.");
      const tDivd4 = W(4, "dividend."), tNot = W(4, "Not"), tGrain4 = W(4, "Grain.");
      const tFloods = W(5, "Floods,"), tPlag = W(5, "plagues,"), tRev = W(5, "revolution."), tTurn = W(5, "turning.");
      const tSev = W(6, "seventeen"), tSmash = W(6, "smashes"), tDam = W(6, "dam,"), tPrice6 = W(6, "price"), tColl = W(6, "collapses.");
      const tPay7 = W(7, "pay"), tLose = W(7, "lose"), tShares7 = W(7, "shares.");
      const tSix8 = W(8, "six"), tRec = W(8, "records."), tAfter = W(8, "After"), tBarely = W(8, "barely"), tMoved = W(8, "moved.");
      const tWhere = W(9, "where"), tFrom = W(9, "from?");
      const tTree = W(10, "tree"), tBigger = W(10, "bigger."), tGives = W(10, "gives"), tApples = W(10, "apples.");
      const tFive = W(11, "five"), tYear11 = W(11, "year,"), tCent11 = W(11, "centuries.");
      const tNever = W(12, "never"), tPrize12 = W(12, "prize.");
      const tSack = W(13, "sack.");
      const wheels = (f, sp = 0.05) => H.wheels.forEach((w, i) => (w.rotation.z = -f * sp - i));
      const flySack = (f, f0, f1) => { const k = E.clamp((f - f0) / (f1 - f0)); H.fsack.position.set(E.lerp(0, 0.05, k), E.lerp(2.55, 0.45, k) + 3.0 * Math.sin(Math.PI * k), E.lerp(-5.6, 0.95, k)); H.fsack.scale.setScalar(0.65); H.fsack.rotation.z = (1 - k) * f * 0.25; return k; };
      const pile = (k) => H.pile.forEach((s, i) => (s.visible = i < Math.round(H.pile.length * k)));
      return [
        // 0 · frame 0: the miller tosses a sack from the loft; the camera follows it across the river into Bernat's arms — THUD
        { set: "garonne", f: 0, light: "golden", cam: CAM.follow((u) => { const k = E.clamp(u / 0.5); return [0, E.lerp(2.55, 1.0, k) + 3.0 * Math.sin(Math.PI * k) * 0.8, E.lerp(-5.6, 0.85, k)]; }, [0.3, 0.5, 5.2], [0, -0.1, -0.5], 46),
          act: (S, u, f) => { wheels(f); flySack(f, 0, 26); S.actor("bernat", { x: 0, z: 0.55, expr: f < 26 ? "shock" : "grin", prop: "hold", look: 0 });
            S.kick(26, 0.1); S.pop("impact", 26, 16, { x: 0.6, y: 2.0, z: 0.9, w: 1.0, h: 0.42, text: "THUD!" });
            S.pop("label", tStock - 2, 40, { x: 0, y: 2.55, z: 0.8, w: 1.5, h: 0.34, text: "OLDEST STOCK", bg: GOLD, col: INK }); } },
        // 1 · paid its dividends in wheat: close on Bernat hugging the sack — DIVIDEND tag, grain sparkles
        { set: "garonne", word: [0, "dividends"], lead: 3, light: "golden", cam: CAM.fit([0, 1.35, 0.6], { w: 1.6, a0: -10, a1: -2, elev: 3, push: 0.1 }),
          act: (S, u, f) => { wheels(f); H.fsack.position.set(0.05, 0.42, 0.95); H.fsack.scale.setScalar(0.65); S.actor("bernat", { x: 0, z: 0.55, expr: "laugh", prop: "hold" });
            S.pop("label", tDiv0 - 2, 50, { x: 0.05, y: 2.15, z: 1.0, w: 0.95, h: 0.28, text: "DIVIDEND", bg: GOLD, col: INK, hold: true }); S.pop("sparks", tWheat0, 16, { x: 0.05, y: 1.3, z: 1.1, w: 0.9, h: 0.7 }); } },
        // 2 · Toulouse, France, 1372: whip to the pink-brick market street — TOULOUSE / 1372 cards, Peira and Guilhem stroll
        { set: "toulouse", beat: 1, trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0, 2.2, -2.5], { w: 6.0, a0: -8, a1: 2, elev: 8, push: 0.06 }),
          act: (S, u, f) => { H.scroll.visible = false; S.actor("peira", { x: E.lerp(-1.2, -0.4, u), z: -0.8, mode: "stroll", phase: f * 0.05, expr: "smile", look: 0.3 });
            S.actor("guilhem", { x: E.lerp(1.6, 0.9, u), z: -2.4, mode: "stroll", phase: f * 0.05 + 1, expr: "neutral", look: -0.3 });
            S.pop("label", tToul - 2, 70, { x: 0, y: 3.7, z: -1.6, w: 3.0, h: 0.7, text: "TOULOUSE", bg: "#f4efe2", col: "#5a2a1a", hold: true }); S.pop("label", tThir - 2, 40, { x: 0, y: 2.9, z: -1.6, w: 1.6, h: 0.55, text: "1372", bg: GOLD, col: INK }); } },
        // 3 · Millers on the Garonne: whip to the weir — three mills, three wheels turning, three millers on the bank
        { set: "garonne", word: [1, "Millers"], lead: 3, trans: "whip", dir: -1, light: "day", cam: CAM.fit([0, 1.8, -3.4], { w: 9.5, a0: -6, a1: 4, elev: 7, push: 0.05 }),
          act: (S, u, f) => { wheels(f); H.fsack.visible = false; for (const [k, x] of [["a", -2.2], ["b", 0], ["c", 2.2]]) S.actor("miller", { key: k, x, z: -0.4, expr: "smile", look: -x * 0.2 }); } },
        // 4 · merge their mills into one company: the millers step together, the ONE COMPANY banner drops on "company."
        { set: "garonne", word: [1, "merge"], lead: 3, light: "day", cam: CAM.fit([0, 2.6, -2.8], { w: 5.6, a0: 4, a1: -2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { wheels(f); H.fsack.visible = false; const k = E.ss(E.prog(f, tMerge, tMerge + 24));
            for (const [kk, x] of [["a", -2.2], ["b", 0], ["c", 2.2]]) S.actor("miller", { key: kk, x: x * E.lerp(1, 0.42, k), z: -0.4, expr: f >= tComp ? "laugh" : "grin", prop: f >= tComp ? "up" : null });
            const kb = E.bounce(E.prog(f, tComp - 8, tComp + 6)); H.banner.visible = f >= tComp - 8; H.banner.position.y = E.lerp(7.5, 3.95, kb);
            S.kick(tComp, 0.08); S.pop("confetti", tComp, 26, { x: 0, y: 3.3, z: -4.8, w: 4.0, h: 1.6, pop: false }); } },
        // 5 · Centuries before Amsterdam: dissolve to the street — TOULOUSE 1372 vs AMSTERDAM 1602 cards, Bernat holds his SHARE scroll
        { set: "toulouse", beat: 2, trans: "dissolve", light: "day", cam: CAM.fit([0, 1.9, -0.4], { w: 3.4, a0: 10, a1: 4, elev: 5, push: 0.08 }),
          act: (S, u, f) => { H.scroll.position.set(-0.55, 1.2, 0.35); S.actor("bernat", { x: -0.6, z: 0.1, expr: "grin", prop: "hold", look: 0.3 });
            S.pop("label", S.a + 2, 60, { x: -0.2, y: 2.85, z: 0.4, w: 2.0, h: 0.44, text: "TOULOUSE 1372", bg: GOLD, col: INK, hold: true });
            S.pop("label", tAmst - 2, 50, { x: 0.3, y: 2.3, z: 0.4, w: 2.0, h: 0.44, text: "AMSTERDAM 1602", bg: "#c8ccd8", col: INK, hold: true }); } },
        // 6 · you can sell your share to anyone: the scroll slides from Bernat to Peira — "Sold!"
        { set: "toulouse", word: [2, "sell"], lead: 3, light: "day", cam: CAM.fit([0, 1.4, 0.1], { w: 2.4, a0: -6, a1: 2, elev: 3, push: 0.1 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tSell, tAny)); H.scroll.position.set(E.lerp(-0.5, 0.5, k), 1.2 + 0.25 * Math.sin(Math.PI * k), 0.35);
            S.actor("bernat", { x: -0.75, z: 0.1, expr: "smile", prop: "hold", look: 0.5 }); S.actor("peira", { x: 0.75, z: 0.1, expr: f >= tAny ? "laugh" : "smile", prop: "hold", look: -0.5 });
            S.say("Sold!", tAny - 2, 30, { x: 1.05, y: AH + 0.75, z: 0.3, w: 0.9, h: 0.42, tail: "left" }); } },
        // 7 · Every farmer who grinds wheat here: whip into the mill floor — Guilhem carries a sack in, the millstone turns
        { set: "millroom", beat: 3, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([-0.6, 1.3, -1.6], { w: 4.2, a0: -12, a1: -4, elev: 7, push: 0.06 }),
          act: (S, u, f) => { H.stone.rotation.y = f * 0.12; S.actor("guilhem", { x: E.lerp(1.2, 0.0, E.ss(u)), z: -1.0, mode: u < 0.9 ? "stroll" : "stand", phase: f * 0.05, expr: "neutral", prop: "hold", look: -0.4 });
            S.actor("miller", { x: -2.4, z: -1.2, expr: "smile", look: 0.4 }); S.pop("puff", tGrinds, 16, { x: -1.5, y: 0.8, z: -1.5, w: 1.6, h: 0.6 }); } },
        // 8 · leaves one sack in sixteen: insert on the row of sixteen sacks — the sixteenth one hops up, 1 IN 16
        { set: "millroom", word: [3, "one"], lead: 3, light: "interior", steady: true, coc: 10, cam: CAM.fit([2.0, 0.8, -2.9], { w: 2.4, a0: 4, a1: -2, elev: 10, push: 0.08 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tOne3, tOne3 + 10)); H.row[15].position.y = 0.35 * k; H.row[15].scale.setScalar(0.62 * (1 + 0.3 * k));
            S.pop("label", tSixteen - 2, 30, { x: 2.0, y: 1.75, z: -2.6, w: 1.4, h: 0.5, text: "1 IN 16", bg: GOLD, col: INK, hold: true }); S.pop("glow", tOne3 + 6, 26, { x: 2.85, y: 0.9, z: -2.8, w: 0.9, h: 0.9, pop: false }); } },
        // 9 · That grain is your dividend: the miller hands Bernat the golden sack — YOUR DIVIDEND
        { set: "millroom", beat: 4, light: "interior", cam: CAM.fit([0.9, 1.3, -1.2], { w: 2.6, a0: 10, a1: 3, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.stone.rotation.y = f * 0.12; const k = E.ss(E.prog(f, S.a, tDivd4)); H.gsack.position.set(E.lerp(0.7, 1.35, k), 0.55 + 0.3 * Math.sin(Math.PI * k), E.lerp(-1.0, -0.75, k));
            S.actor("miller", { x: 0.35, z: -1.2, expr: "smile", prop: "hold", look: 0.5 }); S.actor("bernat", { x: 1.6, z: -1.1, expr: f >= tDivd4 ? "laugh" : "grin", prop: "hold", look: -0.5 });
            S.pop("label", tDivd4 - 3, 40, { x: 1.2, y: 2.4, z: -0.9, w: 1.5, h: 0.34, text: "YOUR DIVIDEND", bg: GOLD, col: INK, hold: true }); } },
        // 10 · Not coins. Grain.: close on Bernat — a NOT COINS card, then the sack bursts with grain sparkle
        { set: "millroom", word: [4, "Not"], lead: 3, light: "interior", cam: CAM.fit([1.55, 1.3, -1.0], { w: 1.4, a0: -6, a1: 2, elev: 2, push: 0.12 }),
          act: (S, u, f) => { H.gsack.position.set(1.35, 0.25, -0.7); H.gsack.scale.setScalar(0.7); S.actor("bernat", { x: 1.6, z: -1.1, expr: f >= tGrain4 ? "laugh" : "stern", prop: f >= tGrain4 ? "up" : "hold" });
            S.pop("label", tNot - 2, 22, { x: 1.55, y: 2.25, z: -0.8, w: 0.95, h: 0.3, text: "NO COINS", bg: RED, col: "#ffffff" });
            S.pop("word", tGrain4 - 2, 30, { x: 1.55, y: 2.3, z: -0.8, w: 0.9, h: 0.42, text: "GRAIN!", col: GOLD }); S.pop("sparks", tGrain4, 16, { x: 1.4, y: 1.2, z: -0.6, w: 1.0, h: 0.8 }); } },
        // 11 · Floods, plagues, a revolution: whip to the weir in storm light — the river rises, cards stamp one by one
        { set: "garonne", beat: 5, trans: "whip", dir: -1, light: "storm", cam: CAM.fit([0, 2.2, -4.0], { w: 8.0, a0: 8, a1: 2, elev: 8, push: 0.06 }),
          act: (S, u, f) => { wheels(f, 0.09); H.fsack.visible = false; H.river.position.y = E.lerp(0.04, 0.55, E.ss(E.prog(f, tFloods, tRev)));
            S.pop("label", tFloods - 1, 60, { x: -1.0, y: 4.6, z: -2.0, w: 2.4, h: 0.7, text: "FLOODS", bg: "#3a6ab8", col: "#ffffff", hold: true }); S.kick(tFloods, 0.06);
            S.pop("label", tPlag - 1, 50, { x: 1.0, y: 3.8, z: -2.0, w: 2.4, h: 0.7, text: "PLAGUES", bg: "#5a5a6a", col: "#ffffff", hold: true }); S.kick(tPlag, 0.06);
            S.pop("label", tRev - 1, 40, { x: 0, y: 2.9, z: -2.0, w: 3.0, h: 0.7, text: "REVOLUTION", bg: RED, col: "#ffffff", hold: true }); S.kick(tRev, 0.06); } },
        // 12 · The wheels keep turning: close on the big middle wheel, sun breaks through
        { set: "garonne", word: [5, "wheels"], lead: 4, trans: "dissolve", light: "golden", cam: CAM.fit([1.0, 1.0, -5.9], { w: 3.0, a0: -14, a1: 4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { wheels(f, 0.08); H.fsack.visible = false; S.pop("sparks", tTurn, 16, { x: 1.0, y: 1.2, z: -5.6, w: 1.6, h: 1.2 }); } },
        // 13 · Then in 1709: flash (time jump) to the frozen river — 1709 card, ice slabs drift toward the weir
        { set: "ice", beat: 6, trans: "flash", light: "cold", cam: CAM.fit([0, 1.4, -8.0], { w: 7.0, a0: 6, a1: -2, elev: 14, push: 0.05 }),
          act: (S, u, f) => { const k = E.prog(f, S.a, tDam); H.slabs.forEach((s, i) => (s.position.z = -12 - i * 0.5 + 4.2 * E.easeIn(k)));
            S.pop("label", tSev - 2, 50, { x: 0, y: 3.2, z: -5.0, w: 2.4, h: 0.8, text: "1709", bg: "#f4efe2", col: "#2a4a8a", hold: true }); S.snow(0.6); } },
        // 14 · ice smashes the dam: low close on the weir — the slabs slam in, segments fly, CRACK!
        { set: "ice", word: [6, "smashes"], lead: 3, trans: "smash", light: "cold", cam: CAM.fit([0, 1.0, -7.4], { w: 4.6, a0: 18, a1: 10, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const k = E.prog(f, tSmash - 10, tDam); H.slabs.forEach((s, i) => (s.position.z = -12 - i * 0.5 + 4.2 * E.lerp(0.55, 1, E.easeIn(k))));
            const b = E.easeOut(E.prog(f, tDam, tDam + 20)); [4, 5, 6, 7].forEach((j, n) => { const s = H.seg[j]; s.position.y = 1.6 * Math.sin(Math.PI * b) * (0.6 + 0.2 * n) - 0.9 * b; s.position.z = -7.1 + 1.6 * b * (n % 2 ? 1 : 0.6); s.rotation.z = b * (n % 2 ? 0.9 : -0.7); s.rotation.x = b * 0.5; });
            S.kick(tDam, 0.25); S.pop("impact", tDam, 26, { x: 0, y: 2.0, z: -6.4, w: 1.6, h: 0.55, text: "CRACK!" }); S.pop("puff", tDam, 18, { x: 0, y: 0.8, z: -6.6, w: 3.0, h: 1.0 }); S.snow(0.6); } },
        // 15 · and the share price collapses: whip to the street in storm light — the board flips to LOW, Bernat shocked
        { set: "toulouse", word: [6, "share"], lead: 3, trans: "whip", dir: 1, light: "storm", cam: CAM.fit([1.8, 1.8, -1.2], { w: 3.6, a0: 10, a1: 4, elev: 3, push: 0.08 }),
          act: (S, u, f) => { H.scroll.visible = false; const down = f >= tColl; H.pboard.draw({ p: down ? "CRASH" : "HIGH", c: down ? "#ff5a4a" : "#5cf08f" });
            S.actor("bernat", { x: 1.1, z: -0.4, expr: down ? "shock" : "nervous", look: 0.6 }); S.kick(tColl, 0.12);
            S.pop("arrow", tColl, 30, { x: 2.9, y: 2.9, z: -1.5, w: 0.4, h: 0.7, dir: "down" }); S.pop("sweat", tColl + 4, 20, { x: 1.2, y: AH + 0.3, z: -0.2, w: 0.2, h: 0.2, pop: false }); } },
        // 16 · Owners who can't pay for repairs lose their shares: the notary hands a REPAIRS bill; Bernat shrugs; his SHARE is taken
        { set: "toulouse", beat: 7, trans: "dissolve", light: "storm", cam: CAM.fit([0, 1.45, 0.0], { w: 2.6, a0: -8, a1: 0, elev: 3, push: 0.1 }),
          act: (S, u, f) => { H.bill.visible = f < tLose; H.bill.position.set(0.2, 1.3, 0.4); const k = E.easeIn(E.prog(f, tLose, tShares7 + 4));
            H.scroll.visible = true; H.scroll.position.set(E.lerp(-0.45, 1.6, k), 1.15 + 0.8 * k, 0.35);
            S.actor("notary", { x: 0.8, z: 0.0, expr: "stern", prop: "point", look: -0.5 }); S.actor("bernat", { x: -0.75, z: 0.05, expr: f >= tLose ? "pained" : "nervous", prop: f >= tPay7 && f < tLose ? "shrug" : "hold", look: 0.5 });
            S.say("Pay up!", S.a + 2, 30, { x: 1.15, y: AH + 0.75, z: 0.2, w: 1.0, h: 0.42, tail: "left" }); } },
        // 17 · Economists checked six centuries of records: dissolve to a modern office — Dr. Rosa between ledger towers
        { set: "study", beat: 8, trans: "dissolve", light: "office", cam: CAM.fit([-0.5, 1.6, -1.6], { w: 4.6, a0: -10, a1: -2, elev: 5, push: 0.06 }),
          act: (S, u, f) => { H.chart.draw({ k: 0 }); S.actor("rosa", { x: -0.6, z: -1.0, expr: "neutral", prop: "paper", look: 0.2 });
            S.pop("label", tSix8 - 2, 56, { x: -0.4, y: 2.75, z: -0.6, w: 2.6, h: 0.5, text: "600 YEARS OF RECORDS", bg: "#f4efe2", col: INK, hold: true }); } },
        // 18 · After inflation, the price: the flat line draws itself across the chart, Rosa points
        { set: "study", word: [8, "After"], lead: 3, light: "office", cam: CAM.fit([0.5, 1.75, -2.3], { w: 3.2, a0: 8, a1: 2, elev: 2, push: 0.08 }),
          act: (S, u, f) => { H.chart.draw({ k: Math.round(20 * E.ss(E.prog(f, tAfter, tMoved))) / 20 }); S.actor("rosa", { x: -0.3, z: -1.8, expr: "neutral", prop: "point", look: 0.6 }); } },
        // 19 · barely moved: tight on the chart — the flat line, a ~0% card; Rosa's dazed face at the edge
        { set: "study", word: [8, "barely"], lead: 3, light: "office", steady: true, coc: 10, cam: CAM.fit([0.6, 1.9, -2.6], { w: 2.4, a0: 2, a1: -2, elev: 0, push: 0.08 }),
          act: (S, u, f) => { H.chart.draw({ k: 1 }); 
            S.pop("word", tMoved - 3, 30, { x: 0.9, y: 2.95, z: -2.9, w: 1.0, h: 0.5, text: "≈ 0%", col: RED }); } },
        // 20 · So where did the money come from?: dissolve to the weir at night — Bernat on the bank, chin in hand, a big ?
        { set: "garonne", beat: 9, trans: "dissolve", light: "night", cam: CAM.fit([0, 1.4, 0.3], { w: 2.2, a0: -14, a1: -6, elev: 3, push: 0.08 }),
          act: (S, u, f) => { wheels(f, 0.03); H.fsack.visible = false; S.actor("bernat", { x: 0, z: 0.3, expr: "neutral", prop: "chin", look: -0.2 });
            S.pop("question", tWhere - 2, 40, { x: 0.5, y: AH + 0.6, z: 0.5, w: 0.4, h: 0.55, hold: true }); } },
        // 21 · You see, an old apple tree doesn't grow any bigger: whip to the orchard — the thick old tree, SAME SIZE
        { set: "orchard", beat: 10, trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0, 2.6, -1.6], { w: 5.0, a0: -8, a1: 0, elev: 6, push: 0.06 }),
          act: (S, u, f) => { H.apples.forEach((a) => (a.visible = false)); S.actor("bernat", { x: -1.3, z: -0.4, expr: "smile", prop: "point", look: 0.5 });
            S.pop("label", tBigger - 3, 40, { x: 0, y: 5.2, z: -1.6, w: 1.6, h: 0.42, text: "SAME SIZE", bg: "#f4efe2", col: INK }); } },
        // 22 · It just gives you apples: apples drop into the basket one by one, Bernat laughs
        { set: "orchard", word: [10, "It"], lead: 3, light: "golden", cam: CAM.fit([0, 1.2, -0.9], { w: 2.4, a0: 8, a1: 2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.apples.forEach((a, i) => { const k = E.bounce(E.prog(f, tGives - 6 + i * 5, tGives + 6 + i * 5)); a.position.y = E.lerp(2.3, 0.42 + (i % 2) * 0.08, k); });
            S.actor("bernat", { x: -0.85, z: -0.5, expr: f >= tApples ? "laugh" : "grin", prop: f >= tApples ? "up" : "hold", look: 0.4 }); S.pop("stars", tApples, 18, { x: 0.1, y: 0.9, z: -0.8, w: 0.9, h: 0.6 }); } },
        // 23 · The mill paid out around five percent a year: push THROUGH the basket into the amber stage — the chute drops sacks
        { set: "stage", beat: 11, trans: "zoom", light: AMBER, cam: CAM.fit([-1.7, 1.9, -1.0], { w: 4.0, a0: -4, a1: 2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { pile(E.lerp(0.15, 0.45, E.prog(f, S.a, S.a + 80))); H.year.draw({ t: "1400" }); const d = ((f - S.a) % 16) / 16; H.drop.position.y = E.lerp(2.3, 0.6, E.easeIn(d)); H.big.visible = false;
            S.pop("label", tFive - 2, 50, { x: -1.7, y: 3.0, z: -0.2, w: 2.0, h: 0.5, text: "≈5% A YEAR", bg: GOLD, col: INK, hold: true }); S.actor("bernat", { x: -0.7, z: 0.5, expr: "grin", look: -0.5 }); } },
        // 24 · on average, for centuries: wide stage — the pile grows, the year counter races 1400 -> 1946, the PRICE chart stays flat
        { set: "stage", word: [11, "on"], lead: 3, light: AMBER, cam: CAM.fit([-0.2, 2.2, -1.4], { w: 6.2, a0: 6, a1: -2, elev: 8, push: 0.05 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, S.a, tCent11 + 12)); pile(E.lerp(0.45, 1, k)); H.year.draw({ t: String(Math.round(E.lerp(1400, 1946, k) / 2) * 2) }); H.chart.draw({ k: 1, title: "PRICE" });
            const d = ((f - S.a) % 12) / 12; H.drop.position.y = E.lerp(2.3, 1.6, E.easeIn(d)); S.actor("bernat", { x: 0.4, z: 0.2, expr: "laugh", prop: "up", look: -0.5 });
            for (let q = 0; q < 4; q++) S.pop("sparks", S.a + 6 + q * 12, 12, { x: -2.2 + q * 0.4, y: 1.6, z: -0.6, w: 0.6, h: 0.5 }); } },
        // 25 · The price was never the prize: the empty PRICE trophy on its pedestal — Bernat peeks in, dazed (music stops)
        { set: "stage", beat: 12, light: AMBER, cam: CAM.fit([0.8, 1.35, 0.2], { w: 2.2, a0: 10, a1: 4, elev: 8, push: 0.1 }),
          act: (S, u, f) => { pile(1); H.year.p.visible = false; S.actor("bernat", { x: 0.2, z: 0.1, expr: f >= tNever ? "dazed" : "neutral", look: 0.7, headTilt: f >= tPrize12 ? 8 : 0 });
            S.pop("puff", tPrize12 - 2, 16, { x: 1.1, y: 1.35, z: -0.1, w: 0.5, h: 0.3 }); } },
        // 26 · The prize was in the sack.: smash — a giant golden sack drops onto the trophy on "sack." SLAM, grain bursts, Bernat laughs
        { set: "stage", beat: 13, trans: "smash", light: AMBER, cam: CAM.fit([0.6, 1.9, 0.0], { w: 3.6, a0: -6, a1: 2, elev: 5, push: 0.06 }),
          act: (S, u, f) => { pile(1); H.year.draw({ t: "1946" }); const k = E.easeIn(E.prog(f, tSack - 9, tSack)); H.big.visible = f >= tSack - 9; H.big.position.set(1.1, E.lerp(6.5, 0.8 - 0.25 * (f >= tSack ? 1 : 0), k), -0.2);
            if (f >= tSack) { H.cup.scale.set(1.3, 0.25, 1.3); H.big.scale.set(2.2 * 1.08, 2.2 * 0.92, 2.2 * 1.08); }
            S.actor("bernat", { x: -0.6, z: 0.3, expr: f >= tSack ? "laugh" : "grin", prop: f >= tSack ? "up" : "point", look: 0.6 });
            S.kick(tSack, 0.24); S.pop("impact", tSack, 26, { x: 1.1, y: 3.6, z: 0.4, w: 1.4, h: 0.5, text: "SLAM!" }); S.pop("puff", tSack, 18, { x: 1.1, y: 0.6, z: 0.3, w: 2.6, h: 0.7 }); S.pop("confetti", tSack + 2, 24, { x: 1.1, y: 2.4, z: 0.2, w: 2.4, h: 1.4, pop: false }); } },
        // 27 · Follow…: calm golden weir — Bernat with his sack faces us, pleased, pointing up at the follow card, framed low
        { set: "garonne", word: [14, "Follow,"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0, 2.1, 0.4], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { wheels(f, 0.04); H.fsack.visible = false; H.rest.visible = true; S.actor("bernat", { x: -0.15, z: 0.55, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
