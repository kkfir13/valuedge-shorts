// "The Price of a Heat Wave" — the New York Stock Exchange seat: $625,000 in 1929, $17,000 in 1942.
// Documented (Time, Feb/Mar 1929; Davis, Neal & White, NBER w11556 "The Highest Price Ever"; Forbes 1999 "End of an Era";
// NYSE history page; Van Trump Report): a seat = NYSE membership (the term comes from the members' chairs of 1817); a record
// $625,000 in 1929; record volume days in 1928-29; February 1929 quarter-seat dividend to every member (1,100 -> 1,375 seats);
// the October 1929 crash; a seat sold for $17,000 in 1942. Invented for illustration: Seymour the broker, the auctioneer, the
// official, the clerk, the ice-cream vendor and beachgoers, the toll booth, every sign and prop.
// Worlds: a maroon velvet auction stage with a gilded chair on a pedestal and a price board; the 1929 Exchange floor
// (marble columns, hexagonal trading post, ticker-tape blizzard, big volume board) and the same floor empty in 1942;
// Seymour's panelled broker office (ticker machine under a glass dome, framed membership, wall calendar); a summer
// boardwalk beach with a striped ice-cream stand and a giant thermometer (analogy) that turns to snow; a desert highway
// toll booth "WALL ST. TOLL" (metaphor: the seat earns from traffic).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a32", MAROON = "#5a1a2a", GREEN = "#2f7a4a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;
  const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
  // auction price board
  const pricePaint = (c, w, h, q) => { c.fillStyle = "#1a1418"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = GOLD; c.font = font(h, 0.15, true); c.fillText(q.top ?? "ONE SEAT · N.Y.S.E.", w / 2, h * 0.2);
    c.fillStyle = q.low ? "#ff6a5a" : "#fff3c8"; c.font = font(h, 0.36); c.fillText(money(q.n ?? 0), w / 2, h * 0.6);
    c.fillStyle = "#c8b890"; c.font = font(h, 0.12, true); c.fillText(q.year ?? "1929", w / 2, h * 0.88); };
  // exchange volume board
  const volPaint = (c, w, h, q) => { c.fillStyle = "#14261c"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#e8f0d8"; c.font = font(h, 0.14, true); c.fillText(q.title ?? "SHARES TRADED TODAY", w / 2, h * 0.2);
    c.fillStyle = q.rec ? GOLD : "#9af0b0"; c.font = font(h, 0.3); c.fillText(q.n === undefined ? "—" : Math.round(q.n).toLocaleString("en-US"), w / 2, h * 0.56);
    if (q.rec) { c.fillStyle = RED; c.fillRect(w * 0.3, h * 0.74, w * 0.4, h * 0.18); c.fillStyle = CREAM; c.font = font(h, 0.13); c.fillText("RECORD!", w / 2, h * 0.835); } };
  const calPaint = (c, w, h, q) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, w, h); c.fillStyle = q.red ? RED : "#3a5a8a"; c.fillRect(0, 0, w, h * 0.3); ctr(c);
    c.fillStyle = CREAM; c.font = font(h, 0.14); c.fillText(q.m ?? "MARCH", w / 2, h * 0.15); c.fillStyle = INK; c.font = font(h, 0.3, true); c.fillText(q.y ?? "1929", w / 2, h * 0.52);
    for (let k = 0; k < 7; k++) { c.fillStyle = "#d8d0c4"; c.fillRect(w * (0.08 + k * 0.125), h * 0.76, w * 0.1, h * 0.12); } };
  const certPaint = (c, w, h, q) => { c.fillStyle = "#f6ecd0"; c.fillRect(0, 0, w, h); c.strokeStyle = "#b8903a"; c.lineWidth = 14; c.strokeRect(18, 18, w - 36, h - 36); ctr(c);
    c.fillStyle = "#5a3a24"; c.font = font(h, 0.1, true); c.fillText(q.l1 ?? "NEW YORK STOCK EXCHANGE", w / 2, h * 0.24); c.fillStyle = MAROON; c.font = font(h, 0.24, true); c.fillText(q.l2 ?? "MEMBERSHIP", w / 2, h * 0.52);
    c.fillStyle = "#5a3a24"; c.font = font(h, 0.1, true); c.fillText(q.l3 ?? "ONE SEAT", w / 2, h * 0.78); c.fillStyle = RED; c.beginPath(); c.arc(w * 0.85, h * 0.78, h * 0.09, 0, 7); c.fill(); };

  // gilded auction chair (velvet seat and back), seat height 0.55 at s=1
  const goldChair = (B, x, z, s = 1, ry = 0) => { const g = B.dyn(B.grp(x, 0, z, ry, s)); const gold = "metal:#d8a83a", vel = "#a8203a";
    const legs = []; for (const sx of [-1, 1]) for (const sz of [-1, 1]) legs.push(B.dyn(B.box(0.07, 0.5, 0.07, gold, sx * 0.22, 0, sz * 0.22, { in: g })));
    B.box(0.54, 0.07, 0.54, gold, 0, 0.48, 0, { in: g }); B.box(0.48, 0.08, 0.48, vel, 0, 0.55, 0, { in: g });
    B.box(0.06, 0.8, 0.06, gold, -0.24, 0.55, -0.24, { in: g }); B.box(0.06, 0.8, 0.06, gold, 0.24, 0.55, -0.24, { in: g });
    B.box(0.44, 0.6, 0.05, vel, 0, 0.65, -0.24, { in: g }); B.box(0.6, 0.08, 0.08, gold, 0, 1.35, -0.24, { in: g }); B.ball(0.08, gold, 0, 1.47, -0.24, { in: g, seg: 12 });
    g.legs = legs; return g; };
  const sun = (B, x, y, z, r) => { const m = new B.THREE.MeshBasicMaterial({ color: "#ffe680" }); return B.dyn(B.ball(r, m, x, y, z, { cast: false, seg: 20 })); };

  return {
    cast: {
      seymour: { jacket: "#4a5a72", pants: "#33394a", boots: "#1a1a20", hat: "bowler", skin: "#f2c8a0", moustache: "#5a3a24", buttons: GOLD },
      auctioneer: { jacket: "#2a2a30", pants: "#2a2a30", boots: "#1a1a20", hat: "tophat", skin: "#eac09a", moustache: "#e2e2e2", build: "stout", buttons: "#d8d8e0" },
      broker1: { jacket: "#6a4a3a", pants: "#3a2a22", boots: "#1a1a20", hat: "bowler", skin: "#e2a878" },
      broker2: { jacket: "#3a5a4a", pants: "#2a3a30", boots: "#1a1a20", hat: "hair", hair: "#2a1a12", skin: "#d89a6a", moustache: "#2a1a12" },
      broker3: { jacket: "#7a6a4a", pants: "#4a3a2a", boots: "#1a1a20", hat: "bowler", skin: "#f2c8a4", moustache: "#9a6a3a" },
      official: { jacket: "#1a1a2a", pants: "#1a1a2a", boots: "#0a0a10", hat: "tophat", skin: "#eac09a", moustache: "#9a9a9a", build: "stout", buttons: GOLD },
      clerk: { jacket: "#8a8a7a", pants: "#4a4a42", boots: "#2a2a2a", hat: "cap", cap: "#5a5a52", capColor: "#5a5a52", skin: "#e8b88a" },
      vendor: { jacket: "#ffffff", pants: "#e84a6a", boots: "#f4f4f4", hat: "cap", cap: "#e84a6a", capColor: "#e84a6a", skin: "#d8a478", moustache: "#3a2a1e" },
      bather1: { jacket: "#3a9ad8", pants: "#f2f2f2", boots: "#e8c8a0", hat: "hair", hair: "#e8c050", skin: "#f2c8a4" },
      bather2: { jacket: "#f28a3a", pants: "#3a6ad8", boots: "#e8c8a0", hat: "hair", hair: "#3a2a1e", skin: "#c88a5a", build: "kid" },
      bather3: { jacket: "#e84a8a", pants: "#ffffff", boots: "#e8c8a0", hat: "bonnet", skin: "#f2c8a4", dress: "#e84a8a" },
    },
    sets: {
      // maroon velvet auction stage: the gilded chair on a pedestal, price board, auctioneer's podium
      auction: (B) => {
        B.set.stage({ floor: "#2a1218", back: MAROON });
        for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) B.cyl(0.22, 0.22, 7, "#8a1a2a", sx * (3.4 + i * 0.32), 0, -2.6 + i * 0.1, { seg: 10 });
        B.prop.pedestal({ x: 0, z: -0.6, r: 0.8, h: 0.5, col: "#f4efe2" });
        H.chair = goldChair(B, 0, -0.6, 1.25);
        H.qchair = goldChair(B, 1.15, -0.3, 0.55);
        H.price = live(B, 2.4, 1.1, 0, 3.2, -2.4, pricePaint, { frame: "#c9a44a", init: { n: 100000 } });
        B.box(0.9, 1.1, 0.6, "westwood:#6a3a24", -2.0, 0, 0.2); B.box(1.0, 0.08, 0.7, "#3a2418", -2.0, 1.1, 0.2);
        H.gavel = B.dyn(B.grp(-1.75, 1.2, 0.35, 0, 1)); B.cyl(0.07, 0.07, 0.24, "#5a3a24", 0, 0.0, 0, { in: H.gavel, rz: Math.PI / 2, seg: 12 }); B.box(0.03, 0.03, 0.3, "#7a4a2a", 0, 0, 0.12, { in: H.gavel });
        B.lamp(0, 4.5, 2.5, "#fff0d0", 1.4, 14); B.lamp(-2, 3, 2, "#ffd8a0", 0.6, 8);
      },
      // the 1929 Exchange floor: columns, hexagonal trading post, big board, ticker tape blizzard (and the empty 1942 floor)
      floor: (B) => {
        B.set.room({ style: "bank", wall: "plaster:#e8dcc4", floor: "marble", w: 14, d: 10, h: 6.2, windows: [-4.5, 4.5], door: false });
        for (const x of [-5.5, -2.8, 2.8, 5.5]) { B.cyl(0.35, 0.4, 5.8, "plaster:#f2ead8", x, 0, -4.4, { seg: 16 }); B.box(0.9, 0.25, 0.9, "#e0d4bc", x, 5.8, -4.4); }
        B.cyl(1.1, 1.1, 2.3, "westwood:#7a4a2c", 1.6, 0, -1.8, { seg: 6 }); B.cyl(1.3, 1.3, 0.12, "#3a2418", 1.6, 2.3, -1.8, { seg: 6 });
        B.prop.sign({ x: 1.6, y: 2.45, z: -0.7, text: "POST 2", bg: "#f4efe2", fg: MAROON, w: 1.0, h: 0.34, edge: "#3a2418" });
        H.vol = live(B, 4.2, 1.6, 0, 4.2, -4.85, volPaint, { frame: "#c9a44a", init: { n: 1200000 } });
        B.prop.sign({ x: 3.6, y: 5.35, z: -4.9, text: "NEW YORK STOCK EXCHANGE", bg: "#f4efe2", fg: "#2a3a5a", w: 3.6, h: 0.5, edge: "#c9a44a" });
        H.jar = B.dyn(B.grp(0.55, 1.0, -0.95, 0, 1)); B.cyl(0.2, 0.2, 0.42, "glass:#c8e8f0", 0, 0, 0, { in: H.jar, seg: 16 });
        H.jarFill = B.dyn(B.cyl(0.18, 0.18, 0.4, "#e8b830", 0, 0.01, 0, { in: H.jar, seg: 16 }));
        B.plate(0.5, 0.14, B.textTex("COMMISSION", "#f4efe2", MAROON, 500, 140), 0, 0.5, 0.21, { in: H.jar, d: 0.01 });
        B.box(0.9, 1.0, 0.5, "westwood:#7a4a2c", 0.55, 0, -0.95);
        H.tapes = []; for (let i = 0; i < 46; i++) { const t = B.dyn(B.box(0.035, 0.55, 0.01, "#fbf6e8", 0, 0, 0, { cast: false })); H.tapes.push(t); }
        H.slips = []; for (let i = 0; i < 2; i++) H.slips.push(B.dyn(B.plate(0.22, 0.14, B.textTex("BUY", "#ffffff", INK, 220, 140), 0, 0, 0, { d: 0.005 })));
        H.dust = []; for (let i = 0; i < 14; i++) H.dust.push(B.dyn(B.box(0.4 + E.hash(i) * 0.5, 0.02, 0.3, "#d8d0c0", -4 + E.hash(i + 4) * 8, 0.01, -3 + E.hash(i + 9) * 6, { cast: false })));
        H.stool = B.prop.stool({ x: -1.2, z: 0.6 });
        B.lamp(0, 5.2, 1, "#fff4dc", 1.2, 18);
      },
      // Seymour's panelled broker office
      office: (B) => {
        B.set.room({ style: "office", wall: "panel:#7a5236", floor: "floor:#8a5a34", w: 7, d: 6, h: 3.4, windows: [2.2], door: false });
        B.prop.desk({ x: -0.2, z: -1.5, w: 2.0 }); B.prop.lamp({ kind: "desk", x: -0.95, y: 0.78, z: -1.6, col: GREEN });
        H.cert = live(B, 1.1, 0.75, -0.9, 2.0, -2.93, certPaint, { frame: "#c9a44a" });
        H.cal = live(B, 0.6, 0.72, 0.55, 2.0, -2.93, calPaint, { frame: "#5a3a24", init: { m: "MARCH", y: "1929" } });
        // ticker machine under a glass dome on a stand
        B.cyl(0.05, 0.08, 1.0, "#3a2418", 1.9, 0, -1.6, { seg: 10 }); B.cyl(0.25, 0.25, 0.08, "#3a2418", 1.9, 1.0, -1.6, { seg: 16 });
        B.box(0.28, 0.2, 0.2, "metal:#8a6a3a", 1.9, 1.08, -1.6); B.ball(0.3, "glass:#d8f0f8", 1.9, 1.2, -1.6, { seg: 18, sy: 1.0 });
        H.ticker = B.dyn(B.grp(1.9, 1.15, -1.45, 0, 1)); for (let i = 0; i < 6; i++) B.box(0.04, 0.25, 0.005, "#fbf6e8", 0.02 * Math.sin(i), -0.2 - i * 0.22, 0.06 * i, { in: H.ticker, cast: false });
        H.quarter = B.dyn(B.plate(0.5, 0.34, B.textTex("¼ SEAT", "#f6ecd0", MAROON, 500, 340), 0, 0, 0, { d: 0.01, edge: "#c9a44a" }));
        B.prop.chair({ x: -0.2, z: -0.7, ry: Math.PI, col: "#5a3a24" });
        B.prop.rug({ x: 0, z: 0.6, w: 3.2, d: 2.0, col: "#6a2a3a" });
        B.lamp(0.5, 3.0, 1.0, "#ffe8c0", 1.0, 12);
      },
      // summer boardwalk beach with a striped ice-cream stand and a giant thermometer (it snows in the payoff)
      beach: (B) => {
        B.set.landscape({ kind: "beach", seed: 7 });
        B.box(9, 0.12, 2.2, "planks:#c8a070", 0, 0, -2.2);
        const st = B.grp(1.6, 0, -2.4, 0, 1); B.box(1.8, 1.1, 1.0, "stripes:#ffffff:#4ab8e8", 0, 0.12, 0, { in: st }); B.box(1.9, 0.08, 1.1, "#e84a6a", 0, 1.22, 0, { in: st });
        for (const sx of [-0.85, 0.85]) B.box(0.07, 1.2, 0.07, "#ffffff", sx, 1.3, 0.45, { in: st });
        B.box(2.0, 0.12, 1.3, "stripes:#e84a6a:#ffffff", 0, 2.5, 0.15, { in: st }); B.plate(1.6, 0.42, B.textTex("ICE CREAM", "#fff4f6", "#e84a6a", 800, 210), 0, 2.85, 0.5, { in: st, d: 0.04, edge: "#e84a6a" });
        for (let i = 0; i < 4; i++) { B.cone(0.08, 0.22, "#d8a050", -0.6 + i * 0.4, 1.32, 0.35, { in: st }); B.ball(0.09, ["#f4a3b8", "#fff4d8", "#8a5a3a", "#9ae0b0"][i], -0.6 + i * 0.4, 1.58, 0.35, { in: st, seg: 10 }); }
        H.forSale = B.dyn(B.plate(0.9, 0.42, B.textTex("FOR SALE", "#fff8d0", RED, 450, 210), 0.6, 0.8, 0.52, { in: st, d: 0.02, edge: RED }));
        H.thermo = B.dyn(B.grp(-2.0, 0, -2.0, 0, 1)); B.box(0.36, 2.6, 0.12, "#ffffff", 0, 0.4, 0, { in: H.thermo }); B.ball(0.24, "#e83a2a", 0, 0.45, 0.04, { in: H.thermo, seg: 14 });
        H.merc = B.dyn(B.box(0.1, 2.2, 0.06, "#e83a2a", 0, 0.55, 0.06, { in: H.thermo }));
        B.plate(0.5, 0.2, B.textTex("HOT", "#ffffff", RED, 300, 120), 0, 3.15, 0.07, { in: H.thermo, d: 0.01 });
        H.sun = sun(B, -6, 16, -45, 3.2);
        H.umb = B.grp(-3.4, 0, 0.6, 0, 1); B.cyl(0.03, 0.03, 2.0, "#ffffff", 0, 0, 0, { in: H.umb }); B.cone(1.1, 0.45, "stripes:#f2c14e:#ffffff", 0, 2.0, 0, { in: H.umb, seg: 12 });
        H.chairB = goldChair(B, -0.4, 0.4, 1.0);
        H.snow = B.dyn(B.box(40, 0.03, 30, "snow", 0, 0.13, -4, { cast: false }));
        H.bag = B.prop.moneyBag({ x: 0, z: 0, size: 0.8 });
        B.lamp(0, 4, 3, "#fff6e0", 0.7, 14);
      },
      // desert highway toll booth: the seat earns from traffic
      toll: (B) => {
        B.set.landscape({ kind: "desert", seed: 3 });
        B.box(80, 0.03, 4.4, "asphalt", 0, 0, 1.6, { cast: false }); for (let i = 0; i < 20; i++) B.box(1.2, 0.035, 0.12, "#f2e6a0", -38 + i * 4, 0, 1.6, { cast: false });
        const tb = B.grp(0, 0, -1.2, 0, 1); B.box(1.5, 2.3, 1.3, "plaster:#e8e0d0", 0, 0, 0, { in: tb }); B.plate(0.9, 0.7, "glass:#bfe0f0", 0, 1.45, 0.66, { in: tb, d: 0.02 });
        B.box(1.9, 0.14, 1.7, RED, 0, 2.3, 0, { in: tb }); B.plate(2.0, 0.5, B.textTex("WALL ST. TOLL", "#fff4d0", MAROON, 1000, 250), 0, 2.75, 0.4, { in: tb, d: 0.05, edge: MAROON });
        H.arm = B.dyn(B.grp(0.8, 1.0, 0.2, 0, 1)); B.box(3.2, 0.12, 0.12, "stripes:#e83a2a:#ffffff", 1.6, 0, 0, { in: H.arm });
        H.bucket = B.dyn(B.grp(-1.25, 0, 0.1, 0, 1)); B.cyl(0.3, 0.24, 0.5, "metal:#8a8e96", 0, 0, 0, { in: H.bucket, seg: 16 }); H.bucketCoins = B.dyn(B.cyl(0.27, 0.27, 0.05, "#e8b830", 0, 0.44, 0, { in: H.bucket, seg: 16 }));
        H.cars = ["#3f6fb5", "#d23a32", "#2f7a4a", "#e8b830", "#7a4a8a"].map((c) => B.prop.car({ x: 0, z: 1.6, col: c }));
        H.coinsT = []; for (let i = 0; i < 8; i++) { const g = B.dyn(B.grp(0, 0, 0, 0, 1)); B.cyl(0.07, 0.07, 0.015, "#e8b830", 0, 0, 0, { in: g, rx: Math.PI / 2, seg: 14 }); H.coinsT.push(g); }
        H.weed = B.prop.bush({ x: 0, z: 1.6, s: 0.4, col: "#a88a4a" });
        H.upArrow = B.prop.arrow({ x: 2.2, z: -1.4, dir: "up", size: 0.9 });
        B.prop.sign({ x: -3.2, z: 0.2, text: "TRAFFIC = INCOME", bg: "#fff4d0", fg: INK, w: 1.9, h: 0.42, post: true, edge: "#5a3a24" });
        B.lamp(0, 5, 4, "#fff4d8", 0.8, 16);
      },
    },
    shots: (() => {
      const tChair = W(0, "chair"), tSix = W(0, "six"), tThousand = W(0, "thousand"), tDollars = W(0, "dollars."),
        tIt = W(1, "It"), tChair1 = W(1, "chair."), tNew = W(1, "New"), tSeat = W(1, "seat."),
        tImagine = W(2, "Imagine"), tSeymour = W(2, "Seymour,"), tBought = W(2, "bought"),
        tEvery = W(3, "Every"), tShare = W(3, "share"), tTraded = W(3, "traded"), tPaid = W(3, "paid"), tComm = W(3, "commission."),
        tAnd = W(4, "And"), tVolume = W(4, "volume"), tRecords = W(4, "records."),
        tThe = W(5, "The"), tSplit = W(5, "split"), tEvery5 = W(5, "every"), tQuarter = W(5, "quarter."),
        tThen = W(6, "Then"), tOct = W(6, "October."),
        tBy = W(7, "By"), tFortyTwo = W(7, "forty-two,"), tSeventeen = W(7, "seventeen"), tDollars7 = W(7, "dollars."),
        tHow = W(8, "How"), tNinety = W(8, "ninety-seven"), tToll = W(8, "toll"), tBooth = W(8, "booth?"),
        tYou9 = W(9, "You"), tIce = W(9, "ice-cream"), tHottest = W(9, "hottest"), tAugust = W(9, "August,"), tPaying = W(9, "paying"), tSummer = W(9, "summer"), tEnds = W(9, "ends."),
        tA = W(10, "A"), tPrices = W(10, "prices."), tIt10 = W(10, "It"), tTraffic = W(10, "traffic."),
        tAfter = W(11, "After"), tDried = W(11, "dried"),
        tSey12 = W(12, "Seymour"), tChair12 = W(12, "chair."),
        tHe = W(13, "He"), tHeat = W(13, "heat"), tClimate = W(13, "climate."),
        tFollow = W(14, "Follow");

      // ---- helpers ----
      const auction = (f, o = {}) => { H.qchair.visible = !!o.q; if (o.q) H.qchair.scale.setScalar(0.55 * E.back(E.prog(f, o.q, o.q + 10)));
        H.price.draw({ n: o.n ?? 625000, low: !!o.low, year: o.year ?? "1929" }); H.chair.position.y = o.rise !== undefined ? E.lerp(-1.6, 0.5, E.easeOut(o.rise)) : 0.5;
        H.chair.rotation.y = o.spin ?? 0; const g = o.gavel; H.gavel.rotation.x = g !== undefined && f < g ? -0.9 * E.clamp((g - f) / 8) : 0; };
      const floor = (f, o = {}) => { const busy = o.busy ?? true;
        H.tapes.forEach((t, i) => { t.visible = busy; if (!busy) return; const sp = 0.03 + E.hash(i) * 0.02, y = 6 - ((f * sp + E.hash(i + 2) * 6) % 6.2);
          t.position.set(-5 + E.hash(i + 5) * 10, y, -3.5 + E.hash(i + 8) * 5.5); t.rotation.set(0.3 * Math.sin(f * 0.1 + i), f * 0.05 + i, 0.4 * Math.sin(f * 0.07 + i * 2)); });
        H.vol.draw({ n: o.vol, rec: !!o.rec, title: o.title }); H.jarFill.scale.y = Math.max(0.02, o.jar ?? 0.3); H.jarFill.position.y = 0.01;
        H.dust.forEach((d) => (d.visible = !busy)); H.stool.visible = !busy;
        H.slips.forEach((s, i) => { s.visible = !!o.slips; if (o.slips) { const k = ((f * 0.05 + i * 0.5) % 1); s.position.set(E.lerp(0.4, 1.0, k) + i * 0.1, 1.55 + 0.25 * Math.sin(Math.PI * k), -0.2); s.rotation.set(0, 0.2, 0.3 * Math.sin(f * 0.2 + i)); } }); };
      const office = (f, o = {}) => { H.cal.draw(o.cal ?? { m: "MARCH", y: "1929" }); H.ticker.visible = o.tick ?? true; if (H.ticker.visible) H.ticker.position.y = 1.15 + 0.05 * Math.sin(f * 0.6);
        H.quarter.visible = !!o.quarter; if (o.quarter) H.quarter.position.set(...o.quarter); };
      const beach = (f, o = {}) => { const hot = o.hot ?? 0.5; H.merc.scale.y = Math.max(0.05, hot); H.merc.position.y = 0.55;
        H.sun.scale.setScalar(1 + 0.25 * hot + 0.04 * Math.sin(f * 0.2)); H.sun.visible = !o.winter; H.snow.visible = !!o.winter;
        H.chairB.visible = !!o.chair; if (o.chair) { const c = E.clamp(o.collapse ?? 0); H.chairB.rotation.z = -0.5 * c; H.chairB.position.y = -0.2 * c;
          H.chairB.legs.forEach((l, i) => { l.rotation.z = (i < 2 ? 1 : -1) * 1.2 * c; }); }
        H.bag.visible = !!o.bag; if (o.bag) H.bag.position.set(...o.bag); };
      const toll = (f, o = {}) => { const busy = o.busy ?? true;
        H.cars.forEach((c, i) => { c.visible = busy && !o.noCars; if (!c.visible) return; const x = ((f * 0.16 + i * 6.2) % 31) - 15.5; c.position.set(x, 0, 1.6); c.wheels.forEach((w) => (w.rotation.y = f * 0.4)); });
        H.arm.rotation.z = busy ? 0.9 + 0.3 * Math.sin(f * 0.3) : 0; H.bucketCoins.position.y = busy ? 0.44 : 0.06;
        H.coinsT.forEach((c, i) => { const k = busy ? ((f * 0.05 + i / 8) % 1) : -1; c.visible = k >= 0 && k < 1; if (c.visible) { c.position.set(E.lerp(-0.3, -1.25, k), 1.5 + 0.5 * Math.sin(Math.PI * k) - 0.8 * k, 0.15); c.rotation.set(f * 0.3 + i, i, 0); } });
        H.weed.visible = !busy; if (!busy) { const k = ((f * 0.02) % 1); H.weed.position.set(E.lerp(5, -5, k), 0, 1.8); H.weed.rotation.z = f * 0.12; }
        H.upArrow.visible = !!o.arrow; };

      return [
        // 0 · frame 0: the gilded chair rises onto the pedestal, the price board rolls upward, the auctioneer points
        { set: "auction", f: 0, light: K.backdrop(MAROON, { hemi: 1.5 }), steady: true, cam: CAM.fit([0, 1.6, -0.4], { w: 3.6, a0: -14, a1: -4, e0: 14, e1: 6, push: 0.14 }),
          act: (S, u, f) => { const k = E.prog(f, 0, 70); auction(f, { rise: E.prog(f, 0, 24), n: E.lerp(100000, 625000, E.easeOut(k)), spin: 0.6 * (1 - E.easeOut(E.prog(f, 0, 30))) });
            S.actor("auctioneer", { x: -2.0, z: 0.6, expr: "grin", prop: "point", look: 0.6 }); S.sfx("whoosh", 2);
            S.pop("label", 18, 60, { x: 0, y: 2.6, z: 0.2, w: 0.9, h: 0.36, text: "1929", bg: GOLD, col: INK, hold: true }); } },
        // 1 · America's priciest chair: insert on the chair, sparkles
        { set: "auction", word: [0, "chair"], lead: 2, light: K.backdrop(MAROON, { hemi: 1.5 }), steady: true, coc: 11, cam: CAM.fit([0, 1.75, -0.6], { w: 1.6, a0: 6, a1: -2, elev: 6, push: 0.12 }),
          act: (S, u, f) => { auction(f, { n: 625000 }); S.pop("sparks", tChair, 18, { x: 0.3, y: 2.3, z: -0.4, w: 0.8, h: 0.5 }); } },
        // 2 · six hundred twenty-five thousand dollars: Seymour lifts his paddle, the gavel slams SOLD!
        { set: "auction", word: [0, "six"], lead: 2, light: K.backdrop(MAROON, { hemi: 1.5 }), cam: CAM.fit([-0.6, 1.6, 0.6], { w: 3.6, a0: 18, a1: 10, elev: 5, push: 0.1 }),
          act: (S, u, f) => { auction(f, { n: 625000, gavel: tDollars }); S.actor("auctioneer", { x: -2.0, z: 0.6, expr: f > tDollars ? "laugh" : "grin", prop: "up", look: 0.5 });
            S.actor("seymour", { x: 0.5, z: 1.3, expr: f > tDollars ? "laugh" : "grin", prop: "up", look: -0.4 });
            S.kick(tDollars, 0.12); S.pop("impact", tDollars, 26, { x: -1.6, y: 2.0, z: 0.6, w: 1.2, h: 0.55, text: "SOLD!" }); } },
        // 3 · It wasn't a chair: whip to the roaring 1929 floor, everyone standing in a ticker-tape blizzard
        { set: "floor", word: [1, "It"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.4, 1.7, -0.6], { w: 5.2, a0: -16, a1: -6, elev: 8, push: 0.08 }),
          act: (S, u, f) => { floor(f, { vol: 4800000, slips: true }); S.actor("broker1", { x: -0.6, z: -0.6, expr: "shock", prop: "up", look: 0.3 }); S.actor("broker2", { x: 0.6, z: -0.2, expr: "grin", prop: "point", look: -0.3 });
            S.actor("broker3", { x: 2.6, z: -0.6, expr: "nervous", prop: "paper", look: -0.4 });
            S.pop("label", tChair1 - 2, 40, { x: 0.3, y: 2.4, z: 0.0, w: 1.7, h: 0.38, text: "NOBODY SITS", bg: CREAM, col: MAROON, hold: true }); } },
        // 4 · a New York Stock Exchange seat: Seymour shows his membership on the floor
        { set: "floor", word: [1, "New"], lead: 2, light: "interior", cam: CAM.fit([-0.6, 1.55, 0.6], { w: 2.4, a0: 14, a1: 6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { floor(f, { vol: 5100000 }); S.actor("seymour", { x: -0.6, z: 0.6, expr: "grin", prop: "paper", look: 0.2 }); S.actor("broker1", { key: "b", x: 0.7, z: -0.4, expr: "grin", look: -0.4 });
            S.pop("label", tSeat - 2, 40, { x: -0.6, y: 2.35, z: 0.6, w: 1.9, h: 0.36, text: "SEAT = MEMBERSHIP", bg: MAROON, col: GOLD, hold: true }); } },
        // 5 · Imagine you're Seymour: close on Seymour, name tag, "It's mine!"
        { set: "floor", word: [2, "Imagine"], light: "interior", coc: 10, cam: CAM.fit([0.0, 1.5, 0.8], { w: 1.7, a0: -10, a1: -4, elev: 3, push: 0.1 }),
          act: (S, u, f) => { floor(f, { vol: 5300000 }); S.actor("seymour", { x: 0.0, z: 0.8, expr: f > tBought ? "laugh" : "smile", prop: f > tBought ? "up" : "hold", look: 0 });
            S.pop("label", tSeymour - 2, 50, { x: 0.0, y: 2.2, z: 0.8, w: 1.1, h: 0.32, text: "SEYMOUR", bg: GOLD, col: INK, hold: true });
            S.say("It's mine!", tBought, 34, { x: 0.25, y: 2.45, z: 0.8, w: 1.1, h: 0.42, tail: "left" }); } },
        // 6 · Every share traded on the floor: whip to the trading post, order slips flying, coins pop
        { set: "floor", word: [3, "Every"], trans: "whip", dir: -1, light: "interior", cam: CAM.fit([1.0, 1.5, -0.4], { w: 3.0, a0: 12, a1: 4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { floor(f, { vol: 5600000, slips: true, jar: 0.3 }); S.actor("seymour", { x: 0.2, z: -0.3, expr: "grin", prop: "point", look: 0.5 }); S.actor("broker2", { x: 1.6, z: -0.5, expr: "shock", prop: "paper", look: -0.5 });
            S.pop("coin", tShare, 14, { x: 0.6, y: 2.0, z: -0.3, w: 0.3, h: 0.3 }); S.pop("coin", tTraded, 14, { x: 1.0, y: 2.1, z: -0.3, w: 0.3, h: 0.3 }); } },
        // 7 · paid members a commission: insert on the COMMISSION jar filling
        { set: "floor", word: [3, "paid"], lead: 2, light: "interior", steady: true, coc: 12, cam: CAM.fit([0.55, 1.25, -0.9], { w: 1.1, a0: -6, a1: 2, elev: 6, push: 0.12 }),
          act: (S, u, f) => { floor(f, { vol: 5700000, jar: E.lerp(0.35, 0.95, E.prog(f, tPaid, tComm + 14)) }); S.pop("coin", tPaid + 2, 12, { x: 0.45, y: 1.75, z: -0.85, w: 0.22, h: 0.22 });
            S.pop("coin", tComm, 14, { x: 0.65, y: 1.8, z: -0.85, w: 0.22, h: 0.22 }); S.pop("sparks", tComm + 4, 14, { x: 0.55, y: 1.5, z: -0.8, w: 0.5, h: 0.3 }); } },
        // 8 · volume was breaking records: dissolve to the big board, the counter climbs to RECORD!
        { set: "floor", word: [4, "And"], trans: "dissolve", light: "interior", cam: CAM.fit([0, 3.6, -3.2], { w: 4.6, a0: -6, a1: 4, e0: -8, e1: -2, push: 0.06 }),
          act: (S, u, f) => { const k = E.easeOut(E.prog(f, tVolume, tRecords + 4)); floor(f, { vol: E.lerp(5200000, 8246740, k), rec: f >= tRecords });
            S.actor("broker1", { x: -1.0, z: -2.6, expr: "shock", prop: "up", look: 0 }); S.actor("broker3", { x: 0.8, z: -2.7, expr: "laugh", prop: "up", look: 0 });
            S.pop("arrow", tVolume, 20, { x: 2.3, y: 4.2, z: -4.5, w: 0.4, h: 0.6, dir: "up" }); S.pop("confetti", tRecords, 26, { x: 0, y: 4.2, z: -4.2, w: 3.0, h: 1.2 }); } },
        // 9 · The Exchange even split its seats: Seymour's office, an official in a top hat hands him a quarter seat
        { set: "office", word: [5, "The"], light: "office", cam: CAM.fit([0.1, 1.5, -0.2], { w: 2.8, a0: -14, a1: -6, elev: 5, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, tSplit, tSplit + 20); office(f, { quarter: [E.lerp(0.55, -0.1, k), 0.95, E.lerp(0.35, 0.45, k)] });
            S.actor("official", { x: 0.8, z: -0.1, expr: "grin", prop: "point", look: -0.5 }); S.actor("seymour", { x: -0.6, z: 0.1, expr: f > tSplit + 10 ? "laugh" : "shock", prop: "hold", look: 0.5 });
            S.say("An extra quarter!", tThe + 4, 44, { x: 0.45, y: 2.5, z: -0.1, w: 1.6, h: 0.44, tail: "right" }); } },
        // 10 · every member got an extra quarter: dissolve to the auction stage, a small quarter-chair pops in beside the big one
        { set: "auction", word: [5, "every"], trans: "dissolve", light: K.backdrop(MAROON, { hemi: 1.5 }), cam: CAM.fit([0.5, 1.4, -0.4], { w: 2.8, a0: 8, a1: 2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { auction(f, { n: 625000, q: tEvery5 + 8 }); S.pop("label", tQuarter - 2, 40, { x: 1.15, y: 1.65, z: -0.1, w: 1.2, h: 0.34, text: "+ ¼ SEAT", bg: GOLD, col: INK, hold: true });
            S.pop("ring", tQuarter, 16, { x: 1.15, y: 0.6, z: -0.2, w: 0.7, h: 0.7 }); } },
        // 11 · Then came October.: smash, storm light in the office, the calendar flips to OCTOBER 1929, Seymour in shock
        { set: "office", word: [6, "Then"], trans: "smash", light: "storm", cam: CAM.fit([0.0, 1.6, -0.6], { w: 2.4, a0: 8, a1: 3, elev: 4, push: 0.12 }),
          act: (S, u, f) => { office(f, { cal: f >= tOct - 4 ? { m: "OCTOBER", y: "1929", red: true } : { m: "SEPTEMBER", y: "1929" }, tick: false });
            S.actor("seymour", { x: -0.2, z: 0.1, expr: f > tOct ? "shock" : "nervous", prop: "fists", look: 0.3 }); S.kick(tOct, 0.14);
            S.pop("exclaim", tOct, 20, { x: 0.15, y: 2.2, z: 0.1, w: 0.25, h: 0.4 }); S.pop("sweat", tOct + 4, 18, { x: 0.05, y: 1.85, z: 0.25, w: 0.15, h: 0.22 }); } },
        // 12 · By nineteen forty-two: flash time jump to the empty floor, dust, one dozing clerk, board blank
        { set: "floor", word: [7, "By"], trans: "flash", light: "cold", cam: CAM.fit([-0.4, 1.8, -0.4], { w: 5.4, a0: 12, a1: 4, elev: 10, push: 0.06 }),
          act: (S, u, f) => { floor(f, { busy: false, vol: 300000, title: "SHARES TRADED TODAY", jar: 0.04 }); S.actor("clerk", { x: -1.2, y: 0.7, z: 0.6, mode: "sit", expr: "dazed", look: 0.2 });
            S.pop("zz", tBy + 10, 40, { x: -0.9, y: 2.1, z: 0.6, w: 0.4, h: 0.4 }); S.pop("label", tFortyTwo - 2, 40, { x: -0.4, y: 2.9, z: -0.4, w: 1.0, h: 0.4, text: "1942", bg: "#a8c8f0", col: INK, hold: true }); } },
        // 13 · a seat sold for seventeen thousand dollars: the cold auction stage, the board drops to $17,000
        { set: "auction", word: [7, "seventeen"], lead: 2, light: K.light("cold", { skyTop: "#3a3a4a", skyHor: "#3a3a4a", fog: "#3a3a4a" }), cam: CAM.fit([0, 2.2, -1.0], { w: 3.4, a0: -6, a1: 2, elev: 8, push: 0.1 }),
          act: (S, u, f) => { const k = E.easeIn(E.prog(f, tSeventeen - 4, tDollars7)); auction(f, { n: E.lerp(625000, 17000, k), low: f > tDollars7 - 6, year: "1942" });
            S.pop("arrow", tSeventeen, 26, { x: 1.5, y: 3.0, z: -2.2, w: 0.45, h: 0.7, dir: "down" }); S.kick(tDollars7, 0.08);
            S.pop("impact", tDollars7, 24, { x: 0, y: 1.9, z: -0.2, w: 1.4, h: 0.55, text: "$17,000" }); } },
        // 14 · How do you lose ninety-seven percent: close on Seymour scratching his chin, −97%
        { set: "office", word: [8, "How"], light: "lamp", coc: 10, cam: CAM.fit([-0.2, 1.5, 0.3], { w: 1.6, a0: -8, a1: -3, elev: 3, push: 0.1 }),
          act: (S, u, f) => { office(f, { cal: { m: "MAY", y: "1942", red: true }, tick: false }); S.actor("seymour", { x: -0.2, z: 0.3, expr: "pained", prop: "chin", look: 0 });
            S.pop("label", tNinety - 2, 50, { x: -0.2, y: 2.4, z: 0.3, w: 1.0, h: 0.42, text: "−97%", bg: RED, col: CREAM, hold: true }); } },
        // 15 · owning Wall Street's toll booth?: push-through into the toll-booth metaphor, question mark
        { set: "toll", word: [8, "toll"], trans: "zoom", light: "desert", cam: CAM.fit([0, 1.8, -0.4], { w: 5.0, a0: -10, a1: -2, elev: 8, push: 0.1 }),
          act: (S, u, f) => { toll(f, {}); S.actor("seymour", { x: -0.6, z: -0.1, expr: "nervous", prop: "shrug", look: 0.3 }); S.pop("question", tBooth, 22, { x: -0.3, y: 2.4, z: 0.0, w: 0.4, h: 0.55 }); } },
        // 16 · You see, an ice-cream stand: whip to the blazing beach, a queue at the striped stand
        { set: "beach", word: [9, "You"], trans: "whip", dir: 1, light: "desert", cam: CAM.fit([0.8, 1.7, -0.6], { w: 4.6, a0: -16, a1: -6, elev: 7, push: 0.08 }),
          act: (S, u, f) => { beach(f, { hot: 0.6 }); S.actor("vendor", { x: 1.6, z: -2.0, expr: "grin", prop: "icecream", look: 0.3 });
            S.actor("bather1", { x: 0.4, z: -0.9, expr: "smile", prop: "icecream", look: 0.4 }); S.actor("bather2", { x: -0.3, z: -0.5, expr: "laugh", look: 0.5 }); S.actor("bather3", { x: 2.8, z: -0.6, expr: "smile", prop: "icecream", look: -0.4 });
            S.pop("label", tIce - 2, 40, { x: 1.6, y: 3.6, z: -1.8, w: 1.5, h: 0.36, text: "FOR SALE", bg: RED, col: CREAM, hold: true }); } },
        // 17 · on the hottest day of August: insert on the giant thermometer bursting HOT, AUGUST
        { set: "beach", word: [9, "hottest"], lead: 2, light: "desert", steady: true, coc: 11, cam: CAM.fit([-2.0, 1.9, -1.9], { w: 1.9, a0: 8, a1: 2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { beach(f, { hot: E.lerp(0.5, 1.12, E.back(E.prog(f, tHottest, tAugust + 4))) }); S.pop("sweat", tHottest + 4, 18, { x: -1.6, y: 2.5, z: -1.8, w: 0.2, h: 0.3 });
            S.pop("label", tAugust - 2, 40, { x: -2.0, y: 1.0, z: -1.7, w: 1.1, h: 0.36, text: "AUGUST", bg: GOLD, col: INK, hold: true }); S.pop("burst", tAugust, 16, { x: -2.0, y: 3.2, z: -1.9, w: 0.6, h: 0.6 }); } },
        // 18 · and paying as if summer never ends: Seymour hands the vendor a fat money bag
        { set: "beach", word: [9, "paying"], lead: 2, light: "desert", cam: CAM.fit([0.9, 1.5, -0.9], { w: 2.8, a0: 14, a1: 6, elev: 5, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, tPaying, tPaying + 18); beach(f, { hot: 0.9, bag: [E.lerp(0.2, 0.9, k), 0.75 * (1 - k) + 0.4 * Math.sin(Math.PI * k), E.lerp(-0.4, -1.1, k)] });
            S.actor("seymour", { x: 0.1, z: -0.4, expr: "grin", prop: "point", look: 0.5 }); S.actor("vendor", { x: 1.6, z: -2.0, expr: f > tPaying + 14 ? "laugh" : "shock", prop: "up", look: -0.4 });
            S.pop("label", tSummer - 2, 40, { x: 0.8, y: 2.5, z: -1.0, w: 2.0, h: 0.36, text: "AS IF ALWAYS SUMMER", bg: "#4ab8e8", col: INK, hold: true }); S.pop("dollar", tEnds, 16, { x: 1.2, y: 1.6, z: -1.3, w: 0.3, h: 0.3 }); } },
        // 19 · A seat didn't earn from rising prices: dissolve to the toll road, a green price arrow gets a red X
        { set: "toll", word: [10, "A"], trans: "dissolve", light: "desert", cam: CAM.fit([2.4, 1.4, -0.8], { w: 3.4, a0: 12, a1: 4, elev: 5, push: 0.1 }),
          act: (S, u, f) => { toll(f, { arrow: true, noCars: true }); S.pop("label", tPrices - 8, 40, { x: 2.2, y: 2.4, z: -1.2, w: 1.5, h: 0.34, text: "RISING PRICES", bg: CREAM, col: INK, hold: true });
            S.pop("impact", tPrices + 2, 22, { x: 2.2, y: 1.2, z: -1.0, w: 0.9, h: 0.5, text: "NOPE!" }); } },
        // 20 · It earned from traffic: wide road, cars stream through, coins clink into the bucket
        { set: "toll", word: [10, "It"], light: "desert", cam: CAM.fit([-0.4, 1.5, 0.8], { w: 6.0, a0: -14, a1: -6, elev: 8, push: 0.08 }),
          act: (S, u, f) => { toll(f, {}); S.actor("seymour", { x: -0.6, z: -0.2, expr: "laugh", prop: "up", look: 0.4 });
            S.pop("label", tTraffic - 2, 40, { x: -0.4, y: 3.6, z: -0.8, w: 1.6, h: 0.38, text: "TRAFFIC", bg: GOLD, col: INK, hold: true }); S.pop("coin", tTraffic, 14, { x: -1.25, y: 1.0, z: 0.2, w: 0.3, h: 0.3 }); } },
        // 21 · After the crash, the traffic dried up: cold empty road, tumbleweed, Seymour dozing by the empty bucket
        { set: "toll", word: [11, "After"], light: "cold", cam: CAM.fit([-0.4, 1.5, 0.8], { w: 5.0, a0: 10, a1: 4, elev: 8, push: 0.06 }),
          act: (S, u, f) => { toll(f, { busy: false }); S.actor("seymour", { x: -0.6, z: -0.2, expr: "dazed", prop: "shrug", look: 0.2 });
            S.pop("puff", tDried, 20, { x: 1.2, y: 0.4, z: 1.6, w: 0.8, h: 0.5 }); S.pop("zz", tDried + 8, 30, { x: -0.3, y: 2.0, z: -0.2, w: 0.35, h: 0.35 }); } },
        // 22 · Seymour never bought a chair: dissolve to the beach at sunset, Seymour on the gilded chair with an ice cream
        { set: "beach", word: [12, "Seymour"], trans: "dissolve", light: "sunset", cam: CAM.fit([-0.4, 1.3, 0.6], { w: 2.6, a0: -12, a1: -6, elev: 4, push: 0.08 }),
          act: (S, u, f) => { beach(f, { hot: 0.8, chair: true }); S.actor("seymour", { x: -0.4, y: 0.6, z: 0.42, mode: "sit", expr: "smile_closed", prop: "icecream", look: 0 });
            S.pop("label", tChair12 - 2, 30, { x: -0.4, y: 2.35, z: 0.6, w: 1.6, h: 0.34, text: "NOT A CHAIR", bg: CREAM, col: MAROON, hold: true }); } },
        // 23 · He paid for a heat wave as if it were the climate: heat blazes, then on "climate." snow hits, the chair collapses
        { set: "beach", word: [13, "He"], trans: "smash", light: "desert", cam: CAM.fit([-0.4, 1.4, 0.6], { w: 3.0, a0: 8, a1: 3, elev: 5, push: 0.12 }),
          act: (S, u, f) => { const w = f >= tClimate; const c = E.easeIn(E.prog(f, tClimate, tClimate + 8)); beach(f, { hot: w ? 0.08 : 1.1, chair: true, winter: w, collapse: c });
            S.lightMix("desert", "cold", w ? 1 : 0); if (w) S.snow(1);
            S.actor("seymour", w ? { x: -0.1, z: 0.6, mode: "fall", expr: "dazed", look: 0 } : { x: -0.4, y: 0.6, z: 0.42, mode: "sit", expr: "grin", prop: "icecream", look: 0 });
            S.pop("label", tHeat - 2, 34, { x: -0.4, y: 2.4, z: 0.6, w: 1.4, h: 0.36, text: "HEAT WAVE", bg: RED, col: CREAM, hold: true });
            S.kick(tClimate, 0.2); S.pop("impact", tClimate, 30, { x: -0.15, y: 2.8, z: 0.8, w: 1.2, h: 0.5, text: "WINTER!" }); S.pop("stars", tClimate + 2, 20, { x: -0.1, y: 0.9, z: 0.8, w: 0.9, h: 0.5 }); } },
        // 24 · Follow…: calm office, lamp light, Seymour low in frame, smiling and pointing up at the card
        { set: "office", word: [14, "Follow"], lead: 2, steady: true, light: "lamp", cam: CAM.fit([0.0, 1.75, 1.0], { w: 2.6, a0: -6, a1: -8, elev: 2, push: 0.03 }),
          act: (S, u, f) => { office(f, { cal: { m: "MARCH", y: "1929" } }); H.cert.p.visible = false; H.cal.p.visible = false; S.actor("seymour", { x: 0.0, z: 1.1, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
