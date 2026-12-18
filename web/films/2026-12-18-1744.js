// "The Profit in the Customers' Pockets" — Con Edison, April 1974: New York's power company skipped its 45-cent quarterly
// dividend, the first miss in 89 years (paid since 1885), although first-quarter earnings were 48 cents a share. Oil had gone
// from about $4.50 to $15.50 a barrel; fuel was paid for at once but billed to customers weeks later, and more than $100
// million of fuel cost sat unbilled — a cash shortage, not a lack of profit. Sources: TIME (6 May 1974), NY PSC rate decision
// in the NRC docket (ML100271792), Harvard Crimson (25 Apr 1974), Fordham Urban Law Journal, Boston Fed conference volume,
// FundingUniverse company history, The Spectator (1 Jun 1974).
// Invented for illustration: Dot (you), the dentist, the landlord, the board members, the boiler-room worker, all sets and signs.
// Worlds: a 1970s New York night plaza with a four-stack power plant (frame 0: a giant dividend cheque flies over the city);
// Dot's orange 1970s kitchen (TV, dividend wall chart, the door); a sleepy dentist's office; a fiery oil boiler room with a
// price board; a wood-panelled boardroom with a giant rubber stamp; a violet mechanism stage (PROFIT tank full, CASH tank empty,
// a mountain of unsent bills, a giant cash register whose drawer opens empty on "cash.").
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a3a", GREEN = "#2f9a5a", VIOLET = "#3b2c6e", ORANGE = "#e0782a", NAVY = "#1c2a52";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;

  // ---- painters ----
  const chequePaint = (c, w, h, q) => { c.fillStyle = "#dff0d8"; c.fillRect(0, 0, w, h); c.strokeStyle = "#3a7a4a"; c.lineWidth = 18; c.strokeRect(9, 9, w - 18, h - 18);
    c.strokeStyle = "#9ac8a0"; c.lineWidth = 3; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(0, i * h / 6); c.lineTo(w, i * h / 6 + 20); c.stroke(); } ctr(c);
    c.fillStyle = "#1f4a2a"; c.font = font(h, 0.15, true); c.fillText("DIVIDEND", w * 0.3, h * 0.22); c.font = font(h, 0.1, true); c.fillText("PAY TO: YOU", w * 0.3, h * 0.48);
    c.fillStyle = INK; c.font = font(h, 0.34); c.fillText("45¢", w * 0.76, h * 0.42); c.fillStyle = "#3a5a40"; c.font = font(h, 0.09, true); c.fillText("ONE SHARE · QUARTERLY", w * 0.5, h * 0.8);
    if (q.skip) { c.save(); c.translate(w / 2, h / 2); c.rotate(-0.22); c.strokeStyle = RED; c.lineWidth = 16; c.strokeRect(-w * 0.36, -h * 0.2, w * 0.72, h * 0.4); c.fillStyle = RED; c.font = font(h, 0.26); c.fillText("SKIPPED", 0, 4); c.restore(); } };
  const chartPaint = (c, w, h, q) => { c.fillStyle = "#f4ead2"; c.fillRect(0, 0, w, h); c.strokeStyle = "#7a5a2a"; c.lineWidth = 14; c.strokeRect(7, 7, w - 14, h - 14); ctr(c);
    c.fillStyle = INK; c.font = font(h, 0.12); c.fillText("DIVIDENDS PAID", w / 2, h * 0.14);
    const n = q.n ?? 0; for (let i = 0; i < 40; i++) { const col = i % 10, row = Math.floor(i / 10), x = w * 0.1 + col * w * 0.09, y = h * 0.34 + row * h * 0.13;
      if (i < n) { c.strokeStyle = GREEN; c.lineWidth = 12; c.beginPath(); c.moveTo(x - 18, y); c.lineTo(x - 4, y + 16); c.lineTo(x + 22, y - 18); c.stroke(); } else { c.fillStyle = "#d8ccb0"; c.beginPath(); c.arc(x, y, 8, 0, 7); c.fill(); } }
    c.fillStyle = "#5a3a1a"; c.font = font(h, 0.1, true); c.fillText("1885  →  " + (q.y ?? 1885), w / 2, h * 0.9); };
  const pricePaint = (c, w, h, q) => { c.fillStyle = "#14161c"; c.fillRect(0, 0, w, h); c.strokeStyle = "#c9a44a"; c.lineWidth = 18; c.strokeRect(9, 9, w - 18, h - 18); ctr(c);
    c.fillStyle = "#e9e4d6"; c.font = font(h, 0.13); c.fillText("OIL · PER BARREL", w / 2, h * 0.2);
    c.fillStyle = q.col ?? "#ffd25a"; c.font = font(h, 0.38); c.fillText(q.v ?? "$4.50", w / 2, h * 0.6); c.fillStyle = "#9a968e"; c.font = font(h, 0.09); c.fillText(q.note ?? "LOW-SULFUR FUEL OIL", w / 2, h * 0.87); };
  const qPaint = (c, w, h, q) => { c.fillStyle = "#1f3a2e"; c.fillRect(0, 0, w, h); c.strokeStyle = "#8a6a3a"; c.lineWidth = 18; c.strokeRect(9, 9, w - 18, h - 18); ctr(c);
    c.fillStyle = "#efe8d8"; c.font = font(h, 0.12, true); c.fillText("FIRST QUARTER · 1974", w / 2, h * 0.17);
    c.font = font(h, 0.13); c.fillStyle = "#cfc8b8"; c.fillText("EARNED", w * 0.3, h * 0.42); c.fillText("DIVIDEND", w * 0.72, h * 0.42);
    c.font = font(h, 0.27); c.fillStyle = q.hot ? "#7ee08a" : "#efe8d8"; c.fillText("48¢", w * 0.3, h * 0.7); c.fillStyle = "#ffd25a"; c.fillText("45¢", w * 0.72, h * 0.7);
    if (q.hot) { c.fillStyle = "#7ee08a"; c.font = font(h, 0.2); c.fillText(">", w * 0.51, h * 0.69); } };
  const gaugePaint = (c, w, h, q) => { c.fillStyle = "#1a1626"; c.fillRect(0, 0, w, h); ctr(c); const lv = q.lv ?? 0;
    c.fillStyle = q.col ?? GOLD; c.fillRect(w * 0.12, h * (0.92 - 0.72 * lv), w * 0.76, h * 0.72 * lv);
    c.strokeStyle = "#e8e4dc"; c.lineWidth = 10; c.strokeRect(w * 0.12, h * 0.2, w * 0.76, h * 0.72);
    c.fillStyle = "#f6f1e4"; c.font = font(h, 0.11); c.fillText(q.t ?? "PROFIT", w / 2, h * 0.1);
    if (q.mark) { c.fillStyle = lv > 0.5 ? INK : "#ff6a6a"; c.font = font(h, 0.13); c.fillText(q.mark, w / 2, h * 0.56); } };

  // a 1970s dental chair
  const dentalChair = (B, x, z) => { const g = B.grp(x, 0, z, 0, 1); B.cyl(0.25, 0.32, 0.45, "metal:#c8ccd2", 0, 0, 0, { in: g });
    B.box(0.75, 0.16, 1.3, "#5ab0b8", 0, 0.5, 0.1, { in: g }); const back = B.grp(0, 0.6, -0.5, 0, 1, g); back.rotation.x = -0.6; B.box(0.72, 1.0, 0.16, "#5ab0b8", 0, 0, 0, { in: back });
    B.cyl(0.05, 0.05, 1.6, "metal:#c8ccd2", 0.7, 0, -0.7, { in: g }); B.ball(0.22, "#f4f6fa", 0.5, 1.7, -0.5, { in: g, sy: 0.6 }); return g; };
  // a giant brass cash register with a sliding drawer
  const register = (B, x, z) => { const g = B.grp(x, 0, z, 0, 1); B.box(2.2, 0.9, 1.4, "metal:#b88a3a", 0, 0, 0, { in: g });
    B.box(1.9, 1.0, 1.0, "metal:#c99a44", 0, 0.9, -0.15, { in: g }); for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) B.ball(0.07, "#f4efe2", -0.6 + k * 0.3, 1.25 + r * 0.2, 0.37 - r * 0.1, { in: g });
    B.plate(1.7, 0.45, B.textTex("DIVIDEND WINDOW", "#2a1a10", "#f2d38a", 1200, 300), 0, 2.15, -0.15, { in: g, d: 0.05 });
    const dr = B.dyn(B.grp(0, 0.12, 0.55, 0, 1, g)); B.box(1.8, 0.55, 0.3, "metal:#a87a2a", 0, 0, 0.0, { in: dr }); B.box(1.6, 0.05, 0.9, "#2a1e14", 0, 0.05, -0.45, { in: dr });
    B.ball(0.06, "#2a1a10", 0, 0.28, 0.16, { in: dr }); return { g, dr }; };

  return {
    cast: {
      dot: { jacket: "#6a9a7a", pants: "#3b3f52", boots: "#4a2e24", hat: "hair", hair: "#dedad2", dress: "#c25a6a", skin: "#f2c8a0", buttons: GOLD },
      dentist: { jacket: "#f4f6f8", pants: "#5a7a9a", boots: "#2a2d38", hat: "hair", hair: "#5a3a22", moustache: "#5a3a22", skin: "#e8b890", buttons: "#9aa3ad" },
      landlord: { jacket: "#7a5a3a", pants: "#3a3a40", boots: "#1a1414", hat: "bowler", cap: "#2a2420", moustache: "#2a2420", skin: "#d89a6a", build: "stout" },
      exec1: { jacket: "#2a2e3e", pants: "#2a2d38", boots: INK, hat: "hair", hair: "#c8c4bc", skin: "#f0c8a4", buttons: "#c9ccd2" },
      exec2: { jacket: "#3a3226", pants: "#2a2d38", boots: INK, hat: "hair", hair: "#3a2a22", moustache: "#3a2a22", skin: "#c98a5c", buttons: "#c9ccd2", build: "stout" },
      worker: { jacket: "#3a5a8a", pants: "#2e3a52", boots: "#2a1a14", hat: "hardhat", cap: GOLD, skin: "#e0a878" },
      customer: { jacket: "#b8582a", pants: "#4a3a30", boots: "#2a1a14", hat: "cap", cap: "#3a5a3a", capColor: "#3a5a3a", skin: "#f2c8a0" },
    },
    sets: {
      // 1970s New York night plaza: towers all round, a brick power plant with four tall striped stacks, a street clock
      night: (B) => {
        B.set.city({ seed: 74, lit: true });
        const pl = B.grp(0, 0, -24, 0, 1); B.box(14, 7, 6, "brick:#8a4a3a", 0, 0, 0, { in: pl });
        for (let k = 0; k < 6; k++) B.plate(1.4, 1.8, "glass:#ffd890:lit", -5 + k * 2, 3.6, 3.02, { in: pl, d: 0.04 });
        B.plate(5.6, 0.9, B.textTex("POWER PLANT", "#f4efe2", "#5a2a1a", 1400, 230), 0, 5.9, 3.06, { in: pl, d: 0.05 });
        H.stacks = []; for (const sx of [-4.8, -1.6, 1.6, 4.8]) { B.cyl(0.75, 0.95, 17, "stripes:#e8e2d4:#c8383a", sx, 7, -1, { in: pl, seg: 20 }); H.stacks.push([sx, 24.5, -25]); }
        H.chk = live(B, 1.6, 0.8, 0, 6, 8, chequePaint, { frame: "#3a7a4a" });
        H.clockPost = B.cyl(0.08, 0.08, 3.2, "#2a2d36", 3.2, 0, -6); H.clock = B.prop.clock({ x: 3.2, y: 3.6, z: -5.9, r: 0.55 });
        for (const [x, z] of [[-3.5, -3], [3.5, -10], [-3.5, -12]]) B.prop.lampPost({ x, z, glow: "#ffd890" });
        B.prop.bench({ x: -2.2, z: -6.2 });
        B.lamp(0, 7, 2, "#ffd8a0", 0.7, 30);
      },
      // Dot's 1970s kitchen: orange wallpaper, avocado counter, TV on the counter, dividend wall chart, the front door
      kitchen: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#d88a3a", floor: "tiles:#f4efe2:#7a8a3a", w: 8, d: 7, h: 3.6, windows: [-2.4], door: false });
        H.door = B.prop.door({ x: 2.5, z: -3.44, col: "planks:#7a4a2a" });
        B.prop.counter({ x: -2.7, z: -2.9, w: 2.4, h: 0.92, col: "#7a8a3a", top: "#e8e2d0" });
        H.tv = B.prop.screen({ x: -2.7, z: -2.85, w: 1.0, h: 0.72, y0: 0.98, label: "CON ED", curve: (x) => 0.75, bg: "#13202b", frame: "#5a3a24" });
        H.chart = live(B, 1.7, 1.15, 0.4, 2.2, -3.43, chartPaint, { frame: "#7a5a2a" });
        B.prop.table({ x: 0.3, z: -0.4, w: 1.3, d: 0.8, h: 0.76, col: "#e8dcc0" }); for (let i = 0; i < 3; i++) B.box(0.3, 0.02, 0.18, "#f4f0e6", -0.1 + i * 0.32, 0.77, -0.4);
        B.cyl(0.08, 0.07, 0.14, "#f4efe6", 0.75, 0.77, -0.3); B.prop.chair({ x: -0.6, z: -0.5, ry: 1.4, col: "#c84a3a" });
        B.box(0.9, 2.0, 0.8, "#f0ece0", -3.4, 0, -1.4); B.prop.plant({ x: 3.4, z: -2.6 }); B.prop.rug({ x: 0.3, z: 0.6, w: 3.2, d: 2.2, col: "#c87a2a" });
        H.kchk = live(B, 0.8, 0.4, 0.9, 1.25, 0.2, chequePaint, { frame: "#3a7a4a" });
        H.env = B.dyn(B.plate(0.9, 0.34, B.textTex("PAYCHECK", "#f4efe2", NAVY, 1000, 380), 1.0, 1.15, 0.35, { d: 0.01 }));
        B.prop.lamp({ kind: "hang", x: 0.3, y: 3.6, z: -0.6, col: "#c87a2a", cord: 0.8, intensity: 2.4 });
        B.lamp(0, 3.0, 2.5, "#ffe8c8", 0.9, 16);
      },
      // a sleepy dentist's office
      dentist: (B) => {
        B.set.room({ style: "modern", wall: "plaster:#bfe0dc", floor: "tiles:#f4f4f0:#cfe0e8", w: 7, d: 6, h: 3.4, windows: [2.2], door: false });
        dentalChair(B, -0.9, -1.4); B.prop.stool({ x: 0.75, z: -0.9 });
        B.prop.poster({ x: -1.6, y: 1.4, z: -2.96, w: 1.0, h: 1.2, text: "FLOSS!", bg: "#f4f6fa", fg: "#2a7a8a" });
        B.prop.shelf({ x: 2.6, z: -2.6, w: 1.2, h: 1.6 }); B.prop.plant({ x: -3.0, z: -2.4 });
        H.report = B.dyn(B.plate(0.62, 0.42, B.textTex("CON ED ANNUAL REPORT", "#f4efe2", NAVY, 900, 600), 0.72, 0.42, -0.3, { d: 0.06, rx: -1.0 }));
        B.prop.lamp({ kind: "hang", x: -0.6, y: 3.4, z: -1.2, col: "#e8e4dc", cord: 0.8, intensity: 2.2 });
        B.lamp(0, 3, 2, "#f0fbff", 0.9, 14);
      },
      // a fiery boiler room: furnace, oil barrels, a price board
      boiler: (B) => {
        B.set.room({ style: "factory", w: 10, d: 8, h: 5, door: false });
        const fu = B.grp(-2.2, 0, -3.1, 0, 1); B.box(3.2, 3.2, 1.6, "metal:#4a4e56", 0, 0, 0, { in: fu }); B.plate(1.4, 1.0, "#ff8a2a", 0, 1.2, 0.82, { in: fu, d: 0.02 });
        B.cyl(0.4, 0.4, 2.2, "metal:#5a5e66", 0.9, 3.2, 0, { in: fu }); B.lamp(-2.2, 1.2, -1.8, "#ff7a2a", 1.6, 8);
        H.price = live(B, 2.4, 1.5, 2.3, 2.9, -3.9, pricePaint, { frame: "#c9a44a" });
        for (let i = 0; i < 7; i++) B.prop.barrel({ x: 0.6 + (i % 4) * 0.8, z: -2.2 + Math.floor(i / 4) * 0.9, col: i % 2 ? "metal:#2a2d36" : "metal:#c8383a" });
        H.cashbox = B.prop.safe({ x: -0.6, z: 0.4, size: 0.55, col: "#3a5a3a" });
        B.lamp(0, 4.2, 2, "#ffd0a0", 0.8, 18);
      },
      // wood-panelled boardroom: long table, a giant cheque, a giant rubber stamp, the quarter's numbers on the wall
      board: (B) => {
        B.set.room({ style: "office", wall: "panel:#5a3a24", floor: "carpet:#5a2a2a", w: 9, d: 7, h: 3.8, windows: [-3], door: false });
        B.prop.table({ x: 0, z: -1.0, w: 3.6, d: 1.3, h: 0.78, col: "floor:#4a2e1c" });
        for (const x of [-1.2, 0, 1.2]) B.prop.chair({ x, z: -1.9, col: "#2a1a14" });
        H.qboard = live(B, 2.6, 1.4, 0.6, 2.3, -3.43, qPaint, { frame: "#8a6a3a" });
        H.bchk = live(B, 1.4, 0.7, 0, 0.8, -0.75, chequePaint, { frame: "#3a7a4a", rx: -Math.PI / 2 });
        H.stamp = B.dyn(B.grp(0, 1.6, -0.75, 0, 1)); B.box(0.9, 0.18, 0.5, RED, 0, 0, 0, { in: H.stamp }); B.box(0.8, 0.12, 0.42, "#2a1a14", 0, 0.18, 0, { in: H.stamp });
        B.cyl(0.07, 0.07, 0.5, "#6a4428", 0, 0.3, 0, { in: H.stamp }); B.ball(0.16, "#6a4428", 0, 0.85, 0, { in: H.stamp });
        B.prop.lamp({ kind: "hang", x: 0, y: 3.8, z: -1.0, col: "#3a2a1a", cord: 1.0, intensity: 2.6 });
        B.lamp(0, 3.2, 2.4, "#ffe0b0", 0.9, 16);
      },
      // violet mechanism stage: PROFIT tank (full), CASH tank (empty), a mountain of unsent bills, the giant cash register
      tanks: (B) => {
        B.set.stage({ floor: "#2a1f4e", back: VIOLET });
        for (const [x, t] of [[-2.2, "PROFIT"], [2.2, "CASH"]]) { B.cyl(0.95, 0.95, 2.8, "metal:#8a8e98", x, 0, -2.4, { seg: 28 }); B.ball(0.95, "metal:#8a8e98", x, 2.8, -2.4, { sy: 0.4 }); }
        H.gP = live(B, 0.9, 1.6, -2.2, 1.5, -1.42, gaugePaint, { frame: "#e8e4dc", init: { t: "PROFIT", lv: 1, col: GOLD } });
        H.gC = live(B, 0.9, 1.6, 2.2, 1.5, -1.42, gaugePaint, { frame: "#e8e4dc", init: { t: "CASH", lv: 0.04, col: GREEN } });
        H.pile = B.dyn(B.grp(0, 0, -4.4, 0, 1)); for (let i = 0; i < 60; i++) { const r = E.hash(i), a = E.hash(i + 31) * 6.28, rad = 1.9 * Math.sqrt(1 - Math.min(1, (i / 60))), y = (i / 60) * 2.6;
          B.box(0.6, 0.06, 0.4, i % 3 ? "#f4f0e6" : "#f2e2b8", Math.cos(a) * rad * r, y, Math.sin(a) * rad * 0.5, { in: H.pile, ry: a }); }
        B.plate(1.6, 0.42, B.textTex("UNSENT BILLS", RED, CREAM, 900, 240), 0, 3.0, -4.0, { in: H.pile, d: 0.04 });
        H.reg = register(B, 0, 0.6);
        B.cyl(0.18, 0.18, 4.4, "metal:#6a6e78", 0, 2.4, -2.4, { rz: Math.PI / 2 });
        for (let i = 0; i < 30; i++) B.ball(0.04, "#d8c8ff", -12 + E.hash(i) * 24, 4 + E.hash(i + 9) * 10, -12 - E.hash(i + 4) * 1.5, { cast: false });
        B.lamp(0, 7, 5, "#e8dcff", 1.0, 24);
      },
    },
    shots: (() => {
      const tStill = W(0, "still"), tNot = W(0, "not"), tIt0 = W(0, "it."),
        tSpring = W(1, "Spring,"), tSeventy = W(1, "seventy-four."), tYou1 = W(1, "You"), tCon1 = W(1, "Con"), tNew = W(1, "New"), tCompany1 = W(1, "company."),
        tIt2 = W(2, "It"), tEighty = W(2, "eighty-nine"), tYears = W(2, "years."),
        tSo3 = W(3, "So"), tDentist = W(3, "dentist"), tAnnual = W(3, "annual"), tFall = W(3, "fall"), tAsleep = W(3, "asleep."),
        tThen = W(4, "Then"), tOil4 = W(4, "oil"), tFour = W(4, "four"), tFifteen = W(4, "fifteen"), tFifty2 = W(4, "fifty."),
        tIn5 = W(5, "In"), tBoard = W(5, "board"), tSkips = W(5, "skips"), tDiv5 = W(5, "dividend."), tThe5 = W(5, "crashes.") - 22, tCrashes = W(5, "crashes."),
        tYet = W(6, "Yet"), tEarned = W(6, "earned"), tFortyEight = W(6, "forty-eight"), tShare = W(6, "share."), tWheres = W(6, "Where's"), tMoney = W(6, "money?"),
        tYou7 = W(7, "You"), tPaycheck = W(7, "paycheck"), tTwo = W(7, "two"), tLate = W(7, "late."), tRents = W(7, "Rent's"), tToday = W(7, "today."),
        tCon8 = W(8, "Con"), tPaid8 = W(8, "paid"), tAway = W(8, "away."), tCustomers = W(8, "Customers"), tWeeks = W(8, "weeks"), tLater = W(8, "later."),
        tOver = W(9, "Over"), tHundred = W(9, "hundred"), tFuel = W(9, "fuel"), tUnsent = W(9, "unsent"), tBills = W(9, "bills."),
        tThe10 = W(10, "The"), tReal = W(10, "real."), tIt10 = W(10, "It"), tPockets = W(10, "pockets."),
        tA = W(11, "A"), tProfit11 = W(11, "profit."), tIts = W(11, "It's"), tCash = W(11, "cash."),
        tSell = W(12, "Sell");

      const smoke = (S, f0, f1) => { for (let t = f0; t < f1; t += 14) H.stacks.forEach(([x, y, z], i) => S.pop("smoke", t + i * 3, 30, { x, y, z, w: 2.2, h: 2.2, sfx: false })); };
      const night = (S) => { H.chk.p.visible = false; };
      const kitchen = (o = {}) => { H.kchk.p.visible = !!o.chk; H.env.visible = !!o.env; H.door.leaf.rotation.y = o.door ?? 0; H.chart.draw({ n: o.n ?? 40, y: o.y ?? 1974 }); H.tv.draw(o.tv ?? { curve: (x) => 0.75, label: "CON ED" }); };
      const crash = (k) => ({ curve: (x) => (x < 0.55 ? 0.72 + 0.04 * Math.sin(x * 30) : 0.72 - 0.75 * ((x - 0.55) / 0.45) ** 0.7), t: 0.55 + 0.45 * k, label: "CON ED", down: k > 0.05, ck: Math.round(k * 20) });
      const drawer = (k) => { H.reg.dr.position.z = 0.55 + 1.0 * k; };
      const gauges = (pl, cl) => { H.gP.draw({ t: "PROFIT", lv: pl, col: GOLD, mark: "REAL" }); H.gC.draw({ t: "CASH", lv: cl, col: GREEN, mark: cl < 0.1 ? "EMPTY" : "" }); };
      const TL = K.backdrop(VIOLET, { hemi: 1.3 });

      return [
        // 0 · frame 0: a giant green dividend cheque flies over the lit night city toward the power plant; hook title
        { set: "night", f: 0, light: "night", cam: CAM.follow((u) => [0.4 * Math.sin(u * 3), 5.5 - 1.5 * u, 6 - 10 * u], [0.5, 0.5, 4.2], [0, -0.3, -2], 50),
          act: (S, u, f) => { H.chk.p.position.set(0.4 * Math.sin(u * 3), 5.5 - 1.5 * u + 0.1 * Math.sin(f * 0.2), 6 - 10 * u); H.chk.p.rotation.z = 0.25 * Math.sin(f * 0.12); H.chk.p.rotation.y = 0.3 * Math.sin(f * 0.07);
            smoke(S, 0, 60); S.sfx("whoosh", 1);
            S.pop("label", 0, 62, { x: 0.4 * Math.sin(u * 3) + 0.25, y: 7.0 - 1.5 * u, z: 4.6 - 10 * u, w: 2.0, h: 0.5, text: "EARNED IT. DIDN'T PAY.", bg: RED, col: CREAM, hold: true }); } },
        // 1 · and still not pay it.: Dot reaches for her cheque in the kitchen; it zips away out of the window
        { set: "kitchen", word: [0, "still"], trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([0.4, 1.4, -0.1], { w: 2.6, a0: -12, a1: -6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { kitchen({ chk: true }); const k = E.easeIn(E.prog(f, tNot, tIt0 + 6)); H.kchk.p.position.set(0.9 - 3.6 * k, 1.25 + 1.2 * k, 0.2 - 3.4 * k); H.kchk.p.rotation.z = 3 * k;
            S.actor("dot", { x: 0.1, z: 0.1, expr: k > 0.1 ? "shock" : "grin", prop: k > 0.1 ? "up" : "point", look: 0.4 - k * 0.8 });
            S.pop("speed", tNot, 18, { x: -0.6, y: 1.8, z: -1.2, w: 1.4, h: 0.6, sfx: false }); } },
        // 2 · Spring, 1974: whip to the city at dusk, the plant's four stacks puffing
        { set: "night", word: [1, "Spring,"], trans: "whip", dir: 1, light: "sunset", cam: CAM.fit([0, 6, -24], { w: 18, a0: -8, a1: 4, elev: 4, push: 0.06 }),
          act: (S, u, f) => { night(S); smoke(S, tSpring - 20, tYou1 + 10);
            S.pop("label", tSeventy - 6, 60, { x: 0, y: 2.6, z: -14, w: 6.5, h: 1.2, text: "NEW YORK · 1974", bg: GOLD, col: INK, hold: true }); } },
        // 3 · You own Con Edison: Dot in her kitchen, proudly holding her share
        { set: "kitchen", word: [1, "You"], lead: 2, trans: "dissolve", light: "interior", cam: CAM.fit([0.3, 1.3, -0.3], { w: 2.8, a0: 14, a1: 6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { kitchen({ n: 40 }); S.actor("dot", { x: 0.3, z: -0.2, expr: "grin", prop: "paper", look: 0.1 });
            S.pop("label", tYou1 + 4, 50, { x: 0.3, y: 2.25, z: -0.2, w: 1.2, h: 0.3, text: "DOT (YOU)", bg: NAVY, col: CREAM, hold: true });
            S.pop("label", tCon1 + 2, 40, { x: 0.3, y: 0.55, z: 0.3, w: 1.6, h: 0.3, text: "CON EDISON SHARE", bg: GREEN, col: CREAM, hold: true }); } },
        // 4 · New York's power company.: the plant at night, its windows lit, stacks puffing
        { set: "night", word: [1, "New"], lead: 2, light: "night", cam: CAM.fit([0, 8, -24], { w: 11, a0: 10, a1: 2, e0: 14, e1: 6, push: 0.08 }),
          act: (S, u, f) => { night(S); smoke(S, tNew - 20, tIt2 + 10); S.pop("zap", tCompany1, 20, { x: 0, y: 6.2, z: -20.8, w: 4, h: 2 }); } },
        // 5 · It hasn't missed a dividend: insert, the wall chart ticks off year after year
        { set: "kitchen", word: [2, "It"], lead: 2, light: "interior", steady: true, coc: 11, cam: CAM.fit([0.4, 2.2, -3.4], { w: 2.1, a0: 4, a1: -4, elev: 0, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, tIt2, tYears); kitchen({ n: Math.floor(40 * k), y: Math.round(1885 + 89 * k) });
            S.pop("label", tEighty - 2, 40, { x: 0.4, y: 3.0, z: -3.3, w: 1.4, h: 0.34, text: "89 YEARS", bg: GOLD, col: INK, hold: true }); } },
        // 6 · eighty-nine years.: Dot opens another dividend envelope, coins pop, she beams
        { set: "kitchen", word: [2, "eighty-nine"], lead: 4, light: "interior", coc: 9, cam: CAM.fit([0.3, 1.45, -0.3], { w: 1.7, a0: -10, a1: -2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { kitchen({}); S.actor("dot", { x: 0.3, z: -0.2, expr: "laugh", prop: "hold", look: 0 });
            for (let i = 0; i < 3; i++) S.pop("coin", tEighty + i * 6, 26, { x: -0.25 + i * 0.5, y: 2.25 + 0.1 * (i % 2), z: 0.0, w: 0.26, h: 0.26 }); } },
        // 7 · So boring, your dentist reads its annual report: whip to a dentist's office, he reads the report in his stool
        { set: "dentist", word: [3, "So"], trans: "whip", dir: -1, light: "office", cam: CAM.fit([0.6, 1.15, -0.9], { w: 2.3, a0: -16, a1: -8, elev: 6, push: 0.08 }),
          act: (S, u, f) => { S.actor("dentist", { x: 0.75, z: -1.0, mode: "sit", expr: "neutral", prop: "paper", look: -0.3 });
            S.pop("label", tAnnual - 2, 46, { x: 0.45, y: 2.15, z: -0.7, w: 1.25, h: 0.26, text: "ANNUAL REPORT", bg: NAVY, col: CREAM, hold: true }); } },
        // 8 · to fall asleep.: close on the dentist, eyes shut, ZZZ, the report slips to the floor
        { set: "dentist", word: [3, "fall"], lead: 3, light: "office", coc: 10, cam: CAM.fit([0.75, 1.15, -1.0], { h: 1.6, a0: 8, a1: 2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, tAsleep, tAsleep + 10); H.report.position.y = 0.42 - 0.32 * E.easeIn(k);
            S.actor("dentist", { x: 0.75, z: -1.0, mode: "sit", expr: "smile_closed", headTilt: 0.25, look: 0 });
            S.pop("zz", tAsleep, 34, { x: 1.1, y: 1.55, z: -0.8, w: 0.5, h: 0.5, hold: true }); S.kick(tAsleep + 10, 0.03); } },
        // 9 · Then the oil it burns jumps: whip to the fiery boiler room, the price board reads $4.50
        { set: "boiler", word: [4, "Then"], trans: "whip", dir: 1, light: "danger", cam: CAM.fit([0.6, 1.6, -1.8], { w: 3.8, a0: -12, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.price.draw({ v: "$4.50" }); S.actor("worker", { x: 0.0, z: -0.8, expr: "grin", prop: "point", look: 0.5 });
            S.pop("ring", tFour, 22, { x: 2.3, y: 2.9, z: -3.8, w: 2.6, h: 1.6 }); } },
        // 10 · to fifteen fifty.: smash to the board, the price flips to $15.50 in red, arrow up
        { set: "boiler", word: [4, "fifteen"], lead: 3, trans: "smash", light: "danger", steady: true, coc: 11, cam: CAM.fit([2.3, 2.9, -3.9], { w: 2.9, a0: 4, a1: -2, elev: 0, push: 0.1 }),
          act: (S, u, f) => { H.price.draw({ v: "$15.50", col: "#ff5a5a", note: "MORE THAN THREE TIMES" }); S.pop("arrow", tFifteen, 40, { x: 3.4, y: 3.2, z: -3.7, w: 0.4, h: 0.9, dir: "up", hold: true });
            S.pop("sparks", tFifty2, 20, { x: 2.3, y: 2.9, z: -3.7, w: 2.6, h: 1.2 }); } },
        // 11 · In April, the board: dissolve into the boardroom, two directors over a giant 45¢ cheque
        { set: "board", word: [5, "In"], lead: 2, trans: "dissolve", light: "lamp", cam: CAM.fit([0, 1.3, -1.2], { w: 3.6, a0: -10, a1: -4, elev: 10, push: 0.08 }),
          act: (S, u, f) => { H.bchk.draw({}); H.qboard.draw({}); H.stamp.visible = false;
            S.actor("exec1", { x: -0.8, z: -1.9, expr: "stern", look: 0.3 }); S.actor("exec2", { x: 0.8, z: -1.9, expr: "nervous", prop: "chin", look: -0.3 });
            S.say("Skip it.", tBoard - 6, 26, { x: -0.8, y: 2.5, z: -1.7, w: 0.9, h: 0.4, tail: "right" }); } },
        // 12 · skips your 45¢ dividend.: the giant stamp slams onto the cheque: SKIPPED
        { set: "board", word: [5, "skips"], lead: 2, light: "lamp", coc: 9, cam: CAM.fit([0, 0.9, -0.75], { w: 1.9, a0: 6, a1: 0, e0: 40, e1: 34, push: 0.1 }),
          act: (S, u, f) => { const hit = tSkips + 8; H.stamp.position.y = f < hit ? 0.82 + 1.6 * (1 - E.easeIn(E.prog(f, tSkips - 2, hit))) : 0.82 + 0.6 * E.easeOut(E.prog(f, hit + 6, hit + 20));
            H.bchk.draw({ skip: f >= hit }); H.qboard.draw({}); S.kick(hit, 0.1); S.pop("impact", hit, 24, { x: 0.6, y: 1.5, z: -0.6, w: 1.2, h: 0.45, text: "THUMP!" });
            S.pop("label", tDiv5 - 4, 30, { x: 0, y: 1.75, z: -0.75, w: 1.3, h: 0.3, text: "FIRST MISS SINCE 1885", bg: RED, col: CREAM, hold: true }); } },
        // 13 · The stock crashes.: smash to Dot's kitchen TV, the line plunges red, Dot in shock
        { set: "kitchen", f: tThe5, trans: "smash", light: "interior", cam: CAM.fit([-1.9, 1.4, -2.2], { w: 2.6, a0: 24, a1: 18, elev: 4, push: 0.1 }),
          act: (S, u, f) => { kitchen({ tv: crash(E.prog(f, tThe5, tCrashes + 12)) }); S.actor("dot", { x: -1.4, z: -1.5, expr: "shock", prop: "fists", look: -0.6 });
            S.pop("arrow", tCrashes, 36, { x: -2.1, y: 2.3, z: -2.6, w: 0.4, h: 0.9, dir: "down", hold: true }); S.kick(tCrashes, 0.08); S.pop("sweat", tCrashes + 4, 26, { x: -1.15, y: 1.75, z: -1.4, w: 0.3, h: 0.3 }); } },
        // 14 · Yet that quarter it earned 48¢ a share.: whip to the boardroom wall: EARNED 48¢ > DIVIDEND 45¢
        { set: "board", word: [6, "Yet"], trans: "whip", dir: 1, light: "lamp", steady: true, coc: 10, cam: CAM.fit([0.6, 2.3, -3.4], { w: 3.1, a0: -6, a1: 2, elev: 0, push: 0.1 }),
          act: (S, u, f) => { H.bchk.draw({ skip: true }); H.stamp.visible = false; H.qboard.draw({ hot: f >= tFortyEight }); S.pop("ring", tFortyEight, 24, { x: -0.18, y: 2.1, z: -3.35, w: 1.0, h: 0.7 });
            S.pop("sparks", tShare, 20, { x: 0.6, y: 2.2, z: -3.3, w: 2.6, h: 1.2 }); } },
        // 15 · Where's your money?: Dot at the open door, empty hands, question marks
        { set: "kitchen", word: [6, "Where's"], lead: 3, light: "interior", cam: CAM.fit([0.6, 1.35, -0.6], { w: 2.4, a0: -14, a1: -8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { kitchen({}); S.actor("dot", { x: 0.6, z: -0.4, expr: "nervous", prop: "shrug", look: 0 });
            S.say("Where's my check?!", tWheres + 2, 34, { x: 0.3, y: 2.25, z: -0.3, w: 1.4, h: 0.44, tail: "right" }); S.pop("question", tMoney, 24, { x: 1.2, y: 2.0, z: -0.4, w: 0.4, h: 0.5 }); } },
        // 16 · You see, it's a paycheck that comes two months late.: evening kitchen, Dot holds a paycheck stamped IN 2 MONTHS
        { set: "kitchen", word: [7, "You"], trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([0.4, 1.35, -0.3], { w: 2.2, a0: 16, a1: 8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { kitchen({ env: true }); S.actor("dot", { x: 0.2, z: -0.2, expr: "stern", prop: "hold", look: 0.3 });
            S.pop("label", tTwo - 2, 44, { x: 0.75, y: 1.6, z: 0.3, w: 1.3, h: 0.3, text: "ARRIVES IN 2 MONTHS", bg: ORANGE, col: INK, hold: true }); } },
        // 17 · Rent's due today.: the door swings open, the landlord knocks; Dot sweats
        { set: "kitchen", word: [7, "Rent's"], lead: 3, light: "lamp", cam: CAM.fit([1.5, 1.45, -1.6], { w: 3.4, a0: -6, a1: 0, elev: 4, push: 0.08 }),
          act: (S, u, f) => { kitchen({ env: true, door: -1.4 * E.ss(E.prog(f, S.a, S.a + 8)) }); S.kick(S.a + 2, 0.04); S.kick(S.a + 8, 0.04);
            S.actor("landlord", { x: 2.4, z: -2.9, expr: "stern", prop: "point", look: -0.6 }); S.actor("dot", { x: 0.4, z: -0.6, expr: "nervous", prop: "hold", look: 0.6 });
            S.say("Rent's due!", tRents + 3, 34, { x: 2.0, y: 2.5, z: -2.7, w: 1.2, h: 0.44, tail: "right" }); S.pop("sweat", tToday, 22, { x: 0.65, y: 1.75, z: -0.5, w: 0.3, h: 0.3 }); } },
        // 18 · Con Ed paid for oil right away.: whip to the boiler room, cash flies out of the box to the oil barrels
        { set: "boiler", word: [8, "Con"], trans: "whip", dir: 1, light: "danger", cam: CAM.fit([0.4, 1.3, -0.8], { w: 3.6, a0: 14, a1: 6, elev: 8, push: 0.08 }),
          act: (S, u, f) => { H.price.draw({ v: "$15.50", col: "#ff5a5a", note: "PAID IN CASH" }); S.actor("worker", { x: -0.4, z: 0.9, expr: "grin", prop: "point", look: 0.6 });
            for (let i = 0; i < 6; i++) S.pop("dollar", tPaid8 + i * 5, 24, { x: -0.4 + i * 0.3, y: 1.0 + 0.1 * i, z: 0.0 - i * 0.3, w: 0.35, h: 0.35, sfx: i === 0 });
            S.pop("label", tAway - 4, 30, { x: 0.6, y: 2.4, z: -1.0, w: 1.3, h: 0.32, text: "PAID NOW", bg: RED, col: CREAM, hold: true }); } },
        // 19 · Customers paid weeks later.: the night plaza, a customer strolls past the street clock whose hands race
        { set: "night", word: [8, "Customers"], lead: 2, light: "night", cam: CAM.fit([2.2, 2.2, -6.0], { w: 4.2, a0: -14, a1: -6, elev: 6, push: 0.08 }),
          act: (S, u, f) => { night(S); H.clock.time(9 + (f - S.a) * 0.35); S.actor("customer", { x: 1.0 + u * 0.6, z: -5.6, mode: "stroll", phase: f * 0.05, expr: "whistle", look: 0.3 });
            S.pop("label", tWeeks - 2, 40, { x: 3.2, y: 4.5, z: -5.8, w: 1.6, h: 0.34, text: "PAY LATER", bg: GOLD, col: INK, hold: true }); } },
        // 20 · Over a hundred million dollars of fuel: push through into the violet stage, a mountain of bills rises
        { set: "tanks", word: [9, "Over"], trans: "zoom", light: TL, cam: CAM.keys([[0, { p: [0, 3.4, 6.4], t: [0, 2.2, -4.2], fov: 46 }], [1, { p: [0, 4.6, 5.4], t: [0, 2.0, -4.4], fov: 46 }]]),
          act: (S, u, f) => { gauges(1, 0.04); drawer(0); const k = E.back(E.prog(f, tOver, tHundred + 14)); H.pile.scale.setScalar(Math.max(0.01, k));
            S.pop("label", tHundred - 2, 50, { x: 0, y: 4.0, z: -3.6, w: 2.6, h: 0.5, text: "$100,000,000+", bg: RED, col: CREAM, hold: true }); } },
        // 21 · sat in unsent bills.: insert on the pile, NOT SENT stamp
        { set: "tanks", word: [9, "unsent"], lead: 2, light: TL, steady: true, coc: 10, cam: CAM.fit([0, 1.8, -4.3], { w: 2.6, a0: 6, a1: -2, elev: 32, push: 0.1 }),
          act: (S, u, f) => { gauges(1, 0.04); drawer(0); S.pop("impact", tBills, 24, { x: 0.2, y: 2.0, z: -3.4, w: 1.4, h: 0.45, text: "NOT SENT" }); S.kick(tBills, 0.05); } },
        // 22 · The profit was real.: the PROFIT tank brims gold; Dot points at it, relieved
        { set: "tanks", word: [10, "The"], lead: 2, light: TL, cam: CAM.fit([-2.0, 1.4, -1.4], { w: 2.6, a0: -10, a1: -16, elev: 6, push: 0.1 }),
          act: (S, u, f) => { gauges(1, 0.04); drawer(0); S.actor("dot", { x: -1.6, z: -0.7, expr: "relief", prop: "point", look: -0.5 }); S.pop("glow", tReal - 4, 30, { x: -2.2, y: 1.6, z: -1.3, w: 1.6, h: 2.2 }); } },
        // 23 · It sat in customers' pockets.: whip to the plaza, coins glinting out of the customer's coat pocket
        { set: "night", word: [10, "It"], lead: 2, trans: "whip", dir: 1, light: "night", coc: 9, cam: CAM.fit([1.4, 1.1, -5.6], { w: 2.2, a0: 20, a1: 12, elev: 4, push: 0.1 }),
          act: (S, u, f) => { night(S); S.actor("customer", { x: 1.4, z: -5.6, expr: "grin", look: 0.2 });
            for (let i = 0; i < 4; i++) S.pop("coin", tPockets - 6 + i * 5, 26, { x: 1.65 + 0.1 * i, y: 0.95 + 0.12 * i, z: -5.3, w: 0.25, h: 0.25, sfx: i === 0 }); S.pop("glow", tPockets - 6, 30, { x: 1.7, y: 0.95, z: -5.35, w: 0.6, h: 0.6 }); } },
        // 24 · A dividend isn't paid with profit.: dissolve to the giant cash register; Dot offers a PROFIT slip; BZZT
        { set: "tanks", word: [11, "A"], lead: 2, trans: "dissolve", light: TL, cam: CAM.fit([0.5, 1.4, 0.8], { w: 3.6, a0: -10, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { gauges(1, 0.04); drawer(0); S.actor("dot", { x: 1.45, z: 1.5, expr: "smile", prop: "paper", look: -0.6 });
            S.pop("label", tA + 6, 36, { x: 1.45, y: 2.3, z: 1.5, w: 0.9, h: 0.28, text: "PROFIT", bg: GOLD, col: INK, hold: true });
            S.pop("impact", tProfit11 + 2, 22, { x: -0.4, y: 2.9, z: 0.6, w: 1.2, h: 0.42, text: "BZZT!" }); } },
        // 25 · It's paid with cash.: the drawer shoots open on "cash." — empty; dust puff, Dot dazed
        { set: "tanks", word: [11, "It's"], lead: 2, light: TL, cam: CAM.fit([0.5, 1.1, 1.3], { w: 2.8, a0: 12, a1: 6, e0: 14, e1: 10, push: 0.12 }),
          act: (S, u, f) => { gauges(1, 0.04); const hit = tCash + 2; drawer(E.back(E.prog(f, hit - 3, hit + 4)));
            S.actor("dot", { x: 1.35, z: 1.9, expr: f >= hit ? "dazed" : "smile", prop: f >= hit ? "shrug" : "hold", look: -0.6 });
            S.kick(hit, 0.12); S.pop("impact", hit, 26, { x: 0, y: 1.9, z: 1.4, w: 1.4, h: 0.48, text: "EMPTY!" }); S.pop("puff", hit, 18, { x: 0, y: 0.6, z: 1.6, w: 1.6, h: 0.8 }); } },
        // 26 · follow/question shot: calm golden kitchen, Dot faces camera, points up at the card
        { set: "kitchen", word: [12, "Sell"], light: "golden", steady: true, cam: CAM.fit([0.3, 1.62, -0.2], { w: 2.6, a0: -4, a1: -6, elev: 2, push: 0.03 }),
          act: (S, u, f) => { kitchen({}); H.chart.p.visible = false; S.actor("dot", { x: 0.3, z: -0.2, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
