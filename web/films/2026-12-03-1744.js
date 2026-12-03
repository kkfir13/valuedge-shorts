// "The Yawn Was the Discount" — Shelby Cullom Davis and the double play, 1947-1994.
// Sources: Morningstar (1947, Kathryn's $50,000, 1947-49 Dow -24% vs seven insurers x4+, 4x earnings in 1950 -> 15-20x a decade
// later, earnings x4, the Davis Double Play, ~$900M), Institutional Investor "Family Affair" ($50,000 from his wife, deputy
// superintendent of insurance, seven stocks quadrupled while the Dow fell 24%, ~$900M), GuruFocus (4x -> 15-20x, earnings x4,
// double play), American Antiquarian Society memorial (Dewey's first deputy superintendent of insurance 1944-47; died 1994).
// Invented for illustration: Lou the yawning broker, the day-old bread cart, the price machine, the fixer-upper street, the crowd.
// Worlds: 1947 Wall Street cobbles with a DAY-OLD bread cart of INSURANCE loaves; the insurance department's ledger archive;
// the Davis kitchen (checkered cloth, seven coin stacks); a mint-green stage with the PRICE MACHINE (PROFIT x MULTIPLE towers
// and a gold PRICE tower); a village street where a shabby cottage gets fixed up as people arrive; a 1959 skyline plaza.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#e0403a", GREEN = "#2fae5a", BLUE = "#3a6ab8", BREAD = "#c98a3e";
  const MINT = K.backdrop("#3f8f7a");

  const tt = (B, s, bg, fg, pw, ph, font = "Arial Black") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
    g.fillStyle = bg; g.fillRect(0, 0, w, h); const lines = s.split("\n"); let fs = Math.round((h * 0.62) / lines.length); g.font = `bold ${fs}px ${font}`;
    const mw = Math.max(...lines.map((l) => g.measureText(l).width)); if (mw > w * 0.86) fs = Math.floor((fs * w * 0.86) / mw);
    g.font = `bold ${fs}px ${font}`; g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12 + 4));
    const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const fit = (c, txt, x, y, fs, maxw, col, font = "Arial Black") => { c.font = `bold ${fs}px ${font}`; const m = c.measureText(txt).width; if (m > maxw) fs = Math.floor((fs * maxw) / m);
    c.fillStyle = col; c.font = `bold ${fs}px ${font}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, x, y); };
  const board = (bg, fg) => (c, w, h, q) => { c.fillStyle = q.bg ?? bg; c.fillRect(0, 0, w, h); fit(c, q.t ?? "", w / 2, h * 0.53, Math.round(h * 0.62), w * 0.9, q.c ?? fg); };

  // a loaf of bread with an INSURANCE band
  const loaf = (B, x, y, z, s = 1, parent) => { const g = B.grp(x, y, z, 0, s, parent); B.ball(0.32, BREAD, 0, 0.16, 0, { in: g, sy: 0.55, sx: 1.5 });
    for (const k of [-0.22, 0, 0.22]) B.box(0.04, 0.03, 0.3, "#e8c08a", k, 0.3, 0, { in: g, ry: 0.5 });
    B.plate(0.5, 0.13, tt(B, "INSURANCE", "#f4efe2", INK, 0.5, 0.13), 0, 0.15, 0.27, { in: g, d: 0.01 }); return B.dyn(g); };

  return {
    cast: {
      davis: { jacket: "#2f3a5a", pants: "#2f3a5a", boots: "#2a2020", hat: "hair", hair: "#4a3424", skin: "#f2c8a0", buttons: "#e8e0c8" },
      kathryn: { jacket: "#3f7a6a", pants: "#3f7a6a", boots: "#5a2a2a", hat: "hair", hair: "#6a3a24", dress: "#3f7a6a", skin: "#f5d0b0", buttons: "#f2c14e" },
      lou: { jacket: "#8a8a92", pants: "#4a4a52", boots: "#2a2020", hat: "bowler", skin: "#f0c09a", moustache: "#3a2a1a", buttons: "#d8d0c0" },
      ann: { jacket: "#c25a3a", pants: "#3b3f52", boots: "#3a2418", hat: "hair", hair: "#2a1a14", dress: "#c25a3a", skin: "#c99067" },
      bob: { jacket: "#5d7a3a", pants: "#3b3f52", boots: "#4a3426", hat: "tophat", skin: "#ecd0b6" },
      ted: { jacket: "#6a4a8a", pants: "#2f3a4a", boots: "#2a2020", hat: "cap", cap: "#e2453c", skin: "#a8724a" },
    },
    sets: {
      // 1947 Wall Street: cobbles, brownstone/brick facades, the DAY-OLD bread cart with INSURANCE loaves, the DOW board
      wallst: (B) => {
        B.set.street({ style: ["victorian", "brick"], signs: ["WALL ST.", "BROKERS", "TRUST CO.", "BONDS", "STOCKS", "EXCHANGE"], ground: "cobble", length: 40, seed: 7 });
        // the cart
        B.box(1.8, 0.12, 1.0, "planks:#8a5a34", 0, 0.62, 0); for (const sx of [-0.9, 0.9]) B.box(0.06, 0.35, 1.0, "planks:#7a4a2a", sx, 0.74, 0); B.box(1.8, 0.35, 0.06, "planks:#7a4a2a", 0, 0.74, -0.5); B.box(1.8, 0.35, 0.06, "planks:#7a4a2a", 0, 0.74, 0.5);
        for (const sx of [-0.75, 0.75]) B.cyl(0.32, 0.32, 0.06, "#4a2e1c", sx, 0.32, 0.55, { rz: Math.PI / 2, seg: 18 });
        for (const sx of [-0.75, 0.75]) B.cyl(0.32, 0.32, 0.06, "#4a2e1c", sx, 0.32, -0.55, { rz: Math.PI / 2, seg: 18 });
        H.loaves = [[-0.5, 0.15], [0.05, 0.2], [0.55, 0.1], [-0.25, -0.2], [0.35, -0.22]].map(([x, z], i) => loaf(B, x, 0.68 + (i > 2 ? 0.12 : 0), z, 0.9));
        B.box(0.06, 1.3, 0.06, "#5a3a24", -0.85, 0.68, -0.45); B.box(0.06, 1.3, 0.06, "#5a3a24", 0.85, 0.68, -0.45);
        B.plate(1.7, 0.36, tt(B, "DAY-OLD", "#f4efe2", RED, 1.7, 0.36), 0, 1.85, -0.45, { d: 0.03, edge: "#5a3a24" });
        H.fly = loaf(B, 0, 3, 0, 0.9); H.fly.visible = false; H.fly.userData.base.v = false;
        // the big hanging price tag for the payoff
        H.tag = B.dyn(B.plate(1.3, 0.62, tt(B, "DISCOUNT", GOLD, INK, 1.3, 0.62), 0, 5, 0.1, { d: 0.06, edge: "#5a3a24" })); H.tag.visible = false; H.tag.userData.base.v = false;
        // DOW board on the right facade side
        H.dow = live(B, 1.5, 0.9, 3.0, 2.2, -2.0, (c, w, h, q) => { c.fillStyle = "#14161c"; c.fillRect(0, 0, w, h); fit(c, "THE DOW", w / 2, h * 0.2, Math.round(h * 0.22), w * 0.8, "#f4efe2");
          fit(c, q.p ?? "1947", w / 2, h * 0.64, Math.round(h * 0.44), w * 0.85, q.c ?? "#5cf08f"); }, { frame: GOLD, init: {}, ry: -0.5 });
        B.prop.lampPost({ x: -2.6, z: -1.6 });
        B.lamp(0, 5, 3, "#fff0d8", 2.0, 14);
      },
      // the insurance department's ledger archive: books, filing cabinets, a desk with a green lamp and an open ledger
      archive: (B) => {
        B.set.room({ style: "library", w: 8, d: 7, h: 3.4, door: false, windows: [2.6] });
        B.prop.desk({ x: 0, z: -1.9, w: 2.2, col: "floor:#6a4630" });
        B.prop.lamp({ kind: "desk", x: -0.75, y: 0.78, z: -2.1, glow: "#c8ffb0" });
        H.ledger = live(B, 0.9, 0.6, 0.15, 0.8, -1.75, (c, w, h, q) => { c.fillStyle = "#f6efd8"; c.fillRect(0, 0, w, h); c.strokeStyle = "#9ab8d8"; c.lineWidth = 3;
            for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(0, i * h / 8); c.lineTo(w, i * h / 8); c.stroke(); } c.fillStyle = "#8a5a3a"; c.fillRect(w / 2 - 6, 0, 12, h);
            const rows = ["BONDS", "MORTGAGES", "PROFITS"]; rows.forEach((r, i) => { const on = (q.n ?? 0) > i; fit(c, r, w * 0.27, h * (0.25 + i * 0.25), Math.round(h * 0.13), w * 0.4, INK, "Arial");
              if (on) fit(c, "SAFE ✓", w * 0.75, h * (0.25 + i * 0.25), Math.round(h * 0.14), w * 0.4, GREEN); }); },
          { frame: "#5a2a1a", init: {}, rx: -1.2 });
        for (const x of [-3.0, -2.3]) { B.box(0.65, 1.5, 0.6, "metal:#7a8a7a", x, 0, -3.1); for (let k = 0; k < 4; k++) B.box(0.5, 0.05, 0.02, "#c9a44a", x, 0.25 + k * 0.33, -2.79); }
        B.plate(1.9, 0.42, tt(B, "N.Y. INSURANCE DEPT.", "#f4efe2", "#3a2a1a", 1.9, 0.42), 1.2, 2.55, -3.45, { d: 0.03, edge: "#5a3a24" });
        H.year = live(B, 0.9, 0.42, -1.4, 2.55, -3.45, board("#2a3a2a", "#f4efe2"), { frame: "#5a3a24", init: { t: "1947" } });
        B.prop.chair({ x: 0.2, z: -1.15, ry: Math.PI, col: "#5a2a1a" }); B.prop.rug({ x: 0, z: -0.6, w: 3, d: 2, col: "#6a2a2a" });
        B.lamp(0, 3.1, 0.6, "#fff0d0", 1.6, 9);
      },
      // the Davis kitchen, 1947: checkered tablecloth, ice box, seven coin stacks that grow, a money bag
      kitchen: (B) => {
        B.set.room({ style: "kitchen", w: 7, d: 6, h: 3.0, door: false, windows: [1.6] });
        B.prop.table({ x: 0, z: -1.2, w: 1.8, d: 0.9, h: 0.78, col: "tiles:#f4f0e6:#d84a3a" });
        B.box(0.8, 1.7, 0.7, "#e8e8e0", -2.6, 0, -2.6); B.box(0.05, 0.4, 0.05, "#9aa2aa", -2.25, 1.1, -2.24);
        B.box(2.0, 0.9, 0.6, "#5a9ab0", 1.9, 0, -2.65); B.box(2.0, 0.05, 0.62, "#f4efe2", 1.9, 0.9, -2.65);
        H.stacks = [-0.66, -0.44, -0.22, 0, 0.22, 0.44, 0.66].map((x) => B.prop.coinStack({ x, y: 0.78, z: -1.1, r: 0.085, n: 12 }));
        H.bag = B.prop.moneyBag({ x: 0.55, y: 0.78, z: -1.45, size: 0.45 });
        B.prop.plant({ x: 3.0, z: -2.4 }); B.lamp(0, 2.8, 0.8, "#fff2d8", 1.6, 9);
      },
      // mint stage (metaphor): the PRICE MACHINE — PROFIT and MULTIPLE towers, a big ×, and a gold PRICE tower behind
      machine: (B) => {
        B.set.stage({ floor: "#2c6a5a", back: "#3f8f7a" });
        B.box(4.2, 0.35, 1.6, "metal:#5a6a72", 0, 0, 0); B.box(4.0, 0.05, 1.5, "metal:#c9a44a", 0, 0.35, 0);
        H.prof = B.dyn(B.box(0.9, 1, 0.9, GREEN, -1.3, 0.4, 0)); H.mult = B.dyn(B.box(0.9, 1, 0.9, BLUE, 1.3, 0.4, 0));
        H.plab = live(B, 1.2, 0.36, -1.3, 1.6, 0.5, board(GREEN, "#ffffff"), { frame: "#1a3a2a", init: { t: "PROFIT" } });
        H.mlab = live(B, 1.2, 0.36, 1.3, 1.6, 0.5, board(BLUE, "#ffffff"), { frame: "#1a2a4a", init: { t: "MULTIPLE" } });
        H.times = B.dyn(B.plate(0.5, 0.5, tt(B, "×", GOLD, INK, 0.5, 0.5), 0, 0.75, 0.8, { d: 0.08, edge: "#8a6a1a" }));
        H.price = B.dyn(B.box(1.2, 1, 1.2, "metal:#e8b83a", 0, 0, -2.6)); B.box(1.6, 0.3, 1.6, "metal:#5a6a72", 0, 0, -2.6);
        H.prlab = live(B, 1.5, 0.42, 0, 1.5, -1.95, board(GOLD, INK), { frame: "#8a6a1a", init: { t: "PRICE" } });
        for (const x of [-3.2, 3.2]) B.prop.pedestal({ x, z: -1.5, r: 0.45, h: 0.5, col: "#2c5a4a", trim: GOLD });
        B.lamp(0, 6, 4, "#f0fff4", 4, 18);
      },
      // village street (analogy): a shabby grey cottage that gets fixed up, bright and painted, as people arrive
      village: (B) => {
        B.set.street({ style: "village", signs: ["", "", "", ""], ground: "cobble", length: 30, seed: 4 });
        const house = (fixed) => { const g = B.grp(0, 0, -5, 0, 1); const wall = fixed ? "plaster:#f2c14e" : "planks:#8a8478", roof = fixed ? "#d84a3a" : "#5a5650";
          B.box(3.0, 2.2, 2.4, wall, 0, 0, 0, { in: g }); B.cone(2.3, 1.3, roof, 0, 2.2, 0, { in: g, seg: 4, ry: Math.PI / 4 });
          B.box(0.8, 1.4, 0.06, fixed ? "planks:#3a6ab8" : "planks:#5a4a3a", 0, 0, 1.21, { in: g });
          for (const sx of [-0.95, 0.95]) B.plate(0.6, 0.6, fixed ? tt(B, "", "#ffe9a0", INK, 0.6, 0.6) : tt(B, "", "#3a3a40", INK, 0.6, 0.6), sx, 1.2, 1.22, { in: g, d: 0.02, edge: fixed ? "#ffffff" : "#5a4a3a" });
          if (!fixed) { B.box(0.75, 0.08, 0.04, "planks:#a89a80", -0.95, 1.2, 1.26, { in: g }); B.box(0.75, 0.08, 0.04, "planks:#a89a80", 0.95, 1.2, 1.26, { in: g }); }
          else { B.prop.plant({ x: -1.2, z: 1.5, in: g }); B.prop.plant({ x: 1.2, z: 1.5, in: g }); }
          return B.dyn(g); };
        H.shabby = house(false); H.fixed = house(true); H.fixed.visible = false; H.fixed.userData.base.v = false;
        H.sold = B.dyn(B.plate(1.0, 0.4, tt(B, "FOR SALE", "#f4efe2", RED, 1.0, 0.4), 1.9, 1.1, -3.4, { d: 0.04, edge: "#5a3a24" }));
        B.box(0.06, 1.1, 0.06, "#5a3a24", 1.9, 0, -3.42);
        B.lamp(0, 6, 3, "#fff0d8", 2, 16);
      },
      // 1959 skyline plaza: modern towers, a tall INSURANCE CO. tower straight ahead with a PRICE board
      plaza: (B) => {
        B.set.city({ seed: 5 });
        B.box(5, 14, 4, "glass:#5f8fb8", 0, 0, -12); B.plate(4.2, 0.9, tt(B, "INSURANCE CO.", "#f4efe2", "#1d3a6a", 4.2, 0.9), 0, 4.2, -9.95, { d: 0.05, edge: GOLD });
        H.pboard = live(B, 3.0, 1.2, 0, 2.2, -9.9, (c, w, h, q) => { c.fillStyle = "#14161c"; c.fillRect(0, 0, w, h); fit(c, q.t ?? "4x EARNINGS", w / 2, h * 0.52, Math.round(h * 0.5), w * 0.9, q.c ?? "#5cf08f"); }, { frame: GOLD, init: {} });
        for (const x of [-3, 3]) B.prop.lampPost({ x, z: -5 }); B.prop.bench({ x: -3.2, z: -2 });
        B.lamp(0, 8, 4, "#fff4e0", 2.5, 24);
      },
    },
    shots: (() => {
      const tFifty = W(0, "fifty"), tNine = W(0, "nine"), tMillion = W(0, "million"), tNobody = W(0, "nobody"), tWanted = W(0, "wanted.");
      const tNineteen = W(1, "nineteen"), tShelby = W(1, "Shelby"), tInsurance1 = W(1, "insurance"), tReg = W(1, "regulator.");
      const tSafe = W(2, "safe"), tBonds = W(2, "bonds,"), tSteady = W(2, "steady"), tProfits = W(2, "profits.");
      const tWeek = W(3, "week-old"), tBread = W(3, "bread.");
      const tSeven4 = W(4, "seven"), tWifes = W(4, "wife's"), tFifty4 = W(4, "fifty"), tThousand = W(4, "thousand.");
      const tDow = W(5, "Dow"), t24 = W(5, "twenty-four"), tYour = W(5, "Your"), tQuad = W(5, "quadruple.");
      const tWhy = W(6, "Why?"), tStarted = W(6, "started.");
      const tSee = W(7, "see,"), tProfit7 = W(7, "profit,"), tTimes7 = W(7, "times"), tPeople = W(7, "people"), tPay = W(7, "pay");
      const tFixing = W(8, "fixing"), tStreet = W(8, "street"), tPopular = W(8, "popular:"), tWin = W(8, "win"), tTwice = W(8, "twice.");
      const tFifty9 = W(9, "fifty,"), tFour9 = W(9, "four"), tEarn9 = W(9, "earnings.");
      const tTen = W(10, "ten"), tQuad10 = W(10, "quadrupled.");
      const tYawned = W(11, "yawned"), tPaid = W(11, "paid"), tFifteen = W(11, "fifteen"), tTwenty = W(11, "twenty"), tTimes11 = W(11, "times.");
      const tDouble = W(12, "double"), tPlay = W(12, "play.");
      const tFour13 = W(13, "Four"), tTimesB = W(13, "times", 1), tFour13b = W(13, "four", 1), tPrice13 = W(13, "price.");
      const tYawn = W(14, "yawn"), tDisc = W(14, "discount.");
      // machine helpers: k = 1 -> base height; returns nothing
      const tower = (m, h, base = 0.4) => { m.scale.y = h; m.position.y = base + h / 2; };
      const machine = (p, m, pr, o = {}) => { tower(H.prof, p); tower(H.mult, m); tower(H.price, pr, 0.3);
        H.plab.p.position.y = 0.4 + p + 0.3; H.mlab.p.position.y = 0.4 + m + 0.3; H.prlab.p.position.y = 0.3 + pr + 0.3;
        H.plab.draw({ t: o.pl ?? "PROFIT" }); H.mlab.draw({ t: o.ml ?? "MULTIPLE" }); H.prlab.draw({ t: o.prl ?? "PRICE" }); };
      const stacks = (k) => H.stacks.forEach((s) => s.coins.forEach((c, i) => (c.visible = i < Math.round(3 + 9 * k))));
      return [
        // 0 · frame 0: Lou flings an INSURANCE loaf across Wall Street; the camera follows it into the DAY-OLD cart — THUD
        { set: "wallst", f: 0, light: "golden", cam: CAM.follow((u) => { const k = E.clamp(u / 0.3); return [E.lerp(-2.6, 0, k), 0.8 + 2.2 * Math.sin(Math.PI * k) * (1 - k * 0.2), E.lerp(1.6, 0, k)]; }, [0.2, 0.7, 4.8], [-0.6, 0.3, 0], 44),
          act: (S, u, f) => { const k = E.clamp(f / 22); H.fly.visible = f < 22; H.fly.position.set(E.lerp(-2.6, 0, k), 0.8 + 2.2 * Math.sin(Math.PI * k), E.lerp(1.6, 0.1, k)); H.fly.rotation.z = f * 0.3;
            S.actor("lou", { x: -1.05, z: 1.0, expr: "dazed", prop: "shrug", look: 0.4 }); S.kick(22, 0.1); S.pop("impact", 22, 18, { x: 0, y: 1.6, z: 0.4, w: 1.1, h: 0.45, text: "THUD!" });
            S.pop("label", tFifty - 2, 60, { x: -0.3, y: 2.15, z: 0.5, w: 1.3, h: 0.36, text: "$50,000", bg: GOLD, col: INK, hold: true }); } },
        // 1 · nine hundred million: smash to the gold PRICE tower on the machine stage — it shoots up, coins burst
        { set: "machine", word: [0, "nine"], lead: 2, trans: "smash", light: MINT, cam: CAM.fit([0, 2.6, -2.0], { w: 4.4, a0: -10, a1: 6, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const k = E.easeOut(E.prog(f, tNine, tMillion + 8)); machine(0.5, 0.5, E.lerp(0.5, 4.2, k), { prl: "PRICE" });
            S.pop("label", tMillion - 2, 60, { x: 0, y: 5.2, z: -1.6, w: 2.4, h: 0.5, text: "$900,000,000", bg: GOLD, col: INK, hold: true });
            for (let q = 0; q < 6; q++) S.pop("coin", tMillion + q * 3, 16, { x: -1 + q * 0.4, y: 3.5, z: -1.6, w: 0.3, h: 0.3, rise: 1, spin: 1 }); S.kick(tMillion + 8, 0.08); } },
        // 2 · with stocks nobody wanted: Lou yawns at the cart — "Insurance? Yawn."
        { set: "wallst", word: [0, "nobody"], lead: 4, light: "golden", cam: CAM.fit([-0.5, 1.3, 0.6], { w: 2.4, a0: -16, a1: -8, elev: 3, push: 0.08 }),
          act: (S, u, f) => { S.actor("lou", { x: -1.1, z: 0.7, expr: "dazed", prop: "shrug", look: 0.5, headTilt: 8 });
            S.say("Insurance? Yawn.", tNobody - 2, 40, { x: -1.1, y: AH + 0.75, z: 0.9, w: 1.3, h: 0.42 }); S.pop("zz", tWanted - 4, 24, { x: -0.7, y: AH + 0.5, z: 0.9, w: 0.4, h: 0.4 }); } },
        // 3 · It's nineteen forty-seven: dip into the insurance department's archive, the year card reads 1947
        { set: "archive", beat: 1, trans: "dip", light: "lamp", cam: CAM.fit([0, 1.5, -1.6], { w: 4.0, a0: 12, a1: 2, elev: 5, push: 0.06 }),
          act: (S, u, f) => { H.year.draw({ t: "1947" }); S.actor("davis", { x: E.lerp(-1.8, -0.4, E.ss(u)), z: -0.9, mode: u < 0.95 ? "stroll" : "stand", phase: f * 0.05, expr: "neutral", look: 0.3 });
            S.pop("label", tNineteen, 50, { x: -1.4, y: 3.05, z: -3.2, w: 0.9, h: 0.3, text: "1947", bg: GOLD, col: INK }); } },
        // 4 · You're Shelby Davis: medium on Davis, name label
        { set: "archive", word: [1, "Shelby"], lead: 3, light: "lamp", cam: CAM.fit([-0.4, 1.45, -0.9], { w: 1.4, a0: -8, a1: 2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { S.actor("davis", { x: -0.4, z: -0.9, expr: "smile", look: 0 }); S.pop("label", tShelby - 2, 52, { x: -0.4, y: AH + 0.55, z: -0.7, w: 1.2, h: 0.3, text: "SHELBY DAVIS", bg: "#f4efe2", col: INK, hold: true }); } },
        // 5 · former insurance regulator: the department nameplate, Davis taps it
        { set: "archive", word: [1, "insurance"], lead: 3, light: "lamp", cam: CAM.fit([0.8, 2.1, -2.8], { w: 2.4, a0: 10, a1: 4, elev: 0, push: 0.08 }),
          act: (S, u, f) => { S.actor("davis", { x: 0.2, z: -2.6, expr: "grin", prop: "point", look: 0.6 }); S.pop("stars", tReg, 18, { x: 1.2, y: 2.6, z: -3.2, w: 0.8, h: 0.5 }); } },
        // 6 · You've seen their books: insert on the open ledger, ticks land on safe / bonds / steady / profits
        { set: "archive", beat: 2, trans: "dissolve", light: "lamp", steady: true, coc: 11, cam: CAM.fit([0.15, 0.85, -1.75], { w: 1.45, a0: 0, a1: 4, elev: 40, push: 0.1 }),
          act: (S, u, f) => { H.ledger.draw({ n: f >= tProfits ? 3 : f >= tSteady ? 2 : f >= tSafe ? 1 : 0 });
            for (const t of [tSafe, tSteady, tProfits]) S.pop("sparks", t, 10, { x: 0.4, y: 0.95, z: -1.7, w: 0.3, h: 0.3 }); } },
        // 7 · Brokers treat them like week-old bread: whip back to Wall Street — Lou dusts a loaf, flies of boredom, it plonks down
        { set: "wallst", beat: 3, trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0.5, 1.2, 0.2], { w: 3.1, a0: 14, a1: 6, elev: 6, push: 0.08 }),
          act: (S, u, f) => { S.actor("lou", { x: 1.2, z: 0.6, expr: "dazed", prop: "hold", look: -0.6 }); S.pop("label", tWeek - 2, 40, { x: 0, y: 2.25, z: -0.3, w: 1.2, h: 0.32, text: "WEEK-OLD", bg: "#f4efe2", col: RED });
            S.pop("zz", S.a + 6, 30, { x: 1.4, y: AH + 0.5, z: 0.7, w: 0.4, h: 0.4 }); S.kick(tBread, 0.06); S.pop("puff", tBread, 14, { x: 0, y: 0.95, z: 0.2, w: 1.4, h: 0.5 }); } },
        // 8 · So you buy seven: whip to the 1947 kitchen — seven coin stacks pop up on the checkered table
        { set: "kitchen", beat: 4, trans: "whip", dir: -1, light: "interior", cam: CAM.fit([0, 1.2, -1.2], { w: 2.4, a0: -10, a1: -2, elev: 10, push: 0.08 }),
          act: (S, u, f) => { stacks(0); H.stacks.forEach((s, i) => (s.coins.forEach((c) => (c.visible = c.visible && f >= tSeven4 + i * 2))));
            S.actor("davis", { x: -0.6, z: -1.9, expr: "grin", prop: "point", look: 0.3 }); S.actor("kathryn", { x: 0.75, z: -1.95, expr: "smile", look: -0.3 });
            S.pop("label", tSeven4, 40, { x: 0, y: 1.35, z: -0.9, w: 0.6, h: 0.32, text: "7", bg: GOLD, col: INK }); } },
        // 9 · with your wife's fifty thousand: Kathryn slides the money bag over — $50,000
        { set: "kitchen", word: [4, "wife's"], lead: 3, light: "interior", cam: CAM.fit([0.6, 1.3, -1.7], { w: 1.6, a0: 14, a1: 6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { stacks(0); H.bag.position.x = E.lerp(0.55, 0.15, E.ss(E.prog(f, tWifes, tThousand)));
            S.actor("kathryn", { x: 0.75, z: -1.95, expr: "grin", prop: "hold", look: -0.4 }); S.pop("label", tFifty4 - 2, 40, { x: 0.3, y: 1.35, z: -1.2, w: 0.9, h: 0.28, text: "$50,000", bg: GOLD, col: INK }); } },
        // 10 · the Dow drops twenty-four percent: whip to Wall Street in storm light — the DOW board flips red, Lou shocked
        { set: "wallst", beat: 5, trans: "whip", dir: 1, light: "storm", cam: CAM.fit([2.2, 1.9, -1.2], { w: 2.8, a0: 18, a1: 10, elev: 3, push: 0.08 }),
          act: (S, u, f) => { const down = f >= t24; H.dow.draw({ p: down ? "-24%" : "1947", c: down ? "#ff5a4a" : "#5cf08f" }); S.actor("lou", { x: 1.6, z: -0.6, expr: down ? "shock" : "nervous", look: 0.6 });
            S.kick(t24, 0.12); S.pop("arrow", t24, 30, { x: 3.0, y: 3.0, z: -1.6, w: 0.4, h: 0.7, dir: "down" }); S.pop("sweat", t24 + 4, 20, { x: 1.9, y: AH + 0.3, z: -0.4, w: 0.2, h: 0.2, pop: false }); } },
        // 11 · Your seven more than quadruple: the kitchen in gold — the stacks shoot up four times, x4
        { set: "kitchen", word: [5, "Your"], lead: 2, trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0, 1.25, -1.2], { w: 2.3, a0: 6, a1: -2, elev: 8, push: 0.08 }),
          act: (S, u, f) => { stacks(E.ss(E.prog(f, tYour, tQuad))); S.actor("davis", { x: -0.6, z: -1.9, expr: f >= tQuad ? "laugh" : "grin", prop: f >= tQuad ? "up" : null });
            S.actor("kathryn", { x: 0.75, z: -1.95, expr: "laugh" }); S.pop("word", tQuad, 30, { x: 0, y: 2.1, z: -1.0, w: 0.9, h: 0.5, text: "x4", col: GREEN }); S.pop("confetti", tQuad, 26, { x: 0, y: 2.0, z: -1.2, w: 2.2, h: 1.2, pop: false }); } },
        // 12 · And the big money hasn't even started. Why?: dissolve to the archive at night — Davis at the desk, a big ?
        { set: "archive", beat: 6, trans: "dissolve", light: "night", cam: CAM.fit([0.2, 1.3, -1.3], { w: 2.0, a0: -14, a1: -6, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.ledger.draw({ n: 3 }); S.actor("davis", { x: 0.2, z: -1.15, expr: "neutral", prop: "chin", look: -0.2 });
            S.pop("question", tWhy - 2, 34, { x: 0.65, y: AH + 0.6, z: -1.0, w: 0.4, h: 0.55, hold: true }); } },
        // 13 · You see, a price is profit,: push THROUGH the ledger into the PRICE MACHINE — PROFIT tower lights
        { set: "machine", beat: 7, trans: "zoom", light: MINT, cam: CAM.fit([0, 1.4, 0], { w: 4.6, a0: -8, a1: 2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { machine(0.6, 0.6, 1.2); S.pop("glow", tProfit7, 20, { x: -1.3, y: 0.8, z: 0.5, w: 1.4, h: 1.4, pop: false }); S.pop("word", tTimes7 - 2, 30, { x: 0, y: 2.0, z: 0.5, w: 0.6, h: 0.6, text: "×", col: GOLD }); } },
        // 14 · times what people will pay for it: close on the MULTIPLE tower, a hand-wave crowd of question → coins
        { set: "machine", word: [7, "people"], lead: 3, light: MINT, cam: CAM.fit([1.2, 1.1, 0], { w: 2.7, a0: 12, a1: 6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { machine(0.6, 0.6, 1.2); S.pop("sparks", tPay, 14, { x: 1.3, y: 1.4, z: 0.6, w: 0.8, h: 0.8 });
            for (let q = 0; q < 3; q++) S.pop("coin", tPay + q * 3, 14, { x: 1.0 + q * 0.3, y: 1.9, z: 0.6, w: 0.22, h: 0.22, rise: 0.5, spin: 1 }); } },
        // 15 · Like fixing up a house: whip to the village street — the shabby cottage, Davis with a shovel-hammer
        { set: "village", beat: 8, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0, 1.6, -4.0], { w: 4.2, a0: -10, a1: -2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { const fixed = f >= tFixing + 22; H.shabby.visible = !fixed; H.fixed.visible = fixed; H.sold.visible = true;
            S.actor("davis", { x: -1.0, z: -3.2, expr: "grin", prop: ["broom", (f * 0.08) % 1] }); if (f >= tFixing + 20) S.pop("puff", tFixing + 20, 16, { x: 0, y: 1.2, z: -3.6, w: 3.2, h: 2.2 });
            S.pop("sparks", tFixing + 24, 14, { x: 0, y: 2, z: -3.6, w: 2.6, h: 2.0 }); } },
        // 16 · as its street gets popular: wide golden — neighbours stroll in, FOR SALE board raises
        { set: "village", word: [8, "street"], lead: 3, trans: "dissolve", light: "golden", cam: CAM.fit([0, 1.8, -3.5], { w: 6.0, a0: 8, a1: 2, elev: 10, push: 0.05 }),
          act: (S, u, f) => { H.shabby.visible = false; H.fixed.visible = true; const k = E.ss(E.prog(f, S.a, tPopular + 10));
            S.actor("ann", { x: E.lerp(-3.4, -1.6, k), z: -2.2, mode: k < 1 ? "stroll" : "stand", phase: f * 0.05, expr: "smile", look: 0.4 });
            S.actor("bob", { x: E.lerp(3.4, 1.4, k), z: -2.0, mode: k < 1 ? "stroll" : "stand", phase: f * 0.05 + 1, expr: "grin", look: -0.4 });
            S.actor("ted", { x: E.lerp(-0.6, -0.2, k), z: E.lerp(1.5, -1.6, k), mode: k < 1 ? "stroll" : "stand", phase: f * 0.05 + 2, expr: "smile" });
            S.actor("davis", { x: 2.2, z: -3.5, expr: "laugh", look: -0.5 }); S.pop("heart", tPopular, 20, { x: 0, y: 3.4, z: -3.6, w: 0.6, h: 0.6 }); } },
        // 17 · you win twice: close on Davis, x2
        { set: "village", word: [8, "win"], lead: 4, light: "golden", cam: CAM.fit([2.2, 1.45, -3.5], { w: 1.4, a0: -10, a1: -2, elev: 2, push: 0.12 }),
          act: (S, u, f) => { H.shabby.visible = false; H.fixed.visible = true; S.actor("davis", { x: 2.2, z: -3.5, expr: "laugh", prop: "up" });
            S.pop("word", tTwice - 3, 26, { x: 2.5, y: AH + 0.6, z: -3.3, w: 0.7, h: 0.45, text: "x2", col: GOLD }); S.kick(tTwice, 0.05); } },
        // 18 · In nineteen fifty: flash (time jump) to the machine — MULTIPLE reads 4x, a 1950 card
        { set: "machine", beat: 9, trans: "flash", light: MINT, cam: CAM.fit([0.4, 1.6, 0], { w: 4.0, a0: 10, a1: 2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { machine(0.5, 0.5, 0.6, { ml: f >= tFour9 ? "4x EARNINGS" : "MULTIPLE" }); S.pop("label", tFifty9 - 4, 50, { x: 0, y: 3.3, z: 0, w: 0.9, h: 0.34, text: "1950", bg: "#f4efe2", col: INK, hold: true }); } },
        // 19 · four times earnings: tight on the blue tower's 4x label
        { set: "machine", word: [9, "four"], lead: 3, light: MINT, steady: true, coc: 10, cam: CAM.fit([1.3, 1.15, 0.3], { w: 1.4, a0: 6, a1: 0, elev: 2, push: 0.1 }),
          act: (S, u, f) => { machine(0.5, 0.5, 0.6, { ml: "4x EARNINGS" }); S.pop("label", tEarn9 - 2, 30, { x: 1.3, y: 0.6, z: 0.7, w: 0.8, h: 0.26, text: "CHEAP!", bg: RED, col: "#ffffff" }); } },
        // 20 · Over ten years, their earnings quadrupled: wide machine — PROFIT tower grows x4, a 1950 -> 1960 counter
        { set: "machine", beat: 10, trans: "dissolve", light: MINT, cam: CAM.fit([-0.6, 1.8, 0], { w: 3.8, a0: -14, a1: -6, elev: 6, push: 0.06 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, S.a, tQuad10 + 6)); machine(E.lerp(0.5, 2.0, k), 0.5, E.lerp(0.6, 2.4, k), { pl: f >= tQuad10 ? "PROFIT x4" : "PROFIT", ml: "4x" });
            S.pop("label", tTen - 2, 46, { x: -1.3, y: 3.4, z: 0.3, w: 1.0, h: 0.32, text: "1950 → 1960", bg: "#f4efe2", col: INK, hold: true }); S.pop("arrow", tQuad10, 22, { x: -2.2, y: 1.6, z: 0.5, w: 0.35, h: 0.6, dir: "up" }); } },
        // 21 · Then the crowd that yawned paid: whip to the 1959 plaza — the crowd, Lou in front, rushes the INSURANCE CO. tower
        { set: "plaza", beat: 11, trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0, 1.8, -4.0], { w: 6.2, a0: 6, a1: -2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, S.a, tPaid + 10)); H.pboard.draw({ t: "INSURERS" });
            S.actor("lou", { x: E.lerp(-1.6, -0.6, k), z: E.lerp(0.5, -4.6, k), mode: "stroll", phase: f * 0.07, expr: "grin", prop: "hold" });
            S.actor("ann", { x: E.lerp(1.8, 0.8, k), z: E.lerp(1.0, -4.2, k), mode: "stroll", phase: f * 0.07 + 1, expr: "grin" });
            S.actor("bob", { x: E.lerp(-3.0, -2.0, k), z: E.lerp(-0.5, -5.0, k), mode: "stroll", phase: f * 0.07 + 2, expr: "smile" });
            S.actor("ted", { x: E.lerp(3.2, 2.2, k), z: E.lerp(-0.2, -5.2, k), mode: "stroll", phase: f * 0.07 + 3, expr: "grin" });
            S.pop("label", tYawned - 2, 36, { x: -1.6, y: 3.0, z: -2.0, w: 1.3, h: 0.32, text: "NOT BORING NOW", bg: GOLD, col: INK }); } },
        // 22 · fifteen to twenty times: the PRICE board flips 4x -> 15-20x, Lou waves cash
        { set: "plaza", word: [11, "fifteen"], lead: 3, light: "golden", cam: CAM.fit([0, 2.0, -7.5], { w: 3.6, a0: -6, a1: 2, elev: 2, push: 0.08 }),
          act: (S, u, f) => { H.pboard.draw({ t: f >= tTwenty ? "15-20x EARNINGS" : "4x EARNINGS", c: f >= tTwenty ? GOLD : "#5cf08f" });
            S.actor("lou", { x: -0.9, z: -6.4, expr: "laugh", prop: "up", look: 0.3 }); S.actor("ann", { x: 0.9, z: -6.5, expr: "grin", prop: "up", look: -0.3 });
            S.kick(tTwenty, 0.06); for (let q = 0; q < 5; q++) S.pop("bill", tTwenty + q * 3, 18, { x: -1.2 + q * 0.6, y: 2.8, z: -6.0, w: 0.35, h: 0.22, rise: 0.7, spin: 1 }); } },
        // 23 · Davis called it the double play: Davis in the plaza, back to us -> turns, "Double play!"
        { set: "plaza", beat: 12, trans: "dissolve", light: "golden", cam: CAM.fit([0.8, 1.5, -1.0], { w: 1.8, a0: -12, a1: -4, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.pboard.draw({ t: "15-20x EARNINGS", c: GOLD }); S.actor("davis", { x: 0.8, z: -1.0, expr: "grin", prop: "point", look: 0 });
            S.say("Double play!", tDouble - 4, 40, { x: 1.2, y: AH + 0.75, z: -0.8, w: 1.2, h: 0.42, tail: "left" }); } },
        // 24 · Four times the profit,: the machine — PROFIT tower slams up x4
        { set: "machine", beat: 13, trans: "whip", dir: -1, light: MINT, cam: CAM.fit([0, 2.0, -0.6], { w: 4.6, a0: -8, a1: 0, elev: 6, push: 0.05 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tFour13, tFour13 + 8)); machine(E.lerp(0.5, 2.0, k), 0.5, E.lerp(0.6, 2.4, k), { pl: "PROFIT x4", ml: "MULTIPLE" });
            S.kick(tFour13 + 8, 0.08); S.pop("word", tFour13 + 4, 30, { x: -1.3, y: 3.2, z: 0.4, w: 0.8, h: 0.5, text: "x4", col: GREEN }); } },
        // 25 · times about four times the price.: MULTIPLE tower slams up too, the gold PRICE tower rockets out of frame
        { set: "machine", word: [13, "about"], lead: 3, light: MINT, cam: CAM.fit([0, 3.0, -1.2], { w: 5.0, a0: 6, a1: -2, elev: 8, push: 0.05 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tFour13b, tFour13b + 8)); const kp = E.easeOut(E.prog(f, tFour13b + 4, tPrice13 + 10));
            machine(2.0, E.lerp(0.5, 2.0, k), E.lerp(2.4, 7.5, kp), { pl: "PROFIT x4", ml: f >= tFour13b ? "MULTIPLE x4" : "MULTIPLE", prl: "PRICE" });
            S.kick(tFour13b + 8, 0.1); S.pop("word", tFour13b + 4, 30, { x: 1.3, y: 3.2, z: 0.4, w: 0.8, h: 0.5, text: "x4", col: "#7ab8ff" });
            for (let q = 0; q < 6; q++) S.pop("coin", tPrice13 + q * 2, 16, { x: -0.6 + q * 0.25, y: 5.0, z: -2.0, w: 0.3, h: 0.3, rise: 1.2, spin: 1 }); } },
        // 26 · The yawn was the discount.: smash to Wall Street — Lou's big yawn, the DISCOUNT tag SLAMS onto the bread cart
        { set: "wallst", beat: 14, trans: "smash", light: "golden", cam: CAM.fit([0.6, 1.5, 0.3], { w: 3.4, a0: -6, a1: 2, elev: 4, push: 0.06 }),
          act: (S, u, f) => { const k = E.easeIn(E.prog(f, tDisc - 6, tDisc)); H.tag.visible = f >= tDisc - 6; H.tag.position.set(0, E.lerp(4.5, 1.25, k), 0.55); H.tag.rotation.z = 0.25 * (1 - k);
            S.actor("lou", { x: 1.35, z: 0.8, expr: f >= tDisc ? "shock" : "dazed", look: -0.5, headTilt: f < tDisc ? 10 : 0 });
            S.pop("zz", tYawn - 2, 16, { x: 1.6, y: AH + 0.5, z: 0.9, w: 0.4, h: 0.4 }); S.kick(tDisc, 0.22); S.pop("impact", tDisc, 26, { x: 0, y: 2.3, z: 0.7, w: 1.5, h: 0.5, text: "SLAM!" }); S.pop("puff", tDisc, 18, { x: 0, y: 0.9, z: 0.6, w: 2.4, h: 0.6 }); } },
        // 27 · Follow…: calm golden kitchen — Davis faces us, pleased, pointing up at the follow card, framed low
        { set: "kitchen", word: [15, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0, 2.0, -1.0], { w: 2.4, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { stacks(1); S.actor("davis", { x: 0, z: -0.8, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
