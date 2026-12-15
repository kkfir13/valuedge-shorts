// "The Slower Company Won" — IBM vs Standard Oil of New Jersey, 1950-2003 (Jeremy Siegel's "growth trap").
// Documented (Knowledge at Wharton 2005 on Siegel's The Future for Investors; Motley Fool 2011; The Investments Blog 2014;
// Fox Business/Gail Buckner 2015): from 1950 to 2003 IBM grew revenue, earnings and dividends per share faster, yet with
// dividends reinvested Standard Oil of New Jersey returned 14.42% a year vs 13.83%; $1,000 became about $1.26 million vs
// about $961,000; average P/E 12.97 vs 26.76; average dividend yield 5.19% vs 2.18%, so reinvesting holders accumulated
// many more shares. Invented for illustration: "you" and your neighbor Walt, the race, the salesman, the egg stand, the
// share vending machines, every sign and prop.
// Worlds: a desert race track with a FINISH banner and a growth scoreboard (metaphor for the race); a 1950 suburban lane
// with two neighbouring porch houses (golden 1950, dusk 2003); a 1950 computing room of blinking cabinets and tape reels;
// a roadside gas station on a green plain; a farm egg stand (analogy); a teal stage with two share vending machines and
// certificate towers (mechanism, push-through).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a32", GREEN = "#2f7a4a", SILVER = "#c4cad4", OIL = "#2f4a3a", TEAL = "#1f6a6a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;
  const num = (n) => Math.round(n).toLocaleString("en-US");
  const glowM = (B, c) => new B.THREE.MeshBasicMaterial({ color: c });

  // painters
  const billPaint = (c, w, h) => { c.fillStyle = "#cfe6bf"; c.fillRect(0, 0, w, h); c.strokeStyle = "#2f6a3a"; c.lineWidth = 26; c.strokeRect(13, 13, w - 26, h - 26); ctr(c);
    c.fillStyle = "#1f4a2a"; c.font = font(h, 0.46); c.fillText("$1,000", w / 2, h * 0.54); c.fillStyle = "#2f6a3a"; c.beginPath(); c.arc(w * 0.08, h / 2, h * 0.12, 0, 7); c.fill(); c.beginPath(); c.arc(w * 0.92, h / 2, h * 0.12, 0, 7); c.fill(); };
  const stmtPaint = (c, w, h, q) => { c.fillStyle = "#fbf7ea"; c.fillRect(0, 0, w, h); c.fillStyle = q.band ?? GREEN; c.fillRect(0, 0, w, h * 0.22); ctr(c);
    c.fillStyle = CREAM; c.font = font(h, 0.11); c.fillText(q.title ?? "STATEMENT · 2003", w / 2, h * 0.11); c.fillStyle = "#6a6a6a"; c.font = font(h, 0.09, true); c.fillText(q.sub ?? "$1,000 INVESTED IN 1950", w / 2, h * 0.34);
    c.fillStyle = q.col ?? GREEN; c.font = font(h, 0.24); c.fillText("$" + num(q.n ?? 0), w / 2, h * 0.6);
    if (q.tag) { c.fillStyle = q.tagBg ?? RED; c.fillRect(w * 0.2, h * 0.76, w * 0.6, h * 0.17); c.fillStyle = CREAM; c.font = font(h, 0.1); c.fillText(q.tag, w / 2, h * 0.845); } };
  const pricePaint = (c, w, h, q) => { c.fillStyle = q.half ? "#ffe25a" : "#fbf3dc"; c.fillRect(0, 0, w, h); c.strokeStyle = q.half ? RED : "#7a4a2a"; c.lineWidth = 22; c.strokeRect(11, 11, w - 22, h - 22); ctr(c);
    c.fillStyle = INK; c.font = font(h, 0.15, true); c.fillText("FRESH EGGS", w / 2, h * 0.24);
    if (q.half) { c.fillStyle = RED; c.font = font(h, 0.15); c.fillText("HALF PRICE!", w / 2, h * 0.55); c.fillStyle = INK; c.font = font(h, 0.18); c.fillText("$1 a dozen", w / 2, h * 0.82); }
    else { c.fillStyle = INK; c.font = font(h, 0.3); c.fillText("$2", w / 2, h * 0.56); c.font = font(h, 0.16); c.fillText("a dozen", w / 2, h * 0.82); } };
  const machPaint = (c, w, h, q) => { c.fillStyle = q.bg ?? "#2a2d36"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = q.fg ?? CREAM; c.font = font(h, 0.2); c.fillText(q.name ?? "", w / 2, h * 0.2);
    c.fillStyle = "#fbf3dc"; c.font = font(h, 0.1, true); c.fillText("PRICE OF ONE SHARE", w / 2, h * 0.42);
    if (q.pe) { c.fillStyle = q.peBg ?? GOLD; c.fillRect(w * 0.08, h * 0.52, w * 0.84, h * 0.36); c.fillStyle = INK; c.font = font(h, 0.2); c.fillText(q.pe, w / 2, h * 0.64); c.font = font(h, 0.1); c.fillText("EARNINGS", w / 2, h * 0.8); }
    else { c.fillStyle = "#5a5e66"; c.font = font(h, 0.2); c.fillText("?", w / 2, h * 0.7); } };
  const certPaint = (c, w, h, q) => { c.fillStyle = "#f4efd8"; c.fillRect(0, 0, w, h); c.strokeStyle = q.col ?? "#3a7a52"; c.lineWidth = 30; c.strokeRect(15, 15, w - 30, h - 30); ctr(c);
    c.fillStyle = q.col ?? "#2a5a3a"; c.font = font(h, 0.2, true); c.fillText("ONE SHARE", w / 2, h * 0.5); };

  return {
    cast: {
      you: { jacket: "#3a6ab0", pants: "#c8b48a", boots: "#5a3a24", hat: "hair", hair: "#6a4428", skin: "#f2c8a4", buttons: "#f4efe2" },
      youOld: { jacket: "#3a6ab0", pants: "#c8b48a", boots: "#5a3a24", hat: "hair", hair: "#d8d8d4", skin: "#f2c8a4", buttons: "#f4efe2" },
      walt: { jacket: "#c84a2a", pants: "#3a3a4a", boots: "#3a2418", hat: "cap", cap: "#2f6a4a", capColor: "#2f6a4a", skin: "#e8b48a", moustache: "#6a4a2a", build: "stout" },
      waltOld: { jacket: "#c84a2a", pants: "#3a3a4a", boots: "#3a2418", hat: "cap", cap: "#2f6a4a", capColor: "#2f6a4a", skin: "#e8b48a", moustache: "#e8e8e4", build: "stout" },
      sales: { jacket: "#8a8e96", pants: "#6a6e76", boots: "#1a1a20", hat: "bowler", skin: "#f2c8a4", buttons: "#2a2d36" },
      pump: { jacket: "#2f5a8a", pants: "#2f5a8a", boots: "#1a1a20", hat: "cap", cap: "#f4f4ee", capColor: "#f4f4ee", skin: "#c88a5a", buttons: GOLD },
      farmer: { jacket: "#e8c86a", pants: "#4a6a8a", boots: "#5a3a24", hat: "cowboy", skin: "#eac09a", moustache: "#8a5a3a" },
    },
    sets: {
      // desert race track: FINISH banner, a silver "future" car and an oil truck, a growth scoreboard
      race: (B) => {
        B.set.landscape({ kind: "desert", road: 8, count: 16, clear: 19, seed: 17 });
        for (const sx of [-1, 1]) { B.box(0.25, 3.8, 0.25, "#e8e4da", sx * 4.6, 0, 0); B.box(0.3, 0.2, 0.3, RED, sx * 4.6, 3.8, 0); }
        B.plate(9.2, 0.8, B.textTex("F I N I S H", "#f4efe2", INK, 1600, 140), 0, 3.4, 0, { d: 0.06, edge: INK });
        for (let i = 0; i < 16; i++) B.box(0.5, 0.02, 0.5, i % 2 ? "#f4efe2" : INK, -3.75 + i * 0.5, 0.01, 0.0, { cast: false });
        const mk = (col, label, tank) => { const car = B.prop.car({ x: 0, z: 0, ry: -Math.PI / 2, col });
          for (const sz of [-1, 1]) B.plate(1.3, 0.42, B.textTex(label, tank ? "#f2c14e" : "#2a2d36", tank ? INK : "#f4f6fa", 600, 190), 0.2, 0.42, sz * 0.87, { in: car, ry: sz > 0 ? 0 : Math.PI, d: 0.02 });
          if (tank) { B.cyl(0.62, 0.62, 2.4, "metal:#3a5a4a", -0.5, 1.0, 0, { in: car, rz: Math.PI / 2, seg: 18 }); car.body.visible = true; }
          else { B.cone(0.5, 1.0, SILVER, 2.1, 0.5, 0, { in: car }).rotation.z = -Math.PI / 2; }
          return car; };
        H.fast = mk(SILVER, "IBM", false); H.truck = mk(OIL, "OIL", true);
        // scoreboard: three pairs of bars (grey = IBM, dark = oil)
        const sb = B.grp(9.0, 0, -6, -0.35, 1); B.box(5.0, 3.6, 0.2, "#2a2d36", 0, 1.2, -0.3, { in: sb }); for (const sx of [-2.2, 2.2]) B.box(0.2, 1.2, 0.2, "#5a5e66", sx, 0, -0.3, { in: sb });
        B.plate(4.4, 0.5, B.textTex("GROWTH PER YEAR", "#2a2d36", GOLD, 1200, 136), 0, 4.2, -0.15, { in: sb, d: 0.02 });
        H.bars = B.prop.bars3d({ x: 0, y: 1.3, z: 0, vals: [0.95, 0.62, 0.85, 0.58, 0.72, 0.56], cols: [SILVER, "#3a5a4a"], bw: 0.5, gap: 0.18, h: 2.4, in: sb });
        B.lamp(0, 8, 6, "#fff0d0", 0.6, 30);
      },
      // 1950 suburban lane: your porch house and Walt's next door
      lane: (B) => {
        B.set.landscape({ kind: "meadow", count: 18, clear: 15, seed: 52, hills: true });
        B.ground("asphalt", 200, 4, { z: 3.8, y: 0.02 }); B.ground("concrete:#d8d2c4", 200, 1.6, { z: 1.0, y: 0.025 });
        B.facade({ style: "victorian", w: 6, x: -3.6, z: -5.2, seed: 7, col: "#a8c8d8" }); B.facade({ style: "victorian", w: 6, x: 3.6, z: -5.2, seed: 11, col: "#e8d8a0" });
        for (const sx of [-1, 1]) { B.prop.fence({ x: sx * 3.6, z: -1.8, len: 5.2 }); B.box(0.12, 1.1, 0.12, "#5a3a24", sx * 1.1, 0, -0.4); B.box(0.5, 0.32, 0.3, sx < 0 ? "#3a6ab0" : "#c84a2a", sx * 1.1, 1.1, -0.4); }
        B.prop.tree({ x: -7.8, z: -2.5 }); B.prop.tree({ x: 7.8, z: -2.8 }); B.prop.bush({ x: -5.5, z: -2.4 }); B.prop.bush({ x: 5.6, z: -2.3 });
        B.prop.car({ x: 5.2, z: 3.6, col: "#6ab0a0" });
        H.bill = live(B, 0.62, 0.28, 0, 0, 0, billPaint, { frame: "#2f6a3a" });
        H.stW = live(B, 1.1, 0.8, 2.75, 1.55, -0.2, stmtPaint, { frame: "#3a3a42" }); H.stY = live(B, 1.1, 0.8, -2.75, 1.55, -0.2, stmtPaint, { frame: "#3a3a42" });
        H.porchT = B.prop.table({ x: -0.2, z: -0.6, w: 0.9, d: 0.6, h: 0.7, col: "planks:#f0e8d8" });
        H.jar = B.dyn(B.grp(-0.2, 0.7, -0.6, 0, 1)); B.cyl(0.24, 0.24, 0.5, new B.THREE.MeshToonMaterial({ color: "#cfe8f4", transparent: true, opacity: 0.4 }), 0, 0, 0, { in: H.jar, seg: 20, cast: false });
        B.plate(0.36, 0.12, B.textTex("REINVEST", "#f2c14e", INK, 400, 130), 0, 0.3, 0.245, { in: H.jar, d: 0.01 });
        H.jarCoins = []; for (let i = 0; i < 14; i++) H.jarCoins.push(B.dyn(B.cyl(0.16, 0.16, 0.03, GOLD, (E.hash(i) - 0.5) * 0.05, 0.02 + i * 0.032, (E.hash(i + 4) - 0.5) * 0.05, { in: H.jar, seg: 20 })));
        B.lamp(0, 5, 4, "#ffe8c0", 0.5, 20);
      },
      // 1950 computing room: blinking cabinets, spinning tape reels, a console
      comp: (B) => {
        B.set.room({ style: "modern", wall: "plaster:#cfd8dc", floor: "tiles:#e8e6e2:#9aa4ac", w: 10, d: 8, h: 3.8, door: false });
        H.blinks = []; H.reels = [];
        for (let i = 0; i < 6; i++) { const x = -3.75 + i * 1.5; B.box(1.25, 2.4, 0.8, "metal:#b8bec6", x, 0, -3.5); B.box(1.1, 0.06, 0.02, "#2a2d36", x, 2.1, -3.09);
          if (i % 2) { for (const dy of [1.55, 0.85]) { const r = B.dyn(B.grp(x, dy, -3.07, 0, 1)); B.cyl(0.3, 0.3, 0.04, "#2a2d36", 0, 0, 0, { in: r, rx: Math.PI / 2, seg: 24 }); B.cyl(0.24, 0.24, 0.05, "#6a4a2a", 0, 0, 0, { in: r, rx: Math.PI / 2, seg: 24 });
              B.box(0.5, 0.05, 0.06, "#d8d8d8", 0, -0.025, 0.03, { in: r }); H.reels.push(r); } }
          else for (let rr = 0; rr < 5; rr++) for (let cc = 0; cc < 4; cc++) { const bl = B.dyn(B.ball(0.05, glowM(B, ["#ff5a4a", "#ffd84a", "#4fd18b", "#7ab8ff"][(rr + cc + i) % 4]), x - 0.36 + cc * 0.24, 0.8 + rr * 0.26, -3.08, { cast: false })); H.blinks.push(bl); } }
        B.prop.desk({ x: 0.4, z: -1.2, w: 2.2, col: "metal:#8a929c" }); for (let i = 0; i < 8; i++) B.box(0.12, 0.08, 0.08, ["#ff5a4a", "#f4efe2", "#2a2d36"][i % 3], -0.4 + i * 0.2, 0.81, -1.0);
        B.plate(4.2, 0.5, B.textTex("COMPUTING ROOM · 1950", "#2a3a5a", "#f4efe2", 1400, 160), 0, 3.25, -3.84, { d: 0.03 });
        for (let i = 0; i < 3; i++) B.prop.lamp({ kind: "hang", x: -3 + i * 3, y: 3.8, z: -0.8, col: "#e8f0f4", cord: 0.4, intensity: 3 });
        B.lamp(0, 3.2, 2, "#f2fbff", 0.9, 14);
      },
      // roadside gas station on a green plain
      gas: (B) => {
        B.set.landscape({ kind: "meadow", road: 6, count: 20, clear: 12, seed: 33, hills: true });
        B.box(6.4, 0.3, 4.4, "#f4efe2", -5.6, 3.3, 0); B.box(6.5, 0.32, 0.15, RED, -5.6, 3.3, 2.2); for (const [x, z] of [[-8.4, -1.8], [-8.4, 1.8], [-2.8, -1.8], [-2.8, 1.8]]) B.box(0.22, 3.3, 0.22, "#e8e4da", x, 0, z);
        B.box(5.5, 3.0, 3.6, "plaster:#f4f0e6", -6.0, 0, -4.4); B.box(5.7, 0.3, 3.8, RED, -6.0, 3.0, -4.4); B.plate(1.0, 2.0, "#5a7a9a", -7.2, 1.0, -2.59, { d: 0.03 }); B.plate(1.8, 1.2, "glass:#9cc4e8", -5.0, 1.6, -2.59, { d: 0.03 });
        B.plate(3.6, 0.6, B.textTex("OIL CO. · NEW JERSEY", "#f4f0e6", "#1f3a6a", 1400, 230), -6.0, 3.65, -2.55, { d: 0.04 });
        H.pumps = []; for (const z of [-0.9, 0.9]) { const g = B.grp(-5.6, 0, z, Math.PI / 2, 1); B.box(0.6, 1.5, 0.5, RED, 0, 0, 0, { in: g }); B.ball(0.28, "#f4efe2", 0, 1.75, 0, { in: g }); B.box(0.34, 0.26, 0.03, "#f4f6fa", 0, 1.05, 0.26, { in: g }); H.pumps.push(g); }
        H.papers = []; for (let i = 0; i < 9; i++) H.papers.push(B.dyn(B.box(0.4, 0.05, 0.3, i % 2 ? "#fbfaf4" : "#ebe6d2", -4.2 + (E.hash(i) - 0.5) * 0.06, 0.9 + i * 0.05, -0.2 + (E.hash(i + 3) - 0.5) * 0.06, { cast: false })));
        B.box(0.9, 0.9, 0.6, "#c84a2a", -4.2, 0, -0.2);
        for (let i = 0; i < 4; i++) B.prop.barrel({ x: -9.4 + (i % 2) * 0.8, z: -2.2 + Math.floor(i / 2) * 0.8, col: i % 2 ? "#2f5a8a" : RED });
        B.prop.sign({ x: -1.6, z: -3.6, text: "GAS", bg: RED, fg: "#ffffff", w: 1.2, h: 0.6, post: true, edge: "#5a5e66" });
        H.oilCar = B.prop.car({ x: -7.2, z: 3.0, col: "#e8a83a" });
        B.lamp(-5.6, 3.0, 0, "#fff4dc", 0.6, 12);
      },
      // farm egg stand (analogy)
      eggs: (B) => {
        B.set.landscape({ kind: "farm", count: 22, clear: 9, seed: 41, hills: true });
        B.prop.counter({ x: 0, z: -0.6, w: 2.8, h: 0.95, col: "planks:#b8864a", top: "#7a4a2a" });
        for (const sx of [-1, 1]) B.box(0.12, 2.5, 0.12, "#7a4a2a", sx * 1.35, 0, -0.9); const aw = B.box(3.2, 0.08, 1.4, "stripes:#d23a32:#f4efe2", 0, 2.45, -0.4); aw.rotation.x = 0.28;
        for (let k = 0; k < 3; k++) { B.box(0.7, 0.12, 0.45, "#c8a878", -0.9 + k * 0.9, 0.95, -0.55); for (let i = 0; i < 6; i++) B.ball(0.07, "#fbf6ea", -1.12 + k * 0.9 + (i % 3) * 0.2, 1.1, -0.66 + Math.floor(i / 3) * 0.2, { sy: 1.25 }); }
        H.price = live(B, 1.0, 0.75, 1.9, 1.6, -0.4, pricePaint, { frame: "#7a4a2a" }); B.box(0.08, 1.25, 0.08, "#7a4a2a", 1.9, 0, -0.45);
        H.basket = B.dyn(B.grp(0, 0, 0, 0, 1)); B.cyl(0.32, 0.26, 0.3, "planks:#c8925a", 0, 0, 0, { in: H.basket, seg: 16 }); const hd = B.cyl(0.3, 0.3, 0.03, "#8a5a34", 0, 0.32, 0, { in: H.basket, seg: 24, open: true }); hd.rotation.x = Math.PI / 2;
        H.bEggs = []; for (let i = 0; i < 18; i++) { const a = i * 2.4, r = 0.08 + (i % 3) * 0.07; H.bEggs.push(B.dyn(B.ball(0.075, "#fbf6ea", Math.cos(a) * r, 0.3 + Math.floor(i / 6) * 0.11, Math.sin(a) * r, { in: H.basket, sy: 1.25 }))); }
        B.prop.crate({ x: -2.2, z: -0.4, size: 0.6, label: "EGGS" }); B.prop.crate({ x: -2.3, y: 0.6, z: -0.45, size: 0.5 });
        B.lamp(0, 4, 3, "#fff6dc", 0.5, 14);
      },
      // teal stage: two share vending machines and certificate towers (mechanism)
      shop: (B) => {
        B.set.stage({ floor: "#d8f0ec", back: TEAL });
        const mach = (x, col, name) => { B.box(1.6, 2.7, 1.0, col, x, 0, -1.2); B.box(1.7, 0.18, 1.1, "#2a2d36", x, 2.7, -1.2);
          B.box(0.2, 0.06, 0.04, INK, x + 0.55, 1.1, -0.68); B.box(0.9, 0.3, 0.3, "#2a2d36", x, 0.25, -0.62);
          return live(B, 1.3, 1.0, x, 1.45, -0.68, machPaint, { frame: "#1a1a22", init: { name } }); };
        H.mY = mach(-1.5, "metal:#b8bec6", "IBM"); H.mW = mach(1.5, "metal:#4a6a5a", "OIL");
        H.mY.draw({ name: "IBM", bg: "#3a4a6a" }); H.mW.draw({ name: "OIL", bg: "#2a4a3a" });
        H.pileY = B.dyn(B.grp(-3.4, 0, -0.6, 0, 1)); H.pileW = B.dyn(B.grp(3.4, 0, -0.6, 0, 1)); H.cY = []; H.cW = [];
        for (let i = 0; i < 4; i++) H.cY.push(B.dyn(B.box(0.62, 0.11, 0.44, i % 2 ? "#f4efd8" : "#e6dcb8", (E.hash(i) - 0.5) * 0.06, i * 0.11, 0, { in: H.pileY })));
        for (let i = 0; i < 44; i++) H.cW.push(B.dyn(B.box(0.62, 0.11, 0.44, i % 2 ? "#f4efd8" : "#d8e8c8", (E.hash(i + 30) - 0.5) * 0.08, i * 0.11, 0, { in: H.pileW })));
        H.fly = []; for (let i = 0; i < 6; i++) H.fly.push(live(B, 0.5, 0.32, 0, -3, 0, certPaint, { frame: "#3a7a52" }));
        H.trophy = B.dyn(B.grp(-2.0, 0, 0.75, 0, 1)); B.cyl(0.16, 0.2, 0.12, "#5a3a24", 0, 0, 0, { in: H.trophy }); B.cyl(0.05, 0.05, 0.25, GOLD, 0, 0.12, 0, { in: H.trophy }); B.cyl(0.2, 0.08, 0.28, GOLD, 0, 0.37, 0, { in: H.trophy, seg: 18 });
        B.lamp(0, 5, 3, "#f0fffc", 1.0, 16);
      },
    },
    shots: (() => {
      const tFaster0 = W(0, "faster"), tMade = W(0, "made"), tLess = W(0, "less"), tMoney = W(0, "money."),
        tIts = W(1, "It's"), tNineteen = W(1, "nineteen"), tThousand = W(1, "thousand"), tStock = W(1, "stock."),
        tPick = W(2, "pick"), tIBM = W(2, "IBM,"), tComputer = W(2, "computer"), tFuture = W(2, "future"), tSuit = W(2, "suit."),
        tWalt3 = W(3, "Walt"), tStandard = W(3, "Standard"), tGas = W(3, "gas"), tPaperwork = W(3, "paperwork."),
        tFor = W(4, "For"), tFifty = W(4, "fifty-three"), tSales = W(4, "sales,"), tProfits = W(4, "profits"), tDivs = W(4, "dividends"), tFaster4 = W(4, "faster."),
        tIn = W(5, "In"), tTwo5 = W(5, "two"), tCompare = W(5, "compare,"), tEvery5 = W(5, "every"), tReinv = W(5, "reinvested."),
        tWalt6 = W(6, "Walt"), tMillion1 = W(6, "million."), tYou6 = W(6, "You,"), tMillion2 = W(6, "million.", 1),
        tHow = W(7, "How"), tBoring = W(7, "boring"), tWin = W(7, "win?"),
        tYou8 = W(8, "You"), tBudget = W(8, "budget,"), tHalf = W(8, "half-price"), tTwice = W(8, "twice"), tEggs2 = W(8, "eggs.", 0),
        tYou9 = W(9, "You"), tTwentySeven = W(9, "twenty-seven"), tWalt9 = W(9, "Walt"), tThirteen = W(9, "thirteen."),
        tSo10 = W(10, "So"), tFive = W(10, "five"), tYear = W(10, "year."), tYours = W(10, "Yours,"), tTwo10 = W(10, "two."),
        tEvery11 = W(11, "Every"), tBought = W(11, "bought"), tCheap = W(11, "cheap"), tWhich = W(11, "which"), tMore11 = W(11, "more"), tDivs11 = W(11, "dividends."),
        tYour12 = W(12, "Your"), tGrew = W(12, "grew"), tFaster12 = W(12, "faster."),
        tWalt13 = W(13, "Walt"), tOwned = W(13, "owned"), tMore13 = W(13, "more"), tHis = W(13, "his."),
        tFollow = W(14, "Follow");

      // ---- helpers ----
      const race = (f, o = {}) => { H.fast.position.set(o.fx ?? -1.8, 0, o.fz ?? -30); H.truck.position.set(o.tx ?? 1.8, 0, o.tz ?? -30);
        H.fast.rotation.y = -Math.PI / 2 + (o.fwob ?? 0) * Math.sin(f * 0.7); H.truck.rotation.y = -Math.PI / 2 + 0.02 * Math.sin(f * 0.3);
        H.bars.grow(o.bars ?? [0.004, 0.004, 0.004, 0.004, 0.004, 0.004]); };
      const lane = (f, o = {}) => { H.bill.p.visible = !!o.bill; if (o.bill) { const [x, y, z, rz = 0] = o.bill; H.bill.p.position.set(x, y, z); H.bill.p.rotation.set(0, 0, rz); }
        H.stW.p.visible = o.stW !== undefined; if (o.stW !== undefined) H.stW.draw({ n: o.stW, band: GREEN, col: GREEN, sub: "WALT · OIL", tag: o.stWtag, tagBg: GREEN });
        H.stY.p.visible = o.stY !== undefined; if (o.stY !== undefined) H.stY.draw({ n: o.stY, band: "#3a4a6a", col: "#3a4a6a", sub: "YOU · IBM", tag: o.stYtag });
        const jar = o.jar !== undefined; H.jar.visible = jar; H.porchT.visible = jar; H.jarCoins.forEach((c, i) => { c.visible = jar && i < Math.floor(o.jar ?? 0); }); };
      const comp = (f) => { H.blinks.forEach((b, i) => { b.visible = E.hash(i * 7 + Math.floor(f / 5)) > 0.35; }); H.reels.forEach((r, i) => { r.rotation.z = (i % 2 ? 1 : -1) * f * 0.12; }); };
      const gas = (f, o = {}) => { H.papers.forEach((p, i) => { p.visible = i < (o.papers ?? 4); }); };
      const eggs = (f, o = {}) => { H.price.draw({ half: !!o.half }); H.basket.visible = !!o.basket; if (o.basket) H.basket.position.set(...o.basket);
        H.bEggs.forEach((e, i) => { e.visible = i < (o.n ?? 6); }); };
      const shop = (f, o = {}) => { H.mY.draw({ name: "IBM", bg: "#3a4a6a", pe: o.peY, peBg: "#ff9a7a" }); H.mW.draw({ name: "OIL", bg: "#2a4a3a", pe: o.peW, peBg: "#9af0b0" });
        H.cY.forEach((c, i) => { c.visible = i < (o.nY ?? 2); }); const nW = o.nW ?? 3; H.cW.forEach((c, i) => { c.visible = i < nW; });
        H.pileW.rotation.z = (o.topple ?? 0) * 1.45; H.pileW.position.x = 3.4 - (o.topple ?? 0) * 0.3;
        H.fly.forEach((c, i) => { c.p.visible = false; }); if (o.fly !== undefined) H.fly.forEach((c, i) => { const k = ((o.fly * 1.6 + i / 6) % 1); c.p.visible = true;
          c.p.position.set(E.lerp(1.5, 3.4, k) + 0.15 * Math.sin(i), 0.5 + 1.6 * Math.sin(Math.PI * k) + 0.11 * nW * k, E.lerp(-0.5, -0.6, k)); c.p.rotation.set(0.3 * Math.sin(f * 0.2 + i), f * 0.1 + i, 0.4 * Math.sin(f * 0.13 + i)); });
        H.trophy.visible = !!o.trophy; };
      const stack = (k0, n0, n1) => Math.round(E.lerp(n0, n1, E.clamp(k0)));

      return [
        // 0 · frame 0: the silver car of the future roars down the desert track toward camera, the oil truck far behind
        { set: "race", f: 0, light: "desert", cam: CAM.keys([[0, { p: [1.6, 0.8, 10], t: [-1.4, 1.0, -8], fov: 44 }], [1, { p: [2.4, 1.1, 9.4], t: [-1.6, 1.0, 3], fov: 44 }]]),
          act: (S, u, f) => { const k = E.prog(f, 0, tMade); race(f, { fz: E.lerp(-15, 8, E.ss(k)), tz: E.lerp(-30, -24, k), fwob: 0.01 });
            S.fx("speed", { x: -1.8, y: 0.9, z: E.lerp(-16, 6, E.ss(k)) - 1.8, w: 2.0, h: 1.0 }); S.pop("puff", 4, 20, { x: -1.8, y: 0.3, z: -16, w: 1.6, h: 0.8 });
            S.pop("label", tFaster0 - 2, 34, { x: 0.4, y: 2.6, z: 2.5, w: 1.3, h: 0.42, text: "FASTER", bg: SILVER, col: INK, hold: true }); S.sfx("whoosh", 2); } },
        // 1 · made its owners less money: at the finish, you beside the silver car with one small coin, Walt with a money bag
        { set: "race", word: [0, "made"], trans: "whip", dir: 1, light: "desert", cam: CAM.fit([0.1, 1.5, 3.2], { w: 4.0, a0: -10, a1: 2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { race(f, { fx: -2.6, fz: 1.8, tx: 2.8, tz: 1.0 }); S.actor("you", { x: -1.1, z: 3.6, expr: f > tLess ? "nervous" : "grin", prop: "hold", look: 0.3 });
            S.actor("walt", { x: 1.3, z: 3.4, expr: "smile", prop: "up", look: -0.3 });
            S.pop("coin", tLess, 40, { x: -0.8, y: 1.15, z: 3.9, w: 0.18, h: 0.18, hold: true }); S.pop("dollar", tMoney - 2, 26, { x: 1.4, y: 2.4, z: 3.4, w: 0.5, h: 0.5 });
            S.pop("label", tLess - 2, 40, { x: -1.1, y: 2.5, z: 3.6, w: 1.4, h: 0.38, text: "LESS MONEY", bg: RED, col: CREAM, hold: true }); } },
        // 2 · It's nineteen fifty: whip to the golden suburban lane, you on the lawn holding a $1,000 bill high
        { set: "lane", word: [1, "It's"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([-1.6, 1.8, -0.6], { w: 4.2, a0: 14, a1: 4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { lane(f, { bill: [-1.35, 2.35 + 0.04 * Math.sin(f * 0.2), -0.35, 0.08 * Math.sin(f * 0.15)] }); S.actor("you", { x: -1.6, z: -0.6, expr: "grin", prop: "up", look: 0 });
            S.pop("label", tNineteen - 2, 60, { x: -2.9, y: 2.9, z: -0.6, w: 0.9, h: 0.38, text: "1950", bg: GOLD, col: INK, hold: true }); S.pop("sparks", tThousand, 18, { x: -1.35, y: 2.5, z: -0.3, w: 0.6, h: 0.4 }); } },
        // 3 · a thousand dollars for one stock: insert on the bill, ONE STOCK
        { set: "lane", word: [1, "dollars"], lead: 2, light: "golden", steady: true, coc: 11, cam: CAM.fit([-1.35, 2.35, -0.35], { w: 1.2, a0: -4, a1: 4, elev: 2, push: 0.1 }),
          act: (S, u, f) => { lane(f, { bill: [-1.35, 2.35, -0.35, 0.05 * Math.sin(f * 0.12)] }); S.pop("label", tStock - 4, 30, { x: -1.35, y: 2.68, z: -0.3, w: 0.8, h: 0.2, text: "ONE STOCK", bg: INK, col: GOLD, hold: true }); } },
        // 4 · You pick IBM: whip into the 1950 computing room, blinking cabinets and spinning reels, you point
        { set: "comp", word: [2, "pick"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([0, 1.6, -1.6], { w: 4.6, a0: -12, a1: -3, elev: 6, push: 0.1 }),
          act: (S, u, f) => { comp(f); S.actor("you", { x: -1.2, z: -0.3, expr: "grin", prop: "point", look: -0.3 });
            S.pop("label", tIBM - 2, 50, { x: 0.6, y: 2.75, z: -2.0, w: 0.9, h: 0.42, text: "IBM", bg: "#3a4a6a", col: CREAM, hold: true }); S.pop("bulb", tComputer + 4, 20, { x: -1.0, y: 2.3, z: -0.2, w: 0.35, h: 0.45 }); } },
        // 5 · the future in a grey suit: the grey-suited salesman glows in front of the cabinets
        { set: "comp", word: [2, "the", 1], lead: 2, light: "office", coc: 10, cam: CAM.fit([0.5, 1.5, -1.0], { w: 2.2, a0: 12, a1: 4, elev: 3, push: 0.12 }),
          act: (S, u, f) => { comp(f); S.fx("aura", { x: 0.5, y: 1.0, z: -1.15, w: 1.4, h: 2.0 }); S.actor("sales", { x: 0.5, z: -1.0, expr: "grin", prop: "wave", wave: (f * 0.06) % 1, look: 0 });
            S.say("The future!", tFuture - 4, 36, { x: 0.85, y: 2.3, z: -1.0, w: 1.1, h: 0.4, tail: "left" }); S.pop("label", tSuit - 4, 24, { x: 0.5, y: 0.6, z: -0.6, w: 1.1, h: 0.3, text: "GREY SUIT", bg: "#8a8e96", col: CREAM, hold: true }); } },
        // 6 · Your neighbor Walt: whip back to the lane, Walt waves from his gate next door
        { set: "lane", word: [3, "neighbor"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([1.9, 1.5, -0.7], { w: 3.2, a0: -14, a1: -6, elev: 5, push: 0.1 }),
          act: (S, u, f) => { lane(f); S.actor("walt", { x: 2.2, z: -0.7, expr: "smile", prop: "wave", wave: (f * 0.07) % 1, look: -0.2 });
            S.pop("label", tWalt3 - 2, 40, { x: 2.2, y: 2.45, z: -0.7, w: 0.9, h: 0.36, text: "WALT", bg: "#c84a2a", col: CREAM, hold: true }); } },
        // 7 · picks Standard Oil of New Jersey: dissolve to the roadside gas station, attendant at the pumps
        { set: "gas", word: [3, "Standard"], lead: 4, trans: "dissolve", light: "day", cam: CAM.fit([-5.2, 1.9, 0.2], { w: 6.4, a0: 40, a1: 30, elev: 7, push: 0.1 }),
          act: (S, u, f) => { gas(f, { papers: 3 }); S.actor("pump", { x: -4.6, z: 1.4, expr: "smile", prop: "hold", look: 0.3 }); S.actor("walt", { x: -2.6, z: 2.0, expr: "grin", prop: "point", look: -0.4 });
            S.pop("label", tStandard - 2, 50, { x: -4.4, y: 3.95, z: 2.4, w: 2.6, h: 0.5, text: "STANDARD OIL (N.J.)", bg: "#1f3a6a", col: CREAM, hold: true }); } },
        // 8 · a gas station with paperwork: close on the counter, a paper stack grows, Walt reads it
        { set: "gas", word: [3, "gas"], lead: 2, light: "day", coc: 10, cam: CAM.fit([-4.0, 1.3, 0.2], { w: 2.2, a0: 62, a1: 52, elev: 6, push: 0.12 }),
          act: (S, u, f) => { gas(f, { papers: stack(E.prog(f, tGas, tPaperwork + 6), 3, 9) }); S.actor("walt", { x: -3.5, z: 0.9, expr: "neutral", prop: "paper", look: -0.4 });
            S.pop("label", tPaperwork - 2, 30, { x: -4.1, y: 1.95, z: 0.1, w: 1.3, h: 0.34, text: "PAPERWORK", bg: GOLD, col: INK, hold: true }); S.pop("zz", tPaperwork + 8, 18, { x: -3.2, y: 2.2, z: 0.9, w: 0.4, h: 0.4 }); } },
        // 9 · For fifty-three years: flash (time jump) to the race scoreboard, the grey bars outgrow the dark ones
        { set: "race", word: [4, "For"], trans: "flash", light: "desert", cam: CAM.fit([8.8, 2.8, -5.6], { w: 6.0, a0: -14, a1: -6, elev: 4, push: 0.08 }),
          act: (S, u, f) => { const g = (t) => E.easeOut(E.prog(f, t - 4, t + 14)); const a = g(tSales), b = g(tProfits), c = g(tDivs);
            race(f, { fz: -60, tz: -60, bars: [a, a, b, b, c, c] });
            S.pop("label", tFifty - 2, 60, { x: 9.0, y: 5.0, z: -5.4, w: 1.9, h: 0.42, text: "53 YEARS", bg: GOLD, col: INK, hold: true });
            S.pop("label", tSales - 2, 70, { x: 7.8, y: 0.75, z: -5.4, w: 0.9, h: 0.26, text: "SALES", bg: INK, col: CREAM, hold: true });
            S.pop("label", tProfits - 2, 50, { x: 8.8, y: 0.75, z: -5.6, w: 0.9, h: 0.26, text: "PROFITS", bg: INK, col: CREAM, hold: true });
            S.pop("label", tDivs - 2, 30, { x: 9.8, y: 0.75, z: -5.9, w: 1.0, h: 0.26, text: "DIVIDENDS", bg: INK, col: CREAM, hold: true }); } },
        // 10 · all grow faster: low on the track, the silver car blasts past the lumbering oil truck
        { set: "race", word: [4, "grow"], lead: 2, trans: "whip", dir: 1, light: "desert", cam: CAM.fit([0, 1.0, -2], { w: 6.0, a0: 24, a1: 12, elev: 3, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, tFaster4 - 20, tFaster4 + 12); race(f, { fz: E.lerp(-12, 6, E.easeIn(k)), tz: E.lerp(-3, -1, k), fwob: 0.01 });
            S.fx("speed", { x: -1.8, y: 0.9, z: E.lerp(-12, 5, E.easeIn(k)) - 1.5, w: 2.0, h: 0.9 }); S.pop("impact", tFaster4, 20, { x: -1.4, y: 2.4, z: 0.5, w: 1.3, h: 0.5, text: "FASTER!" }); S.kick(tFaster4, 0.06); } },
        // 11 · In two thousand three: flash (time jump) to the lane at dusk, grey-haired you and Walt at the mailboxes
        { set: "lane", word: [5, "In"], trans: "flash", light: "dusk", cam: CAM.fit([0, 1.5, -0.5], { w: 5.0, a0: -6, a1: 3, elev: 5, push: 0.1 }),
          act: (S, u, f) => { lane(f); const has = f >= tCompare; S.actor("youOld", { x: -1.6, z: -0.5, expr: "neutral", prop: has ? "paper" : "hold", look: 0.3 });
            S.actor("waltOld", { x: 1.6, z: -0.5, expr: "neutral", prop: has ? "paper" : "hold", look: -0.3 });
            S.pop("label", tTwo5 - 2, 50, { x: 0, y: 2.7, z: -0.6, w: 0.9, h: 0.38, text: "2003", bg: GOLD, col: INK, hold: true }); } },
        // 12 · with every dividend reinvested: insert on the porch jar, coins drop in one by one
        { set: "lane", word: [5, "every"], lead: 2, light: "dusk", steady: true, coc: 12, cam: CAM.fit([-0.2, 1.05, -0.6], { w: 1.2, a0: -6, a1: 4, elev: 10, push: 0.1 }),
          act: (S, u, f) => { const n = 2 + 12 * E.clamp(E.prog(f, tEvery5 - 2, tReinv + 14)); lane(f, { jar: n });
            for (let i = 0; i < 4; i++) S.pop("coin", tEvery5 + i * 9, 10, { x: -0.2, y: 1.55 - 0.0, z: -0.55, w: 0.16, h: 0.16, rise: -0.4 });
            S.pop("label", tReinv - 4, 28, { x: -0.2, y: 1.78, z: -0.5, w: 0.9, h: 0.2, text: "REINVESTED", bg: GREEN, col: CREAM, hold: true }); } },
        // 13 · Walt has one point two six million: Walt beside his statement, the number climbs
        { set: "lane", word: [6, "Walt"], trans: "whip", dir: 1, light: "dusk", cam: CAM.fit([2.1, 1.5, -0.4], { w: 2.6, a0: -10, a1: -4, elev: 3, push: 0.1 }),
          act: (S, u, f) => { const k = E.easeOut(E.prog(f, tWalt6 + 6, tMillion1)); lane(f, { stW: E.lerp(1000, 1260000, k), stWtag: f >= tMillion1 ? "x 1,260" : undefined });
            S.actor("waltOld", { x: 1.45, z: -0.3, expr: f > tMillion1 ? "laugh" : "smile", prop: "up", look: 0.3 }); S.pop("dollar", tMillion1, 20, { x: 1.2, y: 2.3, z: -0.2, w: 0.5, h: 0.5 }); S.kick(tMillion1, 0.05); } },
        // 14 · You, under one million: your statement stops at $961,000, you sweat
        { set: "lane", word: [6, "You,"], lead: 2, light: "dusk", cam: CAM.fit([-2.1, 1.5, -0.4], { w: 2.6, a0: 10, a1: 4, elev: 3, push: 0.1 }),
          act: (S, u, f) => { const k = E.easeOut(E.prog(f, tYou6, tMillion2 - 4)); lane(f, { stY: E.lerp(1000, 961000, k), stYtag: f >= tMillion2 ? "UNDER $1M" : undefined });
            S.actor("youOld", { x: -1.45, z: -0.3, expr: f > tMillion2 ? "shock" : "nervous", prop: "fists", look: -0.3 }); S.pop("sweat", tMillion2, 20, { x: -1.35, y: 1.85, z: -0.1, w: 0.18, h: 0.24 }); } },
        // 15 · How did the boring company win?: whip to the finish line at sunset, the oil truck noses over the line first
        { set: "race", word: [7, "How"], trans: "whip", dir: -1, light: "sunset", cam: CAM.fit([0, 1.4, 0.5], { w: 6.0, a0: 30, a1: 22, elev: 5, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, tHow, tWin); race(f, { fx: -1.8, fz: E.lerp(-4, -1.2, k), tx: 1.8, tz: E.lerp(-2, 0.8, k) });
            S.pop("confetti", tWin - 4, 30, { x: 1.8, y: 2.6, z: 0.6, w: 2.0, h: 1.2 }); S.pop("question", tWin, 24, { x: -1.0, y: 2.8, z: 0.6, w: 0.45, h: 0.6 });
            S.pop("label", tBoring - 2, 40, { x: 1.8, y: 3.1, z: 1.2, w: 1.1, h: 0.34, text: "BORING", bg: OIL, col: CREAM, hold: true }); } },
        // 16 · You see, a fixed grocery budget: whip to the farm egg stand, you with a basket and a bill
        { set: "eggs", word: [8, "You"], trans: "whip", dir: 1, light: "spring", cam: CAM.fit([0.4, 1.4, 0.2], { w: 3.6, a0: -14, a1: -6, elev: 5, push: 0.1 }),
          act: (S, u, f) => { eggs(f, { basket: [-0.55, 0.0, 0.75], n: 0 }); S.actor("farmer", { x: 0.3, z: -1.35, expr: "smile", look: 0.2 }); S.actor("you", { x: -0.9, z: 0.6, expr: "neutral", prop: "hold", look: 0.3 });
            S.pop("label", tBudget - 4, 36, { x: -0.9, y: 2.45, z: 0.6, w: 1.4, h: 0.36, text: "$10 BUDGET", bg: GREEN, col: CREAM, hold: true }); } },
        // 17 · half-price eggs: insert, the price sign flips to HALF PRICE!
        { set: "eggs", word: [8, "half-price"], lead: 2, light: "spring", steady: true, coc: 12, cam: CAM.fit([1.9, 1.95, -0.4], { w: 1.75, a0: -6, a1: 2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { eggs(f, { half: f >= tHalf + 4 }); S.pop("burst", tHalf + 4, 14, { x: 1.9, y: 1.95, z: -0.3, w: 1.0, h: 0.8 }); S.kick(tHalf + 4, 0.05); } },
        // 18 · means twice the eggs: the basket overflows, you grin, 2x pops
        { set: "eggs", word: [8, "means"], lead: 2, light: "spring", coc: 10, cam: CAM.fit([-0.6, 1.0, 0.7], { w: 2.0, a0: 16, a1: 8, elev: 12, push: 0.12 }),
          act: (S, u, f) => { const n = stack(E.prog(f, tTwice - 4, tEggs2 + 10), 6, 18); eggs(f, { half: true, basket: [-0.55, 0.0, 0.85], n }); S.actor("you", { x: -1.0, z: 0.45, expr: f > tTwice ? "laugh" : "grin", prop: "hold", look: 0.3 });
            S.pop("impact", tTwice + 4, 26, { x: -0.2, y: 1.6, z: 0.9, w: 0.9, h: 0.45, text: "2x EGGS" }); } },
        // 19 · You paid about twenty-seven times earnings: push-through into the teal share shop, your machine says 27x
        { set: "shop", word: [9, "You"], trans: "zoom", light: K.backdrop(TEAL, { hemi: 1.5 }), cam: CAM.fit([-1.9, 1.5, -0.4], { w: 3.4, a0: -10, a1: -2, elev: 5, push: 0.1 }),
          act: (S, u, f) => { shop(f, { peY: f >= tTwentySeven + 4 ? "27x" : undefined, nY: 1, nW: 1 }); S.actor("you", { x: -2.55, z: 0.4, expr: "nervous", prop: "point", look: 0.5 });
            S.pop("ring", tTwentySeven + 6, 16, { x: -1.5, y: 1.35, z: -0.6, w: 1.0, h: 0.6 }); S.pop("sweat", tTwentySeven + 12, 16, { x: -1.65, y: 1.85, z: 0.6, w: 0.16, h: 0.22 }); } },
        // 20 · Walt paid about thirteen: across at the oil machine, 13x
        { set: "shop", word: [9, "Walt"], trans: "whip", dir: 1, light: K.backdrop(TEAL, { hemi: 1.5 }), cam: CAM.fit([1.9, 1.5, -0.4], { w: 3.4, a0: 10, a1: 2, elev: 5, push: 0.1 }),
          act: (S, u, f) => { shop(f, { peY: "27x", peW: f >= tThirteen + 2 ? "13x" : undefined, nY: 1, nW: 1 }); S.actor("walt", { x: 2.55, z: 0.4, expr: f > tThirteen ? "grin" : "neutral", prop: "point", look: -0.3 });
            S.pop("ring", tThirteen + 4, 16, { x: 1.5, y: 1.35, z: -0.6, w: 1.0, h: 0.6 }); } },
        // 21 · his dividends paid over five percent a year: a big coin drops out of Walt's machine into his hands
        { set: "shop", word: [10, "So"], lead: 2, light: K.backdrop(TEAL, { hemi: 1.5 }), coc: 10, cam: CAM.fit([2.0, 1.35, 0.0], { w: 2.4, a0: 14, a1: 6, elev: 6, push: 0.12 }),
          act: (S, u, f) => { shop(f, { peY: "27x", peW: "13x", nY: 1, nW: 1 }); S.actor("walt", { x: 2.5, z: 0.5, expr: f > tFive ? "laugh" : "smile", prop: "hold", look: -0.2 });
            S.pop("coin", tFive - 2, 40, { x: 1.8, y: 1.2, z: 0.75, w: 0.5, h: 0.5, hold: true }); S.pop("label", tFive, 36, { x: 2.5, y: 2.45, z: 0.5, w: 1.1, h: 0.42, text: "5%", bg: GREEN, col: CREAM, hold: true }); } },
        // 22 · Yours, about two: a tiny coin plinks out of your machine
        { set: "shop", word: [10, "Yours,"], lead: 2, light: K.backdrop(TEAL, { hemi: 1.5 }), coc: 10, cam: CAM.fit([-2.0, 1.35, 0.0], { w: 2.4, a0: -14, a1: -6, elev: 6, push: 0.12 }),
          act: (S, u, f) => { shop(f, { peY: "27x", peW: "13x", nY: 1, nW: 1 }); S.actor("you", { x: -2.5, z: 0.5, expr: f > tTwo10 ? "dazed" : "neutral", prop: "hold", look: 0.2 });
            S.pop("coin", tTwo10 - 2, 30, { x: -1.8, y: 1.2, z: 0.75, w: 0.18, h: 0.18, hold: true }); S.pop("label", tTwo10, 30, { x: -2.5, y: 2.45, z: 0.5, w: 1.1, h: 0.42, text: "2%", bg: "#3a4a6a", col: CREAM, hold: true }); } },
        // 23 · Every dividend bought Walt cheap shares, which paid more dividends: wide, certificates stream out, his pile climbs
        { set: "shop", word: [11, "Every"], trans: "dissolve", light: K.backdrop(TEAL, { hemi: 1.5 }), cam: CAM.fit([0.6, 1.9, -0.4], { w: 6.0, a0: 6, a1: -4, e0: 4, e1: 10, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, tEvery11, tDivs11 + 20), nW = stack(k, 2, 26); shop(f, { peY: "27x", peW: "13x", nY: 2, nW, fly: k });
            S.actor("walt", { x: 2.4, z: 0.6, expr: "laugh", prop: "up", look: 0.3 }); S.actor("you", { x: -2.4, z: 0.6, expr: "nervous", look: 0.5 });
            for (const t of [tBought, tCheap, tMore11]) S.pop("coin", t, 14, { x: 2.9, y: 1.4 + 0.3 * k, z: 0.0, w: 0.25, h: 0.25, rise: 0.4 });
            S.pop("label", tCheap - 2, 30, { x: 3.4, y: 0.55 + 0.11 * nW + 0.5, z: -0.4, w: 1.1, h: 0.3, text: "CHEAP SHARES", bg: GOLD, col: INK, hold: true });
            S.pop("arrow", tMore11, 22, { x: 4.0, y: 2.0, z: -0.2, w: 0.4, h: 0.6, dir: "up" }); } },
        // 24 · Your company grew faster (twist): you polish a little FASTER trophy beside your tiny pile, slow push with roll
        { set: "shop", word: [12, "Your"], lead: 2, light: K.backdrop("#1a4a5a", { hemi: 1.2 }), coc: 11, cam: CAM.fit([-2.2, 1.15, 0.3], { w: 2.3, a0: -18, a1: -8, elev: 8, push: 0.16, roll: -3 }),
          act: (S, u, f) => { shop(f, { peY: "27x", peW: "13x", nY: 3, nW: 30, trophy: true }); S.actor("you", { x: -2.6, z: 0.35, expr: "smile_closed", prop: "hold", look: -0.4 });
            S.pop("label", tFaster12 - 2, 40, { x: -2.0, y: 0.95, z: 0.75, w: 0.8, h: 0.22, text: "FASTER", bg: GOLD, col: INK, hold: true }); S.pop("sparks", tGrew, 14, { x: -2.0, y: 0.6, z: 0.7, w: 0.4, h: 0.3 }); } },
        // 25 · Walt just owned more of his: wide, Walt's towering pile topples over onto you on "his." — avalanche of shares
        { set: "shop", word: [13, "Walt"], lead: 2, light: K.backdrop(TEAL, { hemi: 1.5 }), cam: CAM.fit([0.3, 2.0, -0.2], { w: 6.4, a0: 4, a1: -2, elev: 8, push: 0.08 }),
          act: (S, u, f) => { const tp = E.easeIn(E.prog(f, tHis - 10, tHis)); shop(f, { peY: "27x", peW: "13x", nY: 3, nW: stack(E.prog(f, tWalt13, tMore13 + 6), 32, 44), topple: tp, trophy: true });
            const hit = f >= tHis; S.actor("walt", { x: 2.5, z: 0.7, expr: hit ? "laugh" : "grin", prop: "point", look: -0.4 });
            S.actor("you", hit ? { x: -1.9, z: 0.6, mode: "fall", expr: "dazed", look: 0 } : { x: -1.9, z: 0.6, expr: "shock", prop: "up", look: 0.4 });
            S.kick(tHis, 0.24); S.pop("impact", tHis, 30, { x: 0.2, y: 3.0, z: 0.6, w: 2.4, h: 0.9, text: "SHARES!" }); S.pop("burst", tHis, 22, { x: -1.0, y: 0.8, z: 0.4, w: 2.4, h: 1.2 }); S.pop("stars", tHis + 3, 26, { x: -1.9, y: 0.5, z: 0.9, w: 0.9, h: 0.5 }); } },
        // 26 · Follow…: calm golden lane, you low in frame, smiling, pointing up at the card
        { set: "lane", word: [14, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([-1.6, 1.75, -0.1], { w: 2.6, a0: -6, a1: -8, elev: 2, push: 0.03 }),
          act: (S, u, f) => { lane(f); S.actor("you", { x: -1.6, z: 0.0, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
