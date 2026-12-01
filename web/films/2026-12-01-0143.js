// "The Can of Paint" — Cooper, Dimitrov & Rau ("A Rose.com by Any Other Name", Journal of Finance 2001): in the late-1990s
// internet boom, firms that changed their names to dotcom names earned cumulative abnormal returns of about 74 percent in
// the 10 days around the announcement, similar across firms regardless of their involvement with the Internet. After the
// 2000 crash (Cooper, Khorana, Osobov, Patel & Rau, J. Corporate Finance 2005) investors reacted positively to firms that
// REMOVED dot com from their names. Bixby Screws, Dave the sign painter and the pizza place are invented illustrations.
// Worlds: a red-brick screw factory yard (ladder, smokestack, big BIXBY SCREWS sign that grows a red ".COM"), a 1999 home
// office (periwinkle walls, beige CRT with a ticker), the factory floor (conveyor of screws, crates, a giant screw for the
// payoff), a researchers' library study at night (green chalk screen, paper stacks), a pizza shop on a village street
// (analogy: GOURMET painted over the door, a line round the block), and a purple label stage (metaphor: a giant tin can
// whose shiny label buyers adore while THE BOOKS gather dust; a soap bubble that bursts in 2000).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const PI = Math.PI;
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#d23a3a", GREEN = "#2f9a5a", CREAM = "#f4ecd8", NAVY = "#1f3a6a";
  const PURPLE = K.backdrop("#5a3aa8");

  const tt = (B, s, bg, fg, pw, ph, font = "Arial") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = Math.max(6, Math.min(16, h * 0.06)); g.strokeRect(10, 10, w - 20, h - 20);
    const lines = s.split("\n"); let fs = Math.round((h * 0.56) / lines.length); g.font = `bold ${fs}px ${font}`;
    const mw = Math.max(...lines.map((l) => g.measureText(l).width)); if (mw > w * 0.86) fs = Math.floor((fs * w * 0.86) / mw);
    g.font = `bold ${fs}px ${font}`; g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12 + 4));
    const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const center = (c, txt, x, y, fs, col, font = "Arial") => { c.fillStyle = col; c.font = `bold ${fs}px ${font}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, x, y); };

  // the factory sign: navy BIXBY SCREWS, a red brush-painted .COM that is revealed (com 0..1) or wiped (wipe 0..1)
  const signPaint = (c, w, h, q) => { c.fillStyle = CREAM; c.fillRect(0, 0, w, h); c.strokeStyle = NAVY; c.lineWidth = 16; c.strokeRect(8, 8, w - 16, h - 16);
    center(c, "BIXBY SCREWS", w * 0.4, h * 0.54, Math.round(h * 0.5), NAVY, "Arial Black");
    const k = q.com ?? 0, wp = q.wipe ?? 0; if (k > 0 && wp < 1) { c.save(); c.beginPath(); c.rect(w * 0.76, 0, w * 0.24 * k, h); c.clip(); c.globalAlpha = 1 - wp;
      center(c, ".COM", w * 0.875, h * 0.54, Math.round(h * 0.5), RED, "Arial Black"); c.restore();
      if (wp > 0) { c.fillStyle = `rgba(244,236,216,${Math.min(1, wp * 1.3)})`; c.fillRect(w * 0.76, h * 0.12, w * 0.24 * Math.min(1, wp * 1.2), h * 0.76); } } };
  const gourmetPaint = (c, w, h, q) => { c.clearRect(0, 0, w, h); c.fillStyle = "#2f6a4a"; c.fillRect(0, 0, w, h); const k = q.k ?? 0; if (k <= 0) return;
    c.save(); c.beginPath(); c.rect(0, 0, w * k, h); c.clip(); c.font = `italic bold ${Math.round(h * 0.7)}px Georgia`; c.fillStyle = GOLD; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Gourmet", w / 2, h * 0.55); c.restore(); };
  const canPaint = (c, w, h, q) => { c.fillStyle = "#fff4d8"; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, h * 0.16); c.fillRect(0, h * 0.84, w, h * 0.16);
    center(c, "BIXBY", w / 2, h * 0.27, Math.round(h * 0.12), NAVY, "Arial Black"); center(c, "SCREWS", w / 2, h * 0.47, Math.round(h * 0.22), NAVY, "Arial Black");
    if (q.com) { center(c, ".COM", w / 2, h * 0.7, Math.round(h * 0.2), RED, "Arial Black"); c.fillStyle = GOLD; for (let i = 0; i < 6; i++) { const a = i * 1.1 + (q.s ?? 0); c.beginPath(); c.arc(w * (0.15 + 0.7 * ((i * 0.37) % 1)), h * (0.62 + 0.15 * Math.sin(a)), h * 0.025, 0, 7); c.fill(); } } };

  const flat = (x) => 0.32 + 0.015 * Math.sin(x * 22);
  const fast = (x) => 0.12 + 0.78 * x * x;
  const leap = (x) => (x < 0.6 ? 0.3 + 0.012 * Math.sin(x * 22) : Math.min(0.95, 0.3 + (x - 0.6) * 1.9));
  const again = (x) => (x < 0.22 ? 0.85 - x * 2.4 : x < 0.62 ? 0.33 + 0.012 * Math.sin(x * 22) : Math.min(0.85, 0.33 + (x - 0.62) * 1.6));
  const study = (x) => (x < 0.45 ? 0.25 + 0.015 * Math.sin(x * 18) : Math.min(0.95, 0.25 + (x - 0.45) * 1.5));

  return {
    cast: {
      dave: { jacket: "#f4efe2", pants: "#e8e2d2", boots: "#5a3a24", hat: "cap", cap: RED, skin: "#f0c09a", moustache: "#6a3a1a", buttons: "#3a6ab8", patch: "#3a6ab8" },
      you: { jacket: "#3a6a9a", pants: "#c8b48a", boots: "#3a2418", hat: "hair", hair: "#5a3418", skin: "#f5c9a0", buttons: "#e8e0c8" },
      worker: { jacket: "#e07a2a", pants: "#3a4a6a", boots: "#2a1a14", hat: "hardhat", skin: "#c89068" },
      chef: { jacket: "#f8f6f0", pants: "#2a2d36", boots: "#1a1a1e", hat: "cap", cap: "#f8f6f0", skin: "#f0c8a8", moustache: "#2a1a10", buttons: RED },
      c1: { jacket: "#d84a8a", pants: "#3b3f52", boots: "#3a2418", dress: "#d84a8a", hat: "hair", hair: "#a0522d", skin: "#ffe2c2" },
      c2: { jacket: "#3a8a6a", pants: "#6a4a2a", boots: "#2a1a14", hat: "cap", cap: "#e8b83a", skin: "#8a5a3a" },
      c3: { jacket: "#8a6ad8", pants: "#2a2d36", boots: "#1a1a1e", hat: "beanie", cap: "#3a8a6a", skin: "#f0c8a8" },
      c4: { jacket: "#e8b83a", pants: "#3a3a40", boots: "#2a1a14", hat: "hair", hair: "#1a1a1a", skin: "#c89068" },
      c5: { jacket: "#4a8ad0", pants: "#c8b48a", boots: "#3a2418", hat: "bowler", skin: "#f5c9a0", moustache: "#5a3418" },
    },
    sets: {
      // the factory yard: red-brick block, the big sign, a ladder at the right end, a smokestack, a paint can
      yard: (B) => {
        B.set.landscape({ kind: "meadow", count: 14, clear: 12, seed: 4 });
        B.box(28, 0.03, 16, "asphalt", 0, 0, 3);
        B.box(11, 5.2, 5, "brick:#a5503a", 0, 0, -4.5); B.box(11.3, 0.3, 5.3, "concrete:#b8b0a4", 0, 5.2, -4.5);
        for (const x of [-4.2, -2.4, 2.4]) for (const y of [1.2]) B.plate(1.2, 1.3, "glass:#9ac4e0", x, y + 0.65, -1.98, { d: 0.04, edge: "#3a3a40" });
        B.plate(2.0, 2.4, "metal:#7a8088", -0.2, 1.2, -1.97, { d: 0.05, edge: "#3a3a40" }); B.plate(1.6, 0.3, tt(B, "LOADING", "#e8b83a", INK, 1.6, 0.3), -0.2, 2.6, -1.95, { d: 0.02, edge: INK });
        H.sign = live(B, 5.6, 1.0, 0, 3.75, -1.95, signPaint, { frame: NAVY, init: {} });
        B.cyl(0.55, 0.65, 10, "brick:#8a3a2a", -4.4, 0, -6.2, { seg: 16 }); B.cyl(0.62, 0.62, 0.3, "#3a3a40", -4.4, 10, -6.2, { seg: 16 });
        H.ladder = B.dyn(B.grp(3.2, 0, -1.15, 0, 1)); H.ladder.rotation.x = -0.19;
        for (const sx of [-0.28, 0.28]) B.box(0.07, 4.3, 0.07, "#c8ccd4", sx, 0, 0, { in: H.ladder }); for (let i = 1; i < 12; i++) B.box(0.56, 0.05, 0.06, "#c8ccd4", 0, i * 0.36, 0, { in: H.ladder });
        H.can = B.dyn(B.grp(2.3, 0, -0.6, 0, 1)); B.cyl(0.18, 0.18, 0.34, "metal:#c8ccd4", 0, 0, 0, { in: H.can, seg: 16 }); B.cyl(0.185, 0.185, 0.04, RED, 0, 0.3, 0, { in: H.can, seg: 16 }); B.cyl(0.186, 0.186, 0.12, RED, 0, 0.1, 0, { in: H.can, seg: 16 });
        H.lid = B.dyn(B.grp(0, 0.35, 0, 0, 1)); H.can.add(H.lid); B.cyl(0.19, 0.19, 0.03, "metal:#a8acb4", 0, 0, 0, { in: H.lid, seg: 16 });
        B.prop.crate({ x: -3.6, z: -1.2, size: 0.8, label: "SCREWS" }); B.prop.crate({ x: -2.8, z: -1.0, size: 0.6, label: "SCREWS" }); B.prop.barrel({ x: 4.6, z: -1.3 });
        B.prop.lampPost({ x: -5.6, z: 1.5 }); B.prop.car({ x: -2.5, z: 5.5, ry: 0.3, col: "#3a8a6a" }); B.prop.fence({ x: 6.5, z: -1.5, len: 4 });
      },
      // 1999 home office: periwinkle walls, beige CRT on a desk, a mug, a plant, a modem box
      office: (B) => {
        B.set.room({ style: "office", w: 7, d: 6, h: 3.2, door: false, wall: "wallpaper:#7a8ac8", floor: "carpet:#8a8a96", windows: [-2.2] });
        B.prop.desk({ x: 0.8, z: -1.7, w: 2.0, col: "floor:#c8a878" });
        B.box(0.72, 0.6, 0.62, "#d8d0b8", 0.95, 0.81, -1.85); H.mon = B.prop.screen({ x: 0.95, y: 0.86, z: -1.53, w: 0.58, h: 0.44, frame: "#d8d0b8", label: "BXBY", curve: flat });
        B.box(0.6, 0.04, 0.22, "#e8e0c8", 0.95, 0.81, -1.2); B.box(0.3, 0.06, 0.2, "#2a2d36", 0.2, 0.81, -1.4); B.cyl(0.05, 0.05, 0.12, RED, 1.55, 0.81, -1.3, { seg: 12 });
        B.prop.chair({ x: -0.15, z: -1.1, ry: 0.5, col: "#2a2d36" });
        B.prop.plant({ x: -2.8, z: -2.6 }); B.prop.shelf({ x: 2.6, z: -2.75, w: 1.2, h: 1.8 });
        B.plate(1.0, 0.6, tt(B, "Y2K\nREADY?", "#fff4c8", INK, 1.0, 0.6), -0.9, 1.9, -2.98, { d: 0.02, edge: INK });
        B.prop.lamp({ kind: "desk", x: 1.7, y: 0.81, z: -1.9, glow: "#ffe8b0" }); B.lamp(0, 2.8, 1.5, "#fff4e0", 3.5, 10);
      },
      // the factory floor: a conveyor of screws, crates, the giant screw over a plank for the payoff
      floor: (B) => {
        B.set.room({ style: "factory", w: 9, d: 7, h: 4.4, door: false });
        B.box(6.4, 0.8, 0.9, "metal:#5a5e66", 0, 0, -1.7); B.box(6.6, 0.06, 0.8, "#2a2d36", 0, 0.8, -1.7);
        H.screws = []; for (let i = 0; i < 16; i++) { const g = B.dyn(B.grp(0, 0.86, -1.7, 0, 1)); B.cyl(0.035, 0.03, 0.2, "metal:#b8bcc4", 0, 0, 0, { in: g, seg: 8 }); B.cyl(0.08, 0.08, 0.04, "metal:#c8ccd4", 0, 0.2, 0, { in: g, seg: 12 }); H.screws.push(g); }
        for (const [x, z, s] of [[-3.4, -3.0, 0.9], [-2.4, -3.0, 0.7], [3.4, -3.0, 0.9]]) B.prop.crate({ x, z, size: s, label: "SCREWS" });
        B.plate(3.6, 0.6, tt(B, "BIXBY SCREWS · SINCE 1952", CREAM, NAVY, 3.6, 0.6), 0, 3.2, -3.45, { d: 0.03, edge: NAVY });
        H.giant = B.dyn(B.grp(1.7, 0.5, 0.3, 0, 1)); B.cyl(0.16, 0.12, 1.5, "metal:#b8bcc4", 0, 0, 0, { in: H.giant, seg: 12 }); for (let i = 0; i < 6; i++) B.cyl(0.24, 0.24, 0.04, "metal:#a8acb4", 0, 0.15 + i * 0.22, 0, { in: H.giant, seg: 14 });
        B.cyl(0.42, 0.42, 0.16, "metal:#c8ccd4", 0, 1.5, 0, { in: H.giant, seg: 20 }); B.box(0.6, 0.05, 0.1, "#3a3a40", 0, 1.64, 0, { in: H.giant });
        B.box(1.6, 0.5, 1.1, "planks:#a87a4a", 1.7, 0, 0.3);
        H.cable = B.dyn(B.grp(-1.6, 0, -0.2, 0, 1)); B.box(0.6, 0.45, 0.5, "#d8d0b8", 0, 0, 0, { in: H.cable }); B.plate(0.4, 0.3, "#13202b", 0, 0.24, 0.26, { in: H.cable, d: 0.01 });
        B.prop.lamp({ kind: "hang", x: -1.5, y: 4.4, z: -1.5, col: "#3a3a40", cord: 1.2 }); B.prop.lamp({ kind: "hang", x: 1.5, y: 4.4, z: -1.5, col: "#3a3a40", cord: 1.2 });
        B.lamp(0, 3.2, 1.5, "#fff4e0", 3.5, 10);
      },
      // the researchers' study at night: books, a desk under a lamp, paper stacks, a green chalk screen
      study: (B) => {
        B.set.room({ style: "library", w: 7, d: 6, h: 3.4, door: false, windows: [2.4] });
        B.prop.desk({ x: 0.9, z: -1.6, w: 1.8, col: "floor:#5a3a24" });
        for (const [x, n] of [[0.4, 9], [0.75, 6], [1.4, 11]]) for (let i = 0; i < n; i++) B.box(0.42, 0.035, 0.3, i % 3 ? "#f4efe2" : "#e8e0c8", x + (i % 2) * 0.02, 0.81 + i * 0.037, -1.6);
        B.prop.lamp({ kind: "desk", x: 1.75, y: 0.81, z: -1.9, glow: "#ffd28a", intensity: 6 });
        H.board = B.prop.screen({ x: -1.2, z: -2.85, w: 2.1, h: 1.35, y0: 1.0, frame: "#5a3a24", bg: "#1e3a2a", line: GOLD, label: "FIRMS + .COM", curve: study });
        B.plate(0.9, 0.5, tt(B, "J. FINANCE\n2001", CREAM, INK, 0.9, 0.5), 0.9, 1.55, -2.95, { d: 0.02, edge: INK });
        B.prop.globe({ x: -2.6, z: -2.2 }); B.lamp(0, 2.8, 1.5, "#ffe0b0", 2.5, 9);
      },
      // a pizza shop at the end of a village street: green door, striped awning, PIZZA sign, GOURMET painted over the door
      pizza: (B) => {
        B.set.street({ style: ["shop", "village"], seed: 21, signs: ["BAKERY", "", "BOOKS", "", "TOYS", ""] });
        B.box(6.4, 3.9, 0.4, "plaster:#e8d2a0", 0, 0, -3.2);
        H.pdoor = B.prop.door({ x: 0.0, z: -2.98, w: 1.1, h: 2.1, col: "planks:#2f6a4a" });
        for (const sx of [-1, 1]) B.plate(1.5, 1.2, "glass:#9ac4e0", sx * 1.9, 1.5, -2.98, { d: 0.04, edge: "#2f6a4a" });
        B.box(6.6, 0.12, 1.1, "stripes:#2f8a4a:#f4efe2", 0, 2.12, -2.5);
        B.plate(2.6, 0.62, tt(B, "PIZZA", RED, "#ffffff", 2.6, 0.62), 0, 3.4, -2.97, { d: 0.04, edge: "#ffffff" });
        H.gourmet = live(B, 2.4, 0.5, 0, 2.72, -2.97, gourmetPaint, { frame: "#2f6a4a", init: {} });
        B.prop.table({ x: -2.1, z: -1.7, w: 1.0, d: 0.7, h: 0.8, col: "#f4efe2" });
        B.cyl(0.32, 0.32, 0.04, "#e8b860", -2.25, 0.8, -1.7, { seg: 24 }); B.cyl(0.27, 0.27, 0.045, "#d0442a", -2.25, 0.81, -1.7, { seg: 24 }); B.ball(0.14, "#f4e6c8", -1.8, 0.86, -1.7, { sy: 0.7 });
        H.bucket = B.dyn(B.grp(1.3, 0, -2.4, 0, 1)); B.cyl(0.16, 0.14, 0.3, "metal:#c8ccd4", 0, 0, 0, { in: H.bucket, seg: 14 }); B.cyl(0.161, 0.161, 0.06, GOLD, 0, 0.25, 0, { in: H.bucket, seg: 14 });
        B.prop.crate({ x: 1.45, z: -2.3, size: 0.4 }); B.prop.lampPost({ x: -3.6, z: 0.8 });
      },
      // purple label stage: a giant tin can on a pedestal with a shiny label; THE BOOKS on a little stand, dusty; a soap bubble
      label: (B) => {
        B.set.stage({ floor: "#2a2140", back: "#5a3aa8" });
        B.prop.pedestal({ x: 0, z: -1.2, r: 1.4, h: 0.5, col: "#f4efe2", trim: GOLD });
        B.cyl(0.95, 0.95, 2.3, "metal:#c8ccd4", 0, 0.5, -1.2, { seg: 32 }); B.cyl(0.98, 0.98, 0.08, "metal:#a8acb4", 0, 2.8, -1.2, { seg: 32 });
        H.canLabel = live(B, 1.7, 1.5, 0, 1.65, -0.22, canPaint, { frame: GOLD, init: { com: true } });
        H.bubble = B.dyn(B.grp(0, 1.7, -1.2, 0, 1)); const bm = new B.THREE.MeshToonMaterial({ color: "#bfe8ff", transparent: true, opacity: 0.28 }); B.ball(2.1, bm, 0, 0, 0, { in: H.bubble, cast: false, seg: 32 });
        B.ball(0.25, "#ffffff", -0.9, 1.0, 1.6, { in: H.bubble, cast: false, sy: 0.6 }); H.bubble.visible = false;
        H.bubbleTag = B.dyn(B.plate(1.0, 0.4, tt(B, "DOT-COM", "#bfe8ff", NAVY, 1.0, 0.4), 0, 3.95, -1.0, { d: 0.02, edge: NAVY })); H.bubbleTag.visible = false;
        B.prop.pedestal({ x: 3.0, z: 0.2, r: 0.5, h: 0.75, col: "#6a5a7a", trim: "#8a8a94" });
        H.books = B.dyn(B.grp(3.0, 0.75, 0.2, -0.3, 1)); B.box(0.9, 0.22, 0.65, "#5a3a24", 0, 0, 0, { in: H.books }); B.box(0.84, 0.18, 0.6, "#efe6d0", 0.03, 0.02, 0, { in: H.books });
        B.plate(0.7, 0.4, tt(B, "THE\nBOOKS", "#5a3a24", GOLD, 0.7, 0.4), 0, 0.225, 0, { in: H.books, d: 0.01, rx: -PI / 2, edge: GOLD });
        B.lamp(0, 5, 3, "#fff0ff", 6, 18);
      },
    },
    shots: (() => {
      const tNin = W(0, "nineties,"), tPaint = W(0, "paint."), tYou = W(1, "you"), tSleepy = W(1, "sleepy"), tYears = W(2, "years.");
      const tDave = W(3, "Dave"), tDot = W(3, "dot"), tCom = W(3, "com."), tScrews = W(4, "screws,"), tFactory = W(4, "factory,"), tLeap = W(4, "leap."), tSign = W(5, "sign?");
      const tFirms = W(6, "firms"), tTen = W(7, "ten"), tSeventy = W(7, "seventy-four"), tBarely = W(7, "barely"), tGourmet = W(8, "Gourmet"), tDough = W(8, "dough,"), tLine = W(8, "line.");
      const tLabel = W(9, "label,"), tBooks = W(9, "books."), tTwo = W(10, "two"), tBurst = W(10, "burst."), tPainted = W(11, "painted"), tOff = W(11, "off."), tAgain = W(12, "again."), tTime = W(13, "time.");
      const lad = (S, y, o = {}) => S.actor("dave", { x: 3.2, y, z: -0.95 - 0.19 * y, look: -0.3, ...o });
      const belt = (f) => H.screws.forEach((g, i) => { g.position.x = ((i * 0.41 + f * 0.018) % 6.4) - 3.2; });
      const buyers = (S, f, expr = "grin") => { [["c1", -2.4, 0.5, 0.7], ["c4", -1.5, 1.1, 0.5], ["c5", 1.6, 1.0, -0.6]].forEach(([id, x, z, lk]) => S.actor(id, { x, z, expr, look: lk, prop: expr === "shock" ? "fists" : "point", key: "b" + id })); };
      return [
        // 0 · frame 0: a paint can flies up from below, the camera rides it up to Dave on the ladder who catches it
        { set: "yard", f: 0, light: "golden", steady: true, cam: CAM.move({ p: [2.0, 1.0, 3.2], t: [2.6, 1.2, -1.0], fov: 46 }, { p: [1.6, 3.0, 2.6], t: [3.0, 3.1, -1.4], fov: 44 }, "ss"),
          act: (S, u, f) => { const k = E.ss(E.prog(f, 0, 26)); H.can.position.set(E.lerp(2.3, 2.9, k), 0.3 + 3.0 * Math.sin(k * PI * 0.5) - (k > 0.98 ? 0 : 0), E.lerp(-0.6, -1.0, k)); H.can.rotation.z = 6 * (1 - k);
            lad(S, 1.6, { expr: f < 26 ? "nervous" : "grin", prop: f < 22 ? "up" : "hold" }); S.pop("label", tNin - 4, 34, { x: 1.4, y: 3.9, z: -0.6, w: 1.5, h: 0.42, text: "LATE 1990s", bg: "#ffffff", col: INK }); } },
        // 1 · the fastest way to raise a stock price: whip to the beige CRT — a line shoots up
        { set: "office", word: [0, "fastest"], lead: 3, trans: "whip", dir: 1, steady: true, coc: 11, light: "office", cam: CAM.fit([0.95, 1.08, -1.53], { w: 0.95, a0: -6, a1: -2, elev: 2, push: 0.12 }),
          act: (S, u, f) => { H.mon.draw({ curve: fast, ck: "fast", t: E.ss(E.prog(f, S.a, W(0, "price") + 6)), label: "STOCK PRICE" }); S.pop("arrow", W(0, "price"), 26, { x: 1.4, y: 1.25, z: -1.4, w: 0.18, h: 0.3, dir: "up" }); } },
        // 2 · was a can of paint.: insert — Dave pries the lid; it pops, drips; PAINT?!
        { set: "yard", word: [0, "was"], lead: 2, steady: true, coc: 10, light: "golden", cam: CAM.fit([3.0, 2.65, -1.2], { w: 1.4, a0: -14, a1: -8, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.can.position.set(2.75, 2.05, -1.05); const k = E.back(E.prog(f, tPaint - 6, tPaint + 2)); H.lid.position.y = 0.35 + 0.45 * k; H.lid.position.x = -0.55 * k; H.lid.rotation.z = 1.2 * k;
            lad(S, 1.6, { expr: f >= tPaint ? "laugh" : "grin", prop: "hold" }); S.kick(tPaint, 0.1); S.pop("impact", tPaint, 26, { x: 2.5, y: 3.45, z: -0.8, w: 1.1, h: 0.42, text: "PAINT?!" }); } },
        // 3 · Imagine you own shares: dissolve to the 1999 home office — YOU with a mug, the CRT behind
        { set: "office", word: [1, "Imagine"], lead: 3, trans: "dissolve", light: "office", cam: CAM.fit([0.3, 1.35, -1.2], { w: 3.0, a0: -14, a1: -6, elev: 5, push: 0.08 }),
          act: (S, u, f) => { H.mon.draw({ curve: flat, ck: "flat", label: "BXBY" }); S.actor("you", { x: -0.1, z: -0.8, expr: "smile", prop: "hold", look: 0.2 });
            S.pop("label", tYou - 2, 40, { x: -0.1, y: AH + 0.85, z: -0.7, w: 0.8, h: 0.36, text: "YOU", bg: GOLD, col: INK }); } },
        // 4 · in Bixby Screws, a sleepy screw maker.: whip to the yard in cold morning light — the sign, the stack; Zzz
        { set: "yard", word: [1, "Bixby"], lead: 3, trans: "whip", dir: -1, light: "cold", cam: CAM.fit([0, 2.8, -2.0], { w: 7.2, a0: 6, a1: 2, e0: 2, e1: 5, push: 0.05 }),
          act: (S, u, f) => { H.sign.draw({}); H.can.position.set(2.3, 0, -0.6); S.pop("zz", tSleepy - 2, 40, { x: 1.2, y: 4.8, z: -1.6, w: 0.8, h: 0.8 }); S.pop("smoke", S.a + 4, 60, { x: -4.4, y: 10.5, z: -6.0, w: 1.6, h: 1.2 }); } },
        // 5 · The price: insert on the CRT — a flat line, ticker unchanged
        { set: "office", word: [2, "The"], lead: 3, steady: true, coc: 11, light: "office", cam: CAM.fit([0.95, 1.08, -1.53], { w: 0.9, a0: 4, a1: 1, elev: 1, push: 0.1 }),
          act: (S, u, f) => { H.mon.draw({ curve: flat, ck: "flat", t: E.ss(E.prog(f, S.a, S.a + 20)), label: "BXBY", ticker: "BXBY  10.00  +0.00" }); } },
        // 6 · hasn't moved in years.: you, dozing in the chair; Zzz
        { set: "office", word: [2, "moved"], lead: 3, light: "office", cam: CAM.fit([-0.15, 1.05, -1.1], { w: 2.0, a0: 18, a1: 12, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.mon.draw({ curve: flat, ck: "flat", label: "BXBY" }); S.actor("you", { x: -0.15, z: -1.0, expr: "dazed", mode: "sit", look: 0.3, headTilt: 0.15 });
            S.pop("zz", tYears - 4, 34, { x: 0.2, y: 1.85, z: -0.9, w: 0.45, h: 0.45 }); } },
        // 7 · Then Dave the sign painter: whip to the yard — Dave strides in with his paint can; DAVE
        { set: "yard", word: [3, "Then"], lead: 3, trans: "whip", dir: 1, light: "golden", cam: CAM.fit([1.6, 1.4, -0.2], { w: 3.4, a0: -16, a1: -8, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.sign.draw({}); const k = E.ss(E.prog(f, S.a, S.a + 30)); S.actor("dave", { x: E.lerp(-0.4, 2.4, k), z: -0.4, side: k < 1, mode: k < 1 ? "march" : "stand", phase: f * 0.06, expr: "grin", prop: k < 1 ? undefined : "hold", look: -0.2 });
            H.can.position.set(2.3, 0, -0.6); S.pop("label", tDave - 2, 40, { x: 1.4, y: AH + 0.9, z: -0.2, w: 0.95, h: 0.38, text: "DAVE", bg: RED, col: "#ffffff" }); } },
        // 8 · climbs a ladder and adds three letters:: Dave climbs; the camera tilts up with him
        { set: "yard", word: [3, "climbs"], lead: 3, light: "golden", cam: CAM.keys([[0, { p: [1.4, 1.8, 3.0], t: [2.8, 1.9, -1.2], fov: 44 }], [1, { p: [1.0, 3.4, 2.6], t: [2.4, 3.4, -1.4], fov: 44 }]]),
          act: (S, u, f) => { H.sign.draw({}); const y = 2.0 * E.ss(E.prog(f, S.a, W(3, "three"))); lad(S, y, { expr: "grin", prop: "up", mode: "march", phase: f * 0.05 });
            S.pop("label", W(3, "three") - 2, 36, { x: 0.8, y: 4.6, z: -1.6, w: 1.2, h: 0.36, text: "3 LETTERS", bg: "#ffffff", col: INK }); } },
        // 9 · dot com.: insert on the sign — the red .COM is brushed on; sparks
        { set: "yard", word: [3, "dot"], lead: 2, steady: true, coc: 10, light: "golden", cam: CAM.fit([1.7, 3.6, -1.95], { w: 3.0, a0: -10, a1: -5, elev: -2, push: 0.1 }),
          act: (S, u, f) => { H.sign.draw({ com: Math.round(20 * E.ss(E.prog(f, tDot - 2, tCom + 4))) / 20 }); lad(S, 2.0, { expr: "laugh", prop: "point", look: -0.6 });
            S.kick(tCom, 0.1); S.pop("sparks", tCom, 22, { x: 2.0, y: 3.8, z: -1.7, w: 1.4, h: 0.6, col: GOLD }); } },
        // 10 · Same screws, same factory,: dissolve to the factory floor — the conveyor rolls on unchanged
        { set: "floor", word: [4, "Same"], lead: 3, trans: "dissolve", light: "interior", cam: CAM.fit([0, 1.3, -1.5], { w: 4.4, a0: -10, a1: -3, elev: 8, push: 0.06 }),
          act: (S, u, f) => { belt(f); H.giant.position.y = 3.2; S.actor("worker", { x: -1.4, z: -0.9, expr: "neutral", prop: "hold", look: 0.3 });
            S.pop("label", tScrews - 3, 30, { x: 0.8, y: 1.9, z: -1.2, w: 1.4, h: 0.38, text: "SAME SCREWS", bg: "#ffffff", col: INK });
            S.pop("label", tFactory - 3, 30, { x: 0.8, y: 2.45, z: -1.2, w: 1.6, h: 0.38, text: "SAME FACTORY", bg: GOLD, col: INK }); } },
        // 11 · and your shares leap.: smash to the office — the line leaps, you jump up laughing; coins
        { set: "office", word: [4, "and"], lead: 2, trans: "smash", light: "office", cam: CAM.fit([0.45, 1.3, -1.25], { w: 2.5, a0: -16, a1: -10, elev: 3, push: 0.1 }),
          act: (S, u, f) => { H.mon.draw({ curve: leap, ck: "leap", t: E.ss(E.prog(f, S.a, tLeap + 2)), label: "BXBY", ticker: f >= tLeap ? "BXBY  ▲ LEAP" : "BXBY  10.00" });
            S.actor("you", { x: -0.1, z: -0.8, expr: f >= tLeap ? "laugh" : "shock", prop: f >= tLeap ? "fists" : "point", look: 0.5 });
            S.kick(tLeap, 0.12); S.pop("arrow", tLeap - 2, 26, { x: 1.4, y: 1.5, z: -1.3, w: 0.25, h: 0.45, dir: "up" }); for (let i = 0; i < 3; i++) S.pop("coin", tLeap + i * 4, 16, { x: -0.4 + i * 0.3, y: 2.0, z: -0.6, w: 0.16, h: 0.16, rise: 0.5 }); } },
        // 12 · Why would anyone pay more for a sign?: whip to Dave on the ladder, shrugging; question mark
        { set: "yard", word: [5, "Why"], lead: 3, trans: "whip", dir: -1, light: "golden", cam: CAM.fit([2.6, 3.0, -1.4], { w: 2.4, a0: -18, a1: -12, e0: -4, e1: 0, push: 0.1 }),
          act: (S, u, f) => { H.sign.draw({ com: 1 }); lad(S, 1.6, { expr: "nervous", prop: "shrug", look: 0 }); S.say("It's just paint!", W(5, "would") - 2, 44, { x: 2.0, y: 4.15, z: -0.9, w: 1.4, h: 0.42, tail: "right" });
            S.pop("question", tSign - 2, 28, { x: 3.7, y: 4.1, z: -1.0, w: 0.4, h: 0.6 }); } },
        // 13 · Researchers later measured firms that did exactly this.: dissolve to the study at night — papers flutter
        { set: "study", word: [6, "Researchers"], lead: 3, trans: "dissolve", light: "lamp", cam: CAM.fit([-0.3, 1.6, -1.9], { w: 4.2, a0: 10, a1: 4, elev: 6, push: 0.07 }),
          act: (S, u, f) => { H.board.draw({ curve: study, ck: "s0", t: 0.45 }); for (let i = 0; i < 3; i++) S.pop("page", W(6, "measured") + i * 6, 26, { x: 0.6 + i * 0.4, y: 1.4, z: -1.4, w: 0.3, h: 0.3, rise: 0.5 });
            S.pop("label", tFirms - 3, 40, { x: -1.2, y: 2.75, z: -2.6, w: 2.0, h: 0.38, text: "FIRMS THAT ADDED .COM", bg: "#ffffff", col: INK }); } },
        // 14 · In ten days,: the chalk screen — the line starts to climb; 10 DAYS
        { set: "study", word: [7, "In"], lead: 3, steady: true, coc: 10, light: "lamp", cam: CAM.fit([-1.2, 1.67, -2.85], { w: 2.5, a0: 8, a1: 3, elev: 0, push: 0.08 }),
          act: (S, u, f) => { H.board.draw({ curve: study, ck: "s1", t: 0.45 + 0.15 * E.ss(E.prog(f, S.a, S.a + 30)) }); S.pop("label", tTen - 2, 36, { x: -1.2, y: 2.55, z: -2.7, w: 1.1, h: 0.34, text: "10 DAYS", bg: GOLD, col: INK }); } },
        // 15 · they beat the market by about seventy-four percent,: push in — the line rockets; +74%
        { set: "study", word: [7, "they"], lead: 3, steady: true, coc: 11, light: "lamp", cam: CAM.fit([-0.9, 1.75, -2.85], { w: 1.6, a0: -4, a1: 0, elev: 0, push: 0.12 }),
          act: (S, u, f) => { H.board.draw({ curve: study, ck: "s2", t: 0.6 + 0.4 * E.ss(E.prog(f, S.a, tSeventy + 4)) }); S.kick(tSeventy, 0.12);
            S.pop("impact", tSeventy, 40, { x: -1.0, y: 2.05, z: -2.6, w: 1.0, h: 0.5, text: "+74%" }); S.pop("confetti", tSeventy + 2, 30, { x: -1.0, y: 2.3, z: -2.4, w: 1.6, h: 0.8 }); } },
        // 16 · even firms that barely touched the internet.: whip to the factory floor — the worker holds up an unplugged cable
        { set: "floor", word: [7, "even"], lead: 3, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([-1.3, 1.2, -0.3], { w: 2.4, a0: 14, a1: 8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { belt(f); H.giant.position.y = 3.2; S.actor("worker", { x: -0.8, z: 0.1, expr: f >= tBarely ? "nervous" : "neutral", prop: "shrug", look: -0.4 });
            S.pop("label", tBarely - 3, 40, { x: -1.3, y: 2.25, z: 0.1, w: 1.6, h: 0.38, text: "BARELY ONLINE", bg: "#ffffff", col: INK }); S.pop("question", W(7, "internet.") - 2, 24, { x: -1.6, y: 0.95, z: 0.1, w: 0.3, h: 0.45 }); } },
        // 17 · You see, it's like a pizza place: whip to the village pizza shop — the chef out front
        { set: "pizza", word: [8, "You"], lead: 3, trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0, 2.0, -2.4], { w: 5.0, a0: -6, a1: -2, elev: 4, push: 0.06 }),
          act: (S, u, f) => { H.gourmet.draw({ k: 0 }); S.actor("chef", { x: -1.2, z: -1.9, expr: "smile", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.25), look: 0.2 }); } },
        // 18 · painting Gourmet over the door.: Dave on a step paints GOURMET in gold
        { set: "pizza", word: [8, "painting"], lead: 3, steady: true, coc: 9, light: "golden", cam: CAM.fit([0.75, 2.2, -2.6], { w: 2.6, a0: -10, a1: -4, elev: 0, push: 0.1 }),
          act: (S, u, f) => { H.gourmet.draw({ k: Math.round(20 * E.ss(E.prog(f, tGourmet - 4, W(8, "door.") + 2))) / 20 }); S.actor("dave", { x: 1.45, y: 0.4, z: -2.3, expr: "grin", prop: "point", look: -0.6 });
            S.pop("sparks", W(8, "door."), 20, { x: 0.6, y: 2.75, z: -2.8, w: 1.6, h: 0.4, col: GOLD }); } },
        // 19 · Same dough,: insert on the table — the same pizza, the same dough ball
        { set: "pizza", word: [8, "Same"], lead: 3, steady: true, coc: 11, light: "golden", cam: CAM.fit([-2.05, 0.95, -1.7], { w: 1.3, a0: 10, a1: 4, e0: 30, e1: 25, push: 0.1 }),
          act: (S, u, f) => { H.gourmet.draw({ k: 1 }); S.pop("label", tDough - 4, 30, { x: -2.05, y: 1.35, z: -1.5, w: 1.0, h: 0.28, text: "SAME DOUGH", bg: "#ffffff", col: INK }); } },
        // 20 · longer line.: wide — a line of customers stretches from the door; the chef beams
        { set: "pizza", word: [8, "longer"], lead: 3, trans: "dissolve", light: "golden", cam: CAM.fit([1.4, 1.6, -0.9], { w: 4.6, a0: -26, a1: -20, elev: 6, push: 0.06 }),
          act: (S, u, f) => { H.gourmet.draw({ k: 1 }); H.pdoor.leaf.rotation.y = -1.2; S.actor("chef", { x: -0.9, z: -2.1, expr: "laugh", prop: "point", look: 0.4 });
            [["c1", 0.7, -2.1], ["c2", 1.3, -1.4], ["c3", 1.9, -0.7], ["c4", 2.5, 0.0], ["c5", 3.1, 0.7]].forEach(([id, x, z], i) => S.actor(id, { x, z, expr: i % 2 ? "grin" : "smile", look: -0.5, key: "q" + i }));
            S.pop("label", tLine - 3, 30, { x: 2.3, y: 2.6, z: -0.3, w: 1.6, h: 0.42, text: "LONGER LINE", bg: GOLD, col: INK }); } },
        // 21 · In a mania, buyers read the label,: push THROUGH the gourmet sign into the purple label stage — buyers adore the giant can
        { set: "label", word: [9, "In"], lead: 3, trans: "zoom", light: PURPLE, cam: CAM.fit([0, 1.5, -0.4], { w: 4.6, a0: -8, a1: -3, e0: 8, e1: 5, push: 0.06 }),
          act: (S, u, f) => { H.canLabel.draw({ com: true, s: Math.floor(f / 3) % 6 }); buyers(S, f, "grin"); for (let i = 0; i < 3; i++) S.pop("heart", W(9, "buyers") + i * 5, 26, { x: -2.0 + i * 1.7, y: 2.4, z: 0.8, w: 0.3, h: 0.3, rise: 0.4 });
            S.pop("label", tLabel - 4, 30, { x: 0, y: 3.2, z: -0.1, w: 1.3, h: 0.38, text: "THE LABEL", bg: GOLD, col: INK }); } },
        // 22 · not the books.: insert — THE BOOKS alone on a little stand; a puff of dust
        { set: "label", word: [9, "not"], lead: 2, steady: true, coc: 11, light: PURPLE, cam: CAM.fit([3.0, 1.0, 0.2], { w: 1.6, a0: -14, a1: -8, e0: 26, e1: 22, push: 0.1 }),
          act: (S, u, f) => { S.pop("puff", tBooks - 2, 26, { x: 3.0, y: 1.1, z: 0.3, w: 1.0, h: 0.4 }); S.pop("zz", tBooks + 2, 24, { x: 3.4, y: 1.5, z: 0.3, w: 0.35, h: 0.35 }); } },
        // 23 · Then, in two thousand, the bubble burst.: flash (time jump) — a soap bubble round the can; 2000; it bursts
        { set: "label", word: [10, "Then,"], lead: 2, trans: "flash", light: (u) => K.mixLight(K.light("dream"), K.light("danger"), Math.min(1, Math.max(0, u * 1.6 - 0.6))), cam: CAM.fit([0, 2.0, -0.8], { w: 5.6, a0: 6, a1: 2, e0: 6, e1: 4, push: 0.05 }),
          act: (S, u, f) => { H.canLabel.draw({ com: true, s: 0 }); const pre = f < tBurst; H.bubble.visible = pre; H.bubbleTag.visible = pre; H.bubble.scale.setScalar(1 + 0.03 * Math.sin(f * 0.3) + (pre ? 0.12 * E.prog(f, tBurst - 20, tBurst) : 0));
            buyers(S, f, f >= tBurst ? "shock" : "grin"); S.pop("label", tTwo - 2, 40, { x: -1.6, y: 3.6, z: 0.4, w: 1.0, h: 0.4, text: "2000", bg: "#ffffff", col: INK });
            S.kick(tBurst, 0.3); S.pop("burst", tBurst, 18, { x: 0, y: 2.0, z: -0.4, w: 4.2, h: 4.2 }); S.pop("impact", tBurst, 26, { x: 0, y: 3.7, z: 0.0, w: 1.3, h: 0.55, text: "POP!" }); } },
        // 24 · So Dave climbed back up: whip to the yard at dusk — Dave climbs again, rag in hand
        { set: "yard", word: [11, "So"], lead: 3, trans: "whip", dir: 1, light: "dusk", cam: CAM.keys([[0, { p: [1.3, 2.0, 3.0], t: [2.8, 2.0, -1.2], fov: 44 }], [1, { p: [1.0, 3.3, 2.6], t: [2.5, 3.4, -1.4], fov: 44 }]]),
          act: (S, u, f) => { H.sign.draw({ com: 1 }); const y = 2.0 * E.ss(E.prog(f, S.a, W(11, "up") + 4)); lad(S, y, { expr: "stern", prop: "up", mode: "march", phase: f * 0.05 }); } },
        // 25 · and painted it off.: insert on the sign — the .COM is wiped away; puff
        { set: "yard", word: [11, "painted"], lead: 2, steady: true, coc: 10, light: "dusk", cam: CAM.fit([1.7, 3.6, -1.95], { w: 3.0, a0: 8, a1: 4, elev: -2, push: 0.1 }),
          act: (S, u, f) => { H.sign.draw({ com: 1, wipe: Math.round(20 * E.ss(E.prog(f, tPainted - 2, tOff + 2))) / 20 }); lad(S, 2.0, { expr: "stern", prop: "point", look: -0.6 });
            S.pop("puff", tOff, 18, { x: 2.0, y: 3.8, z: -1.6, w: 1.4, h: 0.6 }); } },
        // 26 · And the stock jumped again.: smash to the office at night — the line dives, flattens, then leaps again; AGAIN?!
        { set: "office", word: [12, "And"], lead: 2, trans: "smash", light: "lamp", cam: CAM.fit([0.45, 1.3, -1.25], { w: 2.4, a0: 14, a1: 8, elev: 3, push: 0.1 }),
          act: (S, u, f) => { H.mon.draw({ curve: again, ck: "again", t: E.ss(E.prog(f, S.a - 10, tAgain + 2)), label: "BXBY", ticker: "BXBY  ▲ AGAIN" });
            S.actor("you", { x: -0.1, z: -0.8, expr: f >= tAgain ? "dazed" : "shock", prop: "point", look: 0.5 }); S.kick(tAgain, 0.14);
            S.pop("impact", tAgain, 28, { x: 0.4, y: 2.35, z: -0.8, w: 1.2, h: 0.5, text: "AGAIN?!" }); S.pop("arrow", tAgain - 4, 24, { x: 1.4, y: 1.5, z: -1.3, w: 0.25, h: 0.45, dir: "up" }); } },
        // 27 · Same screws the whole time.: the factory floor — the giant screw spins down and drives into the plank: CLUNK on "time."
        { set: "floor", word: [13, "Same"], lead: 3, trans: "whip", dir: -1, light: "interior", cam: CAM.fit([1.2, 1.25, 0.0], { w: 3.2, a0: -14, a1: -8, elev: 6, push: 0.08 }),
          act: (S, u, f) => { belt(f); const k = E.prog(f, S.a, tTime); H.giant.position.y = 0.5 + 2.4 * (1 - E.ss(k)) ** 1.3 - (f >= tTime ? 0.25 : 0); H.giant.rotation.y = f < tTime ? f * 0.45 : tTime * 0.45;
            S.actor("worker", { x: -0.3, z: -0.4, expr: f >= tTime ? "grin" : "neutral", look: 0.6, prop: "point" });
            S.kick(tTime, 0.35); S.pop("impact", tTime, 30, { x: 1.7, y: 2.35, z: 0.4, w: 1.2, h: 0.5, text: "CLUNK!" }); S.pop("puff", tTime, 16, { x: 1.7, y: 0.5, z: 0.5, w: 1.4, h: 0.4 }); } },
        // 28 · Follow for one more true story tomorrow.: calm sunset in the yard — Dave faces the camera and points up at the card
        { set: "yard", word: [14, "Follow"], lead: 2, steady: true, light: "sunset", cam: CAM.fit([6.9, 2.15, 0.6], { w: 2.4, a0: -24, a1: -21, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.sign.draw({}); H.can.position.set(7.4, 0, 0.9); S.actor("dave", { x: 6.9, z: 0.6, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
