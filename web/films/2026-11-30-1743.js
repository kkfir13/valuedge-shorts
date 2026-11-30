// "The Obituary for Stocks" — on August 13, 1979 a famous business magazine ran the cover "The Death of Equities":
// at least 7 million shareholders had left stocks since 1970 for gold, diamonds, stamps and houses; a young executive
// called stockholders "old fogies"; the article called it a "near-permanent condition". On August 12, 1982 the Dow
// closed at 776.92, lower than on cover day (830/867) — and the great bull market began; by early 2000 the Dow had
// gone from 776 to 11,723, about fifteen-fold.
// Worlds: a 1979 street corner newsstand (green kiosk with a striped awning; summer gold, 1982 night), Gus's 1979 den
// (orange wallpaper, shag carpet, a little TV with a flat line, a lava lamp), a plum gold-diamond-and-stamp shop, a
// cemetery on a green hill (R.I.P. EQUITIES tombstone, a STOCKS coffin, mourners, two old fogies on a bench, an iron
// gate) in storm / dawn / sunrise light, a closing-down-sale shop (analogy), and a teal chart stage with five growing
// bars (×15).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const PI = Math.PI;
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#d23a3a", GREEN = "#2f9a5a", CREAM = "#f4ecd8";
  const TEAL = K.backdrop("#2f7a72");

  const tt = (B, s, bg, fg, pw, ph, font = "Georgia") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = Math.max(6, Math.min(16, h * 0.06)); g.strokeRect(10, 10, w - 20, h - 20);
    const lines = s.split("\n"); let fs = Math.round((h * 0.56) / lines.length); g.font = `bold ${fs}px ${font}`;
    const mw = Math.max(...lines.map((l) => g.measureText(l).width)); if (mw > w * 0.86) fs = Math.floor((fs * w * 0.86) / mw);
    g.font = `bold ${fs}px ${font}`; g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12 + 4));
    const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 768; cv.height = Math.round((768 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const center = (c, txt, x, y, fs, col, font = "Georgia") => { c.fillStyle = col; c.font = `bold ${fs}px ${font}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, x, y); };

  // the magazine cover: black frame, the headline, a little tombstone
  const coverPaint = (c, w, h, q) => { c.fillStyle = "#f4efe2"; c.fillRect(0, 0, w, h); c.fillStyle = "#151318"; c.fillRect(0, 0, w, h * 0.62); c.lineWidth = 18; c.strokeStyle = "#151318"; c.strokeRect(9, 9, w - 18, h - 18);
    center(c, "AUGUST 13, 1979", w / 2, h * 0.07, Math.round(h * 0.04), "#c9c2b0", "Courier New");
    center(c, "THE", w / 2, h * 0.17, Math.round(h * 0.07), "#ffffff"); center(c, "DEATH", w / 2, h * 0.3, Math.round(h * 0.15), q.red ? "#ff5a4a" : "#ffffff");
    center(c, "OF", w / 2, h * 0.42, Math.round(h * 0.06), "#ffffff"); center(c, "EQUITIES", w / 2, h * 0.53, Math.round(h * 0.12), "#ffffff");
    c.fillStyle = "#8a8a94"; c.beginPath(); c.moveTo(w * 0.36, h * 0.95); c.lineTo(w * 0.36, h * 0.76); c.arc(w * 0.5, h * 0.76, w * 0.14, PI, 0); c.lineTo(w * 0.64, h * 0.95); c.fill();
    center(c, "R.I.P.", w / 2, h * 0.8, Math.round(h * 0.05), INK); c.fillStyle = "#4f9a4a"; c.fillRect(w * 0.2, h * 0.94, w * 0.6, h * 0.02); };
  const tagPaint = (c, w, h, q) => { c.fillStyle = "#fff4c8"; c.fillRect(0, 0, w, h); c.strokeStyle = RED; c.lineWidth = 14; c.strokeRect(7, 7, w - 14, h - 14);
    center(c, "PRICE", w / 2, h * 0.26, Math.round(h * 0.2), INK); center(c, q.v ?? "$", w / 2, h * 0.66, Math.round(h * 0.42 * (q.s ?? 1)), RED); };
  const paperPaint = (c, w, h, q) => { c.fillStyle = "#f2ede0"; c.fillRect(0, 0, w, h); c.fillStyle = INK; c.fillRect(w * 0.06, h * 0.06, w * 0.88, h * 0.03);
    center(c, "AUGUST 1982", w / 2, h * 0.17, Math.round(h * 0.07), INK, "Courier New"); center(c, "DOW", w / 2, h * 0.36, Math.round(h * 0.16), INK);
    center(c, "777", w / 2, h * 0.58, Math.round(h * 0.25), q.red ? RED : INK); if (q.low) center(c, "LOWER STILL", w / 2, h * 0.82, Math.round(h * 0.08), RED);
    c.fillStyle = "#9a948a"; for (let i = 0; i < 3; i++) c.fillRect(w * 0.1, h * (0.9 + i * 0.025), w * 0.8, h * 0.008); };
  const stampPaint = (c, w, h) => { c.fillStyle = "#f4efe2"; c.fillRect(0, 0, w, h); c.fillStyle = "#3a6ab8"; c.fillRect(w * 0.1, h * 0.1, w * 0.8, h * 0.8);
    c.fillStyle = "#f4efe2"; for (let i = 0; i < 12; i++) { for (const [x, y] of [[w * (i + 0.5) / 12, 0], [w * (i + 0.5) / 12, h], [0, h * (i + 0.5) / 12], [w, h * (i + 0.5) / 12]]) { c.beginPath(); c.arc(x, y, w * 0.025, 0, 2 * PI); c.fill(); } }
    center(c, "1¢", w * 0.72, h * 0.22, Math.round(h * 0.12), "#ffffff"); c.fillStyle = "#f2c14e"; c.beginPath(); c.arc(w * 0.5, h * 0.55, w * 0.2, 0, 2 * PI); c.fill(); center(c, "RARE", w / 2, h * 0.82, Math.round(h * 0.09), "#ffffff"); };

  return {
    cast: {
      gus: { jacket: "#c8772a", pants: "#5a3a24", boots: "#2a1a14", hat: "hair", hair: "#5a3418", skin: "#f5c9a0", buttons: "#f4e6c8" },
      gusOld: { jacket: "#c8772a", pants: "#5a3a24", boots: "#2a1a14", hat: "hair", hair: "#e4e4e4", skin: "#f5c9a0", moustache: "#eeeeee", buttons: "#f4e6c8" },
      walt: { jacket: "#5a5a62", pants: "#3a3a40", boots: "#1a1a1e", hat: "bowler", skin: "#f0c8a8", moustache: "#eeeeee", build: "stout", buttons: GOLD },
      edna: { jacket: "#7a5a8a", pants: "#7a5a8a", boots: "#2a1a1e", dress: "#7a5a8a", hat: "hair", hair: "#e6e6e6", skin: "#f5d0b0", buttons: "#f4e6c8" },
      exec: { jacket: "#2a3a6a", pants: "#2a3a6a", boots: "#121216", hat: "hair", hair: "#2a1a10", skin: "#e8b890", buttons: "#e8e0c8", pins: "#ffffff" },
      f1: { jacket: "#d84a8a", pants: "#3b3f52", boots: "#3a2418", dress: "#d84a8a", hat: "hair", hair: "#a0522d", skin: "#ffe2c2" },
      f2: { jacket: "#3a8a6a", pants: "#6a4a2a", boots: "#2a1a14", hat: "cap", cap: "#e8b83a", skin: "#c89068" },
      vendor: { jacket: "#3a6a8a", pants: "#3a3030", boots: "#2a1a14", hat: "cap", cap: "#d23a3a", skin: "#e8b890", moustache: "#4a2a1a" },
      keeper: { jacket: "#4a7a3a", pants: "#3a3030", boots: "#2a1a14", hat: "hair", hair: "#8a8a8a", skin: "#f0c8a0", buttons: "#f4e6c8" },
      m1: { jacket: "#1e1e26", pants: "#1e1e26", boots: "#0e0e12", hat: "tophat", skin: "#f0c8a8" },
      m2: { jacket: "#24222a", pants: "#24222a", boots: "#0e0e12", hat: "bowler", skin: "#c89068" },
      m3: { jacket: "#1e1e26", pants: "#1e1e26", boots: "#0e0e12", dress: "#1e1e26", hat: "hair", hair: "#2a1a10", skin: "#ffe2c2" },
    },
    sets: {
      // 1979 street corner: a green newsstand kiosk with a striped awning, magazines, the big obituary cover
      stand: (B) => {
        B.set.street({ style: ["brick", "shop"], seed: 6, signs: ["DELI", "SHOES", "", "DINER", "", "BARBER"] });
        B.box(2.6, 2.3, 1.2, "planks:#2f6a4a", -3.0, 0, -1.4); B.box(3.0, 0.12, 1.9, "stripes:#d23a3a:#f4efe2", -3.0, 2.3, -1.1);
        B.box(2.6, 0.08, 0.55, "planks:#5a3a24", -3.0, 0.92, -0.55); B.box(2.6, 0.92, 0.5, "planks:#2f6a4a", -3.0, 0, -0.55);
        B.plate(1.4, 0.36, tt(B, "NEWS", "#f2c14e", INK, 1.4, 0.36), -3.0, 2.62, -0.2, { d: 0.04, edge: INK });
        H.cover = live(B, 0.8, 1.06, -3.0, 1.55, -0.78, coverPaint, { frame: "#151318", init: {} });
        const mc = ["#3f8fe0", "#e88ab0", "#4fd18b", "#f2c14e", "#e0443a", "#8a6ad8"]; mc.forEach((c, i) => B.plate(0.42, 0.56, tt(B, ["LIFE", "STYLE", "SPORT", "AUTO", "TV", "FILM"][i], c, "#ffffff", 0.42, 0.56), -3.0 + (i < 3 ? -0.85 - (i % 3) * 0.0 : 0.85) + (i % 3 === 1 ? 0 : 0), 1.25 + (i % 3) * 0.32 - 0.25, -0.78, { d: 0.02, edge: "#ffffff" }));
        H.bundle = B.dyn(B.grp(-2.2, 0.96, -0.5, 0.2, 1)); B.box(0.6, 0.3, 0.45, "#f4efe2", 0, 0, 0, { in: H.bundle }); B.box(0.62, 0.04, 0.47, "#c8a878", 0, 0.15, 0, { in: H.bundle });
        H.paper = live(B, 0.9, 1.25, 3.2, 1.0, -0.2, paperPaint, { frame: "#3a3030", init: {}, ry: -0.35 }); H.paper.p.visible = false;
        B.prop.lampPost({ x: -5.2, z: 1.5 }); B.prop.lampPost({ x: 5.2, z: -4 }); B.prop.car({ x: 3.0, z: -8, ry: 0.0, col: "#e0a030" });
        B.lamp(-2.0, 2.4, 1.2, "#fff0d8", 2.5, 8);
      },
      // Gus's 1979 den: orange wallpaper, shag carpet, armchair, little TV, coffee table with a lava lamp and a grocery bag
      den: (B) => {
        B.set.room({ style: "home", w: 8, d: 6.5, h: 3.2, door: false, wall: "wallpaper:#c8742a", floor: "carpet:#a8862a", windows: [-2.4] });
        B.prop.rug({ x: 0, z: -1.0, w: 3.2, d: 2.2, col: "#7a4a1a" });
        B.prop.chair({ x: -0.6, z: -1.9, col: "#6a3a2a" }); B.box(0.62, 0.3, 0.12, "#6a3a2a", -0.6 - 0.28, 0.44, -1.9, { ry: PI / 2 });
        H.tv = B.prop.screen({ x: 1.7, z: -2.6, w: 1.2, h: 0.85, y0: 0.75, stand: true, frame: "#5a3a24", label: "YOUR STOCKS", curve: (x) => 0.45 + 0.04 * Math.sin(x * 12) });
        B.prop.table({ x: 0.2, z: -0.6, w: 1.4, d: 0.7, h: 0.45, col: "floor:#6a4630" });
        B.box(0.4, 0.5, 0.4, "panel:#6a4630", -2.5, 0, -2.6); H.lava = B.dyn(B.grp(-2.5, 0.5, -2.6, 0, 1)); B.cyl(0.08, 0.1, 0.12, "metal:#c9a44a", 0, 0, 0, { in: H.lava, seg: 14 }); B.cyl(0.05, 0.08, 0.36, "glass:#ff5a3a:lit", 0, 0.12, 0, { in: H.lava, seg: 14 });
        H.bag = B.dyn(B.grp(0.55, 0.45, -0.6, -0.2, 1)); B.box(0.36, 0.42, 0.24, "#c8a070", 0, 0, 0, { in: H.bag }); B.ball(0.09, "#e0443a", -0.07, 0.45, 0, { in: H.bag }); B.cyl(0.04, 0.04, 0.2, "#4fd18b", 0.08, 0.38, 0, { in: H.bag, seg: 8 });
        H.tag = live(B, 0.3, 0.22, 0.55, 0.68, -0.47, tagPaint, { frame: RED, init: {} });
        H.mag = live(B, 0.42, 0.56, -0.05, 0.47, -0.45, coverPaint, { frame: "#151318", init: {}, rx: -PI / 2 + 0.25 });
        B.prop.plant({ x: -3.2, z: -2.6 }); B.prop.lamp({ kind: "floor", x: -1.6, z: -2.6, glow: "#ffd28a" });
        B.plate(1.0, 0.7, tt(B, "STOCK\nCERTIFICATE", "#eef4e2", "#2f6a4a", 1.0, 0.7), -0.9, 2.0, -3.2, { d: 0.03, edge: GOLD });
        B.lamp(0, 2.8, 1.5, "#fff0d8", 3.5, 10);
      },
      // a plum shop of gold, diamonds and stamps
      shop: (B) => {
        B.set.room({ style: "bank", w: 8, d: 6.5, h: 3.4, door: false, wall: "wallpaper:#5a2a4a", floor: "tiles:#f4efe2:#2a2d36" });
        B.prop.counter({ x: 0, z: -1.6, w: 4.4, h: 1.0, col: "panel:#3a2418", top: "#1e1e26" });
        H.gold = B.prop.goldBars({ x: -1.3, y: 1.0, z: -1.6, n: 6 });
        H.dia = B.dyn(B.grp(0.0, 1.35, -1.6, 0, 1)); B.cone(0.22, 0.28, "glass:#bfefff:lit", 0, -0.28, 0, { in: H.dia, rx: PI, seg: 8 }); B.cone(0.22, 0.1, "glass:#e8fbff:lit", 0, 0, 0, { in: H.dia, seg: 8 });
        B.cyl(0.16, 0.2, 0.08, "metal:#c9a44a", 0.0, 1.0, -1.6, { seg: 16 });
        H.album = B.dyn(B.grp(1.3, 1.0, -1.6, -0.3, 1)); B.box(0.6, 0.05, 0.45, "#7a2a2a", 0, 0, 0, { in: H.album }); B.box(0.56, 0.02, 0.41, "#f4efe2", 0, 0.05, 0, { in: H.album });
        H.stamp = live(B, 0.9, 1.1, 1.3, 1.9, -1.5, stampPaint, { frame: "#f4efe2", init: {} }); H.stamp.p.visible = false;
        B.plate(3.4, 0.5, tt(B, "GOLD · DIAMONDS · STAMPS", "#f2c14e", INK, 3.4, 0.5), 0, 2.6, -3.2, { d: 0.04, edge: INK });
        B.prop.shelf({ x: -3.0, z: -3.0, w: 1.4, h: 2.2 }); B.prop.safe({ x: 3.0, z: -2.6, size: 0.9 });
        B.prop.lamp({ kind: "hang", x: -1, y: 3.4, z: -1.6, col: GOLD, cord: 1.0 }); B.prop.lamp({ kind: "hang", x: 1, y: 3.4, z: -1.6, col: GOLD, cord: 1.0 });
        B.lamp(0, 2.8, 1.5, "#fff0e0", 3.5, 10);
      },
      // the cemetery on a green hill: R.I.P. EQUITIES, a STOCKS coffin, a bench, an iron gate in a fence
      grave: (B) => {
        B.set.landscape({ kind: "meadow", hills: true, count: 16, clear: 9, seed: 12 });
        H.stone = B.dyn(B.grp(0, 0, -2.4, 0, 1)); B.box(1.2, 1.3, 0.28, "concrete:#9a9aa6", 0, 0, 0, { in: H.stone }); B.cyl(0.6, 0.6, 0.28, "concrete:#9a9aa6", 0, 1.3, -0.14, { in: H.stone, rx: PI / 2, seg: 24 });
        B.plate(1.0, 0.9, tt(B, "R.I.P.\nEQUITIES\n1979", "#9a9aa6", "#2a2a34", 1.0, 0.9), 0, 0.95, 0.15, { in: H.stone, d: 0.01, edge: "#9a9aa6" });
        B.box(1.6, 0.18, 2.4, "dirt", 0, 0, -0.9);
        H.coffin = B.dyn(B.grp(0, 0.18, -0.9, 0, 1)); B.box(0.9, 0.45, 2.0, "planks:#6a3a20", 0, 0, 0, { in: H.coffin });
        H.lid = B.dyn(B.grp(0, 0.45, 0, 0, 1)); H.coffin.add(H.lid); B.box(0.98, 0.1, 2.08, "planks:#8a4a28", 0, 0, 0, { in: H.lid });
        B.plate(0.8, 0.26, tt(B, "STOCKS", GOLD, INK, 0.8, 0.26), 0, 0.11, 0.3, { in: H.lid, d: 0.01, rx: -PI / 2, edge: GOLD });
        H.rocketArrow = B.dyn(B.prop.arrow({ x: 0, y: 0.6, z: -0.9, dir: "up", size: 1.4, col: "#4fd18b" })); H.rocketArrow.visible = false;
        B.prop.bench({ x: -2.3, z: -0.4, ry: 0.35 });
        B.prop.fence({ x: -1.6, z: -5.0, len: 6, col: "metal:#2a2d36" }); B.prop.fence({ x: 4.6, z: -5.0, len: 2.4, col: "metal:#2a2d36" });
        H.gate = B.prop.door({ x: 2.6, z: -5.0, w: 1.6, h: 1.3, col: "metal:#2a2d36", frame: "metal:#1a1a1e" });
        for (const [x, z] of [[-3.4, -3.4], [3.2, -2.8], [-1.8, -6.5]]) { B.box(0.6, 0.8, 0.18, "concrete:#a8a8b0", x, 0, z); B.cyl(0.3, 0.3, 0.18, "concrete:#a8a8b0", x, 0.8, z - 0.09, { rx: PI / 2, seg: 16 }); }
        B.prop.tree({ x: -5, z: -4, kind: "bare" }); B.prop.tree({ x: 5.5, z: -6.5, kind: "bare" }); B.prop.tree({ x: 7, z: -1, kind: "oak" });
      },
      // a closing-down-sale shop: shelves of cheap goods, a counter, the big sign, a door to the street
      sale: (B) => {
        B.set.room({ style: "home", w: 8, d: 6.5, h: 3.4, door: false, wall: "plaster:#e8d8a8", floor: "tiles:#f4efe2:#3a8a6a", windows: [-2.6] });
        for (const x of [-2.6, -0.6]) B.prop.shelf({ x, z: -3.0, w: 1.7, h: 2.0 });
        for (const x of [-2.6, -0.6]) B.plate(0.7, 0.3, tt(B, "½ PRICE", "#ffffff", RED, 0.7, 0.3), x, 0.6, -2.75, { d: 0.02, edge: RED });
        B.prop.counter({ x: 1.6, z: -1.0, w: 1.8, h: 1.0, col: "panel:#a86a3a", top: "#3a2418" });
        H.door = B.prop.door({ x: 2.6, z: -3.18, w: 1.1, h: 2.2, col: "planks:#3a6a8a" });
        H.sign = B.dyn(B.grp(-1.2, 2.55, -2.9, 0, 1)); B.plate(3.0, 0.75, tt(B, "CLOSING DOWN SALE\nEVERYTHING MUST GO", "#e0443a", "#ffffff", 3.0, 0.75), 0, 0, 0, { in: H.sign, d: 0.05, edge: "#ffffff" });
        for (let i = 0; i < 3; i++) B.prop.crate({ x: -2.2 + i * 0.8, z: -1.2, size: 0.5, label: "SALE" });
        B.prop.lamp({ kind: "hang", x: -1, y: 3.4, z: -1.2, col: "#3a8a6a", cord: 0.9 }); B.lamp(0, 2.8, 1.5, "#fff4e0", 3.5, 10);
      },
      // teal chart stage: five bars grow from 1982 to 2000
      chart: (B) => {
        B.set.stage({ floor: "#f4ead8", back: "#2f7a72" });
        H.bars = B.prop.bars3d({ x: 0.3, z: -1.0, vals: [1, 2.2, 4.5, 8.5, 15].map((v) => v / 15), h: 3.6, bw: 0.55, gap: 0.22, cols: ["#4fd18b", "#4fd18b", "#4fd18b", "#4fd18b", GOLD] });
        B.plate(0.8, 0.28, tt(B, "1982", CREAM, INK, 0.8, 0.28), 0.3 - 2 * 0.77, 0.16, -0.6, { d: 0.02, edge: INK });
        B.plate(0.8, 0.28, tt(B, "2000", CREAM, INK, 0.8, 0.28), 0.3 + 2 * 0.77, 0.16, -0.6, { d: 0.02, edge: INK });
        B.lamp(0, 7, 5, "#f0fbff", 7, 22);
      },
    },
    shots: (() => {
      const tSeventy = W(0, "seventy-nine."), tObit = W(0, "obituary:"), tEq = W(0, "Equities."), tSoar = W(1, "soar."), tNowhere = W(1, "nowhere.");
      const tGold = W(3, "gold,"), tDia = W(3, "diamonds,"), tStamps = W(3, "stamps."), tFogey = W(4, "fogey."), tPerm = W(5, "near-permanent.");
      const tBegins = W(8, "begins."), tSign = W(9, "sign."), tOut = W(9, "out.", 1), tFifteen = W(11, "fifteen-fold."), tRan = W(12, "ran."), tSold = W(12, "sold.");
      const fogies = (S, f, expr = "smile", dx = 0) => { S.actor("walt", { x: -2.6 + dx, z: -0.25, expr, prop: "paper", look: 0.35, mode: "sit" }); S.actor("edna", { x: -1.9 + dx, z: -0.1, expr: expr === "smile" ? "smile_closed" : expr, look: 0.3, mode: "sit" }); };
      const lidAt = (k) => { H.lid.position.y = 0.45 + 3.5 * k; H.lid.position.z = -1.2 * k; H.lid.rotation.x = -2.2 * k; };
      return [
        // 0 · frame 0: the bundle of magazines thumps onto the kiosk; camera glides in along the street
        { set: "stand", f: 0, light: "golden", steady: true, cam: CAM.move({ p: [1.6, 2.4, 5.6], t: [-2.6, 1.4, -0.8], fov: 46 }, { p: [0.4, 1.9, 3.2], t: [-2.8, 1.4, -0.8], fov: 44 }, "ss"),
          act: (S, u, f) => { const k = E.prog(f, 0, 10); H.bundle.position.y = 0.96 + 1.6 * (1 - k) ** 2; H.bundle.rotation.z = 0.5 * (1 - k); S.kick(10, 0.12); S.pop("puff", 10, 16, { x: -2.2, y: 1.0, z: -0.3, w: 0.8, h: 0.3 });
            S.actor("vendor", { x: -1.3, z: -0.2, expr: f < 12 ? "grin" : "neutral", prop: f < 14 ? "hold" : "point", look: -0.5 });
            S.pop("label", tSeventy - 4, 40, { x: -1.0, y: 2.65, z: 0.2, w: 1.5, h: 0.42, text: "AUG 1979", bg: "#ffffff", col: INK }); } },
        // 1 · A magazine prints an obituary: insert push on the black cover; OBITUARY
        { set: "stand", word: [0, "A"], lead: 3, trans: "dissolve", steady: true, coc: 11, light: "golden", cam: CAM.fit([-3.0, 1.55, -0.78], { w: 1.5, a0: 8, a1: 2, elev: 0, push: 0.16 }),
          act: (S, u, f) => { H.cover.draw({}); S.pop("label", tObit - 2, 34, { x: -3.0, y: 2.2, z: -0.6, w: 1.1, h: 0.3, text: "OBITUARY", bg: INK, col: "#ffffff" }); } },
        // 2 · The Death of Equities.: smash to Gus reading his copy — DEATH flashes red, shock
        { set: "stand", word: [0, "The"], lead: 2, trans: "smash", light: "golden", cam: CAM.fit([0.2, 1.55, 0.6], { w: 2.1, a0: 18, a1: 10, e0: -4, e1: 0, push: 0.1 }),
          act: (S, u, f) => { H.cover.draw({ red: f >= W(0, "Death") }); S.actor("gus", { x: 0.2, z: 0.6, expr: f >= W(0, "Death") ? "shock" : "neutral", prop: "paper", look: -0.2 });
            S.pop("impact", tEq, 28, { x: -0.4, y: 2.35, z: 0.6, w: 1.4, h: 0.5, text: "DEAD?!" }); S.kick(tEq, 0.12); } },
        // 3 · Imagine you're young that summer.: dissolve to Gus's 1979 den — YOU
        { set: "den", word: [1, "Imagine"], lead: 3, trans: "dissolve", light: "golden", cam: CAM.fit([0.0, 1.45, -1.3], { w: 3.4, a0: -14, a1: -6, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.lava.scale.y = 1 + 0.05 * Math.sin(f * 0.1); S.actor("gus", { x: 0.1, z: -1.3, expr: "grin", look: 0.2, wave: 0.5 + 0.5 * Math.sin(f * 0.2), prop: "wave" });
            S.pop("label", W(1, "you're") - 2, 40, { x: 0.1, y: AH + 0.85, z: -1.2, w: 0.8, h: 0.36, text: "YOU", bg: GOLD, col: INK }); S.pop("label", W(1, "summer.") - 4, 36, { x: 1.3, y: 2.6, z: -1.6, w: 1.2, h: 0.36, text: "1979", bg: "#ffffff", col: INK }); } },
        // 4 · Prices soar.: insert on the grocery bag — the price tag swells, coins fly up
        { set: "den", word: [1, "Prices"], lead: 3, steady: true, coc: 11, light: "interior", cam: CAM.fit([0.5, 0.75, -0.5], { w: 1.2, a0: 10, a1: 4, elev: 8, push: 0.1 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tSoar - 6, tSoar + 6)); H.tag.draw({ v: f >= tSoar - 4 ? "$$$" : "$", s: 1 }); H.tag.p.scale.setScalar(1 + 0.8 * k);
            S.pop("arrow", tSoar - 4, 26, { x: 0.95, y: 1.0, z: -0.4, w: 0.3, h: 0.5, dir: "up" }); for (let i = 0; i < 3; i++) S.pop("coin", tSoar + i * 4, 16, { x: 0.3 + i * 0.25, y: 0.9, z: -0.3, w: 0.16, h: 0.16, rise: 0.6 }); S.kick(tSoar, 0.08); } },
        // 5 · Your stocks go nowhere.: Gus at the TV — a flat line; he shrugs, Zzz
        { set: "den", word: [1, "Your"], lead: 3, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([1.2, 1.35, -2.0], { w: 2.6, a0: -16, a1: -10, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.tv.draw({ t: 1, label: "YOUR STOCKS" }); S.actor("gus", { x: 0.5, z: -1.6, expr: f >= tNowhere ? "dazed" : "nervous", prop: f >= tNowhere - 4 ? "shrug" : "point", look: 0.6 });
            S.pop("zz", tNowhere, 30, { x: 0.8, y: AH + 0.5, z: -1.6, w: 0.4, h: 0.4 }); } },
        // 6 · Seven million shareholders have already walked away.: whip to the street at sunset — a long line walks off down the road
        { set: "stand", word: [2, "Seven"], lead: 3, trans: "whip", dir: -1, light: "sunset", cam: CAM.move({ p: [1.2, 1.9, 5.5], t: [0.6, 1.3, -4], fov: 44 }, { p: [1.0, 2.1, 4.6], t: [0.6, 1.3, -5], fov: 42 }, "ss"),
          act: (S, u, f) => { H.cover.draw({}); const ids = ["m2", "f2", "m1", "exec", "m3", "f1"]; ids.forEach((id, i) => { const z = -0.4 - i * 1.3 - (f - S.a) * 0.035; S.actor(id, { x: 0.2 + (i % 2) * 1.0, z, side: true, mode: "march", phase: f * 0.05 + i, flip: false, expr: "neutral", key: "w" + i }); });
            S.pop("label", W(2, "million") - 4, 50, { x: 0.8, y: 2.7, z: 0.4, w: 1.8, h: 0.45, text: "7,000,000", bg: RED, col: "#ffffff", hold: true }); } },
        // 7 · Friends buy gold, diamonds,: whip into the plum shop — friends at the counter; gold glints, diamond sparkles
        { set: "shop", word: [3, "Friends"], lead: 3, trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([-0.2, 1.4, -0.9], { w: 3.4, a0: 10, a1: 4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.dia.rotation.y = f * 0.05; S.actor("f1", { x: -1.0, z: -0.5, expr: "grin", prop: "point", look: -0.3 }); S.actor("f2", { x: 0.7, z: -0.4, expr: "laugh", prop: "hold", look: -0.4 });
            S.pop("sparks", tGold - 2, 20, { x: -1.3, y: 1.3, z: -1.4, w: 0.9, h: 0.5, col: GOLD }); S.pop("word", tGold - 2, 22, { x: -1.4, y: 2.0, z: -1.2, w: 0.8, h: 0.34, text: "GOLD", col: GOLD });
            S.pop("glow", tDia - 2, 22, { x: 0, y: 1.3, z: -1.4, w: 0.8, h: 0.8, col: "#bfefff" }); S.pop("word", tDia - 2, 20, { x: 0.2, y: 2.0, z: -1.2, w: 1.1, h: 0.34, text: "DIAMONDS", col: "#bfefff" }); } },
        // 8 · even stamps.: insert — a giant rare stamp slaps down over the album; THUNK
        { set: "shop", word: [3, "even"], lead: 3, steady: true, coc: 10, light: "lamp", cam: CAM.fit([1.3, 1.75, -1.5], { w: 1.7, a0: -8, a1: -3, elev: 2, push: 0.1 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tStamps - 6, tStamps + 2)); H.stamp.p.visible = f >= tStamps - 6; H.stamp.p.scale.setScalar(Math.max(0.01, k)); H.stamp.p.rotation.z = 0.25 * (1 - k);
            S.kick(tStamps, 0.12); S.pop("impact", tStamps + 1, 26, { x: 1.3, y: 2.6, z: -1.3, w: 1.1, h: 0.42, text: "STAMPS!" }); } },
        // 9 · Still holding stocks?: Gus alone in the den, clutching his certificate; a question mark
        { set: "den", word: [4, "Still"], lead: 3, trans: "whip", dir: -1, light: "interior", cam: CAM.fit([-0.3, 1.5, -1.0], { w: 2.0, a0: 14, a1: 8, elev: 3, push: 0.12 }),
          act: (S, u, f) => { S.actor("gus", { x: -0.3, z: -1.0, expr: "nervous", prop: "paper", look: 0.3, headTilt: 0.1 }); S.pop("question", W(4, "stocks?") - 2, 30, { x: 0.2, y: AH + 0.55, z: -1.0, w: 0.4, h: 0.6 }); } },
        // 10 · A young executive calls you: whip to the shop — the executive with a gold bar laughs: "Old fogey!"
        { set: "shop", word: [4, "A"], lead: 3, trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([0.4, 1.6, -0.6], { w: 2.4, a0: -12, a1: -6, e0: -2, e1: 2, push: 0.1 }),
          act: (S, u, f) => { S.actor("exec", { x: 0.4, z: -0.6, expr: "laugh", prop: "point", look: 0.3 }); S.say("Old fogey!", W(4, "calls") - 4, 40, { x: 0.9, y: AH + 1.0, z: -0.4, w: 1.2, h: 0.44, tail: "left" }); } },
        // 11 · an old fogey.: snap back to Gus — now white-haired with a moustache, dazed
        { set: "den", word: [4, "old"], lead: 2, trans: "smash", light: "interior", cam: CAM.fit([-0.3, 1.55, -1.0], { w: 1.8, a0: 14, a1: 10, elev: 3, push: 0.12 }),
          act: (S, u, f) => { S.actor("gusOld", { x: -0.3, z: -1.0, expr: f >= tFogey ? "dazed" : "shock", prop: "paper", look: 0.2 }); S.pop("stars", tFogey + 2, 26, { x: -0.3, y: AH + 0.6, z: -1.0, w: 0.6, h: 0.3 }); S.pop("puff", W(4, "old") - 1, 14, { x: -0.3, y: AH + 0.2, z: -0.9, w: 0.9, h: 0.5 }); } },
        // 12 · And the magazine calls it near-permanent.: insert on the cover on the coffee table — NEAR-PERMANENT stamp
        { set: "den", word: [5, "And"], lead: 3, steady: true, coc: 11, light: "interior", cam: CAM.fit([-0.05, 0.5, -0.45], { w: 1.0, a0: 4, a1: 0, e0: 55, e1: 50, push: 0.12 }),
          act: (S, u, f) => { H.mag.draw({}); S.kick(tPerm, 0.1); S.pop("label", tPerm - 2, 36, { x: -0.05, y: 0.62, z: -0.3, w: 0.9, h: 0.22, text: "NEAR-PERMANENT", bg: RED, col: "#ffffff" }); } },
        // 13 · So what happens to the fogies?: push THROUGH the cover into the cemetery (storm) — mourners leave, two fogies on the bench
        { set: "grave", word: [6, "So"], lead: 3, trans: "zoom", light: "storm", cam: CAM.fit([-0.8, 1.3, -1.2], { w: 5.0, a0: -14, a1: -6, e0: 8, e1: 5, push: 0.06 }),
          act: (S, u, f) => { lidAt(0); fogies(S, f, "neutral"); ["m1", "m2", "m3"].forEach((id, i) => S.actor(id, { x: 1.0 + i * 0.8, z: -3.4 - i * 0.4 - (f - S.a) * 0.02, side: true, mode: "march", phase: f * 0.05 + i, flip: false, expr: "nervous", key: "m" + i }));
            S.pop("question", W(6, "fogies?") - 2, 30, { x: -2.2, y: 2.4, z: -0.2, w: 0.5, h: 0.7 }); } },
        // 14 · August nineteen eighty-two.: flash (time jump) to the newsstand at night — the vendor hangs a fresh paper; AUG 1982
        { set: "stand", word: [7, "August"], lead: 2, trans: "flash", light: "night", cam: CAM.fit([2.6, 1.4, 0.0], { w: 3.0, a0: -18, a1: -10, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.paper.p.visible = true; H.paper.draw({}); S.actor("vendor", { x: 1.8, z: 0.4, expr: "neutral", prop: "up", look: 0.5 });
            S.pop("label", W(7, "eighty-two.") - 4, 40, { x: 2.0, y: 2.55, z: 0.4, w: 1.5, h: 0.42, text: "AUG 1982", bg: "#ffffff", col: INK }); } },
        // 15 · The Dow is even lower than on obituary day.: insert on the paper — DOW 777 turns red, arrow down
        { set: "stand", word: [7, "The"], lead: 3, steady: true, coc: 11, light: "night", cam: CAM.fit([3.2, 1.0, -0.2], { w: 1.4, a0: -24, a1: -18, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.paper.p.visible = true; const t = W(7, "lower"); H.paper.draw({ red: f >= t, low: f >= t }); S.kick(t, 0.1); S.pop("arrow", t - 2, 30, { x: 3.75, y: 1.3, z: 0.0, w: 0.3, h: 0.5, dir: "down" }); } },
        // 16 · That same week,: whip to the cemetery at dawn — the coffin starts to rattle; fogies look over
        { set: "grave", word: [8, "That"], lead: 3, trans: "whip", dir: 1, light: "dusk", cam: CAM.fit([-1.1, 1.0, -0.8], { w: 4.6, a0: 16, a1: 10, e0: 10, e1: 7, push: 0.08 }),
          act: (S, u, f) => { lidAt(0.03 * Math.abs(Math.sin(f * 0.9))); H.coffin.rotation.z = 0.02 * Math.sin(f * 1.3); fogies(S, f, "shock");
            S.pop("exclaim", W(8, "week,") - 2, 26, { x: 0, y: 1.3, z: -0.6, w: 0.35, h: 0.55 }); } },
        // 17 · one of history's greatest bull markets begins.: insert on the coffin — it jolts, sparks, a green arrow pokes out on "begins."
        { set: "grave", word: [8, "one"], lead: 3, steady: true, light: "dusk", cam: CAM.fit([0, 0.9, -0.9], { w: 2.4, a0: -6, a1: -2, e0: 16, e1: 12, push: 0.1 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tBegins - 4, tBegins + 6)); lidAt(0.06 * k + 0.02 * Math.abs(Math.sin(f * 1.1))); H.coffin.rotation.z = 0.03 * Math.sin(f * 1.5);
            S.kick(tBegins, 0.16); S.pop("sparks", tBegins, 20, { x: 0, y: 0.8, z: -0.6, w: 1.4, h: 0.5, col: GOLD }); S.pop("arrow", tBegins, 30, { x: 0.6, y: 1.3, z: -0.4, w: 0.35, h: 0.6, dir: "up" }); S.pop("word", W(8, "bull") - 2, 30, { x: -0.6, y: 1.9, z: -0.5, w: 1.2, h: 0.4, text: "BULL MARKET", col: GREEN }); } },
        // 18 · You see, that obituary is a closing-down sale sign.: whip into the sale shop — the keeper hangs the big sign on "sign."
        { set: "sale", word: [9, "You"], lead: 3, trans: "whip", dir: -1, light: "interior", cam: CAM.fit([-0.8, 1.8, -2.0], { w: 3.6, a0: 12, a1: 5, elev: 4, push: 0.08 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tSign - 10, tSign)); H.sign.position.y = 2.55 + 1.6 * (1 - k); S.kick(tSign, 0.1);
            S.actor("keeper", { x: 0.2, z: -1.8, expr: f >= tSign ? "grin" : "neutral", prop: "up", look: -0.5 }); S.pop("puff", tSign, 14, { x: -1.2, y: 2.2, z: -2.7, w: 2.2, h: 0.4 }); } },
        // 19 · It goes up once everyone who wanted out is out.: the last shoppers march out the door; it shuts on "out."
        { set: "sale", word: [9, "It"], lead: 3, light: "interior", cam: CAM.fit([1.2, 1.4, -1.6], { w: 3.4, a0: -16, a1: -10, elev: 4, push: 0.08 }),
          act: (S, u, f) => { const tW = W(9, "wanted"), open = f < tOut - 6 ? E.ss(E.prog(f, S.a, S.a + 10)) : 1 - E.ss(E.prog(f, tOut - 6, tOut)); H.door.leaf.rotation.y = -1.4 * open;
            [["f1", 0], ["m2", 1]].forEach(([id, i]) => { const k = E.prog(f, S.a + i * 10, tOut - 8 + i * 4); if (k < 1) S.actor(id, { x: E.lerp(0.4 + i * 0.6, 2.6, k), z: E.lerp(-1.2, -2.9, k), side: true, mode: "march", phase: f * 0.06 + i, flip: false, expr: "grin", key: "s" + i }); });
            S.actor("keeper", { x: 0.0, z: -0.9, expr: f >= tOut ? "smile" : "neutral", prop: f >= tW ? "point" : "hold", look: 0.5 }); S.kick(tOut, 0.1); S.pop("word", tOut, 22, { x: 2.4, y: 2.6, z: -2.8, w: 0.9, h: 0.36, text: "SLAM!", col: GOLD }); } },
        // 20 · Who's left to sell? Only fogies.: whip to the cemetery in daylight — mourners gone, only the two fogies on the bench
        { set: "grave", word: [10, "Who's"], lead: 3, trans: "whip", dir: 1, light: "spring", cam: CAM.fit([-1.6, 1.1, -0.6], { w: 3.6, a0: 18, a1: 10, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { lidAt(0.03); fogies(S, f, "smile"); S.pop("question", W(10, "sell?") - 2, 28, { x: -0.4, y: 2.2, z: -0.6, w: 0.45, h: 0.65 });
            S.pop("label", W(10, "fogies.") - 4, 34, { x: -2.2, y: 2.35, z: 0.0, w: 1.3, h: 0.38, text: "ONLY FOGIES", bg: GOLD, col: INK }); } },
        // 21 · And fogies don't sell.: close on Walt and Edna hugging their certificates — "Not selling!"
        { set: "grave", word: [10, "And"], lead: 3, light: "spring", cam: CAM.fit([-2.2, 1.15, -0.15], { w: 2.0, a0: 10, a1: 6, e0: 2, e1: 4, push: 0.12 }),
          act: (S, u, f) => { fogies(S, f, "stern"); S.say("Not selling!", W(10, "fogies", 1) - 4, 46, { x: -2.6, y: 2.05, z: 0.0, w: 1.25, h: 0.42, tail: "right" }); S.kick(W(10, "sell."), 0.06); } },
        // 22 · By early two thousand,: flash (time jump) to the teal chart stage — bars rise one by one; EARLY 2000
        { set: "chart", word: [11, "By"], lead: 2, trans: "flash", light: TEAL, cam: CAM.fit([0.3, 1.9, -1.0], { w: 4.6, a0: -10, a1: -4, e0: 4, e1: 8, push: 0.06 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, S.a, tFifteen + 4)); H.bars.grow([0, 1, 2, 3, 4].map((i) => E.clamp ? E.clamp((k - i * 0.12) / 0.52, 0.02, 1) : Math.max(0.02, Math.min(1, (k - i * 0.12) / 0.52))));
            S.actor("walt", { x: -1.5, z: 0.4, expr: "grin", look: 0.5, prop: "point" });
            S.pop("label", W(11, "thousand,") - 4, 36, { x: 1.8, y: 4.4, z: -0.6, w: 1.5, h: 0.42, text: "EARLY 2000", bg: "#ffffff", col: INK }); } },
        // 23 · the Dow had grown about fifteen-fold.: the gold bar towers — ×15 pops, Edna cheers
        { set: "chart", word: [11, "the"], lead: 3, light: TEAL, cam: CAM.fit([1.2, 2.6, -1.0], { w: 3.6, a0: 8, a1: 3, e0: -6, e1: -2, push: 0.08 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, S.a - 20, tFifteen + 4)); H.bars.grow([0, 1, 2, 3, 4].map((i) => Math.max(0.02, Math.min(1, (k - i * 0.12) / 0.52))));
            S.actor("edna", { x: 2.3, z: 0.4, expr: f >= tFifteen ? "laugh" : "grin", prop: "up", look: -0.4 });
            S.pop("impact", tFifteen, 34, { x: 1.85, y: 4.2, z: -0.6, w: 1.0, h: 0.6, text: "×15" }); S.pop("confetti", tFifteen + 2, 36, { x: 1.5, y: 4.0, z: -0.8, w: 3, h: 1.5 }); } },
        // 24 · The corpse got up and ran.: smash to the cemetery at sunrise — the lid blasts off, the green arrow rockets up
        { set: "grave", word: [12, "The"], lead: 2, trans: "smash", light: "golden", cam: CAM.fit([0, 1.6, -1.0], { w: 4.0, a0: -8, a1: -3, e0: 6, e1: 2, push: 0.06 }),
          act: (S, u, f) => { const tGot = W(12, "got"), k = E.ss(E.prog(f, tGot - 4, tGot + 10)); lidAt(k); S.kick(tGot, 0.25); S.pop("impact", tGot, 24, { x: -0.8, y: 2.0, z: -0.6, w: 1.2, h: 0.5, text: "BANG!" });
            const r = E.ss(E.prog(f, tGot, tRan + 6)); H.rocketArrow.visible = f >= tGot; H.rocketArrow.position.y = 0.6 + 3.2 * r; S.pop("speed", tRan - 4, 20, { x: 0, y: 2.6, z: -0.8, w: 1.2, h: 1.8, dir: "up" });
            S.pop("smoke", tGot + 2, 24, { x: 0, y: 0.7, z: -0.8, w: 1.4, h: 0.6 }); } },
        // 25 · The mourners had already sold.: cut to the iron gate — mourners outside with SOLD tags; the gate slams on "sold."
        { set: "grave", word: [12, "The", 1], lead: 2, light: "golden", cam: CAM.fit([2.4, 1.3, -4.6], { w: 3.4, a0: -6, a1: -2, e0: 4, e1: 2, push: 0.08 }),
          act: (S, u, f) => { lidAt(1); H.lid.visible = false; H.gate.leaf.rotation.y = f < tSold - 5 ? -1.3 : -1.3 * (1 - E.ss(E.prog(f, tSold - 5, tSold)));
            ["m1", "m2", "m3"].forEach((id, i) => S.actor(id, { x: 1.7 + i * 0.95, z: -5.9 - (i % 2) * 0.3, expr: f >= tSold ? "shock" : "nervous", look: -0.2, key: "g" + i }));
            for (let i = 0; i < 3; i++) S.pop("label", W(12, "mourners") + i * 4, 60, { x: 1.7 + i * 0.95, y: AH + 0.55, z: -5.7, w: 0.6, h: 0.26, text: "SOLD", bg: RED, col: "#ffffff", hold: true });
            S.kick(tSold, 0.35); S.pop("impact", tSold, 34, { x: 2.6, y: 2.2, z: -4.4, w: 1.2, h: 0.5, text: "CLANG!" }); } },
        // 26 · Follow, and tomorrow I'll tell you another one.: calm sunrise by the bench — Gus faces camera, points up at the card
        { set: "grave", word: [13, "Follow,"], lead: 2, steady: true, light: "golden", cam: CAM.fit([-1.2, 2.15, 0.6], { w: 2.4, a0: 4, a1: 2, elev: 2, push: 0.03 }),
          act: (S, u, f) => { lidAt(1); H.lid.visible = false; S.actor("gus", { x: -1.2, z: 0.6, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
