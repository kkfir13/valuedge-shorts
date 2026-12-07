// "The Railroad That Printed Itself" — the Erie War, 1868. Cornelius Vanderbilt ("the Commodore") bought Erie Railway
// shares to take control; the Erie directors (Daniel Drew, Jim Fisk, Jay Gould) sold $5 million of convertible bonds and
// turned them into 50,000 new shares that were thrown on the market to his buyers (C. F. Adams, "A Chapter of Erie", 1869;
// T. J. Stiles, "The First Tycoon"; historycollection.com). A judge (George G. Barnard) issued injunctions; the directors
// fled across the Hudson to Jersey City (Taylor's Hotel) with about six million dollars in greenbacks (Adams; American
// Heritage). Vanderbilt settled and got most of his money back (Wikipedia; American Heritage; Stiles) — and the money came
// out of the Erie's own treasury (Adams: some $9,000,000 drawn from the treasury; Stiles: the Erie bought back 50,000 shares).
// Invented for illustration: Patient Pete (framed with "imagine"), the bond-to-share machine, the pizza and the giant pie,
// all signs/labels, the look of the court and boardroom.
// Worlds: Vanderbilt's oxblood Wall Street office with a BUY board; a prairie railway line with an ERIE locomotive whose
// funnel spews share certificates, plus a little station platform; the Erie boardroom with the bond-to-share machine and the
// treasury chest; a courtroom; the foggy night Hudson with a rowboat full of cash; Taylor's Hotel with yellow doors;
// a neon pizzeria sidewalk; a giant ERIE RAILWAY pie on a green stage.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#d8402e", GOLD = "#f2c14e", CREAM = "#f4efe2", GREEN = "#2f7a4a", BRASS = "#c9a44a", CASH = "#6fae5e";

  const tt = (B, s, bg, fg, pw, ph, font = "Arial") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
    g.fillStyle = bg; g.fillRect(0, 0, w, h); const lines = s.split("\n"); let fs = Math.round((h * 0.62) / lines.length); g.font = `bold ${fs}px ${font}`;
    const mw = Math.max(...lines.map((l) => g.measureText(l).width)); if (mw > w * 0.86) fs = Math.floor((fs * w * 0.86) / mw);
    g.font = `bold ${fs}px ${font}`; g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12 + 4));
    const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  // a flat live disc (pizza / pie top) lying face up
  const liveDisc = (B, r, x, y, z, paint, init) => { const cv = document.createElement("canvas"); cv.width = cv.height = 1024; const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace;
    const m = new B.THREE.Mesh(new B.THREE.CircleGeometry(r, 48), B.mat(tex)); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; B.G.add(m); B.dyn(m);
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), 1024, 1024, q); tex.needsUpdate = true; }; draw(init); return { p: m, draw }; };
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };

  // a share certificate texture: cream, green guilloche border, ERIE RAILWAY / ONE SHARE
  let certT = null;
  const cert = (B) => { if (certT) return certT; const w = 512, h = 340, cv = document.createElement("canvas"); cv.width = w; cv.height = h; const c = cv.getContext("2d");
    c.fillStyle = "#f6f0dc"; c.fillRect(0, 0, w, h); c.strokeStyle = GREEN; c.lineWidth = 22; c.strokeRect(14, 14, w - 28, h - 28); c.lineWidth = 4; c.strokeRect(36, 36, w - 72, h - 72);
    c.fillStyle = GREEN; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "bold 62px Georgia"; c.fillText("ERIE RAILWAY", w / 2, h * 0.36); c.font = "bold 44px Georgia"; c.fillText("ONE SHARE", w / 2, h * 0.62);
    c.beginPath(); c.arc(w * 0.82, h * 0.74, 26, 0, 7); c.fillStyle = RED; c.fill();
    certT = new B.THREE.CanvasTexture(cv); certT.colorSpace = B.THREE.SRGBColorSpace; return certT; };
  const certPlate = (B, x, y, z, s = 1, parent) => hide(B.dyn(B.plate(0.36 * s, 0.24 * s, cert(B), x, y, z, { d: 0.004, ...(parent ? { in: parent } : {}) })));
  // the BUY board in the office: q.n ticks of BUY, ERIE header
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#1e2a24"; c.fillRect(0, 0, w, h); c.fillStyle = "#f4efe2"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = `bold ${Math.round(h * 0.2)}px Georgia`; c.fillText("ERIE", w / 2, h * 0.16); c.fillStyle = "#e8dcc0"; c.fillRect(w * 0.06, h * 0.29, w * 0.88, 6);
    const n = q.n ?? 0; for (let i = 0; i < n; i++) { const col = i % 4, row = Math.floor(i / 4); c.fillStyle = i === n - 1 ? GOLD : "#9ad89a"; c.font = `bold ${Math.round(h * 0.11)}px Arial`; c.fillText("BUY", w * (0.17 + col * 0.22), h * (0.42 + row * 0.15)); } };
  // pizza / pie tops: q.n slice lines, q.gap = missing wedge (radians), q.label
  const piePaint = (pizza) => (c, w, h, q) => { c.clearRect(0, 0, w, h); const cx = w / 2, cy = h / 2, R = w * 0.48;
    c.fillStyle = pizza ? "#d8a050" : "#c8843a"; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill(); c.fillStyle = pizza ? "#f2d06a" : "#e8b866"; c.beginPath(); c.arc(cx, cy, R * 0.86, 0, 7); c.fill();
    if (pizza) { c.fillStyle = "#c0353a"; for (let i = 0; i < 14; i++) { const a = i * 2.39, r = R * (0.2 + 0.55 * ((i * 37) % 11) / 11); c.beginPath(); c.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, R * 0.07, 0, 7); c.fill(); } }
    else { c.fillStyle = "#b8742e"; for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; c.beginPath(); c.arc(cx + Math.cos(a) * R * 0.93, cy + Math.sin(a) * R * 0.93, R * 0.06, 0, 7); c.fill(); }
      c.fillStyle = "#5a2e14"; c.font = `bold ${Math.round(R * 0.2)}px Georgia`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(q.label ?? "ERIE RAILWAY", cx, cy - R * 0.42); }
    if (q.gap) { c.fillStyle = "#3a2418"; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R * 0.99, -Math.PI / 2, -Math.PI / 2 + q.gap); c.closePath(); c.fill(); }
    const n = q.n ?? 1; c.strokeStyle = pizza ? "#7a4a20" : "#4a2a12"; c.lineWidth = Math.max(3, 14 - n * 0.3); if (n > 1) for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i / n) * Math.PI * 2; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); c.stroke(); } };
  const wedge = (B, r, h, theta, col, x, y, z, parent) => { const geo = new B.THREE.CylinderGeometry(r, r, h, 14, 1, false, 0, theta); geo.rotateX(Math.PI / 2); const m = new B.THREE.Mesh(geo, B.mat(col)); m.position.set(x, y, z); m.castShadow = true; (parent || B.G).add(m); return B.dyn(m); };

  // the Erie locomotive (front toward -x): boiler, funnel, red cab with ERIE plate, wheels
  const loco = (B, x, z) => { const g = B.dyn(B.grp(x, 0, z, 0, 1));
    B.box(3.4, 0.3, 1.0, "#2a2a30", 0, 0.45, 0, { in: g }); B.cyl(0.48, 0.48, 2.1, "metal:#2f4a3a", -0.55, 0.75, 0, { in: g, rz: Math.PI / 2, seg: 20 }).position.set(-0.55, 1.25, 0);
    for (const bx of [-1.3, -0.6, 0.1]) B.cyl(0.5, 0.5, 0.06, BRASS, bx, 1.22, 0, { in: g, rz: Math.PI / 2, seg: 20 }).position.set(bx, 1.25, 0);
    B.cyl(0.14, 0.34, 0.75, "#1d1d22", -1.2, 1.6, 0, { in: g, seg: 14 }); B.ball(0.16, BRASS, -0.35, 1.8, 0, { in: g });
    B.box(1.1, 1.3, 1.1, "planks:#b8402e", 1.05, 0.75, 0, { in: g }); B.box(1.3, 0.1, 1.3, "#2a1a14", 1.05, 2.05, 0, { in: g });
    B.plate(0.9, 0.36, tt(B, "ERIE", GOLD, INK, 0.9, 0.36, "Georgia"), 1.05, 1.25, 0.56, { in: g, d: 0.01 }); B.plate(0.5, 0.5, B.P.windowTex(true), 1.05, 1.75, 0.56, { in: g, d: 0.01 });
    const cc = B.cone(0.45, 0.5, "#b8402e", -1.95, 0.15, 0, { in: g }); cc.rotation.z = Math.PI / 2; cc.position.set(-1.85, 0.5, 0);
    g.wheels = []; for (const wx of [-1.2, -0.3, 0.6, 1.3]) for (const sz of [-0.52, 0.52]) g.wheels.push(B.dyn(B.cyl(wx > 0.5 ? 0.34 : 0.44, wx > 0.5 ? 0.34 : 0.44, 0.08, "#b8402e", wx, 0, sz, { in: g, rx: Math.PI / 2, seg: 18 })));
    g.wheels.forEach((w) => { w.position.y = 0.44; w.userData.base.p.y = 0.44; });
    return g; };

  return {
    cast: {
      vandy: { jacket: "#1d1d28", pants: "#2a2a34", boots: "#14141a", hat: "tophat", cap: "#16161c", hair: "#e8e4dc", skin: "#f0c8a8", moustache: "#ece8e0", buttons: BRASS },
      fisk: { jacket: "#8a2a4a", pants: "#d8c8a8", boots: "#2a1a12", hat: "bowler", cap: "#3a2418", skin: "#f2c6a0", moustache: "#c8823a", buttons: GOLD, pins: GOLD, build: "stout" },
      gould: { jacket: "#2a2a30", pants: "#3a3a44", boots: "#14141a", hat: "hair", hair: "#1a1a1a", skin: "#e8c0a0", moustache: "#1a1a1a", buttons: "#8a8a92" },
      drew: { jacket: "#4a4038", pants: "#3a342e", boots: "#1a1a1a", hat: "tophat", cap: "#2a2420", hair: "#a8a49c", skin: "#e8b898", buttons: "#8a7a6a" },
      judge: { jacket: "#16161c", pants: "#16161c", boots: "#14141a", hat: "wig", hair: "#f4f0e6", skin: "#f0c8a8", buttons: "#16161c" },
      pete: { jacket: "#3f6a8a", pants: "#5a4a3a", boots: "#3a2418", hat: "cap", cap: "#8a5a34", capColor: "#8a5a34", skin: "#e8b890", buttons: "#f4efe2" },
    },
    sets: {
      // Vanderbilt's Wall Street office: oxblood wallpaper, BUY board, desk with a cash stack, a growing heap of certificates
      office: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#6a2a2e", floor: "carpet:#3a2a3a", w: 9, d: 7, h: 3.5, windows: [-2.8, 2.8], door: false });
        H.board = live(B, 1.7, 1.25, -1.1, 1.95, -3.4, boardPaint, { frame: "#5a3a24" });
        B.prop.desk({ x: 1.25, z: -1.5, w: 1.4 }); B.prop.lamp({ kind: "desk", x: 1.7, y: 0.78, z: -1.7, intensity: 3, dist: 5 });
        H.cash = B.dyn(B.grp(1.15, 0.81, -1.35, 0, 0.6)); B.prop.cash({ n: 6, in: H.cash });
        H.heap = hide(B.dyn(B.grp(-0.6, 0, -0.9, 0, 1))); for (let i = 0; i < 22; i++) { const p = B.plate(0.36, 0.24, cert(B), ((i * 37) % 9) / 9 - 0.5, 0.03 + Math.floor(i / 5) * 0.08, ((i * 53) % 7) / 7 - 0.5, { in: H.heap, d: 0.004, rx: -Math.PI / 2 }); p.rotation.z = i * 0.7; }
        H.rain = []; for (let i = 0; i < 16; i++) H.rain.push(certPlate(B, 0, 3, -1, 1.2));
        B.prop.sign({ x: 1.6, y: 2.4, z: -3.4, w: 1.6, h: 0.4, text: "WALL STREET", bg: CREAM, fg: INK });
        B.prop.clock({ x: 2.9, y: 2.5, z: -3.4, r: 0.32 });
        B.lamp(0, 3.0, 1.0, "#ffe6c0", 1.3, 9);
      },
      // prairie railway line: track along x, an ERIE locomotive, a little station platform in front
      rail: (B) => {
        B.set.landscape({ kind: "farm", hills: true, seed: 4, clear: 9 });
        for (const sz of [-0.42, 0.42]) B.box(80, 0.1, 0.1, "metal:#8a8f96", 0, 0.12, sz); for (let x = -40; x < 40; x += 0.7) B.box(0.22, 0.12, 1.4, "#5a3a24", x, 0, 0);
        H.loco = loco(B, 0, 0);
        H.smoke = []; for (let i = 0; i < 6; i++) H.smoke.push(hide(B.dyn(B.ball(0.3, "#e8e8ec", 0, 2, 0, { cast: false }))));
        H.fly = []; for (let i = 0; i < 18; i++) H.fly.push(certPlate(B, 0, 2, 0, 2.0));
        B.box(6, 0.35, 2.2, "planks:#8a6a4a", 1.5, 0, 2.2); B.prop.sign({ x: 3.4, z: 3.0, post: true, w: 1.8, h: 0.45, text: "ERIE RAILWAY", bg: CREAM, fg: GREEN });
        B.prop.bench({ x: 4.0, y: 0.35, z: 2.9 });
        H.petecert = hide(B.dyn(B.plate(0.42, 0.28, cert(B), 0, 1.1, 2.5, { d: 0.004 })));
      },
      // the Erie boardroom: navy wallpaper, long green table, the bond-to-share machine, the treasury chest
      board: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#24365a", floor: "floor:#6a4630", w: 10, d: 7, h: 3.6, windows: [0], door: false });
        B.prop.table({ x: 0, z: -1.2, w: 2.8, d: 1.0, col: "carpet:#2f6a4a" });
        B.prop.sign({ x: 0, y: 2.6, z: -3.4, w: 2.4, h: 0.45, text: "ERIE RAILWAY CO.", bg: GOLD, fg: INK });
        // bond-to-share machine
        H.mach = B.dyn(B.grp(2.5, 0, -1.6, -0.35, 1)); B.box(0.9, 1.3, 0.8, "metal:#7a6a4a", 0, 0, 0, { in: H.mach }); B.cyl(0.5, 0.22, 0.5, "metal:#c9a44a", 0, 1.3, 0, { in: H.mach, open: true, seg: 18 });
        B.plate(0.8, 0.22, tt(B, "BONDS IN", CREAM, INK, 0.8, 0.22), 0, 1.15, 0.41, { in: H.mach, d: 0.01 }); B.box(0.5, 0.18, 0.4, "#3a3a40", 0, 0.45, 0.5, { in: H.mach });
        B.plate(0.8, 0.22, tt(B, "SHARES OUT", GOLD, INK, 0.8, 0.22), 0, 0.75, 0.41, { in: H.mach, d: 0.01 });
        H.gearA = B.dyn(B.cyl(0.22, 0.22, 0.06, BRASS, -0.47, 0.8, 0, { in: H.mach, rz: Math.PI / 2, seg: 10 }));
        H.bond = hide(B.dyn(B.plate(0.45, 0.3, tt(B, "BOND\n$1,000", "#e8d8f0", "#4a2a6a", 0.45, 0.3), 2.5, 2.4, -1.6, { d: 0.004 })));
        H.spray = []; for (let i = 0; i < 20; i++) H.spray.push(certPlate(B, 2.5, 0.6, -1.2, 1.1));
        // treasury chest with a lid
        H.chest = B.dyn(B.grp(-2.5, 0, -1.6, 0.35, 1)); B.box(1.1, 0.65, 0.7, "planks:#5a3a24", 0, 0, 0, { in: H.chest }); for (const bx of [-0.4, 0.4]) B.box(0.08, 0.67, 0.72, "metal:#3a3a40", bx, 0, 0, { in: H.chest });
        B.plate(0.9, 0.22, tt(B, "ERIE TREASURY", GOLD, INK, 0.9, 0.22), 0, 0.42, 0.36, { in: H.chest, d: 0.01 });
        H.lid = B.dyn(B.grp(0, 0.65, -0.35, 0, 1, H.chest)); B.box(1.12, 0.12, 0.72, "planks:#6a4630", 0, 0, 0.36, { in: H.lid });
        H.inBags = []; for (let i = 0; i < 3; i++) H.inBags.push(B.prop.moneyBag({ x: -0.3 + i * 0.3, y: 0.35, z: 0, size: 0.45, in: H.chest }));
        H.flyBags = []; for (let i = 0; i < 4; i++) H.flyBags.push(hide(B.prop.moneyBag({ x: -2.5, y: 0.8, z: -1.6, size: 0.5 })));
        B.prop.lamp({ kind: "hang", x: 0, y: 3.4, z: -1.2, cord: 0.6, intensity: 4, dist: 7 });
        B.prop.shelf({ x: -3.8, z: -3.2, w: 1.4, h: 2.0 });
      },
      // a courtroom: book walls, a tall bench, a gavel
      court: (B) => {
        B.set.room({ style: "library", w: 9, d: 7, h: 3.8, windows: [], door: false });
        B.box(2.6, 1.25, 0.8, "panel:#5a3a24", 0, 0, -2.3); B.box(2.8, 0.08, 0.95, "#3a2418", 0, 1.25, -2.3);
        B.box(1.2, 0.5, 0.6, "panel:#4a2e1c", 0, 0, -3.0);
        B.prop.sign({ x: 0, y: 2.85, z: -3.4, w: 1.6, h: 0.4, text: "COURT", bg: CREAM, fg: INK });
        H.gavel = B.dyn(B.grp(0.55, 1.36, -2.05, 0, 1)); B.box(0.05, 0.05, 0.38, "#6a3a1c", 0, 0, -0.17, { in: H.gavel }); B.cyl(0.07, 0.07, 0.22, "#8a4a24", 0, -0.11, -0.36, { in: H.gavel, rx: 0 }).rotation.z = Math.PI / 2;
        B.cyl(0.12, 0.12, 0.04, "#6a3a1c", 0.55, 1.3, -2.4, { seg: 16 });
        B.lamp(0, 3.4, 0.5, "#ffe6c0", 1.3, 9);
      },
      // the Hudson at night: dock, a moored ship, a rowboat full of cash bales
      river: (B) => {
        B.set.harbor({ shipX: -7, crates: ["", "", "", ""] });
        H.boat = B.dyn(B.grp(-3, 0, -2.5, 0, 1)); B.box(2.6, 0.35, 1.0, "planks:#6a4630", 0, -0.05, 0, { in: H.boat }); B.box(2.8, 0.08, 1.1, "#3a2418", 0, 0.3, 0, { in: H.boat });
        for (let i = 0; i < 5; i++) { const b = B.box(0.4, 0.22, 0.28, CASH, -0.2 + (i % 3) * 0.42, 0.32 + Math.floor(i / 3) * 0.22, -0.15, { in: H.boat }); B.box(0.08, 0.225, 0.285, CREAM, 0, 0, 0, { in: b }); }
        B.ball(0.08, "#ffd27a", 1.15, 0.6, 0.2, { in: H.boat, cast: false }); B.cyl(0.02, 0.02, 0.3, "#2a2a2a", 1.15, 0.3, 0.2, { in: H.boat });
        B.prop.sign({ x: 4.5, z: -9, post: true, w: 2.2, h: 0.5, text: "JERSEY CITY →", bg: CREAM, fg: INK });
        B.lamp(0, 1.5, -2.5, "#ffd27a", 1.0, 6);
      },
      // Taylor's Hotel, Jersey City: brick, yellow doors, gas lamps, cash bales
      hotel: (B) => {
        B.ground("cobble", 200, 200);
        B.facade({ style: "brick", w: 9, x: 0, z: -3, sign: "", floors: 3, lit: true, seed: 5 }); B.prop.sign({ x: 0, y: 3.1, z: -2.85, w: 2.3, h: 0.5, text: "TAYLOR'S HOTEL", bg: "#241726", fg: "#f4e6b8" });
        for (const sx of [-0.36, 0.36]) B.box(0.7, 2.1, 0.06, "#e8c23a", sx, 0, -2.95);
        for (const sx of [-3.2, 3.2]) B.prop.lampPost({ x: sx, z: -1.2 });
        H.bales = B.dyn(B.grp(1.4, 0, -1.6, -0.3, 1));
        for (let i = 0; i < 10; i++) { const row = i < 4 ? 0 : i < 7 ? 1 : i < 9 ? 2 : 3, k = i - [0, 4, 7, 9][row], n = [4, 3, 2, 1][row];
          const b = B.box(0.5, 0.3, 0.4, CASH, (k - (n - 1) / 2) * 0.52, row * 0.3, 0, { in: H.bales }); B.box(0.1, 0.305, 0.405, CREAM, 0, 0, 0, { in: b }); }
        B.lamp(0, 2.6, -1.0, "#ffd27a", 1.4, 8);
      },
      // neon pizzeria sidewalk: shop front, PIZZA bulb sign, a checkered table with a pizza
      pizza: (B) => {
        B.ground("concrete:#9a948a", 200, 200);
        B.facade({ style: "shop", w: 9, x: 0, z: -3.2, sign: "", floors: 2, lit: true, seed: 21, col: "#2f4a7a" });
        H.neon = B.prop.bulbSign({ x: 0, y: 3.2, z: -3.05, w: 2.6, h: 0.7, text: "PIZZA", bg: "#2a1a2a", fg: "#ff5a6a" });
        B.prop.roundTable({ x: 0, z: -1.0, r: 0.7, felt: "tiles:#c0353a:#f4efe2" });
        H.pizza = liveDisc(B, 0.5, 0, 0.775, -1.0, piePaint(true), { n: 1 });
        for (const sx of [-1, 1]) B.prop.chair({ x: sx * 1.0, z: -1.0, ry: -sx * Math.PI / 2 });
        H.thin = hide(wedge(B, 0.45, 0.03, 0.2, "#f2d06a", 0, 1.15, -0.5));
        B.lamp(0, 2.4, 0.5, "#ff8ab0", 1.4, 8); B.lamp(-2, 2.6, -1.5, "#7af0ff", 0.8, 7);
      },
      // a green stage with a giant ERIE RAILWAY pie
      pie: (B) => {
        B.set.stage({ floor: "#e8dcc8", back: "#2a5a4a" });
        B.prop.pedestal({ x: 0, z: -1.6, r: 2.3, h: 0.5 });
        B.cyl(2.05, 2.05, 0.45, "#c8843a", 0, 0.5, -1.6, { seg: 40 });
        H.pie = liveDisc(B, 2.05, 0, 0.956, -1.6, piePaint(false), { n: 8 });
        H.wedge = hide(wedge(B, 0.8, 0.1, 0.6, "#e8b866", 0, 1.0, 1.3));
        B.lamp(0, 4.5, 3, "#fff0d8", 1.6, 12);
      },
    },
    shots: (() => {
      const tRich = W(0, "richest"), tRail = W(0, "railroad."), tPrint = W(0, "printed"), tMore = W(0, "more"),
        tYork = W(1, "York,"), tYoure = W(1, "You're"), tCom = W(1, "Commodore."), tWant = W(2, "want"), tBuy = W(2, "buy"), tShare2 = W(2, "share."),
        tDir = W(3, "directors"), tBonds = W(3, "bonds"), tFifty = W(3, "fifty"), tShares3 = W(3, "shares."), tSell = W(4, "sell"), tYou4 = W(4, "you."),
        tJudge = W(5, "judge"), tStop = W(5, "stop."), tSo = W(5, "So"), tJersey = W(5, "Jersey"), tHotel = W(5, "hotel"), tSix = W(5, "six"), tCash = W(5, "cash."),
        tHow = W(6, "How"), tPrint6 = W(6, "print"), tSee = W(7, "see,"), tSlice7 = W(7, "slice"), tPie7 = W(7, "pie."), tSixteen = W(8, "sixteen"), tEight = W(8, "eight."),
        tEvery = W(8, "Every"), tThin = W(8, "thinner."), tSame = W(9, "Same"), tSmaller = W(9, "Smaller"), tCom10 = W(10, "Commodore"), tMoney = W(10, "money"), tBack = W(10, "back."),
        tPatient = W(11, "Patient"), tQuiet = W(11, "quiet"), tSh11 = W(11, "shareholder."), tPaid = W(12, "paid"), tOwn = W(12, "own"), tTreas = W(12, "treasury."),
        tPetes = W(13, "Pete's"), tBoth = W(13, "both"), tWar = W(13, "war.");
      const wheels = (f, k = 1) => H.loco.wheels.forEach((w) => { w.rotation.y = -f * 0.25 * k; });
      // certificates spewing from the funnel of the moving loco
      const spew = (f, f0, lx) => H.fly.forEach((p, i) => { const t = (f - f0 - i * 2.2) / 34; p.visible = t > 0 && t < 1.6; if (!p.visible) return;
        const a = (i * 2.39) % 6.28; p.position.set(lx - 1.2 + Math.cos(a) * 1.5 * t + 1.2 * t, 2.1 + 3.2 * t - 1.6 * t * t, Math.sin(a) * 1.2 * t + 0.4 * t); p.rotation.set(t * 5 + i, t * 3, t * 4 + i * 0.5); });
      const puffs = (f, lx) => H.smoke.forEach((p, i) => { const t = (((f + i * 8) % 48) / 48); p.visible = true; p.position.set(lx - 1.2 + 1.5 * t, 2.1 + 1.6 * t, 0); p.scale.setScalar(0.35 + 0.9 * t); });
      const rainF = (f, f0, x0, z0, top) => H.rain.forEach((p, i) => { const t = (f - f0 - i * 1.6) / 22; p.visible = t > 0; if (!p.visible) return;
        const k = Math.min(1, t); p.position.set(x0 + Math.sin(i * 1.7) * 0.7, top - (top - 0.2 - (i % 5) * 0.08) * E.easeOut(k), z0 + Math.cos(i * 2.3) * 0.5); p.rotation.set(-Math.PI / 2 * k + Math.sin(t * 6 + i) * 0.4 * (1 - k), i, t * 2 * (1 - k)); });
      const spray = (f, f0) => H.spray.forEach((p, i) => { const t = (f - f0 - i * 1.5) / 26; p.visible = t > 0 && t < 1.8; if (!p.visible) return;
        const a = -2.2 + ((i * 0.61) % 1.6); p.position.set(2.5 + Math.cos(a) * 2.0 * t, 0.6 + 2.0 * t - 1.6 * t * t, -1.1 + 1.0 * t + Math.sin(i) * 0.3 * t); p.rotation.set(t * 6 + i, t * 4, i); });
      const dirs = (S, e = ["grin", "grin", "laugh"], p = [null, null, null]) => { S.actor("drew", { x: -0.95, z: -2.0, expr: e[0], prop: p[0], look: 0.2 }); S.actor("gould", { x: 0, z: -2.05, expr: e[1], prop: p[1], look: 0 }); S.actor("fisk", { x: 0.95, z: -2.0, expr: e[2], prop: p[2], look: -0.2 }); };
      return [
        // 0 · frame 0: a fat stack of cash slams onto Vanderbilt's desk, coins jump; ONE OF AMERICA'S RICHEST
        { set: "office", f: 0, light: "interior", cam: CAM.fit([0.4, 1.35, -1.6], { w: 2.4, a0: 14, a1: 4, e0: 10, e1: 5, push: 0.18 }),
          act: (S, u, f) => { H.board.draw({ n: 0 }); const k = E.prog(f, 0, 7); H.cash.position.y = 0.81 + 1.6 * (1 - k * k); S.kick(7, 0.14); S.sfx("whoosh", 0);
            S.pop("coin", 7, 18, { x: 1.15, y: 1.3, z: -1.3, w: 0.4, h: 0.4 }); S.actor("vandy", { x: 0.1, z: -1.9, expr: f < 9 ? "stern" : "grin", prop: "fists", look: -0.2 });
            S.pop("label", tRich - 6, 60, { x: 0.4, y: 2.45, z: -1.8, w: 1.9, h: 0.4, text: "ONE OF AMERICA'S\nRICHEST", bg: GOLD, col: INK, hold: true }); } },
        // 1 · a railroad: whip to the prairie, the ERIE locomotive steams across
        { set: "rail", word: [0, "railroad."], lead: 4, trans: "whip", dir: 1, light: "day", cam: CAM.fit([0, 1.3, 0], { w: 5.4, a0: -24, a1: -14, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { const lx = 3 - (f - S.a) * 0.06; H.loco.position.x = lx; wheels(f); puffs(f, lx); } },
        // 2 · It printed more of itself: insert on the funnel — out pour share certificates instead of smoke
        { set: "rail", word: [0, "printed"], trans: "cut", light: "day", cam: CAM.fit([-1.1, 2.7, 0], { w: 3.8, a0: 14, a1: 6, e0: 2, e1: 8, push: 0.1 }),
          act: (S, u, f) => { const lx = 3 - (f - tRail + 4) * 0.06; H.loco.position.x = lx; wheels(f); spew(f, tPrint - 2, lx);
            S.pop("label", tMore - 2, 40, { x: -1.1, y: 3.9, z: 0.4, w: 1.6, h: 0.4, text: "MORE SHARES!", bg: RED, col: "#ffffff", hold: true }); } },
        // 3 · New York, 1868: dissolve to the oxblood office, wide; NEW YORK · 1868
        { set: "office", beat: 1, trans: "dissolve", light: "interior", cam: CAM.fit([-0.2, 1.5, -1.8], { w: 3.6, a0: -16, a1: -6, e0: 8, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({ n: 2 }); S.actor("vandy", { x: 0.0, z: -2.3, mode: "stroll", phase: f * 0.05, expr: "smile", look: -0.3 });
            S.pop("label", tYork - 4, 50, { x: -0.2, y: 2.75, z: -1.6, w: 2.0, h: 0.38, text: "NEW YORK · 1868", bg: CREAM, col: INK, hold: true }); } },
        // 4 · You're Cornelius Vanderbilt, the Commodore: close-up; YOU, THE COMMODORE
        { set: "office", word: [1, "You're"], light: "interior", coc: 10, cam: CAM.fit([0.0, 1.55, -2.3], { w: 1.5, a0: 8, a1: 0, elev: 2, push: 0.12 }),
          act: (S, u, f) => { H.board.draw({ n: 2 }); S.actor("vandy", { x: 0.0, z: -2.3, expr: "grin", prop: "chin", look: 0, headTilt: f > tCom ? 5 : 0 });
            S.pop("label", tYoure + 2, 30, { x: -0.35, y: 2.2, z: -2.0, w: 0.6, h: 0.24, text: "YOU", bg: GOLD, col: INK, hold: true });
            S.pop("label", tCom - 4, 40, { x: 0.0, y: 2.45, z: -2.0, w: 1.4, h: 0.3, text: "THE COMMODORE", bg: CREAM, col: INK, hold: true }); } },
        // 5 · You want the Erie Railway, so you buy every share: he points at the BUY board, BUYs pile up; bubble
        { set: "office", beat: 2, trans: "whip", dir: -1, light: "interior", cam: CAM.fit([-0.6, 1.7, -2.4], { w: 2.6, a0: -10, a1: -2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.board.draw({ n: Math.min(12, 2 + Math.floor((f - S.a) / 6)) }); S.actor("vandy", { x: 0.2, z: -2.2, expr: "laugh", prop: "point", look: -0.6 });
            S.say("Buy every share!", tBuy - 4, 36, { x: 0.55, y: AH + 0.75, z: -2.0, w: 1.0, h: 0.36, tail: "left" }); } },
        // 6 · So the directors: whip to the Erie boardroom, three directors behind the green table, grinning
        { set: "board", beat: 3, trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([0, 1.45, -1.6], { w: 3.0, a0: -8, a1: 4, e0: 8, e1: 4, push: 0.1 }),
          act: (S, u, f) => { dirs(S, ["grin", "smile", "laugh"], [null, "chin", "point"]);
            S.pop("label", tDir - 4, 40, { x: 0, y: 2.55, z: -1.8, w: 1.8, h: 0.34, text: "ERIE DIRECTORS", bg: GOLD, col: INK, hold: true }); } },
        // 7 · turn bonds into fifty thousand brand-new shares: a BOND drops into the machine, certificates spray out; 50,000 NEW SHARES
        { set: "board", word: [3, "bonds"], trans: "cut", light: "lamp", cam: CAM.fit([1.9, 1.3, -1.2], { w: 3.0, a0: 20, a1: 10, e0: 6, e1: 4, push: 0.12 }),
          act: (S, u, f) => { const k = E.prog(f, S.a, S.a + 10); H.bond.visible = k < 1; H.bond.position.y = 2.6 - 1.2 * k; H.gearA.rotation.x = f * 0.4; H.mach.position.y = (f % 4 < 2 ? 0.02 : 0);
            spray(f, S.a + 8); S.actor("fisk", { x: 1.0, z: -0.6, expr: "laugh", prop: "up", look: 0.6 });
            S.pop("label", tFifty - 2, 50, { x: 1.85, y: 2.35, z: -0.9, w: 1.5, h: 0.6, text: "50,000\nNEW SHARES", bg: RED, col: "#ffffff", hold: true }); S.kick(tFifty, 0.12); } },
        // 8 · And sell them straight to you: smash to the office, certificates rain onto Vanderbilt
        { set: "office", beat: 4, trans: "smash", light: "interior", cam: CAM.fit([0.0, 1.4, -2.0], { w: 2.6, a0: 6, a1: -2, e0: 10, e1: 6, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({ n: 12 }); rainF(f, S.a - 4, -0.1, -1.6, 3.3); S.actor("vandy", { x: -0.1, z: -1.9, expr: f > tSell + 6 ? "shock" : "grin", prop: "hold", look: 0 }); } },
        // 9 · A judge says stop: whip to the courtroom, the gavel bangs on "stop." — STOP!
        { set: "court", beat: 5, trans: "whip", dir: -1, light: "interior", cam: CAM.fit([0, 1.75, -2.4], { w: 2.4, a0: -6, a1: 2, elev: 6, push: 0.12 }),
          act: (S, u, f) => { const k = E.prog(f, tStop - 6, tStop); H.gavel.rotation.x = f < tStop ? -0.9 * Math.sin(k * Math.PI * 0.5) : 0;
            S.actor("judge", { x: -0.1, y: 0.4, z: -2.9, expr: "stern", prop: "point", look: 0.2 }); S.kick(tStop, 0.2);
            S.pop("impact", tStop, 26, { x: 0, y: 2.75, z: -2.0, w: 1.3, h: 0.5, text: "STOP!" }); } },
        // 10 · So they flee: the foggy night Hudson, a rowboat full of cash bales slides across
        { set: "river", word: [5, "So"], trans: "whip", dir: 1, light: K.light("night", { fogNear: 10, fogFar: 60, hemi: 1.6, sunI: 1.6 }), cam: CAM.fit([-1.9, 0.75, -2.5], { w: 3.0, a0: -10, a1: -2, e0: 6, e1: 4, push: 0.08 }),
          act: (S, u, f) => { const bx = -3 + (f - S.a) * 0.06; H.boat.position.set(bx, 0.05 * Math.sin(f * 0.2), -2.5); H.boat.rotation.z = 0.03 * Math.sin(f * 0.15);
            S.actor("drew", { x: bx - 0.8, y: 0.05, z: -2.3, mode: "sit", expr: "nervous", look: 0 }); S.actor("gould", { x: bx + 0.1, y: 0.05, z: -2.25, mode: "sit", expr: "stern", look: 0.3 });
            S.actor("fisk", { x: bx + 0.85, y: 0.05, z: -2.3, mode: "sit", expr: "grin", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.5), look: 0.3 }); S.pop("speed", S.a + 2, 30, { x: bx - 1.6, y: 0.6, z: -2.2, w: 1.0, h: 0.4, pop: false }); } },
        // 11 · to a Jersey City hotel: Taylor's Hotel with yellow doors; JERSEY CITY
        { set: "hotel", word: [5, "Jersey"], trans: "dissolve", light: "night", cam: CAM.fit([0, 2.3, -2.4], { w: 4.6, a0: 4, a1: -2, e0: 2, e1: 6, push: 0.06 }),
          act: (S, u, f) => { S.actor("fisk", { x: -0.4, z: -2.2, expr: "laugh", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.4), look: 0.2 });
            S.pop("label", tJersey - 2, 40, { x: 0.3, y: 2.35, z: -1.6, w: 1.8, h: 0.36, text: "JERSEY CITY", bg: CREAM, col: INK, hold: true }); } },
        // 12 · with six million dollars in cash: Fisk sits on the stack of cash bales; $6 MILLION CASH
        { set: "hotel", word: [5, "six"], trans: "cut", light: "night", coc: 9, cam: CAM.fit([1.3, 1.4, -1.6], { w: 2.4, a0: 18, a1: 8, e0: 8, e1: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("fisk", { x: 1.35, y: 1.2, z: -1.5, mode: "sit", expr: "laugh", prop: "up", look: -0.2 });
            S.pop("label", tSix - 2, 50, { x: 1.3, y: 2.95, z: -1.3, w: 1.9, h: 0.4, text: "$6 MILLION CASH", bg: GOLD, col: INK, hold: true }); S.pop("dollar", tCash - 4, 24, { x: 0.8, y: 2.3, z: -1.2, w: 0.4, h: 0.4 }); } },
        // 13 · How do you buy a company that can print itself?: dissolve to the office at night, Vanderbilt alone under drifting certificates
        { set: "office", beat: 6, trans: "dissolve", light: "night", cam: CAM.orbit([0, 1.4, -1.8], 4.0, 1.6, -14, 8, 40),
          act: (S, u, f) => { H.board.draw({ n: 12 }); H.heap.visible = true; rainF(f, S.a - 30, 0.4, -1.6, 3.4); S.actor("vandy", { x: -0.2, z: -1.5, expr: "nervous", prop: "chin", look: 0 });
            S.pop("question", tHow + 4, 50, { x: 0.25, y: AH + 0.55, z: -1.4, w: 0.35, h: 0.5, hold: true }); } },
        // 14 · You see, a share is a slice of a pie: whip to the neon pizzeria, Pete with a whole pizza
        { set: "pizza", beat: 7, trans: "whip", dir: 1, light: "neon", cam: CAM.fit([0, 1.4, -1.2], { w: 2.6, a0: -12, a1: -4, e0: 10, e1: 6, push: 0.12 }),
          act: (S, u, f) => { H.pizza.draw({ n: f >= tSlice7 ? 8 : 1 }); S.actor("pete", { x: 0, z: -1.85, expr: "smile", prop: "point", look: 0 });
            S.pop("label", tSlice7 - 2, 40, { x: 0, y: 1.25, z: -0.6, w: 1.2, h: 0.28, text: "1 SHARE = 1 SLICE", bg: GOLD, col: INK, hold: true }); } },
        // 15 · Cut the pizza into sixteen slices, not eight: top-down insert, 8 cuts become 16
        { set: "pizza", beat: 8, light: "neon", steady: true, coc: 11, cam: CAM.fit([0, 0.8, -1.0], { w: 1.5, a0: 0, a1: 6, elev: 62, push: 0.08 }),
          act: (S, u, f) => { const n = f >= tSixteen + 4 ? 16 : 8; H.pizza.draw({ n }); if (f === tSixteen + 4) S.sfx("pop", f);
            S.pop("label", tSixteen, 50, { x: 0, y: 1.2, z: -1.3, w: 0.9, h: 0.26, text: n === 16 ? "16 SLICES" : "8 SLICES", bg: n === 16 ? RED : CREAM, col: n === 16 ? "#ffffff" : INK, hold: true }); } },
        // 16 · Every slice gets thinner: Pete holds up a skinny slice, shocked
        { set: "pizza", word: [8, "Every"], trans: "smash", light: "neon", cam: CAM.fit([0, 1.45, -1.3], { w: 1.8, a0: 8, a1: 2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.pizza.draw({ n: 16 }); H.thin.visible = true; const k = E.prog(f, S.a, tThin + 4); H.thin.scale.set(1.4, 1, 1.4); H.thin.rotation.set(0, 0, 0.9 + 0.2 * k); H.thin.position.set(0.0, 1.0 + 0.25 * k, -1.45);
            S.actor("pete", { x: 0, z: -1.85, expr: f >= tThin ? "shock" : "nervous", prop: "hold", look: 0 }); S.pop("sweat", tThin, 24, { x: 0.3, y: AH + 0.25, z: -1.7, w: 0.2, h: 0.3 }); } },
        // 17 · Same pie. Smaller bites.: push THROUGH into the giant ERIE RAILWAY pie on a green stage, cuts multiplying
        { set: "pie", beat: 9, trans: "zoom", light: K.backdrop("#2a5a4a"), cam: CAM.fit([0, 1.0, -1.6], { w: 4.8, a0: -8, a1: 6, e0: 34, e1: 26, push: 0.08 }),
          act: (S, u, f) => { H.pie.draw({ n: Math.min(40, 8 + 4 * Math.floor((f - S.a) / 6)) });
            S.pop("label", tSame - 2, 30, { x: -0.6, y: 2.1, z: -0.6, w: 1.3, h: 0.34, text: "SAME PIE", bg: CREAM, col: INK, hold: true });
            S.pop("label", tSmaller - 2, 30, { x: 0.6, y: 1.7, z: -0.4, w: 1.6, h: 0.34, text: "SMALLER BITES", bg: RED, col: "#ffffff", hold: true }); } },
        // 18 · In the end, the Commodore gets most of his money back: whip to the boardroom, the treasury opens, bags fly to him
        { set: "board", beat: 10, trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([-1.4, 1.3, -1.0], { w: 3.2, a0: -18, a1: -8, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.lid.rotation.x = -1.4 * E.easeOut(E.prog(f, S.a, S.a + 12)); H.inBags.forEach((b) => { b.visible = false; });
            H.flyBags.forEach((b, i) => { const k = E.ss(E.prog(f, S.a + 8 + i * 6, S.a + 24 + i * 6)); b.visible = k > 0; b.position.set(E.lerp(-2.5, -0.55 + i * 0.12, k), 0.8 + 1.0 * Math.sin(k * Math.PI) + 0.3 * k, E.lerp(-1.6, -0.3, k)); });
            S.actor("vandy", { x: -0.6, z: -0.6, expr: "grin", prop: "hold", look: -0.6 }); S.actor("gould", { x: -1.8, z: -2.2, expr: "pained", look: 0.4 }); } },
        // 19 · his money back: close on Vanderbilt hugging the bags; MOST OF IT BACK
        { set: "board", word: [10, "money"], light: "lamp", coc: 10, cam: CAM.fit([-0.6, 1.4, -0.6], { w: 1.6, a0: 6, a1: 0, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.lid.rotation.x = -1.4; H.inBags.forEach((b) => { b.visible = false; }); H.flyBags.forEach((b, i) => { b.visible = true; b.position.set(-0.75 + i * 0.14, 1.05 + (i % 2) * 0.12, -0.35); });
            S.actor("vandy", { x: -0.6, z: -0.6, expr: "laugh", prop: "hold", look: 0 }); S.pop("coin", tBack - 2, 18, { x: -0.3, y: 2.1, z: -0.4, w: 0.3, h: 0.3 });
            S.pop("label", tMoney - 4, 40, { x: -0.6, y: 2.35, z: -0.4, w: 1.5, h: 0.3, text: "MOST OF IT BACK", bg: GOLD, col: INK, hold: true }); } },
        // 20 · Now imagine Patient Pete, a quiet Erie shareholder: dissolve to the sunny station platform; PATIENT PETE
        { set: "rail", beat: 11, trans: "dissolve", light: "golden", cam: CAM.fit([0.6, 1.3, 2.4], { w: 3.0, a0: -14, a1: -6, e0: 6, e1: 3, push: 0.1 }),
          act: (S, u, f) => { H.loco.position.x = 0.5; S.actor("pete", { x: 0.6, y: 0.35, z: 2.5, expr: "smile_closed", prop: "hold", look: 0 });
            S.pop("label", tPatient - 4, 50, { x: 0.6, y: 2.55, z: 2.7, w: 1.5, h: 0.34, text: "PATIENT PETE", bg: GOLD, col: INK, hold: true }); } },
        // 21 · a quiet Erie shareholder: close, Pete proudly shows his one ERIE share
        { set: "rail", word: [11, "quiet"], light: "golden", coc: 11, cam: CAM.fit([0.6, 1.55, 2.5], { w: 1.4, a0: 6, a1: 0, elev: 2, push: 0.12 }),
          act: (S, u, f) => { H.loco.position.x = 0.5; H.petecert.visible = true; H.petecert.position.set(0.6, 1.3, 2.75);
            S.actor("pete", { x: 0.6, y: 0.35, z: 2.5, expr: "smile", prop: "hold", look: 0 }); S.pop("label", tSh11 - 2, 40, { x: 0.6, y: 2.4, z: 2.7, w: 1.3, h: 0.28, text: "1 ERIE SHARE", bg: CREAM, col: GREEN, hold: true }); } },
        // 22 · That deal was paid from the Erie's own treasury: smash to the boardroom in red, the empty chest; = SHAREHOLDERS' MONEY
        { set: "board", beat: 12, trans: "smash", light: "danger", cam: CAM.fit([-2.5, 0.8, -1.6], { w: 2.0, a0: -10, a1: 2, e0: 22, e1: 14, push: 0.16, roll: 3 }),
          act: (S, u, f) => { H.lid.rotation.x = -1.4; H.inBags.forEach((b) => { b.visible = false; });
            S.pop("label", tPaid - 2, 70, { x: -2.5, y: 1.7, z: -1.2, w: 1.5, h: 0.34, text: "ERIE TREASURY", bg: GOLD, col: INK, hold: true });
            S.pop("label", tOwn - 2, 40, { x: -2.5, y: 1.3, z: -1.0, w: 1.8, h: 0.4, text: "= THE SHAREHOLDERS'\nMONEY", bg: RED, col: "#ffffff", hold: true }); S.kick(tTreas, 0.1); } },
        // 23 · Pete's slice: whip to the giant pie, Pete holds his slice in front of it (the gap shows in the pie)
        { set: "pie", beat: 13, trans: "whip", dir: 1, light: K.backdrop("#2a5a4a"), cam: CAM.fit([0, 1.3, 0.9], { w: 2.4, a0: 8, a1: 2, e0: 8, e1: 5, push: 0.1 }),
          act: (S, u, f) => { H.pie.draw({ n: 10, gap: 0.6 }); H.wedge.visible = true; H.wedge.position.set(0.05, 0.95, 1.4); H.wedge.rotation.set(0, 0, 0.6);
            S.actor("pete", { x: 0, z: 1.1, expr: "smile", prop: "hold", look: 0 }); } },
        // 24 · both sides of the war: the Commodore and Fisk lean in from both sides — CHOMP on "war.", the slice is gone
        { set: "pie", word: [13, "both"], trans: "cut", light: K.backdrop("#2a5a4a"), cam: CAM.fit([0, 1.35, 1.0], { w: 3.0, a0: -4, a1: 2, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.pie.draw({ n: 10, gap: 0.6 }); const gone = f >= tWar; H.wedge.visible = !gone; H.wedge.position.set(0.05, 0.95, 1.4); H.wedge.rotation.set(0, 0, 0.6);
            const k = E.ss(E.prog(f, S.a, tWar)); S.actor("vandy", { x: E.lerp(-1.6, -0.75, k), z: 1.3, expr: gone ? "laugh" : "grin", prop: gone ? "hold" : "point", look: 0.6 });
            S.actor("fisk", { x: E.lerp(1.6, 0.75, k), z: 1.3, expr: gone ? "laugh" : "grin", prop: gone ? "hold" : "point", look: -0.6 });
            S.actor("pete", { x: 0, z: 1.1, expr: gone ? "shock" : "nervous", prop: gone ? "shrug" : "hold", look: 0 });
            S.kick(tWar, 0.3); S.pop("impact", tWar, 26, { x: 0, y: 2.45, z: 1.4, w: 1.3, h: 0.5, text: "CHOMP!" }); S.pop("puff", tWar, 16, { x: 0, y: 1.1, z: 1.5, w: 1.0, h: 0.7 }); } },
        // 25 · Follow…: calm golden station platform, Pete faces us pointing up at the follow card, framed low
        { set: "rail", word: [14, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.6, 2.25, 2.4], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.loco.position.x = 0.5; S.actor("pete", { x: 0.6, y: 0.35, z: 2.6, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
