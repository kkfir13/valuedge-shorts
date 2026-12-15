// "The Owner Nobody Has Met" — the 1968 Wall Street paperwork crisis and where your shares live today.
// Documented (SEC Historical Society galleries and papers; NYSE 1971 report to Congress; DTCC; SEC investor bulletin
// "Holding Your Securities"; BBH; Fisher Investments): in 1968 the NYSE closed on Wednesdays for months to catch up with
// paperwork; every trade meant a paper certificate carried by runners/messengers from firm to firm; volume broke the
// 29 Oct 1929 record again and again in 1968; fails to deliver reached about $4 billion at year-end 1968; organized crime
// took hundreds of millions in securities; about one firm in six merged or closed; the fix: certificates immobilized in a
// vault (CCS 1968, DTC 1973) and transfers by book-entry; street-name shares are registered on the issuer's books in an
// intermediary's name, often Cede & Co. Invented for illustration: Sal the runner, Rosie, clerks, crooks, the firm names,
// the living-room phone call and the ledger amounts, every sign and prop.
// Worlds: 1968 lower-Manhattan street (brick and shop fronts, a columned Exchange front with closing doors, morning gold,
// later night with streetlamps); a back office buried in paper towers (fluorescent, volume board, FAILS counter); a purple
// model-town stage of six little broker houses (metaphor); a 1968 living room with a rotary phone (analogy) and a bank
// ledger insert; the steel certificate vault with a giant round door, shelves of certificate boxes and the shareholder
// register (metaphor for book-entry).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a32", GREEN = "#2f7a4a", BLUE = "#2f4a8a", PURPLE = "#4a2f7a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;
  const num = (n) => Math.round(n).toLocaleString("en-US");
  // a stock certificate (green border, engraved look)
  const certPaint = (c, w, h, q) => { c.fillStyle = "#f4efd8"; c.fillRect(0, 0, w, h); c.strokeStyle = "#3a7a52"; c.lineWidth = 22; c.strokeRect(14, 14, w - 28, h - 28);
    c.lineWidth = 5; c.strokeRect(44, 44, w - 88, h - 88); ctr(c); c.fillStyle = "#2a5a3a"; c.font = font(h, 0.13, true); c.fillText(q.l1 ?? "STOCK CERTIFICATE", w / 2, h * 0.28);
    c.fillStyle = INK; c.font = font(h, 0.2); c.fillText(q.l2 ?? "100 SHARES", w / 2, h * 0.55); c.fillStyle = "#5a4a2a"; c.font = font(h, 0.09, true); c.fillText(q.l3 ?? "NEW YORK · 1968", w / 2, h * 0.78);
    c.fillStyle = "#c9a44a"; c.beginPath(); c.arc(w * 0.84, h * 0.76, h * 0.09, 0, 7); c.fill(); };
  // back-office board: shares traded today / fails counter
  const boardPaint = (c, w, h, q) => { c.fillStyle = q.bg ?? "#14261c"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#e8f0d8"; c.font = font(h, 0.13, true); c.fillText(q.title ?? "SHARES TRADED TODAY", w / 2, h * 0.18);
    c.fillStyle = q.col ?? "#9af0b0"; c.font = font(h, q.small ? 0.22 : 0.28); c.fillText(q.text ?? (q.n === undefined ? "—" : num(q.n)), w / 2, h * 0.52);
    if (q.tag) { c.fillStyle = q.tagBg ?? RED; c.fillRect(w * 0.22, h * 0.72, w * 0.56, h * 0.2); c.fillStyle = CREAM; c.font = font(h, 0.12); c.fillText(q.tag, w / 2, h * 0.82); } };
  // bank ledger (analogy)
  const ledgerPaint = (c, w, h, q) => { c.fillStyle = "#fbf6e6"; c.fillRect(0, 0, w, h); c.strokeStyle = "#9ab8d8"; c.lineWidth = 3; for (let y = 0.3; y < 1; y += 0.14) { c.beginPath(); c.moveTo(0, h * y); c.lineTo(w, h * y); c.stroke(); }
    c.strokeStyle = "#e86a6a"; c.beginPath(); c.moveTo(w * 0.62, 0); c.lineTo(w * 0.62, h); c.stroke(); ctr(c); c.fillStyle = BLUE; c.font = font(h, 0.12, true); c.fillText(q.title ?? "BANK LEDGER", w / 2, h * 0.15);
    c.textAlign = "left"; c.fillStyle = INK; c.font = font(h, 0.11, true); (q.rows ?? []).forEach((r, i) => { c.fillStyle = INK; c.fillText(r[0], w * 0.08, h * (0.38 + i * 0.2));
      c.textAlign = "right"; c.fillStyle = r[2] ? RED : GREEN; c.font = font(h, 0.13); c.fillText(r[1], w * 0.9, h * (0.38 + i * 0.2)); c.textAlign = "left"; c.font = font(h, 0.11, true); }); };
  // shareholder register page
  const regPaint = (c, w, h, q) => { c.fillStyle = "#f6eed6"; c.fillRect(0, 0, w, h); c.strokeStyle = "#7a5a3a"; c.lineWidth = 10; c.strokeRect(8, 8, w - 16, h - 16); ctr(c);
    c.fillStyle = "#5a3a24"; c.font = font(h, 0.1, true); c.fillText("SHAREHOLDER REGISTER", w / 2, h * 0.14); c.fillStyle = "#7a6a5a"; c.font = font(h, 0.07, true); c.fillText("REGISTERED OWNER", w / 2, h * 0.34);
    c.strokeStyle = "#7a6a5a"; c.lineWidth = 3; c.beginPath(); c.moveTo(w * 0.12, h * 0.62); c.lineTo(w * 0.88, h * 0.62); c.stroke();
    if (q.name) { c.save(); c.translate(w / 2, h * 0.52); c.rotate(-0.06); c.fillStyle = q.stamp ? RED : INK; c.font = font(h, q.stamp ? 0.17 : 0.13, !q.stamp); c.fillText(q.name, 0, 0);
      if (q.stamp) { c.strokeStyle = RED; c.lineWidth = 9; c.strokeRect(-w * 0.36, -h * 0.12, w * 0.72, h * 0.24); } c.restore(); }
    c.fillStyle = "#7a6a5a"; c.font = font(h, 0.06, true); c.fillText(q.foot ?? "SHARES HELD IN STREET NAME", w / 2, h * 0.82); };
  const sheet = (B, n, col = "#fbfaf4") => { const a = []; for (let i = 0; i < n; i++) a.push(B.dyn(B.box(0.32, 0.006, 0.22, col, 0, 0, 0, { cast: false }))); return a; };
  const lampPosts = (B, z0, lit) => { for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) B.prop.lampPost({ x: sx * 5.4, z: z0 - i * 7, light: lit && i < 2, intensity: 10 }); };

  return {
    cast: {
      sal: { jacket: "#d0432c", pants: "#3a4a6a", boots: "#f2f2ee", hat: "cap", cap: "#2f4a8a", capColor: "#2f4a8a", skin: "#e8b48a", hair: "#3a2418", buttons: GOLD },
      rosie: { jacket: "#e8a83a", pants: "#4a6a8a", boots: "#5a3a24", hat: "hair", hair: "#8a3a1e", skin: "#f2c8a4", dress: "#e8a83a" },
      clerk1: { jacket: "#f2f2ee", pants: "#4a4a52", boots: "#2a2a2a", hat: "hair", hair: "#2a1a12", skin: "#d89a6a", moustache: "#2a1a12", buttons: "#3a5a8a" },
      clerk2: { jacket: "#cfe0f0", pants: "#3a3a42", boots: "#2a2a2a", hat: "hair", hair: "#c8a050", skin: "#f2c8a4" },
      clerk3: { jacket: "#e8e0c8", pants: "#5a4a3a", boots: "#2a2a2a", hat: "hair", hair: "#5a5a5a", skin: "#c88a5a", moustache: "#5a5a5a", build: "stout" },
      guard: { jacket: "#2a3a5a", pants: "#2a3a5a", boots: "#1a1a20", hat: "cap", cap: "#1a2a4a", capColor: "#1a2a4a", skin: "#eac09a", moustache: "#5a3a24", build: "stout", buttons: GOLD },
      crook1: { jacket: "#3a3a42", pants: "#2a2a30", boots: "#1a1a20", hat: "beanie", cap: "#1a1a20", skin: "#d8a878", moustache: "#1a1a20" },
      crook2: { jacket: "#5a4a6a", pants: "#2a2a30", boots: "#1a1a20", hat: "bowler", skin: "#eac09a" },
    },
    sets: {
      // 1968 lower-Manhattan street with a columned Exchange front across the end
      street: (B) => {
        B.set.street({ style: ["brick", "shop"], seed: 68, length: 36, end: false, signs: ["DELI", "BROKER", "SHOES", "NEWS", "BANK", "LUNCH", "BROKER", "TAILOR"] });
        const ex = B.grp(0, 0, -15, 0, 1);
        B.box(16, 9, 3, "marble:#ece4d2", 0, 0, -1.5, { in: ex }); B.box(17, 0.6, 3.6, "#e0d6c0", 0, 9, -1.3, { in: ex });
        for (let i = 0; i < 6; i++) B.cyl(0.42, 0.48, 7.2, "plaster:#f4ecd8", -5.5 + i * 2.2, 0.8, 0.6, { in: ex, seg: 16 });
        B.box(16, 0.8, 2.2, "#e8dcc4", 0, 0, 0.9, { in: ex }); B.box(14, 1.0, 1.4, "#e8dcc4", 0, 8.0, 0.7, { in: ex });
        B.plate(8.5, 0.8, B.textTex("NEW YORK STOCK EXCHANGE", "#ece4d2", "#2a3a5a", 1400, 130), 0, 8.5, 1.45, { in: ex, d: 0.04 });
        B.box(3.0, 3.4, 0.2, "#2a1a12", 0, 0.8, -0.05, { in: ex });
        H.doorL = B.dyn(B.grp(-1.5, 0.8, 0.1, 0, 1)); B.box(1.5, 3.3, 0.12, "planks:#7a4a2a", 0.75, 0, 0, { in: H.doorL });
        H.doorR = B.dyn(B.grp(1.5, 0.8, 0.1, 0, 1)); B.box(1.5, 3.3, 0.12, "planks:#7a4a2a", -0.75, 0, 0, { in: H.doorR });
        H.doorL.position.z += -15; H.doorR.position.z += -15; H.doorL.userData.base.p.copy(H.doorL.position); H.doorR.userData.base.p.copy(H.doorR.position);
        H.closedL = live(B, 1.5, 0.8, 0, 2.3, -14.6, (c, w, h) => { c.fillStyle = "#fff4d0"; c.fillRect(0, 0, w, h); c.strokeStyle = RED; c.lineWidth = 18; c.strokeRect(9, 9, w - 18, h - 18); ctr(c);
          c.fillStyle = RED; c.font = font(h, 0.36); c.fillText("CLOSED", w / 2, h * 0.36); c.fillStyle = INK; c.font = font(h, 0.2); c.fillText("WEDNESDAYS", w / 2, h * 0.72); }, { frame: RED }); H.closed = H.closedL.p;
        lampPosts(B, 6, true);
        B.prop.sign({ x: -4.7, z: -4, text: "WALL ST", bg: "#2f6a4a", fg: "#ffffff", w: 1.3, h: 0.3, post: true, edge: "#1a3a2a" });
        H.cert = live(B, 0.62, 0.42, 0, 0, 0, certPaint, { frame: "#3a7a52" });
        H.bag = B.prop.moneyBag({ x: 0, z: 0, size: 0.9, col: "#6a5a4a" });
        H.bench = B.prop.bench({ x: -3.6, z: 0.6, ry: Math.PI / 2 });
        H.shoes = []; for (let i = 0; i < 2; i++) { const s = B.dyn(B.grp(0, 0, 0, 0, 1)); B.box(0.16, 0.12, 0.32, "#f2f2ee", 0, 0.06, 0, { in: s }); B.box(0.17, 0.03, 0.33, "#c8442a", 0, 0, 0, { in: s }); H.shoes.push(s); }
        B.lamp(0, 6, 4, "#fff0d0", 0.6, 20);
      },
      // back office buried in paper towers
      office: (B) => {
        B.set.room({ style: "modern", wall: "plaster:#d8dcc8", floor: "tiles:#d8d4c4:#a8b0a0", w: 11, d: 8, h: 3.8, windows: [3.6], door: false });
        for (let i = 0; i < 3; i++) B.prop.lamp({ kind: "hang", x: -3 + i * 3, y: 3.8, z: -1.0, col: "#e8f0e8", cord: 0.5, intensity: 3 });
        H.vol = live(B, 3.0, 1.2, -1.8, 2.5, -3.9, boardPaint, { frame: "#3a3a42", init: { n: 9000000 } });
        H.fails = live(B, 3.0, 1.2, 2.2, 2.5, -3.9, boardPaint, { frame: "#3a3a42", init: { title: "NOT DELIVERED", n: 0, bg: "#2a1418", col: "#ff8a7a" } });
        for (const [x, z] of [[-2.4, -1.6], [0.2, -1.8], [2.6, -1.4]]) { B.prop.desk({ x, z, w: 1.6 }); B.box(0.5, 0.22, 0.4, "#3a4a5a", x + 0.3, 0.78, z); B.box(0.46, 0.04, 0.1, "#f4f4ee", x + 0.3, 1.0, z - 0.12); }
        H.stacks = []; const spots = [[-4.4, -3.2], [-3.6, -3.4], [-4.6, -2.2], [4.3, -3.2], [3.5, -3.4], [4.5, -2.0], [-1.0, -3.3], [0.6, -3.4], [-4.2, -0.6], [4.4, -0.6], [-3.0, 0.6], [3.2, 0.8]];
        spots.forEach(([x, z], i) => { const g = B.dyn(B.grp(x, 0, z, (E.hash(i) - 0.5) * 0.4, 1)); for (let k = 0; k < 8; k++) B.box(0.55 + E.hash(i * 9 + k) * 0.1, 0.2, 0.42, k % 2 ? "#f6f4ea" : "#ebe6d2", (E.hash(i + k) - 0.5) * 0.06, k * 0.2, (E.hash(i * 3 + k) - 0.5) * 0.06, { in: g }); H.stacks.push(g); });
        H.flying = sheet(B, 28);
        B.lamp(0, 3.4, 2, "#f2fff0", 0.8, 14);
      },
      // purple model town: six little broker houses
      firms: (B) => {
        B.set.stage({ floor: "#d8cce8", back: PURPLE });
        const names = ["HALE & CO.", "PIKE BROS.", "ROWE", "DUNN & SON", "MARSH", "VOSS & CO."]; H.firms = [];
        names.forEach((n, i) => { const x = -2.25 + i * 0.9, g = B.dyn(B.grp(x, 0, -0.6 - (i % 2) * 0.3, 0, 1)); B.box(0.8, 1.2, 0.8, ["brick:#a5503a", "plaster:#3f6a5a", "brick:#8a4a3a", "plaster:#2f4a7a", "brick:#b8683a", "plaster:#7a3a4a"][i], 0, 0, 0, { in: g });
          B.cone(0.72, 0.5, "#3a2a2a", 0, 1.2, 0, { in: g, seg: 4, ry: Math.PI / 4 }); B.plate(0.85, 0.24, B.textTex(n, "#f4efe2", INK, 500, 140), 0, 0.85, 0.41, { in: g, d: 0.01 }); B.box(0.26, 0.5, 0.02, "#2a1a12", 0, 0, 0.41, { in: g }); H.firms.push(g); });
        B.lamp(0, 5, 3, "#fff0e0", 1.0, 14);
      },
      // 1968 living room with a rotary phone
      home: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#c8843a", floor: "carpet:#6a8a4a", w: 8, d: 6, h: 3.2, windows: [-2.2], door: false });
        B.box(2.4, 0.5, 0.9, "#3a7a8a", 0.9, 0, -2.2); B.box(2.4, 0.6, 0.25, "#3a7a8a", 0.9, 0.5, -2.62); for (const sx of [-1, 1]) B.box(0.25, 0.7, 0.9, "#2f6a7a", 0.9 + sx * 1.3, 0, -2.2);
        B.box(0.6, 0.6, 0.6, "planks:#8a5a34", -1.2, 0, -1.8); H.phone = B.dyn(B.grp(-1.2, 0.6, -1.8, 0, 1)); B.box(0.34, 0.16, 0.3, RED, 0, 0, 0, { in: H.phone }); B.cyl(0.1, 0.1, 0.02, "#f4efe2", 0, 0.165, 0.04, { in: H.phone, seg: 16 });
        H.receiver = B.dyn(B.box(0.36, 0.07, 0.09, RED, 0, 0.2, -0.06, { in: H.phone }));
        B.prop.lamp({ kind: "floor", x: 2.7, z: -2.2, col: "#f2c14e" }); B.prop.plant({ x: -3.2, z: -2.4 });
        B.prop.poster({ x: 2.6, y: 1.4, z: -2.94, w: 1.2, h: 0.8, text: "1968", bg: "#f2c14e", fg: PURPLE });
        H.bills = []; for (let i = 0; i < 6; i++) { const b = B.dyn(B.plate(0.36, 0.16, B.textTex("$20", "#9ad08a", "#1a4a2a", 300, 130), 0, 0, 0, { d: 0.005 })); H.bills.push(b); }
        H.ledger = live(B, 1.6, 1.1, 0, 0, 0, ledgerPaint, { frame: "#5a3a24" });
        B.lamp(0, 2.8, 1.5, "#ffe8c0", 0.9, 12);
      },
      // the certificate vault: giant round door, shelves of certificate boxes, the shareholder register
      vault: (B) => {
        B.set.room({ style: "vault", w: 10, d: 9, h: 4.2, door: false });
        H.vd = B.prop.vaultDoor({ x: 0, z: -4.3, r: 1.8 });
        for (const sx of [-1, 1]) for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) B.prop.crate({ x: sx * (3.0 + c * 0.75), y: r * 0.72, z: -3.6, size: 0.68, col: "metal:#8a8e96", label: "CERTS" });
        H.boxes = []; for (let i = 0; i < 6; i++) { const g = B.dyn(B.grp(0, 0, 0, 0, 1)); B.box(0.5, 0.32, 0.36, "#e8dcb8", 0, 0, 0, { in: g }); B.plate(0.4, 0.14, B.textTex("CERTIFICATES", "#e8dcb8", "#3a2418", 400, 140), 0, 0.16, 0.185, { in: g, d: 0.005 }); H.boxes.push(g); }
        B.box(0.9, 1.1, 0.7, "westwood:#6a3a24", 1.8, 0, 0.2); H.reg = live(B, 1.3, 0.9, 1.8, 1.25, 0.2, regPaint, { frame: "#5a3a24", rx: -1.0 });
        H.book = live(B, 1.5, 1.0, -2.0, 1.7, -2.0, ledgerPaint, { frame: "#3a3a42", init: { title: "BOOK-ENTRY", rows: [] } });
        B.lamp(0, 3.8, 1.2, "#fff4dc", 1.2, 16);
      },
    },
    shots: (() => {
      const tSixtyEight = W(0, "sixty-eight,"), tNew = W(0, "New"), tClosed = W(0, "closed"), tWed = W(0, "Wednesday."),
        tNot = W(1, "Not"), tHoliday = W(1, "holiday."), tFor = W(1, "For", 1), tPaper1 = W(1, "paperwork."),
        tImagine = W(2, "Imagine"), tSal = W(2, "Sal,"), tRunner = W(2, "runner."),
        tEvery = W(3, "Every"), tCert = W(3, "certificate"), tCarried = W(3, "carried"), tFirm = W(3, "firm"), tFirm2 = W(3, "firm.", 1),
        tTrading = W(4, "Trading"), tTwentyNine = W(4, "twenty-nine's"), tDay = W(4, "day,"), tAgain = W(4, "again"), tAgain2 = W(4, "again.", 1),
        tShoes = W(5, "shoes"), tOvertime = W(5, "overtime."),
        tBy = W(6, "By"), tFour = W(6, "four"), tDollars = W(6, "dollars"), tDelivered = W(6, "delivered."),
        tCrooks = W(7, "Crooks"), tStole = W(7, "stole"), tMillions = W(7, "millions"), tSec = W(7, "securities."),
        tAbout = W(8, "About"), tSix = W(8, "six"), tMerged = W(8, "merged"), tVanished = W(8, "vanished."),
        tSo = W(9, "So"), tMountain = W(9, "mountain"), tFaster = W(9, "faster?"),
        tYou = W(10, "You"), tPay = W(10, "pay"), tPhone = W(10, "phone,"), tNo = W(10, "no"), tAnywhere = W(10, "anywhere."), tThe = W(10, "The"), tChanges = W(10, "changes"), tNumbers = W(10, "numbers."),
        tSo11 = W(11, "So"), tStopped = W(11, "stopped"), tPaper11 = W(11, "paper."),
        tCerts = W(12, "certificates"), tVault = W(12, "vault,"), tOnly = W(12, "only"), tMoved = W(12, "moved."),
        tToday = W(13, "Today,"), tRecords = W(13, "records"), tSomeone = W(13, "someone"), tName = W(13, "name."),
        tA14 = W(14, "A"), tCalled = W(14, "called"), tCompany = W(14, "Company."),
        tFollow = W(15, "Follow");

      // ---- helpers ----
      const street = (f, o = {}) => { const shut = o.shut ?? 0; H.doorL.rotation.y = -1.3 * (1 - shut); H.doorR.rotation.y = 1.3 * (1 - shut); H.closed.visible = !!o.sign;
        if (o.sign) H.closed.scale.setScalar(E.back(E.clamp(o.sign)));
        H.cert.p.visible = !!o.cert; if (o.cert) { const [x, y, z, ry = 0, rz = 0] = o.cert; H.cert.p.position.set(x, y, z); H.cert.p.rotation.set(0, ry, rz); }
        H.bag.visible = !!o.bag; if (o.bag) H.bag.position.set(...o.bag);
        H.shoes.forEach((s, i) => { s.visible = !!o.shoes; if (o.shoes) { const [x, z] = o.shoes; s.position.set(x + i * 0.3, 0, z); s.rotation.y = 0.2 * i; } }); };
      const office = (f, o = {}) => { const h = o.h ?? 1; H.stacks.forEach((s, i) => { s.scale.y = Math.max(0.2, h * (0.6 + 0.7 * E.hash(i + 3))); });
        H.vol.draw({ n: o.vol ?? 11000000, tag: o.rec ? "BEATS 1929!" : undefined, tagBg: RED });
        H.fails.draw({ title: "NOT DELIVERED", text: o.fails === undefined ? "$ —" : "$" + num(o.fails), bg: "#2a1418", col: "#ff8a7a", small: true, tag: o.failTag });
        H.flying.forEach((p, i) => { p.visible = !!o.fly; if (!o.fly) return; const k = ((f * (0.012 + 0.01 * E.hash(i)) + E.hash(i + 7)) % 1);
          p.position.set(-4 + E.hash(i + 2) * 8 + Math.sin(f * 0.05 + i) * 0.4, 3.5 - k * 3.6, -2.5 + E.hash(i + 5) * 4); p.rotation.set(f * 0.07 + i, i, Math.sin(f * 0.09 + i) * 0.8); }); };
      const firms = (f, o = {}) => { H.firms.forEach((g, i) => { g.position.y = 0; g.rotation.z = 0; g.visible = true; g.scale.setScalar(1); });
        if (o.shake !== undefined) { const g = H.firms[4]; g.rotation.z = 0.08 * Math.sin(f * 0.9) * E.clamp(o.shake); }
        if (o.merge !== undefined) { const k = E.ss(E.clamp(o.merge)); H.firms[1].position.x = -1.35 + 0.45 * k; H.firms[2].position.x = -0.45 - 0.45 * k; }
        else { H.firms[1].position.x = -1.35; H.firms[2].position.x = -0.45; }
        if (o.sink !== undefined) { const k = E.easeIn(E.clamp(o.sink)); H.firms[4].position.y = -1.6 * k; H.firms[4].visible = k < 0.98; } };
      const home = (f, o = {}) => { H.receiver.position.y = o.lift ? 0.5 : 0.2; H.receiver.visible = !o.lift;
        H.bills.forEach((b, i) => { b.visible = !!o.bills; if (o.bills) { const k = E.clamp(o.bills - i * 0.05); b.position.set(E.lerp(-1.2, 2.0, k) + 0.1 * i, 1.5 + 0.5 * Math.sin(Math.PI * k) + 0.08 * i, -0.6 + 0.08 * i); b.rotation.set(0.3 * Math.sin(f * 0.2 + i), f * 0.08 + i, 0.4 * Math.sin(f * 0.13 + i)); } });
        H.ledger.p.visible = !!o.ledger; if (o.ledger) { H.ledger.p.position.set(0.9, 1.4, -1.0); H.ledger.draw({ title: "BANK LEDGER", rows: o.ledger }); } };
      const vault = (f, o = {}) => { H.vd.door.rotation.y = -1.25 * E.clamp(o.open ?? 1); H.vd.wheel.rotation.z = f * 0.05;
        H.boxes.forEach((b, i) => { b.visible = !!o.boxes; if (o.boxes) { const k = E.clamp(o.boxes * 1.6 - i * 0.12); b.position.set(E.lerp(-1.2 + i * 0.5, (i - 2.5) * 0.25, k), 0.3 + (i % 3) * 0.33 * k + 0.6 * Math.sin(Math.PI * k), E.lerp(1.5, -3.4, k)); } });
        H.reg.draw({ name: o.name, stamp: !!o.stamp }); H.book.draw({ title: "BOOK-ENTRY", rows: o.rows ?? [] }); };

      const run = (f) => ({ side: true, mode: "march", phase: f * 0.11, stride: 1.4 });

      return [
        // 0 · frame 0: a stock certificate tumbles down the 1968 street toward camera, Sal sprinting after it
        { set: "street", f: 0, light: "golden", cam: CAM.keys([[0, { p: [0.6, 1.3, 9.5], t: [0, 1.4, 2], fov: 42 }], [1, { p: [0.3, 1.5, 6.2], t: [0, 1.6, 0], fov: 42 }]]),
          act: (S, u, f) => { const k = E.prog(f, 0, 54); street(f, { cert: [0.3 * Math.sin(f * 0.12), 1.8 + 0.5 * Math.sin(f * 0.15), E.lerp(-2, 5.5, k), f * 0.12, 0.5 * Math.sin(f * 0.2)], shut: 0 });
            S.actor("sal", { x: 0.2, z: E.lerp(-4.5, 1.2, k), expr: "shock", prop: "up", mode: "march", phase: f * 0.12, look: 0 }); S.fx("speed", { x: 0.2, y: 1.2, z: E.lerp(-4.7, 1.0, k), w: 1.4, h: 0.8 });
            S.pop("label", tSixtyEight - 4, 44, { x: -0.6, y: 2.6, z: 3.2, w: 0.9, h: 0.38, text: "1968", bg: GOLD, col: INK, hold: true }); S.sfx("whoosh", 2); } },
        // 1 · the New York Stock Exchange: wide on the columned front at the end of the street, doors open
        { set: "street", word: [0, "New"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0, 4.5, -13], { w: 11, a0: -8, a1: 2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { street(f, { shut: E.easeIn(E.prog(f, tClosed - 6, tClosed + 6)) }); S.actor("clerk3", { x: -1.4, z: -11.8, expr: "neutral", look: 0.3 }); S.actor("sal", { x: 2.2, z: -10.5, expr: "grin", look: -0.3 }); S.kick(tClosed + 6, 0.1); } },
        // 2 · closed every Wednesday: insert on the doors slamming, CLOSED WEDNESDAYS sign pops
        { set: "street", word: [0, "every"], lead: 2, light: "golden", steady: true, coc: 11, cam: CAM.fit([0, 2.2, -13.4], { w: 3.6, a0: 4, a1: -2, elev: 2, push: 0.12 }),
          act: (S, u, f) => { street(f, { shut: 1, sign: E.prog(f, tWed - 6, tWed + 6) }); S.pop("burst", tWed, 16, { x: 0, y: 2.4, z: -13.3, w: 1.0, h: 0.8 }); S.kick(tWed, 0.06); } },
        // 3 · Not for a holiday: Sal in front of the shut doors, shrugging; HOLIDAY? crossed
        { set: "street", word: [1, "Not"], lead: 2, light: "golden", cam: CAM.fit([0.2, 1.6, -11.6], { w: 2.6, a0: -12, a1: -5, elev: 4, push: 0.1 }),
          act: (S, u, f) => { street(f, { shut: 1, sign: 1 }); S.actor("sal", { x: 0.3, z: -11.4, expr: "nervous", prop: "shrug", look: 0 });
            S.pop("label", tNot + 2, 30, { x: 0.3, y: 2.55, z: -11.2, w: 1.2, h: 0.36, text: "HOLIDAY?", bg: CREAM, col: INK, hold: true }); S.pop("impact", tHoliday + 4, 14, { x: 0.3, y: 2.55, z: -11.1, w: 0.7, h: 0.5, text: "NO" }); } },
        // 4 · For paperwork: whip into the back office, paper towers to the ceiling, sheets drifting down
        { set: "office", word: [1, "For", 1], trans: "whip", dir: -1, light: "office", cam: CAM.fit([0, 1.7, -1.4], { w: 4.0, a0: 10, a1: 2, elev: 8, push: 0.08 }),
          act: (S, u, f) => { office(f, { h: 1.2, fly: true }); S.actor("clerk1", { x: -1.0, z: -0.8, expr: "shock", prop: "paper", look: 0.3 }); S.actor("clerk2", { x: 1.4, z: -0.6, expr: "nervous", prop: "hold", look: -0.3 });
            S.pop("label", tPaper1 - 2, 40, { x: 0.2, y: 2.9, z: -1.0, w: 1.9, h: 0.4, text: "PAPERWORK", bg: GOLD, col: INK, hold: true }); } },
        // 5 · Imagine you're Sal, a Wall Street runner: close on Sal at the curb, name tag, "Coming through!"
        { set: "street", word: [2, "Imagine"], trans: "dissolve", light: "golden", coc: 10, cam: CAM.fit([0.0, 1.5, 1.0], { w: 1.8, a0: -14, a1: -6, elev: 3, push: 0.1 }),
          act: (S, u, f) => { street(f, { shut: 1 }); S.actor("sal", { x: 0.0, z: 1.0, expr: f > tRunner ? "laugh" : "grin", prop: "paper", look: 0 });
            S.pop("label", tSal - 2, 46, { x: 0.0, y: 2.25, z: 1.0, w: 0.8, h: 0.32, text: "SAL", bg: GOLD, col: INK, hold: true });
            S.say("Coming through!", tRunner - 2, 34, { x: 0.3, y: 2.55, z: 1.0, w: 1.2, h: 0.42, tail: "left" }); } },
        // 6 · Every sale was a paper certificate: insert on the certificate in close-up
        { set: "street", word: [3, "Every"], lead: 2, light: "golden", steady: true, coc: 12, cam: CAM.fit([0, 1.5, 2.6], { w: 1.05, a0: -4, a1: 3, elev: 4, push: 0.1 }),
          act: (S, u, f) => { street(f, { shut: 1, cert: [0, 1.5, 2.6, 0, 0.04 * Math.sin(f * 0.1)] }); S.pop("sparks", tCert + 6, 16, { x: 0.25, y: 1.7, z: 2.65, w: 0.4, h: 0.3 }); } },
        // 7 · carried by hand: whip, Sal sprints in profile down the sidewalk past the shop fronts, speed lines
        { set: "street", word: [3, "carried"], trans: "whip", dir: 1, light: "golden", cam: CAM.follow((u) => [E.lerp(-3, 3, u), 1.2, 2], [0, 0.4, 5.6], [0, 0.0, 0], 40),
          act: (S, u, f) => { street(f, { shut: 1 }); S.actor("sal", { x: E.lerp(-3, 3, u), z: 2, expr: "grin", prop: "paper", ...run(f) }); S.fx("speed", { x: E.lerp(-3.8, 2.2, u), y: 1.1, z: 2, w: 1.4, h: 0.8 });
            S.pop("puff", tCarried + 6, 14, { x: E.lerp(-3.4, 2.6, u) - 0.5, y: 0.2, z: 2, w: 0.4, h: 0.3 }); } },
        // 8 · firm to firm: Sal hands the certificate to a clerk at a BROKER door
        { set: "street", word: [3, "firm"], lead: 2, light: "golden", cam: CAM.fit([-3.6, 1.4, -0.9], { w: 2.6, a0: 18, a1: 12, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, tFirm, tFirm2 + 6); street(f, { shut: 1, cert: [E.lerp(-3.4, -3.9, k), 1.0, -0.9, 0.3, 0] });
            S.actor("sal", { x: -3.0, z: -0.7, expr: "grin", prop: "point", look: -0.5 }); S.actor("clerk1", { x: -4.3, z: -1.3, expr: "nervous", prop: "hold", look: 0.5 }); } },
        // 9 · Trading beat nineteen twenty-nine's busiest day: back office, the volume board climbs, BEATS 1929!
        { set: "office", word: [4, "Trading"], trans: "dissolve", light: "office", cam: CAM.fit([-1.8, 2.2, -3.0], { w: 3.6, a0: -8, a1: 2, e0: -4, e1: 2, push: 0.08 }),
          act: (S, u, f) => { const k = E.easeOut(E.prog(f, tTrading, tDay)); office(f, { h: 1.0, vol: E.lerp(11000000, 16500000, k), rec: f >= tTwentyNine + 10 });
            S.actor("clerk2", { x: -2.4, z: -1.6, expr: f > tTwentyNine + 10 ? "shock" : "nervous", prop: "up", look: 0.2 });
            S.pop("label", tTwentyNine - 4, 36, { x: -0.6, y: 3.4, z: -3.6, w: 0.9, h: 0.34, text: "1929", bg: "#c8c0a8", col: INK, hold: true }); S.pop("arrow", tTrading + 6, 20, { x: -0.1, y: 2.6, z: -3.7, w: 0.35, h: 0.5, dir: "up" }); } },
        // 10 · again and again: clerks throw up their hands, RECORD! pops twice, paper flies
        { set: "office", word: [4, "day,"], lead: 2, light: "office", cam: CAM.fit([0.2, 1.6, -0.8], { w: 4.2, a0: 16, a1: 6, elev: 6, push: 0.1 }),
          act: (S, u, f) => { office(f, { h: 1.25, vol: 21000000, rec: true, fly: true }); S.actor("clerk1", { x: -0.9, z: -0.7, expr: "shock", prop: "up", look: 0.3 }); S.actor("clerk3", { x: 1.1, z: -0.9, expr: "dazed", prop: "paper", look: -0.3 });
            S.pop("impact", tAgain, 14, { x: -0.6, y: 2.6, z: -0.8, w: 1.0, h: 0.45, text: "RECORD!" }); S.pop("impact", tAgain2, 16, { x: 0.8, y: 2.8, z: -0.8, w: 1.0, h: 0.45, text: "RECORD!" }); } },
        // 11 · Sal's shoes asked for overtime: low insert on smoking sneakers, the shoes "speak"
        { set: "street", word: [5, "Sal's"], trans: "whip", dir: -1, light: "golden", coc: 11, cam: CAM.fit([0.1, 0.45, 2.2], { w: 1.5, a0: -18, a1: -8, elev: 6, push: 0.1 }),
          act: (S, u, f) => { street(f, { shut: 1, shoes: [-0.05, 2.2] }); S.pop("smoke", tShoes, 40, { x: 0.1, y: 0.35, z: 2.2, w: 0.6, h: 0.4 }); S.pop("sweat", tShoes + 6, 18, { x: 0.35, y: 0.4, z: 2.3, w: 0.15, h: 0.2 });
            S.say("Overtime!", tOvertime - 4, 26, { x: 0.25, y: 0.8, z: 2.2, w: 0.8, h: 0.34, tail: "left" }); } },
        // 12 · By December: the back office avalanche, paper towers lean, clerks buried
        { set: "office", word: [6, "By"], trans: "smash", light: "office", cam: CAM.fit([0, 1.7, -1.0], { w: 3.8, a0: -10, a1: -3, elev: 8, push: 0.1 }),
          act: (S, u, f) => { office(f, { h: 1.6, fly: true, fails: 2400000000 }); S.actor("clerk2", { x: -1.0, z: -0.6, expr: "dazed", mode: "fall", look: 0 }); S.actor("clerk3", { x: 1.2, z: -0.8, expr: "shock", prop: "up", look: -0.2 });
            S.pop("label", tBy + 4, 40, { x: 0, y: 3.0, z: -1.2, w: 1.4, h: 0.36, text: "DECEMBER", bg: "#a8c8f0", col: INK, hold: true }); } },
        // 13 · four billion dollars hadn't been delivered: insert on the NOT DELIVERED counter racing to $4,000,000,000
        { set: "office", word: [6, "four"], lead: 2, light: "office", steady: true, coc: 11, cam: CAM.fit([2.2, 2.5, -3.6], { w: 3.3, a0: 6, a1: 0, elev: 0, push: 0.08 }),
          act: (S, u, f) => { const k = E.easeOut(E.prog(f, tFour, tDollars + 6)); office(f, { h: 1.6, fails: E.lerp(2400000000, 4000000000, k), failTag: f >= tDelivered ? "FAILS!" : undefined });
            S.kick(tDelivered, 0.12); S.pop("impact", tDelivered, 22, { x: 2.2, y: 3.4, z: -3.5, w: 1.3, h: 0.5, text: "UNDELIVERED" }); } },
        // 14 · Crooks stole hundreds of millions: night street, two crooks tiptoe away with a sack
        { set: "street", word: [7, "Crooks"], trans: "smash", light: "night", cam: CAM.fit([1.2, 1.3, 0.4], { w: 3.6, a0: -18, a1: -8, elev: 5, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, tCrooks, tSec + 20); street(f, { shut: 1, bag: [E.lerp(0.6, 2.4, k) + 0.4, 0.0, 0.5] });
            S.actor("crook1", { x: E.lerp(0.4, 2.2, k), z: 0.4, expr: "grin", prop: "hold", mode: "stroll", phase: f * 0.06, look: -0.4 }); S.actor("crook2", { x: E.lerp(-0.6, 1.2, k), z: 0.0, expr: "whistle", mode: "stroll", phase: f * 0.06 + 1, look: 0.4 });
            S.pop("label", tStole - 2, 46, { x: 1.4, y: 2.4, z: 0.4, w: 1.8, h: 0.36, text: "SECURITIES", bg: "#2a2a30", col: GOLD, hold: true }); S.pop("dollar", tMillions, 16, { x: 2.0, y: 1.4, z: 0.6, w: 0.3, h: 0.3 }); } },
        // 15 · About one brokerage firm in six merged or vanished: push into the purple model town of six broker houses
        { set: "firms", word: [8, "About"], trans: "dissolve", light: K.backdrop(PURPLE, { hemi: 1.5 }), cam: CAM.fit([0, 1.0, -0.6], { w: 4.6, a0: -8, a1: 2, elev: 12, push: 0.1 }),
          act: (S, u, f) => { firms(f, { shake: E.prog(f, tSix - 6, tSix + 4), merge: E.prog(f, tMerged, tMerged + 12), sink: E.prog(f, tVanished, tVanished + 14) });
            S.pop("label", tSix - 2, 50, { x: 0, y: 2.1, z: -0.2, w: 1.5, h: 0.55, text: "1 IN 6", bg: GOLD, col: INK, hold: true });
            S.pop("ring", tMerged + 8, 16, { x: -0.9, y: 0.7, z: -0.6, w: 0.9, h: 0.9 }); S.pop("puff", tVanished + 6, 20, { x: 1.35, y: 0.4, z: -0.6, w: 1.0, h: 0.7 }); } },
        // 16 · So how do you make a mountain of paper move faster?: Sal at the foot of a paper mountain, crane up
        { set: "office", word: [9, "So"], trans: "whip", dir: 1, light: "office", cam: CAM.keys([[0, { p: [0.6, 1.3, 2.8], t: [-0.6, 1.4, -1.2], fov: 42 }], [1, { p: [0.8, 2.4, 3.0], t: [-0.6, 2.2, -1.6], fov: 42 }]]),
          act: (S, u, f) => { office(f, { h: 1.9, fly: true }); S.actor("sal", { x: 0.2, z: 0.2, expr: f > tFaster - 6 ? "pained" : "nervous", prop: "chin", look: -0.4 });
            S.pop("question", tFaster, 24, { x: 0.5, y: 2.2, z: 0.3, w: 0.4, h: 0.55 }); } },
        // 17 · You see, when you pay a friend by phone: whip to a 1968 living room, Sal on the line with Rosie
        { set: "home", word: [10, "You"], trans: "whip", dir: -1, light: "interior", cam: CAM.fit([-0.4, 1.4, -0.6], { w: 3.4, a0: -14, a1: -6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { home(f, { lift: true }); S.actor("sal", { x: -0.9, z: -1.0, expr: "grin", prop: "hold", look: 0.3 }); S.actor("rosie", { x: 0.8, z: -1.4, expr: "smile", prop: "chin", look: -0.3 });
            S.say("I'll pay you back!", tPay - 2, 40, { x: -0.6, y: 2.4, z: -1.0, w: 1.4, h: 0.44, tail: "left" }); } },
        // 18 · no cash flies anywhere: twenty-dollar bills float across, then a big NOPE stamp
        { set: "home", word: [10, "no"], lead: 2, light: "interior", coc: 10, cam: CAM.fit([0.4, 1.6, -0.6], { w: 2.6, a0: 8, a1: 2, elev: 3, push: 0.1 }),
          act: (S, u, f) => { const b = E.prog(f, tNo - 4, tAnywhere + 2); home(f, { lift: true, bills: f < tAnywhere + 4 ? b : undefined });
            S.pop("impact", tAnywhere + 2, 24, { x: 0.5, y: 1.7, z: -0.5, w: 1.0, h: 0.5, text: "NO CASH" }); } },
        // 19 · The bank just changes two numbers: insert on the ledger, the two numbers flip
        { set: "home", word: [10, "The"], trans: "dissolve", light: "interior", steady: true, coc: 12, cam: CAM.fit([0.9, 1.4, -1.0], { w: 1.9, a0: -3, a1: 3, elev: 2, push: 0.08 }),
          act: (S, u, f) => { const done = f >= tChanges + 6; home(f, { ledger: [["SAL", done ? "$100" : "$120", done], ["ROSIE", done ? "$60" : "$40"]] });
            S.pop("ring", tChanges + 6, 14, { x: 1.4, y: 1.55, z: -0.95, w: 0.4, h: 0.3 }); S.pop("ring", tNumbers, 14, { x: 1.4, y: 1.35, z: -0.95, w: 0.4, h: 0.3 }); } },
        // 20 · So Wall Street stopped moving the paper: back on the street, Sal sits on a bench, shoes off, relief
        { set: "street", word: [11, "So"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([-3.2, 1.2, 0.6], { w: 2.8, a0: 30, a1: 22, elev: 5, push: 0.1 }),
          act: (S, u, f) => { street(f, { shut: 1, shoes: [-2.9, 1.3] }); S.actor("sal", { x: -3.55, y: 0.45, z: 0.6, mode: "sit", expr: f > tStopped ? "relief_open" : "dazed", look: 0.4 });
            S.pop("label", tStopped - 2, 40, { x: -3.2, y: 2.1, z: 0.8, w: 1.7, h: 0.36, text: "STOP MOVING IT", bg: GREEN, col: CREAM, hold: true }); } },
        // 21 · The certificates went into one vault: push-through into the steel vault, boxes of certificates sail in
        { set: "vault", word: [12, "certificates"], trans: "zoom", light: "cold", cam: CAM.fit([0, 1.8, -2.2], { w: 5.4, a0: -8, a1: 2, elev: 6, push: 0.12 }),
          act: (S, u, f) => { vault(f, { open: 1, boxes: E.prog(f, tCerts, tVault + 20) }); S.actor("guard", { x: -2.2, z: -1.2, expr: "stern", prop: "point", look: 0.4 });
            S.pop("label", tVault - 2, 40, { x: 0.0, y: 3.6, z: -3.4, w: 1.2, h: 0.4, text: "VAULT", bg: GOLD, col: INK, hold: true }); } },
        // 22 · and only the bookkeeping moved: the vault door swings shut, the BOOK-ENTRY ledger fills with entries
        { set: "vault", word: [12, "only"], lead: 2, light: "cold", cam: CAM.fit([-1.6, 1.7, -1.6], { w: 2.8, a0: 10, a1: 4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const n = Math.floor(E.clamp(E.prog(f, tOnly, tMoved + 6)) * 3.99);
            vault(f, { open: 1 - E.easeIn(E.prog(f, tOnly - 2, tOnly + 18)), rows: [["SAL → ROSIE", "100 SH"], ["HALE → DUNN", "500 SH"], ["PIKE → VOSS", "200 SH"]].slice(0, n) });
            S.kick(tOnly + 18, 0.08); S.pop("label", tMoved - 6, 30, { x: -2.0, y: 2.6, z: -1.9, w: 1.6, h: 0.36, text: "BOOK-ENTRY", bg: BLUE, col: CREAM, hold: true }); } },
        // 23 · Today, the company's own records: dissolve to the shareholder register, Sal (today) leans in with a magnifier
        { set: "vault", word: [13, "Today,"], trans: "dissolve", light: "interior", cam: CAM.fit([1.6, 1.4, 0.6], { w: 2.4, a0: -16, a1: -8, elev: 8, push: 0.1 }),
          act: (S, u, f) => { vault(f, { open: 0, name: f >= tSomeone ? "?" : undefined }); S.actor("sal", { x: 0.9, z: 0.8, expr: f > tSomeone ? "shock" : "neutral", prop: f > tSomeone ? "fists" : "point", look: 0.5 });
            S.pop("label", tToday - 2, 44, { x: 0.9, y: 2.3, z: 0.8, w: 1.0, h: 0.34, text: "TODAY", bg: GOLD, col: INK, hold: true }); S.pop("question", tName - 2, 22, { x: 2.0, y: 2.1, z: 0.3, w: 0.35, h: 0.5 }); } },
        // 24 · your shares under someone else's name: insert on the register's empty owner line
        { set: "vault", word: [13, "someone"], lead: 2, light: "interior", steady: true, coc: 12, cam: CAM.fit([1.8, 1.32, 0.3], { w: 1.5, a0: 0, a1: 2, elev: 30, push: 0.1 }),
          act: (S, u, f) => { vault(f, { open: 0, name: f >= tName - 2 ? "NOT YOU" : "YOU?" }); S.pop("exclaim", tName, 18, { x: 2.4, y: 1.8, z: 0.4, w: 0.25, h: 0.4 }); } },
        // 25 · A name called Cede and Company: smash, the stamp slams CEDE & CO. on the register, Sal falls flat
        { set: "vault", word: [14, "A"], trans: "smash", light: "interior", cam: CAM.fit([1.4, 1.3, 0.6], { w: 2.8, a0: -10, a1: -4, elev: 14, push: 0.12 }),
          act: (S, u, f) => { const hit = f >= tCompany; vault(f, { open: 0, name: hit ? "CEDE & CO." : f >= tCalled ? "C . . ." : "", stamp: hit });
            S.actor("sal", hit ? { x: 0.7, z: 1.0, mode: "fall", expr: "dazed", look: 0 } : { x: 0.8, z: 0.9, expr: "nervous", prop: "fists", look: 0.5 });
            S.kick(tCompany, 0.22); S.pop("impact", tCompany, 30, { x: 1.5, y: 2.2, z: 0.6, w: 1.0, h: 0.45, text: "STAMP!" }); S.pop("stars", tCompany + 2, 22, { x: 0.7, y: 0.6, z: 1.1, w: 0.9, h: 0.5 }); } },
        // 26 · Follow…: calm golden street, Sal low in frame, smiling and pointing up at the card
        { set: "street", word: [15, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.0, 1.75, 1.0], { w: 2.6, a0: -6, a1: -8, elev: 2, push: 0.03 }),
          act: (S, u, f) => { street(f, { shut: 1 }); S.actor("sal", { x: 0.0, z: 1.1, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
