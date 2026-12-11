// "He Used Them Instead" — Benjamin Graham and Northern Pipe Line (1926-1928).
// Documented (Kahn & Milne, "Benjamin Graham: The Father of Financial Analysis" (Ivey PDF); gurufocus; Morningstar India;
// strategy+business; hedgefundalpha): in 1926 Graham studied pipeline companies' reports at the Interstate Commerce
// Commission in Washington; Northern Pipe Line sold at about $65 a share while holding about $95 a share in cash assets,
// mostly railroad bonds; it paid a $6 dividend; Graham bought about 5% (2,000 of 40,000 shares) and asked for the surplus
// to be distributed; management told him that if he did not like their policies he should sell his shares; at the January
// 1927 meeting in Oil City, Pennsylvania, nobody seconded his motion; he gathered proxies and came to the 1928 meeting with
// about 38% of the votes, winning two board seats; the company then paid out $70 a share.
// Invented for illustration: the giant wallet, Mort the club treasurer and the garden club (analogy), the vault stage,
// every face, sign and set design. The managers are generic, unnamed characters.
// Worlds: a teal stage with a giant wallet (frame 0: it tumbles in); the ICC reading room in Washington (filing cabinets,
// green hanging lamps, report piles); Pennsylvania hills with the oil pipeline and pump house; the Oil City meeting hall in
// January snow; a glass garden-club greenhouse (analogy); an emerald vault stage with a giant vault door, ballot box and
// vote gauge.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#d8402e", GOLD = "#f2c14e", CREAM = "#f6f1e4", TEAL = "#1f6f74", EMER = "#0f3a2e", GREEN = "#2f7a4a", BILL = "#7fb86a", NAVY = "#24324e";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const tx = (B, s, bg, fg, w, h) => B.textTex(s, bg, fg, 1024, Math.round((1024 * h) / w));
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const glow = (B, col) => new B.THREE.MeshBasicMaterial({ color: col, fog: false });

  // the ICC report page: two lines, the second ringed when q.hl
  const pagePaint = (c, w, h, q) => { c.fillStyle = "#f4eedc"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.09)}px Georgia, serif`; c.fillText("NORTHERN PIPE LINE CO.", w / 2, h * 0.12);
    c.fillStyle = "#8a8070"; for (let i = 0; i < 4; i++) c.fillRect(w * 0.1, h * (0.22 + i * 0.05), w * (0.8 - (i % 2) * 0.2), h * 0.015);
    c.textAlign = "left"; c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.085)}px "Arial Black", sans-serif`;
    c.fillText("STOCK PRICE", w * 0.08, h * 0.55); c.fillText("BONDS + CASH", w * 0.08, h * 0.78); c.textAlign = "right"; c.fillText("$65", w * 0.92, h * 0.55);
    c.fillStyle = q.hl ? "#1f7a3a" : INK; c.fillText("$95", w * 0.92, h * 0.78);
    if (q.hl) { c.strokeStyle = RED; c.lineWidth = 12; c.beginPath(); c.ellipse(w * 0.5, h * 0.78, w * 0.47, h * 0.1, 0, 0, 7); c.stroke(); } };
  // wall calendar: month + year
  const calPaint = (c, w, h, q) => { c.fillStyle = CREAM; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, h * 0.3); ctr(c);
    c.fillStyle = "#ffffff"; c.font = `bold ${Math.round(h * 0.18)}px Georgia, serif`; c.fillText(q.m ?? "JANUARY", w / 2, h * 0.15);
    c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.4)}px "Arial Black", sans-serif`; c.fillText(String(q.y ?? 1927), w / 2, h * 0.66); };
  // vault-stage gauge: vote share bar, or the payout
  const gaugePaint = (c, w, h, q) => { c.fillStyle = "#0b2a22"; c.fillRect(0, 0, w, h); ctr(c);
    if (q.pay) { c.fillStyle = "#cfe8dc"; c.font = `bold ${Math.round(h * 0.15)}px Georgia, serif`; c.fillText("PAID OUT", w / 2, h * 0.2); c.fillStyle = GOLD; c.font = `bold ${Math.round(h * 0.32)}px "Arial Black", sans-serif`; c.fillText("$70", w / 2, h * 0.55);
      c.fillStyle = "#cfe8dc"; c.font = `bold ${Math.round(h * 0.13)}px Georgia, serif`; c.fillText("A SHARE", w / 2, h * 0.84); return; }
    const p = q.p ?? 0; c.fillStyle = "#cfe8dc"; c.font = `bold ${Math.round(h * 0.14)}px Georgia, serif`; c.fillText("VOTES", w / 2, h * 0.16);
    c.fillStyle = "#1d4a3c"; c.fillRect(w * 0.1, h * 0.34, w * 0.8, h * 0.22); c.fillStyle = GOLD; c.fillRect(w * 0.1, h * 0.34, w * 0.8 * Math.min(1, p / 50), h * 0.22);
    c.fillStyle = "#ffffff"; c.font = `bold ${Math.round(h * 0.26)}px "Arial Black", sans-serif`; c.fillText(`${Math.round(p)}%`, w / 2, h * 0.78); };

  // giant wallet: back cover + hinged front cover + bills sticking out
  const wallet = (B, x, y, z) => { const g = B.dyn(B.grp(x, y, z, 0, 1));
    B.box(1.9, 1.15, 0.08, "#7a4424", 0, 0, -0.06, { in: g }); B.box(1.84, 1.09, 0.02, "#5a2e18", 0, 0.03, -0.01, { in: g });
    const bills = B.dyn(B.grp(0, 0.32, 0.0, 0, 1, g)); for (let i = 0; i < 4; i++) { const b = B.plate(1.3, 0.62, tx(B, "$", BILL, "#2a5a2a", 1.3, 0.62), -0.3 + i * 0.2, 0, 0.01 + i * 0.012, { in: bills, d: 0.01, edge: "#e8f0d8" }); b.rotation.z = -0.25 + i * 0.16; }
    const cover = B.dyn(B.grp(-0.95, 0, 0.06, 0, 1, g)); B.box(1.9, 1.15, 0.08, "#8a5230", 0.95, 0, 0, { in: cover }); B.box(1.7, 0.02, 0.01, "#c9a44a", 0.95, 0.45, 0.045, { in: cover }); B.box(1.7, 0.02, 0.01, "#c9a44a", 0.95, -0.45 + 0.24, 0.045, { in: cover });
    const tag = B.dyn(B.grp(0.55, 0.45, 0.12, 0, 1, g)); B.box(0.01, 0.4, 0.01, "#e8e4dc", 0, 0, 0, { in: tag }); B.plate(0.62, 0.36, tx(B, "$65", CREAM, RED, 0.62, 0.36), 0.18, -0.2, 0.01, { in: tag, d: 0.02, edge: RED });
    return { g, cover, bills, tag }; };

  return {
    cast: {
      graham: { jacket: "#2e3a52", pants: "#2e3a52", boots: "#1a1a1a", hat: "hair", hair: "#3a2a1c", skin: "#f2cba8", buttons: "#c9ccd2", pins: true },
      boss: { jacket: "#3a2a26", pants: "#3a2a26", boots: "#111111", hat: "hair", hair: "#b8b8b8", skin: "#eec4a4", moustache: "#9a9a9a", buttons: "#c9a44a" },
      boss2: { jacket: "#4a4a3a", pants: "#3a3a30", boots: "#111111", hat: "bowler", cap: "#2a2a20", skin: "#e8bc98", moustache: "#5a3a24" },
      mort: { jacket: "#c88a3a", pants: "#4a4e5a", boots: "#3a2418", hat: "hair", hair: "#b85a2a", skin: "#f5c9a0", buttons: "#7a2a2a", build: "stout" },
      gardener: { jacket: "#7a4a8a", pants: "#3a3a40", boots: "#3a2418", hat: "bonnet", cap: "#e8b84a", dress: "#7a4a8a", skin: "#f5d0b0" },
      gardener2: { jacket: "#3f7f4a", pants: "#3a3a44", boots: "#2a2a2a", hat: "cap", cap: "#2f5f8a", capColor: "#2f5f8a", skin: "#c88a5a" },
    },
    sets: {
      // teal stage with a giant wallet on a pedestal
      walletstage: (B) => {
        B.set.stage({ floor: "#2a8a86", back: TEAL, r: 30 });
        B.prop.pedestal({ x: 0, z: -0.6, r: 1.3, h: 0.5, col: CREAM });
        H.wal = wallet(B, 0, 1.15, -0.6);
        B.lamp(0, 4, 3, "#fff0d8", 1.6, 14);
      },
      // ICC reading room, Washington
      icc: (B) => {
        B.set.room({ style: "office", wall: "panel:#5a6a5a", floor: "floor:#7a5a3a", w: 10, d: 8, h: 4.4, door: false, windows: [-3.4] });
        for (let i = 0; i < 5; i++) { const x = 0.6 + i * 0.75; B.box(0.7, 2.0, 0.6, "metal:#7a8a7a", x, 0, -3.65); for (let j = 0; j < 4; j++) B.box(0.5, 0.05, 0.02, "#c9a44a", x, 0.3 + j * 0.45, -3.34); }
        B.plate(4.2, 0.5, tx(B, "INTERSTATE COMMERCE COMMISSION", "#24324e", GOLD, 4.2, 0.5), -0.6, 3.55, -3.92, { d: 0.04, edge: GOLD });
        B.plate(1.8, 0.34, tx(B, "READING ROOM", "#24324e", CREAM, 1.8, 0.34), -2.2, 2.95, -3.92, { d: 0.04, edge: GOLD });
        B.prop.table({ x: 0, z: -1.4, w: 3.0, d: 1.0, h: 0.78 }); B.prop.chair({ x: 0, z: -0.6, col: "#5a3a24" });
        for (let s = 0; s < 3; s++) for (let i = 0; i < 4 + s; i++) B.box(0.5, 0.08, 0.38, i % 2 ? "#c8c0a8" : "#a8a090", [-1.15, 1.35, 1.0][s] + (s === 2 ? 0.25 : 0), 0.78 + i * 0.085, -1.55, { ry: (i % 3) * 0.08 });
        B.plate(0.7, 0.22, tx(B, "I.C.C. REPORTS", "#5a3a24", CREAM, 0.7, 0.22), -1.1, 1.25, -1.33, { d: 0.01 });
        H.page = live(B, 0.95, 0.72, 0.35, 1.12, -1.55, pagePaint, { frame: "#c8c0a8", init: {}, rx: -0.35 });
        for (const x of [-1.2, 1.2]) B.prop.lamp({ kind: "hang", x, y: 4.4, z: -1.4, cord: 1.6, col: "#2f6a3a", intensity: 3, dist: 8 });
        B.lamp(0, 3, 3, "#fff0d8", 1.0, 12);
      },
      // Pennsylvania hills: the pipeline, pump house and the price sign
      pipeline: (B) => {
        B.set.landscape({ kind: "forest", seed: 21, count: 22, clear: 22, hills: true });
        B.box(0.5, 0.5, 34, "metal:#6a6e76", -2.0, 0.45, -18); for (let i = 0; i < 15; i++) { B.box(0.64, 0.64, 0.12, "metal:#4a4e56", -2.0, 0.38, 0.5 - i * 2.2); B.box(0.3, 0.45, 0.3, "#4a4e56", -2.0, 0, -0.6 - i * 2.2); }
        const ph = B.grp(-4.6, 0, -7.0, 0.35, 1); B.box(3.2, 2.6, 2.4, "planks:#9a3a2a", 0, 0, 0, { in: ph }); B.box(3.5, 0.3, 2.7, "#4a2a20", 0, 2.6, 0, { in: ph }); B.box(1.0, 1.8, 0.05, "#2a2420", 0.6, 0, 1.22, { in: ph });
        B.plate(2.8, 0.5, tx(B, "NORTHERN PIPE LINE", CREAM, NAVY, 2.8, 0.5), 0, 2.15, 1.24, { in: ph, d: 0.03, edge: "#5a3a24" });
        B.cyl(1.6, 1.6, 2.6, "metal:#8a9098", 3.4, 0, -7.5, { seg: 24 }); B.cyl(1.65, 1.2, 0.4, "metal:#6a7078", 3.4, 2.6, -7.5, { seg: 24 });
        H.price = B.dyn(B.grp(1.4, 0, -1.6, -0.25, 1)); B.box(0.08, 1.9, 0.08, "#5a3a24", 0, 0, 0, { in: H.price }); B.plate(1.3, 0.7, tx(B, "$65", CREAM, RED, 1.3, 0.7), 0, 1.9, 0.05, { in: H.price, d: 0.05, edge: "#5a3a24" });
        H.certs = B.dyn(B.grp(-0.9, 0, -1.6, 0.3, 1)); B.prop.crate({ in: H.certs, size: 0.7, label: "SHARES" });
      },
      // Oil City meeting hall, January
      hall: (B) => {
        B.set.room({ style: "office", wall: "panel:#6a4a36", floor: "floor:#8a6a46", w: 11, d: 9, h: 4.6, door: false, windows: [-3.6, 3.6] });
        B.plate(3.6, 0.55, tx(B, "ANNUAL MEETING · OIL CITY, PA", "#7a2a22", CREAM, 3.6, 0.55), 0, 3.7, -4.42, { d: 0.04, edge: GOLD });
        B.prop.table({ x: 0, z: -3.0, w: 3.4, d: 0.9, h: 0.78, col: "floor:#4a2e1c" });
        for (const x of [-1.1, 0, 1.1]) B.prop.chair({ x, z: -3.7, col: "#3a2418" });
        for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) B.prop.chair({ x: -2.4 + i * 0.75 + (i > 1 ? 2.1 : 0), z: 0.2 + r * 0.9, ry: Math.PI, col: "#7a4a2c" });
        B.box(0.7, 1.1, 0.5, "floor:#5a3a24", 2.6, 0, -1.6);
        H.cal = live(B, 0.7, 0.85, -3.2, 2.4, -4.42, calPaint, { frame: "#5a3a24", init: { y: 1927 } });
        B.plate(1.2, 1.4, "#dfeaf4", -3.6, 2.0, -4.43, { d: 0.01 }); B.plate(1.2, 1.4, "#dfeaf4", 3.6, 2.0, -4.43, { d: 0.01 });
        B.prop.lamp({ kind: "hang", x: 0, y: 4.6, z: -2.6, cord: 1.4, col: "#c9a44a", intensity: 3, dist: 10 }); B.lamp(0, 3, 3, "#fff0d8", 1.2, 12);
      },
      // glass garden-club greenhouse (analogy): Mort guards the savings tin
      greenhouse: (B) => {
        B.set.room({ style: "modern", wall: "glass:#cfe8d8:lit", floor: "tiles:#c8b89a:#a89878", w: 9, d: 7, h: 4.0, door: false });
        for (let i = 0; i < 6; i++) B.prop.plant({ x: -3.6 + i * 1.45, z: -3.1, s: 1.1 + (i % 2) * 0.4 });
        for (let i = 0; i < 3; i++) B.prop.plant({ x: -3.8, z: -1.8 + i * 1.0, s: 0.9 });
        B.plate(2.0, 0.42, tx(B, "GARDEN CLUB", GREEN, CREAM, 2.0, 0.42), 0, 3.2, -3.45, { d: 0.04, edge: GOLD });
        B.prop.table({ x: 0.2, z: -1.2, w: 1.2, d: 0.7, h: 0.78, col: "planks:#9a6a3a" });
        H.tin = B.dyn(B.grp(0.55, 0.78, -1.2, -0.2, 1)); B.cyl(0.22, 0.22, 0.34, "metal:#c84a3a", 0, 0, 0, { in: H.tin, seg: 20 });
        B.plate(0.36, 0.12, tx(B, "SAVINGS", CREAM, RED, 0.36, 0.12), 0, 0.18, 0.225, { in: H.tin, d: 0.005 });
        H.lid = B.dyn(B.cyl(0.24, 0.24, 0.05, "metal:#e8c84a", 0, 0.34, 0, { in: H.tin, seg: 20 }));
        B.lamp(0, 3, 3, "#fff6e0", 1.2, 12);
      },
      // emerald vault stage: giant vault door, ballot box, vote gauge
      vault: (B) => {
        B.set.stage({ floor: "#16503f", back: EMER });
        B.cyl(2.35, 2.35, 0.3, "metal:#5a626a", 0, 2.1, -4.3, { rx: Math.PI / 2, seg: 40 });
        B.cyl(2.0, 2.0, 0.32, "#05140f", 0, 2.1, -4.25, { rx: Math.PI / 2, seg: 40 });
        H.inside = B.dyn(B.grp(0, 0.8, -4.4, 0, 1)); for (let i = 0; i < 9; i++) B.box(0.5, 0.25, 0.3, i % 3 ? BILL : "#e8b83a", -1.0 + (i % 3) * 0.6, Math.floor(i / 3) * 0.6, 0, { in: H.inside });
        B.ball(0.8, glow(B, "#f6d870"), 0, 1.3, -4.6, { cast: false, seg: 16, sy: 0.6 });
        const v = B.prop.vaultDoor({ x: 0, y: 0, z: -4.0, r: 2.0 }); H.door = v.door; H.wheel = v.wheel;
        B.plate(1.9, 0.36, tx(B, "THE CASH", GOLD, INK, 1.9, 0.36), 0, 4.55, -4.2, { d: 0.04, edge: GOLD });
        H.box = B.dyn(B.grp(-1.9, 0, -1.0, 0.3, 1)); B.box(1.1, 1.1, 0.9, "planks:#a8743a", 0, 0, 0, { in: H.box }); B.box(0.6, 0.04, 0.12, "#2a1a10", 0, 1.1, 0, { in: H.box });
        B.plate(0.9, 0.3, tx(B, "VOTES", CREAM, INK, 0.9, 0.3), 0, 0.65, 0.46, { in: H.box, d: 0.01 });
        H.gauge = live(B, 1.5, 1.0, 1.9, 2.3, -1.6, gaugePaint, { frame: GOLD, init: { p: 0 }, ry: -0.3 });
        B.box(0.08, 1.8, 0.08, "#c9a44a", 1.9, 0, -1.65);
        B.lamp(0, 6, 3, "#fff0d8", 1.6, 16);
      },
    },
    shots: (() => {
      const t65a = W(0, "sixty-five"), tWith = W(0, "with"), t95a = W(0, "ninety-five"), tInside = W(0, "inside."),
        tNine1 = W(1, "Nineteen"), tBen = W(1, "Benjamin"), tDull = W(1, "dull"), tWash = W(1, "Washington."),
        tNorth = W(2, "Northern"), t65b = W(2, "sixty-five"), tShare2 = W(2, "share."),
        tBut = W(3, "But"), t95b = W(3, "ninety-five"), tShare3 = W(3, "share"), tCash3 = W(3, "cash."),
        tHe4 = W(4, "He"), tFive = W(4, "five"), tAsks = W(4, "asks"), tBack = W(4, "back."),
        tTheir = W(5, "Their"), tAnswer = W(5, "answer?"), tSell5 = W(5, "sell"),
        tAt = W(6, "At"), tOil = W(6, "Oil"), tNobody = W(6, "nobody"), tSeconds = W(6, "seconds"), tMotion = W(6, "motion."),
        tSo = W(7, "So"), tVault7 = W(7, "vault"), tOwn = W(7, "own?"),
        tYou8 = W(8, "You"), tClub = W(8, "club"), tTreas = W(8, "treasurer"), tSav = W(8, "savings."),
        tCompl = W(9, "Complaining"), tNothing = W(9, "nothing."), tVotes9 = W(9, "Votes"), tDo = W(9, "do."),
        tGraham10 = W(10, "Graham"), tColl = W(10, "collecting"), tVotes10 = W(10, "votes."),
        tIn11 = W(11, "In"), tT28 = W(11, "twenty-eight,"), tWalks = W(11, "walks"), t38 = W(11, "thirty-eight"), tThem = W(11, "them."),
        tTwo = W(12, "Two"), tSeats = W(12, "seats."), tSeventy = W(12, "seventy"), tVault12 = W(12, "vault."),
        tThey = W(13, "They"), tSell13 = W(13, "sell"), tShares13 = W(13, "shares."), tHe13 = W(13, "He"), tUsed = W(13, "used"), tInstead = W(13, "instead."),
        tFollow = W(14, "Follow");

      const wal = (open, o = {}) => { H.wal.cover.rotation.y = -2.5 * E.ss(open); H.wal.bills.position.y = 0.32 + 0.3 * E.ss(o.fan ?? 0); H.wal.bills.scale.setScalar(1 + 0.15 * (o.fan ?? 0)); H.wal.tag.visible = o.tag !== false; };
      const vaultBase = (o = {}) => { const k = o.open ?? 0; H.door.position.x = 3.2 * E.ss(k); H.door.rotation.y = -0.6 * E.ss(k); H.wheel.rotation.z = o.spin ?? 0; H.inside.visible = k > 0.02; H.gauge.draw(o.pay ? { pay: 1 } : { p: o.p ?? 0 }); };
      const hallBase = (y) => H.cal.draw({ y });
      const directors = (S, e1 = "stern", e2 = "stern") => { S.actor("boss", { x: -0.4, z: -3.55, mode: "sit", expr: e1, look: 0.2 }); S.actor("boss2", { x: 0.75, z: -3.55, mode: "sit", expr: e2, look: -0.2 }); };

      return [
        // 0 · frame 0: a giant wallet tumbles out of the teal sky onto a pedestal; the camera rides down with it — $65 tag
        { set: "walletstage", f: 0, light: K.backdrop(TEAL), steady: true,
          cam: CAM.keys([[0, { p: [0.6, 3.4, 5.4], t: [0, 2.8, -0.6], fov: 48 }], [0.5, { p: [0.3, 1.7, 5.6], t: [0, 1.4, -0.6], fov: 46 }], [1, { p: [0.1, 1.6, 5.0], t: [0, 1.45, -0.6], fov: 44 }]]),
          act: (S, u, f) => { const k = E.prog(f, 0, 34); wal(0); H.wal.g.position.y = E.lerp(5.5, 1.08, k * k); H.wal.g.rotation.z = (1 - k) * 2.4; H.wal.g.rotation.x = (1 - k) * 0.6;
            S.pop("speed", 0, 30, { x: 0, y: 2.6, z: -0.4, w: 1.0, h: 1.4 }); S.kick(34, 0.2); S.pop("puff", 34, 14, { x: 0, y: 0.6, z: -0.2, w: 2.0, h: 0.5 });
            S.pop("label", t65a - 2, 60, { x: 0, y: 2.25, z: -0.4, w: 1.4, h: 0.4, text: "PRICE $65", bg: RED, col: CREAM, hold: true }); } },
        // 1 · with ninety-five dollars inside: the cover swings open, the bills fan up — $95 INSIDE
        { set: "walletstage", word: [0, "with"], light: K.backdrop(TEAL), coc: 9, cam: CAM.fit([0, 1.4, -0.6], { w: 2.6, a0: 8, a1: 2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { wal(E.prog(f, tWith, t95a + 8), { fan: E.prog(f, t95a, tInside) }); S.pop("sparks", t95a + 4, 16, { x: 0, y: 2.0, z: -0.4, w: 1.8, h: 0.5 });
            S.pop("label", t95a, 50, { x: 0, y: 2.35, z: -0.4, w: 1.6, h: 0.4, text: "$95 INSIDE", bg: GREEN, col: CREAM, hold: true }); } },
        // 2 · Nineteen twenty-six: whip to the ICC reading room; Graham at the long table between report piles — 1926
        { set: "icc", word: [1, "Nineteen"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([0, 1.6, -1.4], { w: 3.6, a0: -14, a1: -6, elev: 7, push: 0.1 }),
          act: (S, u, f) => { H.page.draw({}); S.actor("graham", { x: 0, z: -0.45, mode: "sit", expr: "neutral", look: 0.1 });
            S.pop("label", tNine1 + 2, 40, { x: 0, y: 2.85, z: -1.4, w: 1.0, h: 0.38, text: "1926", bg: GOLD, col: INK, hold: true }); } },
        // 3 · Benjamin Graham is reading: closer on Graham with a thick report — BENJAMIN GRAHAM
        { set: "icc", word: [1, "Benjamin"], light: "office", coc: 9, cam: CAM.fit([0.0, 1.45, -0.8], { w: 2.0, a0: 12, a1: 6, elev: 3, push: 0.1 }),
          act: (S, u, f) => { H.page.draw({}); S.actor("graham", { x: 0, z: -0.45, mode: "sit", expr: "stern", prop: "paper", look: 0 });
            S.pop("label", tBen - 2, 44, { x: 0, y: 2.25, z: -0.7, w: 1.9, h: 0.34, text: "BENJAMIN GRAHAM", bg: NAVY, col: GOLD, hold: true }); } },
        // 4 · dull pipeline reports in Washington: the report piles, a yawn of z's; WASHINGTON
        { set: "icc", word: [1, "dull"], lead: 4, light: "lamp", coc: 10, steady: true, cam: CAM.fit([-0.4, 1.15, -1.0], { w: 2.8, a0: -16, a1: -10, e0: 12, e1: 8, push: 0.1 }),
          act: (S, u, f) => { H.page.draw({}); S.actor("graham", { x: 0, z: -0.45, mode: "sit", expr: "dazed", look: -0.3 }); S.pop("zz", tDull, 26, { x: -0.5, y: 1.75, z: -0.4, w: 0.5, h: 0.5 });
            S.pop("label", tWash - 2, 30, { x: -0.6, y: 2.25, z: -1.6, w: 1.6, h: 0.34, text: "WASHINGTON", bg: CREAM, col: INK, hold: true }); } },
        // 5 · Northern Pipe Line: whip to the Pennsylvania hills; pipeline, pump house — the price sign
        { set: "pipeline", word: [2, "Northern"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([-2.4, 1.2, -5.0], { w: 5.6, a0: -24, a1: -16, elev: 7, push: 0.08 }),
          act: (S, u, f) => { S.pop("sparks", tNorth + 6, 14, { x: -2.4, y: 2.4, z: -4.8, w: 2.4, h: 0.4 }); } },
        // 6 · sells at sixty-five dollars a share: insert on the price sign — kick
        { set: "pipeline", word: [2, "sixty-five"], lead: 4, light: "golden", coc: 10, steady: true, cam: CAM.fit([1.4, 1.9, -1.55], { w: 3.2, a0: -12, a1: -16, elev: 2, push: 0.1 }),
          act: (S, u, f) => { S.kick(t65b, 0.12); S.pop("label", t65b + 4, 40, { x: 1.4, y: 1.35, z: -1.45, w: 1.1, h: 0.32, text: "A SHARE", bg: INK, col: CREAM, hold: true }); S.pop("ring", t65b, 18, { x: 1.4, y: 1.95, z: -1.5, w: 1.6, h: 1.0 }); } },
        // 7 · But it holds ninety-five: dissolve to the ICC report page; the $95 line gets ringed
        { set: "icc", word: [3, "But"], trans: "dissolve", light: "lamp", coc: 11, steady: true, cam: CAM.fit([0.35, 1.12, -1.5], { w: 1.15, a0: 2, a1: 0, e0: 22, e1: 18, push: 0.08 }),
          act: (S, u, f) => { H.page.draw({ hl: f >= t95b }); S.pop("burst", t95b + 2, 12, { x: 0.8, y: 0.95, z: -1.3, w: 0.4, h: 0.3 }); } },
        // 8 · a share in bonds and cash: Graham lights up — bulb
        { set: "icc", word: [3, "share"], lead: 2, light: "lamp", cam: CAM.fit([0.0, 1.45, -0.8], { w: 1.8, a0: -10, a1: -4, elev: 3, push: 0.12 }),
          act: (S, u, f) => { H.page.draw({ hl: 1 }); S.actor("graham", { x: 0, z: -0.45, mode: "sit", expr: f > tCash3 - 6 ? "grin" : "shock", look: 0.2 }); S.pop("bulb", tShare3 + 6, 26, { x: 0.05, y: 2.35, z: -0.7, w: 0.45, h: 0.55 }); } },
        // 9 · He buys five percent: whip to the hills; Graham proudly beside a crate of SHARES — 5%
        { set: "pipeline", word: [4, "He"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([-0.4, 1.4, -1.2], { w: 2.8, a0: 12, a1: 5, elev: 4, push: 0.1 }),
          act: (S, u, f) => { S.actor("graham", { x: 0.1, z: -0.8, expr: "grin", prop: "point", look: -0.4 }); S.pop("coin", tFive - 4, 12, { x: -0.9, y: 1.8, z: -1.0, w: 0.25, h: 0.25, rise: -0.6 });
            S.pop("label", tFive, 30, { x: -0.6, y: 2.4, z: -1.0, w: 0.9, h: 0.38, text: "5%", bg: GOLD, col: INK, hold: true }); } },
        // 10 · and asks for the spare cash back: cut into the hall; Graham before the directors' table
        { set: "hall", word: [4, "asks"], light: "interior", cam: CAM.fit([0.4, 1.4, -2.6], { w: 3.4, a0: 14, a1: 8, elev: 6, push: 0.1 }),
          act: (S, u, f) => { hallBase(1927); directors(S, "neutral", "stern"); S.actor("graham", { x: 1.1, z: -1.6, expr: "smile", prop: "hold", look: -0.3 }); } },
        // 11 · If you don't like it, sell your shares.: close on the stern boss — bubble
        { set: "hall", word: [5, "Their"], light: "interior", coc: 9, cam: CAM.fit([-0.4, 1.25, -3.4], { w: 1.9, a0: -8, a1: -2, elev: 6, push: 0.12 }),
          act: (S, u, f) => { hallBase(1927); directors(S, "stern", "grin"); S.say("Sell your shares.", tAnswer - 2, 60, { x: -0.4, y: AH + 0.45, z: -3.3, w: 1.6, h: 0.42, tail: "left" }); } },
        // 12 · At the meeting in Oil City: whip to the snowy-window hall wide; banner + calendar — OIL CITY
        { set: "hall", word: [6, "At"], trans: "whip", dir: -1, light: "cold", cam: CAM.fit([0.3, 1.8, -1.8], { w: 4.6, a0: -6, a1: 0, elev: 8, push: 0.08 }),
          act: (S, u, f) => { hallBase(1927); directors(S); S.actor("graham", { x: 1.0, z: -0.5, expr: "stern", prop: "paper", look: -0.4 });
            S.pop("label", tOil - 2, 34, { x: 0, y: 3.1, z: -2.2, w: 1.4, h: 0.36, text: "JAN 1927", bg: RED, col: CREAM, hold: true }); } },
        // 13 · nobody even seconds his motion.: empty chairs; Graham's raised hand; a question mark — NO SECOND
        { set: "hall", word: [6, "nobody"], light: "cold", coc: 9, cam: CAM.fit([1.2, 1.3, -0.4], { w: 2.6, a0: 24, a1: 16, elev: 4, push: 0.1 }),
          act: (S, u, f) => { hallBase(1927); S.actor("graham", { x: 1.6, z: -0.6, expr: f > tMotion ? "dazed" : "nervous", prop: "up", look: -0.5 });
            S.pop("question", tSeconds, 24, { x: 1.0, y: 1.5, z: 0.4, w: 0.4, h: 0.55 }); S.pop("impact", tMotion, 22, { x: 1.4, y: 2.6, z: -0.5, w: 1.5, h: 0.48, text: "NO SECOND" }); } },
        // 14 · So how do you open a vault you already own?: PUSH THROUGH to the emerald vault stage; Graham tugs the wheel
        { set: "vault", word: [7, "So"], trans: "zoom", light: K.backdrop(EMER), cam: CAM.fit([0.3, 2.0, -2.8], { w: 4.2, a0: -6, a1: 0, elev: 3, push: 0.1 }),
          act: (S, u, f) => { vaultBase({ spin: 0.25 * Math.sin(f * 0.6) }); S.actor("graham", { x: 0.6, z: -2.9, expr: "pained", prop: "fists", look: -0.3 });
            S.pop("question", tVault7, 26, { x: -1.2, y: 3.0, z: -3.0, w: 0.5, h: 0.7 }); } },
        // 15 · You see, it's like a club treasurer: whip to the glass greenhouse; Mort hugs the savings tin — MORT, TREASURER
        { set: "greenhouse", word: [8, "You"], trans: "whip", dir: 1, light: "day", cam: CAM.fit([0.3, 1.4, -1.0], { w: 2.8, a0: -12, a1: -4, elev: 5, push: 0.1 }),
          act: (S, u, f) => { S.actor("mort", { x: 0.3, z: -0.5, expr: "stern", prop: "hold", look: 0.2 });
            S.pop("label", tTreas - 2, 40, { x: 0.3, y: 2.35, z: -0.5, w: 1.9, h: 0.34, text: "MORT, TREASURER", bg: GOLD, col: INK, hold: true });
            S.say("Mine!", tSav - 4, 24, { x: 0.9, y: AH + 0.6, z: -0.4, w: 0.8, h: 0.38, tail: "left" }); } },
        // 16 · Complaining does nothing.: club members grumble; Mort doesn't budge — puffs
        { set: "greenhouse", word: [9, "Complaining"], light: "day", cam: CAM.fit([0.0, 1.4, -0.6], { w: 3.6, a0: 14, a1: 6, elev: 4, push: 0.08 }),
          act: (S, u, f) => { S.actor("mort", { x: 0.3, z: -0.5, expr: "smile_closed", prop: "hold", look: 0 }); S.actor("gardener", { x: -1.1, z: 0.1, expr: "pained", prop: "fists", look: 0.5 }); S.actor("gardener2", { x: 1.6, z: 0.0, expr: "stern", prop: "shrug", look: -0.5 });
            S.pop("puff", tCompl + 4, 14, { x: -1.1, y: 2.1, z: 0.1, w: 0.5, h: 0.4 }); S.pop("puff", tCompl + 14, 14, { x: 1.6, y: 2.1, z: 0.0, w: 0.5, h: 0.4 }); } },
        // 17 · Votes do.: smash — every hand goes up; the lid pops off the tin, coins fly; Mort shocked — VOTE!
        { set: "greenhouse", word: [9, "Votes"], lead: 2, trans: "smash", light: "day", cam: CAM.fit([0.2, 1.5, -0.4], { w: 3.6, a0: -4, a1: 2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, tDo, tDo + 10); H.lid.position.y = 0.34 + 1.2 * k - 1.6 * k * k; H.lid.rotation.x = 4 * k;
            S.actor("mort", { x: 0.3, z: -0.5, expr: "shock", prop: "hold", look: 0 }); S.actor("gardener", { x: -1.1, z: 0.1, expr: "grin", prop: "up", look: 0.4 }); S.actor("gardener2", { x: 1.6, z: 0.0, expr: "laugh", prop: "up", look: -0.4 });
            S.kick(tDo, 0.2); for (let i = 0; i < 4; i++) S.pop("coin", tDo + i * 3, 14, { x: 0.55 + (i - 1.5) * 0.25, y: 1.4, z: -1.1, w: 0.22, h: 0.22, rise: 0.9 });
            S.pop("impact", tDo, 22, { x: 0.2, y: 2.9, z: -0.6, w: 1.2, h: 0.48, text: "VOTE!" }); } },
        // 18 · Graham spends a year collecting other owners' votes: dissolve to the vault stage; ballots rain into the box, the gauge climbs
        { set: "vault", word: [10, "Graham"], trans: "dissolve", light: K.backdrop(EMER), cam: CAM.fit([0, 1.8, -1.4], { w: 4.6, a0: -8, a1: -3, elev: 4, push: 0.1 }),
          act: (S, u, f) => { vaultBase({ p: 38 * E.prog(f, tColl, tVotes10 + 30) }); S.actor("graham", { x: -0.7, z: -0.2, expr: "smile", prop: "hold", look: -0.4 });
            for (let i = 0; i < 6; i++) S.pop("paper", tColl - 4 + i * 6, 14, { x: -1.9, y: 1.9, z: -0.9, w: 0.3, h: 0.2, rise: -0.6 });
            S.pop("label", tColl, 40, { x: -1.9, y: 2.6, z: -0.9, w: 1.3, h: 0.34, text: "PROXIES", bg: CREAM, col: INK, hold: true }); } },
        // 19 · In 1928 he walks in: whip to the hall; Graham strides in with a fat bundle of proxies — JAN 1928
        { set: "hall", word: [11, "In"], trans: "whip", dir: 1, light: "interior", cam: CAM.follow((u) => [E.lerp(2.6, 1.0, u), 1.3, E.lerp(0.6, -1.0, u)], [0.4, 0.4, 3.4], [-0.2, 0.1, -1.0], 44),
          act: (S, u, f) => { hallBase(1928); directors(S, "neutral", "neutral"); S.actor("graham", { x: E.lerp(2.6, 1.0, u), z: E.lerp(0.6, -1.0, u), expr: "grin", prop: "hold", mode: "stroll", phase: f * 0.05, look: -0.3 });
            S.pop("label", tT28 - 4, 36, { x: 1.4, y: 2.7, z: -0.6, w: 1.4, h: 0.36, text: "JAN 1928", bg: RED, col: CREAM, hold: true }); } },
        // 20 · with thirty-eight percent of them.: the bundle slaps the directors' table; the bosses gasp — 38%
        { set: "hall", word: [11, "thirty-eight"], lead: 4, light: "interior", coc: 9, cam: CAM.fit([0.2, 1.3, -2.6], { w: 2.8, a0: -16, a1: -10, elev: 5, push: 0.12 }),
          act: (S, u, f) => { hallBase(1928); directors(S, "shock", "shock"); S.actor("graham", { x: 0.9, z: -1.9, expr: "smile", prop: "point", look: -0.4 }); S.kick(t38, 0.18);
            S.pop("impact", t38, 30, { x: 0.3, y: 2.3, z: -2.4, w: 1.5, h: 0.6, text: "38%" }); S.pop("paper", t38, 14, { x: 0.4, y: 1.0, z: -2.6, w: 0.4, h: 0.3, rise: 0.4 }); } },
        // 21 · Two board seats.: Graham sits down at the directors' table between the startled bosses — 2 SEATS
        { set: "hall", word: [12, "Two"], light: "interior", cam: CAM.fit([0.2, 1.4, -3.4], { w: 3.0, a0: 4, a1: 0, elev: 4, push: 0.1 }),
          act: (S, u, f) => { hallBase(1928); S.actor("boss", { x: -1.1, z: -3.55, mode: "sit", expr: "nervous", look: 0.4 }); S.actor("graham", { x: 0.0, z: -3.55, mode: "sit", expr: "grin", look: 0 }); S.actor("boss2", { x: 1.1, z: -3.55, mode: "sit", expr: "dazed", look: -0.4 });
            S.pop("label", tTwo, 36, { x: 0, y: 2.6, z: -3.4, w: 1.5, h: 0.36, text: "2 BOARD SEATS", bg: GOLD, col: INK, hold: true }); } },
        // 22 · And seventy dollars a share comes out of the vault.: vault stage; the door swings aside, $70 A SHARE, cash slides out
        { set: "vault", word: [12, "seventy"], lead: 6, light: K.backdrop(EMER), cam: CAM.fit([0.3, 2.0, -2.6], { w: 4.8, a0: 6, a1: 1, elev: 3, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, tSeventy - 4, tVault12); vaultBase({ open: 0.55 * k, spin: 3 * k, pay: f >= tSeventy }); H.inside.position.z = -4.4 + 0.6 * k;
            S.pop("sparks", tVault12 - 6, 16, { x: 0, y: 2.0, z: -3.6, w: 2.2, h: 0.6 }); } },
        // 23 · They told him to sell his shares.: dissolve back to the 1927 hall in lamp light; the boss points to the door
        { set: "hall", word: [13, "They"], trans: "dissolve", light: "lamp", coc: 9, cam: CAM.fit([0.1, 1.4, -3.0], { w: 2.8, a0: 8, a1: 3, elev: 3, push: 0.12 }),
          act: (S, u, f) => { hallBase(1927); S.actor("boss", { x: -0.4, z: -3.55, expr: "stern", prop: "point", look: 0.5 }); S.actor("graham", { x: 0.7, z: -2.3, expr: "smile_closed", prop: "paper", look: -0.4 }); } },
        // 24 · He used them instead.: smash to the vault stage; Graham drops the last ballot in, the vault door BURSTS open on "instead." — PAID!
        { set: "vault", word: [13, "He"], lead: 2, trans: "smash", light: K.backdrop(EMER), cam: CAM.fit([-0.2, 2.0, -2.0], { w: 5.0, a0: -4, a1: 2, elev: 3, push: 0.08 }),
          act: (S, u, f) => { const k = E.prog(f, tInstead, tInstead + 8); vaultBase({ open: 0.55 + 0.45 * E.back(k), spin: 3 + 4 * k, pay: 1 }); H.inside.position.z = -4.4 + 0.6 + 1.2 * k;
            S.actor("graham", { x: -1.0, z: -0.1, expr: f > tInstead ? "laugh" : "grin", prop: f > tUsed ? "up" : "hold", look: 0.4 });
            S.pop("paper", tUsed - 2, 12, { x: -1.9, y: 1.8, z: -0.9, w: 0.3, h: 0.2, rise: -0.5 });
            S.kick(tInstead, 0.36); S.flash(f >= tInstead && f < tInstead + 4 ? 0.45 : 0);
            for (let i = 0; i < 6; i++) S.pop("bill", tInstead + i * 2, 18, { x: -0.6 + i * 0.3, y: 2.0, z: -3.0, w: 0.4, h: 0.22, rise: 1.0 });
            S.pop("impact", tInstead + 1, 30, { x: 0.6, y: 4.0, z: -2.6, w: 1.4, h: 0.5, text: "PAID!" }); } },
        // 25 · Follow…: calm golden evening by the pipeline; Graham faces camera and points up at the card, framed low
        { set: "pipeline", word: [14, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.5, 2.55, 1.0], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.price.visible = false; H.certs.visible = false; S.actor("graham", { x: 0.1, z: 1.4, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
