// "It Halves It, Too" — Luca Pacioli's rule of 72 (Summa de arithmetica, Venice, 1494).
// Documented (MacTutor "A Napierian logarithm before Napier" and Pacioli biography; Wikipedia "Rule of 72" and "Luca Pacioli";
// ASA CHANCE): the Summa (Venice, 1494, fol. 181 n. 44) gives the rule of 72 for how many years money takes to double, with
// the example 6 per cent -> 12 years ("tieni per regola 72 a mente"), and no derivation; Pacioli was a Franciscan friar and a
// close friend of Leonardo da Vinci in Milan (Leonardo drew the figures for his Divina proportione). The fee arithmetic
// (72 / 2 = 36; 0.98^36 = 0.48) is a calculation.
// Invented for illustration: Marco the Venetian merchant, the candle, the dough analogy, the FEE goblin, the purple stage,
// every face, sign and set design; Pacioli's and Leonardo's looks are not documented (generic robe / red cap).
// Worlds: a 1494 Venetian print shop (frame 0: the press platen slams down); a red damask counting house by candlelight;
// a Venice canal with gondola and quay (golden follow shot); Pacioli's book-lined study with Leonardo at an easel; a sunny
// kitchen windowsill with rising dough (analogy); a violet "72" stage with a chalk board, two coin towers, the FEE goblin
// and a giant 72 coin that cracks in half on "too."
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#c8402e", GOLD = "#f2c14e", CREAM = "#f6f1e4", VIO = "#2a1f52", PLUM = "#4a2a6a", NAVY = "#24324e", GREEN = "#2f7a4a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const tx = (B, s, bg, fg, w, h) => B.textTex(s, bg, fg, 1024, Math.round((1024 * h) / w));
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const glow = (B, col) => new B.THREE.MeshBasicMaterial({ color: col, fog: false });

  // merchant's ledger: n lines of 100 x 1.06^k, scribbled
  const ledgerPaint = (c, w, h, q) => { c.fillStyle = "#efe4c4"; c.fillRect(0, 0, w, h); c.strokeStyle = "#c8b890"; c.lineWidth = 3;
    for (let i = 0; i < 14; i++) { c.beginPath(); c.moveTo(w * 0.05, h * (0.1 + i * 0.064)); c.lineTo(w * 0.95, h * (0.1 + i * 0.064)); c.stroke(); }
    c.fillStyle = "#3a2a1a"; c.font = `italic bold ${Math.round(h * 0.052)}px Georgia, serif`; c.textBaseline = "alphabetic";
    const n = Math.min(13, q.n ?? 0); let v = 100;
    for (let i = 0; i < n; i++) { c.textAlign = "left"; c.fillText(i === 0 ? "100" : `${(v / 1.06).toFixed(2)} × 1.06`, w * 0.08, h * (0.088 + i * 0.064)); c.textAlign = "right"; c.fillStyle = i === 12 ? "#b8302a" : "#3a2a1a"; c.fillText(v.toFixed(2), w * 0.92, h * (0.088 + i * 0.064)); c.fillStyle = "#3a2a1a"; v *= 1.06; }
    if (q.ring) { c.strokeStyle = RED; c.lineWidth = 10; c.beginPath(); c.ellipse(w * 0.78, h * (0.072 + 12 * 0.064), w * 0.2, h * 0.04, 0, 0, 7); c.stroke(); } };
  // Pacioli's page: Italian lines, then "tieni per regola 72 a mente" with the 72 written in (k = 0..1)
  const pagePaint = (c, w, h, q) => { c.fillStyle = "#f2e8cc"; c.fillRect(0, 0, w, h); ctr(c);
    c.fillStyle = "#8a3a22"; c.font = `bold ${Math.round(h * 0.07)}px Georgia, serif`; c.fillText("SUMMA · 1494", w / 2, h * 0.09);
    c.fillStyle = "#8a7a60"; for (let i = 0; i < 6; i++) c.fillRect(w * 0.08, h * (0.18 + i * 0.05), w * (0.84 - (i % 3) * 0.12), h * 0.014);
    c.fillStyle = "#3a2a1a"; c.font = `italic ${Math.round(h * 0.06)}px Georgia, serif`; c.fillText("tieni per regola", w / 2, h * 0.53); c.fillText("a mente", w / 2, h * 0.9);
    const k = q.k ?? 0; if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k * 1.5); c.fillStyle = q.glow ? "#b8302a" : "#2a1a10"; c.font = `bold ${Math.round(h * 0.25)}px Georgia, serif`; c.fillText("72", w / 2, h * 0.72); c.restore(); } };
  // chalk board on the stage
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#23302a"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#f4efe2";
    const big = Math.round(h * 0.3); c.font = `bold ${big}px "Arial Black", sans-serif`;
    if (q.m === "ask") { c.fillText("72 ÷ ?", w / 2, h * 0.5); return; }
    const d = q.m === "fee" ? 2 : 6; c.fillText(`72 ÷ ${d}`, w / 2, h * 0.32);
    if (q.ans) { c.fillStyle = q.m === "fee" ? "#ff7a6a" : "#9af0a8"; c.font = `bold ${Math.round(h * 0.22)}px "Arial Black", sans-serif`; c.fillText(q.m === "fee" ? "= 36 YEARS" : "= 12 YEARS", w / 2, h * 0.72); } };
  // Leonardo's easel: a polyhedron sketch drawn in (k)
  const sketchPaint = (c, w, h, q) => { c.fillStyle = "#f0e2c0"; c.fillRect(0, 0, w, h); c.strokeStyle = "#5a3a22"; c.lineWidth = 7; const k = q.k ?? 1;
    const cx = w / 2, cy = h * 0.5, r = w * 0.32, pts = []; for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + (i * Math.PI) / 3; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    const segs = []; for (let i = 0; i < 6; i++) { segs.push([pts[i], pts[(i + 1) % 6]]); segs.push([pts[i], [cx, cy]]); } segs.push([pts[0], pts[2]], [pts[2], pts[4]], [pts[4], pts[0]]);
    const n = Math.floor(segs.length * k); for (let i = 0; i < n; i++) { c.beginPath(); c.moveTo(...segs[i][0]); c.lineTo(...segs[i][1]); c.stroke(); } };

  // a candle: wax column (dyn, shrinks), flame (dyn)
  const candle = (B, x, y, z) => { const g = B.grp(x, y, z, 0, 1); B.cyl(0.09, 0.11, 0.03, "metal:#c9a44a", 0, 0, 0, { in: g, seg: 16 });
    const wax = B.dyn(B.cyl(0.045, 0.045, 0.3, "#f4ecd8", 0, 0.03, 0, { in: g, seg: 14 }));
    const flame = B.dyn(B.grp(0, 0.36, 0, 0, 1, g)); B.ball(0.03, glow(B, "#ffd060"), 0, 0.03, 0, { in: flame, cast: false, sy: 1.8 }); B.ball(0.07, glow(B, "#ff9a30"), 0, 0.02, 0, { in: flame, cast: false, sy: 1.3 }).material.transparent = true;
    return { wax, flame }; };
  const setCandle = (cd, k, out = false) => { const L = Math.max(0.04, 1 - k); cd.wax.scale.y = L; cd.flame.position.y = 0.03 + 0.3 * L + 0.03; cd.flame.visible = !out; };

  // a coin tower of n gold discs, grows by group scale
  const tower = (B, x, z, n, col = "#f2c14e") => { const g = B.dyn(B.grp(x, 0.45, z, 0, 1)); for (let i = 0; i < n; i++) B.cyl(0.42, 0.42, 0.1, col, (Math.sin(i * 7) * 0.02), i * 0.1, 0, { in: g, seg: 28 }); return g; };

  // the giant 72 coin: two half discs (left "7", right "2")
  const bigCoin = (B, x, y, z) => { const g = B.dyn(B.grp(x, y, z, 0, 1)); const halves = [];
    for (const [s, digit] of [[-1, "7"], [1, "2"]]) { const hg = B.dyn(B.grp(0, 0, 0, 0, 1, g));
      const geo = new B.THREE.CylinderGeometry(1.1, 1.1, 0.22, 40, 1, false, s < 0 ? Math.PI : 0, Math.PI); const me = new B.THREE.Mesh(geo, B.mat("#f2c14e")); me.rotation.x = Math.PI / 2; me.castShadow = true; hg.add(me);
      const rim = new B.THREE.Mesh(new B.THREE.TorusGeometry(0.95, 0.04, 8, 40, Math.PI), B.mat("#c9952a")); rim.rotation.z = s < 0 ? Math.PI / 2 : -Math.PI / 2; rim.position.z = 0.115; hg.add(rim);
      B.plate(0.5, 0.8, tx(B, digit, "#f2c14e", "#8a5a10", 0.5, 0.8), s * 0.36, 0, 0.12, { in: hg, d: 0.01, edge: "#f2c14e" });
      halves.push(hg); }
    return { g, halves }; };

  return {
    cast: {
      marco: { jacket: "#2a5a9a", pants: "#7a2a2a", boots: "#3a2418", hat: "cap", cap: "#c8402e", capColor: "#c8402e", skin: "#f2c8a0", buttons: "#f2c14e" },
      luca: { jacket: "#6a4a2e", pants: "#6a4a2e", boots: "#3a2418", hat: "hair", hair: "#5a4632", skin: "#eec4a0", dress: "#6a4a2e", buttons: "#e8dcc0" },
      leo: { jacket: "#8a3a5a", pants: "#3a3048", boots: "#2a1a14", hat: "cap", cap: "#a82a2a", capColor: "#a82a2a", skin: "#f0c8a4", moustache: "#8a6a4a" },
      printer: { jacket: "#5a6a4a", pants: "#3a3a30", boots: "#2a1a10", hat: "beanie", cap: "#7a4a2a", skin: "#e8b890", build: "stout" },
      fee: { jacket: "#1e1830", pants: "#1e1830", boots: "#0e0c16", hat: "tophat", cap: "#120f1e", skin: "#a898c8", buttons: "#c8402e" },
    },
    sets: {
      // Venetian print shop, 1494: wooden press, type cases, sheets drying on lines
      press: (B) => {
        B.set.room({ style: "cabin", wall: "plaster:#d8b88a", floor: "floor:#7a5232", w: 9, d: 7, h: 4.2, door: false, windows: [-3.0] });
        B.box(2.0, 0.9, 1.0, "planks:#6a4226", 0, 0, -1.2);                                  // bed
        for (const x of [-0.85, 0.85]) B.box(0.22, 3.0, 0.22, "planks:#5a3820", x, 0, -1.2);    // posts
        B.box(2.0, 0.3, 0.4, "planks:#5a3820", 0, 2.7, -1.2);                                  // head beam
        B.cyl(0.08, 0.08, 0.9, "metal:#8a7a5a", 0, 1.8, -1.2, { seg: 10 });                    // screw
        H.platen = B.dyn(B.grp(0, 1.5, -1.2, 0, 1)); B.box(1.3, 0.16, 0.8, "planks:#7a4e2a", 0, 0, 0, { in: H.platen }); B.box(0.08, 0.08, 1.2, "metal:#6a6050", 0.55, 0.2, 0, { in: H.platen });
        H.sheet = B.dyn(B.plate(0.9, 0.62, tx(B, "SUMMA", "#f2e8cc", "#8a3a22", 0.9, 0.62), 0, 0.93, -1.2, { d: 0.01, rx: -Math.PI / 2, edge: "#e8dcc0" }));
        for (let i = 0; i < 5; i++) B.plate(0.6, 0.8, tx(B, "", "#f2e8cc", "#f2e8cc", 0.6, 0.8), -2.6 + i * 1.3, 3.3, -0.4, { d: 0.01, edge: "#e8dcc0" });
        B.box(8.6, 0.02, 0.02, "#5a4a3a", 0, 3.72, -0.4);
        B.prop.shelf({ x: 2.9, z: -3.1, w: 1.6, h: 1.8 }); B.prop.shelf({ x: -1.8, z: -3.1, w: 1.4, h: 1.6 });
        B.plate(3.2, 0.5, tx(B, "STAMPERIA · VENEZIA", "#7a2a22", GOLD, 3.2, 0.5), 0.5, 3.0, -3.45, { d: 0.04, edge: GOLD });
        B.prop.barrel({ x: -3.4, z: -1.4 }); B.prop.crate({ x: 3.4, z: -1.0, size: 0.6, label: "INK" });
        B.lamp(0, 3, 2.5, "#fff0d8", 1.2, 12);
      },
      // merchant's counting house: red damask, desk, candle, ledger, coins
      counting: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#8a2a2a", floor: "tiles:#e8d8b8:#5a3a2a", w: 8, d: 7, h: 4.0, door: false, windows: [2.4] });
        B.prop.desk({ x: 0, z: -1.2, col: "#5a3420" });
        H.cd = candle(B, -0.55, 0.78, -1.15);
        H.ledger = live(B, 0.7, 0.9, 0.15, 0.82, -1.1, ledgerPaint, { frame: "#8a6a3a", rx: -1.2, init: { n: 0 } });
        B.prop.coinStack({ x: 0.7, y: 0.78, z: -1.3, n: 7, r: 0.09 }); B.prop.coinStack({ x: 0.85, y: 0.78, z: -1.15, n: 4, r: 0.09 });
        B.prop.chair({ x: 0, z: -0.35, col: "#5a3420" });
        B.prop.shelf({ x: -2.8, z: -3.2, w: 1.6, h: 1.8 }); B.prop.moneyBag({ x: 2.9, z: -2.6 });
        H.candleLamp = B.lamp(-0.55, 1.4, -0.6, "#ffb860", 1.6, 7);
      },
      // Venice canal: facades straight out of the water, a stone quay, a gondola
      canal: (B) => {
        B.set.street({ style: ["victorian", "village", "brick"], ground: "water", road: 12, seed: 14, length: 70, signs: [] });
        B.box(2.2, 0.25, 70, "cobble", -4.8, -0.1, -10);                                     // quay on the left
        for (let i = 0; i < 6; i++) B.cyl(0.07, 0.07, 1.6, i % 2 ? "#c8402e" : "#f4efe2", -3.4, -0.4, -1.2 - i * 3.2, { seg: 10 }); // mooring poles
        const gd = B.grp(-1.6, 0.02, -2.8, 0.08, 1); B.box(0.7, 0.3, 4.2, "#14121a", 0, 0, 0, { in: gd }); B.box(0.12, 0.6, 0.12, "#14121a", 0, 0.2, 2.1, { in: gd }); B.box(0.08, 0.8, 0.3, "metal:#c9c9c9", 0, 0.3, -2.2, { in: gd });
        const br = B.grp(0, 0, -16, 0, 1); for (let i = 0; i < 7; i++) B.box(12.4, 0.25, 0.9, "concrete:#d8ccb0", 0, Math.sin((i / 6) * Math.PI) * 1.4 + 0.6, -2.7 + i * 0.9, { in: br });
      },
      // Pacioli's study: books, desk with the Summa page, Leonardo's easel
      study: (B) => {
        B.set.room({ style: "library", w: 9, d: 7, h: 4.2, door: false });
        B.prop.desk({ x: -0.6, z: -1.3, col: "#4a2e1c" });
        H.page = live(B, 0.8, 1.0, -0.6, 1.2, -1.35, pagePaint, { frame: "#a8946a", rx: -0.45, init: {} });
        B.cyl(0.01, 0.01, 0.4, "#f4f0e6", -0.15, 0.8, -1.25, { rz: -0.5 });              // quill
        H.lampS = B.prop.lamp({ kind: "desk", x: -1.3, y: 0.78, z: -1.5, col: "#8a3a22" });
        const ez = B.grp(1.7, 0, -1.6, -0.35, 1); for (const sx of [-0.4, 0.4]) B.box(0.06, 1.9, 0.06, "planks:#7a4e2a", sx, 0, 0, { in: ez }); B.box(1.0, 0.06, 0.1, "planks:#7a4e2a", 0, 0.7, 0.05, { in: ez });
        H.sketch = live(B, 0.95, 0.95, 1.7, 1.28, -1.55, sketchPaint, { frame: "#5a3a22", ry: -0.35, init: { k: 1 } });
        B.prop.globe({ x: 3.2, z: -2.6 }); B.prop.rug({ x: 0, z: -0.4, w: 4, d: 2.6, col: "#7a2a2a" });
        B.lamp(0, 3, 2.5, "#ffe0b0", 1.0, 12);
      },
      // kitchen windowsill: a bowl of dough in the sun, a wall clock
      kitchen: (B) => {
        B.set.room({ style: "kitchen", w: 8, d: 6, h: 3.8, door: false, windows: [0], lit: true });
        B.box(1.9, 0.12, 0.45, "planks:#c8a06a", 0, 1.1, -2.8);                                    // windowsill
        B.box(2.6, 1.1, 0.7, "planks:#a8743a", 0, 0, -2.6);                                        // counter
        B.cyl(0.3, 0.2, 0.22, "#e8e4f0", -0.15, 1.22, -2.78, { seg: 24 });                         // bowl
        H.dough = B.dyn(B.ball(0.22, "#f4e2b8", -0.15, 1.44, -2.78, { sy: 0.6, seg: 24 }));
        H.clockK = B.prop.clock({ x: 2.2, y: 2.4, z: -2.95, r: 0.4 });
        B.prop.plant({ x: 0.55, y: 1.22, z: -2.8, s: 0.45 });
        B.prop.shelf({ x: -2.8, z: -2.7, w: 1.3, h: 1.5 });
        B.lamp(0, 2.2, -1.5, "#fff2d0", 1.4, 8);
      },
      // violet "72" stage: board, two coin towers, the giant coin
      stage: (B) => {
        B.set.stage({ floor: "#3a2a6a", back: VIO });
        H.board = live(B, 3.0, 1.7, 0, 2.9, -3.2, boardPaint, { frame: "#7a4e2a", init: { m: "ask" } });
        B.prop.pedestal({ x: -1.1, z: -1.2, r: 0.6, h: 0.45, col: CREAM, trim: GOLD }); B.prop.pedestal({ x: 1.1, z: -1.2, r: 0.6, h: 0.45, col: CREAM, trim: GOLD });
        H.tA = tower(B, -1.1, -1.2, 12); H.tB = tower(B, 1.1, -1.2, 12, "#e0b040");
        H.labA = B.dyn(B.plate(1.1, 0.3, tx(B, "NO FEE", GREEN, CREAM, 1.1, 0.3), -1.1, 0.25, -0.55, { d: 0.02, edge: GOLD }));
        H.labB = B.dyn(B.plate(1.1, 0.3, tx(B, "2% FEE", RED, CREAM, 1.1, 0.3), 1.1, 0.25, -0.55, { d: 0.02, edge: GOLD }));
        H.coin = bigCoin(B, 0, 2.0, 0.2);
        B.lamp(0, 5, 3, "#fff0d8", 1.6, 16);
      },
    },
    shots: (() => {
      const tIn = W(0, "In"), t94 = W(0, "ninety-four,"), tFriar0 = W(0, "friar"), tMoney0 = W(0, "money"), tNever = W(0, "never"), tExpl = W(0, "explained."),
        tImag = W(1, "Imagine"), tVen = W(1, "Venice"), tSix1 = W(1, "six"),
        tWhen = W(2, "When"), tDouble2 = W(2, "double?"), tMult = W(2, "multiply"), tCand = W(2, "candlelight,"), tAgain = W(2, "again"), tAgain2 = W(2, "again."),
        tTwelve3 = W(3, "Twelve"), tGone = W(3, "gone."),
        tThen = W(4, "Then"), tLuca = W(4, "Luca"), tLeo = W(4, "Leonardo"), tWrote = W(4, "wrote:"), t72 = W(4, "seventy-two"), tMind = W(4, "mind."),
        tDivide = W(5, "Divide"), tSix5 = W(5, "Six"), tTwelve5 = W(5, "Twelve"), tYears5 = W(5, "years."),
        tNo = W(6, "No"), tSo = W(6, "So"), tNumber = W(6, "number"), tFuture = W(6, "future?"),
        tYou7 = W(7, "You"), tDough7 = W(7, "dough"), tSill = W(7, "windowsill."),
        tThe8 = W(8, "The"), tRises = W(8, "rises"), tDoubles8 = W(8, "doubles"), tClock = W(8, "clock."),
        tMoney9 = W(9, "Money"), tEarn9 = W(9, "earnings"), tSame = W(9, "same."),
        tBut = W(10, "But"), tDark = W(10, "dark"), tTwin = W(10, "twin."),
        tIt11 = W(11, "It"), tComp = W(11, "compounds."), tIncl = W(11, "Including"), tFees = W(11, "fees."),
        tA12 = W(12, "A"), tTwo12 = W(12, "two"), tFee12 = W(12, "fee?"), tDiv12 = W(12, "Divide:"), t36 = W(12, "thirty-six"), tYears12 = W(12, "years."),
        tBy = W(13, "By"), tEaten = W(13, "eaten"), tHalf13 = W(13, "half"), tWhat = W(13, "what"), tHad = W(13, "had."),
        t72b = W(14, "Seventy-two"), tDoubles14 = W(14, "doubles"), tMoney14 = W(14, "money."), tIt14 = W(14, "It"), tHalves = W(14, "halves"), tToo = W(14, "too."),
        tFollow = W(15, "Follow,");

      const platen = (f, fall) => { const k = E.prog(f, fall - 8, fall); H.platen.position.y = E.lerp(1.6, 1.0, E.easeIn(k)) + (f > fall && f < fall + 6 ? 0.02 * Math.sin((f - fall) * 2) : 0); };
      const stageBase = (o = {}) => { H.board.draw({ m: o.m ?? "ask", ans: !!o.ans }); H.tA.scale.y = o.a ?? 1; H.tB.scale.y = o.b ?? 1; H.tA.visible = o.towers !== false; H.tB.visible = o.towers !== false;
        H.labA.visible = o.towers !== false; H.labB.visible = o.towers !== false; H.coin.g.visible = !!o.coin; };
      const half = (k) => E.lerp(1, 0.48, E.ss(k));
      const dark = (k) => K.mixLight(K.backdrop(VIO), K.backdrop("#120a22"), k);

      return [
        // 0 · frame 0: the camera dives at the press as the platen slams down on the sheet — 1494
        { set: "press", f: 0, light: "interior", steady: true,
          cam: CAM.keys([[0, { p: [2.6, 3.4, 4.2], t: [0, 1.2, -1.2], fov: 50 }], [0.45, { p: [0.9, 2.0, 2.4], t: [0, 1.1, -1.2], fov: 46 }], [1, { p: [0.5, 1.8, 2.1], t: [0, 1.15, -1.2], fov: 44 }]]),
          act: (S, u, f) => { platen(f, tIn + 4); S.kick(tIn + 4, 0.16); S.pop("puff", tIn + 4, 14, { x: 0, y: 1.05, z: -0.7, w: 1.8, h: 0.4 });
            S.actor("printer", { x: -1.0, z: -0.3, expr: f > tIn + 4 ? "grin" : "stern", prop: "fists", look: 0.4 });
            S.pop("label", t94 - 4, 50, { x: 0, y: 3.0, z: -0.8, w: 1.1, h: 0.42, text: "1494", bg: GOLD, col: INK, hold: true }); } },
        // 1 · a friar printed a money trick: Fra Luca holds up the fresh sheet; at "never explained" — a big ?
        { set: "press", word: [0, "friar"], lead: 3, light: "interior", cam: CAM.fit([0.9, 1.35, -0.4], { w: 2.4, a0: 16, a1: 8, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.platen.position.y = 1.6; H.sheet.visible = false; S.actor("luca", { x: 0.9, z: -0.2, expr: f > tNever - 2 ? "smile_closed" : "grin", prop: f > tNever ? "shrug" : "paper", look: -0.1 });
            S.pop("coin", tMoney0, 16, { x: 0.4, y: 2.1, z: 0, w: 0.3, h: 0.3, rise: 0.4 });
            S.pop("question", tExpl - 2, 30, { x: 1.4, y: AH + 0.6, z: -0.1, w: 0.45, h: 0.55, hold: true }); } },
        // 2 · Imagine you're a Venice merchant: whip to the canal; Marco on the quay with his gondola
        { set: "canal", word: [1, "Imagine"], trans: "whip", dir: 1, light: "day", cam: CAM.fit([-3.6, 1.6, -1.6], { w: 4.0, a0: 26, a1: 16, elev: 5, push: 0.1 }),
          act: (S, u, f) => { S.actor("marco", { x: -4.4, z: -1.0, expr: "grin", look: 0.3, prop: f > tSix1 - 4 ? "point" : null });
            S.pop("label", tVen - 2, 36, { x: -3.6, y: 2.85, z: -1.4, w: 1.2, h: 0.38, text: "VENICE", bg: CREAM, col: RED, hold: true });
            S.pop("label", tSix1 - 2, 40, { x: -3.4, y: 2.35, z: -1.0, w: 1.3, h: 0.38, text: "6% A YEAR", bg: GOLD, col: INK, hold: true }); } },
        // 3 · When does your gold double? Counting house; Marco at the desk, coins, a ? pops
        { set: "counting", word: [2, "When"], light: "lamp", cam: CAM.fit([0.1, 1.2, -1.0], { w: 2.4, a0: -14, a1: -6, elev: 7, push: 0.1 }),
          act: (S, u, f) => { setCandle(H.cd, 0); H.ledger.draw({ n: 1 }); S.actor("marco", { x: 0, z: -0.45, mode: "sit", expr: "neutral", look: 0.2, prop: "chin" });
            S.pop("question", tDouble2 - 4, 26, { x: 0.45, y: 1.9, z: -0.4, w: 0.4, h: 0.5 }); S.pop("label", tDouble2 - 6, 28, { x: -0.4, y: 2.2, z: -0.9, w: 0.7, h: 0.36, text: "x2 ?", bg: GOLD, col: INK, hold: true }); } },
        // 4 · You multiply by candlelight: insert on the ledger filling up
        { set: "counting", word: [2, "multiply"], lead: 3, light: "lamp", steady: true, coc: 10, cam: CAM.fit([0.15, 0.85, -1.1], { w: 0.95, a0: 6, a1: 2, e0: 44, e1: 40, push: 0.08 }),
          act: (S, u, f) => { setCandle(H.cd, 0.2 * u); H.ledger.draw({ n: 1 + Math.floor(E.prog(f, S.a, tAgain + 2) * 4) }); } },
        // 5 · again and again: dissolve, Marco sweating over the page, candle shrinking
        { set: "counting", word: [2, "again"], trans: "dissolve", light: "lamp", cam: CAM.fit([-0.25, 1.15, -0.9], { w: 1.8, a0: 22, a1: 14, elev: 6, push: 0.12 }),
          act: (S, u, f) => { setCandle(H.cd, 0.3 + 0.3 * u); H.ledger.draw({ n: 5 + Math.floor(u * 4) }); S.actor("marco", { x: 0, z: -0.45, mode: "sit", expr: "nervous", prop: "paper", look: -0.1 });
            S.pop("sweat", S.a + 4, 30, { x: 0.25, y: 1.45, z: -0.3, w: 0.25, h: 0.25, pop: false }); } },
        // 6 · Twelve lines later, your candle's gone: twelve lines, the candle burns down and goes out — dark
        { set: "counting", word: [3, "Twelve"], lead: 3, steady: true, light: (u) => K.mixLight(K.light("lamp"), K.light("night"), E.ss(E.clamp((u - 0.6) / 0.25))),
          cam: CAM.fit([-0.1, 1.15, -1.0], { w: 2.0, a0: -8, a1: -2, elev: 10, push: 0.08 }),
          act: (S, u, f) => { const out = f >= tGone + 4; setCandle(H.cd, 0.6 + 0.38 * E.prog(f, S.a, tGone + 4), out); H.ledger.draw({ n: 9 + Math.floor(E.prog(f, S.a, tGone) * 4), ring: f > tGone - 4 });
            S.actor("marco", { x: 0, z: -0.45, mode: "sit", expr: out ? "dazed" : "pained", look: -0.2 });
            S.pop("label", tTwelve3, 34, { x: 0.0, y: 2.05, z: -1.0, w: 0.9, h: 0.34, text: "12 LINES", bg: CREAM, col: INK, hold: true });
            S.pop("smoke", tGone + 4, 30, { x: -0.55, y: 1.35, z: -1.1, w: 0.4, h: 0.6, pop: false }); } },
        // 7 · Then Friar Luca Pacioli: whip to the study; the friar at his desk — FRA LUCA PACIOLI
        { set: "study", word: [4, "Then"], trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([-0.6, 1.3, -0.9], { w: 2.4, a0: -12, a1: -4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.page.draw({ k: 0 }); S.actor("luca", { x: -0.6, z: -0.5, mode: "sit", expr: "smile", look: 0.1 });
            S.pop("label", tLuca - 2, 50, { x: -0.6, y: 2.35, z: -0.8, w: 1.9, h: 0.36, text: "FRA LUCA PACIOLI", bg: "#5a3a22", col: GOLD, hold: true }); } },
        // 8 · Leonardo da Vinci's friend: Leonardo at the easel drawing a solid; the friar turns to him
        { set: "study", word: [4, "Leonardo"], lead: 3, light: "lamp", cam: CAM.fit([0.4, 1.4, -1.0], { w: 3.6, a0: 12, a1: 6, elev: 5, push: 0.06 }),
          act: (S, u, f) => { H.page.draw({ k: 0 }); H.sketch.draw({ k: E.prog(f, S.a, tWrote) }); S.actor("luca", { x: -0.6, z: -0.5, mode: "sit", expr: "grin", look: 0.6 });
            S.actor("leo", { x: 1.3, z: -0.9, expr: "smile", prop: "point", look: 0.4 }); S.pop("heart", tWrote - 14, 18, { x: 0.35, y: 2.05, z: -0.6, w: 0.3, h: 0.3 });
            S.pop("label", tLeo, 40, { x: 1.0, y: 2.4, z: -0.9, w: 1.8, h: 0.3, text: "LEONARDO DA VINCI", bg: CREAM, col: "#8a3a5a", hold: true }); } },
        // 9 · wrote: keep seventy-two in mind — insert on the page, the 72 written in, glowing
        { set: "study", word: [4, "wrote:"], lead: 2, light: "lamp", steady: true, coc: 11, cam: CAM.fit([-0.6, 1.2, -1.35], { w: 1.1, a0: 4, a1: 0, e0: 22, e1: 18, push: 0.1 }),
          act: (S, u, f) => { H.page.draw({ k: Math.round(E.prog(f, t72 - 6, t72 + 10) * 10) / 10, glow: f > tMind - 4 }); S.pop("sparks", t72 + 8, 14, { x: -0.6, y: 1.1, z: -1.1, w: 0.8, h: 0.3 }); } },
        // 10 · Divide it by the interest: push through the page into the violet stage; 72 ÷ 6 = 12 YEARS, the coin x2
        { set: "stage", word: [5, "Divide"], trans: "zoom", light: K.backdrop(VIO), cam: CAM.fit([0, 2.6, -2.2], { w: 3.6, a0: -6, a1: 6, elev: 2, push: 0.1 }),
          act: (S, u, f) => { stageBase({ m: f >= tSix5 - 2 ? "six" : "ask", ans: f >= tTwelve5 - 2, towers: false }); S.kick(tTwelve5, 0.06);
            S.pop("word", tYears5, 28, { x: 1.4, y: 1.4, z: -1.4, w: 0.9, h: 0.6, text: "x2", col: "#9af0a8" }); S.pop("sparks", tTwelve5, 14, { x: 0, y: 2.4, z: -2.9, w: 2.4, h: 0.5 }); } },
        // 11 · No proof: back to the study; the friar shrugs
        { set: "study", word: [6, "No"], trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([-0.6, 1.35, -0.7], { w: 1.8, a0: 10, a1: 4, elev: 3, push: 0.12 }),
          act: (S, u, f) => { H.page.draw({ k: 1 }); S.actor("luca", { x: -0.6, z: -0.5, mode: "sit", expr: "smile_closed", prop: "shrug" });
            S.pop("label", tNo, 28, { x: -0.6, y: 2.2, z: -0.4, w: 1.2, h: 0.36, text: "NO PROOF", bg: RED, col: CREAM, hold: true }); } },
        // 12 · So how does one number know your money's future? The stage: the giant 72 coin spins in, ? around it
        { set: "stage", word: [6, "So"], trans: "dissolve", light: K.backdrop(PLUM), cam: CAM.orbit([0, 2.0, 0.2], 4.4, 2.1, -22, 18, 42),
          act: (S, u, f) => { stageBase({ towers: false, coin: true }); H.coin.g.rotation.y = (1 - E.ss(E.prog(f, S.a, tNumber + 4))) * 6.28; S.pop("question", tNumber, 30, { x: -1.4, y: 3.2, z: 0.2, w: 0.5, h: 0.6 });
            S.pop("question", tFuture - 6, 26, { x: 1.4, y: 3.0, z: 0.2, w: 0.5, h: 0.6 }); } },
        // 13 · You see, it's like dough rising on a windowsill: whip to the sunny kitchen
        { set: "kitchen", word: [7, "You"], trans: "whip", dir: -1, light: "interior", cam: CAM.fit([-0.4, 1.4, -2.1], { w: 2.4, a0: -16, a1: -8, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.dough.scale.set(1, 0.6, 1); S.actor("marco", { x: -1.0, z: -1.8, expr: "smile", prop: "point", look: 0.5 }); H.clockK.time(7.0); } },
        // 14 · The new dough rises too: insert, the dough swells
        { set: "kitchen", word: [8, "The"], lead: 2, light: "interior", steady: true, coc: 11, cam: CAM.fit([-0.15, 1.42, -2.78], { w: 0.9, a0: 6, a1: 2, elev: 8, push: 0.1 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, S.a, tDoubles8)); H.dough.scale.set(1 + 0.3 * k, 0.6 + 0.6 * k, 1 + 0.3 * k); } },
        // 15 · so it doubles on a clock: wider, the clock jumps an hour, x2
        { set: "kitchen", word: [8, "doubles"], lead: 3, light: "interior", cam: CAM.fit([0.9, 1.7, -2.6], { w: 3.0, a0: 14, a1: 8, elev: 3, push: 0.08 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, S.a, tClock)); H.dough.scale.set(1.3 + 0.25 * k, 1.2 + 0.35 * k, 1.3 + 0.25 * k); H.clockK.time(7 + E.ss(E.prog(f, S.a, tClock + 6)));
            S.pop("word", tDoubles8 + 2, 26, { x: -0.15, y: 2.05, z: -2.6, w: 0.7, h: 0.5, text: "x2", col: GOLD }); S.pop("ring", tClock, 16, { x: 2.2, y: 2.4, z: -2.8, w: 1.0, h: 1.0 }); } },
        // 16 · Money earning on its earnings does the same: dissolve to the stage; the tower doubles, coins spring off coins
        { set: "stage", word: [9, "Money"], trans: "dissolve", light: K.backdrop(VIO), cam: CAM.fit([-1.1, 1.3, -1.2], { w: 2.6, a0: -18, a1: -8, elev: 5, push: 0.1 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, S.a, tSame)); stageBase({ a: 0.5 + 0.5 * k, b: 0.5 + 0.5 * k }); H.tB.visible = false; H.labB.visible = false;
            for (let i = 0; i < 4; i++) S.pop("coin", tEarn9 - 10 + i * 6, 14, { x: -1.1 + (i - 1.5) * 0.25, y: 1.9 + 0.2 * i, z: -0.9, w: 0.22, h: 0.22, rise: 0.5 });
            S.pop("label", tSame - 4, 30, { x: -1.1, y: 2.65, z: -1.0, w: 0.7, h: 0.36, text: "x2", bg: GREEN, col: CREAM, hold: true }); } },
        // 17 · But the trick has a dark twin: the light drops, the FEE goblin rises behind the tower
        { set: "stage", word: [10, "But"], trans: "smash", light: (u) => dark(E.ss(Math.min(1, u * 1.6))), cam: CAM.fit([0.8, 1.5, -1.2], { w: 3.2, a0: 12, a1: 4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { stageBase({ a: 1, b: 1 }); const k = E.back(E.prog(f, tDark - 4, tDark + 6)); S.actor("fee", { x: 1.8, y: -1.6 * (1 - k), z: -1.6, expr: "grin", look: -0.4 });
            S.pop("exclaim", tTwin - 2, 20, { x: 2.2, y: 2.3, z: -1.5, w: 0.3, h: 0.45 }); } },
        // 18 · It works on anything that compounds: counting house by day, Marco happy, the goblin tiptoes in behind him
        { set: "counting", word: [11, "It"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.7, 1.3, -1.2], { w: 3.3, a0: 10, a1: 4, elev: 5, push: 0.08 }),
          act: (S, u, f) => { setCandle(H.cd, 0.1); H.ledger.draw({ n: 13 }); S.actor("marco", { x: 0, z: -0.45, mode: "sit", expr: "grin", prop: "hold", look: 0.2 });
            S.actor("fee", { x: E.lerp(2.0, 1.3, E.ss(u)), z: -1.9, mode: "stroll", phase: f * 0.05, expr: "grin", look: -0.5 }); } },
        // 19 · Including fees: close on the grinning goblin — FEES
        { set: "counting", word: [11, "Including"], lead: 2, light: "danger", coc: 10, cam: CAM.fit([1.2, 1.45, -1.9], { h: 1.3, a0: -6, a1: 2, elev: 2, push: 0.15 }),
          act: (S, u, f) => { S.actor("fee", { x: 1.2, z: -1.9, expr: "grin", prop: "fists", look: 0 }); S.pop("label", tFees - 2, 30, { x: 1.2, y: 2.35, z: -1.7, w: 0.9, h: 0.36, text: "FEES", bg: RED, col: CREAM, hold: true }); } },
        // 20 · A two percent yearly fee? Divide: the board flips to 72 ÷ 2
        { set: "stage", word: [12, "A"], trans: "whip", dir: -1, light: dark(0.6), cam: CAM.fit([0.4, 2.1, -1.8], { w: 3.9, a0: 6, a1: 0, elev: 2, push: 0.08 }),
          act: (S, u, f) => { stageBase({ m: f >= tTwo12 - 2 ? "fee" : "ask" }); S.actor("fee", { x: 1.6, z: -0.6, expr: "grin", prop: "point", look: -0.5 });
            S.pop("label", tTwo12, 40, { x: -0.6, y: 1.9, z: -0.6, w: 1.1, h: 0.36, text: "2% A YEAR", bg: RED, col: CREAM, hold: true }); } },
        // 21 · thirty-six years: insert on the board — kick
        { set: "stage", word: [12, "thirty-six"], lead: 3, light: dark(0.6), steady: true, coc: 9, cam: CAM.fit([0, 2.9, -3.2], { w: 2.4, a0: -3, a1: 3, elev: 0, push: 0.08 }),
          act: (S, u, f) => { stageBase({ m: "fee", ans: true }); S.kick(t36 + 2, 0.08); S.pop("sparks", t36 + 2, 12, { x: 0, y: 2.5, z: -2.9, w: 2.2, h: 0.4 }); } },
        // 22 · By then, it's eaten about half: the goblin munches the right-hand tower down to half
        { set: "stage", word: [13, "By"], trans: "dissolve", light: dark(0.75), cam: CAM.fit([0, 1.4, -1.2], { w: 3.6, a0: -4, a1: 4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const k = E.prog(f, tEaten - 4, tHalf13 + 8); stageBase({ m: "fee", ans: true, a: 1, b: half(k) }); S.actor("fee", { x: 1.95, z: -0.5, expr: f % 10 < 5 ? "laugh" : "grin", prop: "hold", look: -0.3 });
            for (let i = 0; i < 4; i++) S.pop("coin", tEaten + i * 5, 10, { x: 1.4, y: 1.7, z: -1.0, w: 0.2, h: 0.2, rise: 0.3 });
            S.pop("label", tHalf13, 40, { x: 1.1, y: 2.25, z: -0.9, w: 1.3, h: 0.36, text: "ABOUT HALF", bg: RED, col: CREAM, hold: true }); } },
        // 23 · of what you'd have had: Marco on the stage between the towers, shocked
        { set: "stage", word: [13, "what"], lead: 2, light: dark(0.75), cam: CAM.fit([0, 1.35, -0.6], { w: 2.2, a0: 10, a1: 4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { stageBase({ m: "fee", ans: true, a: 1, b: 0.48 }); S.actor("marco", { x: 0, z: -0.5, expr: "shock", prop: "fists", look: 0.4 }); S.pop("sweat", tWhat + 4, 24, { x: 0.25, y: 1.85, z: -0.4, w: 0.25, h: 0.25, pop: false }); } },
        // 24 · Seventy-two doubles your money: whip; the giant 72 coin shines, a twin coin pops
        { set: "stage", word: [14, "Seventy-two"], trans: "whip", dir: 1, light: K.backdrop(PLUM), cam: CAM.fit([0, 2.0, 0.2], { w: 3.4, a0: -8, a1: 2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { stageBase({ towers: false, coin: true }); S.pop("glow", t72b, 40, { x: 0, y: 2.0, z: 0.1, w: 3.0, h: 3.0, pop: false });
            S.pop("word", tDoubles14, 24, { x: 0, y: 3.4, z: 0.4, w: 1.0, h: 0.6, text: "x2", col: "#9af0a8" }); S.pop("sparks", tDoubles14, 14, { x: 0, y: 2.0, z: 0.6, w: 2.4, h: 2.4 }); } },
        // 25 · It halves it, too. — the coin cracks into "7" and "2" and the halves fly apart on "too." (HALF!)
        { set: "stage", word: [14, "It"], lead: 2, trans: "smash", light: dark(0.5), cam: CAM.fit([0, 2.0, 0.2], { w: 3.8, a0: 4, a1: -2, elev: 2, push: 0.06 }),
          act: (S, u, f) => { stageBase({ towers: false, coin: true }); const k = E.prog(f, tToo, tToo + 10); const sh = f < tToo && f > tHalves ? 0.03 * Math.sin(f * 3) : 0;
            H.coin.halves[0].position.set(-1.2 * E.ss(k) + sh, -0.6 * k * k, 0); H.coin.halves[0].rotation.z = 0.6 * k; H.coin.halves[1].position.set(1.2 * E.ss(k) - sh, -0.6 * k * k, 0); H.coin.halves[1].rotation.z = -0.6 * k;
            S.kick(tToo, 0.2); S.pop("impact", tToo, 22, { x: 0, y: 2.0, z: 0.8, w: 1.4, h: 1.0, text: "HALF!" }); S.pop("burst", tToo, 12, { x: 0, y: 2.0, z: 0.6, w: 1.6, h: 1.6 }); } },
        // 26 · Follow…: calm golden evening on the canal; Marco faces the camera and points up at the card, framed low
        { set: "canal", word: [15, "Follow,"], lead: 2, steady: true, light: "golden", cam: CAM.fit([-4.4, 2.55, 0.6], { w: 2.6, a0: 28, a1: 26, elev: 2, push: 0.03 }),
          act: (S, u, f) => { S.actor("marco", { x: -4.4, z: 1.0, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
