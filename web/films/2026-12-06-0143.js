// "The Cheque From the Passport Office" — Souk al-Manakh, Kuwait City: an unofficial stock market that traded in an
// air-conditioned parking garage and, at its peak, ranked third in the world behind the U.S. and Japan. Banks were barred
// from lending for Souk trades, so shares were bought with postdated cheques. In August 1982 a dealer presented a
// postdated cheque written by a passport-office employee and it bounced; the official count found worthless outstanding
// cheques equivalent to about US$94 billion from about 6,000 investors; all Kuwaiti banks but one ended up technically
// insolvent. Sources: Cleveland Fed Economic Commentary 2019-20; Library of Congress Country Studies (Persian Gulf States /
// Kuwait); Wikipedia (Souk Al-Manakh stock market crash, citing Darwiche 1986, Time 1983, NYT 1983); SJSU (Watkins); The
// National (2010); MERIP (1986).
// Invented for illustration: YOU (a passport-office clerk), Lucky Bader next door, the dealer, the teller, the cousin, the
// poker-night analogy, the cheque tower (metaphor). Cheque amounts and company names are never shown. No logos.
// Worlds: the parking-garage market (pillars, parking lines, barrier arm, chalk price board); a 1982 Kuwait seafront street
// with palms, bank fronts and the three Kuwait Towers on the skyline; the passport office; a marble bank hall; a lamp-lit
// poker room; a teal stage with a tower of giant cheques (metaphor).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#e0403a", GOLD = "#f2c14e", CREAM = "#f4efe2", MINT = "#d6ecd2", TEAL = "#1f5a64", YEL = "#f7d417", GREEN = "#2f9a5a", SAND = "#e6cfa2";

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
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };

  // a cheque: mint paper, PAY TO BEARER, DATE: LATER (circled), a signature; q.stamp -> red BOUNCED
  const chequePaint = (c, w, h, q) => { c.fillStyle = MINT; c.fillRect(0, 0, w, h); c.strokeStyle = "#8ab89a"; c.lineWidth = 10; c.strokeRect(14, 14, w - 28, h - 28);
    c.fillStyle = "#2a5a3a"; c.textBaseline = "middle"; c.textAlign = "left"; c.font = `bold ${Math.round(h * 0.13)}px Arial`; c.fillText("CHEQUE", w * 0.06, h * 0.2);
    c.font = `bold ${Math.round(h * 0.1)}px Arial`; c.fillText("PAY TO BEARER", w * 0.06, h * 0.45); c.fillRect(w * 0.06, h * 0.56, w * 0.5, 6);
    c.textAlign = "right"; c.fillStyle = q.date ? RED : "#2a5a3a"; c.font = `bold ${Math.round(h * 0.13)}px Arial`; c.fillText("DATE: LATER", w * 0.94, h * 0.2);
    if (q.date) { c.strokeStyle = RED; c.lineWidth = 9; c.beginPath(); c.ellipse(w * 0.75, h * 0.2, w * 0.22, h * 0.12, 0, 0, Math.PI * 2); c.stroke(); }
    c.strokeStyle = "#1a2a6a"; c.lineWidth = 7; c.beginPath(); for (let i = 0; i <= 30; i++) { const x = w * (0.56 + 0.36 * i / 30); c.lineTo(x, h * (0.78 + 0.06 * Math.sin(i * 1.3))); } c.stroke();
    if (q.stamp) { c.save(); c.translate(w / 2, h / 2); c.rotate(-0.2); c.strokeStyle = RED; c.lineWidth = 16; c.strokeRect(-w * 0.36, -h * 0.17, w * 0.72, h * 0.34);
      c.fillStyle = RED; c.textAlign = "center"; c.font = `bold ${Math.round(h * 0.24)}px Arial`; c.fillText("BOUNCED", 0, 4); c.restore(); } };
  // the chalk price board: GULF CO. rows (no real names), prices that climb with q.k
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#24302c"; c.fillRect(0, 0, w, h); c.fillStyle = YEL; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = `bold ${Math.round(h * 0.13)}px Arial`; c.fillText("TODAY'S PRICES", w / 2, h * 0.12); const k = q.k ?? 0;
    for (let i = 0; i < 5; i++) { const y = h * (0.32 + i * 0.15); c.textAlign = "left"; c.fillStyle = "#f0eee4"; c.font = `bold ${Math.round(h * 0.1)}px Arial`; c.fillText(`GULF CO. ${"ABCDE"[i]}`, w * 0.06, y);
      c.textAlign = "right"; const v = Math.round((12 + i * 7) * (1 + k * (0.6 + 0.25 * i))); c.fillText(String(v), w * 0.8, y); c.fillStyle = "#5fe08a"; c.fillText("▲", w * 0.94, y); } };

  // Kuwait Towers on the skyline: three needles, two with spheres (built from primitives)
  const towers = (B, x, z, s) => { const g = B.grp(x, 0, z, 0, s);
    B.cyl(0.35, 0.9, 34, "#e8e4dc", 0, 0, 0, { in: g, seg: 12 }); B.ball(4.2, "#2f7a9a", 0, 20, 0, { in: g, seg: 20 }); B.ball(2.4, "#3a8aa8", 0, 27, 0, { in: g, seg: 18 }); B.cone(0.35, 6, "#e8e4dc", 0, 34, 0, { in: g });
    B.cyl(0.3, 0.7, 26, "#e8e4dc", 8, 0, 2, { in: g, seg: 12 }); B.ball(3.2, "#2f7a9a", 8, 15, 2, { in: g, seg: 18 });
    B.cyl(0.2, 0.45, 18, "#e8e4dc", -6, 0, 3, { in: g, seg: 10 }); return g; };

  const NL = 14; // layers in the cheque tower
  const layerY = (i) => 0.5 + i * 0.16;

  return {
    cast: {
      you: { jacket: "#f6f6f2", pants: "#efefe8", boots: "#6a4a30", hat: "ghutra", cap: "#f8f8f4", skin: "#d8a074", moustache: "#2a1a12", buttons: "#e8e4dc" },
      bader: { jacket: "#f4f2ea", pants: "#ecebe2", boots: "#5a3a24", hat: "ghutra", cap: "#f8f8f4", skin: "#c88a5c", moustache: "#2a1a12", build: "stout", buttons: GOLD },
      dealer: { jacket: "#d8c8a8", pants: "#cdbd9c", boots: "#4a3426", hat: "ghutra", cap: "#f2dede", skin: "#b87a4c", moustache: "#1e1410", buttons: "#8a6a3a" },
      cousin: { jacket: "#3a5a7a", pants: "#efefe8", boots: "#3a2a20", hat: "hair", hair: "#1a1410", skin: "#c4865a", buttons: CREAM },
      teller: { jacket: "#2f3a5a", pants: "#2a2d38", boots: "#1a1a22", hat: "hair", hair: "#2a201a", skin: "#e0b088", moustache: "#2a201a", buttons: GOLD },
      official: { jacket: "#5a5e66", pants: "#3a3d46", boots: "#1a1a22", hat: "hair", hair: "#a8a8a8", skin: "#d8a47a", moustache: "#9a9a9a", buttons: "#c8c8c8" },
    },
    sets: {
      // the parking-garage market: pillars, parking lines, fluorescent tubes, a barrier arm, the chalk price board, traders' desks
      garage: (B) => {
        B.set.room({ style: "modern", wall: "concrete:#b8b2a6", floor: "concrete:#8e8a82", w: 14, d: 12, h: 3.2, door: false, trim: false });
        for (const x of [-3.4, 3.4]) for (const z of [-3.2, 1.2]) { B.box(0.55, 3.2, 0.55, "concrete:#cfc9bd", x, 0, z); B.box(0.58, 0.6, 0.58, "stripes:#f2c14e:#1d1a26", x, 0, z); }
        for (let i = -3; i <= 3; i++) B.box(0.08, 0.012, 2.6, "#f4f4f0", i * 2.0, 0.005, 3.6);
        for (const x of [-4, 0, 4]) for (const z of [-3, 1]) B.box(1.6, 0.06, 0.16, "#fffbe8", x, 3.08, z, { cast: false });
        B.lamp(0, 2.9, -1, "#f4fff0", 1.4, 12); B.lamp(0, 2.9, 3, "#f4fff0", 1.0, 10);
        H.board = live(B, 4.2, 1.7, 0, 1.75, -5.9, boardPaint, { frame: "#7a5a3a" });
        B.plate(0.5, 0.5, tt(B, "P", "#2f5fb5", "#ffffff", 0.5, 0.5), -3.4, 2.4, 1.49, { d: 0.02 });
        for (const [x, z] of [[-1.6, -2.2], [1.6, -2.2], [-4.6, -0.6], [4.6, -0.6]]) B.prop.table({ x, z, w: 1.3, d: 0.7, h: 0.76, col: "floor:#a87a4a" });
        B.prop.phone({ x: -1.2, y: 0.76, z: -2.2 }); B.prop.phone({ x: 2.0, y: 0.76, z: -2.2 });
        H.cbook = B.dyn(B.grp(1.3, 0.76, -2.05, 0.1, 1)); B.box(0.36, 0.06, 0.2, "#2a6a4a", 0, 0, 0, { in: H.cbook });
        H.pbook = B.dyn(B.grp(1.85, 0.76, -2.05, -0.1, 1)); B.box(0.36, 0.09, 0.26, "#e8d84a", 0, 0, 0, { in: H.pbook });
        B.plate(0.3, 0.1, tt(B, "PHONE BOOK", "#e8d84a", INK, 0.3, 0.1), 1.85, 0.86, -1.91, { d: 0.005 });
        B.prop.car({ x: 5.4, z: 3.6, ry: Math.PI / 2, col: "#c8b8a0" });
        H.bar = B.dyn(B.grp(-1.2, 1.0, 5.2, 0, 1)); B.box(3.2, 0.12, 0.12, "stripes:#e0403a:#f4f4f0", 1.6, 0, 0, { in: H.bar });
        B.box(0.3, 1.1, 0.3, "#e0403a", -1.35, 0, 5.2);
        H.gcheq = live(B, 0.7, 0.32, 0.0, 1.2, 0.2, chequePaint, { frame: "#8ab89a" }); hide(H.gcheq.p);
      },
      // 1982 Kuwait seafront street: shopfronts and bank fronts, palms, the three Kuwait Towers on the skyline
      street: (B) => {
        B.set.street({ style: ["shop", "adobe"], length: 44, signs: ["BANK", "BANK", "BANK", "BANK", "BANK", "BANK", "CAFE", "BANK", "BOOKS", "BANK", "TAILOR", "BANK"], end: false, seed: 11 });
        for (const z of [6, -2, -10, -18]) for (const x of [-6.2, 6.2]) B.prop.tree({ x, z, kind: "palm" });
        towers(B, 6, -95, 1.0);
        B.lamp(0, 4, 4, "#ffd8a0", 1.0, 12);
      },
      // the passport office: tiled counter, stacks of passports, a stamp, wall sign
      passport: (B) => {
        B.set.room({ style: "office", wall: "plaster:#cfe0da", floor: "tiles:#e8e2d4:#6a8a84", w: 8, d: 7, h: 3.2, windows: [-2.6], door: false });
        B.prop.counter({ x: 0, z: -1.0, w: 3.6, h: 1.0, col: "panel:#7a5a3a" });
        B.prop.sign({ x: 0.4, y: 2.25, z: -3.4, w: 2.0, h: 0.5, text: "PASSPORTS", bg: "#1f4f6a", fg: "#ffffff", edge: "#c9a44a" });
        for (let i = 0; i < 3; i++) for (let j = 0; j < 5 - i; j++) B.box(0.18, 0.03, 0.26, ["#1f3a6a", "#7a2a2a", "#2a5a3a"][i], -1.2 + i * 0.25, 1.0 + j * 0.032, -0.95);
        H.stamp = B.dyn(B.grp(0.7, 1.0, -0.9, 0, 1)); B.cyl(0.07, 0.08, 0.06, "#3a3a42", 0, 0, 0, { in: H.stamp }); B.cyl(0.025, 0.025, 0.14, "#7a4a2a", 0, 0.06, 0, { in: H.stamp }); B.ball(0.05, "#7a4a2a", 0, 0.22, 0, { in: H.stamp });
        H.clock = B.prop.clock({ x: -1.6, y: 2.3, z: -3.42, r: 0.32 });
        H.paper = B.prop.newspaper({ x: 1.35, y: 1.01, z: -0.85, text: "SHARES\nSOAR!", flat: true });
        H.myBook = B.dyn(B.grp(0.2, 1.0, -0.85, 0.2, 1)); B.box(0.3, 0.05, 0.16, "#2a6a4a", 0, 0, 0, { in: H.myBook }); hide(H.myBook);
        B.prop.plant({ x: 3.2, z: -3.0 }); B.lamp(0, 2.8, 1.5, "#fff4e0", 1.2, 8);
      },
      // a marble bank hall: teller counter with brass grille, NO LOANS sign, tiled floor for the bounce
      bank: (B) => {
        B.set.room({ style: "bank", w: 9, d: 8, h: 4.2, door: false });
        B.prop.counter({ x: 0, z: -1.6, w: 5, h: 1.15, col: "marble:#c8b898", top: "#5a4a3a" });
        for (let i = -6; i <= 6; i++) B.cyl(0.015, 0.015, 0.8, "#c9a44a", i * 0.18, 1.15, -1.75, { seg: 6 });
        B.prop.sign({ x: 0, y: 2.8, z: -3.9, w: 1.8, h: 0.5, text: "BANK", bg: "#f4efe2", fg: "#1f3a5a", edge: "#c9a44a" });
        for (const x of [-3.6, 3.6]) B.cyl(0.28, 0.32, 4.2, "marble:#efe8da", x, 0, -3.3);
        H.piles = B.dyn(B.grp(1.4, 0, 0.6, 0, 1)); B.prop.table({ x: 0, z: 0, w: 1.6, d: 0.9, h: 0.78, col: "floor:#6a4a30", in: H.piles });
        for (let i = 0; i < 9; i++) B.box(0.34, 0.12 + (i % 3) * 0.1, 0.16, MINT, -0.55 + (i % 3) * 0.4, 0.78, -0.25 + Math.floor(i / 3) * 0.22, { in: H.piles });
        hide(H.piles);
        H.cheq = live(B, 0.5, 0.23, 0, 1.4, -1.0, chequePaint, { frame: "#8ab89a" });
        B.lamp(0, 3.6, 1, "#fff0d8", 1.4, 10);
      },
      // poker night: lamp over a round felt table, cards, chips, IOU slips piling up
      poker: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#8a3a4a", floor: "carpet:#5a2a2a", w: 7, d: 6, h: 3.0, door: false });
        B.prop.roundTable({ x: 0, z: -0.6, r: 0.85, h: 0.76, felt: "#2f7a4a" });
        B.prop.lamp({ kind: "hang", x: 0, y: 3.0, z: -0.6, intensity: 2.4, dist: 7 });
        for (let i = 0; i < 4; i++) B.plate(0.12, 0.17, tt(B, ["A♠", "K♥", "Q♦", "J♣"][i], "#ffffff", i % 2 ? RED : INK, 0.12, 0.17), -0.5 + i * 0.32, 0.77, -0.25 + (i % 2) * 0.1, { d: 0.005, rx: -Math.PI / 2 });
        H.ious = [];
        for (let i = 0; i < 8; i++) { const a = i * 2.3; const p = B.dyn(B.plate(0.22, 0.13, tt(B, "IOU", CREAM, "#2a3a6a", 0.22, 0.13), 0.28 * Math.cos(a), 0.775 + i * 0.006, -0.6 + 0.22 * Math.sin(a), { d: 0.004, rx: -Math.PI / 2 })); p.rotation.z = a; H.ious.push(hide(p)); }
        H.tin = B.dyn(B.grp(0.55, 0.77, -0.95, 0.3, 1)); B.box(0.3, 0.12, 0.2, "metal:#c8c8c8", 0, 0, 0, { in: H.tin });
        H.tinLid = B.dyn(B.grp(0, 0.12, -0.1, 0, 1, H.tin)); B.box(0.31, 0.02, 0.21, "metal:#b8b8b8", 0, 0, 0.1, { in: H.tinLid });
        B.plate(0.18, 0.07, tt(B, "CASH", "#c8c8c8", INK, 0.18, 0.07), 0.55, 0.83, -0.84, { d: 0.004, ry: 0.3 });
        B.prop.plant({ x: -2.8, z: -2.4 }); B.box(2.4, 0.4, 0.7, "#c89a5a", 0, 0, -2.5);
      },
      // metaphor stage: a tower of giant cheques, each resting on the one below
      tower: (B) => {
        B.set.stage({ floor: "#efe6cf", back: TEAL });
        H.layers = []; for (let i = 0; i < NL; i++) { const g = B.dyn(B.grp(0, layerY(i), 0, (i % 2) * Math.PI / 2 + 0.04 * Math.sin(i * 1.7), 1));
          B.box(1.7, 0.12, 0.8, MINT, 0, 0, 0, { in: g }); B.plate(1.1, 0.22, tt(B, "CHEQUE · DATE: LATER", MINT, "#2a5a3a", 1.1, 0.22), 0, 0.06, 0.401, { in: g, d: 0.002 }); H.layers.push(g); }
        B.box(2.2, 0.5, 1.4, "planks:#c8a070", 0, 0, 0);
        H.sky = B.plate(2.4, 0.5, tt(B, "AUGUST 1982", INK, GOLD, 2.4, 0.5), 0, 3.8, -1.6, { d: 0.04, edge: GOLD }); B.dyn(H.sky);
        B.lamp(0, 4.5, 3, "#fff0d8", 1.6, 12);
      },
    },
    shots: (() => {
      const t3rd = W(0, "third-biggest"), tPark = W(0, "parking"), tGar = W(0, "garage."), tKuw = W(1, "Kuwait,"), tTr = W(1, "Traders"), tShout = W(1, "shout"), tConc = W(1, "concrete"),
        tImag = W(2, "Imagine"), tClerk = W(2, "clerk,"), tWant = W(2, "want"), tLend = W(3, "lend"), tNo = W(3, "No"), tProb = W(3, "problem."), tPay = W(4, "pay"), tChq = W(4, "cheque"), tDated = W(4, "dated"),
        tMonths = W(4, "months"), tWorth = W(5, "worth"), tMore = W(5, "more."), tLucky = W(6, "Lucky"), tThick = W(6, "thicker"), tPhone = W(6, "phone"), tBook2 = W(6, "book."), tWhere = W(7, "where's"), tFrom = W(7, "from?"),
        tSee = W(8, "see,"), tPoker = W(8, "poker"), tNobody = W(8, "nobody"), tCash8 = W(8, "cash."), tIOU = W(9, "IOUs,"), tWin = W(9, "winning,"), tUntil = W(9, "until"), tCash9 = W(9, "cash", 0), tTon = W(9, "tonight."),
        tAug = W(10, "August,"), tDealer = W(10, "dealer"), tBank10 = W(10, "bank."), tIt = W(11, "It"), tBounce = W(11, "bounces."), tEvery12 = W(12, "Every"), tOne = W(12, "one"), tInsol = W(12, "insolvent."),
        tCount = W(13, "count"), tSix = W(13, "six"), t94 = W(13, "ninety-four"), tChq13 = W(13, "cheques."), tEvery14 = W(14, "Every"), tWait = W(14, "waiting"), tSomebody = W(14, "somebody"), tPay14 = W(14, "pay"), tFirst = W(14, "first.");
      const traders = (S, f, k = 1) => { S.actor("dealer", { x: -1.6, z: -2.75, expr: "laugh", prop: "up", tilt: 4 * Math.sin(f * 0.4) });
        S.actor("bader", { x: 1.6, z: -2.8, expr: "grin", prop: "point", look: -0.3 }); S.actor("dealer", { key: "d2", x: -4.4, z: -1.2, expr: "grin", prop: "paper" });
        S.actor("cousin", { key: "c2", x: 4.4, z: -1.3, expr: "laugh", prop: "fists" }); };
      const tower = (S, f, n, fall = -1) => { for (let i = 0; i < NL; i++) { const g = H.layers[i]; g.visible = i < n;
        if (fall >= 0 && f >= fall) { const t = (f - fall) / 30, d = Math.max(0, t - (NL - i) * 0.015), dir = i % 2 ? 1 : -1;
          g.position.set(dir * (0.6 + i * 0.12) * E.easeOut(Math.min(1, d * 1.6)), Math.max(0.06 + (i % 4) * 0.12, layerY(i) - 9 * d * d), (i % 3 - 1) * 0.5 * Math.min(1, d * 1.6));
          g.rotation.z = dir * 1.2 * Math.min(1, d * 1.4); } } };
      return [
        // 0 · hook: the striped barrier arm flips up on frame 0, traders shouting behind it in the garage; WORLD'S #3
        { set: "garage", f: 0, light: "office", cam: CAM.fit([0, 1.5, 0.5], { w: 4.6, a0: -6, a1: 4, e0: 2, e1: 6, push: 0.22 }),
          act: (S, u, f) => { H.bar.rotation.z = 1.25 * E.back(E.prog(f, 2, 12)); S.kick(10, 0.08); traders(S, f); H.board.draw({ k: 0.2 });
            S.pop("label", t3rd - 2, 70, { x: 0, y: 2.55, z: 1.0, w: 2.4, h: 0.5, text: "WORLD'S #3 STOCK MARKET", bg: GOLD, col: INK, hold: true }); } },
        // 1 · ... in a parking garage: whip to the wide, high angle, pillars and parking lines; P sign glows
        { set: "garage", word: [0, "parking"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([0, 1.3, -1.6], { w: 6.0, a0: 14, a1: 4, elev: 7, push: 0.08 }),
          act: (S, u, f) => { traders(S, f); H.board.draw({ k: 0.3 }); S.pop("ring", tGar - 2, 30, { x: -3.4, y: 2.4, z: 1.6, w: 0.9, h: 0.9 }); } },
        // 2 · Kuwait, 1982: whip to the seafront street, palms, the Kuwait Towers on the skyline; KUWAIT · 1982
        { set: "street", beat: 1, trans: "whip", dir: -1, light: "golden", coc: 1, cam: CAM.move({ p: [0.5, 1.6, 16], t: [1.5, 9, -60], fov: 48 }, { p: [0.2, 1.9, 12], t: [2, 9.5, -60], fov: 48 }),
          act: (S, u, f) => { S.pop("label", tKuw + 2, 46, { x: 0, y: 3.6, z: 2, w: 3.2, h: 0.7, text: "KUWAIT · 1982", bg: GOLD, col: INK, hold: true }); } },
        // 3 · Traders shout prices: back in the garage, mid shot on the traders, bubble
        { set: "garage", word: [1, "Traders"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([0, 1.4, -2.6], { w: 4.4, a0: -10, a1: 2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { traders(S, f); H.board.draw({ k: 0.35 }); S.say("Buy! Buy!", tShout, 34, { x: -1.4, y: AH + 0.75, z: -2.5, w: 1.0, h: 0.42 }); } },
        // 4 · between concrete pillars: the price board ticks up behind a pillar
        { set: "garage", word: [1, "concrete"], light: "office", coc: 9, cam: CAM.fit([0, 1.75, -5.8], { w: 4.6, a0: 18, a1: 8, elev: -2, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({ k: Math.round(10 * (0.35 + 0.3 * E.prog(f, S.a, S.a + 50))) / 10 }); S.pop("arrow", tConc + 8, 30, { x: 1.9, y: 2.2, z: -5.6, w: 0.3, h: 0.5, dir: "up" }); } },
        // 5 · Imagine you're a passport office clerk: dissolve to the office, you stamp a passport; YOU
        { set: "passport", beat: 2, trans: "dissolve", light: "interior", cam: CAM.fit([0.2, 1.4, -1.4], { w: 2.6, a0: -10, a1: 2, elev: 6, push: 0.12 }),
          act: (S, u, f) => { S.actor("you", { x: 0.2, z: -1.75, expr: "smile", prop: "hold", look: 0.2 });
            const st = (f - S.a) % 20; H.stamp.position.y = 1.0 + (st < 10 ? 0.12 * Math.sin((st / 10) * Math.PI) : 0); if (st === 10) S.sfx("kick", f);
            S.pop("label", tClerk - 4, 40, { x: 0.2, y: 2.4, z: -1.5, w: 0.6, h: 0.26, text: "YOU", bg: GOLD, col: INK, hold: true }); } },
        // 6 · and you want in: close on you eyeing the SHARES SOAR! paper; bulb
        { set: "passport", word: [2, "want"], light: "interior", coc: 10, cam: CAM.fit([0.5, 1.35, -1.4], { w: 1.4, a0: 22, a1: 14, elev: 2, push: 0.14 }),
          act: (S, u, f) => { S.actor("you", { x: 0.2, z: -1.75, expr: "grin", prop: "point", look: 0.7 }); S.pop("bulb", tWant, 30, { x: 0.45, y: AH + 0.6, z: -1.6, w: 0.35, h: 0.45 }); } },
        // 7 · Banks won't lend for this: whip to the bank hall, the teller shakes his head; NO LOANS
        { set: "bank", beat: 3, trans: "whip", dir: -1, light: "interior", cam: CAM.fit([0, 1.6, -2.0], { w: 2.6, a0: -8, a1: 4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.cheq.p.visible = false; S.actor("teller", { x: 0, z: -2.3, expr: "stern", prop: "shrug", headTilt: 10 * Math.sin(f * 0.5) });
            S.pop("label", tLend - 2, 44, { x: 0, y: 2.55, z: -1.9, w: 1.4, h: 0.36, text: "NO LOANS", bg: RED, col: "#ffffff", hold: true }); } },
        // 8 · No problem: back at your counter, you whip out a cheque book, grin; sparkle
        { set: "passport", word: [3, "No"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.2, 1.35, -1.5], { w: 1.8, a0: -14, a1: -6, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.myBook.visible = true; H.myBook.position.y = 1.0 + 0.5 * E.back(E.prog(f, S.a, S.a + 8)); S.actor("you", { x: 0.2, z: -1.75, expr: "laugh", prop: "hold", look: 0 });
            S.pop("sparks", tProb, 14, { x: 0.25, y: 1.55, z: -0.8, w: 0.6, h: 0.6 }); } },
        // 9 · You pay with a cheque: garage, you hand the dealer a cheque
        { set: "garage", beat: 4, trans: "whip", dir: -1, light: "office", cam: CAM.fit([0, 1.35, 0], { w: 2.4, a0: 16, a1: 6, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("you", { x: -0.55, z: 0, expr: "grin", prop: "hold", look: 0.5 }); S.actor("dealer", { x: 0.6, z: -0.1, expr: "laugh", prop: "hold", look: -0.5 });
            H.gcheq.p.visible = true; const k = E.ss(E.prog(f, tPay, tChq + 6)); H.gcheq.p.position.set(E.lerp(-0.3, 0.3, k), 1.15, 0.3); H.gcheq.draw({}); } },
        // 10 · dated months from now: insert on the cheque, DATE: LATER circled
        { set: "garage", word: [4, "dated"], light: "office", steady: true, coc: 12, cam: CAM.fit([0, 1.2, 0.2], { w: 0.85, a0: 0, a1: 3, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.gcheq.p.visible = true; H.gcheq.p.position.set(0, 1.2, 0.2); H.gcheq.draw({ date: f >= tMonths }); } },
        // 11 · By then, your shares will be worth more: the board climbs, you dream; coins
        { set: "garage", beat: 5, trans: "dissolve", light: "office", cam: CAM.fit([0, 1.6, -4.4], { w: 4.6, a0: -6, a1: 6, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({ k: Math.round(10 * (0.6 + 0.6 * E.prog(f, S.a, tMore))) / 10 }); S.actor("you", { x: 0.3, z: -3.4, expr: "smile_closed", look: 0.2 });
            S.pop("coin", tWorth, 30, { x: 0.7, y: 2.3, z: -3.3, w: 0.35, h: 0.35 }); S.pop("arrow", tMore - 2, 26, { x: -1.2, y: 2.4, z: -5.4, w: 0.35, h: 0.6, dir: "up" }); } },
        // 12 · Lucky Bader next door: whip to the golden street, Bader proudly holds up his cheque book; LUCKY BADER
        { set: "street", beat: 6, trans: "whip", dir: 1, light: "golden", cam: CAM.fit([-2.2, 1.4, 4], { w: 2.4, a0: -16, a1: -6, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("bader", { x: -2.2, z: 4, expr: "laugh", prop: "up", look: 0 }); S.pop("stars", tLucky + 4, 20, { x: -2.0, y: 2.3, z: 4.2, w: 0.6, h: 0.4 });
            S.pop("label", tLucky, 46, { x: -2.2, y: 2.55, z: 4.2, w: 1.2, h: 0.3, text: "LUCKY BADER", bg: GREEN, col: "#ffffff", hold: true }); } },
        // 13 · thicker than a phone book: desk insert, his cheque book swells past the phone book; THUD
        { set: "garage", word: [6, "thicker"], light: "office", steady: true, coc: 11, cam: CAM.fit([1.58, 0.86, -2.05], { w: 1.05, a0: 4, a1: -2, elev: 16, push: 0.1 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tThick, tBook2)); H.cbook.scale.set(1, 1 + 3 * k, 1); S.kick(tBook2, 0.06);
            S.pop("impact", tBook2, 20, { x: 1.4, y: 1.25, z: -1.9, w: 0.5, h: 0.3, text: "THUD!" }); } },
        // 14 · So where's all this money coming from?: crane up over the crowd, question marks
        { set: "garage", beat: 7, trans: "whip", dir: -1, light: (u) => K.mixLight(K.light("office"), K.light("night"), 0.5 * u), cam: CAM.fit([0, 1.5, -2.4], { w: 5.2, a0: 6, a1: -6, e0: 2, e1: 9, push: 0.05 }),
          act: (S, u, f) => { traders(S, f); H.board.draw({ k: 1.2 }); S.pop("question", tWhere, 40, { x: -1.6, y: 2.6, z: -2.5, w: 0.4, h: 0.6, hold: true }); S.pop("question", tFrom - 4, 30, { x: 1.6, y: 2.6, z: -2.5, w: 0.4, h: 0.6, hold: true }); } },
        // 15 · You see, it's poker night: whip into the lamp-lit poker room, three around the table
        { set: "poker", beat: 8, trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([0, 1.1, -0.8], { w: 2.8, a0: -14, a1: -4, elev: 14, push: 0.1 }),
          act: (S, u, f) => { S.actor("you", { x: -0.95, y: 0.05, z: -0.9, mode: "sit", expr: "smile", look: 0.4 }); S.actor("bader", { x: 0, y: 0.05, z: -1.55, mode: "sit", expr: "grin", look: 0 });
            S.actor("cousin", { x: 0.95, y: 0.05, z: -0.9, mode: "sit", expr: "smile", look: -0.4 }); } },
        // 16 · and nobody brought cash: insert, the CASH tin pops open, empty, dust puff
        { set: "poker", word: [8, "nobody"], light: "lamp", steady: true, coc: 12, cam: CAM.fit([0.55, 0.86, -0.95], { w: 0.75, a0: 8, a1: 2, elev: 30, push: 0.12 }),
          act: (S, u, f) => { H.tinLid.rotation.x = -1.4 * E.back(E.prog(f, tNobody + 4, tNobody + 12)); S.pop("puff", tCash8 - 2, 16, { x: 0.55, y: 0.95, z: -0.9, w: 0.4, h: 0.3 }); } },
        // 17 · Everyone plays with IOUs: IOU slips flutter into the pot
        { set: "poker", beat: 9, trans: "dissolve", light: "lamp", cam: CAM.fit([0, 1.0, -0.7], { w: 2.4, a0: 10, a1: 2, elev: 22, push: 0.1 }),
          act: (S, u, f) => { H.ious.forEach((p, i) => { p.visible = f >= tIOU - 6 + i * 3; });
            S.actor("you", { x: -0.95, y: 0.05, z: -0.9, mode: "sit", expr: "grin", prop: "paper", look: 0.4 }); S.actor("bader", { x: 0, y: 0.05, z: -1.55, mode: "sit", expr: "laugh", prop: "paper" });
            S.actor("cousin", { x: 0.95, y: 0.05, z: -0.9, mode: "sit", expr: "grin", look: -0.4 }); S.pop("label", tIOU, 36, { x: 0, y: 1.25, z: -0.4, w: 0.5, h: 0.22, text: "IOU", bg: CREAM, col: "#2a3a6a" }); } },
        // 18 · everyone's winning: close, laughing, confetti
        { set: "poker", word: [9, "winning,"], light: "lamp", cam: CAM.fit([-0.3, 1.1, -1.2], { w: 1.8, a0: -20, a1: -12, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.ious.forEach((p) => { p.visible = true; }); S.actor("you", { x: -0.95, y: 0.05, z: -0.9, mode: "sit", expr: "laugh", prop: "fists", look: 0.4 });
            S.actor("bader", { x: 0, y: 0.05, z: -1.55, mode: "sit", expr: "laugh", prop: "up" }); S.pop("confetti", tWin, 30, { x: -0.3, y: 1.8, z: -1.0, w: 2.0, h: 1.4, pop: false }); } },
        // 19 · until one player wants cash tonight: the cousin stands, palm out; others shocked
        { set: "poker", word: [9, "until"], trans: "smash", light: (u, lf, f) => K.light(f >= tCash9 ? "danger" : "lamp"), cam: CAM.fit([0.5, 1.2, -1.0], { w: 2.6, a0: 18, a1: 10, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.ious.forEach((p) => { p.visible = true; }); const up = f >= tCash9 - 6;
            S.actor("cousin", up ? { x: 1.05, z: -0.85, expr: "stern", prop: "hold" } : { x: 0.95, y: 0.05, z: -0.9, mode: "sit", expr: "neutral", look: -0.4 });
            S.actor("you", { x: -0.95, y: 0.05, z: -0.9, mode: "sit", expr: up ? "shock" : "grin", look: 0.4 }); S.actor("bader", { x: 0, y: 0.05, z: -1.55, mode: "sit", expr: up ? "nervous" : "laugh" });
            S.say("Cash. Tonight.", tCash9 - 2, 34, { x: 1.1, y: AH + 0.75, z: -0.7, w: 1.0, h: 0.42, tail: "right" }); } },
        // 20 · August 1982: push THROUGH an IOU into the metaphor stage, a tall tower of cheques; AUGUST 1982 hangs above
        { set: "tower", beat: 10, trans: "zoom", light: K.backdrop(TEAL), cam: CAM.fit([0, 1.9, 0], { h: 4.4, a0: -16, a1: -6, elev: 6, push: 0.1 }),
          act: (S, u, f) => { tower(S, f, NL); S.actor("you", { x: -1.4, z: 0.9, expr: "smile", prop: "point", look: 0.5, scale: 0.9 }); } },
        // 21 · A dealer takes your cheque to the bank: dissolve to the bank hall, dealer slides it to the teller
        { set: "bank", word: [10, "dealer"], trans: "dissolve", light: "interior", cam: CAM.fit([0, 1.5, -1.3], { w: 2.6, a0: 14, a1: 4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("dealer", { x: 0.75, z: -0.9, expr: "grin", prop: "hold", look: -0.6 }); S.actor("teller", { x: -0.4, z: -2.3, expr: "neutral" });
            const k = E.ss(E.prog(f, tDealer + 10, tBank10 + 4)); H.cheq.p.visible = true; H.cheq.p.position.set(E.lerp(0.5, 0.0, k), 1.3, E.lerp(-0.8, -1.4, k)); H.cheq.draw({}); } },
        // 22 · It bounces: SMASH, the cheque literally bounces on the marble floor, BOUNCED stamp, BOING
        { set: "bank", word: [11, "It"], trans: "smash", light: "danger", coc: 9, cam: CAM.fit([0, 0.7, -0.4], { w: 1.8, a0: -6, a1: 4, elev: 8, push: 0.1 }),
          act: (S, u, f) => { const t = Math.max(0, f - S.a) / 30; const y = 0.15 + Math.abs(Math.sin(t * 7.5)) * 1.1 * Math.exp(-t * 1.4); H.cheq.p.visible = true;
            H.cheq.p.position.set(0, y, -0.4); H.cheq.p.rotation.z = 0.3 * Math.sin(t * 9); H.cheq.draw({ stamp: f >= tBounce }); S.kick(tBounce, 0.12);
            S.actor("teller", { x: -0.8, z: -2.3, expr: "shock" }); S.pop("impact", tBounce + 2, 26, { x: 0.3, y: 1.55, z: -0.3, w: 1.0, h: 0.42, text: "BOING!" }); } },
        // 23 · Every bank in Kuwait but one ends up insolvent: whip to the stormy street of bank fronts, INSOLVENT pops along the row
        { set: "street", beat: 12, trans: "whip", dir: -1, light: "storm", cam: CAM.move({ p: [3.0, 1.9, 9], t: [-7, 2.9, -2], fov: 50 }, { p: [2.6, 2.1, 7.5], t: [-7, 2.9, -2], fov: 50 }), coc: 2,
          act: (S, u, f) => { [[-6.6, 5.0], [-6.6, 0.0], [-6.6, -5.0], [-6.6, -10.0]].forEach(([x, z], i) => {
              S.pop("label", tEvery12 + 6 + i * 7, 200, { x, y: 3.6, z, w: 2.2, h: 0.46, text: "INSOLVENT", bg: RED, col: "#ffffff", hold: true }); });
            S.pop("label", tOne, 120, { x: -6.6, y: 3.6, z: 8.5, w: 1.8, h: 0.46, text: "STILL OK", bg: GREEN, col: "#ffffff", hold: true }); S.kick(tInsol, 0.06); } },
        // 24 · Officials count about six thousand investors: the bank hall at night, piles of cheques, an official counting
        { set: "bank", beat: 13, trans: "whip", dir: 1, light: "night", cam: CAM.fit([1.2, 1.3, 0.2], { w: 2.6, a0: -14, a1: -4, elev: 10, push: 0.1 }),
          act: (S, u, f) => { H.piles.visible = true; H.cheq.p.visible = false; S.actor("official", { x: 1.4, z: -0.1, expr: "nervous", prop: "paper", look: 0.2 });
            S.pop("label", tSix - 2, 60, { x: 1.3, y: 2.45, z: 0.4, w: 1.9, h: 0.36, text: "≈ 6,000 INVESTORS", bg: INK, col: GOLD, hold: true }); S.pop("sweat", tCount + 10, 30, { x: 1.7, y: 1.9, z: 0.1, w: 0.25, h: 0.25, pop: false }); } },
        // 25 · ninety-four billion dollars of cheques: the cheque tower stage, the tower shoots up; $94 BILLION slams
        { set: "tower", word: [13, "ninety-four"], trans: "whip", dir: -1, light: K.backdrop("#2a3a4a"), cam: CAM.fit([0, 2.2, 0], { h: 5.4, a0: 10, a1: 2, e0: -8, e1: 4, push: 0.08 }),
          act: (S, u, f) => { H.sky.visible = false; tower(S, f, Math.min(NL, 3 + Math.floor((f - S.a) / 2.5))); S.kick(tChq13, 0.08);
            S.pop("label", t94 + 4, 70, { x: 0, y: 3.1, z: 0.9, w: 2.0, h: 0.46, text: "$94 BILLION", bg: RED, col: "#ffffff", hold: true }); S.pop("burst", t94 + 4, 16, { x: 0, y: 3.1, z: 0.8, w: 2.4, h: 1.2 }); } },
        // 26 · Every one of them was waiting...: a ring of investors round the tower, each pointing at the next, holding a cheque
        { set: "tower", beat: 14, trans: "dissolve", light: K.backdrop("#2a3a4a"), cam: CAM.fit([0, 1.4, 0.4], { w: 4.4, a0: -10, a1: 6, elev: 8, push: 0.08 }),
          act: (S, u, f) => { H.sky.visible = false; tower(S, f, NL); [["you", -1.6, 0.9, 0.6], ["bader", 1.6, 0.9, -0.6], ["dealer", -1.4, -0.9, 0.6], ["cousin", 1.4, -0.9, -0.6]].forEach(([id, x, z, l]) =>
              S.actor(id, { x, z, expr: f >= tWait ? "nervous" : "smile", prop: "point", look: l, scale: 0.9 })); } },
        // 27 · ...for somebody else to pay first: one cheque slips, the whole tower collapses on "first."
        { set: "tower", word: [14, "somebody"], light: (u, lf, f) => K.light(f >= tFirst ? "danger" : "office"), cam: CAM.fit([0, 1.5, 0], { h: 3.9, a0: 6, a1: -2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.sky.visible = false; const slip = E.ss(E.prog(f, tPay14 - 4, tFirst)); H.layers[0].position.x = -0.8 * slip; tower(S, f, NL, tFirst);
            S.kick(tFirst, 0.25); S.pop("impact", tFirst, 34, { x: 0, y: 2.6, z: 0.8, w: 1.6, h: 0.55, text: "CRASH!" }); S.pop("puff", tFirst + 6, 24, { x: 0, y: 0.6, z: 0.6, w: 3.2, h: 1.2 }); } },
        // 28 · Follow…: calm golden seafront, you face us, pleased, pointing up at the follow card, framed low
        { set: "street", word: [15, "Follow,"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0, 2.25, 4], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { S.actor("you", { x: 0, z: 4.2, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
