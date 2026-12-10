// "The People Who Stayed Got the Boat" — Henry Singleton's Teledyne and its buybacks, 1960-1984.
// Documented: Singleton (1939 Putnam mathematics competition winner) co-founded Teledyne in California in 1960 (Wikipedia;
// encyclopedia.com; Time 1967; GuruFocus); in the 1960s its highly valued stock was the currency for more than a hundred
// acquisitions (Fortune 1985 via fortune.com; Novel Investor; GuruFocus; Wikipedia); the price collapsed in the early 1970s
// (Wikipedia: about $40 to under $8; Novel Investor; Fortune); from 1972 to 1984 Teledyne made eight tender offers for its
// own shares (Novel Investor; GuruFocus) and by 1984 had bought back more than 85% of them (Fortune; Novel Investor;
// GuruFocus ~90%); holders from the first buyback gained about 3,000% (Fortune; Novel Investor; Wikipedia).
// Invented for illustration: Dot the shareholder, the brokers, the eight friends and their fishing boat, the TELEDYNE boat
// on the teal stage, every sign and set design. Time (1967) reports Singleton's chalk talks at an office blackboard.
// Worlds: a palm-lined 1960 California street with a low modern TELEDYNE building and a red car; Henry's office with a
// chalk blackboard; a California desert where factories pop out of the sand; a brick Wall Street with a quote board (sun,
// then storm); Dot's 1970s orange kitchen; a lake with a long fishing boat (analogy); and a teal metaphor stage where the
// company is a boat whose seats are shares.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#d8402e", GOLD = "#f2c14e", CREAM = "#f6f1e4", TEAL = "#1f5a6a", ORANGE = "#e07a32", GREEN = "#2f7a4a", CASH = "#6fae5e";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };
  const tx = (B, s, bg, fg, w, h) => B.textTex(s, bg, fg, 1024, Math.round((1024 * h) / w));
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };

  // chalk blackboard: q.mode "math" | "tally" (q.n marks, q.y year) | "cash" | "buy"
  const chalkPaint = (c, w, h, q) => { c.fillStyle = "#24402f"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#eef3e8"; c.strokeStyle = "#eef3e8";
    if (q.mode === "tally") { c.font = `bold ${Math.round(h * 0.16)}px Georgia, serif`; c.fillText("OFFERS: " + (q.y ?? "1972"), w / 2, h * 0.16);
      const n = q.n ?? 0; c.lineWidth = 14; c.lineCap = "round"; for (let i = 0; i < n; i++) { const x = w * (0.14 + i * 0.1); c.beginPath(); c.moveTo(x, h * 0.42); c.lineTo(x + 10, h * 0.78); c.stroke(); }
      c.font = `bold ${Math.round(h * 0.18)}px "Arial Black", sans-serif`; c.fillStyle = GOLD; if (n >= 8) c.fillText("8", w * 0.93, h * 0.6); return; }
    if (q.mode === "buy") { c.font = `bold ${Math.round(h * 0.2)}px "Arial Black", sans-serif`; c.fillText("WE BUY", w / 2, h * 0.32); c.fillStyle = GOLD; c.fillText("YOUR SHARES", w / 2, h * 0.62); c.font = `${Math.round(h * 0.1)}px Georgia, serif`; c.fillStyle = "#cfe0cc"; c.fillText("1972", w / 2, h * 0.86); return; }
    if (q.mode === "cash") { c.font = `bold ${Math.round(h * 0.26)}px "Arial Black", sans-serif`; c.fillText("STOCK = $", w / 2, h * 0.5); return; }
    c.font = `italic ${Math.round(h * 0.13)}px Georgia, serif`; ["∫ x² dx = x³/3", "a² + b² = c²", "Σ 1/2ⁿ = 1", "e^iπ + 1 = 0"].forEach((s, i) => c.fillText(s, w * (i % 2 ? 0.66 : 0.34), h * (0.2 + i * 0.2)));
  };
  // quote board on Wall Street
  const quotePaint = (c, w, h, q) => { c.fillStyle = "#1a1d22"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#f4f0e2"; c.font = `bold ${Math.round(h * 0.15)}px Georgia, serif`; c.fillText("TELEDYNE", w / 2, h * 0.17);
    c.fillStyle = q.down ? "#ff6a5a" : "#7ae08a"; c.font = `bold ${Math.round(h * 0.46)}px "Arial Black", sans-serif`; c.fillText(q.p ?? "$40", w / 2, h * 0.58);
    c.fillStyle = "#cfd2c8"; c.font = `${Math.round(h * 0.1)}px Georgia, serif`; c.fillText(q.d ?? "1960s", w / 2, h * 0.88); };
  // gain board (+3,000%)
  const gainPaint = (c, w, h, q) => { c.fillStyle = "#15302a"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#cfe0cc"; c.font = `bold ${Math.round(h * 0.13)}px Georgia, serif`; c.fillText("SINCE THE FIRST OFFER", w / 2, h * 0.17);
    c.fillStyle = GOLD; c.font = `bold ${Math.round(h * 0.4)}px "Arial Black", sans-serif`; c.fillText("+" + (q.v ?? 0).toLocaleString("en-US") + "%", w / 2, h * 0.6); };
  // fish-split tag in the analogy
  const splitPaint = (c, w, h, q) => { c.fillStyle = CREAM; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.55)}px "Arial Black", sans-serif`; c.fillText(q.t ?? "÷ 8", w / 2, h * 0.55); };

  // a long boat: hull + q seats in a row on top. returns {g, seats}
  const boat = (B, x, y, z, o = {}) => { const g = B.dyn(B.grp(x, y, z, o.ry ?? 0, o.s ?? 1)); const L = o.len ?? 5, col = o.col ?? "planks:#8a5a34";
    const hh = o.h ?? 0.62; B.box(L, hh, 1.5, col, 0, 0, 0, { in: g }); B.box(L + 0.1, 0.1, 1.6, o.trim ?? "#f4efe2", 0, hh, 0, { in: g });
    const bow = B.cone(0.75, 1.1, col, L / 2 + 0.45, 0.31, 0, { in: g, seg: 4 }); bow.rotation.z = -Math.PI / 2; bow.position.set(L / 2 + 0.5, hh * 0.58, 0);
    if (o.name) B.plate(Math.min(2.4, L * 0.5), 0.36, tx(B, o.name, o.nameBg ?? CREAM, INK, Math.min(2.4, L * 0.5), 0.36), 0, hh * 0.53, 0.77, { in: g, d: 0.01 });
    const seats = []; const n = o.seats ?? 0, cols = o.seatCols ?? [RED, GOLD, "#3f8fe0", GREEN, ORANGE];
    for (let i = 0; i < n; i++) { const sx = -L / 2 + 0.45 + (i * (L - 0.9)) / Math.max(1, n - 1); seats.push(B.dyn(B.box(0.32, 0.3, 0.9, cols[i % cols.length], sx, hh + 0.06, 0, { in: g }))); }
    if (o.mast) { B.cyl(0.05, 0.05, 2.6, "#5a3a24", -L * 0.15, 0.6, 0, { in: g }); B.plate(1.2, 0.5, tx(B, o.flag ?? "", RED, CREAM, 1.2, 0.5), -L * 0.15 + 0.62, 2.8, 0, { in: g, d: 0.01 }); }
    return { g, seats }; };
  const water = (B, x, z, w, d, y = 0.03) => { const m = new B.THREE.Mesh(new B.THREE.PlaneGeometry(w, d), B.mat("water")); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; B.G.add(m); return m; };
  // a little factory: box + sawtooth roof + chimney
  const factory = (B, x, z, s, col) => { const g = B.dyn(B.grp(x, 0, z, 0, s)); B.box(1.6, 0.9, 1.0, col, 0, 0, 0, { in: g });
    for (const rx of [-0.5, 0, 0.5]) { const r = B.cone(0.32, 0.4, "#5a5e66", rx, 0.9, 0, { in: g, seg: 3 }); r.rotation.y = Math.PI / 2; }
    B.cyl(0.09, 0.11, 0.9, "#8a3a2a", 0.6, 0.9, -0.2, { in: g }); B.plate(0.8, 0.28, B.P.windowTex(true), 0, 0.45, 0.51, { in: g, d: 0.01 }); return g; };

  return {
    cast: {
      henry: { jacket: "#4a5466", pants: "#3a4250", boots: "#1a1a1e", hat: "hair", hair: "#2f2a26", skin: "#f0c8a4", buttons: "#c9ccd2", pins: true },
      dot: { jacket: "#e07a32", pants: "#5a3a2a", boots: "#3a2418", hat: "hair", hair: "#8a4a2a", dress: "#e07a32", skin: "#f2cdb0" },
      brok1: { jacket: "#2a3a5a", pants: "#2a2d38", boots: "#111111", hat: "hair", hair: "#c8a060", skin: "#f0c8a8", buttons: "#c9ccd2" },
      brok2: { jacket: "#5a3a2a", pants: "#3a3a30", boots: "#1a1a1a", hat: "hair", hair: "#1a1a1a", skin: "#c88a5a", moustache: "#1a1a1a" },
      f1: { jacket: "#3f8fe0", pants: "#3a3a40", boots: "#2a2a2a", hat: "cap", cap: RED, capColor: RED, skin: "#f0c8a8" },
      f2: { jacket: "#2f8a5a", pants: "#4a4030", boots: "#2a1e16", hat: "beanie", cap: GOLD, capColor: GOLD, skin: "#d8a070" },
      f3: { jacket: "#a84a8a", pants: "#3b3f52", boots: "#2a2a2a", hat: "hair", hair: "#e8c060", dress: "#a84a8a", skin: "#f5d0b0" },
      f4: { jacket: "#c8a030", pants: "#3a3a40", boots: "#2a2a2a", hat: "cowboy", cap: "#7a5232", skin: "#e8b890", moustache: "#5a3a24" },
      f5: { jacket: "#e2453c", pants: "#2a3a5a", boots: "#2a2a2a", hat: "hair", hair: "#3a2a1e", skin: "#8a5a3a" },
      f6: { jacket: "#5a6a8a", pants: "#4a3a2a", boots: "#2a2a2a", hat: "cap", cap: "#3a6a4a", capColor: "#3a6a4a", skin: "#f0c8a8", moustache: "#8a5a34" },
      f7: { jacket: "#8ac0d8", pants: "#3a3a40", boots: "#2a2a2a", hat: "hair", hair: "#1a1a1a", dress: "#8ac0d8", skin: "#e8c0a0" },
    },
    sets: {
      // palm-lined California street, 1960: low modern building with the TELEDYNE sign at the end
      ca: (B) => {
        B.set.street({ style: ["modern", "shop"], seed: 60, length: 60, end: false });
        for (let i = 0; i < 7; i++) for (const sx of [-6.3, 6.3]) B.prop.tree({ kind: "palm", x: sx, z: 12 - i * 7 });
        B.box(14, 3.0, 4, "concrete:#f4efe2", 0, 0, -32); B.box(14.4, 0.3, 4.4, "#2a2d36", 0, 3.0, -32);
        for (const wx of [-5, -2.5, 2.5, 5]) B.plate(1.8, 1.4, B.P.windowTex(true), wx, 1.5, -29.98, { d: 0.03 });
        B.prop.door({ x: 0, z: -29.94, w: 1.4, h: 2.3, col: "#2a6a8a" });
        H.sign = B.dyn(B.plate(6.0, 1.0, tx(B, "TELEDYNE", INK, GOLD, 6.0, 1.0), 0, 3.9, -30.2, { d: 0.12, edge: GOLD }));
        const car = B.prop.car({ x: 0, z: 0, ry: Math.PI / 2, col: RED }); H.car = car; H.carG = car.body.parent;
        B.lamp(0, 6, -26, "#fff6e0", 1.0, 16);
      },
      // Henry's office: chalk blackboard, desk, window
      office: (B) => {
        B.set.room({ style: "office", wall: "plaster:#e6dcc0", floor: "carpet:#5a6a7a", w: 9, d: 7, h: 3.8, door: false, windows: [3.2] });
        H.chalk = live(B, 3.6, 1.8, -0.6, 2.1, -3.42, chalkPaint, { frame: "#7a5232", init: { mode: "math" } });
        B.prop.desk({ x: 2.0, z: -1.7, w: 1.6 }); B.prop.lamp({ kind: "desk", x: 2.5, y: 0.81, z: -1.9, intensity: 3 }); B.prop.phone({ x: 1.5, y: 0.81, z: -1.8 });
        H.stack = B.dyn(B.grp(1.9, 0.81, -1.55, 0, 1)); H.sheets = []; for (let i = 0; i < 14; i++) H.sheets.push(hide(B.dyn(B.box(0.5, 0.035, 0.34, i % 2 ? "#eef3e2" : "#e4ecd6", (i % 3 - 1) * 0.01, i * 0.04, 0, { in: H.stack }))));
        H.bin = hide(B.dyn(B.grp(-2.6, 0, -1.8, 0, 1))); B.cyl(0.55, 0.45, 1.0, "metal:#5a5e66", 0, 0, 0, { in: H.bin, seg: 18 }); B.ball(0.55, "#eef3e2", 0, 1.0, 0, { in: H.bin, sy: 0.6 });
        B.plate(1.2, 0.34, tx(B, "BOUGHT BACK", RED, CREAM, 1.2, 0.34), 0, 0.5, 0.56, { in: H.bin, d: 0.01 });
        for (const lx of [-1.5, 1.8]) B.prop.lamp({ kind: "hang", x: lx, y: 3.8, z: -1.4, cord: 1.0, col: "#e8c24a", intensity: 3, dist: 10 });
        B.lamp(0, 3, 2.5, "#fff0d8", 1.3, 10);
      },
      // California desert: factories pop out of the sand
      land: (B) => {
        B.set.landscape({ kind: "desert", seed: 61, clear: 16, count: 18 });
        for (const [px, pz] of [[-5, -4], [5.4, -5], [-6.5, -12]]) B.prop.tree({ kind: "palm", x: px, z: pz });
        H.facts = []; const cols = ["brick:#a5503a", "concrete:#c8c2b8", "planks:#9a6a3a", "brick:#8a4a3a", "concrete:#b8c8d0"];
        for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) H.facts.push(factory(B, -5 + i * 2.0 + (r % 2) * 0.9, -6 - r * 2.4, 0.9, cols[(i + r) % 5]));
      },
      // brick Wall Street with the quote board
      wall: (B) => {
        B.set.street({ style: ["brick", "victorian"], seed: 29, signs: ["WALL ST", "BROKERS", "", "BANK"], ground: "cobble", length: 50 });
        B.cyl(0.08, 0.08, 2.6, "#2a2a2e", 0, 0, -3.2); H.quote = live(B, 2.6, 1.5, 0, 3.2, -3.2, quotePaint, { frame: "#2a2a2e", init: { p: "$40" } });
        B.prop.lampPost({ x: -3.6, z: -1.0 }); B.prop.lampPost({ x: 3.6, z: -5.0 });
      },
      // Dot's 1970s kitchen
      home: (B) => {
        B.set.room({ style: "kitchen", wall: "wallpaper:#c8743a", floor: "tiles:#f4efe2:#8a5a34", w: 8, d: 6.5, h: 3.5, door: false, windows: [-2.4] });
        B.prop.table({ x: 0, z: -1.6, w: 1.6, d: 0.9, col: "#e8c24a" }); B.prop.chair({ x: -1.0, z: -1.6, ry: Math.PI / 2, col: ORANGE });
        B.box(2.4, 0.95, 0.6, "#5a8a5a", 2.4, 0, -2.9); B.box(2.5, 0.06, 0.66, "#f4efe2", 2.4, 0.95, -2.9); B.prop.plant({ x: -3.2, z: -2.6 });
        B.cyl(0.08, 0.1, 0.22, "#c84a3a", 0.4, 0.78, -1.5); H.letter = B.dyn(B.plate(0.4, 0.28, tx(B, "WE BUY YOUR SHARES", CREAM, INK, 0.4, 0.28), -0.2, 0.8, -1.4, { d: 0.005, rx: -Math.PI / 2 }));
        B.prop.lamp({ kind: "hang", x: 0, y: 3.5, z: -1.6, cord: 1.0, col: ORANGE, intensity: 3, dist: 9 });
        B.lamp(0, 3, 2.5, "#fff0d8", 1.3, 10);
      },
      // a lake with a long fishing boat (analogy)
      lake: (B) => {
        B.set.landscape({ kind: "meadow", seed: 8, clear: 30, count: 10, hills: true });
        water(B, 0, -58, 220, 112);
        const b = boat(B, 0, 0, -4.4, { len: 5.6, h: 0.38, col: "planks:#3f8fe0", trim: CREAM, seats: 0 }); H.lboat = b.g;
        H.crate = B.dyn(B.grp(1.4, 0, -0.9, 0, 1)); B.box(1.0, 0.45, 0.6, "planks:#a87a4a", 0, 0, 0, { in: H.crate }); for (let i = 0; i < 5; i++) B.ball(0.12, i % 2 ? "#8ab8d0" : "#a8c8d8", -0.36 + i * 0.18, 0.5, 0, { in: H.crate, sy: 0.6 });
        H.split = live(B, 0.7, 0.34, 1.4, 0.75, -0.55, splitPaint, { frame: INK, init: { t: "÷ 8" } });
        B.box(6, 0.2, 2.2, "sand:#e2c48f", 0, -0.1, -1.2, { cast: false });
      },
      // teal metaphor stage: the company is a boat, its seats are the shares
      stage: (B) => {
        B.set.stage({ floor: "#8ec0b8", back: TEAL });
        water(B, 0, -1.2, 9, 3.4, 0.02);
        const b = boat(B, 0.2, 0.05, -1.2, { len: 4.8, col: "planks:#b8402e", trim: GOLD, seats: 10, name: "TELEDYNE", mast: true, flag: "1972", seatCols: [GOLD, "#3f8fe0", GREEN, ORANGE, "#a84a8a"] });
        H.sboat = b.g; H.seats = b.seats;
        H.coins = B.prop.coinStack({ x: 1.9, y: 0.72, z: -0.9, r: 0.16, n: 12 }).coins;
        H.net = hide(B.dyn(B.grp(0.9, 0.7, -1.2, 0, 1))); B.ball(0.65, "#f2c14e", 0, 0.3, 0, { in: H.net, sy: 0.6 }); for (let i = 0; i < 6; i++) B.ball(0.16, i % 2 ? "#f8d870" : "#e8a83a", Math.cos(i) * 0.5, 0.55 + (i % 3) * 0.1, Math.sin(i) * 0.4, { in: H.net, sy: 0.6 });
        H.bags = [0, 1, 2].map((i) => hide(B.dyn(B.grp(-3.2 + i * 0.75, 0, 0.3, 0, 1)))); H.bags.forEach((g) => B.prop.moneyBag({ in: g, size: 0.6 }));
        B.prop.pedestal({ x: -2.6, z: 0.2, r: 1.3, h: 0.15, col: "#f4efe2" });
        B.lamp(0, 7, 3, "#fff0d8", 1.6, 16);
      },
    },
    shots: (() => {
      const tOne = W(0, "One"), tBoss = W(0, "boss"), tRich = W(0, "rich"), tCut = W(0, "cutting"), tFewer0 = W(0, "fewer"), tPieces = W(0, "pieces."),
        tCal = W(1, "California,"), tSixty = W(1, "sixty."), tHenry1 = W(1, "Henry"), tMath = W(1, "math"), tChamp = W(1, "champion,"), tStarts = W(1, "starts"), tTele = W(1, "Teledyne."),
        tWall = W(2, "Wall"), tAdores = W(2, "adores"), tStock = W(2, "stock,"), tSo = W(2, "so"), tSpends = W(2, "spends"), tCash2 = W(2, "cash."),
        tHe3 = W(3, "He"), tHundred = W(3, "hundred"), tComp = W(3, "companies"), tBrand = W(3, "brand"), tNew = W(3, "new"), tShares3 = W(3, "shares."),
        tThen = W(4, "Then"), tSev = W(4, "seventies"), tPrice = W(4, "price"), tCrash = W(4, "crashes."),
        tHenry5 = W(5, "Henry"), tStrange = W(5, "strange."), tHe5 = W(5, "He"), tOffers = W(5, "offers"), tBuy5 = W(5, "buy"), tBack = W(5, "back."),
        tEight = W(6, "Eight"), tTwelve = W(6, "twelve"), tYears = W(6, "years."),
        tHow = W(7, "How"), tRicher = W(7, "richer?"),
        tYou = W(8, "You"), tEight8 = W(8, "eight"), tFriends = W(8, "friends"), tFishing = W(8, "fishing"), tBoat8 = W(8, "boat."),
        tThree = W(9, "Three"), tSell = W(9, "sell"), tOut = W(9, "out."), tSame = W(9, "Same"), tFish = W(9, "fish,"), tFewer9 = W(9, "fewer"), tSplits = W(9, "splits."),
        tEvery = W(10, "Every"), tShare10 = W(10, "share"), tBought = W(10, "bought"), tYours = W(10, "yours"), tProfit = W(10, "profit."),
        tBy = W(11, "By"), tEighty = W(11, "eighty-four,"), tFour = W(11, "four"), tFive = W(11, "five"), tGone = W(11, "gone."),
        tHolders = W(12, "Holders"), tFirst = W(12, "first"), tThreeK = W(12, "three"), tPercent = W(12, "percent."),
        tThe13 = W(13, "The"), tSold = W(13, "sold"), tSeats = W(13, "seats"), tCash13 = W(13, "cash."), tThe13b = W(13, "The", 1), tStayed = W(13, "stayed"), tBoat13 = W(13, "boat."),
        tFollow = W(14, "Follow");

      const carZ = (f) => E.lerp(10, -22, E.ss(E.prog(f, 0, 48))); // the red car drives up the palm street and stops
      const caBase = (f, o = {}) => { H.carG.position.set(o.carX ?? 0, 0, o.carZ ?? carZ(f)); H.car.wheels.forEach((w) => (w.rotation.y = 0)); };
      const seatsShown = (n) => H.seats.forEach((s, i) => (s.visible = i < n));
      const stageBase = () => { H.net.visible = false; H.bags.forEach((b) => (b.visible = false)); H.coins.forEach((c, i) => (c.visible = i < 3)); };
      const sheets = (n) => H.sheets.forEach((s, i) => (s.visible = i < n));
      const friends = ["dot", "f1", "f2", "f3", "f4", "f5", "f6", "f7"];
      const crew = (S, o = {}) => friends.forEach((id, i) => { if ((o.skip ?? []).includes(i)) return; S.actor(id, { x: -2.45 + i * 0.7, y: 0.42, z: -4.3, mode: "sit", scale: 0.8, expr: (o.expr ?? [])[i] ?? (i % 3 ? "smile" : "grin"), look: (i - 3.5) * -0.1 }); });

      return [
        // 0 · frame 0: a red car zooms up the palm-lined street toward the TELEDYNE building; camera rides ahead of it; Henry hops out — ONE BOSS
        { set: "ca", f: 0, light: "desert", steady: true,
          cam: (u, lf, f) => { const z = carZ(f), k = E.ss(E.prog(f, 44, 74)); return { p: [E.lerp(2.6, 3.4, k), E.lerp(1.4, 2.0, k), z - E.lerp(6.5, 5.2, k)], t: [E.lerp(0, 0.6, k), E.lerp(0.9, 1.45, k), z], fov: 46, roll: 0 }; },
          act: (S, u, f) => { const z = carZ(f); H.carG.position.set(0, 0, z); H.car.wheels.forEach((w) => (w.rotation.y = -f * 0.5 * (1 - E.prog(f, 40, 48))));
            if (f < 44) S.fx("speed", { x: 0, y: 0.8, z: z + 2.2, w: 1.4, h: 0.5 }); S.pop("puff", 46, 14, { x: 0, y: 0.3, z: z - 1.6, w: 1.4, h: 0.5 });
            if (f >= 50) S.actor("henry", { x: 1.6, z: z - 0.2, expr: "grin", look: 0.4, prop: "point" });
            S.pop("label", tBoss - 2, 46, { x: 0.3, y: 2.1, z: z - 0.4, w: 1.2, h: 0.34, text: "ONE BOSS", bg: INK, col: GOLD, hold: true });
            S.pop("coin", tRich - 2, 16, { x: 2.3, y: 1.9, z: z - 0.2, w: 0.4, h: 0.4 }); } },
        // 1 · by cutting his company into fewer pieces: whip to the teal stage; the TELEDYNE boat's seats pop away one by one; FEWER PIECES
        { set: "stage", word: [0, "cutting"], trans: "whip", dir: 1, light: K.backdrop(TEAL), cam: CAM.fit([-0.6, 1.2, -0.6], { w: 4.2, a0: 10, a1: 2, e0: 12, e1: 8, push: 0.08 }),
          act: (S, u, f) => { stageBase(); const n = 10 - Math.floor(6 * E.prog(f, tCut + 6, tPieces + 6)); seatsShown(n);
            if (f > tCut + 6 && f < tPieces + 8 && (f - tCut) % 8 === 0) S.pop("puff", f, 10, { x: -2.0 + (10 - n) * 0.45, y: 1.0, z: -1.2, w: 0.5, h: 0.4 });
            S.actor("henry", { x: -1.4, z: 0.2, expr: "grin", prop: "hold", look: 0.4 });
            S.pop("label", tFewer0 - 2, 40, { x: -0.3, y: 2.55, z: -0.6, w: 1.9, h: 0.38, text: "FEWER PIECES", bg: GOLD, col: INK, hold: true }); S.kick(tPieces, 0.08); } },
        // 2 · California, nineteen sixty: whip to the sunny street wide, palms; CALIFORNIA · 1960
        { set: "ca", word: [1, "California,"], trans: "whip", dir: -1, light: "desert", cam: CAM.fit([0, 2.4, -26], { w: 9.0, a0: -8, a1: 2, e0: 6, e1: 4, push: 0.06 }),
          act: (S, u, f) => { caBase(f, { carZ: -22, carX: -2.2 });
            S.pop("label", tCal - 2, 50, { x: 0, y: 5.6, z: -29.5, w: 3.4, h: 0.6, text: "CALIFORNIA", bg: CREAM, col: INK, hold: true }); S.pop("label", tSixty - 4, 30, { x: 0, y: 4.9, z: -29.4, w: 1.6, h: 0.5, text: "1960", bg: GOLD, col: INK, hold: true }); } },
        // 3 · Henry Singleton: Henry walks from the car to the door
        { set: "ca", word: [1, "Henry"], light: "desert", cam: CAM.fit([0.6, 1.5, -28.4], { w: 3.0, a0: 14, a1: 6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { caBase(f, { carZ: -22, carX: -2.2 }); const k = E.ss(E.prog(f, tHenry1, tMath)); S.actor("henry", { x: E.lerp(1.4, 0.5, k), z: E.lerp(-27.2, -28.6, k), mode: k < 1 ? "stroll" : "stand", phase: f * 0.06, expr: "smile", look: 0.2 });
            S.pop("label", tHenry1 + 4, 30, { x: 0.9, y: 2.55, z: -28.0, w: 1.9, h: 0.32, text: "HENRY SINGLETON", bg: INK, col: CREAM, hold: true }); } },
        // 4 · a math champion: dissolve to his office, the chalk board full of equations; MATH CHAMPION
        { set: "office", word: [1, "math"], trans: "dissolve", light: "office", cam: CAM.fit([-0.6, 1.8, -2.6], { w: 3.4, a0: -12, a1: -4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.chalk.draw({ mode: "math" }); sheets(0); S.actor("henry", { x: 0.7, z: -2.6, expr: "grin", prop: "point", look: -0.5 });
            S.pop("bulb", tMath, 26, { x: 0.7, y: 2.4, z: -2.5, w: 0.3, h: 0.4 }); S.pop("label", tChamp - 2, 30, { x: -0.6, y: 3.25, z: -3.2, w: 2.0, h: 0.36, text: "MATH CHAMPION", bg: GOLD, col: INK, hold: true }); } },
        // 5 · starts Teledyne: low angle on the building, the TELEDYNE sign drops into place with sparks
        { set: "ca", word: [1, "starts"], light: "desert", cam: CAM.fit([0, 3.4, -30], { w: 7.0, a0: 6, a1: -2, e0: -10, e1: -6, push: 0.08 }),
          act: (S, u, f) => { caBase(f, { carZ: -22, carX: -2.2 }); const k = E.prog(f, tStarts, tTele); H.sign.position.y = 3.9 + 3 * (1 - k * k);
            S.actor("henry", { x: 0.5, z: -28.6, expr: f > tTele ? "laugh" : "smile", prop: "up", look: 0 });
            S.kick(tTele, 0.14); S.pop("sparks", tTele, 18, { x: 0, y: 3.7, z: -29.6, w: 4.0, h: 0.8 }); } },
        // 6 · Wall Street adores his stock: whip to brick Wall Street, brokers in love with the quote board; "Love it!"
        { set: "wall", word: [2, "Wall"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0, 2.3, -3.0], { w: 3.8, a0: -10, a1: -3, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.quote.draw({ p: "$" + Math.round(E.lerp(15, 65, E.ss(E.prog(f, tWall, tStock + 6)))), d: "1960s" });
            S.actor("brok1", { x: -1.0, z: -2.4, expr: "laugh", look: 0.3 }); S.actor("brok2", { x: 1.1, z: -2.5, expr: "grin", look: -0.3, prop: "up" });
            S.pop("heart", tAdores, 26, { x: -1.0, y: 2.3, z: -2.3, w: 0.4, h: 0.4 }); S.pop("heart", tAdores + 6, 24, { x: 1.1, y: 2.4, z: -2.4, w: 0.4, h: 0.4 });
            S.say("Love it!", tWall + 4, 34, { x: -0.6, y: AH + 0.75, z: -2.2, w: 0.85, h: 0.38, tail: "left" }); S.pop("arrow", tStock - 4, 24, { x: 1.6, y: 3.3, z: -3.0, w: 0.3, h: 0.5, dir: "up" }); } },
        // 7 · so Henry spends it like cash: office, Henry fans out share certificates like bills; STOCK = $
        { set: "office", word: [2, "so"], light: "office", cam: CAM.fit([0.4, 1.6, -2.0], { w: 2.6, a0: 12, a1: 4, elev: 5, push: 0.12 }),
          act: (S, u, f) => { H.chalk.draw({ mode: "cash" }); sheets(6); S.actor("henry", { x: 0.6, z: -2.2, expr: "grin", prop: "paper", look: 0.2 });
            for (let i = 0; i < 3; i++) S.pop("paper", tSpends + i * 6, 18, { x: 1.15 + i * 0.22, y: 1.0 + i * 0.12, z: -1.9, w: 0.42, h: 0.28, rise: 0.4 });
            S.pop("label", tCash2 - 2, 26, { x: 0.6, y: 2.55, z: -2.0, w: 1.4, h: 0.3, text: "LIKE CASH", bg: CASH, col: INK, hold: true }); } },
        // 8 · He buys over a hundred companies: whip to the California desert; factories pop out of the sand row by row; 100+
        { set: "land", word: [3, "He"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0.2, 1.3, -6.0], { w: 6.5, a0: -8, a1: 4, e0: 10, e1: 7, push: 0.06 }),
          act: (S, u, f) => { H.facts.forEach((g, i) => { const k = E.prog(f, tHe3 + 2 + i * 2.4, tHe3 + 8 + i * 2.4); g.scale.setScalar(0.9 * E.back(k)); g.visible = k > 0; });
            S.actor("henry", { x: 0.2, z: -3.2, expr: "laugh", prop: "paper", look: 0 });
            S.pop("label", tHundred - 2, 40, { x: 0.2, y: 2.75, z: -4.0, w: 1.4, h: 0.5, text: "100+", bg: GOLD, col: INK, hold: true }); S.kick(tComp, 0.06); } },
        // 9 · with brand new shares: insert on the desk, a stack of fresh certificates shoots up; NEW!
        { set: "office", word: [3, "brand"], light: "office", coc: 10, steady: true, cam: CAM.fit([1.9, 1.15, -1.55], { w: 1.4, a0: 10, a1: 4, e0: 22, e1: 18, push: 0.1 }),
          act: (S, u, f) => { H.chalk.draw({ mode: "cash" }); sheets(Math.round(14 * E.ss(E.prog(f, tBrand, tShares3 + 6))));
            S.pop("label", tNew - 2, 26, { x: 2.4, y: 1.75, z: -1.5, w: 0.7, h: 0.28, text: "NEW!", bg: RED, col: "#ffffff", hold: true }); S.pop("sparks", tShares3, 14, { x: 1.9, y: 1.5, z: -1.4, w: 0.8, h: 0.4 }); } },
        // 10 · Then the seventies hit, and the price crashes: time-jump flash to Wall Street in a storm; the board falls $40 -> $8; CRASH!
        { set: "wall", word: [4, "Then"], trans: "flash", light: "storm", cam: CAM.fit([0, 2.4, -3.0], { w: 3.6, a0: 8, a1: 2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { const k = E.prog(f, tPrice, tCrash + 4); H.quote.draw({ p: "$" + Math.round(E.lerp(40, 8, k * k)), d: "1970s", down: k > 0 ? 1 : 0 });
            S.actor("brok1", { x: -1.0, z: -2.4, expr: f > tCrash ? "shock" : "nervous", look: 0.3, prop: f > tCrash ? "fists" : null }); S.actor("brok2", { x: 1.1, z: -2.5, expr: f > tCrash ? "pained" : "nervous", look: -0.3 });
            S.pop("label", tSev - 2, 40, { x: 0, y: 4.35, z: -3.0, w: 1.5, h: 0.4, text: "1970s", bg: CREAM, col: INK, hold: true });
            S.pop("arrow", tPrice, 26, { x: 1.6, y: 3.2, z: -3.0, w: 0.3, h: 0.5, dir: "down" }); S.kick(tCrash + 4, 0.3); S.pop("impact", tCrash + 4, 22, { x: 0, y: 1.9, z: -2.2, w: 1.5, h: 0.46, text: "CRASH!" }); } },
        // 11 · Henry does something strange: office at lamp-light, Henry at the board, chin in hand; bulb
        { set: "office", word: [5, "Henry"], trans: "dissolve", light: "lamp", cam: CAM.fit([0.1, 1.7, -2.6], { w: 3.0, a0: 10, a1: 3, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.chalk.draw({ mode: f > tStrange ? "buy" : "math" }); sheets(0); S.actor("henry", { x: 0.9, z: -2.6, expr: f > tStrange ? "grin" : "neutral", prop: f > tStrange ? "point" : "chin", look: -0.4 });
            S.pop("bulb", tStrange - 2, 26, { x: 0.9, y: 2.4, z: -2.5, w: 0.32, h: 0.44 }); } },
        // 12 · He offers to buy your shares back: Dot's orange kitchen, a letter lands on her table; "He wants them back?"
        { set: "home", word: [5, "He"], light: "interior", cam: CAM.fit([-0.5, 1.3, -1.6], { w: 2.6, a0: -10, a1: -3, elev: 8, push: 0.12 }),
          act: (S, u, f) => { const k = E.prog(f, tHe5, tOffers + 4); H.letter.position.y = 0.8 + 1.4 * (1 - k * k); H.letter.rotation.z = 2 * (1 - k);
            S.actor("dot", { x: -0.9, z: -1.7, mode: "sit", expr: f > tBuy5 ? "shock" : "neutral", look: 0.4 });
            S.pop("puff", tOffers + 4, 10, { x: -0.2, y: 0.85, z: -1.4, w: 0.5, h: 0.2 });
            S.say("He wants them back?", tBuy5, 40, { x: -0.3, y: 1.95, z: -1.6, w: 1.2, h: 0.4, tail: "left" }); } },
        // 13 · Eight offers in twelve years: office, the board ticks eight chalk marks while the year runs 1972 -> 1984
        { set: "office", word: [6, "Eight"], light: "office", coc: 9, cam: CAM.fit([-0.6, 2.1, -3.2], { w: 3.0, a0: 6, a1: -2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, tEight, tYears + 6); H.chalk.draw({ mode: "tally", n: Math.min(8, Math.floor(1 + 8 * k)), y: String(Math.round(E.lerp(1972, 1984, k))) });
            S.pop("label", tTwelve - 2, 30, { x: -0.6, y: 0.85, z: -3.0, w: 1.6, h: 0.32, text: "1972 – 1984", bg: GOLD, col: INK, hold: true }); } },
        // 14 · How do fewer shares make you richer?: Dot at the table, letter in hand, puzzled; question mark
        { set: "home", word: [7, "How"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([-0.9, 1.35, -1.6], { w: 1.9, a0: 12, a1: 5, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.letter.position.y = 0.8; S.actor("dot", { x: -0.9, z: -1.7, mode: "sit", expr: "nervous", prop: "chin", look: 0.2, headTilt: 8 });
            S.pop("question", tFewer0 > 0 ? tHow + 6 : tHow, 50, { x: -0.4, y: 1.95, z: -1.6, w: 0.32, h: 0.46 }); } },
        // 15 · You see, picture eight friends sharing one fishing boat: whip to a sunny lake; eight friends in one long boat
        { set: "lake", word: [8, "You"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0, 1.2, -4.4], { w: 5.6, a0: -6, a1: 2, e0: 6, e1: 4, push: 0.06 }),
          act: (S, u, f) => { H.lboat.position.y = 0.04 * Math.sin(f * 0.12); crew(S, {}); H.split.draw({ t: "÷ 8" });
            S.pop("label", tEight8 - 2, 40, { x: 0, y: 2.4, z: -4.2, w: 1.9, h: 0.36, text: "8 FRIENDS", bg: CREAM, col: INK, hold: true });
            S.pop("label", tBoat8 - 4, 22, { x: 0, y: 0.32, z: -3.5, w: 1.3, h: 0.28, text: "ONE BOAT", bg: GOLD, col: INK, hold: true }); } },
        // 16 · Three sell out: three friends walk off along the shore with cash, waving; five stay; "Bye!"
        { set: "lake", word: [9, "Three"], light: "golden", cam: CAM.fit([-1.2, 1.1, -2.8], { w: 5.2, a0: 12, a1: 4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.lboat.position.y = 0.04 * Math.sin(f * 0.12); crew(S, { skip: [1, 2, 3] }); const k = E.ss(E.prog(f, tSell, tSame + 10));
            ["f1", "f2", "f3"].forEach((id, i) => S.actor(id, { x: E.lerp(-1.4 + i * 0.7, -4.6 + i * 0.7, k), z: -1.1, mode: k > 0 && k < 1 ? "stroll" : "stand", phase: f * 0.06 + i, expr: "grin", wave: 0.5 + 0.5 * Math.sin(f * 0.3 + i), prop: "wave", key: "w" + i }));
            S.say("Bye!", tOut, 26, { x: -2.6, y: AH + 0.5, z: -1.0, w: 0.6, h: 0.34, tail: "right" }); S.pop("dollar", tOut, 22, { x: -2.0, y: 1.3, z: -0.9, w: 0.35, h: 0.3 }); } },
        // 17 · same boat, same fish, fewer splits: insert on the fish crate, the tag flips ÷8 -> ÷5
        { set: "lake", word: [9, "fish,"], light: "golden", coc: 11, steady: true, cam: CAM.fit([1.4, 0.55, -0.7], { w: 1.4, a0: -8, a1: -2, e0: 18, e1: 14, push: 0.1 }),
          act: (S, u, f) => { H.split.draw({ t: f >= tFewer9 + 4 ? "÷ 5" : "÷ 8" }); S.pop("puff", tFewer9 + 4, 10, { x: 1.4, y: 0.75, z: -0.5, w: 0.6, h: 0.3 }); S.kick(tSplits, 0.06); S.pop("arrow", tSplits, 22, { x: 1.95, y: 0.9, z: -0.5, w: 0.18, h: 0.32, dir: "up" }); } },
        // 18 · Every share he bought made yours own more profit: PUSH THROUGH to the teal stage; Henry lifts seats off the TELEDYNE boat, Dot's coin stack grows
        { set: "stage", word: [10, "Every"], trans: "zoom", light: K.backdrop(TEAL), cam: CAM.fit([0.2, 1.2, -0.6], { w: 4.4, a0: -6, a1: 2, e0: 10, e1: 7, push: 0.08 }),
          act: (S, u, f) => { stageBase(); const k = E.prog(f, tShare10, tProfit); const n = 10 - Math.floor(6 * k); seatsShown(n); H.coins.forEach((c, i) => (c.visible = i < 3 + Math.floor(9 * E.prog(f, tYours - 6, tProfit + 4))));
            S.actor("henry", { x: -1.5, z: 0.2, expr: "grin", prop: "hold", look: 0.5 }); S.actor("dot", { x: 1.6, z: 0.15, expr: f > tProfit ? "laugh" : "smile", look: -0.3, prop: "point" });
            if (k > 0 && k < 1 && (f - tShare10) % 10 === 0) S.pop("puff", f, 10, { x: -2.0 + (10 - n) * 0.45, y: 1.0, z: -1.2, w: 0.5, h: 0.4 });
            S.pop("label", tProfit - 2, 26, { x: 1.3, y: 2.55, z: 0.1, w: 1.4, h: 0.32, text: "MORE PROFIT", bg: GOLD, col: INK, hold: true }); S.pop("coin", tProfit, 18, { x: 2.1, y: 1.3, z: -0.7, w: 0.4, h: 0.4 }); } },
        // 19 · By nineteen eighty-four: whip to the office, a giant BOUGHT BACK bin overflows with certificates; 1984
        { set: "office", word: [11, "By"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([-1.6, 1.5, -2.0], { w: 3.0, a0: -12, a1: -4, elev: 5, push: 0.1 }),
          act: (S, u, f) => { H.chalk.draw({ mode: "tally", n: 8, y: "1984" }); sheets(0); H.bin.visible = true; H.bin.scale.setScalar(E.back(E.prog(f, tBy, tBy + 10)));
            S.actor("henry", { x: -0.6, z: -2.2, expr: "grin", prop: "shrug", look: -0.4 });
            S.pop("paper", tEighty, 20, { x: -2.6, y: 1.9, z: -1.6, w: 0.4, h: 0.27, rise: -0.5 }); S.pop("label", tEighty - 2, 34, { x: -2.6, y: 1.95, z: -1.3, w: 0.9, h: 0.36, text: "1984", bg: GOLD, col: INK, hold: true }); } },
        // 20 · more than four in five shares are gone: stage wide, eight of the ten seats gone; 4 IN 5 GONE
        { set: "stage", word: [11, "four"], light: K.backdrop(TEAL), cam: CAM.fit([0.3, 1.2, -0.7], { w: 4.6, a0: 4, a1: -2, e0: 12, e1: 9, push: 0.06 }),
          act: (S, u, f) => { stageBase(); seatsShown(f < tGone ? 4 : 2); H.coins.forEach((c, i) => (c.visible = i < 12));
            S.actor("dot", { x: 1.6, z: 0.15, expr: "grin", look: -0.3 }); S.pop("puff", tGone, 12, { x: -0.6, y: 1.0, z: -1.2, w: 1.0, h: 0.5 });
            S.pop("label", tFour - 2, 50, { x: -0.5, y: 2.05, z: 0.5, w: 1.8, h: 0.4, text: "4 IN 5 GONE", bg: RED, col: CREAM, hold: true }); S.kick(tGone, 0.08); } },
        // 21 · Holders from the first offer: dissolve to Dot's kitchen at golden hour; she still holds her certificate (twist: music stops)
        { set: "home", word: [12, "Holders"], trans: "dissolve", light: "golden", cam: CAM.fit([-0.8, 1.4, -1.7], { w: 2.2, a0: -10, a1: -4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.letter.visible = false; S.actor("dot", { x: -0.9, z: -1.8, expr: "smile", prop: "paper", look: 0.1 });
            S.pop("label", tFirst - 2, 36, { x: -0.9, y: 2.4, z: -1.6, w: 1.6, h: 0.32, text: "KEPT SINCE 1972", bg: CREAM, col: INK, hold: true }); } },
        // 22 · are up about three thousand percent: insert on a gain board climbing to +3,000%; Dot's laugh
        { set: "home", word: [12, "three"], light: "golden", coc: 10, cam: CAM.fit([-0.6, 1.5, -1.6], { w: 2.2, a0: 8, a1: 2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.letter.visible = false; S.actor("dot", { x: -1.2, z: -1.9, expr: f > tPercent ? "laugh" : "shock", prop: "paper", look: 0.4 });
            const v = Math.round(E.ss(E.prog(f, tThreeK, tPercent + 2)) * 30) * 100; S.pop("label", tThreeK - 2, 54, { x: -0.5, y: 2.35, z: -1.5, w: 1.3, h: 0.44, text: "+" + v.toLocaleString("en-US") + "%", bg: GOLD, col: INK, hold: true, pop: false });
            S.pop("sparks", tPercent, 18, { x: -0.5, y: 2.75, z: -1.4, w: 1.6, h: 0.6 }); S.kick(tPercent, 0.14); } },
        // 23 · The people who sold him their seats got cash: whip to the stage; three sellers on the dock with money bags
        { set: "stage", word: [13, "The"], trans: "whip", dir: -1, light: K.backdrop(TEAL), cam: CAM.fit([-2.4, 1.3, -0.2], { w: 3.4, a0: -10, a1: -4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { stageBase(); seatsShown(2); H.bags.forEach((b, i) => { b.visible = f > tSeats + i * 3; b.scale.setScalar(E.back(E.prog(f, tSeats + i * 3, tSeats + i * 3 + 8))); });
            ["f1", "f2", "f3"].forEach((id, i) => S.actor(id, { x: -3.1 + i * 0.75, y: 0.15, z: -0.1, scale: 0.9, expr: f > tCash13 ? "grin" : "smile", look: 0.2, key: "s" + i }));
            S.pop("dollar", tCash13, 24, { x: -2.4, y: 2.2, z: 0.2, w: 0.5, h: 0.45 }); S.pop("label", tCash13 - 2, 30, { x: -2.4, y: 2.65, z: 0.1, w: 1.0, h: 0.34, text: "CASH", bg: CASH, col: INK, hold: true }); } },
        // 24 · The people who stayed got the boat.: Dot alone on deck; on "boat." a golden net of fish slams onto the deck; ALL YOURS!
        { set: "stage", word: [13, "The", 1], light: K.backdrop(TEAL), cam: CAM.fit([1.3, 1.4, -0.6], { w: 3.4, a0: 10, a1: 3, e0: 8, e1: 5, push: 0.1 }),
          act: (S, u, f) => { stageBase(); seatsShown(2); H.coins.forEach((c) => (c.visible = true)); const k = E.prog(f, tBoat13 - 10, tBoat13); H.net.visible = f > tBoat13 - 10; H.net.position.y = 0.7 + 4.0 * (1 - k * k);
            H.sboat.position.y = 0.05 - (f >= tBoat13 ? 0.08 * Math.exp(-(f - tBoat13) / 6) : 0);
            S.actor("dot", { x: 1.6, z: 0.15, expr: f > tBoat13 ? "laugh" : "smile", look: -0.3, prop: f > tBoat13 ? "fists" : null });
            S.kick(tBoat13, 0.34); S.pop("impact", tBoat13, 30, { x: 1.0, y: 2.75, z: -0.4, w: 1.7, h: 0.5, text: "ALL YOURS!" }); S.pop("burst", tBoat13, 16, { x: 1.6, y: 1.3, z: -0.8, w: 2.2, h: 1.1 });
            S.pop("confetti", tBoat13 + 2, 30, { x: 1.4, y: 2.2, z: -0.8, w: 2.6, h: 1.6 }); } },
        // 25 · Follow…: calm golden lake; Dot on the shore smiles and points up at the follow card, framed low
        { set: "lake", word: [14, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0, 2.75, -2.0], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.lboat.position.y = 0.04 * Math.sin(f * 0.1); H.split.p.visible = false; H.crate.visible = false; S.actor("dot", { x: 0, z: -1.6, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
