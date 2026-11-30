// "He Couldn't Print the Gold" — the Mississippi Bubble, Paris 1719–1720. John Law's Mississippi Company shares went
// from about 500 livres (May 1719) to 10,000 (December 1719); his royal bank printed notes and bought shares at a
// fixed, high price; 6,000 poor Parisians were paraded with shovels as if leaving for Louisiana's gold mines; a
// February 1720 edict banned keeping more than 500 livres in coin; by December 1720 shares were at 1,000 and Law fled.
// Worlds: rue Quincampoix 1719 (cream plaster and brick houses, cobbles, a giant wooden share-price board in front of
// the MISSISSIPPI COMPANY house, tricorn crowds; day, golden, night and storm), Pierre's wig shop (purple wallpaper,
// wig stands, counter, coins), a Louisiana swamp (dream: a golden mountain mirage; storm: just mud and a sinking
// GOLD MINES sign), a teal board-game metaphor stage (a banker with a toy printing press, a paper tower lifting the
// share), the Banque Royale (marble hall with a giant wooden printing press and a WE BUY SHARES counter), and a night
// road out of France with a BRUXELLES border post.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const PI = Math.PI;
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#d23a3a", GREEN = "#2f9a5a", TEAL = "#1f6f78", NOTE = "#dcebc8", PARCH = "#f4e8c8";
  const GAME = K.backdrop(TEAL);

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

  // painters
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#2a2018"; c.fillRect(0, 0, w, h); c.strokeStyle = GOLD; c.lineWidth = 14; c.strokeRect(14, 14, w - 28, h - 28);
    center(c, "MISSISSIPPI CO.", w / 2, h * 0.16, Math.round(h * 0.1), GOLD); center(c, "PRICE OF ONE SHARE", w / 2, h * 0.29, Math.round(h * 0.07), "#e8dcc0");
    c.fillStyle = "#f4ecd8"; c.fillRect(w * 0.08, h * 0.4, w * 0.84, h * 0.44); center(c, q.v ?? "500", w / 2, h * 0.6, Math.round(h * 0.26), q.col ?? INK);
    center(c, "LIVRES", w / 2, h * 0.78, Math.round(h * 0.07), "#6a5a4a"); };
  const decreePaint = (c, w, h, q) => { c.fillStyle = PARCH; c.fillRect(0, 0, w, h); c.strokeStyle = "#6a4a2a"; c.lineWidth = 12; c.strokeRect(14, 14, w - 28, h - 28);
    center(c, "BY ORDER OF THE KING", w / 2, h * 0.1, Math.round(h * 0.055), "#6a4a2a"); center(c, "DECREE", w / 2, h * 0.21, Math.round(h * 0.11), INK);
    center(c, "FEBRUARY 1720", w / 2, h * 0.32, Math.round(h * 0.06), "#6a4a2a"); c.fillStyle = "#6a4a2a"; c.fillRect(w * 0.1, h * 0.38, w * 0.8, 4);
    center(c, "NOBODY MAY KEEP", w / 2, h * 0.47, Math.round(h * 0.07), INK); center(c, "MORE THAN", w / 2, h * 0.55, Math.round(h * 0.06), INK);
    center(c, "500 LIVRES", w / 2, h * 0.66, Math.round(h * 0.11), RED); center(c, "IN COIN", w / 2, h * 0.77, Math.round(h * 0.08), INK);
    if (q.seal) { c.fillStyle = "#b02a2a"; c.beginPath(); c.arc(w * 0.78, h * 0.88, w * 0.09, 0, 7); c.fill(); center(c, "✦", w * 0.78, h * 0.885, Math.round(w * 0.09), GOLD); } };

  // a wooden printing press: bed, two posts, crossbeam, a screw and a platen that comes down
  const press = (B, x, z, s = 1, col = "planks:#8a5a34") => { const g = B.grp(x, 0, z, 0, s);
    B.box(1.6, 0.9, 1.0, col, 0, 0, 0, { in: g }); for (const sx of [-0.75, 0.75]) B.box(0.18, 2.8, 0.22, col, sx, 0, 0, { in: g });
    B.box(1.8, 0.32, 0.4, col, 0, 2.6, 0, { in: g }); B.cyl(0.07, 0.07, 1.0, "metal:#6a6e76", 0, 1.7, 0, { in: g, seg: 12 });
    B.plate(1.0, 0.7, "#fbf8ee", 0, 0.92, 0, { in: g, d: 0.01, rx: -PI / 2, edge: "#fbf8ee" });
    const platen = B.dyn(B.grp(0, 1.55, 0, 0, 1, g)); B.box(1.25, 0.16, 0.85, "metal:#5a5e66", 0, 0, 0, { in: platen }); B.box(1.1, 0.05, 0.05, "#c9a44a", 0, 0.24, 0.3, { in: platen });
    const bar = B.dyn(B.grp(0, 2.2, 0, 0, 1, g)); B.box(1.4, 0.06, 0.06, "#3a2418", 0, 0, 0, { in: bar });
    return { g: B.dyn(g), platen, bar }; };
  const wigStand = (B, x, z, h = 1.25, col = "#f4f0e8") => { B.cyl(0.03, 0.12, h, "#5a3a24", x, 0, z, { seg: 10 }); B.ball(0.14, "#e8d4c0", x, h + 0.12, z);
    for (let i = 0; i < 7; i++) { const a = (i / 7) * 2 * PI; B.ball(0.08, col, x + Math.cos(a) * 0.14, h + 0.12 + (i % 2) * 0.05, z + Math.sin(a) * 0.08 - 0.03); } B.ball(0.12, col, x, h + 0.24, z - 0.02); };

  return {
    cast: {
      pierre: { jacket: "#7a3f8a", pants: "#3b3240", boots: "#2a1a14", hat: "wig", hair: "#f4f0e8", skin: "#f5c9a0", buttons: GOLD },
      law: { jacket: "#26283a", pants: "#26283a", boots: "#141418", hat: "wig", hair: "#e4dccc", skin: "#f2d0b0", buttons: GOLD },
      banker: { jacket: "#2f7a4a", pants: "#2a2d36", boots: "#141418", hat: "tophat", skin: "#f8d8c0", moustache: "#5a3a24", buttons: GOLD, build: "stout" },
      clerk: { jacket: "#3a5a8a", pants: "#2a2d36", boots: "#141418", hat: "tricorn", skin: "#f0c8a0", buttons: "#e8e0c8" },
      crier: { jacket: "#a83a2a", pants: "#3a2a20", boots: "#2a1a10", hat: "tricorn", skin: "#f0c09a", moustache: "#7a5a3a", buttons: GOLD },
      soldier: { jacket: "#2f4a8a", pants: "#e8e2d0", boots: "#141418", hat: "tricorn", skin: "#f5c9a0", buttons: GOLD, moustache: "#3a2a1a" },
      inv1: { jacket: "#c25a3a", pants: "#3b3f52", boots: "#3a2418", hat: "tricorn", skin: "#ffe2c2", buttons: GOLD },
      inv2: { jacket: "#3a7a5a", pants: "#3b3f52", boots: "#3a2418", hat: "wig", hair: "#d8d0c0", skin: "#e8b890", dress: "#3a7a5a" },
      inv3: { jacket: "#d9a441", pants: "#4a3a30", boots: "#3a2418", hat: "tricorn", skin: "#c89068" },
      poor1: { jacket: "#7a6a52", pants: "#4a4238", boots: "#2a2018", hat: "cap", cap: "#5a4a3a", skin: "#f0c09a", patch: "#a08a6a" },
      poor2: { jacket: "#5a5a62", pants: "#3a3a40", boots: "#2a2018", hat: "beanie", cap: "#8a3a2a", skin: "#d8a070", patch: "#8a8a90" },
      poor3: { jacket: "#8a5a3a", pants: "#4a4238", boots: "#2a2018", hat: "hair", hair: "#3a2a1a", skin: "#f5c9a0", patch: "#b08060" },
    },
    sets: {
      // rue Quincampoix: a narrow cobbled street, the MISSISSIPPI COMPANY house at the end, the giant price board
      street: (B) => {
        B.set.street({ style: ["village", "brick"], ground: "cobble", road: 6, length: 44, seed: 7, end: false });
        B.facade({ style: "brick", w: 13, x: 0, z: -14, seed: 21 });
        B.plate(5.6, 0.9, tt(B, "MISSISSIPPI COMPANY", "#f4ecd8", "#26283a", 5.6, 0.9), 0, 3.6, -13.85, { d: 0.05, edge: GOLD });
        for (const sx of [-1.7, 1.7]) B.box(0.16, 3.6, 0.16, "planks:#5a3a24", sx, 0, -9.05);
        H.board = live(B, 3.2, 2.1, 0, 2.6, -9, boardPaint, { frame: GOLD, init: { v: "500" } });
        // the rocket column of banknotes with the share certificate on top (opening shot)
        H.col = B.dyn(B.grp(0.3, 0, -4.2, 0, 1)); B.box(0.9, 1, 0.55, NOTE, 0, 0, 0, { in: H.col }); B.box(0.92, 0.04, 0.57, "#7fb86a", 0, 0.5, 0, { in: H.col }); hide(H.col);
        H.cert = B.dyn(B.grp(0.3, 1.0, -4.2, 0, 1)); B.plate(1.3, 0.9, tt(B, "YOUR SHARE\nMISSISSIPPI CO.", PARCH, "#6a4a2a", 1.3, 0.9), 0, 0.45, 0.3, { in: H.cert, d: 0.03, edge: "#6a4a2a" }); hide(H.cert);
        // the crier's crate and the decree board (night)
        H.crate = B.dyn(B.prop.crate({ x: -2.4, z: -5.6, size: 0.6 })); hide(H.crate);
        B.box(0.12, 2.4, 0.12, "planks:#5a3a24", 3.3, 0, -6.4); H.decree = live(B, 1.3, 1.8, 3.3, 1.9, -6.3, decreePaint, { frame: "#6a4a2a" });
        B.prop.lampPost({ x: 4.2, z: -3 }); B.prop.lampPost({ x: -4.2, z: -10 }); B.prop.barrel({ x: -4.0, z: -4.4 }); B.prop.barrel({ x: -3.6, z: -3.8 });
        B.lamp(0, 5, -6, "#ffe6c0", 4, 16);
      },
      // Pierre's wig shop: purple wallpaper, wig stands, a counter with a stack of gold coins
      shop: (B) => {
        B.set.room({ style: "home", w: 7, d: 6, h: 3.4, door: false, wall: "wallpaper:#6a4a7a", floor: "floor:#9a6b42", windows: [2.2] });
        B.prop.counter({ x: 0.2, z: -1.4, w: 2.6, h: 1.0, col: "westwood:#7a4a2c" });
        for (const [x, z] of [[-2.8, -2.4], [-2.2, -2.6], [-1.6, -2.4]]) wigStand(B, x, z);
        wigStand(B, 2.6, -2.2, 1.25, "#f8f4ec");
        B.prop.poster({ x: 0.4, y: 2.2, z: -2.96, w: 1.6, h: 0.6, text: "PIERRE · WIGS", bg: "#f4e6c8", fg: "#6a3a6a" });
        H.coins = B.prop.coinStack({ x: 0.75, y: 1.0, z: -1.35, n: 10, r: 0.13 });
        H.shopCert = B.dyn(B.grp(-0.3, 1.02, -1.3, 0, 1)); B.plate(0.6, 0.42, tt(B, "1 SHARE", PARCH, "#6a4a2a", 0.6, 0.42), 0, 0, 0, { in: H.shopCert, d: 0.02, edge: "#6a4a2a", rx: -1.0 }); hide(H.shopCert);
        B.prop.lamp({ kind: "hang", x: 0, y: 3.4, z: -1.0, col: "#6a3a6a", cord: 0.9 }); B.prop.plant({ x: 3.0, z: -2.6 });
        B.lamp(0, 3.0, 1.0, "#fff0d8", 4, 10);
      },
      // Louisiana: swamp water, little grassy islands, bare trees, a golden mountain mirage, a GOLD MINES sign
      swamp: (B) => {
        B.ground("water", 500, 500, { tile: 10 });
        for (const [x, z, r] of [[0, -2, 3.2], [-6, -8, 2.5], [6, -9, 2.8], [-3, -16, 3], [5, -20, 2.4], [-9, -24, 3]]) B.cyl(r, r * 1.05, 0.18, "grass", x, -0.08, z, { seg: 24, cast: false });
        for (const [x, z] of [[-5.5, -8], [6.5, -9.5], [-2.5, -16.5], [5, -20], [-9, -24], [-1.8, -1.5]]) B.prop.tree({ x, z, kind: "bare" });
        H.goldMt = B.dyn(B.cone(16, 26, GOLD, 0, 0, -70)); B.dyn(B.cone(10, 16, "#f8d878", -22, 0, -64));
        H.mine = B.prop.sign({ x: 1.2, z: -2.2, text: "GOLD MINES →", post: true, w: 1.9, h: 0.5, bg: "#f4efe2", fg: "#7a5a1a" });
        B.prop.rock({ x: 2.2, z: -1.0, r: 0.4, seed: 2, col: "#6a5a40" });
      },
      // teal board-game stage: a giant board, a banker with a toy press, a little house, the paper tower
      game: (B) => {
        B.set.stage({ floor: "#d8efe8", back: TEAL });
        B.box(7, 0.12, 7, "#f6eed8", 0, 0, 0);
        const cols = [RED, "#3f8fe0", GOLD, GREEN, "#e88ab0", "#8a5ac9"];
        for (let i = 0; i < 6; i++) [[-3 + i * 1.2, 3.1, 0], [-3 + i * 1.2, -3.1, 0], [-3.1, -3 + i * 1.2, 1], [3.1, -3 + i * 1.2, 1]].forEach(([sx, sz, rx], j) => B.box(rx ? 0.6 : 1.0, 0.04, rx ? 1.0 : 0.6, cols[(i + j * 2) % 6], sx, 0.12, sz, { cast: false }));
        H.toy = press(B, 1.6, -1.6, 0.6, "#c84a3a");
        H.house = B.dyn(B.grp(-1.4, 0.12, 0.2, 0, 1)); B.box(0.7, 0.55, 0.6, GREEN, 0, 0, 0, { in: H.house }); { const r = B.cone(0.55, 0.45, "#1f6a3a", 0, 0.55, 0, { in: H.house, seg: 4 }); r.rotation.y = PI / 4; } hide(H.house);
        B.plate(1.8, 0.5, tt(B, "BANK", "#fbf3dc", "#2f7a4a", 1.8, 0.5), 2.6, 2.75, -2.4, { d: 0.04, edge: GOLD });
        // the paper tower corner
        B.prop.pedestal({ x: -6, z: -1.5, r: 1.1, h: 0.3, col: "#ffffff", trim: GOLD });
        H.tower = B.dyn(B.grp(-6, 0.3, -1.5, 0, 1)); B.box(1.0, 1, 0.7, NOTE, 0, 0, 0, { in: H.tower }); for (let i = 0; i < 5; i++) B.box(1.02, 0.03, 0.72, "#7fb86a", 0, 0.1 + i * 0.2, 0, { in: H.tower });
        H.block = B.dyn(B.grp(-6, 1.3, -1.5, 0, 1)); B.box(1.1, 0.6, 0.8, GOLD, 0, 0, 0, { in: H.block }); B.plate(1.0, 0.42, tt(B, "1 SHARE", GOLD, INK, 1.0, 0.42), 0, 0.3, 0.41, { in: H.block, d: 0.01, edge: GOLD });
        B.lamp(0, 7, 5, "#f0fffc", 7, 22); B.lamp(-6, 4, 3, "#fff6e0", 4, 12);
      },
      // the Banque Royale: marble hall, a giant wooden press, a WE BUY SHARES counter
      bank: (B) => {
        B.set.room({ style: "bank", w: 10, d: 7, h: 4.2, door: false });
        B.plate(4.4, 0.8, tt(B, "BANQUE ROYALE", "#26283a", GOLD, 4.4, 0.8), 0, 3.5, -3.45, { d: 0.05, edge: GOLD });
        H.press = press(B, -2.2, -1.9, 1.0);
        H.blank = B.dyn(B.cyl(0.26, 0.26, 0.04, GOLD, -2.2, 0.93, -1.75, { seg: 24 })); hide(H.blank);
        H.tag = B.dyn(B.grp(-2.2, 0.95, -1.6, 0, 1)); B.plate(0.7, 0.3, tt(B, "PRICE 10,000", "#ffffff", RED, 0.7, 0.3), 0, 0, 0, { in: H.tag, d: 0.01, edge: RED, rx: -PI / 2 }); hide(H.tag);
        for (let i = 0; i < 4; i++) B.box(0.9, 0.08, 0.6, "#fbf8ee", -3.9, 0.08 * i, -1.6);
        B.prop.counter({ x: 2.2, z: -1.4, w: 3.2, h: 1.05, col: "marble:#d8ccb8", top: "#5a3a24" });
        B.plate(2.2, 0.9, tt(B, "WE BUY SHARES\nFIXED PRICE", "#fbf3dc", "#2f5a8a", 2.2, 0.9), 2.2, 2.4, -3.45, { d: 0.04, edge: "#2f5a8a" });
        H.cash = B.prop.cash({ x: 1.6, y: 1.05, z: -1.3, n: 4 });
        for (const sx of [-4.2, 4.2]) B.cyl(0.25, 0.25, 4.2, "marble:#ece6da", sx, 0, -3.0, { seg: 16 });
        B.prop.lamp({ kind: "hang", x: -2.2, y: 4.2, z: -1.4, col: "#c9a44a", cord: 0.8 }); B.lamp(1, 3.6, 1.0, "#fff0d8", 4, 12);
      },
      // the night road out of France: fields, a lantern, a striped barrier and the BRUXELLES border post
      road: (B) => {
        B.set.landscape({ kind: "farm", road: 4, count: 16, clear: 9, mountains: false, hills: true, seed: 4 });
        B.prop.sign({ x: 2.6, z: -3.5, text: "BRUXELLES →", post: true, w: 1.8, h: 0.5, bg: "#f4efe2", fg: "#26283a" });
        B.box(0.16, 1.1, 0.16, "#f4f0e8", 2.2, 0, -6.5); B.box(2.4, 0.14, 0.14, "stripes:#d23a3a:#f4f0e8", 1.0, 1.0, -6.5);
        B.lamp(2.6, 3, -1.0, "#ffd890", 4, 10);
        B.prop.fence({ x: -3.2, z: -4, len: 10 });
      },
    },
    shots: (() => {
      const pressAt = (p, k) => { p.platen.position.y = 1.55 - 0.55 * k; p.bar.rotation.y = k * 1.2; };
      const pump = (f, rate = 0.22) => Math.max(0, Math.sin(f * rate)) ** 3;
      const tTen = W(2, "ten"), tTop = W(5, "top."), tCoin = W(10, "coin."), tK = W(11, "thousand."), tGold = W(12, "gold.");
      const marchers = (S, f, z0, speed = 0.035) => { ["poor1", "poor2", "poor3", "poor1"].forEach((id, i) => {
        S.actor(id, { key: "m" + i, x: -4.5 + i * 1.5 + f * speed - Math.floor((f * speed) / 9) * 0, z: z0 - (i % 2) * 0.6, side: true, mode: "march", phase: f * 0.05 + i, prop: ["shovel", 0.5 + 0.5 * Math.sin(f * 0.1 + i)], expr: i === 1 ? "grin" : "smile" }); }); };
      return [
        // 0 · frame 0: a column of banknotes shoots up the street carrying YOUR SHARE; the camera rides it up. ×20
        { set: "street", f: 0, light: "golden", steady: true, cam: CAM.move({ p: [2.6, 0.9, 0.8], t: [0.3, 1.6, -4.2], fov: 46 }, { p: [3.4, 7.4, 3.2], t: [0.3, 9.4, -4.2], fov: 46 }, "ss"),
          act: (S, u, f) => { H.col.visible = true; H.cert.visible = true; const h = 0.4 + 8.6 * E.ss(Math.min(1, f / 84)); H.col.scale.y = h; H.cert.position.y = h + 0.02;
            for (let i = 0; i < 6; i++) S.pop("bill", 4 + i * 12, 22, { x: 0.3 + (i % 2 ? 0.9 : -0.9), y: h * 0.7, z: -3.8, w: 0.42, h: 0.24, rise: -0.9, spin: 1.6 });
            S.pop("label", W(0, "twenty") - 2, 40, { x: 1.4, y: h + 1.2, z: -3.9, w: 1.0, h: 0.5, text: "×20", bg: GOLD, col: INK }); } },
        // 1 · Then owning gold becomes a crime.: whip into the wig shop — Pierre counts his coins; a soldier bursts in: CRIME!
        { set: "shop", word: [0, "Then"], lead: 3, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.4, 1.4, -1.2], { w: 3.8, a0: -12, a1: -6, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const t = W(0, "crime."); H.coins.coins.forEach((c, i) => { c.position.y += (f > t ? 0.02 * Math.sin(f * 0.9 + i) : 0); });
            S.actor("pierre", { x: -0.2, z: -2.0, expr: f >= t ? "shock" : "smile", prop: "hold", look: 0.4 }); S.actor("soldier", { x: 1.3, z: -0.7, expr: "stern", prop: f >= t - 6 ? "point" : "fists", look: -0.6 });
            S.say("Halt!", W(0, "owning") - 2, 24, { x: 1.5, y: AH + 0.75, z: -0.5, w: 0.8, h: 0.45, tail: "left" });
            S.pop("impact", t, 32, { x: 0.6, y: 2.4, z: -1.0, w: 1.8, h: 0.6, text: "CRIME!" }); S.kick(t, 0.2); } },
        // 2 · Paris, seventeen nineteen.: whip to rue Quincampoix by day — crowds in tricorns; PARIS · 1719
        { set: "street", word: [1, "Paris,"], lead: 3, trans: "whip", dir: -1, light: "day", cam: CAM.move({ p: [1.8, 2.6, 6.5], t: [0, 2.2, -6], fov: 44 }, { p: [1.2, 2.0, 3.6], t: [0, 2.2, -8], fov: 44 }, "ss"),
          act: (S, u, f) => { H.board.draw({ v: "500" }); S.actor("inv1", { x: -1.4, z: -6.0, expr: "grin", prop: "point", look: 0.3 }); S.actor("inv2", { x: 1.5, z: -6.4, expr: "smile", look: -0.3 }); S.actor("inv3", { x: 0.2, z: -7.2, expr: "laugh", prop: "up" });
            S.pop("label", W(1, "seventeen") - 4, 44, { x: 0, y: 4.6, z: -7.5, w: 2.6, h: 0.7, text: "PARIS · 1719", bg: "#ffffff", col: INK, hold: true }); } },
        // 3 · John Law's Mississippi Company: John Law in front of the company house, pointing at the sign
        { set: "street", word: [1, "John"], lead: 3, light: "day", cam: CAM.fit([-0.5, 2.3, -8.0], { w: 3.6, a0: 10, a1: 4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { S.actor("law", { x: -0.9, z: -7.4, expr: "grin", prop: "up", look: 0.3 });
            S.pop("label", W(1, "Law's") - 3, 40, { x: -0.9, y: AH + 0.7, z: -7.2, w: 1.3, h: 0.36, text: "JOHN LAW", bg: "#ffffff", col: INK }); } },
        // 4 · sells a dream of Louisiana gold.: dissolve to the dream — a golden mountain glowing over the swamp
        { set: "swamp", word: [1, "sells"], lead: 3, trans: "dissolve", light: "dream", cam: CAM.move({ p: [0.5, 1.8, 7], t: [0, 4, -20], fov: 44 }, { p: [0.2, 2.6, 5], t: [0, 8, -40], fov: 42 }, "ss"),
          act: (S, u, f) => { H.goldMt.scale.setScalar(1 + 0.03 * Math.sin(f * 0.1)); S.pop("glow", W(1, "dream") - 2, 50, { x: 0, y: 9, z: -40, w: 22, h: 18, hold: true });
            for (let i = 0; i < 3; i++) S.pop("sparks", W(1, "Louisiana") + i * 8, 20, { x: -2 + i * 2, y: 5 + i, z: -25, w: 3, h: 2, col: GOLD });
            S.pop("label", W(1, "Louisiana") - 3, 36, { x: 0, y: 4.0, z: -10, w: 3.2, h: 0.8, text: "LOUISIANA", bg: GOLD, col: INK }); } },
        // 5 · May: five hundred livres a share.: whip to the price board — 500 LIVRES; MAY
        { set: "street", word: [2, "May:"], lead: 3, trans: "whip", dir: 1, light: "day", cam: CAM.fit([0, 2.4, -8.6], { w: 3.8, a0: -8, a1: -2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({ v: "500" }); S.actor("inv1", { x: -1.2, z: -7.2, expr: "smile", prop: "point", look: 0.5 });
            S.pop("label", W(2, "May:") - 2, 40, { x: -1.3, y: 4.0, z: -8.6, w: 1.0, h: 0.4, text: "MAY", bg: "#ffffff", col: INK }); } },
        // 6 · December: ten thousand.: the board flips to 10,000 — crowd jumps, confetti
        { set: "street", word: [2, "December:"], lead: 3, light: "golden", cam: CAM.fit([0, 2.3, -8.2], { w: 4.8, a0: 6, a1: 0, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.board.draw(f >= tTen ? { v: "10,000", col: GREEN } : { v: "500" }); S.kick(tTen, 0.15);
            S.actor("inv1", { x: -1.4, z: -6.6, expr: f > tTen ? "laugh" : "smile", prop: f > tTen ? "up" : "point", y: f > tTen ? 0.15 * Math.abs(Math.sin(f * 0.3)) : 0 }); S.actor("inv3", { x: 1.3, z: -6.9, expr: f > tTen ? "laugh" : "shock", prop: "up" });
            S.pop("label", W(2, "December:") - 2, 30, { x: 1.4, y: 4.0, z: -8.6, w: 1.5, h: 0.4, text: "DECEMBER", bg: "#ffffff", col: INK });
            S.pop("arrow", tTen, 30, { x: 2.0, y: 2.9, z: -8.4, w: 0.6, h: 0.9, dir: "up" }); S.pop("confetti", W(2, "thousand.") - 2, 34, { x: 0, y: 4.2, z: -8.2, w: 4, h: 2 }); } },
        // 7 · How does a swamp become the world's hottest stock?: whip to the real Louisiana in a storm — no mountain, the GOLD MINES sign sinking
        { set: "swamp", word: [3, "How"], lead: 3, trans: "whip", dir: -1, light: "storm", cam: CAM.fit([0.6, 1.2, -2.0], { w: 4.4, a0: -10, a1: -2, elev: 8, push: 0.12 }),
          act: (S, u, f) => { H.goldMt.visible = false; H.mine.position.y = -0.5 * E.ss(u); H.mine.rotation.z = 0.25 * E.ss(u);
            S.pop("label", W(3, "swamp") - 3, 30, { x: -1.2, y: 2.6, z: -1.6, w: 1.4, h: 0.42, text: "SWAMP", bg: "#6a7a4a", col: "#ffffff" });
            S.pop("question", W(3, "stock?") - 4, 26, { x: 1.2, y: 2.7, z: -1.8, w: 0.5, h: 0.7 }); S.pop("puff", W(3, "hottest"), 18, { x: 1.2, y: 0.2, z: -1.8, w: 1.6, h: 0.5 }); } },
        // 8 · Six thousand poor Parisians parade shovels,: whip back to the street — a parade of the poor with shovels; 6,000
        { set: "street", word: [4, "Six"], lead: 3, trans: "whip", dir: 1, light: "day", cam: CAM.fit([0, 1.3, -5.2], { w: 5.0, a0: 0, a1: 4, elev: 4, push: 0.06 }),
          act: (S, u, f) => { H.board.draw({ v: "10,000", col: GREEN }); marchers(S, f - S.a, -5.2, 0.04);
            S.pop("label", W(4, "thousand") - 3, 46, { x: 0, y: 3.4, z: -5.2, w: 1.6, h: 0.5, text: "6,000", bg: "#ffffff", col: INK, hold: true }); } },
        // 9 · as if off to the mines.: close on two marchers — "To the mines!"
        { set: "street", word: [4, "as"], lead: 3, light: "day", cam: CAM.fit([-0.6, 1.4, -5.2], { w: 2.8, a0: -14, a1: -8, elev: 4, push: 0.12 }),
          act: (S, u, f) => { marchers(S, f - S.a + 60, -5.2, 0.02); S.say("To the mines!", W(4, "off") - 6, 26, { x: -0.2, y: AH + 0.8, z: -5.0, w: 1.4, h: 0.5, tail: "left" }); } },
        // 10 · You, Pierre the wigmaker, buy.: whip into the wig shop — PIERRE · WIGMAKER; the share pops onto the counter
        { set: "shop", word: [5, "You,"], lead: 3, trans: "whip", dir: -1, light: "interior", cam: CAM.fit([-0.6, 1.5, -1.6], { w: 3.4, a0: 12, a1: 6, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const t = W(5, "buy."); H.shopCert.visible = f >= t; H.shopCert.scale.setScalar(E.back(E.prog(f, t, t + 8)) || 0.01); H.coins.coins.forEach((c, i) => { if (f >= t && i > 2) c.visible = false; });
            S.actor("pierre", { x: -0.4, z: -2.0, expr: f >= t ? "grin" : "smile", prop: f >= t ? "up" : "hold", look: 0.3 });
            S.pop("label", W(5, "Pierre") - 3, 40, { x: -1.6, y: 2.75, z: -1.6, w: 1.9, h: 0.4, text: "PIERRE · WIGMAKER", bg: "#ffffff", col: INK }); S.pop("coin", t - 2, 18, { x: 0.7, y: 1.4, z: -1.2, w: 0.25, h: 0.25, rise: 0.5 }); } },
        // 11 · Right at the top.: Pierre under the board at 10,000, proudly holding his share — THE TOP
        { set: "street", word: [5, "Right"], lead: 3, light: "golden", cam: CAM.fit([0.4, 2.1, -7.8], { w: 4.2, a0: -6, a1: 2, e0: 0, e1: 6, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({ v: "10,000", col: GREEN }); S.actor("pierre", { x: 1.0, z: -7.3, expr: "grin", prop: "point", look: -0.4 });
            S.pop("label", tTop - 3, 30, { x: -1.2, y: 4.2, z: -8.6, w: 1.4, h: 0.45, text: "THE TOP", bg: RED, col: "#ffffff" }); S.pop("exclaim", tTop, 18, { x: 1.0, y: AH + 0.6, z: -7.3, w: 0.2, h: 0.3 }); } },
        // 12 · You see, picture a banker…: push through into the teal board-game stage — the banker by his toy press
        { set: "game", word: [6, "You"], lead: 3, trans: "zoom", light: GAME, cam: CAM.fit([0.6, 1.2, -0.6], { w: 6.4, a0: -14, a1: -6, e0: 22, e1: 16, push: 0.08 }),
          act: (S, u, f) => { pressAt(H.toy, 0); S.actor("banker", { x: 2.6, y: 0.12, z: -0.8, expr: "grin", prop: "point", look: -0.5 }); S.actor("pierre", { x: -1.2, y: 0.12, z: 1.0, expr: "smile", look: 0.4 });
            S.pop("label", W(6, "banker") - 3, 34, { x: 2.6, y: AH + 0.85, z: -0.6, w: 1.3, h: 0.36, text: "BANKER", bg: "#ffffff", col: INK }); } },
        // 13 · who prints money whenever you buy.: the toy press pumps out notes; Pierre buys a little house
        { set: "game", word: [6, "prints"], lead: 3, light: GAME, cam: CAM.fit([0.6, 1.0, -0.2], { w: 5.2, a0: 10, a1: 4, elev: 14, push: 0.1 }),
          act: (S, u, f) => { const t = W(6, "buy."); pressAt(H.toy, pump(f)); H.house.visible = f >= t - 2; H.house.scale.setScalar(E.back(E.prog(f, t - 2, t + 8)) || 0.01);
            for (let i = 0; i < 5; i++) S.pop("bill", S.a + 2 + i * 6, 18, { x: 1.6, y: 1.4, z: -1.2, w: 0.4, h: 0.22, rise: 1.0, spin: 2 });
            S.actor("banker", { x: 2.6, y: 0.12, z: -0.8, expr: "laugh", prop: "hold", look: -0.5 }); S.actor("pierre", { x: -1.2, y: 0.12, z: 1.0, expr: f >= t ? "grin" : "smile", prop: f >= t ? "up" : "hold", look: 0.4 }); } },
        // 14 · Law's bank printed notes: whip to the Banque Royale — the giant press slams, sheets fly; Law beside it
        { set: "bank", word: [7, "Law's"], lead: 3, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([-2.0, 1.6, -1.6], { w: 4.0, a0: -14, a1: -6, elev: 6, push: 0.1 }),
          act: (S, u, f) => { pressAt(H.press, pump(f, 0.2)); for (let i = 0; i < 4; i++) S.pop("bill", S.a + 4 + i * 9, 20, { x: -2.2, y: 1.2, z: -1.2, w: 0.5, h: 0.28, rise: 1.2, spin: 2 });
            S.actor("law", { x: -0.4, z: -1.2, expr: "grin", prop: "point", look: -0.6 }); S.kick(W(7, "printed") + 2, 0.08); } },
        // 15 · and bought shares at a fixed, high price.: at the counter — the clerk swaps a stack of notes for a share; FIXED PRICE
        { set: "bank", word: [7, "and"], lead: 3, light: "interior", cam: CAM.fit([2.2, 1.5, -1.4], { w: 3.4, a0: 10, a1: 4, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.cash.position.x = E.lerp(1.6, 2.9, E.ss(E.prog(f, W(7, "bought"), W(7, "shares") + 8)));
            S.actor("clerk", { x: 2.2, z: -2.1, expr: "smile", prop: "hold", look: 0.2 }); S.actor("inv2", { x: 3.4, z: -0.4, expr: "grin", prop: "point", look: -0.6 });
            S.pop("label", W(7, "fixed,") - 3, 40, { x: 1.1, y: 2.4, z: -1.0, w: 1.5, h: 0.42, text: "FIXED PRICE", bg: GOLD, col: INK }); } },
        // 16 · More paper, higher prices.: dissolve to the paper tower — it grows and lifts the share higher
        { set: "game", word: [8, "More"], lead: 3, trans: "dissolve", light: GAME, cam: CAM.fit([-6, 2.2, -1.5], { w: 3.6, a0: 12, a1: 4, e0: 4, e1: 10, push: 0.06 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, S.a, W(8, "prices.") + 6)); const h = 1 + 2.6 * k; H.tower.scale.y = h; H.block.position.y = 0.3 + h;
            for (let i = 0; i < 4; i++) S.pop("bill", S.a + i * 8, 18, { x: -6.8 + (i % 2) * 1.6, y: 3.8, z: -1.2, w: 0.4, h: 0.22, rise: -1.0, spin: 2 });
            S.pop("arrow", W(8, "higher") - 2, 26, { x: -4.7, y: 2.6, z: -1.2, w: 0.5, h: 0.8, dir: "up" }); } },
        // 17 · So you ask for gold instead.: whip to the bank counter — Pierre holds out a note: "Gold, please!"; the clerk shrugs
        { set: "bank", word: [9, "So"], lead: 3, trans: "whip", dir: -1, light: "interior", cam: CAM.fit([2.6, 1.5, -1.2], { w: 3.0, a0: -10, a1: -4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.cash.position.x = 2.9; S.actor("clerk", { x: 2.2, z: -2.1, expr: f > W(9, "instead.") ? "nervous" : "neutral", prop: f > W(9, "gold") ? "shrug" : "hold", look: 0.3 });
            S.actor("pierre", { x: 3.3, z: -0.3, expr: "smile", prop: "point", look: -0.6 }); S.say("Gold, please!", W(9, "ask") - 4, 28, { x: 3.4, y: AH + 0.8, z: -0.2, w: 1.4, h: 0.5, tail: "left" }); } },
        // 18 · February, seventeen twenty:: smash to the street at night — the town crier on a crate unrolls a decree; FEB 1720
        { set: "street", word: [10, "February,"], lead: 2, trans: "smash", light: "night", cam: CAM.fit([-2.2, 1.9, -5.6], { w: 3.4, a0: 12, a1: 6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({ v: "10,000", col: GREEN }); H.crate.visible = true; H.decree.draw({});
            S.actor("crier", { x: -2.4, y: 0.6, z: -5.6, expr: "stern", prop: "paper", look: 0.2 }); S.actor("inv1", { x: -0.9, z: -4.6, expr: "nervous", look: -0.5 });
            S.pop("label", W(10, "seventeen") - 4, 40, { x: -1.2, y: 3.6, z: -5.4, w: 1.6, h: 0.45, text: "FEB 1720", bg: "#ffffff", col: INK }); } },
        // 19 · nobody may keep over five hundred: insert — the posted decree; the royal seal stamps on
        { set: "street", word: [10, "nobody"], lead: 3, steady: true, coc: 10, light: "night", cam: CAM.fit([3.3, 1.9, -6.3], { w: 1.8, a0: -10, a1: -4, elev: 2, push: 0.1 }),
          act: (S, u, f) => { const t = W(10, "hundred"); H.decree.draw({ seal: f >= t }); S.kick(t, 0.1); S.pop("puff", t, 14, { x: 3.7, y: 1.2, z: -6.1, w: 0.5, h: 0.2 }); } },
        // 20 · livres in coin.: whip to the shop by lamplight — Pierre stuffs his coins inside a wig; on "coin." the wig snaps shut
        { set: "shop", word: [10, "livres"], lead: 3, trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([2.1, 1.4, -1.8], { w: 2.6, a0: -14, a1: -8, elev: 6, push: 0.12 }),
          act: (S, u, f) => { S.pop("puff", tCoin, 14, { x: 2.6, y: 1.4, z: -2.0, w: 0.6, h: 0.3 });
            for (let i = 0; i < 3; i++) S.pop("coin", S.a + 2 + i * 5, 14, { x: 2.0 + i * 0.1, y: 1.0, z: -1.9, w: 0.2, h: 0.2, rise: 0.4 });
            S.actor("pierre", { x: 1.6, z: -1.6, expr: "nervous", prop: "hold", look: 0.6 }); S.pop("sweat", S.a + 4, 30, { x: 1.4, y: AH + 0.4, z: -1.5, w: 0.25, h: 0.3 }); S.kick(tCoin, 0.08); } },
        // 21 · By next December, your share's worth a thousand.: white flash (a year later) — storm over the board: 10,000 → 1,000
        { set: "street", word: [11, "By"], lead: 3, trans: "flash", light: "storm", cam: CAM.fit([0.3, 2.3, -8.0], { w: 4.6, a0: 8, a1: 2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.board.draw(f >= tK - 2 ? { v: "1,000", col: RED } : { v: "10,000", col: GREEN }); S.kick(tK, 0.2);
            S.actor("pierre", { x: 1.1, z: -6.8, expr: f >= tK ? "shock" : "nervous", prop: "hold", look: -0.4 });
            S.pop("label", W(11, "December,") - 3, 40, { x: -1.3, y: 4.2, z: -8.6, w: 1.6, h: 0.45, text: "DEC 1720", bg: "#ffffff", col: INK });
            S.pop("arrow", tK, 30, { x: -1.9, y: 2.7, z: -8.4, w: 0.6, h: 0.9, dir: "down" }); } },
        // 22 · Law flees France.: whip to the night road — Law hurries past the BRUXELLES border post with a bag
        { set: "road", word: [11, "Law"], lead: 3, trans: "whip", dir: -1, light: "night", cam: CAM.move({ p: [6.0, 1.6, 0.6], t: [0.4, 1.3, 0.4], fov: 42 }, { p: [6.0, 1.7, -2.6], t: [0.4, 1.3, -3.0], fov: 42 }, "ss"),
          act: (S, u, f) => { const z = E.lerp(0.6, -3.6, u); S.actor("law", { x: 0.4, z, side: true, mode: "march", phase: f * 0.07, expr: "nervous" });
            S.pop("speed", S.a + 6, 30, { x: 0.4, y: 1.0, z: z + 1.0, w: 1.0, h: 0.6, dir: 1 }); S.pop("puff", W(11, "flees"), 16, { x: 0.4, y: 0.2, z: 0.0, w: 1.2, h: 0.4 }); } },
        // 23 · He could print the price.: the Banque Royale press stamps out a price tag happily
        { set: "bank", word: [12, "He"], lead: 3, trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([-2.2, 1.4, -1.6], { w: 2.8, a0: 10, a1: 4, elev: 14, push: 0.1 }),
          act: (S, u, f) => { const t = W(12, "price."); pressAt(H.press, E.ss(E.prog(f, t - 10, t)) * (f < t + 6 ? 1 : 0)); H.tag.visible = f >= t + 2; S.kick(t, 0.08);
            S.pop("label", t + 2, 22, { x: -2.2, y: 2.4, z: -1.4, w: 1.1, h: 0.36, text: "PRICE ✓", bg: GREEN, col: "#ffffff" }); } },
        // 24 · He couldn't print the gold.: a gold blank on the bed — the press slams down on "gold." CLUNK! — and the platen cracks
        { set: "bank", word: [12, "He", 1], lead: 3, light: "lamp", cam: CAM.fit([-2.2, 1.3, -1.7], { w: 3.4, a0: -8, a1: -2, elev: 10, push: 0.14 }),
          act: (S, u, f) => { H.blank.visible = true; H.tag.visible = false; const k = f < tGold ? 0.2 * Math.sin((f - S.a) * 0.15) ** 2 : 1; pressAt(H.press, k);
            if (f >= tGold) { H.press.g.rotation.z = 0.06 * Math.sin((f - tGold) * 1.4) * Math.exp(-(f - tGold) * 0.12); H.press.platen.rotation.z = 0.12; }
            S.kick(tGold, 0.4); S.pop("impact", tGold, 34, { x: -2.2, y: 2.9, z: -1.2, w: 2.0, h: 0.7, text: "CLUNK!" }); S.pop("sparks", tGold + 1, 20, { x: -2.2, y: 1.0, z: -1.2, w: 1.8, h: 1.0, col: GOLD });
            S.pop("puff", tGold + 1, 18, { x: -2.2, y: 0.9, z: -1.0, w: 2.2, h: 0.6 }); S.actor("pierre", { x: -0.3, z: -0.8, expr: f >= tGold ? "laugh" : "smile", look: -0.6 }); } },
        // 25 · Follow for tomorrow's true story.: calm in the wig shop — Pierre faces the camera, pointing up at the card
        { set: "shop", word: [13, "Follow"], lead: 2, steady: true, light: "interior", cam: CAM.fit([0.2, 2.25, 0.6], { w: 2.4, a0: 4, a1: 2, elev: 2, push: 0.03 }),
          act: (S, u, f) => { S.actor("pierre", { x: 0.2, z: 0.6, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
