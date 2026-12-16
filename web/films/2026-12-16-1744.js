// "The Holes That Never Came Back" — Abraham Wald and survivorship bias (general-interest test, lands on stock funds).
// Documented (CNA reprint of Wald's memoranda "A Method of Estimating Plane Vulnerability Based on Damage of Survivors";
// AMS Feature Column "The Legend of Abraham Wald"; Wikipedia "Abraham Wald"): Wald was in the Statistical Research Group
// at Columbia in WWII and estimated where planes are vulnerable using only the hits on planes that returned. The officer
// scene is the popular telling, framed in the narration as "as the story goes".
// Funds (SPIVA US Year-End 2020: nearly 70% of domestic equity funds merged or liquidated over 20 years; Morningstar US
// Active/Passive Barometer 2025: 20-year survivorship 36.3% large blend / 34.6% large growth; S&P Persistence Scorecard
// 2025: the bottom quartile is merged or liquidated most often).
// Invented for illustration: Captain Buck, the mechanic, the runners, the bombers' look, every sign, prop and fund name.
// Worlds: a WWII airfield at sunset (bomber limping in on frame 0) and at golden hour; a hangar with a bullet-hole tally
// board; the Statistical Research Group office in New York; a navy night-sky stage with model bombers (metaphor,
// push-through); a sunny marathon finish line (analogy); a fund portrait gallery where two in three frames vanish.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#c8383a", GREEN = "#2f8a52", NAVY = "#1c2a52", OLIVE = "#5f6b3a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;

  // ---- a cartoon four-engine bomber, nose toward +z, wheels at y=0 ----
  const bomber = (B, x, y, z, ry, s, o = {}) => {
    const col = o.col ?? OLIVE, g = B.dyn(B.grp(x, y, z, ry, s));
    const L = 6.2; B.cyl(0.5, 0.36, L, col, 0, 1.7 - L / 2, 0, { in: g, rx: Math.PI / 2, seg: 18 }); // fuselage centred at y 1.7
    B.ball(0.5, "glass:#9ec8e0", 0, 1.7, L / 2, { in: g, sz: 1.3 });
    B.ball(0.3, "glass:#9ec8e0", 0, 2.15, 1.9, { in: g, sy: 0.6, sz: 1.4 });
    B.box(9.6, 0.14, 1.5, col, 0, 1.62, 0.5, { in: g });
    B.box(3.4, 0.1, 0.9, col, 0, 1.75, -2.75, { in: g }); B.box(0.12, 1.4, 1.1, col, 0, 1.75, -2.85, { in: g });
    const props = [], engines = [];
    for (const ex of [-3.1, -1.6, 1.6, 3.1]) {
      engines.push(B.cyl(0.3, 0.26, 1.3, o.engine ?? "#4a5430", ex, 1.55 - 0.65, 1.35, { in: g, rx: Math.PI / 2, seg: 14 }));
      const pr = B.dyn(B.grp(ex, 1.55, 2.04, 0, 1, g)); B.box(0.9, 0.08, 0.03, "#2a2a2a", 0, -0.04, 0, { in: pr }); B.box(0.08, 0.9, 0.03, "#2a2a2a", 0, -0.45, 0, { in: pr }); B.ball(0.08, "#c9a44a", 0, 0, 0.03, { in: pr }); props.push(pr);
    }
    for (const wx of [-1.6, 1.6]) { B.cyl(0.05, 0.05, 1.0, "#3a3a3a", wx, 0.45, 1.0, { in: g }); B.cyl(0.32, 0.32, 0.22, "#222", wx, 0.32 - 0.11, 1.0, { in: g, rz: Math.PI / 2 }); }
    // bullet holes: on the wings and the body, none on the engines
    const holes = B.dyn(B.grp(0, 0, 0, 0, 1, g));
    if (o.holes !== false) {
      const spots = [[-4.2, 0.2], [-3.7, 0.8], [-2.4, 0.0], [-2.2, 0.9], [-0.9, 0.4], [0.9, 0.7], [2.3, 0.1], [2.5, 1.0], [3.8, 0.5], [4.3, 0.0], [-3.0, 0.3], [3.3, 0.9]];
      for (const [hx, hz] of spots) B.ball(0.09, "#15120e", hx, 1.77, hz, { in: holes, sy: 0.25 });
      for (const [hz, hy, sd] of [[-1.5, 1.9, 1], [-0.6, 2.1, -1], [0.8, 1.6, 1], [-2.1, 1.7, -1], [1.4, 2.0, -1], [-1.0, 1.45, 1]]) B.ball(0.09, "#15120e", sd * 0.47, hy, hz, { in: holes, sx: 0.3 });
    }
    return { g, props, engines, holes };
  };
  const spin = (P, f, k = 0.9) => P.props.forEach((p, i) => { p.rotation.z = f * k + i; });

  // ---- painters ----
  const tallyPaint = (c, w, h, q) => { c.fillStyle = "#24402f"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#f2efe4"; c.font = font(h, 0.1); c.fillText(q.title ?? "BULLET HOLES · RETURNING PLANES", w / 2, h * 0.1);
    const rows = [["WINGS", q.a ?? 0], ["BODY", q.b ?? 0], ["ENGINES", q.c ?? 0]];
    rows.forEach(([lab, n], i) => { const y = h * (0.32 + i * 0.25); c.textAlign = "left"; c.font = font(h, 0.1); c.fillStyle = i === 2 && q.hot ? GOLD : "#f2efe4"; c.fillText(lab, w * 0.05, y);
      c.strokeStyle = "#f2efe4"; c.lineWidth = 9; for (let k = 0; k < n; k++) { const gx = w * 0.42 + Math.floor(k / 5) * w * 0.12 + (k % 5) * w * 0.022; if (k % 5 === 4) { c.beginPath(); c.moveTo(gx - w * 0.095, y + h * 0.06); c.lineTo(gx + w * 0.01, y - h * 0.06); c.stroke(); } else { c.beginPath(); c.moveTo(gx, y - h * 0.07); c.lineTo(gx, y + h * 0.07); c.stroke(); } } });
    if (q.hot) { c.strokeStyle = GOLD; c.lineWidth = 12; c.beginPath(); c.ellipse(w * 0.55, h * 0.82, w * 0.44, h * 0.1, 0, 0, 7); c.stroke(); }
    if (q.note) { c.textAlign = "center"; c.fillStyle = GOLD; c.font = font(h, 0.085); c.fillText(q.note, w * 0.64, h * 0.94); } };
  const srgPaint = (c, w, h, q) => { c.fillStyle = "#2a3a34"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#f2efe4"; c.strokeStyle = "#f2efe4"; c.lineWidth = 7;
    c.font = font(h, 0.12, true); c.fillText("PLANES THAT RETURNED", w / 2, h * 0.16);
    c.font = font(h, 0.1, true); c.fillText("hits:  0   1   2   3 …", w / 2, h * 0.42); c.fillText("P(down | hit) = ?", w / 2, h * 0.64);
    if (q.q) { c.fillStyle = GOLD; c.font = font(h, 0.13); c.fillText("…AND THE OTHERS?", w / 2, h * 0.87); } };
  const FUNDS = [["TOPHAT GROWTH", 0], ["LUCKY OAK", 1], ["IRON PIGGY", 0], ["BLUE KITE", 0], ["MOONBEAM", 1], ["GOLD GOOSE", 0], ["WINDMILL", 1], ["ROCKET 2006", 0], ["TORTOISE", 0]];
  const fundPaint = (c, w, h, q) => { c.fillStyle = "#fbf6e8"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = font(h, 0.12); c.fillText(q.name ?? "", w / 2, h * 0.14);
    const up = !!q.up; c.strokeStyle = up ? GREEN : RED; c.lineWidth = 16; c.beginPath();
    const pts = up ? [[0.1, 0.8], [0.3, 0.68], [0.45, 0.72], [0.65, 0.5], [0.9, 0.32]] : [[0.1, 0.36], [0.3, 0.5], [0.45, 0.44], [0.65, 0.7], [0.9, 0.84]];
    pts.forEach(([px, py], i) => (i ? c.lineTo(px * w, py * h) : c.moveTo(px * w, py * h))); c.stroke();
    c.fillStyle = up ? GREEN : RED; c.font = font(h, 0.13); c.fillText(up ? "▲" : "▼", w * 0.88, h * 0.14 + 4); };
  const gallerySign = (c, w, h, q) => { c.fillStyle = q.now ? GREEN : NAVY; c.fillRect(0, 0, w, h); c.strokeStyle = GOLD; c.lineWidth = 14; c.strokeRect(7, 7, w - 14, h - 14); ctr(c); c.fillStyle = CREAM; c.font = font(h, 0.48); c.fillText(q.now ? "STOCK FUNDS · TODAY" : "STOCK FUNDS · 20 YEARS AGO", w / 2, h * 0.54); };

  return {
    cast: {
      buck: { jacket: "#6a6a3a", pants: "#8a7a5a", boots: "#3a2418", hat: "cap", cap: "#5a5a32", capColor: "#5a5a32", skin: "#f2c8a0", buttons: "#c9a44a", pins: true },
      wald: { jacket: "#2e3442", pants: "#2e3442", boots: "#1a1414", hat: "hair", hair: "#2a1e18", skin: "#eec4a0", buttons: "#9aa3ad" },
      mech: { jacket: "#3f5a7a", pants: "#3f5a7a", boots: "#2a1a14", hat: "cap", cap: "#c8383a", capColor: "#c8383a", skin: "#c98a5c" },
      run1: { jacket: "#e2453c", pants: "#2a2d38", boots: "#f4f1ea", hat: "hair", hair: "#2a1a14", skin: "#c88a5a" },
      run2: { jacket: "#3f8fe0", pants: "#2a2d38", boots: "#f4f1ea", hat: "hair", hair: "#c8783a", skin: "#f5c9a0" },
      run3: { jacket: "#f2c14e", pants: "#2a2d38", boots: "#f4f1ea", hat: "cap", cap: "#4fd18b", capColor: "#4fd18b", skin: "#9a6a4a" },
    },
    sets: {
      // WWII airfield: runway, control tower, a curved hangar, windsock, parked bombers
      airfield: (B) => {
        B.set.landscape({ kind: "meadow", count: 0, seed: 17, hills: true }); for (let i = 0; i < 10; i++) B.prop.tree({ x: (i % 2 ? 1 : -1) * (24 + E.hash(i) * 20), z: -30 - E.hash(i + 5) * 40, kind: "oak", ry: i });
        B.box(14, 0.04, 300, "asphalt", 0, 0, -100, { cast: false });
        for (let i = 0; i < 30; i++) B.box(0.35, 0.05, 3, "#f4efe2", 0, 0, 20 - i * 9, { cast: false });
        const tw = B.grp(-14, 0, -18, 0.3, 1); B.box(4, 6, 4, "plaster:#e8e2d0", 0, 0, 0, { in: tw }); B.box(4.6, 1.6, 4.6, "glass:#9ec8e0:lit", 0, 6, 0, { in: tw }); B.box(5, 0.3, 5, "#3a3a40", 0, 7.6, 0, { in: tw });
        B.plate(3.6, 0.7, B.textTex("CONTROL", "#3a3a40", CREAM, 900, 180), 0, 4.8, 2.03, { in: tw, d: 0.02 });
        const hg = B.grp(16, 0, -26, -0.35, 1); const arch = B.cyl(7, 7, 18, "metal:#8a9098", 0, -9, 0, { in: hg, rx: Math.PI / 2, seg: 24 }); arch.position.y = 0;
        B.box(9, 6.5, 0.2, "#2a2d36", 0, 0, 9.05, { in: hg });
        const ws = B.grp(9, 0, -4, 0, 1); B.cyl(0.08, 0.08, 5, "#8a8a8a", 0, 0, 0, { in: ws }); H.sock = B.dyn(B.cone(0.35, 1.6, "stripes:#ff7a2a:#f4efe2", 0, 4.6, 0.8, { in: ws }));
        H.sock.rotation.x = Math.PI / 2;
        H.plane = bomber(B, 0, 0, -40, 0, 1);
        H.parked = [bomber(B, -11, 0, -8, 0.5, 1), bomber(B, 11, 0, -12, -0.5, 1, { holes: false })];
        B.lamp(0, 6, 6, "#ffd8a0", 0.6, 30);
      },
      // hangar: the bomber up close, the tally board, a workbench, armor plates
      hangar: (B) => {
        B.set.room({ style: "factory", wall: "metal:#6a7078", floor: "concrete:#a8a49c", w: 16, d: 12, h: 7.5, door: false });
        H.hplane = bomber(B, 0, 0, -1.6, 0, 1);
        H.tally = live(B, 3.6, 2.0, -5.2, 2.8, -5.85, tallyPaint, { frame: "#6a4a30" });
        B.plate(4.2, 0.6, B.textTex("HANGAR 3", "#c8383a", CREAM, 900, 130), 3.6, 5.6, -5.85, { d: 0.03 });
        B.prop.counter({ x: 5.6, z: -4.8, w: 3.0, h: 1.0, col: "metal:#5a5e66", top: "#3a3a40" });
        H.armorW = []; for (const ax of [-3.4, -2.3, 2.3, 3.4]) { const a = B.dyn(B.box(0.9, 0.08, 1.1, "metal:#9aa0a8", ax, 1.77, -1.1)); H.armorW.push(a); }
        H.armorE = []; for (const ax of [-3.1, -1.6, 1.6, 3.1]) { const a = B.dyn(B.box(0.75, 0.62, 1.0, "metal:#9aa0a8", ax, 1.25, -0.25)); H.armorE.push(a); }
        H.stack = B.dyn(B.box(1.0, 0.5, 1.2, "metal:#9aa0a8", 5.6, 1.0, -4.8));
        for (let i = 0; i < 4; i++) B.prop.lamp({ kind: "hang", x: -5 + i * 3.4, y: 7.5, z: -1.0, col: "#3a4a3a", cord: 1.4, intensity: 3.2 });
        B.lamp(0, 5, 3, "#fff0d0", 0.9, 20);
      },
      // Statistical Research Group office, New York: desks, calculators, a blackboard of returning-plane hits
      srg: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#8a7a4a", floor: "floor:#7a5232", w: 10, d: 8, h: 4.2, windows: [3.4], door: false });
        H.srg = live(B, 3.4, 1.7, -0.6, 2.5, -3.92, srgPaint, { frame: "#5a3a24" });
        B.plate(4.6, 0.42, B.textTex("STATISTICAL RESEARCH GROUP · NEW YORK", NAVY, CREAM, 1600, 150), -0.4, 3.75, -3.9, { d: 0.03 });
        B.prop.desk({ x: 0.6, z: -1.6, w: 2.0 }); B.prop.lamp({ kind: "desk", x: 1.3, y: 0.78, z: -1.7, intensity: 4 });
        const calc = B.grp(-0.1, 0.78, -1.6, 0.2, 1); B.box(0.5, 0.18, 0.4, "#3a3a42", 0, 0, 0, { in: calc }); B.box(0.46, 0.04, 0.2, "#c9c4b4", 0, 0.18, 0.05, { in: calc });
        B.box(0.5, 0.03, 0.36, "#fbf8ee", 0.6, 0.79, -1.5);
        B.prop.desk({ x: -3.0, z: -0.6, w: 1.6 }); B.prop.shelf({ x: 4.0, z: -3.3, w: 1.2, h: 2.2 }); B.prop.plant({ x: -4.2, z: -3.2 });
        for (let i = 0; i < 2; i++) B.prop.lamp({ kind: "hang", x: -2 + i * 4, y: 4.2, z: -0.8, col: "#2f5f3a", cord: 0.7, intensity: 2.6 });
        B.lamp(0, 3.6, 2.4, "#ffe8c8", 0.8, 16);
      },
      // navy night-sky stage: model bombers on poles, the ones that never came back
      sky: (B) => {
        B.set.stage({ floor: "#1a2446", back: "#13204a" });
        for (let i = 0; i < 40; i++) B.ball(0.05, "#fff6d0", -12 + E.hash(i) * 24, 3 + E.hash(i + 9) * 12, -10 - E.hash(i + 4) * 3, { cast: false });
        H.models = [];
        const spots = [[-2.2, 2.6, -1.4], [0, 3.3, -2.2], [2.2, 2.6, -1.4], [-1.2, 1.7, -0.2], [1.2, 1.7, -0.2]];
        spots.forEach(([x, y, z], i) => { const lost = i === 1 || i === 3; const m = bomber(B, x, y - 0.6, z, 0, 0.34, { col: lost ? "#c8d8f0" : OLIVE, engine: lost ? "#9ab0d0" : "#4a5430", holes: !lost });
          B.cyl(0.04, 0.04, y - 0.05, "#8a8f96", x, 0, z, {}); H.models.push({ m, lost, x, y, z }); });
        H.ghost = bomber(B, 0, 1.2, 1.0, 0, 0.5, { col: "#c8d8f0", engine: "#e2453c", holes: false });
        B.lamp(0, 6, 4, "#a9bfff", 1.0, 20);
      },
      // marathon finish line on a sunny brick street
      finish: (B) => {
        B.set.street({ style: ["brick", "shop"], seed: 21, signs: ["BAKERY", "", "CAFE", ""], end: false });
        for (const sx of [-3.6, 3.6]) B.box(0.18, 4.2, 0.18, "#e8e2d0", sx, 0, -3);
        H.banner = B.plate(7.4, 0.9, B.textTex("FINISH", "#e2453c", CREAM, 1400, 170), 0, 3.9, -3, { d: 0.05 });
        B.box(7.2, 0.03, 0.4, "#f4efe2", 0, 0, -3, { cast: false });
        for (let i = 0; i < 6; i++) B.prop.fence({ x: (i % 2 ? 1 : -1) * 3.9, z: -1 - Math.floor(i / 2) * 3, len: 2.6, ry: Math.PI / 2, col: "#3f8fe0" });
        B.lamp(0, 5, 4, "#fff0d0", 0.5, 20);
      },
      // fund portrait gallery: nine framed funds, two in three vanish
      gallery: (B) => {
        B.set.room({ style: "modern", wall: "plaster:#6a2f3f", floor: "tiles:#e8e2d4:#3a2a30", w: 10, d: 8, h: 4.6, door: false });
        H.gsign = live(B, 5.4, 0.55, 0, 4.0, -3.9, gallerySign, { frame: GOLD });
        H.cards = FUNDS.map(([name, up], i) => { const cx = -2.4 + (i % 3) * 2.4, cy = 3.05 - Math.floor(i / 3) * 1.05;
          const card = live(B, 1.7, 0.85, cx, cy, -3.9, fundPaint, { frame: "#b08a3a", init: { name, up } }); return { card, up, cx, cy }; });
        B.prop.bench({ x: 0, z: 0.6 }); B.prop.rug({ x: 0, z: 0.2, w: 4, d: 2.4, col: "#2f3a5a" });
        for (let i = 0; i < 3; i++) B.prop.lamp({ kind: "hang", x: -2.4 + i * 2.4, y: 4.6, z: -2.6, col: GOLD, cord: 0.5, intensity: 2.6 });
        B.lamp(0, 3.6, 2.4, "#ffe8c8", 0.8, 16);
      },
    },
    shots: (() => {
      const tLucky = W(0, "lucky"), tBullet = W(0, "bullet"), tOnes = W(0, "ones."),
        tWorld = W(1, "World"), tStory = W(1, "story"),
        tBombers = W(2, "Bombers"), tYoure2 = W(2, "you're"), tHoles2 = W(2, "holes."),
        tWings = W(3, "Wings"), tBody = W(3, "body,"), tRiddled = W(3, "riddled."), tAlmost = W(3, "Almost"), tEngines3 = W(3, "engines."),
        tSo4 = W(4, "So"), tBolt = W(4, "bolt"), tArmor4 = W(4, "armor"), tAre4 = W(4, "are."),
        tThen5 = W(5, "Then"), tAbraham = W(5, "Abraham"), tAsks = W(5, "asks"), tQuestion5 = W(5, "question."),
        tWhere6 = W(6, "Where"), tPlanes6 = W(6, "planes"), tNever6 = W(6, "never"), tBack6 = W(6, "back?"),
        tYou7 = W(7, "You"), tMarathon = W(7, "marathon"), tFinish = W(7, "finish"), tLine = W(7, "line."),
        tEveryone = W(8, "Everyone"), tMade8 = W(8, "made"),
        tA9 = W(9, "A"), tHit9 = W(9, "hit"), tEngine9 = W(9, "engine"), tNever9 = W(9, "never"), tCounted = W(9, "counted."),
        tSo10 = W(10, "So"), tArmor10 = W(10, "armor"), tArent = W(10, "aren't."),
        tNow = W(11, "Now"), tList11 = W(11, "list"), tFunds11 = W(11, "funds."),
        tAbout = W(12, "About"), tTwo = W(12, "two"), tTwenty = W(12, "twenty"), tGone = W(12, "gone."),
        tAnd13 = W(13, "And"), tWorst = W(13, "worst"), tVanish = W(13, "vanish."),
        tSo14 = W(14, "So"), tList14 = W(14, "list"), tPlanes14 = W(14, "planes"), tHome14 = W(14, "home."),
        tThe15 = W(15, "The"), tScare = W(15, "scare"), tNever15 = W(15, "never"), tBack15 = W(15, "back."),
        tWould = W(16, "Would");

      // ---- helpers ----
      const air = (f) => { spin(H.plane, f); H.parked.forEach((p) => spin(p, 0)); H.sock.rotation.z = 0.15 * Math.sin(f * 0.08); };
      const hangar = (f, o = {}) => { spin(H.hplane, o.spin ? f : 0, 0.5);
        H.tally.draw({ a: o.a ?? 0, b: o.b ?? 0, c: o.c ?? 0, hot: !!o.hot, note: o.note ?? "" });
        const kw = o.armorW ?? 0, ke = o.armorE ?? 0;
        H.armorW.forEach((a, i) => { a.visible = kw > i / 4; a.position.y = 1.77 + (kw > i / 4 ? 0 : 3); });
        H.armorE.forEach((a, i) => { const v = Math.max(0, Math.min(1, (ke - i * 0.12) / 0.4)); a.visible = v > 0; a.position.y = 1.25 + 2.2 * (1 - E.easeIn(v)); });
        H.stack.scale.y = Math.max(0.05, 1 - kw * 0.5 - ke * 0.4); };
      const sky = (f, o = {}) => { H.models.forEach(({ m, lost }, i) => { m.g.visible = !(lost && o.goneLost); spin(m, f, 0.8); m.g.position.y += 0.06 * Math.sin(f * 0.05 + i); });
        H.ghost.g.visible = !!o.ghost; spin(H.ghost, f, 0.8); };
      const gallery = (f, o = {}) => { H.gsign.draw({ now: !!o.now });
        H.cards.forEach(({ card, up }, i) => { const dies = !up; const tv = o.vanish ?? 1e9; const t0 = tv + [0, 4, 0, 8, 0, 3, 0, 11, 6][i];
          card.p.visible = !(dies && f >= t0 && o.vanish !== undefined); }); };

      return [
        // 0 · frame 0: a smoking bomber limps straight at the camera over the runway at sunset; hook title up top
        { set: "airfield", f: 0, light: "sunset", cam: CAM.keys([[0, { p: [2.2, 1.6, 16], t: [0, 3.2, -20], fov: 42 }], [1, { p: [1.6, 1.4, 14], t: [0, 2.6, -4], fov: 46 }]]),
          act: (S, u, f) => { air(f); const k = E.easeOut(E.prog(f, 0, tLucky)); H.plane.g.position.set(0, E.lerp(7, 0.6, k), E.lerp(-70, -6, k)); H.plane.g.rotation.z = 0.12 * Math.sin(f * 0.15);
            S.fx("smoke", { x: 1.6 * 0.95, y: H.plane.g.position.y + 1.6, z: H.plane.g.position.z + 1.0, w: 1.4, h: 1.4 }); S.sfx("whoosh", 1);
            S.pop("label", 0, 62, { x: 0, y: 6.3, z: 2, w: 4.6, h: 0.9, text: "THE LUCKY ONES?", bg: RED, col: CREAM, hold: true }); } },
        // 1 · were the lucky ones: insert on the riddled wing, sparks
        { set: "airfield", word: [0, "lucky"], lead: 2, light: "sunset", steady: true, coc: 11, cam: CAM.fit([-2.6, 1.7, -5.6], { w: 3.0, a0: -24, a1: -12, elev: 22, push: 0.1 }),
          act: (S, u, f) => { air(f); H.plane.g.position.set(0, 0, -6); S.pop("sparks", tLucky + 2, 18, { x: -2.6, y: 2.0, z: -5.4, w: 1.6, h: 0.6 }); S.kick(tOnes, 0.05); } },
        // 2 · World War Two, as the story goes: dissolve to a wide airfield, control tower, parked bombers
        { set: "airfield", word: [1, "World"], trans: "dissolve", light: "golden", cam: CAM.fit([-2, 3.0, -10], { w: 18, a0: -18, a1: -8, elev: 9, push: 0.06 }),
          act: (S, u, f) => { air(f); H.plane.g.position.set(4, 0, -2);
            S.pop("label", tWorld, 60, { x: -2, y: 7.6, z: -9, w: 6.0, h: 1.0, text: "WORLD WAR II", bg: NAVY, col: CREAM, hold: true });
            S.pop("label", tStory, 40, { x: -2, y: 6.3, z: -9, w: 6.0, h: 0.8, text: "AS THE STORY GOES…", bg: GOLD, col: INK, hold: true }); } },
        // 3 · Bombers limp home: the camera follows a bomber taxiing in, smoking
        { set: "airfield", word: [2, "Bombers"], trans: "whip", dir: 1, light: "golden", cam: CAM.keys([[0, { p: [7, 2.6, -14], t: [0, 1.8, -24], fov: 44 }], [1, { p: [7, 2.4, -2], t: [0, 1.8, -12], fov: 44 }]]),
          act: (S, u, f) => { air(f); const z = E.lerp(-24, -12, (f - S.a) / Math.max(1, tYoure2 - S.a)); H.plane.g.position.set(0, 0, z); H.plane.g.rotation.z = 0.04 * Math.sin(f * 0.3);
            S.fx("smoke", { x: -3.1, y: 2.0, z: z + 1.4, w: 1.2, h: 1.2 }); } },
        // 4 · and you're counting the holes: whip into the hangar, Captain Buck with a clipboard, the tally starts
        { set: "hangar", word: [2, "and"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([-2.4, 1.6, 0.6], { w: 4.6, a0: 14, a1: 6, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const n = Math.floor(E.prog(f, tYoure2, tHoles2 + 10) * 6); hangar(f, { a: n, b: Math.floor(n / 2) });
            S.actor("buck", { x: -2.6, z: 1.6, expr: "grin", prop: "paper", look: 0.5 });
            S.pop("label", tYoure2, 60, { x: -2.6, y: 2.55, z: 1.6, w: 1.6, h: 0.36, text: "CAPT. BUCK (YOU)", bg: OLIVE, col: CREAM, hold: true }); } },
        // 5 · Wings and body, riddled: insert on the wing holes, the tally board races
        { set: "hangar", word: [3, "Wings"], lead: 2, light: "interior", steady: true, coc: 11, cam: CAM.fit([-5.2, 2.8, -5.8], { w: 3.9, a0: 6, a1: 0, elev: 0, push: 0.06 }),
          act: (S, u, f) => { const k = E.prog(f, tWings, tRiddled + 6); hangar(f, { a: Math.floor(6 + k * 14), b: Math.floor(3 + k * 11) });
            S.pop("burst", tRiddled, 14, { x: -5.8, y: 3.3, z: -5.7, w: 1.2, h: 0.5 }); } },
        // 6 · Almost none on the engines: close on a clean engine, Buck leans in, puzzled
        { set: "hangar", word: [3, "Almost"], lead: 2, light: "interior", coc: 10, cam: CAM.fit([1.7, 1.5, 0.6], { w: 3.0, a0: 18, a1: 10, elev: 8, push: 0.1 }),
          act: (S, u, f) => { hangar(f, { a: 20, b: 14, c: 1 }); S.actor("buck", { x: 1.4, z: 1.6, expr: "nervous", prop: "chin", look: 0.6 });
            S.pop("label", tEngines3 - 4, 40, { x: 2.3, y: 2.45, z: -0.2, w: 1.5, h: 0.32, text: "ENGINES: CLEAN", bg: GREEN, col: CREAM, hold: true }); } },
        // 7 · So you bolt armor where the holes are: plates drop onto the wings, the mechanic hammers, Buck points
        { set: "hangar", word: [4, "So"], lead: 2, trans: "whip", dir: -1, light: "interior", cam: CAM.fit([-1.6, 1.9, 0.0], { w: 6.2, a0: -14, a1: -6, elev: 12, push: 0.08 }),
          act: (S, u, f) => { hangar(f, { a: 20, b: 14, c: 1, armorW: E.prog(f, tBolt - 4, tAre4) * 1.05 });
            S.actor("buck", { x: -3.6, z: 1.6, expr: "grin", prop: "point", look: 0.4 }); S.actor("mech", { x: -2.2, z: 0.6, expr: "smile", prop: ["shovel", (f * 0.15) % 1], look: -0.3 });
            S.say("Armor here!", tSo4 - 2, 40, { x: -3.4, y: 2.55, z: 1.6, w: 1.2, h: 0.46, tail: "right" }); S.kick(tBolt, 0.06); S.kick(tAre4, 0.06); } },
        // 8 · Then mathematician Abraham Wald: whip to the Statistical Research Group office, Wald at his desk
        { set: "srg", word: [5, "Then"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([-0.2, 1.4, -1.4], { w: 3.4, a0: -12, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.srg.draw({}); S.actor("wald", { x: -0.8, z: -0.9, expr: "neutral", prop: "chin", look: 0.3 });
            S.pop("label", tAbraham - 2, 60, { x: -0.8, y: 2.3, z: -0.9, w: 1.8, h: 0.36, text: "ABRAHAM WALD", bg: NAVY, col: CREAM, hold: true }); } },
        // 9 · asks one question: close, Wald raises a finger, a bulb pops; the board asks AND THE OTHERS?
        { set: "srg", word: [5, "asks"], lead: 2, light: "office", coc: 10, cam: CAM.fit([-0.6, 1.45, -0.9], { w: 2.0, a0: 10, a1: 4, elev: 3, push: 0.12 }),
          act: (S, u, f) => { H.srg.draw({ q: f >= tQuestion5 }); S.actor("wald", { x: -0.8, z: -0.9, expr: "smile", prop: "up", look: 0.1 });
            S.pop("bulb", tAsks, 34, { x: -0.05, y: 1.7, z: -0.6, w: 0.45, h: 0.55 }); } },
        // 10 · Where are the holes on the planes that never came back?: push-through into the night-sky stage, model bombers
        { set: "sky", word: [6, "Where"], trans: "zoom", light: K.backdrop("#13204a", { hemi: 1.4 }), cam: CAM.fit([0, 2.3, -1.2], { w: 6.4, a0: -8, a1: 4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { sky(f, { goneLost: f >= tNever6 }); S.pop("puff", tNever6, 18, { x: 0, y: 3.3, z: -2.0, w: 1.4, h: 0.8 }); S.pop("puff", tNever6 + 3, 18, { x: -1.2, y: 1.7, z: -0.2, w: 1.4, h: 0.8 });
            S.pop("question", tBack6 - 2, 40, { x: 0, y: 3.4, z: -1.9, w: 0.6, h: 0.8, hold: true }); S.pop("question", tBack6, 38, { x: -1.2, y: 1.8, z: -0.1, w: 0.5, h: 0.7, hold: true }); } },
        // 11 · You see, it's like judging a marathon: whip to the sunny finish line, runners cross
        { set: "finish", word: [7, "You"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0, 1.7, -2.4], { w: 6.6, a0: 8, a1: -2, elev: 5, push: 0.08 }),
          act: (S, u, f) => { const k = (f - S.a) * 0.035; S.actor("run1", { x: -0.9, z: E.lerp(-9, -1.5, Math.min(1, k * 0.6)), mode: "stroll", phase: f * 0.09, expr: "grin" });
            S.actor("run2", { x: 0.8, z: E.lerp(-12, -2.5, Math.min(1, k * 0.5)), mode: "stroll", phase: f * 0.09 + 1, expr: "laugh" }); } },
        // 12 · by the finish line: low insert, the FINISH banner, confetti
        { set: "finish", word: [7, "finish"], lead: 3, light: "golden", steady: true, coc: 9, cam: CAM.fit([0, 3.6, -3], { w: 5.4, a0: 4, a1: -2, elev: -14, push: 0.08 }),
          act: (S, u, f) => { S.pop("confetti", tFinish, 40, { x: 0, y: 3.2, z: -2.6, w: 5, h: 2 }); S.actor("run3", { x: 0.2, z: -3.2, mode: "stroll", phase: f * 0.09, expr: "laugh", prop: "up" }); } },
        // 13 · Everyone there made it: three happy runners, arms up
        { set: "finish", word: [8, "Everyone"], lead: 2, light: "golden", cam: CAM.fit([0, 1.4, -1.2], { w: 3.6, a0: -10, a1: -4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { S.actor("run1", { x: -1.1, z: -1.2, expr: "laugh", prop: "up" }); S.actor("run2", { x: 0, z: -1.6, expr: "grin", prop: "fists" }); S.actor("run3", { x: 1.1, z: -1.2, expr: "smile", prop: "up" });
            S.pop("stars", tMade8, 24, { x: 0, y: 2.4, z: -1.2, w: 2.6, h: 0.6 }); } },
        // 14 · A plane hit in the engine never came home: back on the night stage, the pale ghost bomber, engine smoking, sinks out of sight
        { set: "sky", word: [9, "A"], trans: "whip", dir: -1, light: K.backdrop("#13204a", { hemi: 1.4 }), cam: CAM.fit([0, 1.8, 1.0], { w: 4.0, a0: 10, a1: 4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { sky(f, { goneLost: true, ghost: true }); const k = E.easeIn(E.prog(f, tNever9, tCounted)); H.ghost.g.position.y = 1.2 - 3.4 * k; H.ghost.g.rotation.z = -0.5 * k; H.ghost.g.rotation.x = 0.35 * k;
            S.pop("zap", tHit9, 14, { x: 0.8, y: 2.0, z: 1.6, w: 0.6, h: 0.6 }); S.fx("smoke", { x: 0.8, y: H.ghost.g.position.y + 1.0, z: 1.6, w: 0.8, h: 0.9 });
            S.pop("label", tCounted - 6, 30, { x: 0, y: 3.1, z: 1.0, w: 2.2, h: 0.36, text: "NEVER COUNTED", bg: RED, col: CREAM, hold: true }); } },
        // 15 · So the armor goes where the holes aren't: hangar, Wald points at the empty ENGINES row, plates slam onto the engines
        { set: "hangar", word: [10, "So"], lead: 2, trans: "dissolve", light: "interior", cam: CAM.fit([-0.6, 1.9, 0.4], { w: 6.6, a0: 8, a1: 2, elev: 10, push: 0.08 }),
          act: (S, u, f) => { hangar(f, { a: 20, b: 14, c: 1, hot: true, note: "ARMOR HERE", armorE: E.prog(f, tArmor10 - 4, tArent + 2) * 1.4 });
            S.actor("wald", { x: -2.4, z: 1.6, expr: "smile", prop: "point", look: 0.5 }); S.actor("buck", { x: -1.2, z: 2.1, expr: f >= tArent ? "shock" : "nervous", look: -0.3 });
            S.kick(tArent + 2, 0.12); S.pop("impact", tArent + 2, 26, { x: 2.3, y: 2.5, z: -0.2, w: 1.6, h: 0.6, text: "CLANG!" }); } },
        // 16 · Now look at a list of stock funds: flash to the fund gallery, nine framed funds
        { set: "gallery", word: [11, "Now"], trans: "flash", light: "interior", cam: CAM.fit([0, 2.6, -3.4], { w: 7.6, a0: -6, a1: 2, elev: 3, push: 0.08 }),
          act: (S, u, f) => { gallery(f); S.pop("ring", tFunds11, 20, { x: 0, y: 4.0, z: -3.6, w: 5.6, h: 0.8 }); } },
        // 17 · About two in three funds from twenty years ago are gone: frames puff away one by one
        { set: "gallery", word: [12, "About"], lead: 2, light: "interior", cam: CAM.fit([0, 2.3, -3.0], { w: 7.4, a0: 6, a1: 0, elev: 4, push: 0.06 }),
          act: (S, u, f) => { gallery(f, { vanish: tGone - 6 }); S.actor("buck", { x: -2.2, z: 0.6, expr: f >= tGone ? "shock" : "neutral", look: 0.3 });
            H.cards.forEach(({ up, cx, cy }, i) => { if (!up) S.pop("puff", tGone - 6 + [0, 4, 0, 8, 0, 3, 0, 11, 6][i], 16, { x: cx, y: cy, z: -3.6, w: 1.6, h: 0.9 }); });
            S.pop("label", tTwo - 2, 70, { x: 1.2, y: 1.0, z: -3.4, w: 2.0, h: 0.4, text: "2 IN 3: GONE", bg: RED, col: CREAM, hold: true }); } },
        // 18 · And the worst ones are the likeliest to vanish: close on a red falling chart, it puffs away
        { set: "gallery", word: [13, "And"], lead: 2, light: "lamp", steady: true, coc: 11, cam: CAM.fit([2.4, 2.0, -3.9], { w: 2.4, a0: -6, a1: 2, elev: 0, push: 0.1 }),
          act: (S, u, f) => { gallery(f); const c = H.cards[5]; c.card.p.visible = f < tVanish; S.pop("puff", tVanish, 18, { x: c.cx, y: c.cy, z: -3.7, w: 1.8, h: 1.0 });
            S.pop("arrow", tWorst, 30, { x: 1.4, y: 2.1, z: -3.7, w: 0.4, h: 0.6, dir: "down" }); } },
        // 19 · So today's list is the planes that came home: whip to the gallery, only three frames left, the sign flips to TODAY
        { set: "gallery", word: [14, "So"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0, 2.4, -2.8], { w: 6.8, a0: -8, a1: -2, elev: 4, push: 0.08 }),
          act: (S, u, f) => { gallery(f, { vanish: -1, now: true }); S.actor("buck", { x: -1.2, z: 0.6, expr: "nervous", prop: "chin", look: 0.3 }); } },
        // 20 · …the planes that came home: dissolve to the airfield, three bombers parked in the golden light
        { set: "airfield", word: [14, "planes"], lead: 3, trans: "dissolve", light: "golden", cam: CAM.fit([0, 2.2, -8], { w: 16, a0: 12, a1: 4, elev: 8, push: 0.06 }),
          act: (S, u, f) => { air(0); H.plane.g.position.set(0, 0, -6);
            S.pop("label", tHome14 - 4, 40, { x: 0, y: 6.2, z: -6, w: 4.6, h: 0.8, text: "SURVIVORS ONLY", bg: GOLD, col: INK, hold: true }); } },
        // 21 · The holes that would scare you never made it back (finale): night stage, a ghost bomber dives into the floor — CRASH on "back."
        { set: "sky", word: [15, "The"], lead: 2, trans: "whip", dir: -1, light: K.backdrop("#13204a", { hemi: 1.4 }), cam: CAM.fit([0, 1.6, 0.8], { w: 4.6, a0: -8, a1: 2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { sky(f, { goneLost: true, ghost: f < tBack15 + 2 }); const k = E.easeIn(E.prog(f, tNever15 - 4, tBack15 + 2)); H.ghost.g.position.y = 2.2 - 2.4 * k; H.ghost.g.position.z = 1.0; H.ghost.g.rotation.x = 0.7 * k;
            S.fx("smoke", { x: 0.8, y: H.ghost.g.position.y + 1.0, z: 1.6, w: 0.8, h: 0.9 }); S.kick(tBack15 + 2, 0.24);
            S.pop("puff", tBack15 + 2, 26, { x: 0, y: 0.6, z: 1.2, w: 2.8, h: 1.2 }); S.pop("impact", tBack15 + 2, 30, { x: 0, y: 2.2, z: 1.2, w: 2.4, h: 0.8, text: "MISSING!" }); } },
        // 22 · cta: calm golden airfield, Buck low in frame, pleased, pointing up at the card
        { set: "airfield", word: [16, "Would"], lead: 2, steady: true, light: "golden", cam: CAM.fit([3.2, 1.95, 3.0], { w: 2.6, a0: -6, a1: -8, elev: 2, push: 0.03 }),
          act: (S, u, f) => { air(0); H.plane.g.position.set(0, 0, -6); S.actor("buck", { x: 3.2, z: 3.0, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
