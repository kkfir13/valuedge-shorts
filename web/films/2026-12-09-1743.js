// "Out When They Hear It" — Texas Gulf Sulphur, Timmins 1963-64, and the 1968 "disclose or abstain" rule.
// Documented: in November 1963 Texas Gulf Sulphur drilled discovery hole K-55-1 near Timmins, Ontario; the core showed
// copper and zinc (2d Cir. 1968, 401 F.2d 833; Timmins Daily Press 2014); the results were kept secret and the hole was
// concealed (court: hole concealed, barren core drilled off the anomaly; Daily Press: holes covered with trees); insiders
// who knew bought the stock and calls, most purchases at around $20 (court; SEC Historical Society); on 12 April 1964 the
// company put out a statement playing the rumours down (court; SECHS; Wikipedia); on 16 April 1964 it read the news of a
// major strike to the press at about 10:00 a.m., the Dow Jones ticker carried it at 10:54 (court; Wikipedia); within a
// month the stock was above $58 (court: 58 1/4 on 15 May; SECHS); in 1968 the Second Circuit adopted "disclose or abstain"
// (court; SECHS; Wikipedia) and held that an insider who ordered after the announcement but before the news reached the
// ticker had traded too early (court fn. 17-19; Wikipedia).
// Invented for illustration: Lefty the driller, the insider in the pinstripe suit, Mrs Penny, the spokesman, the reporters,
// the classroom and every sign and set design. No logos, no real person appears.
// Worlds: a northern-Ontario bush drill site (red derrick, engine shed, core boxes, pines; cold day, golden evening);
// a 1964 brokerage office with a chalk quote board; a hotel press room (podium, map with an X, wall clock, ticker machine
// under a glass dome, wall phone); a 1960s classroom (analogy); a wood-panelled appeals courtroom; and a violet metaphor
// stage: a giant megaphone whose sound rings travel to a row of shareholders on pedestals, with a belt that carries their
// shares to the insider standing nearest the megaphone.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#c8323a", GOLD = "#f2c14e", CREAM = "#f6f1e4", GREEN = "#2f8a5a", CHALK = "#24402f", VIOLET = "#3a2a5a", COPPER = "#c8763a", ZINC = "#9aa8b0";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };
  const tx = (B, s, bg, fg, w, h) => B.textTex(s, bg, fg, 1024, Math.round((1024 * h) / w));
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };

  // chalk quote board in the brokerage office
  const boardPaint = (c, w, h, q) => { c.fillStyle = CHALK; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#e8efe4"; c.font = `bold ${Math.round(h * 0.11)}px Georgia, serif`;
    c.fillText("TEXAS GULF SULPHUR", w / 2, h * 0.15); c.fillRect(w * 0.08, h * 0.25, w * 0.84, 5);
    c.font = `bold ${Math.round(h * 0.42)}px "Arial Black", sans-serif`; c.fillStyle = q.hot ? "#ffe27a" : "#f4f6ee"; c.fillText(q.p ?? "$20", w / 2, h * 0.6);
    c.font = `${Math.round(h * 0.08)}px Georgia, serif`; c.fillStyle = "#cfd8cc"; c.fillText(q.d ?? "NOV 1963", w / 2, h * 0.9); };
  // share certificate
  const certPaint = (c, w, h, q) => { c.fillStyle = "#eef3e2"; c.fillRect(0, 0, w, h); c.strokeStyle = "#2f6a4a"; c.lineWidth = 28; c.strokeRect(16, 16, w - 32, h - 32); c.lineWidth = 6; c.strokeRect(54, 54, w - 108, h - 108);
    ctr(c); c.fillStyle = "#1f4a33"; c.font = `bold ${Math.round(h * 0.11)}px Georgia, serif`; c.fillText("TEXAS GULF SULPHUR", w / 2, h * 0.3); c.font = `bold ${Math.round(h * 0.17)}px Georgia, serif`; c.fillText(q.t ?? "ONE SHARE", w / 2, h * 0.58);
    c.font = `italic ${Math.round(h * 0.09)}px Georgia, serif`; c.fillText(q.y ?? "1964", w / 2, h * 0.8); };
  // press-room map of the find
  const mapPaint = (c, w, h, q) => { c.fillStyle = "#eef0e4"; c.fillRect(0, 0, w, h); c.fillStyle = "#b8d8a8"; for (let i = 0; i < 26; i++) { const a = Math.sin(i * 12.9) * 43758.5, b = Math.sin(i * 78.2) * 12345.6;
      c.beginPath(); c.arc(w * (a - Math.floor(a)), h * (b - Math.floor(b)), w * 0.06, 0, 7); c.fill(); }
    c.strokeStyle = "#4a7ab8"; c.lineWidth = 10; c.beginPath(); c.moveTo(0, h * 0.7); c.bezierCurveTo(w * 0.3, h * 0.5, w * 0.6, h * 0.9, w, h * 0.6); c.stroke();
    ctr(c); c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.1)}px Georgia, serif`; c.fillText("TIMMINS, ONTARIO", w / 2, h * 0.1);
    if (q.x) { c.strokeStyle = RED; c.lineWidth = 26; const cx = w * 0.56, cy = h * 0.45, r = w * 0.09; c.beginPath(); c.moveTo(cx - r, cy - r); c.lineTo(cx + r, cy + r); c.moveTo(cx + r, cy - r); c.lineTo(cx - r, cy + r); c.stroke();
      c.fillStyle = RED; c.font = `bold ${Math.round(h * 0.11)}px "Arial Black", sans-serif`; c.fillText("COPPER · ZINC", w / 2, h * 0.86); } };
  // ticker tape
  const tapePaint = (c, w, h, q) => { c.fillStyle = "#f7f1dc"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.55)}px "Courier New", monospace`; c.fillText(q.t ?? "", w / 2, h * 0.55); };
  // the teacher's answer sheet
  const ansPaint = (c, w, h) => { c.fillStyle = "#fbf7ee"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = RED; c.font = `bold ${Math.round(h * 0.13)}px "Arial Black", sans-serif`; c.fillText("ANSWERS", w / 2, h * 0.13);
    c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.11)}px Georgia, serif`; ["1. B", "2. C", "3. A", "4. D"].forEach((s, i) => c.fillText(s, w / 2, h * (0.33 + i * 0.17))); };

  return {
    cast: {
      lefty: { jacket: "#b8342e", pants: "#34507a", boots: "#3a2418", hat: "hardhat", cap: "#f2c14e", capColor: "#f2c14e", skin: "#efc39a", moustache: "#6a3a1e", build: "stout", patch: "#2a2a2a" },
      crew: { jacket: "#3a6a4a", pants: "#3b3f52", boots: "#2a1e16", hat: "beanie", cap: "#d8742a", capColor: "#d8742a", skin: "#d8a070" },
      insider: { jacket: "#26304a", pants: "#26304a", boots: "#111111", hat: "hair", hair: "#2a2622", skin: "#f0c8a8", moustache: "#2a2622", buttons: "#c9ccd2", pins: true },
      penny: { jacket: "#5a8a6a", pants: "#3b3f52", boots: "#2a2a2a", hat: "hair", hair: "#a8a8b0", dress: "#5a8a6a", skin: "#f2cdb0" },
      spokes: { jacket: "#6a6e78", pants: "#5a5e68", boots: "#1a1a1a", hat: "hair", hair: "#5a4a3a", skin: "#ecc8a4", buttons: "#c9ccd2" },
      rep1: { jacket: "#8a6a3a", pants: "#4a4030", boots: "#2a1e16", hat: "bowler", cap: "#3a3a30", skin: "#f0c8a8" },
      rep2: { jacket: "#3a4a6a", pants: "#2a2d38", boots: "#111111", hat: "bowler", cap: "#5a3a2a", skin: "#d8a070", moustache: "#3a2a1e" },
      ziggy: { jacket: "#e2453c", pants: "#3b5b9a", boots: "#f4f1ea", hat: "hair", hair: "#d8742a", skin: "#f5d0b0", build: "kid" },
      kidb: { jacket: "#3f8fe0", pants: "#3a3a40", boots: "#f4f1ea", hat: "hair", hair: "#3a2a1e", skin: "#c88a5a", build: "kid" },
      kidc: { jacket: "#f2c14e", pants: "#5a3a6a", boots: "#f4f1ea", hat: "hair", hair: "#1a1a1a", skin: "#f0c8a8", build: "kid", dress: "#f2c14e" },
      teacher: { jacket: "#7a3a5a", pants: "#3b3f52", boots: "#2a2a2a", hat: "hair", hair: "#6a4a2a", dress: "#7a3a5a", skin: "#f0c8a8" },
      judge: { jacket: "#141418", pants: "#141418", boots: "#111111", hat: "hair", hair: "#d8d8dc", skin: "#ecc8a4", moustache: "#d8d8dc" },
      sh1: { jacket: "#8a5a2a", pants: "#3a3a30", boots: "#2a2a2a", hat: "cap", cap: "#4a4a4a", capColor: "#4a4a4a", skin: "#d8a070" },
    },
    sets: {
      // northern-Ontario bush: the drill site
      bush: (B) => {
        B.set.landscape({ kind: "forest", seed: 63, clear: 20, count: 30 });
        for (const [px, pz] of [[-4.2, -9], [3.8, -10.5], [-3.0, -12], [5.0, -7.5], [-5.4, -5.6]]) B.prop.tree({ kind: "pine", x: px, z: pz, col: "#2a5a40" });
        H.rig = B.dyn(B.grp(0, 0, -7, 0, 1));
        B.box(1.9, 0.22, 1.9, "planks:#7a5232", 0, 0, 0, { in: H.rig });
        for (const sx of [-0.6, 0.6]) for (const sz of [-0.6, 0.6]) B.box(0.1, 4.6, 0.1, "metal:#c84a2a", sx, 0.22, sz, { in: H.rig });
        for (const y of [1.5, 3.0, 4.6]) for (const sz of [-0.6, 0.6]) B.box(1.3, 0.08, 0.08, "metal:#c84a2a", 0, y, sz, { in: H.rig });
        for (const y of [1.5, 3.0]) for (const sx of [-0.6, 0.6]) B.box(0.08, 0.08, 1.3, "metal:#c84a2a", sx, y, 0, { in: H.rig });
        B.box(0.7, 0.35, 0.7, "metal:#8a2a1e", 0, 4.75, 0, { in: H.rig });
        H.rod = B.dyn(B.grp(0, 0.22, 0, 0, 1, H.rig)); B.cyl(0.06, 0.06, 4.2, "metal:#9aa3ad", 0, 0, 0, { in: H.rod, seg: 10 }); B.box(0.24, 0.16, 0.24, "#3a3a40", 0, 3.4, 0, { in: H.rod });
        B.box(1.5, 1.3, 1.3, "planks:#8a4a2a", -2.1, 0, -7.2); B.box(1.7, 0.12, 1.5, "metal:#5a5e66", -2.1, 1.3, -7.2); B.cyl(0.08, 0.08, 0.9, "#3a3a40", -2.4, 1.4, -7.4);
        H.hole = B.cyl(0.34, 0.34, 0.03, "#140e0a", 0, 0.005, -7);
        H.cbox = B.dyn(B.grp(1.8, 0, -5.4, -0.3, 1)); B.box(1.3, 0.2, 0.7, "planks:#a87a4a", 0, 0, 0, { in: H.cbox });
        [COPPER, ZINC, "#6a6460", COPPER].forEach((col, i) => B.cyl(0.06, 0.06, 1.15, col, 0, 0.2, -0.24 + i * 0.16, { in: H.cbox, rz: Math.PI / 2, seg: 10 }));
        H.cbox2 = B.dyn(B.grp(1.8, 0.24, -5.6, -0.3, 1)); B.box(1.3, 0.2, 0.7, "planks:#9a6a3a", 0, 0, 0, { in: H.cbox2 });
        [ZINC, COPPER, ZINC, COPPER].forEach((col, i) => B.cyl(0.06, 0.06, 1.15, col, 0, 0.2, -0.24 + i * 0.16, { in: H.cbox2, rz: Math.PI / 2, seg: 10 }));
        H.core = hide(B.dyn(B.grp(0, 0, 0, 0, 1))); B.cyl(0.08, 0.08, 0.7, COPPER, 0, -0.35, 0, { in: H.core, seg: 12 }); B.cyl(0.081, 0.081, 0.18, "#e8c24a", 0, -0.05, 0, { in: H.core, seg: 12 });
        H.logs = hide(B.dyn(B.grp(0, 0.35, -7, 0, 1))); for (const [lz, ry] of [[-0.25, 0.15], [0.25, -0.1]]) { const t = B.grp(0, 0, lz, ry, 0.7, H.logs); t.rotation.z = Math.PI / 2; B.prop.tree({ kind: "pine", in: t, col: "#2f6b4a" }); }
        B.prop.sign({ x: -1.6, z: -4.6, text: "KEEP OUT", post: true, w: 1.3, h: 0.45, bg: CREAM, fg: RED });
      },
      // 1964 brokerage office with the chalk quote board
      broker: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#6a7a5a", w: 9, d: 7, h: 3.9, door: false, windows: [-3.4] });
        H.board = live(B, 3.4, 1.9, 0.4, 2.45, -3.44, boardPaint, { frame: "#5a3a24", init: { p: "$20" } });
        B.prop.desk({ x: -1.7, z: -1.6, w: 1.6 }); B.prop.phone({ x: -2.1, y: 0.81, z: -1.5 }); B.prop.lamp({ kind: "desk", x: -1.2, y: 0.81, z: -1.8, intensity: 3 });
        B.prop.counter({ x: 2.4, z: -1.9, w: 2.4, h: 1.1, col: "panel:#6a4026", top: "#3a2418" });
        H.clock = B.prop.clock({ x: 3.4, y: 3.2, z: -3.42, r: 0.3 });
        H.cert = live(B, 0.5, 0.34, 2.1, 1.25, -1.5, certPaint, { frame: "#2f6a4a" });
        for (const lx of [-1.6, 2.2]) B.prop.lamp({ kind: "hang", x: lx, y: 3.9, z: -1.4, cord: 1.2, col: "#2f5f3a", intensity: 3, dist: 10 });
        B.lamp(0, 3, 2.5, "#fff0d8", 1.4, 10);
      },
      // hotel press room: podium, map with the X, clock, ticker machine, wall phone
      press: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#7a2f3a", floor: "carpet:#3a3f6a", w: 10, d: 8, h: 4.2, door: false });
        B.plate(4.2, 0.6, tx(B, "PRESS CONFERENCE", INK, GOLD, 4.2, 0.6), 0, 3.6, -3.94, { d: 0.04, edge: GOLD });
        B.box(1.0, 1.15, 0.55, "panel:#5a3a24", 0, 0, -2.4); B.cyl(0.015, 0.015, 0.35, "#2a2a2e", 0.1, 1.15, -2.3); B.ball(0.05, "#2a2a2e", 0.1, 1.52, -2.25);
        H.map = live(B, 2.0, 1.5, 2.6, 2.2, -3.93, mapPaint, { frame: "#5a3a24" });
        H.clock = B.prop.clock({ x: -2.4, y: 2.9, z: -3.92, r: 0.42 });
        B.prop.table({ x: -3.6, z: -2.4, w: 1.0, d: 0.7 }); B.cyl(0.22, 0.26, 0.12, "#3a3a40", -3.6, 0.78, -2.4); B.ball(0.22, "glass:#cfe8f4", -3.6, 1.05, -2.4, { sy: 1.2 });
        H.tape = live(B, 1.2, 0.16, -3.4, 0.95, -2.0, tapePaint, { frame: "#d8d0c0" });
        B.box(0.32, 0.46, 0.14, "#241726", 4.2, 1.4, -3.92); H.handset = B.dyn(B.grp(4.2, 1.95, -3.8, 0, 1)); B.box(0.08, 0.32, 0.08, "#241726", 0, -0.16, 0, { in: H.handset });
        for (const cx of [-2.4, -1.2, 1.2, 2.4]) B.prop.chair({ x: cx, z: 0.8, ry: Math.PI });
        for (const lx of [-2, 2]) B.prop.lamp({ kind: "hang", x: lx, y: 4.2, z: -1.2, cord: 1.2, col: "#c9a44a", intensity: 3, dist: 11 });
        B.lamp(0, 3.4, 2.5, "#fff0d8", 1.4, 12);
      },
      // 1960s classroom (analogy)
      school: (B) => {
        B.set.room({ style: "home", wall: "plaster:#e8dcb0", floor: "floor:#9a6b42", w: 9, d: 7, h: 3.6, door: false, windows: [3.1] });
        B.plate(3.0, 1.3, tx(B, "TEST", "#2f4a3a", "#f4f6ee", 3.0, 1.3), -1.4, 2.3, -3.44, { d: 0.04, edge: "#7a5232" });
        B.prop.desk({ x: 2.0, z: -2.3, w: 1.6 }); H.ans = live(B, 0.42, 0.56, 1.75, 0.83, -2.15, ansPaint, { frame: "#d8d0c0", rx: -Math.PI / 2 + 0.25 });
        for (const dx of [-2.2, -0.6, 1.0]) B.prop.desk({ x: dx, z: -1.3, w: 1.0, col: "floor:#b07a4a" });
        H.ansBig = live(B, 0.6, 0.8, 0, 1.6, -1.0, ansPaint, { frame: "#d8d0c0" }); hide(H.ansBig.p);
        B.lamp(0, 3.2, 2.5, "#fff0d8", 1.4, 10);
      },
      // wood-panelled appeals courtroom, 1968
      court: (B) => {
        B.set.room({ style: "office", wall: "panel:#5a3a24", floor: "floor:#6a4630", w: 10, d: 8, h: 4.6, door: false });
        B.box(5.2, 0.5, 1.6, "panel:#4a2e1c", 0, 0, -3.15); B.box(4.4, 1.3, 0.7, "panel:#6a4026", 0, 0.5, -2.3); B.box(4.6, 0.08, 0.85, "#3a2418", 0, 1.8, -2.3);
        B.plate(4.6, 0.6, tx(B, "COURT OF APPEALS · 1968", "#2a1e16", GOLD, 4.6, 0.6), 0, 3.7, -3.94, { d: 0.04, edge: GOLD });
        H.gavel = B.dyn(B.grp(1.0, 1.88, -2.2, 0, 1)); B.cyl(0.025, 0.025, 0.5, "#6a4026", 0.25, 0, 0, { in: H.gavel, rz: Math.PI / 2 }); B.cyl(0.08, 0.08, 0.26, "#4a2e1c", 0.5, -0.13, 0, { in: H.gavel });
        B.cyl(0.14, 0.16, 0.06, "#4a2e1c", 1.5, 1.84, -2.2);
        B.prop.table({ x: -2.0, z: 0.2, w: 1.6, d: 0.8 });
        for (const lx of [-2, 2]) B.prop.lamp({ kind: "hang", x: lx, y: 4.6, z: -1.2, cord: 1.4, col: "#c9a44a", intensity: 3, dist: 11 });
        B.lamp(0, 3.6, 2.5, "#fff0d8", 1.3, 12);
      },
      // violet metaphor stage: the megaphone, the sound rings, the shareholders on pedestals, the belt of shares
      meta: (B) => {
        B.set.stage({ floor: "#d8d0e8", back: VIOLET });
        B.cyl(0.07, 0.09, 1.4, "#3a3a40", -3.4, 0, -1.2); H.mega = B.dyn(B.grp(-3.4, 1.75, -1.2, 0, 1)); const mc = B.cone(0.6, 1.3, GOLD, 0, -0.65, 0, { in: H.mega, seg: 20 }); mc.rotation.z = Math.PI / 2; mc.position.set(0, 0, 0);
        B.plate(1.3, 0.34, tx(B, "THE NEWS", RED, CREAM, 1.3, 0.34), -3.4, 2.55, -1.1, { d: 0.03 });
        for (const px of [1.1, 2.3, 3.5]) B.prop.pedestal({ x: px, z: -1.2, r: 0.5, h: 0.4, col: "#f4efe2" });
        B.prop.pedestal({ x: -1.4, z: -1.2, r: 0.5, h: 0.4, col: "#e8c24a" });
        H.belt = B.box(4.6, 0.1, 0.4, "metal:#5a5e66", 1.0, 0.62, -0.1); for (const bx of [-1.0, 3.0]) B.cyl(0.05, 0.05, 0.62, "#3a3a40", bx, 0, -0.1);
        H.certs = [0, 1, 2].map(() => { const c = live(B, 0.46, 0.3, 0, 0, 0, certPaint, { frame: "#2f6a4a" }); hide(c.p); return c; });
        H.phone = hide(B.dyn(B.grp(0, 0, 0, 0, 1))); B.box(0.08, 0.3, 0.08, "#241726", 0, 0, 0, { in: H.phone });
        B.lamp(0, 7, 3, "#fff0d8", 1.6, 16);
      },
    },
    shots: (() => {
      const tImag = W(0, "Imagine"), tFort = W(0, "fortune"), tHole0 = W(0, "hole,"), tWith = W(0, "with"), tRule = W(0, "rule:"), tTell0 = W(0, "tell"), tNo = W(0, "no"), tOne0 = W(0, "one."),
        tNine = W(1, "Nineteen"), tTim = W(1, "Timmins,"), tA1 = W(1, "A"), tDrill = W(1, "drill"), tFull = W(1, "full"), tCopper = W(1, "copper"), tZinc = W(1, "zinc."),
        tThe2 = W(2, "The"), tHides = W(2, "hides"), tHole2 = W(2, "hole."),
        tBut = W(3, "But"), tKnow = W(3, "know"), tBuying = W(3, "buying"), tAbout = W(3, "about"), tTwenty = W(3, "twenty"), tDollars = W(3, "dollars."),
        tIn4 = W(4, "In"), tApril = W(4, "April,"), tPlays = W(4, "plays"), tDown = W(4, "down"), tRum = W(4, "rumours."),
        tFour = W(5, "Four"), tTells = W(5, "tells"), tRep = W(5, "reporters:"), tGiant = W(5, "giant"), tStrike = W(5, "strike."),
        tWithin = W(6, "Within"), tMonth = W(6, "month:"), tFifty = W(6, "fifty-eight."),
        tSo = W(7, "So"), tCrime = W(7, "crime?"), tTheir = W(7, "Their"), tComp7 = W(7, "company,"), tTheir2 = W(7, "their", 0), tHole7 = W(7, "hole."),
        tYou8 = W(8, "You"), tTest = W(8, "test"), tOne8 = W(8, "one"), tKid = W(8, "kid"), tSaw = W(8, "saw"), tSheet = W(8, "sheet."),
        tEvery = W(9, "Every"), tShare9 = W(9, "share"), tBuy9 = W(9, "buy"), tSomeone = W(9, "someone"), tDidnt = W(9, "didn't."),
        tIn10 = W(10, "In"), tSixty8 = W(10, "sixty-eight,"), tCourt = W(10, "court"), tMade = W(10, "made"), tRule10 = W(10, "rule:"), tTell10 = W(10, "tell"), tEvery10 = W(10, "everyone,"), tOr = W(10, "or"), tTrade = W(10, "trade."),
        tIt11 = W(11, "It"), tJudged = W(11, "judged"), tInsider = W(11, "insider"), tOrdered = W(11, "ordered"), tRight = W(11, "right"), tAnn = W(11, "announcement,"), tBefore = W(11, "before"), tNews11 = W(11, "news"), tTicker = W(11, "ticker."),
        tToo = W(12, "Too"), tEarly = W(12, "early."), tNews12 = W(12, "News"), tSay = W(12, "say"), tIts = W(12, "It's"), tThey = W(12, "they"), tHear = W(12, "hear"), tIt12 = W(12, "it.", 1),
        tFollow = W(13, "Follow.");

      const ins = (S, o) => S.actor("insider", { ...o });
      // core flight on frame 0: up out of the rig, then down into Lefty's hands
      const coreAt = (f) => { const a = E.ss(E.prog(f, 0, 30)), b = E.ss(E.prog(f, 30, 56));
        if (f < 30) return [0, E.lerp(0.4, 3.4, a), -7]; return [E.lerp(0, 1.05, b), E.lerp(3.4, 1.3, b) + 0.5 * Math.sin(Math.PI * b), E.lerp(-7, -5.9, b)]; };
      const bushBase = (o = {}) => { H.rig.visible = o.rig !== false; H.logs.visible = !!o.logs; H.core.visible = false; };
      const stage = (o = {}) => { H.certs.forEach((c) => (c.p.visible = false)); H.phone.visible = false; };
      const listeners = (S, o = {}) => { [["penny", 1.1], ["sh1", 2.3], ["rep1", 3.5]].forEach(([id, px], i) => S.actor(id, { x: px, y: 0.4, z: -1.2, scale: 0.85, expr: o.expr?.[i] ?? "neutral", look: -0.4, key: "L" + i })); };

      return [
        // 0 · frame 0: a glowing copper core rockets up out of the red derrick, the camera follows it, it drops into Lefty's hands
        { set: "bush", f: 0, light: "cold", steady: true,
          cam: (u, lf, f) => { const c = coreAt(f), k = E.ss(E.prog(f, 40, 70)); return { p: [E.lerp(c[0] + 1.2, 1.9, k), E.lerp(c[1] + 0.2, 1.9, k), E.lerp(c[2] + 3.6, -2.3, k)], t: [E.lerp(c[0], 0.9, k), E.lerp(c[1], 1.45, k), E.lerp(c[2], -6.1, k)], fov: 46, roll: 0 }; },
          act: (S, u, f) => { bushBase(); H.rod.rotation.y = f * 0.6; const c = coreAt(f); H.core.visible = true; H.core.position.set(...c); H.core.rotation.set(0, f * 0.3, f < 30 ? 0 : 1.2 * E.prog(f, 30, 56));
            if (f < 28) S.fx("speed", { x: c[0], y: c[1] - 0.5, z: c[2] + 0.2, w: 0.3, h: 0.6 });
            S.actor("lefty", { x: 1.05, z: -6.3, expr: f > 56 ? "laugh" : "shock", prop: "hold", look: -0.3 });
            S.pop("sparks", 2, 16, { x: 0, y: 0.6, z: -6.8, w: 0.9, h: 0.5 }); S.pop("glow", tFort - 2, 30, { x: c[0], y: c[1], z: c[2] + 0.1, w: 0.8, h: 0.8 }); S.pop("coin", tFort, 26, { x: 0.6, y: 2.2, z: -6.0, w: 0.7, h: 0.5 });
            S.kick(56, 0.08); } },
        // 1 · with one rule: tell no one — close on Lefty hugging the core, "Shh!"; TELL NO ONE
        { set: "bush", word: [0, "with"], light: "cold", cam: CAM.fit([1.0, 1.65, -6.2], { w: 1.9, a0: -10, a1: -2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { bushBase(); H.core.visible = true; H.core.position.set(1.12, 1.2, -5.95); H.core.rotation.set(0, 0, 1.2);
            S.actor("lefty", { x: 1.05, z: -6.3, expr: f > tTell0 ? "stern" : "grin", prop: "hold", look: 0.1, headTilt: f > tTell0 ? -6 : 0 });
            S.say("Shh!", tWith - 2, 30, { x: 1.55, y: AH + 0.6, z: -6.1, w: 0.8, h: 0.45, tail: "left" });
            S.pop("label", tTell0 - 2, 36, { x: 1.0, y: 2.55, z: -6.0, w: 1.4, h: 0.32, text: "TELL NO ONE", bg: INK, col: GOLD, hold: true }); } },
        // 2 · Nineteen sixty-three, near Timmins: whip to the wide bush, derrick among pines; TIMMINS, ONTARIO · 1963
        { set: "bush", word: [1, "Nineteen"], trans: "whip", dir: 1, light: "cold", cam: CAM.fit([0, 2.4, -7], { w: 5.2, a0: 16, a1: 6, e0: 8, e1: 5, push: 0.08 }),
          act: (S, u, f) => { bushBase(); H.rod.rotation.y = f * 0.4; S.actor("lefty", { x: 1.4, z: -5.8, expr: "neutral", look: -0.4 }); S.actor("crew", { x: -1.1, z: -5.6, expr: "neutral", look: 0.3 });
            S.fx("smoke", { x: -2.4, y: 2.4, z: -7.4, w: 0.6, h: 0.9 });
            S.pop("label", tNine + 4, 58, { x: 0, y: 5.5, z: -6.5, w: 2.0, h: 0.42, text: "NOV 1963", bg: CREAM, col: INK, hold: true }); S.pop("label", tTim - 2, 44, { x: 0, y: 4.9, z: -6.3, w: 2.8, h: 0.4, text: "TIMMINS, ONTARIO", bg: GOLD, col: INK, hold: true }); } },
        // 3 · A mining company's drill: low angle on the shaking derrick, the rod spins and bobs
        { set: "bush", word: [1, "A"], light: "cold", coc: 9, cam: CAM.fit([0, 2.6, -7], { w: 3.4, a0: -24, a1: -12, e0: -8, e1: -4, push: 0.1 }),
          act: (S, u, f) => { bushBase(); H.rod.rotation.y = f * 0.9; H.rod.position.y = 0.22 + 0.12 * Math.abs(Math.sin(f * 0.35)); S.actor("crew", { x: -1.0, z: -6.1, expr: "grin", prop: "fists", look: 0.4 });
            S.fx("puff", { x: 0, y: 0.3, z: -6.6, w: 1.0, h: 0.3 }); S.kick(tDrill, 0.06); S.pop("impact", tDrill, 22, { x: 0.6, y: 3.3, z: -6.5, w: 1.0, h: 0.34, text: "BRRRR!" }); } },
        // 4 · comes up full of copper and zinc: insert on the core boxes, COPPER / ZINC pop
        { set: "bush", word: [1, "full"], light: "cold", coc: 11, steady: true, cam: CAM.fit([1.8, 0.35, -5.5], { w: 1.6, a0: 6, a1: -2, e0: 34, e1: 28, push: 0.1 }),
          act: (S, u, f) => { bushBase(); S.pop("label", tCopper - 2, 40, { x: 1.4, y: 0.95, z: -5.2, w: 0.8, h: 0.24, text: "COPPER", bg: COPPER, col: "#ffffff", hold: true });
            S.pop("label", tZinc - 2, 30, { x: 2.2, y: 0.85, z: -5.1, w: 0.7, h: 0.24, text: "ZINC", bg: ZINC, col: INK, hold: true }); S.pop("sparks", tCopper, 16, { x: 1.8, y: 0.5, z: -5.3, w: 0.8, h: 0.3 }); S.kick(tZinc, 0.06); } },
        // 5 · The crew hides the hole: the derrick is gone, Lefty and the crew drag cut pines over the hole; HIDDEN
        { set: "bush", word: [2, "The"], trans: "dissolve", light: "cold", cam: CAM.fit([0, 1.2, -7], { w: 3.6, a0: 12, a1: 4, e0: 14, e1: 10, push: 0.1 }),
          act: (S, u, f) => { bushBase({ rig: false, logs: true }); const k = E.ss(E.prog(f, tThe2, tHole2 + 4)); H.logs.position.x = E.lerp(-3.4, 0, k);
            S.actor("lefty", { x: E.lerp(-2.4, 0.9, k), z: -6.2, mode: k < 1 ? "march" : "stand", phase: f * 0.06, expr: k < 1 ? "nervous" : "grin", look: 0.3 });
            S.actor("crew", { x: E.lerp(-3.4, -0.9, k), z: -6.5, mode: k < 1 ? "march" : "stand", phase: f * 0.06 + 1, expr: "nervous", look: 0.3 });
            S.pop("label", tHole2, 30, { x: 0, y: 2.3, z: -6.6, w: 1.1, h: 0.32, text: "HIDDEN", bg: INK, col: CREAM, hold: true }); S.kick(tHole2 + 4, 0.08); } },
        // 6 · But the men who know start buying: whip to the brokerage office, the pinstripe insider on the phone; "Buy! Buy!"
        { set: "broker", word: [3, "But"], trans: "whip", dir: -1, light: "office", cam: CAM.fit([-1.7, 1.6, -2.0], { w: 2.6, a0: -12, a1: -4, elev: 5, push: 0.12 }),
          act: (S, u, f) => { ins(S, { x: -1.7, z: -2.3, expr: "grin", prop: "chin", look: 0.2 }); S.say("Buy! Buy!", tKnow - 2, 40, { x: -1.15, y: AH + 0.55, z: -2.0, w: 0.9, h: 0.38, tail: "left" });
            S.pop("dollar", tBuying, 24, { x: -2.4, y: 1.3, z: -1.4, w: 0.4, h: 0.35 }); } },
        // 7 · at about twenty dollars: insert on the chalk quote board, $20
        { set: "broker", word: [3, "about"], light: "office", coc: 10, steady: true, cam: CAM.fit([0.4, 2.45, -3.4], { w: 2.4, a0: 6, a1: 0, elev: 3, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({ p: "$20", d: "1963-64" }); S.pop("label", tTwenty, 40, { x: 0.4, y: 1.3, z: -3.2, w: 1.3, h: 0.32, text: "INSIDERS BUY", bg: GOLD, col: INK, hold: true }); S.kick(tDollars, 0.05); } },
        // 8 · In April, the company plays down the rumours: dissolve to the press room; the spokesman pats the air down; arrow down
        { set: "press", word: [4, "In"], trans: "dissolve", light: "interior", cam: CAM.fit([-0.4, 1.8, -2.2], { w: 2.8, a0: 10, a1: 2, elev: 5, push: 0.1 }),
          act: (S, u, f) => { H.clock.time(15); H.map.draw({}); S.actor("spokes", { x: 0, z: -2.9, expr: f > tPlays ? "smile_closed" : "smile", prop: "shrug", look: 0 });
            S.actor("rep1", { x: -1.1, z: -1.0, expr: "neutral", prop: "paper", look: 0.6 });
            S.pop("label", tApril - 2, 40, { x: 0, y: 3.0, z: -2.6, w: 1.9, h: 0.36, text: "APRIL 12, 1964", bg: CREAM, col: INK, hold: true });
            S.pop("arrow", tDown - 2, 30, { x: 0.9, y: 2.3, z: -2.5, w: 0.22, h: 0.4, dir: "down" }); S.pop("label", tRum - 2, 30, { x: 0, y: 2.6, z: -2.4, w: 1.6, h: 0.3, text: "\"NOTHING YET\"", bg: "#ffffff", col: INK }); } },
        // 9 · Four days later: time jump, the clock reads 10:00, reporters pack in; APRIL 16 · 10:00
        { set: "press", word: [5, "Four"], trans: "flash", light: "interior", cam: CAM.fit([-1.2, 2.0, -2.8], { w: 4.0, a0: -14, a1: -6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.clock.time(10); H.map.draw({ x: 1 }); S.actor("spokes", { x: 0, z: -2.9, expr: "grin", prop: "point", look: 0.4 }); S.actor("rep1", { x: -1.6, z: -1.0, expr: "shock", prop: "paper", look: 0.6 }); S.actor("rep2", { x: 1.5, z: -0.9, expr: "neutral", prop: "paper", look: -0.6 });
            S.pop("label", tFour + 4, 44, { x: -2.4, y: 2.15, z: -3.6, w: 1.8, h: 0.34, text: "APRIL 16 · 10:00", bg: GOLD, col: INK, hold: true }); } },
        // 10 · it tells reporters: a giant strike — flashbulbs, the map's X, GIANT STRIKE! slams in
        { set: "press", word: [5, "reporters:"], light: "interior", cam: CAM.fit([1.2, 2.1, -3.0], { w: 3.6, a0: 12, a1: 4, elev: 3, push: 0.12 }),
          act: (S, u, f) => { H.clock.time(10.05); H.map.draw({ x: 1 }); S.actor("spokes", { x: 0.2, z: -2.9, expr: f > tGiant ? "laugh" : "grin", prop: "point", look: 0.6 }); S.actor("rep2", { x: 1.7, z: -1.0, expr: f > tStrike ? "shock" : "neutral", prop: "paper", look: -0.5 });
            S.pop("burst", tRep, 10, { x: -0.6, y: 2.4, z: -1.8, w: 0.6, h: 0.6 }); S.pop("burst", tRep + 12, 10, { x: 2.2, y: 2.6, z: -1.8, w: 0.6, h: 0.6 });
            S.pop("impact", tStrike, 30, { x: 1.2, y: 3.4, z: -2.6, w: 1.9, h: 0.5, text: "GIANT STRIKE!" }); S.kick(tStrike, 0.18); } },
        // 11 · Within a month: fifty-eight — whip back to the quote board, the chalk number climbs to $58 with an arrow up
        { set: "broker", word: [6, "Within"], trans: "whip", dir: 1, light: "office", coc: 10, cam: CAM.fit([0.4, 2.4, -3.4], { w: 2.6, a0: -6, a1: 2, elev: 2, push: 0.12 }),
          act: (S, u, f) => { const k = E.prog(f, tMonth, tFifty + 4); const p = Math.round(E.lerp(20, 58, E.ss(k))); H.board.draw({ p: "$" + p, d: "MAY 1964", hot: k >= 1 ? 1 : 0 });
            S.pop("arrow", tMonth, 30, { x: 1.9, y: 2.5, z: -3.2, w: 0.28, h: 0.5, dir: "up" }); S.kick(tFifty + 4, 0.16); S.pop("sparks", tFifty + 4, 16, { x: 0.4, y: 2.5, z: -3.2, w: 1.4, h: 0.6 }); } },
        // 12 · So where's the crime?: back at the bush in golden evening light, Lefty scratches his chin; question mark
        { set: "bush", word: [7, "So"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0.9, 1.6, -6.2], { w: 2.2, a0: 14, a1: 6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { bushBase({ rig: false, logs: true }); H.logs.position.x = 0; S.actor("lefty", { x: 0.9, z: -6.2, expr: "nervous", prop: "chin", look: -0.3, headTilt: 8 });
            S.pop("question", tCrime - 4, 34, { x: 1.5, y: AH + 1.0, z: -6.2, w: 0.32, h: 0.46 }); } },
        // 13 · Their company, their hole.: the insider in his office, hands spread; THEIR COMPANY / THEIR HOLE
        { set: "broker", word: [7, "Their"], light: "office", cam: CAM.fit([-1.7, 1.7, -2.1], { w: 2.4, a0: 10, a1: 4, elev: 5, push: 0.1 }),
          act: (S, u, f) => { ins(S, { x: -1.7, z: -2.3, expr: "smile", prop: "shrug", look: 0 });
            S.pop("label", tTheir, 26, { x: -1.7, y: 2.75, z: -2.1, w: 1.5, h: 0.3, text: "THEIR COMPANY", bg: CREAM, col: INK }); S.pop("label", tHole7 - 4, 30, { x: -1.7, y: 2.75, z: -2.1, w: 1.3, h: 0.3, text: "THEIR HOLE", bg: GOLD, col: INK, hold: true }); } },
        // 14 · You see, it's a test: whip into a 1960s classroom, three kids at their desks, the teacher looks away
        { set: "school", word: [8, "You"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([-0.6, 1.1, -0.6], { w: 3.6, a0: -10, a1: -4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { S.actor("kidb", { x: -2.2, z: -0.5, expr: "nervous", look: 0.2 }); S.actor("kidc", { x: -0.6, z: -0.5, expr: "nervous", look: 0.1 }); S.actor("ziggy", { x: 1.0, z: -0.5, expr: "neutral", look: 0.6 });
            S.actor("teacher", { x: 1.4, z: -2.9, expr: "neutral", look: 0.8 }); S.fx("sweat", { x: -2.0, y: 1.3, z: -0.4, w: 0.2, h: 0.25 }); } },
        // 15 · where one kid saw the answer sheet: Ziggy leans over the teacher's desk and peeks; the sheet pops ANSWERS
        { set: "school", word: [8, "one"], light: "interior", cam: CAM.fit([1.6, 1.15, -2.2], { w: 2.0, a0: 14, a1: 6, elev: 12, push: 0.12 }),
          act: (S, u, f) => { S.actor("ziggy", { x: 1.2, z: -1.7, expr: f > tSaw ? "grin" : "whistle", look: 0.5, tilt: 10 });
            S.pop("label", tSheet - 4, 34, { x: 1.75, y: 1.25, z: -2.0, w: 0.9, h: 0.24, text: "ANSWERS", bg: RED, col: "#ffffff", hold: true }); S.pop("bulb", tSaw, 30, { x: 1.2, y: 1.7, z: -1.6, w: 0.3, h: 0.4 }); } },
        // 16 · Every share they buy: PUSH THROUGH into the violet stage; shares ride a belt from the shareholders to the insider
        { set: "meta", word: [9, "Every"], trans: "zoom", light: K.backdrop(VIOLET), cam: CAM.fit([0.9, 1.4, -1.0], { w: 5.6, a0: 8, a1: 2, e0: 8, e1: 5, push: 0.06 }),
          act: (S, u, f) => { stage(); H.certs.forEach((c, i) => { const k = E.prog(f - i * 12, tEvery, tDidnt + 10); c.p.visible = k > 0 && k < 1; c.p.position.set(E.lerp(3.2, -1.0, k), 0.88, -0.1); c.p.rotation.set(-0.6, 0, 0); });
            listeners(S, { expr: ["smile", "neutral", "smile"] }); ins(S, { x: -1.4, y: 0.4, z: -1.2, scale: 0.85, expr: "grin", prop: "fists", look: 0.4 });
            S.pop("bulb", tShare9, 40, { x: -1.4, y: 2.25, z: -1.1, w: 0.3, h: 0.4 }); } },
        // 17 · comes from someone who didn't: close on Mrs Penny handing over her share, "Twenty? Sold!"; DIDN'T KNOW
        { set: "meta", word: [9, "someone"], light: K.backdrop(VIOLET), cam: CAM.fit([1.3, 1.75, -1.0], { w: 2.0, a0: -10, a1: -4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { stage(); const c = H.certs[0]; c.p.visible = true; c.p.position.set(E.lerp(1.55, 0.6, E.prog(f, tSomeone, tDidnt + 10)), 0.88, -0.1); c.p.rotation.set(-0.6, 0, 0);
            listeners(S, { expr: ["smile", "neutral", "neutral"] }); S.say("Twenty? Sold!", tSomeone - 6, 34, { x: 1.45, y: 2.55, z: -1.0, w: 1.0, h: 0.38, tail: "left" });
            S.pop("label", tDidnt - 2, 28, { x: 1.1, y: 0.32, z: 0.25, w: 1.2, h: 0.28, text: "DIDN'T KNOW", bg: CREAM, col: RED, hold: true }); } },
        // 18 · In nineteen sixty-eight, a court: whip to the panelled courtroom; 1968
        { set: "court", word: [10, "In"], trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([-0.8, 1.9, -1.8], { w: 3.6, a0: 12, a1: 4, e0: 6, e1: 3, push: 0.1 }),
          act: (S, u, f) => { H.gavel.rotation.z = 0; S.actor("judge", { x: 0, y: 0.7, z: -3.1, expr: "stern", look: 0 }); ins(S, { x: -1.6, z: -0.6, expr: "nervous", look: 0.5 });
            S.pop("label", tSixty8 - 2, 40, { x: 0.6, y: 2.9, z: -2.2, w: 0.9, h: 0.36, text: "1968", bg: GOLD, col: INK, hold: true }); } },
        // 19 · made the rule: tell everyone — the judge raises the gavel; TELL EVERYONE
        { set: "court", word: [10, "made"], light: "lamp", cam: CAM.fit([0.4, 2.1, -2.8], { w: 2.4, a0: -10, a1: -4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.gavel.rotation.z = 0.9 * E.ss(E.prog(f, tMade, tRule10 + 6)); S.actor("judge", { x: 0, y: 0.7, z: -3.1, expr: "stern", prop: "point", look: 0.2 });
            S.pop("label", tTell10 - 2, 40, { x: 0, y: 3.05, z: -2.6, w: 1.8, h: 0.34, text: "TELL EVERYONE", bg: CREAM, col: INK, hold: true }); } },
        // 20 · or don't trade.: the gavel slams; OR DON'T TRADE! smash
        { set: "court", word: [10, "or"], trans: "smash", light: "lamp", coc: 10, cam: CAM.fit([0.8, 2.0, -2.5], { w: 2.0, a0: 8, a1: 2, elev: 6, push: 0.12 }),
          act: (S, u, f) => { const k = E.prog(f, tTrade - 6, tTrade); H.gavel.rotation.z = 0.9 * (1 - k * k); S.actor("judge", { x: 0, y: 0.7, z: -3.1, expr: f > tTrade ? "stern" : "neutral", look: 0.3 });
            S.kick(tTrade, 0.3); S.pop("impact", tTrade, 30, { x: 0.8, y: 2.9, z: -2.3, w: 1.6, h: 0.44, text: "OR DON'T TRADE!" }); S.pop("puff", tTrade, 14, { x: 1.4, y: 1.9, z: -2.2, w: 0.6, h: 0.3 }); } },
        // 21 · It even judged one insider: back in the press room at 10:00, the insider slips away from the podium toward the wall phone (twist: music stops)
        { set: "press", word: [11, "It"], trans: "dissolve", light: "interior", cam: CAM.fit([2.4, 1.8, -2.8], { w: 3.6, a0: 10, a1: 4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.clock.time(10.1); H.map.draw({ x: 1 }); S.actor("spokes", { x: 0, z: -2.9, expr: "grin", prop: "point", look: 0.5 });
            const k = E.ss(E.prog(f, tJudged, tOrdered + 6)); ins(S, { x: E.lerp(1.6, 3.7, k), z: -3.0, mode: k > 0 && k < 1 ? "stroll" : "stand", phase: f * 0.06, expr: "whistle", look: 0.6 });
            S.pop("label", tInsider - 2, 36, { x: 2.6, y: 2.9, z: -2.6, w: 1.2, h: 0.3, text: "INSIDER", bg: INK, col: GOLD, hold: true }); } },
        // 22 · who ordered right after the announcement: at the wall phone, the insider whispers his order; 10:20 · ORDER
        { set: "press", word: [11, "right"], light: "interior", cam: CAM.fit([3.8, 1.7, -3.2], { w: 2.0, a0: -14, a1: -6, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.clock.time(10.33); H.handset.position.set(3.95, 1.95, -3.4); H.handset.rotation.set(0, 0, 0.5); ins(S, { x: 3.8, z: -3.4, expr: "grin", prop: "chin", look: 0.4 });
            S.pop("label", tRight, 40, { x: 3.4, y: 2.75, z: -3.0, w: 1.3, h: 0.3, text: "10:20 · BUY", bg: GOLD, col: INK, hold: true }); S.pop("dollar", tAnn, 20, { x: 4.4, y: 2.3, z: -3.2, w: 0.4, h: 0.4 }); } },
        // 23 · before the news hit the ticker.: insert on the ticker under its glass dome; the tape is still blank, then clacks 10:54 NEWS
        { set: "press", word: [11, "before"], light: "interior", coc: 11, steady: true, cam: CAM.fit([-3.5, 1.05, -2.2], { w: 1.5, a0: 12, a1: 4, elev: 8, push: 0.1 }),
          act: (S, u, f) => { H.clock.time(10.9); H.tape.draw({ t: f >= tTicker ? "10:54  TGS  STRIKE" : "......." }); H.tape.p.position.x = -3.4 + (f >= tTicker ? 0.05 * Math.sin(f * 1.4) : 0);
            S.pop("label", tTicker - 2, 34, { x: -3.5, y: 1.6, z: -2.1, w: 0.9, h: 0.26, text: "10:54", bg: CREAM, col: INK, hold: true }); S.kick(tTicker, 0.06); } },
        // 24 · Too early.: push through into the violet stage; the insider beside the megaphone already on the phone; TOO EARLY
        { set: "meta", word: [12, "Too"], trans: "zoom", light: K.backdrop("#2a1f48"), cam: CAM.fit([-2.2, 1.7, -1.0], { w: 3.2, a0: -8, a1: -2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { stage(); H.phone.visible = true; H.phone.position.set(-1.18, 1.62, -1.0); H.phone.rotation.set(0, 0, 0.5); H.mega.scale.setScalar(1 + 0.05 * Math.sin(f * 0.8));
            ins(S, { x: -1.4, y: 0.4, z: -1.2, scale: 0.85, expr: "grin", prop: "chin", look: -0.3 });
            S.pop("ring", tToo, 16, { x: -2.6, y: 1.75, z: -1.1, w: 0.8, h: 0.8, col: GOLD }); S.pop("label", tEarly - 2, 40, { x: -1.4, y: 2.75, z: -1.0, w: 1.4, h: 0.34, text: "TOO EARLY", bg: RED, col: "#ffffff", hold: true }); } },
        // 25 · News isn't out when you say it. It's out when they hear it.: wide, the gold ring travels from the megaphone past the
        // insider to the shareholders; on "it." it hits them all: HEARD! smash, every face lights up
        { set: "meta", word: [12, "News"], light: K.backdrop("#2a1f48"), steady: true, cam: CAM.fit([-0.1, 1.5, -1.0], { w: 7.2, a0: 4, a1: 0, e0: 6, e1: 4, push: 0.04 }),
          act: (S, u, f) => { stage(); H.phone.visible = true; H.phone.position.set(-1.18, 1.62, -1.0); H.phone.rotation.set(0, 0, 0.5); H.mega.scale.setScalar(1 + 0.06 * Math.sin(f * 0.8));
            const k = E.prog(f, tIts, tIt12); const rx = E.lerp(-2.5, 3.5, k); if (f >= tNews12 && f < tIt12 + 2) S.fx("ring", { x: f < tIts ? -2.5 + 0.3 * E.prog(f, tNews12, tIts) : rx, y: 1.75, z: -1.0, w: 0.8 + 1.2 * k, h: 0.8 + 1.2 * k, col: GOLD, t: (f * 0.05) % 1 });
            ins(S, { x: -1.4, y: 0.4, z: -1.2, scale: 0.85, expr: "grin", prop: "chin", look: -0.3 });
            listeners(S, { expr: f > tIt12 ? ["shock", "laugh", "shock"] : ["neutral", "neutral", "neutral"] });
            if (f > tIt12) S.fx("exclaim", { x: 2.3, y: 2.6, z: -1.0, w: 0.3, h: 0.45 });
            S.pop("label", tSay - 4, 34, { x: -2.6, y: 2.95, z: -1.0, w: 1.1, h: 0.3, text: "SAID", bg: CREAM, col: INK });
            S.kick(tIt12, 0.32); S.pop("impact", tIt12, 30, { x: 2.3, y: 3.1, z: -0.9, w: 1.5, h: 0.5, text: "HEARD!" }); S.pop("burst", tIt12, 18, { x: 2.3, y: 1.8, z: -0.8, w: 2.4, h: 1.2 }); } },
        // 26 · Follow…: calm golden bush, the pines over the hole; Lefty smiles and points up at the follow card, framed low
        { set: "bush", word: [13, "Follow."], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.6, 2.3, -6.0], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { bushBase({ rig: false, logs: true }); H.logs.position.x = 0; S.actor("lefty", { x: 0.6, z: -6.0, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
