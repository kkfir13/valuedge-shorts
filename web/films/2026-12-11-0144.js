// "The Sun Never Goes Anywhere" — Philip Carret (1896-1998): eclipse chaser, founder of one of the first U.S. mutual funds
// (1928, later the Pioneer Fund), which he ran for 55 years until 1983.
// Documented: about twenty solar eclipses (Harvard Crimson 1998; Kingswell; 18 by 1995 per CSMonitor); trained to fly a Sopwith
// Camel in WWI (CSMonitor; Zweig; Crimson); the fund started in 1928 and the market crashed a year later (CSMonitor;
// hedgefundalpha); Depression and wars (CSMonitor; Zweig); a 1924 margin call made him swear never to buy on margin again
// (Zweig; Kingswell); he bought the barrel maker Greif Bros. in the mid-1940s and still held it ~50 years later (Zweig;
// hedgefundalpha; Kingswell "cooperage"); $10,000 in the fund grew to about $8 million by 1983 (Wikipedia; MoneyWeek; Kingswell).
// Invented for illustration: Ned the borrower, the lender, the power-cut cabin, the eclipse watchers, the cosmic stage, every
// face, sign and set design.
// Worlds: the blue sky over a giant globe (a red biplane crosses it); a snowy high plateau under a total eclipse with
// telescopes; Carret's 1928 marble fund office (glass door sign, ticker, big ONE FUND jar, calendar); a WWI grass airfield
// with a striped hangar and a biplane; Ned's log cabin during a power cut (analogy); a wooden cooperage full of barrels;
// a navy cosmic metaphor stage with a giant sun, a sliding moon and a money counter.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#d8402e", GOLD = "#f2c14e", CREAM = "#f6f1e4", NAVY = "#141a3a", GREEN = "#2f7a4a", CASH = "#6fae5e", SKY = "#7fb8e8", SUN = "#ffd24a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };
  const tx = (B, s, bg, fg, w, h) => B.textTex(s, bg, fg, 1024, Math.round((1024 * h) / w));
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const glow = (B, col) => new B.THREE.MeshBasicMaterial({ color: col, fog: false });

  // wall calendar (year only)
  const calPaint = (c, w, h, q) => { c.fillStyle = CREAM; c.fillRect(0, 0, w, h); c.fillStyle = q.red ? RED : GREEN; c.fillRect(0, 0, w, h * 0.3); ctr(c);
    c.fillStyle = "#ffffff"; c.font = `bold ${Math.round(h * 0.18)}px Georgia, serif`; c.fillText(q.m ?? "YEAR", w / 2, h * 0.15);
    c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.4)}px "Arial Black", sans-serif`; c.fillText(String(q.y ?? 1928), w / 2, h * 0.66); };
  // eclipse log: twenty little suns, q.n of them turned into black eclipse discs
  const logPaint = (c, w, h, q) => { c.fillStyle = "#f4efe2"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.1)}px Georgia, serif`; c.fillText("MY ECLIPSES", w / 2, h * 0.1);
    for (let i = 0; i < 20; i++) { const cx = w * (0.14 + (i % 5) * 0.18), cy = h * (0.3 + Math.floor(i / 5) * 0.18), r = h * 0.06;
      if (i < (q.n ?? 0)) { c.fillStyle = "#ffcf3a"; c.beginPath(); c.arc(cx, cy, r * 1.25, 0, 7); c.fill(); c.fillStyle = "#151826"; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill(); }
      else { c.strokeStyle = "#c8c0a8"; c.lineWidth = 4; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke(); } } };
  // ticker board in the office: q.crash draws a falling red line
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#13202b"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#cfe0e8"; c.font = `bold ${Math.round(h * 0.12)}px "Arial Black", sans-serif`; c.fillText("STOCKS", w / 2, h * 0.12);
    const pts = q.crash ? [0.35, 0.3, 0.25, 0.32, 0.5, 0.62, 0.78, 0.86] : [0.7, 0.62, 0.66, 0.55, 0.5, 0.44, 0.4, 0.33]; const k = q.k ?? 1; c.strokeStyle = q.crash ? "#ff5a4a" : "#4fd18b"; c.lineWidth = 14; c.lineJoin = "round"; c.beginPath();
    const n = Math.max(2, Math.round(pts.length * k)); for (let i = 0; i < n; i++) { const x = w * (0.08 + (i / (pts.length - 1)) * 0.84), y = h * (0.25 + pts[i] * 0.65); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); };
  // money counter on the cosmic stage
  const countPaint = (c, w, h, q) => { c.fillStyle = "#0e1230"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#b8c0f0"; c.font = `bold ${Math.round(h * 0.16)}px Georgia, serif`; c.fillText(q.y ?? "1928", w / 2, h * 0.2);
    c.fillStyle = q.big ? GOLD : "#f4f0e2"; c.font = `bold ${Math.round(h * 0.34)}px "Arial Black", sans-serif`; c.fillText(q.v ?? "$10,000", w / 2, h * 0.62); };

  // a red biplane, flying along +x; returns {g, prop}
  const biplane = (B, x, y, z, ry, s) => { const g = B.dyn(B.grp(x, y, z, ry, s));
    B.box(2.0, 0.42, 0.46, "#c8382a", 0, 0, 0, { in: g }); B.box(0.5, 0.3, 0.4, "#a82a20", -1.2, 0.08, 0, { in: g });
    B.box(0.55, 0.05, 3.6, "#e8d8b0", 0.25, 0.75, 0, { in: g }); B.box(0.55, 0.05, 3.4, "#e8d8b0", 0.25, -0.02, 0, { in: g });
    for (const sz of [-1.3, 1.3]) for (const sx of [0.05, 0.45]) B.box(0.04, 0.75, 0.04, "#5a3a24", sx, 0.0, sz, { in: g });
    B.box(0.06, 0.55, 0.06, "#c8382a", -1.4, 0.3, 0, { in: g }); B.box(0.5, 0.04, 1.2, "#e8d8b0", -1.35, 0.3, 0, { in: g });
    B.ball(0.14, "#f2c8a0", -0.2, 0.62, 0, { in: g, seg: 10 }); B.ball(0.15, "#5a3a20", -0.2, 0.68, 0, { in: g, seg: 10, sy: 0.7 });
    B.box(0.1, 0.12, 0.12, "#3a3a40", 1.02, 0.15, 0, { in: g }); const prop = B.dyn(B.grp(1.1, 0.21, 0, 0, 1, g)); B.box(0.04, 0.9, 0.1, "#5a3a24", 0, -0.45, 0, { in: prop });
    for (const sz of [-0.3, 0.3]) B.cyl(0.14, 0.14, 0.08, "#2a2a30", 0.3, -0.55, sz, { in: g, rx: Math.PI / 2 }); B.box(0.04, 0.4, 0.04, "#3a3a40", 0.3, -0.5, 0, { in: g });
    return { g, prop }; };
  const telescope = (B, x, z, ry) => { const g = B.grp(x, 0, z, ry, 1); for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; const l = B.cyl(0.02, 0.02, 1.25, "#3a3a40", Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22, { in: g, seg: 6 }); l.rotation.z = Math.cos(a) * 0.18; l.rotation.x = -Math.sin(a) * 0.18; }
    const tube = B.cyl(0.09, 0.07, 0.9, "#e8e4dc", 0, 1.15, 0, { in: g, seg: 12 }); tube.rotation.x = -0.9; return g; };

  return {
    cast: {
      carret: { jacket: "#4a5262", pants: "#3f4656", boots: "#1a1a1a", hat: "hair", hair: "#3a2a20", skin: "#f2cba8", buttons: "#c9ccd2", pins: true },
      pilot: { jacket: "#6a4a2a", pants: "#5a5040", boots: "#2a1a10", hat: "cap", cap: "#4a3018", capColor: "#4a3018", skin: "#f2cba8" },
      ned: { jacket: "#b8603a", pants: "#4a4e5a", boots: "#3a2418", hat: "hair", hair: "#c8903a", skin: "#f5c9a0", buttons: "#f2c14e" },
      lender: { jacket: "#1e1e26", pants: "#1e1e26", boots: "#111111", hat: "tophat", cap: "#111111", skin: "#e8c0a0", moustache: "#2a1a10", buttons: "#c9a44a" },
      watcher: { jacket: "#c84a3a", pants: "#3a3f52", boots: "#2a2a2a", hat: "beanie", cap: "#2f5f8a", pom: "#f4f1ea", skin: "#e8b890" },
      watcher2: { jacket: "#3f7f6a", pants: "#3a3a44", boots: "#2a2a2a", hat: "beanie", cap: "#f2c14e", pom: "#ffffff", skin: "#c88a5a" },
      friend: { jacket: "#8a3b5a", pants: "#3a3a40", boots: "#3a2418", hat: "bonnet", cap: "#f2c14e", dress: "#8a3b5a", skin: "#f5d0b0" },
      friend2: { jacket: "#5a6a3a", pants: "#3a3a40", boots: "#3a2418", hat: "bowler", cap: "#2a2a20", skin: "#f0c8a8", moustache: "#6a4a2a" },
    },
    sets: {
      // blue sky above a giant globe; the red biplane crosses it
      sky: (B) => {
        B.set.stage({ floor: SKY, back: SKY, r: 30 });
        const g = B.dyn(B.grp(0, -6.2, -2, 0, 1)); H.globe = g; B.ball(6, "#3f8fd0", 0, 0, 0, { in: g, seg: 40 });
        const land = [[0.3, 0.8, 0.5], [-0.6, 0.7, 0.4], [0.8, 0.4, -0.3], [-0.2, 0.5, -0.85], [0.1, 0.95, -0.2], [-0.9, 0.3, -0.2], [0.55, 0.65, 0.5]];
        for (const [a, b, c] of land) { const n = Math.hypot(a, b, c); B.ball(1.6, "#5fae4a", (a / n) * 5.6, (b / n) * 5.6, (c / n) * 5.6, { in: g, sy: 0.45, seg: 14 }).lookAt(0, 0, 0); }
        for (let i = 0; i < 5; i++) B.prop.cloud3d({ x: -9 + i * 4.5, y: 2.2 + (i % 2) * 1.6, z: -6 - (i % 3) * 2, s: 0.7, seed: i });
        H.plane = biplane(B, 0, 1.4, 0, 0, 0.7);
      },
      // snowy high plateau under a total eclipse: watchers, telescopes, the sun and the sliding moon
      plateau: (B) => {
        B.set.landscape({ kind: "snow", seed: 12, count: 18, clear: 9 });
        telescope(B, -1.6, -1.2, 0.4); telescope(B, 1.9, -1.8, -0.3); telescope(B, 0.2, -3.2, 0);
        H.sun = B.dyn(B.grp(0, 13, -40, 0, 1)); B.ball(3.2, glow(B, SUN), 0, 0, 0, { in: H.sun, cast: false, seg: 28 });
        H.corona = B.dyn(new B.THREE.Mesh(new B.THREE.TorusGeometry(3.55, 0.45, 10, 48), glow(B, "#fff6d8"))); H.corona.position.set(0, 13, -39.6); B.G.add(H.corona);
        H.moon = B.dyn(B.grp(0, 13, -38.5, 0, 1)); B.ball(3.25, glow(B, "#0e1020"), 0, 0, 0, { in: H.moon, cast: false, seg: 28 });
        H.log = live(B, 1.1, 1.0, 2.6, 1.5, -0.6, logPaint, { frame: "#5a3a24", init: { n: 0 }, ry: -0.35 });
        B.box(0.06, 1.0, 0.06, "#5a3a24", 2.6, 0, -0.65);
        B.prop.crate({ x: -2.8, z: -0.4, size: 0.6, label: "LENSES" });
      },
      // 1928 marble fund office
      office: (B) => {
        B.set.room({ style: "bank", w: 9, d: 7, h: 4.2, door: false, windows: [-3.0] });
        B.prop.desk({ x: 0.4, z: -1.4, w: 2.0, col: "floor:#5a3a24" }); B.prop.chair({ x: 0.4, z: -2.2, col: "#3a2418" }); B.prop.lamp({ kind: "desk", x: -0.3, y: 0.81, z: -1.5, col: GREEN });
        B.plate(1.7, 0.5, tx(B, "THE FUND", "#1f3a2e", GOLD, 1.7, 0.5), 0.3, 3.35, -3.44, { d: 0.04, edge: GOLD }); B.plate(1.2, 0.3, tx(B, "EST. 1928", "#1f3a2e", CREAM, 1.2, 0.3), 0.3, 2.95, -3.44, { d: 0.04, edge: GOLD });
        H.board = live(B, 1.8, 1.2, 2.6, 2.0, -3.42, boardPaint, { frame: "#3a3a40", init: {} });
        H.cal = live(B, 0.7, 0.85, -1.4, 2.3, -3.42, calPaint, { frame: "#5a3a24", init: { y: 1928 } });
        H.ticker = B.dyn(B.grp(-1.6, 0, -1.6, 0.3, 1)); B.cyl(0.05, 0.05, 1.0, "#3a3a40", 0, 0, 0, { in: H.ticker }); B.ball(0.25, "glass:#cfe8f0", 0, 1.2, 0, { in: H.ticker, seg: 14 }); B.box(0.3, 0.12, 0.3, "metal:#c9a44a", 0, 0.98, 0, { in: H.ticker });
        H.tape = B.dyn(B.plate(0.1, 0.6, "#fbf7ea", -1.45, 0.75, -1.45, { d: 0.005, edge: "#e8e0c8" }));
        H.jar = B.dyn(B.grp(2.4, 0, -1.0, 0, 1)); B.cyl(0.55, 0.55, 1.3, "glass:#cfe8f0", 0, 0, 0, { in: H.jar, seg: 20 }); B.cyl(0.57, 0.57, 0.08, "#c9a44a", 0, 1.3, 0, { in: H.jar, seg: 20 });
        B.plate(0.8, 0.26, tx(B, "ONE FUND", GREEN, CREAM, 0.8, 0.26), 0, 0.8, 0.56, { in: H.jar, d: 0.01 });
        H.jarCoins = B.prop.coinStack({ in: H.jar, y: 0.02, n: 14, r: 0.34 }).coins;
        H.margin = hide(B.dyn(B.plate(0.7, 0.45, tx(B, "MARGIN CALL", RED, CREAM, 0.7, 0.45), 0, 0, 0, { d: 0.01, edge: "#f4efe2" })));
        B.lamp(0, 3, 2.5, "#fff0d8", 1.4, 12);
      },
      // WWI grass airfield: striped hangar, windsock, the biplane on the ground
      airfield: (B) => {
        B.set.landscape({ kind: "meadow", seed: 7, count: 14, clear: 10, hills: true });
        const hg = B.grp(-2.5, 0, -6, 0.2, 1); B.box(5, 3.2, 4, "stripes:#e8dcc0:#a8402e", 0, 0, 0, { in: hg }); B.box(5.2, 0.3, 4.2, "#7a5a3a", 0, 3.2, 0, { in: hg }); B.box(3, 2.6, 0.05, "#2a2420", 0, 0, 2.02, { in: hg });
        const ws = B.grp(3.4, 0, -3.5, 0, 1); B.cyl(0.04, 0.04, 3.0, "#e8e4dc", 0, 0, 0, { in: ws }); const sock = B.cone(0.22, 1.0, "stripes:#e8702a:#f4efe2", 0.5, 2.7, 0, { in: ws }); sock.rotation.z = Math.PI / 2;
        H.ground = biplane(B, 1.0, 0.72, -1.8, -0.5, 1.0);
        B.prop.crate({ x: -0.6, z: -2.6, size: 0.6, label: "FUEL" });
      },
      // Ned's log cabin during a power cut (analogy)
      cabin: (B) => {
        B.set.room({ style: "cabin", w: 9, d: 7, h: 4.0, door: false, windows: [-2.6] });
        H.door = B.prop.door({ x: 2.6, z: -3.44 });
        B.prop.rug({ x: 0, z: -0.8, w: 3.4, d: 2.2, col: "#8c3b4a" });
        B.prop.chair({ x: -0.6, z: -1.4, col: "#7a2a2a" }); B.prop.table({ x: 0.6, z: -1.3, w: 0.8, d: 0.6, h: 0.7 });
        B.prop.lamp({ kind: "floor", x: -1.6, z: -2.0, col: "#e8d8b0", intensity: 4, dist: 9 });
        H.candle = B.dyn(B.grp(0.6, 0.7, -1.3, 0, 1)); B.cyl(0.05, 0.05, 0.22, CREAM, 0, 0, 0, { in: H.candle, seg: 10 }); H.flame = B.dyn(B.ball(0.04, glow(B, "#ffcf5a"), 0, 0.27, 0, { in: H.candle, cast: false, sy: 1.6, seg: 8 }));
        B.lamp(0.6, 1.2, -1.2, "#ffb860", 2.6, 5);
        B.plate(0.9, 0.7, "#2a3a6a", -1.2, 2.6, -3.43, { d: 0.02, edge: "#5a3a24" });
        H.forsale = B.dyn(B.grp(-1.9, 0, -1.4, 0.4, 1)); B.box(0.06, 1.2, 0.06, "#5a3a24", 0, 0, 0, { in: H.forsale }); B.plate(0.9, 0.5, tx(B, "SOLD", RED, CREAM, 0.9, 0.5), 0, 1.3, 0.05, { in: H.forsale, d: 0.03, edge: CREAM });
        B.prop.shelf({ x: -3.2, z: -3.1, w: 1.4, h: 1.8 }); B.lamp(0, 3, 3, "#9ab0e8", 0.6, 12);
      },
      // wooden cooperage full of barrels
      cooperage: (B) => {
        B.set.room({ style: "factory", wall: "planks:#7a5236", floor: "floor:#8a6a4a", w: 10, d: 8, h: 4.4, door: false, windows: [-3.4, 3.4] });
        for (let i = 0; i < 7; i++) B.prop.barrel({ x: -4.0 + (i % 4) * 0.8, z: -3.3 + Math.floor(i / 4) * 0.8, col: "planks:#9a6a3a" });
        for (let i = 0; i < 3; i++) B.prop.barrel({ x: -3.6 + i * 0.8, y: 0.95, z: -3.3, col: "planks:#8a5a34" });
        for (let i = 0; i < 4; i++) B.prop.barrel({ x: 2.6 + (i % 2) * 0.8, z: -3.2 + Math.floor(i / 2) * 0.8, col: "planks:#9a6a3a" });
        H.barrel = B.prop.barrel({ x: 0.3, z: -1.2, col: "planks:#b8803a", s: 1.15 });
        B.plate(2.6, 0.45, tx(B, "BARRELS · KEGS · DRUMS", "#5a3a24", CREAM, 2.6, 0.45), 0.2, 3.5, -3.9, { d: 0.04, edge: GOLD });
        H.ccal = live(B, 0.8, 0.95, 1.8, 2.4, -3.82, calPaint, { frame: "#5a3a24", init: { y: 1946 } });
        B.prop.lamp({ kind: "hang", x: 0.3, y: 4.4, z: -1.2, cord: 1.3, col: "#e8e0c0", intensity: 3, dist: 10 }); B.lamp(0, 3, 3, "#fff0d8", 1.2, 12);
      },
      // navy cosmic metaphor stage: giant sun, sliding moon, money counter
      cosmos: (B) => {
        B.set.stage({ floor: "#2a3060", back: NAVY });
        for (let i = 0; i < 40; i++) B.ball(0.04 + (i % 3) * 0.02, glow(B, "#e8ecff"), -9 + ((i * 37) % 18), 3 + ((i * 53) % 9), -12 + ((i * 11) % 3), { cast: false, seg: 6 });
        H.csun = B.dyn(B.grp(0, 5.2, -6, 0, 1)); B.ball(2.0, glow(B, SUN), 0, 0, 0, { in: H.csun, cast: false, seg: 32 });
        H.ccor = B.dyn(new B.THREE.Mesh(new B.THREE.TorusGeometry(2.25, 0.3, 10, 48), glow(B, "#fff6d8"))); H.ccor.position.set(0, 5.2, -5.8); B.G.add(H.ccor);
        H.cmoon = B.dyn(B.grp(-7, 5.2, -5.2, 0, 1)); B.ball(2.05, glow(B, "#090b18"), 0, 0, 0, { in: H.cmoon, cast: false, seg: 32 });
        H.count = live(B, 2.6, 1.3, 0, 1.6, -2.4, countPaint, { frame: GOLD, init: {} });
        H.stack = B.prop.coinStack({ x: -2.6, z: -1.2, n: 24, r: 0.3 }).coins;
        H.rope = B.dyn(B.box(5, 0.04, 0.04, "#d8c8a0", 3.8, 1.0, 0.6));
        B.prop.pedestal({ x: -2.6, z: -1.2, r: 0.5, h: 0.08, col: "#f4efe2" });
        B.lamp(0, 6, 3, "#fff0d8", 1.6, 16);
      },
    },
    shots: (() => {
      const tImag = W(0, "Imagine"), tWorld = W(0, "world"), tDark = W(0, "dark"), tMin = W(0, "minutes."),
        tPhil = W(1, "Philip"), tTwenty = W(1, "twenty"), tChasing = W(1, "chasing"), tSun1 = W(1, "sun."),
        tHis = W(2, "His"), tJob = W(2, "job?"), tNine2 = W(2, "nineteen"), tStarted = W(2, "started"), tOne2 = W(2, "one"), tMutual = W(2, "mutual"), tFunds = W(2, "funds."),
        tA3 = W(3, "A"), tCrash = W(3, "crash."), tThen = W(3, "Then"), tDep = W(3, "Depression,"), tWar3 = W(3, "war"), tWar3b = W(3, "war.", 0),
        tHed = W(4, "He'd"), tSop = W(4, "Sopwith"), tWar4 = W(4, "war."), tMarket = W(4, "market"), tBump = W(4, "bumpier."),
        tSo = W(5, "So"), tLast = W(5, "last"), tFifty5 = W(5, "fifty-five"), tYears5 = W(5, "years?"),
        tIn6 = W(6, "In"), tT24 = W(6, "twenty-four,"), tMargin = W(6, "margin"), tNever6 = W(6, "never"), tBorrow6 = W(6, "borrow."),
        tYou7 = W(7, "You"), tPower = W(7, "power"), tOut = W(7, "out,"), tSell7 = W(7, "sell"), tHouse = W(7, "house."), tWait = W(7, "wait."),
        tUnless = W(8, "Unless"), tLender = W(8, "lender"), tSell8 = W(8, "sell"), tDark8 = W(8, "dark."),
        tCarret9 = W(9, "Carret"), tBorrowed9 = W(9, "borrowed."), tBarrel = W(9, "barrel"), tFifty9 = W(9, "fifty"), tYears9 = W(9, "years."),
        tTen = W(10, "Ten"), tFund10 = W(10, "fund"), tBecame = W(10, "became"), tEight = W(10, "eight"), tMillion = W(10, "million."),
        tIn11 = W(11, "In"), tSun11 = W(11, "sun"), tAnywhere = W(11, "anywhere."), tBorrowers = W(11, "Borrowers"), tDo = W(11, "do."),
        tFollow = W(12, "Follow.");

      const ecl = (k) => { H.moon.position.x = E.lerp(-7.5, 0, E.ss(k)); H.corona.visible = k > 0.97; };
      const officeBase = (o = {}) => { H.board.draw({ crash: !!o.crash, k: o.k ?? 1 }); H.cal.draw({ y: o.y ?? 1928, red: !!o.crash }); const n = o.coins ?? 14; H.jarCoins.forEach((c, i) => (c.visible = i < n)); };
      const cosBase = (o = {}) => { H.cmoon.position.x = o.mx ?? -7; H.ccor.visible = !!o.cor; H.count.draw({ y: o.y ?? "1928", v: o.v ?? "$10,000", big: !!o.big }); const n = o.n ?? 2; H.stack.forEach((c, i) => (c.visible = i < n)); H.rope.visible = !!o.rope; };
      const nightL = (k) => (u, lf, f) => K.mixLight(K.light("cold"), K.light("night"), typeof k === "function" ? k(f) : k);

      return [
        // 0 · frame 0: a red biplane roars across the blue sky over a giant globe; the camera chases it — ACROSS THE WORLD
        { set: "sky", f: 0, light: K.backdrop(SKY), steady: true,
          cam: CAM.follow((u) => [E.lerp(-6, 4, u), 1.4, 0], [-1.6, 0.9, 6.0], [0.3, -0.5, 0], 46),
          act: (S, u, f) => { H.plane.g.position.set(E.lerp(-6, 4, u), 1.4 + 0.25 * Math.sin(f * 0.12), 0); H.plane.g.rotation.x = 0.12 * Math.sin(f * 0.08); H.plane.prop.rotation.x = f * 1.3; H.globe.rotation.y = f * 0.012;
            S.pop("speed", 2, 40, { x: E.lerp(-7, 3, u), y: 1.7, z: 0, w: 1.2, h: 0.5 });
            S.pop("label", tWorld - 4, 60, { x: E.lerp(-3.5, 3.5, u), y: 3.0, z: 0, w: 2.2, h: 0.38, text: "ACROSS THE WORLD", bg: GOLD, col: INK, hold: true }); } },
        // 1 · to stand in the dark: whip to the snowy plateau; the moon slides over the sun and the day turns to night — TOTAL ECLIPSE
        { set: "plateau", word: [0, "dark"], lead: 6, trans: "whip", dir: 1, steady: true, light: nightL((f) => E.prog(f, tDark - 6, tMin + 10)),
          cam: CAM.keys([[0, { p: [0.3, 1.3, 5.6], t: [0, 5.0, -12], fov: 50 }], [1, { p: [0.3, 1.2, 4.6], t: [0, 5.6, -12], fov: 48 }]]),
          act: (S, u, f) => { ecl(E.prog(f, tDark - 6, tMin + 6)); H.log.draw({ n: 0 });
            S.actor("watcher", { x: -0.8, z: -0.2, expr: f > tMin ? "relief_open" : "neutral", look: 0.3 }); S.actor("watcher2", { x: 0.9, z: -0.6, expr: f > tMin ? "shock" : "smile", look: -0.3 });
            S.pop("label", tMin, 40, { x: 0, y: 3.2, z: -1.2, w: 2.2, h: 0.4, text: "TOTAL ECLIPSE", bg: INK, col: SUN, hold: true }); } },
        // 2 · Philip Carret did it: Carret in the eclipse dark, smiling up — PHILIP CARRET
        { set: "plateau", word: [1, "Philip"], trans: "dissolve", light: "night", cam: CAM.fit([0.2, 1.5, 0.6], { w: 2.4, a0: -12, a1: -5, elev: 4, push: 0.12 }),
          act: (S, u, f) => { ecl(1); H.log.draw({ n: 0 }); S.actor("carret", { x: 0.2, z: 0.6, expr: "smile", prop: "point", look: 0.2 }); S.actor("watcher", { x: -1.5, z: -0.8, expr: "relief_open", look: 0.4 });
            S.pop("label", tPhil - 2, 40, { x: 0.2, y: 2.55, z: 0.5, w: 2.0, h: 0.36, text: "PHILIP CARRET", bg: GOLD, col: INK, hold: true }); } },
        // 3 · twenty times: insert on his eclipse log; the suns turn black one by one — 20 ECLIPSES
        { set: "plateau", word: [1, "twenty"], light: "night", coc: 10, steady: true, cam: CAM.fit([2.55, 1.55, -0.6], { w: 1.6, a0: -30, a1: -24, e0: 6, e1: 3, push: 0.1 }),
          act: (S, u, f) => { ecl(1); H.log.draw({ n: Math.min(20, Math.round(20 * E.prog(f, tTwenty - 4, tSun1 - 4))) });
            S.pop("label", tChasing - 4, 50, { x: 2.5, y: 2.25, z: -0.5, w: 1.3, h: 0.3, text: "20 ECLIPSES", bg: SUN, col: INK, hold: true }); S.pop("stars", tSun1 - 6, 16, { x: 2.6, y: 1.6, z: -0.4, w: 1.0, h: 0.6 }); } },
        // 4 · His day job?: whip to the 1928 marble fund office; Carret at his desk, a question mark — DAY JOB?
        { set: "office", word: [2, "His"], trans: "whip", dir: -1, light: "office", cam: CAM.fit([0.4, 1.5, -1.6], { w: 2.8, a0: -12, a1: -4, elev: 6, push: 0.12 }),
          act: (S, u, f) => { officeBase({ coins: 0 }); S.actor("carret", { x: 0.4, z: -2.0, expr: "grin", prop: "chin", look: 0.2 });
            S.pop("question", tJob - 2, 26, { x: 1.2, y: 2.3, z: -1.9, w: 0.4, h: 0.55 }); } },
        // 5 · In 1928: insert on the gold door sign and the calendar — 1928
        { set: "office", word: [2, "nineteen"], light: "office", coc: 10, steady: true, cam: CAM.fit([-0.4, 2.8, -3.2], { w: 3.1, a0: 3, a1: 0, e0: -4, e1: -2, push: 0.1 }),
          act: (S, u, f) => { officeBase({ coins: 0 }); S.pop("ring", tNine2 + 4, 16, { x: -1.4, y: 2.3, z: -3.2, w: 1.0, h: 1.0 }); S.pop("sparks", tStarted, 14, { x: 0.4, y: 3.5, z: -3.2, w: 2.4, h: 0.4 }); } },
        // 6 · he started one of America's first mutual funds: friends drop coins into the big ONE FUND jar — MUTUAL FUND
        { set: "office", word: [2, "one"], trans: "dissolve", light: "office", cam: CAM.fit([1.4, 1.4, -0.8], { w: 3.2, a0: -14, a1: -6, elev: 5, push: 0.1 }),
          act: (S, u, f) => { officeBase({ coins: Math.round(14 * E.prog(f, tOne2, tFunds + 6)) }); S.actor("friend", { x: 1.55, z: 0.1, expr: "smile", prop: "hold", look: 0.4 }); S.actor("friend2", { x: 3.2, z: -0.3, expr: "grin", prop: "hold", look: -0.4 });
            S.actor("carret", { x: 0.55, z: -0.7, expr: "smile", prop: "point", look: 0.6 });
            for (let i = 0; i < 4; i++) S.pop("coin", tOne2 + i * 9, 12, { x: 2.4, y: 2.2, z: -1.0, w: 0.24, h: 0.24, rise: -0.7 });
            S.pop("label", tMutual - 2, 34, { x: 1.6, y: 2.7, z: -0.8, w: 1.8, h: 0.36, text: "MUTUAL FUND", bg: GREEN, col: CREAM, hold: true }); } },
        // 7 · A year later, the crash.: smash to the office in a storm; the board plunges red, tape flies — 1929
        { set: "office", word: [3, "A"], lead: 2, trans: "smash", light: "storm", cam: CAM.fit([1.4, 1.7, -2.0], { w: 3.2, a0: -8, a1: 2, elev: 3, push: 0.14 }),
          act: (S, u, f) => { officeBase({ crash: 1, y: 1929, k: E.prog(f, tA3, tCrash + 6) }); S.actor("carret", { x: 0.4, z: -2.0, expr: "shock", prop: "fists", look: 0.5 });
            for (let i = 0; i < 4; i++) S.pop("paper", tA3 + i * 3, 18, { x: -0.6 + i * 0.6, y: 1.6 + (i % 2) * 0.4, z: -1.2, w: 0.34, h: 0.24, rise: 0.6 });
            S.kick(tCrash, 0.26); S.pop("impact", tCrash, 22, { x: 1.4, y: 2.9, z: -2.2, w: 1.4, h: 0.5, text: "CRASH!" }); } },
        // 8 · Then the Depression: dissolve to the dark office; Carret alone, calendar 1932 — DEPRESSION
        { set: "office", word: [3, "Then"], trans: "dissolve", light: "lamp", cam: CAM.fit([-0.2, 1.5, -1.6], { w: 2.6, a0: 12, a1: 5, elev: 5, push: 0.1 }),
          act: (S, u, f) => { officeBase({ crash: 1, y: 1932, coins: 6 }); S.actor("carret", { x: 0.4, z: -2.0, expr: "stern", prop: "chin", look: -0.2 });
            S.pop("label", tDep - 2, 26, { x: -0.6, y: 2.6, z: -1.8, w: 1.8, h: 0.36, text: "DEPRESSION", bg: "#5a5a6a", col: CREAM, hold: true }); } },
        // 9 · and war after war: insert on the calendar flipping 1941, 1950, 1965 — WAR
        { set: "office", word: [3, "war"], light: "lamp", coc: 11, steady: true, cam: CAM.fit([-1.4, 2.3, -3.3], { w: 1.4, a0: 6, a1: 2, e0: 2, e1: 0, push: 0.1 }),
          act: (S, u, f) => { const yrs = [1941, 1950, 1965]; const i = Math.min(2, Math.floor(E.prog(f, tWar3, tHed) * 3)); officeBase({ crash: 1, y: yrs[i], coins: 6 });
            S.pop("impact", tWar3, 12, { x: -1.4, y: 2.95, z: -3.2, w: 0.7, h: 0.3, text: "WAR" }); S.pop("impact", tWar3 + 14, 12, { x: -1.4, y: 2.95, z: -3.2, w: 0.7, h: 0.3, text: "WAR" }); } },
        // 10 · He'd flown a Sopwith Camel: whip to the WWI airfield; young Carret in a flight cap beside the biplane — SOPWITH CAMEL
        { set: "airfield", word: [4, "He'd"], trans: "whip", dir: 1, light: "spring", cam: CAM.fit([0.2, 1.3, -1.2], { w: 3.6, a0: -16, a1: -6, elev: 5, push: 0.1 }),
          act: (S, u, f) => { H.ground.prop.rotation.x = f * 0.9; S.actor("pilot", { x: -0.9, z: -0.6, expr: "grin", prop: "up", look: 0.3 });
            S.pop("label", tSop - 2, 40, { x: 0.3, y: 2.55, z: -1.2, w: 2.2, h: 0.36, text: "SOPWITH CAMEL", bg: RED, col: CREAM, hold: true }); S.pop("puff", tSop + 6, 16, { x: 1.9, y: 0.9, z: -1.6, w: 0.7, h: 0.5 }); } },
        // 11 · The market was bumpier.: smash back to the office; Carret clings to his bucking desk, the board zig-zags — BUMPIER!
        { set: "office", word: [4, "The"], trans: "smash", light: "storm", cam: (u, lf, f) => { const c = CAM.fit([0.4, 1.4, -1.8], { w: 2.4, a0: -6, a1: 6, elev: 4 })(u, lf, f); c.roll = 0.08 * Math.sin(f * 0.5); return c; },
          act: (S, u, f) => { officeBase({ crash: 1, y: 1974, coins: 9 }); S.actor("carret", { x: 0.4, z: -1.9, expr: "nervous", prop: "fists", tilt: 0.15 * Math.sin(f * 0.6), look: 0 });
            S.kick(tMarket, 0.14); S.kick(tBump, 0.22); S.pop("sweat", tMarket + 4, 20, { x: 0.8, y: 2.0, z: -1.6, w: 0.3, h: 0.3 });
            S.pop("impact", tBump, 22, { x: 0.4, y: 2.7, z: -1.6, w: 1.4, h: 0.5, text: "BUMPIER!" }); } },
        // 12 · So how did his fund last fifty-five years?: dissolve to the office at lamp light; calendar spins 1928 → 1983 — 55 YEARS?
        { set: "office", word: [5, "So"], trans: "dissolve", light: "lamp", cam: CAM.fit([-0.4, 1.7, -2.4], { w: 3.0, a0: 10, a1: 3, elev: 4, push: 0.12 }),
          act: (S, u, f) => { officeBase({ y: Math.round(E.lerp(1928, 1983, E.prog(f, tLast, tYears5 + 6))), coins: 14 }); S.actor("carret", { x: 0.4, z: -2.0, expr: "smile", prop: "chin", look: -0.3 });
            S.pop("question", tLast, 24, { x: 1.2, y: 2.4, z: -1.9, w: 0.4, h: 0.55 }); S.pop("label", tFifty5 - 2, 40, { x: -0.6, y: 3.0, z: -2.0, w: 1.4, h: 0.36, text: "55 YEARS?", bg: GOLD, col: INK, hold: true }); } },
        // 13 · In 1924, a margin call: flash back (time jump) to the office; a red MARGIN CALL slip lands on the desk — 1924
        { set: "office", word: [6, "In"], trans: "flash", light: "office", cam: CAM.fit([0.4, 1.35, -1.6], { w: 2.4, a0: -10, a1: -4, elev: 8, push: 0.12 }),
          act: (S, u, f) => { officeBase({ y: 1924, coins: 0 }); const k = E.prog(f, tMargin - 10, tMargin + 2); H.margin.visible = f > tMargin - 10; H.margin.position.set(0.3, E.lerp(2.4, 0.86, E.ss(k)), -1.2); H.margin.rotation.set(-Math.PI / 2 * k, 0, 0.3 * (1 - k));
            S.actor("carret", { x: 0.4, z: -2.0, expr: f > tMargin ? "shock" : "neutral", prop: "fists", look: 0 });
            S.pop("label", tT24 - 2, 40, { x: -0.35, y: 2.05, z: -1.6, w: 0.9, h: 0.36, text: "1924", bg: CREAM, col: INK, hold: true }); S.kick(tMargin + 2, 0.12); } },
        // 14 · taught him never to borrow: close; Carret tears up the slip and swears — "Never again."
        { set: "office", word: [6, "never"], lead: 8, light: "office", coc: 9, cam: CAM.fit([0.4, 1.7, -1.9], { w: 2.3, a0: 10, a1: 4, elev: 3, push: 0.12 }),
          act: (S, u, f) => { officeBase({ y: 1924, coins: 0 }); S.actor("carret", { x: 0.4, z: -2.0, expr: "stern", prop: "up", look: 0.1 });
            S.say("Never again.", tNever6 - 6, 40, { x: 0.45, y: AH + 0.85, z: -1.8, w: 1.2, h: 0.42, tail: "left" }); S.pop("paper", tBorrow6, 14, { x: 0.2, y: 1.4, z: -1.5, w: 0.3, h: 0.2, rise: 0.5 }); S.pop("paper", tBorrow6 + 3, 14, { x: 0.6, y: 1.4, z: -1.5, w: 0.3, h: 0.2, rise: 0.6 }); } },
        // 15 · You see, when the power goes out: whip to Ned's cabin at night; the floor lamp dies on "out" — NED
        { set: "cabin", word: [7, "You"], trans: "whip", dir: -1, light: "night", cam: CAM.fit([-0.4, 1.3, -1.0], { w: 3.0, a0: -10, a1: -3, elev: 5, push: 0.1 }),
          act: (S, u, f) => { const off = f > tOut; S.lamp(0, off ? 0 : 1); S.lamp(1, 0); H.flame.visible = false; H.forsale.visible = false;
            S.actor("ned", { x: -0.6, z: -1.1, mode: "sit", expr: off ? "shock" : "smile", look: 0.2 });
            S.pop("label", tYou7, 30, { x: -0.6, y: 2.0, z: -0.9, w: 0.9, h: 0.32, text: "NED", bg: GOLD, col: INK, hold: true }); S.pop("zap", tOut, 12, { x: -1.6, y: 1.6, z: -1.9, w: 0.5, h: 0.5 }); } },
        // 16 · you don't sell your house. You wait.: Ned shakes his head, lights a candle and settles in — WAIT
        { set: "cabin", word: [7, "sell"], light: "night", coc: 9, cam: CAM.fit([0.0, 1.1, -1.2], { w: 2.2, a0: 10, a1: 4, elev: 6, push: 0.12 }),
          act: (S, u, f) => { S.lamp(0, 0); const lit = f > tWait - 6; S.lamp(1, lit ? 1 : 0); H.flame.visible = lit; H.flame.scale.y = 1 + 0.2 * Math.sin(f * 0.7); H.forsale.visible = false;
            S.actor("ned", { x: -0.6, z: -1.1, mode: "sit", expr: lit ? "smile_closed" : "stern", headTilt: f < tWait ? 0.2 * Math.sin(f * 0.5) : 0, look: 0.3 });
            S.pop("label", tWait - 2, 30, { x: 0.6, y: 1.6, z: -1.0, w: 0.9, h: 0.32, text: "WAIT", bg: GOLD, col: INK, hold: true }); } },
        // 17 · Unless you borrowed, and the lender: the door flies open; a lender in a top hat — "Pay up. Now!"
        { set: "cabin", word: [8, "Unless"], trans: "smash", light: "night", cam: CAM.fit([1.2, 1.5, -1.6], { w: 3.4, a0: -16, a1: -8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { S.lamp(0, 0); S.lamp(1, 1); H.flame.visible = true; H.forsale.visible = false; H.door.leaf.rotation.y = -1.4 * E.back(E.prog(f, tUnless, tUnless + 10));
            S.actor("lender", { x: 2.5, z: -2.4, expr: "stern", prop: "point", look: -0.6 }); S.actor("ned", { x: -0.6, z: -1.1, mode: "sit", expr: "shock", look: 0.5 });
            S.kick(tUnless + 2, 0.2); S.say("Pay up. Now!", tLender - 4, 34, { x: 2.3, y: AH + 0.8, z: -2.2, w: 1.3, h: 0.42, tail: "right" }); } },
        // 18 · makes you sell in the dark.: the SOLD sign slams down beside Ned — SOLD!
        { set: "cabin", word: [8, "sell"], light: "night", coc: 9, cam: CAM.fit([-1.2, 1.3, -1.3], { w: 2.8, a0: 10, a1: 4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.lamp(0, 0); S.lamp(1, 1); H.flame.visible = true; const k = E.prog(f, tSell8, tDark8); H.forsale.position.y = E.lerp(2.5, 0, k * k);
            S.actor("ned", { x: -0.6, z: -1.1, mode: "sit", expr: f > tDark8 ? "pained" : "shock", look: -0.4 }); S.kick(tDark8, 0.28); S.pop("burst", tDark8, 14, { x: -1.9, y: 1.2, z: -1.4, w: 1.2, h: 0.8 }); } },
        // 19 · Carret never borrowed.: whip to the cooperage; Carret pats a big barrel — NO DEBT
        { set: "cooperage", word: [9, "Carret"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.2, 1.4, -1.2], { w: 3.0, a0: -14, a1: -5, elev: 5, push: 0.1 }),
          act: (S, u, f) => { H.ccal.draw({ y: 1946 }); S.actor("carret", { x: -0.7, z: -1.0, expr: "smile", prop: "hold", look: 0.5 });
            S.pop("label", tBorrowed9 - 4, 36, { x: -0.6, y: 2.55, z: -1.0, w: 1.3, h: 0.36, text: "NO DEBT", bg: GREEN, col: CREAM, hold: true }); } },
        // 20 · one barrel maker for about fifty years: the calendar races 1946 → 1994 while dust settles on the barrel — 50 YEARS
        { set: "cooperage", word: [9, "barrel"], light: "golden", coc: 9, cam: CAM.fit([0.4, 1.5, -1.4], { w: 2.8, a0: 10, a1: 4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.ccal.draw({ y: Math.round(E.lerp(1946, 1994, E.prog(f, tBarrel, tYears9 + 8))) }); S.actor("carret", { x: -0.45, z: -0.7, expr: "grin", prop: "point", look: 0.5 });
            S.pop("label", tFifty9 - 2, 40, { x: 0.3, y: 2.6, z: -1.2, w: 1.5, h: 0.36, text: "~50 YEARS", bg: GOLD, col: INK, hold: true }); S.pop("stars", tYears9, 14, { x: 0.3, y: 1.3, z: -1.0, w: 0.9, h: 0.6 }); } },
        // 21 · Ten thousand dollars: PUSH THROUGH into the navy cosmos; the counter reads $10,000 beside a small stack
        { set: "cosmos", word: [10, "Ten"], trans: "zoom", light: K.backdrop(NAVY), cam: CAM.fit([0, 2.6, -2.8], { w: 5.0, a0: -6, a1: -1, elev: 3, push: 0.08 }),
          act: (S, u, f) => { cosBase({ n: 2 }); S.actor("carret", { x: 1.6, z: -0.6, expr: "smile", prop: "point", look: -0.4 }); S.pop("sparks", tTen + 2, 14, { x: 0, y: 2.2, z: -2.3, w: 2.4, h: 0.4 }); } },
        // 22 · became about eight million.: the counter jumps to $8,000,000, the coin stack shoots up — burst
        { set: "cosmos", word: [10, "became"], light: K.backdrop(NAVY), coc: 9, cam: CAM.fit([-0.8, 2.0, -1.4], { w: 4.2, a0: 4, a1: 0, elev: 3, push: 0.1 }),
          act: (S, u, f) => { const big = f >= tEight; cosBase({ n: Math.round(E.lerp(2, 24, E.ss(E.prog(f, tBecame, tMillion + 4)))), y: big ? "1983" : "1928", v: big ? "$8,000,000" : "$10,000", big });
            S.actor("carret", { x: 1.7, z: -0.2, expr: big ? "laugh" : "grin", prop: "up", look: -0.4 }); S.kick(tEight, 0.18); S.pop("confetti", tEight, 30, { x: 0, y: 2.8, z: -2.0, w: 2.6, h: 1.2 }); } },
        // 23 · In an eclipse, the sun never goes anywhere.: wide cosmos; the moon slides over the giant sun; Carret calm, Ned tied to a rope — DEBT
        { set: "cosmos", word: [11, "In"], trans: "whip", dir: -1, light: K.backdrop(NAVY), cam: CAM.fit([0, 3.0, -1.6], { w: 6.0, a0: -6, a1: -2, elev: 3, push: 0.08 }),
          act: (S, u, f) => { const k = E.prog(f, tIn11, tSun11 + 6); cosBase({ n: 24, y: "1983", v: "$8,000,000", big: 1, mx: E.lerp(-7, 0, E.ss(k)), cor: k > 0.97, rope: 1 });
            S.actor("carret", { x: -1.0, z: 0.4, expr: "smile", look: 0.3 }); S.actor("ned", { x: 1.2, z: 0.6, expr: "nervous", look: -0.3 });
            S.pop("label", tAnywhere - 6, 40, { x: 3.4, y: 1.6, z: 0.6, w: 0.9, h: 0.32, text: "DEBT", bg: RED, col: CREAM, hold: true }); } },
        // 24 · Borrowers do.: on "do." the rope yanks Ned off the stage; the moon slides on and the sun blazes back — GONE!
        { set: "cosmos", word: [11, "Borrowers"], lead: 4, light: K.backdrop(NAVY), cam: CAM.fit([0.4, 2.4, -0.6], { w: 4.4, a0: 4, a1: 1, elev: 3, push: 0.06 }),
          act: (S, u, f) => { const y = E.prog(f, tDo, tDo + 8); cosBase({ n: 24, y: "1983", v: "$8,000,000", big: 1, mx: E.lerp(0, 7, E.ss(E.prog(f, tDo - 4, tDo + 20))), cor: f < tDo, rope: 1 }); H.rope.position.x = 3.8 + 6 * y;
            S.actor("carret", { x: -1.0, z: 0.4, expr: f > tDo ? "grin" : "smile", look: 0.3 }); S.actor("ned", { x: 1.2 + 7 * y * y, z: 0.6, expr: f > tDo ? "dazed" : "nervous", mode: f > tDo ? "fall" : "stand", look: -0.3 });
            S.kick(tDo, 0.34); S.flash(f >= tDo && f < tDo + 4 ? 0.5 : 0); S.pop("speed", tDo, 14, { x: 2.6, y: 1.3, z: 0.6, w: 1.4, h: 0.5 });
            S.pop("impact", tDo + 1, 30, { x: 0.4, y: 3.7, z: -0.2, w: 1.4, h: 0.5, text: "GONE!" }); } },
        // 25 · Follow…: calm golden morning on the plateau; Carret faces camera and points up at the card, framed low
        { set: "plateau", word: [12, "Follow."], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.1, 2.55, 1.0], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { ecl(0); H.moon.visible = false; H.log.p.visible = false; S.actor("carret", { x: 0.1, z: 1.4, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
