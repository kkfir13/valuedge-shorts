// "Priced in Pieces of Eight" — U.S. stocks were quoted in fractions for 200+ years, a legacy of the Spanish dollar (the piece of
// eight that colonists cut into eight "bits"); the smallest step was 1/8 = 12.5 cents, which held the bid-ask spread to at least
// that; brokers profited by rounding to the next fraction; sixteenths in 1997; the NYSE went to pennies on Jan. 29, 2001
// (16 3/8 became 16.38). Sources: SEC Historical Society; CBS News 2001; The Daily Record 2001; CNN Money 1997; Christian Science
// Monitor 1997; UGA Research 2001; SEC speech; NPS "Spanish coins"; Atlanta Fed "Story of Money"; NY Fed Liberty Street.
// Invented for illustration: Two-Bit Tony (YOU, 1996), Silas the colonial merchant, Sal the specialist, the price staircase,
// the quarters-only vending machine. No real company names or logos.
// Worlds: a violet stage with a giant silver price STAIRCASE of eighths and a treasure chest (metaphor); a colonial wharf at
// sunset with a ship and a chopping stump; a 1996 exchange trading post with a quote screen (day + neon night 2001);
// Tony's 1996 kitchen; a laundromat with a quarters-only gum machine that has a face (analogy).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#e0403a", SILVER = "metal:#d4d8e0", VIO = "#3a2a5a", PAPER = "#f6ecd0", CREAM = "#f4efe2", TEAL = "#1f6a6a";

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

  // a silver dollar made of eight wedges lying flat; returns { g, w: [8 groups], ang: [mid angles] }
  const coin8 = (B, x, y, z, r, parent) => { const g = B.dyn(B.grp(x, y, z, 0, 1, parent)); const w = [], ang = [];
    for (let i = 0; i < 8; i++) { const sub = B.dyn(B.grp(0, 0, 0, 0, 1, g)); const m = B.cyl(r, r, 0.07, SILVER, 0, 0, 0, { in: sub, seg: 8 });
      m.geometry.dispose(); m.geometry = new B.THREE.CylinderGeometry(r, r, 0.07, 6, 1, false, (i * Math.PI) / 4 + 0.012, Math.PI / 4 - 0.024);
      const rim = B.cyl(r * 0.8, r * 0.8, 0.075, "metal:#aab0bc", 0, 0, 0, { in: sub, seg: 8 }); rim.geometry.dispose();
      rim.geometry = new B.THREE.CylinderGeometry(r * 0.55, r * 0.55, 0.08, 4, 1, false, (i * Math.PI) / 4 + 0.05, Math.PI / 4 - 0.1);
      w.push(sub); ang.push((i * Math.PI) / 4 + Math.PI / 8); }
    return { g, w, ang }; };
  const spread = (c, d, lift = 0, spin = 0) => c.w.forEach((s, i) => { s.position.set(Math.sin(c.ang[i]) * d, lift * Math.sin(i * 1.7 + 1) , Math.cos(c.ang[i]) * d); s.rotation.y = spin * (i % 2 ? 1 : -1); });

  // trading-post quote screen
  const quotePaint = (c, w, h, q) => { c.fillStyle = q.night ? "#06101c" : "#0c1424"; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    c.fillStyle = "#9ab0c8"; c.font = `bold ${Math.round(h * 0.12)}px Arial`; c.fillText(q.top ?? "STOCK  ·  POST 7", w / 2, h * 0.14);
    if (q.mode === "quote") { c.font = `bold ${Math.round(h * 0.13)}px Arial`; c.fillStyle = "#4fd18b"; c.fillText("BID", w * 0.27, h * 0.38); c.fillStyle = "#ff7a6a"; c.fillText("ASK", w * 0.73, h * 0.38);
      c.font = `bold ${Math.round(h * 0.2)}px Arial`; c.fillStyle = "#4fd18b"; c.fillText("16 1/4", w * 0.27, h * 0.62); c.fillStyle = "#ff7a6a"; c.fillText("16 3/8", w * 0.73, h * 0.62);
      if (q.gap) { c.fillStyle = GOLD; c.fillRect(w * 0.44, h * 0.8, w * 0.12, 8); c.font = `bold ${Math.round(h * 0.11)}px Arial`; c.fillText("GAP 12.5¢", w / 2, h * 0.9); } return; }
    const s = q.mode === "dec" ? "16.38" : "16 3/8"; c.fillStyle = q.mode === "dec" ? GOLD : "#4fd18b"; c.font = `bold ${Math.round(h * 0.42)}px Arial`; c.fillText(s, w / 2, h * 0.58);
    c.fillStyle = "#9ab0c8"; c.font = `bold ${Math.round(h * 0.11)}px Arial`; c.fillText(q.yr ?? "1996", w / 2, h * 0.88); };
  // newspaper stock table with fractions
  const tablePaint = (c, w, h) => { c.fillStyle = PAPER; c.fillRect(0, 0, w, h); c.fillStyle = "#2a2420"; c.font = `bold ${Math.round(h * 0.09)}px Georgia`; c.textAlign = "center"; c.fillText("STOCKS · 1996", w / 2, h * 0.12);
    c.font = `bold ${Math.round(h * 0.075)}px Georgia`; c.textAlign = "left"; const rows = [["ACME CO.", "16 3/8"], ["BIG RAIL", "41 5/8"], ["SODA INC.", "22 1/4"], ["GUM CORP.", "8 7/8"], ["STEEL CO.", "35 1/2"]];
    rows.forEach(([n, p], i) => { const y = h * (0.28 + i * 0.15); c.fillText(n, w * 0.08, y); c.textAlign = "right"; c.fillText(p, w * 0.92, y); c.textAlign = "left"; }); };

  return {
    cast: {
      tony: { jacket: "#2f8a8a", pants: "#3a3f5a", boots: "#f4f4f0", hat: "cap", cap: "#7a3aa8", skin: "#e8b890", buttons: GOLD },
      silas: { jacket: "#7a4a2a", pants: "#e8dcc0", boots: "#2a1a14", hat: "tricorn", skin: "#f0c8a4", hair: "#e8e8e8", buttons: GOLD },
      sal: { jacket: "#e8b83a", pants: "#2a2d38", boots: "#1a1414", hat: "hair", hair: "#3a2a1a", skin: "#d9a47a", moustache: "#3a2a1a", build: "stout", buttons: INK, patch: "#1d3f8a" },
    },
    sets: {
      // violet stage: a giant silver staircase of eighths (16 → 16 5/8), a treasure chest at its foot; hidden sixteenth steps + penny ramp
      stairs: (B) => {
        B.set.stage({ floor: "#e4dccc", back: VIO });
        const LB = ["16", "16 1/8", "16 1/4", "16 3/8", "16 1/2", "16 5/8"];
        H.steps = LB.map((l, i) => { const hgt = 0.35 + i * 0.35, x = -2.0 + i * 0.8; const g = B.dyn(B.grp(0, 0, 0, 0, 1));
          B.box(0.8, hgt, 1.6, SILVER, x, 0, -0.8, { in: g }); B.box(0.82, 0.05, 1.62, GOLD, x, hgt - 0.03, -0.8, { in: g });
          B.plate(0.72, 0.22, tt(B, l, INK, GOLD, 0.72, 0.22), x, hgt - 0.17, 0.01, { d: 0.02, edge: GOLD, in: g }); return g; });
        H.sixteen = hide(B.dyn(B.grp(0, 0, 0, 0, 1)));
        for (let i = 0; i < 12; i++) { const hgt = 0.35 + i * 0.175, x = -2.2 + i * 0.4; B.box(0.4, hgt, 1.6, "metal:#c8d8e8", x, 0, -0.8, { in: H.sixteen }); B.box(0.41, 0.04, 1.62, "#8ad0f0", x, hgt - 0.02, -0.8, { in: H.sixteen }); }
        H.ramp = hide(B.dyn(B.grp(0, 0, 0, 0, 1)));
        for (let i = 0; i < 48; i++) { const hgt = 0.35 + i * 0.0437, x = -2.35 + i * 0.1; B.box(0.1, hgt, 1.6, "metal:#d89a5a", x, 0, -0.8, { in: H.ramp }); }
        B.plate(3.6, 0.5, tt(B, "THE PRICE STAIRCASE", INK, GOLD, 3.6, 0.5), 0, 3.6, -1.7, { d: 0.05, edge: GOLD });
        // treasure chest
        const ch = B.grp(-2.0, 0, 1.4, 0.25, 1); B.box(1.1, 0.55, 0.7, "planks:#8a5a2a", 0, 0, 0, { in: ch }); B.box(1.14, 0.06, 0.74, GOLD, 0, 0.2, 0, { in: ch });
        H.coinsIn = B.dyn(B.box(1.0, 0.08, 0.6, SILVER, 0, 0.5, 0, { in: ch }));
        H.lid = B.dyn(B.grp(0, 0.55, -0.35, 0, 1, ch)); B.box(1.1, 0.22, 0.7, "planks:#7a4a22", 0, 0, 0.35, { in: H.lid }); B.box(1.14, 0.05, 0.74, GOLD, 0, 0.1, 0.35, { in: H.lid });
        H.bigcoin = coin8(B, 0.6, 2.4, 0.6, 0.55); H.bigcoin.g.rotation.x = Math.PI / 2; H.bigcoin.g.userData.base.r.x = Math.PI / 2; hide(H.bigcoin.g);
        B.lamp(0, 4.5, 2.5, "#fff0d8", 1.6, 12); B.lamp(-2, 1.5, 2.2, GOLD, 1.0, 5);
      },
      // colonial wharf at sunset: dock, ship, crates, a chopping stump with a silver dollar of eight wedges
      wharf: (B) => {
        const a = B.set.harbor({ crates: ["SILVER", "TEA", "SPICE", "RUM"] });
        B.cyl(0.42, 0.46, 0.7, "planks:#7a5a3a", 0, 0.8, 0.6, { seg: 14 }); B.cyl(0.43, 0.43, 0.03, "#c8a878", 0, 1.49, 0.6, { seg: 14 });
        H.coin = coin8(B, 0, 1.52, 0.6, 0.3);
        B.prop.barrel({ x: 1.0, y: 0.8, z: -0.6 }); B.prop.barrel({ x: -1.0, y: 0.8, z: -1.4 });
        B.prop.sign({ x: -1.3, y: 0.8, z: -2.6, text: "WHARF · SILVER TAKEN", w: 1.4, h: 0.36, post: true, bg: CREAM, fg: "#5a2a1a" });
        B.lamp(0, 3, 3, "#ffcf90", 1.2, 9);
        return a;
      },
      // 1996 trading post: tiled floor, panelled walls, the post counter, quote screen, ticker band, paper slips
      floor: (B) => {
        B.set.room({ style: "office", wall: "panel:#3a4a5a", floor: "tiles:#d8d4c8:#b8b4a8", w: 10, d: 8, h: 4.4, windows: [], door: false });
        B.prop.counter({ x: 0, z: -1.5, w: 3.4, col: "panel:#5a3a24" });
        H.quote = live(B, 2.6, 1.4, 0, 2.95, -2.6, quotePaint, { frame: "#2a2d36", init: {} });
        for (const x of [-1.2, 1.2]) B.cyl(0.07, 0.07, 2.4, "metal:#3a3e46", x, 0, -2.65);
        B.plate(8, 0.4, tt(B, "STOCK 16 3/8 ▲   STOCK 41 5/8 ▼   STOCK 22 1/4 ▲   STOCK 8 7/8 ▲", "#0c1424", "#4fd18b", 8, 0.4), 0, 3.95, -3.95, { d: 0.03 });
        B.plate(2.6, 0.38, tt(B, "TRADING POST 7", "#1d3f8a", "#ffffff", 2.6, 0.38), 0, 1.25, -1.13, { d: 0.03, edge: GOLD });
        for (let i = 0; i < 16; i++) B.plate(0.18, 0.12, "#f4f4f0", -2.5 + ((i * 37) % 50) / 10, 0.012, 0.2 + ((i * 13) % 17) / 6, { d: 0.005, rx: -Math.PI / 2 });
        H.jar = B.dyn(B.grp(1.3, 1.1, -1.4, 0, 1)); B.cyl(0.16, 0.14, 0.32, "glass:#bfe0f0", 0, 0, 0, { in: H.jar }); H.jarCoins = B.dyn(B.cyl(0.13, 0.13, 0.06, "#c0c4cc", 0, 0.02, 0, { in: H.jar }));
        H.confetti = 0;
        B.prop.lamp({ kind: "hang", x: 0, y: 4.4, z: -1.0, cord: 0.8, intensity: 3, dist: 8 }); B.lamp(0, 3, 2.5, "#fff0d8", 1.4, 10);
      },
      // Tony's 1996 kitchen: table with the stock page, wall phone, fridge, calendar
      kitchen: (B) => {
        B.set.room({ style: "kitchen", w: 7, d: 6, h: 3.2, windows: [1.9], door: false });
        B.prop.table({ x: 0, z: -0.9, w: 1.4, d: 0.8 }); B.prop.chair({ x: -0.9, z: -0.9 });
        H.paper = live(B, 0.62, 0.8, 0.1, 0.8, -0.9, tablePaint, { frame: "#c8b890", rx: -Math.PI / 2 });
        B.box(0.8, 1.8, 0.7, "#f4f4f0", -2.4, 0, -2.6); B.box(0.04, 0.5, 0.04, "#9a9aa8", -2.1, 1.1, -2.24);
        B.box(0.22, 0.4, 0.12, "#e8e0c8", 1.4, 1.4, -2.94); B.cyl(0.02, 0.02, 0.5, "#3a3a40", 1.32, 1.0, -2.9);
        B.plate(0.6, 0.6, tt(B, "1996", CREAM, RED, 0.6, 0.6), -0.9, 1.9, -2.96, { d: 0.02 });
        B.prop.lamp({ kind: "hang", x: 0, y: 3.2, z: -0.9, cord: 0.9, intensity: 3, dist: 7 }); B.lamp(0, 2.4, 2.0, "#fff0d8", 1.2, 8);
      },
      // laundromat: washers, a QUARTERS ONLY gum machine with a face, coin slot and tray
      laundro: (B) => {
        B.set.room({ style: "studio", wall: "tiles:#cfe8e0:#a8d0c8", floor: "tiles:#f4efe2:#3a6a8a", w: 8, d: 6, h: 3.4, windows: [], door: false });
        for (let i = 0; i < 3; i++) { const x = -2.9 + i * 0.95; B.box(0.85, 0.95, 0.75, "#f4f4f0", x, 0, -2.5); B.cyl(0.26, 0.26, 0.04, "glass:#4a6a8a", x, 0.5, -2.1, { rx: Math.PI / 2, seg: 20 }); }
        const m = B.grp(0.7, 0, -1.9, 0, 1); H.machine = m;
        B.box(1.1, 2.0, 0.8, "#d8343a", 0, 0, 0, { in: m }); B.box(1.14, 0.08, 0.84, GOLD, 0, 2.0, 0, { in: m });
        B.box(0.8, 0.6, 0.05, "glass:#bfe8ff", 0, 1.2, 0.4, { in: m });
        for (let i = 0; i < 12; i++) B.ball(0.07, ["#ff6a8a", "#4fd18b", GOLD, "#6aa8ff"][i % 4], -0.28 + (i % 4) * 0.19, 1.28 + Math.floor(i / 4) * 0.14, 0.43, { in: m });
        B.plate(0.7, 0.22, tt(B, "QUARTERS ONLY", "#ffffff", RED, 0.7, 0.22), 0, 0.95, 0.42, { d: 0.02, in: m });
        B.box(0.12, 0.2, 0.06, "#2a2a30", 0.35, 0.62, 0.42, { in: m }); B.box(0.36, 0.14, 0.12, "#2a2a30", 0, 0.32, 0.44, { in: m });
        H.eyes = [-0.2, 0.2].map((x) => { const e = B.dyn(B.grp(x, 1.72, 0.42, 0, 1, m)); B.ball(0.11, "#ffffff", 0, 0, 0, { in: e, sz: 0.4 }); B.ball(0.05, INK, 0, 0, 0.04, { in: e, sz: 0.4 }); return e; });
        H.smile = B.dyn(B.box(0.36, 0.05, 0.03, INK, 0, 1.56, 0.42, { in: m }));
        H.gum = hide(B.dyn(B.ball(0.08, "#ff6a8a", 0.7, 0.45, -1.42)));
        H.suds = B.dyn(B.plate(2.2, 0.4, tt(B, "SUDS & SNACKS", TEAL, "#ffffff", 2.2, 0.4), -1.9, 2.4, -2.95, { d: 0.03 }));
        B.lamp(0, 3.2, 1.5, "#fff6e8", 1.4, 9);
      },
    },
    shots: (() => {
      const tTre = W(0, "treasure."), tEi = W(0, "eighths."), tSil = W(1, "silver"), tChop = W(1, "chopped"), tEight = W(1, "eight"), tBits = W(1, "bits."), tCent = W(2, "centuries."),
        tNin = W(3, "nineteen"), tTony = W(3, "Tony"), tBuy = W(3, "buying"), tShares = W(3, "shares."), tPrice = W(4, "price?"), tThree = W(4, "three-eighths."), tOne = W(5, "one"),
        tTw = W(5, "Twelve"), tCents5 = W(5, "cents."), tSell = W(6, "Sellers"), tAbove = W(6, "above"), tBid = W(6, "bid,"), tSo = W(6, "so"), tGap = W(6, "gap."), tCoins = W(7, "coins?"),
        tQ = W(8, "quarters-only"), tMach = W(8, "machine."), tGum = W(9, "Gum"), tFif = W(9, "fifteen"), tKeeps = W(9, "keeps"), tTen = W(9, "ten."), tWide = W(10, "Wide"), tMid = W(10, "middleman"),
        tDiff = W(10, "difference."), tSixt = W(11, "sixteenth."), tShr = W(11, "shrank"), tJan = W(12, "January"), tNew = W(12, "New"), tSw = W(12, "switched"), tPen = W(12, "pennies."),
        tBec = W(13, "became"), t38 = W(13, "thirty-eight."), tFin = W(13, "finally"), tChg = W(13, "change.");
      const stepY = (i) => 0.35 + i * 0.35, stepX = (i) => -2.0 + i * 0.8;
      const blink = (f) => { const b = f % 70 < 3; H.eyes.forEach((e) => { e.scale.y = b ? 0.15 : 1; }); };
      return [
        // 0 · hook: the treasure chest at the foot of the staircase BURSTS open, silver coins fly; UNTIL 2001
        { set: "stairs", f: 0, light: K.backdrop(VIO), cam: CAM.fit([-1.0, 1.4, 0.4], { w: 3.8, a0: -18, a1: -2, e0: 4, e1: 10, push: 0.16 }),
          act: (S, u, f) => { H.lid.rotation.x = -1.9 * E.back(E.prog(f, 0, 9)); H.coinsIn.position.y = 0.5 + 0.12 * Math.sin(f * 0.5);
            S.pop("coin", 0, 40, { x: -1.9, y: 1.3, z: 1.6, w: 0.5, h: 0.5, rise: 1.6, spin: 6, pop: false }); S.pop("coin", 3, 40, { x: -2.3, y: 1.2, z: 1.7, w: 0.4, h: 0.4, rise: 1.9, spin: -5, pop: false });
            S.pop("sparks", 2, 16, { x: -2.0, y: 1.0, z: 1.5, w: 1.6, h: 1.2 }); S.kick(3, 0.08);
            S.pop("label", 8, 42, { x: -0.6, y: 2.75, z: 0.6, w: 1.5, h: 0.4, text: "UNTIL 2001", bg: GOLD, col: INK, hold: true }); } },
        // 1 · Wall Street priced stocks: whip to the 1996 trading post, Sal shouting a price, quote screen
        { set: "floor", word: [0, "Wall"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([0, 2.0, -1.6], { w: 4.2, a0: -12, a1: -2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.quote.draw({ mode: "price" }); S.actor("sal", { x: -0.9, z: -0.7, expr: "laugh", prop: "up", look: 0.2 });
            S.pop("label", S.a + 4, 46, { x: 1.2, y: 1.85, z: -1.0, w: 1.3, h: 0.32, text: "WALL STREET", bg: "#1d3f8a", col: "#ffffff" }); } },
        // 2 · like pirate treasure: whip to the colonial wharf at sunset, ship behind, a silver coin flips in the air
        { set: "wharf", word: [0, "like"], trans: "whip", dir: 1, light: "sunset", cam: CAM.fit([-0.6, 1.9, -0.6], { w: 4.6, a0: 18, a1: 8, elev: 6, push: 0.1 }),
          act: (S, u, f) => { S.actor("silas", { x: 0.0, y: 0.8, z: -0.2, expr: "grin", prop: "up", look: 0.3 });
            S.pop("coin", S.a, 30, { x: 0.3, y: 2.6, z: 0.2, w: 0.45, h: 0.45, rise: 0.6, spin: 8, pop: false });
            S.pop("label", tTre - 2, 30, { x: -2.0, y: 3.3, z: -0.4, w: 1.6, h: 0.4, text: "TREASURE", bg: GOLD, col: INK }); } },
        // 3 · In eighths: top-down close on the stump, the silver dollar CHOPS apart into eight wedges
        { set: "wharf", word: [0, "In"], light: "sunset", steady: true, coc: 11, cam: CAM.fit([0, 1.52, 0.6], { w: 1.3, a0: -4, a1: 6, elev: 62, push: 0.1 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tEi, tEi + 10)); spread(H.coin, 0.2 * k, 0, 0.3 * k); S.kick(tEi, 0.12);
            S.pop("impact", tEi, 24, { x: 0.15, y: 1.65, z: 0.9, w: 0.9, h: 0.36, text: "CHOP!" }); S.pop("label", tEi + 6, 26, { x: 0, y: 1.75, z: 0.25, w: 0.7, h: 0.22, text: "1/8 × 8", bg: CREAM, col: INK }); } },
        // 4 · Picture a Spanish silver dollar: dissolve — the whole coin spins on the stump, name label
        { set: "wharf", beat: 1, trans: "dissolve", light: "sunset", coc: 10, cam: CAM.fit([0, 1.6, 0.6], { w: 1.6, a0: 14, a1: 2, elev: 22, push: 0.12 }),
          act: (S, u, f) => { H.coin.g.rotation.y = f * 0.08; H.coin.g.position.y = 1.52 + 0.05 * Math.abs(Math.sin(f * 0.2));
            S.pop("label", tSil - 2, 50, { x: 0, y: 2.2, z: 0.7, w: 1.4, h: 0.3, text: "SPANISH SILVER DOLLAR", bg: PAPER, col: "#5a2a1a", hold: true }); S.pop("sparks", tSil, 14, { x: 0, y: 1.7, z: 0.7, w: 0.8, h: 0.5 }); } },
        // 5 · Colonists chopped it into eight bits: Silas raises his arm, CHOP, the wedges slide apart, 8 BITS
        { set: "wharf", word: [1, "Colonists"], light: "sunset", cam: CAM.fit([0, 1.85, 0.3], { w: 2.1, a0: -14, a1: -4, elev: 10, push: 0.1 }),
          act: (S, u, f) => { const up = f < tChop; S.actor("silas", { x: 0.0, y: 0.8, z: -0.25, expr: up ? "stern" : "grin", prop: up ? "up" : "fists", look: 0 });
            const k = E.back(E.prog(f, tEight - 4, tBits)); spread(H.coin, 0.2 * k, 0, 0.4 * k); S.kick(tChop + 2, 0.1);
            S.pop("impact", tChop + 2, 20, { x: 0.5, y: 2.3, z: 0.7, w: 0.8, h: 0.34, text: "CHOP!" });
            S.pop("label", tBits - 2, 34, { x: 0, y: 1.9, z: 1.0, w: 0.8, h: 0.26, text: "8 BITS", bg: GOLD, col: INK }); } },
        // 6 · Wall Street counted that way for two centuries: whip to the price staircase, wide, label
        { set: "stairs", beat: 2, trans: "whip", dir: -1, light: K.backdrop(VIO), cam: CAM.fit([0, 1.4, -0.6], { w: 4.2, a0: 14, a1: 2, elev: 8, push: 0.08 }),
          act: (S, u, f) => { H.steps.forEach((g, i) => { const k = E.back(E.prog(f, S.a + i * 4, S.a + i * 4 + 10)); g.scale.y = Math.max(0.01, k); });
            S.pop("label", tCent - 6, 40, { x: 0, y: 3.05, z: -0.4, w: 2.0, h: 0.36, text: "200+ YEARS", bg: GOLD, col: INK, hold: true }); } },
        // 7 · Imagine you're…: whip to Tony's 1996 kitchen, YOU tag
        { set: "kitchen", beat: 3, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0, 1.5, -0.6], { w: 3.4, a0: -14, a1: -4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { S.actor("tony", { x: 0.4, z: -0.2, expr: "grin", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.3), look: 0 });
            S.pop("label", S.a + 4, 40, { x: 0.4, y: 2.25, z: -0.1, w: 0.6, h: 0.26, text: "YOU", bg: GOLD, col: INK, hold: true }); } },
        // 8 · Two-Bit Tony in 1996: medium on Tony with the stock page, name tag
        { set: "kitchen", word: [3, "Two-Bit"], light: "interior", coc: 8, cam: CAM.fit([0.3, 1.4, -0.3], { w: 1.7, a0: 12, a1: 4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("tony", { x: 0.4, z: -0.2, expr: "smile", prop: "paper", look: -0.2 });
            S.pop("label", tTony - 4, 50, { x: 0.4, y: 2.2, z: -0.05, w: 1.2, h: 0.28, text: "TWO-BIT TONY", bg: "#7a3aa8", col: "#ffffff", hold: true }); } },
        // 9 · buying your first shares: top insert on the stock page; Tony's bubble "Buy!"
        { set: "kitchen", word: [3, "buying"], trans: "dissolve", light: "interior", steady: true, coc: 11, cam: CAM.fit([0.1, 0.8, -0.9], { w: 0.95, a0: -4, a1: 4, elev: 66, push: 0.08 }),
          act: (S, u, f) => { H.paper.draw({}); S.pop("ring", tShares - 4, 28, { x: 0.1, y: 0.86, z: -1.12, w: 0.55, h: 0.14 }); S.say("Buy!", tBuy + 4, 28, { x: 0.1, y: 1.0, z: -0.75, w: 0.45, h: 0.28 }); } },
        // 10 · The price? Sixteen and three-eighths: whip to the post, quote screen 16 3/8, Sal points
        { set: "floor", beat: 4, trans: "whip", dir: -1, light: "office", cam: CAM.fit([0, 2.3, -1.8], { w: 3.3, a0: 8, a1: -2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.quote.draw({ mode: "price" }); S.actor("sal", { x: -0.9, z: -0.7, expr: "grin", prop: "point", look: 0.4 });
            S.pop("word", tThree, 26, { x: 0.6, y: 3.9, z: -2.4, w: 1.4, h: 0.4, text: "3/8!", col: GOLD }); } },
        // 11 · The smallest step: push THROUGH the screen into the price staircase, Tony on the 16 1/4 step
        { set: "stairs", beat: 5, trans: "zoom", light: K.backdrop(VIO), cam: CAM.fit([-0.2, 1.6, -0.6], { w: 3.8, a0: -10, a1: 2, elev: 6, push: 0.12 }),
          act: (S, u, f) => { S.actor("tony", { x: stepX(2), y: stepY(2), z: -0.6, expr: "nervous", prop: "point", look: 0.4 });
            S.pop("label", tOne - 4, 40, { x: 0.4, y: 2.85, z: -0.4, w: 1.4, h: 0.32, text: "ONE STEP = 1/8", bg: GOLD, col: INK, hold: true }); S.pop("arrow", tOne, 30, { x: stepX(3), y: stepY(3) + 0.4, z: 0.1, w: 0.3, h: 0.5, dir: "up" }); } },
        // 12 · Twelve and a half cents: close on the riser between two steps, 12.5¢
        { set: "stairs", word: [5, "Twelve"], light: K.backdrop(VIO), steady: true, coc: 10, cam: CAM.fit([stepX(3) - 0.4, stepY(3) - 0.1, 0.0], { w: 1.5, a0: 8, a1: 2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.pop("label", tTw, 44, { x: stepX(3) - 0.35, y: stepY(3) + 0.25, z: 0.15, w: 0.8, h: 0.32, text: "12.5¢", bg: RED, col: "#ffffff", hold: true }); S.pop("sparks", tCents5, 14, { x: stepX(3) - 0.4, y: stepY(3), z: 0.1, w: 0.8, h: 0.5 }); } },
        // 13 · Sellers ask an eighth above the bid: dissolve to the post, BID / ASK quote, Sal tags himself SELLER
        { set: "floor", beat: 6, trans: "dissolve", light: "office", cam: CAM.fit([0, 2.2, -1.8], { w: 3.4, a0: -8, a1: 2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.quote.draw({ mode: "quote", gap: f >= tAbove }); S.actor("sal", { x: 1.0, z: -0.7, expr: "grin", prop: "point", look: -0.5 });
            S.pop("label", tSell, 40, { x: 1.0, y: 2.1, z: -0.6, w: 0.9, h: 0.26, text: "SELLER", bg: RED, col: "#ffffff" }); } },
        // 14 · so you pay that gap: Tony hops up one step, coins spill from his pocket into the gap, kick on "gap."
        { set: "stairs", word: [6, "so"], light: K.backdrop(VIO), cam: CAM.fit([stepX(2.5), 1.7, -0.6], { w: 2.6, a0: 10, a1: 0, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, S.a, tGap)); const x = stepX(2) + 0.8 * k, y = stepY(2) + 0.35 * k + 0.35 * Math.sin(Math.PI * k);
            S.actor("tony", { x, y, z: -0.6, expr: f >= tGap ? "shock" : "nervous", prop: "fists", look: 0.2 }); S.kick(tGap, 0.08);
            S.pop("coin", tGap - 6, 26, { x: stepX(2.5), y: stepY(2.5), z: 0.1, w: 0.25, h: 0.25, rise: -0.8, spin: 5, pop: false });
            S.pop("impact", tGap, 22, { x: stepX(2.5), y: stepY(3) + 1.1, z: 0.2, w: 0.9, h: 0.36, text: "-12.5¢" }); } },
        // 15 · Why would the richest market count in chopped-up coins?: kitchen at night, Tony puzzled, question mark
        { set: "kitchen", beat: 7, trans: "dissolve", light: "night", cam: CAM.fit([0.4, 1.4, -0.2], { h: 1.9, a0: -10, a1: -2, elev: 2, push: 0.14 }), coc: 9,
          act: (S, u, f) => { S.actor("tony", { x: 0.4, z: -0.2, expr: f >= tCoins ? "nervous" : "neutral", prop: "chin", look: 0 });
            S.pop("question", tCoins - 6, 36, { x: 0.85, y: 2.15, z: 0.0, w: 0.35, h: 0.5, hold: true }); S.pop("coin", tCoins - 2, 28, { x: 0.0, y: 1.9, z: 0.1, w: 0.3, h: 0.3, spin: 4 }); } },
        // 16 · You see, think of a quarters-only vending machine: whip into the laundromat, wide
        { set: "laundro", beat: 8, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([-0.2, 1.4, -1.6], { w: 4.6, a0: -14, a1: -2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { blink(f); S.actor("tony", { x: -0.5, z: -0.6, mode: "stroll", phase: f * 0.05, expr: "smile", look: 0.4 }); } },
        // 17 · quarters-only: insert on the coin slot and the QUARTERS ONLY sign
        { set: "laundro", word: [8, "quarters-only"], light: "interior", steady: true, coc: 11, cam: CAM.fit([0.7, 1.0, -1.45], { w: 1.0, a0: 6, a1: -2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { blink(f); S.pop("label", tQ + 2, 40, { x: 0.7, y: 1.35, z: -1.3, w: 0.5, h: 0.18, text: "25¢", bg: GOLD, col: INK }); S.pop("ring", tMach - 4, 20, { x: 1.05, y: 0.72, z: -1.4, w: 0.3, h: 0.3 }); } },
        // 18 · Gum costs fifteen cents: Tony drops a quarter, a gumball rolls into the tray, 15¢
        { set: "laundro", beat: 9, light: "interior", cam: CAM.fit([0.3, 1.4, -1.2], { w: 2.4, a0: 16, a1: 8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { blink(f); S.actor("tony", { x: -0.1, z: -1.0, expr: "grin", prop: "point", look: 0.5 });
            S.pop("coin", tGum, 16, { x: 1.05, y: 0.9, z: -1.3, w: 0.2, h: 0.2, rise: -0.25, spin: 3, pop: false });
            H.gum.visible = f >= tGum + 14; H.gum.position.y = 0.45 + 0.1 * Math.abs(Math.sin(f * 0.4)) * (1 - E.prog(f, tGum + 14, tGum + 30));
            S.pop("label", tFif, 36, { x: 0.7, y: 2.4, z: -1.3, w: 0.8, h: 0.3, text: "GUM 15¢", bg: "#ff6a8a", col: "#ffffff" }); } },
        // 19 · The machine keeps ten: close on the machine's smug face, it hums; KEEPS 10¢; Tony stares
        { set: "laundro", word: [9, "The"], light: "interior", coc: 9, cam: CAM.fit([0.4, 1.55, -1.4], { w: 1.8, a0: -10, a1: -2, elev: 2, push: 0.12 }),
          act: (S, u, f) => { const sm = f >= tKeeps; H.smile.scale.x = sm ? 1.3 : 1; H.smile.rotation.z = sm ? 0.0 : 0; H.eyes.forEach((e) => { e.scale.y = sm ? 0.45 : 1; });
            S.actor("tony", { x: 0.0, z: -0.75, expr: f >= tTen ? "shock" : "neutral", look: 0.6 });
            S.pop("word", tKeeps + 6, 30, { x: 1.15, y: 2.2, z: -1.4, w: 0.4, h: 0.4, text: "♪", col: GOLD, rise: 0.3 });
            S.pop("label", tTen - 2, 34, { x: 0.7, y: 2.3, z: -1.3, w: 1.0, h: 0.3, text: "KEEPS 10¢", bg: RED, col: "#ffffff" }); } },
        // 20 · Wide steps work the same way: whip to the post, Sal rounds the price up with a grin
        { set: "floor", beat: 10, trans: "whip", dir: -1, light: "office", cam: CAM.fit([0.2, 2.2, -2.0], { w: 3.4, a0: 12, a1: 2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.quote.draw({ mode: "quote", gap: true }); S.actor("sal", { x: 0.3, z: -0.7, expr: "grin", prop: "up", look: 0.2 });
            S.pop("arrow", tWide + 6, 30, { x: 1.4, y: 3.1, z: -2.3, w: 0.4, h: 0.7, dir: "up" }); } },
        // 21 · the middleman keeps the difference: close on Sal dropping coins into his jar, MIDDLEMAN tag
        { set: "floor", word: [10, "the", 1], light: "office", coc: 9, cam: CAM.fit([0.8, 1.5, -1.0], { w: 2.0, a0: 14, a1: 6, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("sal", { x: 0.45, z: -0.7, expr: f >= tDiff ? "laugh" : "grin", prop: "hold", look: 0.5 });
            H.jarCoins.scale.y = 1 + 3 * E.prog(f, tMid, tDiff + 6); H.jarCoins.position.y = 0.02 + 0.09 * E.prog(f, tMid, tDiff + 6);
            S.pop("coin", tDiff - 6, 14, { x: 1.3, y: 1.8, z: -1.4, w: 0.18, h: 0.18, rise: -0.4, spin: 4, pop: false }); S.pop("coin", tDiff + 2, 14, { x: 1.3, y: 1.8, z: -1.4, w: 0.18, h: 0.18, rise: -0.4, spin: -4, pop: false });
            S.pop("label", tMid, 44, { x: 0.45, y: 2.25, z: -0.6, w: 1.1, h: 0.26, text: "MIDDLEMAN", bg: GOLD, col: INK, hold: true }); } },
        // 22 · In ninety-seven it shrank to a sixteenth: dissolve to the staircase, the eighth-steps give way to sixteenth-steps
        { set: "stairs", beat: 11, trans: "dissolve", light: K.backdrop("#2a3a6a"), cam: CAM.fit([-0.4, 1.5, -0.6], { w: 4.4, a0: -8, a1: 4, elev: 8, push: 0.08 }),
          act: (S, u, f) => { const on = f >= tShr; H.steps.forEach((g) => { g.visible = !on; }); H.sixteen.visible = on; S.kick(tShr, 0.06); S.pop("puff", tShr, 16, { x: 0, y: 1.0, z: 0.4, w: 4.0, h: 1.2 });
            S.actor("tony", { x: on ? -2.2 + 4 * 0.4 : stepX(1), y: on ? 0.35 + 4 * 0.175 : stepY(1), z: -0.6, expr: on ? "grin" : "neutral", look: 0.3 });
            S.pop("label", tShr + 4, 40, { x: 0.3, y: 3.05, z: -0.4, w: 1.9, h: 0.36, text: "1997 · 1/16", bg: "#8ad0f0", col: INK, hold: true }); } },
        // 23 · Then, in January 2001: SMASH to the post at neon night, JAN 2001
        { set: "floor", beat: 12, trans: "smash", light: "neon", cam: CAM.fit([0, 2.3, -1.6], { w: 4.6, a0: -10, a1: 2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.quote.draw({ mode: "price", yr: "2001", night: true }); S.actor("sal", { x: -0.6, z: -0.7, expr: "nervous", prop: "hold", look: 0.3 });
            S.pop("label", tJan - 2, 50, { x: 0.9, y: 1.9, z: -1.0, w: 1.3, h: 0.34, text: "JAN. 2001", bg: GOLD, col: INK, hold: true }); } },
        // 24 · the New York Stock Exchange: medium on Sal, a plaque label
        { set: "floor", word: [12, "New"], light: "neon", coc: 9, cam: CAM.fit([-0.6, 1.55, -0.7], { w: 1.9, a0: 12, a1: 4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.quote.draw({ mode: "price", yr: "2001", night: true }); S.actor("sal", { x: -0.6, z: -0.7, expr: "shock", prop: "shrug", look: 0 });
            S.pop("label", tNew, 40, { x: -0.6, y: 2.3, z: -0.6, w: 1.6, h: 0.3, text: "NEW YORK STOCK EXCHANGE", bg: "#1d3f8a", col: "#ffffff", hold: true }); } },
        // 25 · switched to pennies: the screen flips 16 3/8 → 16.38, confetti, PENNIES!
        { set: "floor", word: [12, "switched"], trans: "whip", dir: 1, light: "neon", cam: CAM.fit([0, 2.95, -2.5], { w: 2.9, a0: -6, a1: 2, elev: 0, push: 0.12 }),
          act: (S, u, f) => { H.quote.draw({ mode: f >= tSw + 8 ? "dec" : "price", yr: "2001", night: true }); S.kick(tSw + 8, 0.08);
            S.pop("confetti", tPen - 4, 34, { x: 0, y: 3.9, z: -2.2, w: 3.0, h: 1.6, pop: false }); S.pop("impact", tPen, 26, { x: 0, y: 2.05, z: -2.2, w: 1.4, h: 0.45, text: "PENNIES!" }); } },
        // 26 · Sixteen and three-eighths: insert on the old quote, about to change
        { set: "floor", beat: 13, light: "neon", steady: true, coc: 10, cam: CAM.fit([0, 2.95, -2.55], { w: 2.0, a0: 4, a1: -2, elev: 0, push: 0.14 }),
          act: (S, u, f) => { H.quote.draw({ mode: "price", yr: "16 3/8 …", night: true }); S.pop("ring", W(13, "three-eighths") - 2, 26, { x: 0, y: 2.95, z: -2.5, w: 1.6, h: 0.6 }); } },
        // 27 · became sixteen thirty-eight: the staircase melts into a smooth penny ramp, Tony strolls up it
        { set: "stairs", word: [13, "became"], trans: "dissolve", light: K.backdrop(VIO), cam: CAM.fit([0, 1.6, -0.6], { w: 4.4, a0: 10, a1: 0, elev: 8, push: 0.08 }),
          act: (S, u, f) => { H.steps.forEach((g) => { g.visible = false; }); H.ramp.visible = true; const k = E.prog(f, S.a, S.a + 60); const i = 4 + 18 * k;
            S.actor("tony", { x: -2.35 + i * 0.1, y: 0.35 + i * 0.0437, z: -0.6, mode: "stroll", phase: f * 0.06, expr: "laugh" });
            S.pop("label", t38 - 4, 40, { x: -0.3, y: 0.55, z: 0.5, w: 2.1, h: 0.36, text: "16 3/8 → 16.38", bg: GOLD, col: INK, hold: true }); } },
        // 28 · The machine finally gave change: whip to the laundromat — the gum machine SPITS coins, CHANGE!, kick on "change."
        { set: "laundro", word: [13, "machine"], trans: "whip", dir: -1, light: (u, lf, f) => (f >= tChg ? K.light("golden") : K.light("interior")),
          cam: CAM.fit([0.4, 1.3, -1.2], { w: 2.6, a0: -12, a1: -4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const out = f >= tChg; H.eyes.forEach((e) => { e.scale.y = out ? 1.4 : 1; }); H.smile.scale.x = out ? 0.6 : 1; H.smile.scale.y = out ? 3 : 1;
            S.actor("tony", { x: -0.3, z: -0.8, expr: out ? "laugh" : "nervous", prop: out ? "up" : "point", look: 0.6 }); S.kick(tChg, 0.22);
            S.pop("coin", tChg, 26, { x: 0.7, y: 0.5, z: -1.2, w: 0.3, h: 0.3, rise: 1.4, spin: 8, pop: false }); S.pop("coin", tChg + 2, 26, { x: 0.5, y: 0.5, z: -1.1, w: 0.25, h: 0.25, rise: 1.7, spin: -7, pop: false });
            S.pop("coin", tChg + 4, 24, { x: 0.9, y: 0.5, z: -1.1, w: 0.28, h: 0.28, rise: 1.2, spin: 6, pop: false }); S.pop("burst", tChg, 16, { x: 0.7, y: 0.6, z: -1.2, w: 1.4, h: 1.0 });
            S.pop("impact", tChg, 26, { x: 0.6, y: 2.45, z: -1.2, w: 1.3, h: 0.46, text: "CHANGE!" }); } },
        // 29 · Follow…: calm laundromat, Tony faces us, pleased, pointing up at the follow card, framed low
        { set: "laundro", word: [14, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0, 2.25, 0.6], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { blink(f); H.suds.visible = false; S.actor("tony", { x: 0, z: 0.75, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
