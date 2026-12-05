// "The Ride Was Already Over" — Sweden's premium pension, autumn 2000: about four million people could pick funds from a
// catalogue of 456 funds that printed past returns; a massive ad campaign urged active choice and two-thirds (66.9%) chose;
// the most-picked fund aside from the default was Robur Aktiefond Contura (tech & health care, +534.2% over the previous five
// years). 31 Oct 2000 - 31 Oct 2003: Contura -69.5%, the average actively chosen portfolio -39.6%, the default fund -29.9%.
// Sources: Cronqvist & Thaler, AER 2004; UChicago Magazine 2005; SSA Social Security Bulletin 65/4 (Weaver); Brookings;
// Sundén, PRC WP 2004-16; Cronqvist, Thaler & Yu NBER w25061; US Senate HELP testimony (Agnew).
// Invented for illustration: YOU (an active chooser), Lazy Lars next door (default), riders, the roller-coaster analogy,
// all other catalogue rows (shown without numbers). No logos.
// Worlds: an autumn Swedish street of Falu-red cottages with mailboxes (golden day, dusk, snowy 2003); your 2000 living room
// with a fat CRT TV and the fund catalogue on the coffee table; Lars's birch garden with a deck chair (autumn + snow);
// a sunset/neon amusement park with a roller coaster shaped like the fund's price (metaphor + analogy); a scoreboard stage.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#e0403a", FALU = "#a8322a", CREAM = "#f4efe2", BLUE = "#1f4f9a", YEL = "#f7d417", GREEN = "#4fd18b";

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

  // the fund catalogue page: grey rows without numbers, one gold row CONTURA +534%
  const catPaint = (c, w, h, q) => { c.fillStyle = "#fbf7ec"; c.fillRect(0, 0, w, h); c.fillStyle = BLUE; c.fillRect(0, 0, w, h * 0.14);
    c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `bold ${Math.round(h * 0.06)}px Arial`; c.fillText("FUND CATALOGUE · 2000", w / 2, h * 0.07);
    c.fillStyle = "#5a6270"; c.font = `bold ${Math.round(h * 0.04)}px Arial`; c.textAlign = "right"; c.fillText("5 YEARS", w * 0.93, h * 0.19);
    for (let i = 0; i < 7; i++) { const y = h * (0.27 + i * 0.1); const star = i === 3;
      if (star) { c.fillStyle = q.glow ? "#ffe27a" : "#fff1b8"; c.fillRect(w * 0.03, y - h * 0.045, w * 0.94, h * 0.09); }
      c.textAlign = "left"; c.fillStyle = star ? INK : "#8a909a"; c.font = `bold ${Math.round(h * 0.045)}px Arial`;
      if (star) c.fillText("CONTURA", w * 0.06, y); else { c.fillStyle = "#c4c8ce"; c.fillRect(w * 0.06, y - 8, w * (0.36 + ((i * 37) % 20) / 100), 16); }
      c.textAlign = "right"; if (star) { c.fillStyle = "#1a8a4a"; c.font = `bold ${Math.round(h * 0.06)}px Arial`; c.fillText("+534%", w * 0.93, y); }
      else { c.fillStyle = "#c4c8ce"; c.fillRect(w * 0.8, y - 8, w * 0.13, 16); }
      if (q.ticks && star) { c.fillStyle = RED; c.font = `bold ${Math.round(h * 0.07)}px Arial`; c.textAlign = "left"; c.fillText("✓✓✓", w * 0.4, y + 2); } } };
  // the CRT TV: an ad ("CHOOSE!") or a rocketing chart
  const tvPaint = (c, w, h, q) => { c.fillStyle = q.mode === "chart" ? "#0c1a24" : "#1f4f9a"; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    if (q.mode === "ad") { c.fillStyle = YEL; c.font = `bold ${Math.round(h * 0.13)}px Arial`; c.fillText("YOUR PENSION:", w / 2, h * 0.3);
      c.font = `bold ${Math.round(h * (q.big ? 0.32 : 0.27))}px Arial`; c.fillText("CHOOSE!", w / 2, h * 0.62); return; }
    if (q.mode === "chart") { const k = q.k ?? 1; c.strokeStyle = GREEN; c.lineWidth = 14; c.beginPath();
      for (let i = 0; i <= 40 * k; i++) { const x = i / 40, y = 0.1 + 0.75 * Math.pow(x, 2.3) + 0.03 * Math.sin(i * 1.7); c.lineTo(w * (0.08 + 0.84 * x), h * (0.9 - y * 0.85)); } c.stroke();
      c.fillStyle = "#9ab0c8"; c.font = `bold ${Math.round(h * 0.09)}px Arial`; c.fillText("1995 → 2000", w * 0.3, h * 0.12);
      if (k > 0.95) { c.fillStyle = GREEN; c.font = `bold ${Math.round(h * 0.2)}px Arial`; c.fillText("+534%", w * 0.66, h * 0.18); } return; }
    c.fillStyle = "#3a5a8a"; c.fillRect(0, 0, w, h); };

  // roller coaster track: a long climb (the five great years) to a peak station, a steep drop, a buffer at the end
  const PTS = [[-6.5, 0.55], [-4.6, 0.55], [-0.6, 4.4], [0.6, 4.4], [3.4, 0.55], [6.2, 0.55]];
  const trackY = (x) => { for (let i = 0; i < PTS.length - 1; i++) { const [x0, y0] = PTS[i], [x1, y1] = PTS[i + 1]; if (x <= x1) return y0 + ((y1 - y0) * Math.max(0, x - x0)) / (x1 - x0); } return PTS[PTS.length - 1][1]; };
  const slope = (x) => Math.atan2(trackY(x + 0.05) - trackY(x - 0.05), 0.1);
  const TZ = -1.0;
  const cartAt = (x) => { H.cart.position.set(x, trackY(x) + 0.1, TZ); H.cart.rotation.z = slope(x); };

  return {
    cast: {
      you: { jacket: "#2f6fb0", pants: "#33384a", boots: "#2a2a30", hat: "beanie", cap: YEL, pom: "#ffffff", skin: "#f2c8a4", buttons: "#ffffff" },
      lars: { jacket: "#8a5a3a", pants: "#4a4f62", boots: "#3a2418", hat: "beanie", cap: RED, pom: "#ffffff", skin: "#f5d0b0", moustache: "#e0c070", build: "stout", buttons: CREAM },
      ann: { jacket: "#3a8a5a", pants: "#3a3f52", boots: "#2a2a30", hat: "hair", hair: "#e8c070", dress: "#e07a5a", skin: "#f5d4b8" },
      olle: { jacket: "#c85a8a", pants: "#2f3a5a", boots: "#2a2a30", hat: "cap", cap: "#2f4a7a", skin: "#d9a47a" },
    },
    sets: {
      // autumn street of Falu-red cottages, white trim, mailboxes on posts, birches with orange leaves
      street: (B) => {
        B.set.landscape({ kind: "meadow", count: 14, clear: 14, mountains: false });
        const road = B.box(5, 0.04, 60, "asphalt", 0, 0, -10); road.receiveShadow = true;
        [[-6.2, -4, 0.35], [6.4, -3, -0.3], [-6.4, -13, 0.2], [6.6, -12, -0.2]].forEach(([x, z, r], i) => {
          B.facade({ style: "village", w: 5, x, z, ry: (x < 0 ? 1 : -1) * Math.PI / 2 * 0.6 + r, col: FALU, seed: 7 + i, h: 3.6 }); });
        H.mbox = B.dyn(B.grp(-1.6, 0, 0.4, 0.25, 1)); B.cyl(0.05, 0.05, 1.0, "#5a3a24", 0, 0, 0, { in: H.mbox }); B.box(0.36, 0.3, 0.5, BLUE, 0, 1.0, 0, { in: H.mbox });
        H.mlid = B.dyn(B.grp(0, 1.3, 0.25, 0, 1, H.mbox)); B.box(0.38, 0.04, 0.12, YEL, 0, 0, 0, { in: H.mlid });
        H.book = B.dyn(B.grp(-1.6, 1.2, 0.5, 0.25, 1)); B.box(0.3, 0.12, 0.42, "#f4efe2", 0, 0, 0, { in: H.book }); B.box(0.31, 0.04, 0.43, BLUE, 0, 0.1, 0, { in: H.book }); hide(H.book);
        const mb2 = B.grp(2.0, 0, 0.0, -0.3, 1); B.cyl(0.05, 0.05, 1.0, "#5a3a24", 0, 0, 0, { in: mb2 }); B.box(0.36, 0.3, 0.5, RED, 0, 1.0, 0, { in: mb2 });
        for (const [x, z] of [[-3.4, -1.5], [3.6, -2.2], [-3.8, -8], [4, -9]]) { B.cyl(0.09, 0.11, 3.2, "#f4f4f0", x, 0, z); B.ball(0.9, "leaves:#f0a030", x, 3.4, z, { sy: 1.2 }); }
        B.prop.fence({ x: -3.2, z: 1.4, len: 3, col: "#f4f4f0" });
        B.lamp(0, 3, 3, "#ffd8a0", 1.0, 10);
      },
      // your living room, 2000: sofa, coffee table with the catalogue, fat CRT TV, window
      living: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#d8c890", floor: "floor:#b8865a", w: 7, d: 6, h: 3.0, windows: [-2.2], door: false });
        B.box(2.2, 0.45, 0.9, "#c85a3a", 0, 0, -1.9); B.box(2.2, 0.6, 0.25, "#b04a2e", 0, 0.45, -2.3); for (const sx of [-1, 1]) B.box(0.25, 0.35, 0.9, "#b04a2e", sx * 1.0, 0.45, -1.9);
        B.prop.table({ x: 0, z: -0.5, w: 1.2, d: 0.6, h: 0.4, col: "floor:#e8d0a0" });
        H.cat = live(B, 0.62, 0.84, 0.0, 0.43, -0.5, catPaint, { frame: "#1f4f9a", rx: -Math.PI / 2 });
        B.box(0.9, 0.5, 0.5, "#4a4a52", 2.3, 0, -1.4); H.tvBox = B.box(1.1, 0.8, 0.7, "#2a2a30", 2.3, 0.5, -1.4, { ry: -0.6 });
        H.tv = live(B, 0.9, 0.62, 2.09, 0.9, -1.1, tvPaint, { frame: "#2a2a30", init: { mode: "ad" }, ry: -0.6 });
        B.prop.plant({ x: -2.8, z: -2.4 }); B.prop.rug({ x: 0, z: -0.6, w: 3, d: 2, col: "#3a6a9a" });
        B.prop.lamp({ kind: "floor", x: -1.6, z: -2.4, intensity: 2, dist: 6 }); B.lamp(0, 2.4, 2.0, "#fff0d8", 1.2, 8);
      },
      // Lars's birch garden: deck chair, little table with a blank form, red cottage, pines behind
      garden: (B) => {
        B.set.landscape({ kind: "forest", count: 18, clear: 9, mountains: false });
        B.facade({ style: "village", w: 5, x: 0.5, z: -4.5, col: FALU, seed: 21, h: 3.4 });
        for (const [x, z] of [[-2.6, -2.2], [2.9, -1.6]]) { B.cyl(0.09, 0.11, 3.2, "#f4f4f0", x, 0, z); B.ball(0.9, "leaves:#f0a030", x, 3.4, z, { sy: 1.2 }); }
        B.box(0.7, 0.1, 0.9, "stripes:#2f6fb0:#f4f4f0", 0, 0.32, -0.05); B.box(0.7, 0.8, 0.1, "stripes:#2f6fb0:#f4f4f0", 0, 0.32, -0.5); for (const sx of [-0.33, 0.33]) B.box(0.05, 0.32, 0.9, "planks:#c8a070", sx, 0, -0.05);
        B.prop.table({ x: 0.9, z: 0.1, w: 0.5, d: 0.5, h: 0.5, col: "planks:#c8a070" });
        H.form = B.plate(0.3, 0.4, tt(B, "PENSION\nCHOICE\n☐ ☐ ☐", "#ffffff", "#5a6270", 0.3, 0.4), 0.9, 0.52, 0.1, { d: 0.01, rx: -Math.PI / 2 });
        H.snowG = hide(B.dyn(B.box(14, 0.06, 14, "snow", 0, 0.01, 0)));
        B.lamp(0, 3, 3, "#ffd8a0", 1.0, 9);
      },
      // amusement park: the coaster — climb (1995-2000), peak station BOARD HERE, steep drop, buffer
      park: (B) => {
        B.set.landscape({ kind: "meadow", count: 10, clear: 12, mountains: false });
        B.box(16, 0.04, 6, "concrete:#c8c0b4", 0, 0, -0.5);
        for (let i = 0; i < PTS.length - 1; i++) { const [x0, y0] = PTS[i], [x1, y1] = PTS[i + 1], L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0);
          const g = B.grp((x0 + x1) / 2, (y0 + y1) / 2, TZ, 0, 1); g.rotation.z = a; B.box(L + 0.05, 0.12, 0.8, "#d8343a", 0, -0.06, 0, { in: g }); for (const sz of [-0.38, 0.38]) B.box(L + 0.05, 0.06, 0.06, "#f4f4f0", 0, 0.06, sz, { in: g }); }
        for (let x = -6.2; x <= 6.0; x += 0.6) { const y = trackY(x); if (y > 0.7) for (const sz of [-0.3, 0.3]) B.cyl(0.04, 0.04, y - 0.06, "#f4f4f0", x, 0, TZ + sz, { seg: 6 }); }
        B.box(1.3, 0.12, 1.2, "planks:#c8a070", 0.0, 4.28, TZ - 1.1); for (const sx of [-0.6, 0.6]) B.cyl(0.05, 0.05, 4.3, "#f4f4f0", sx, 0, TZ - 1.6);
        B.plate(1.6, 0.36, tt(B, "BOARD HERE", YEL, INK, 1.6, 0.36), 0, 6.1, TZ - 1.6, { d: 0.04, edge: RED });
        B.box(1.6, 0.5, 1.4, "planks:#c8a070", 5.0, 0, TZ + 1.1); B.box(0.3, 0.7, 0.9, "#3a3a40", 6.3, 0.2, TZ);
        const cs = B.plate(2.2, 0.4, tt(B, "1995 → 2000: +534%", "#ffffff", "#1a8a4a", 2.2, 0.4), -2.6, 2.95, TZ + 0.5, { d: 0.03, edge: GREEN }); cs.rotation.z = 0.74; H.climb = B.dyn(cs);
        H.cart = B.dyn(B.grp(0, 0, TZ, 0, 1)); B.box(1.1, 0.42, 0.78, YEL, 0, 0, 0, { in: H.cart }); B.box(1.14, 0.08, 0.82, RED, 0, 0.42, 0, { in: H.cart });
        for (const sx of [-0.35, 0.35]) B.cyl(0.1, 0.1, 0.84, "#2a2a30", sx, -0.04, -0.42, { in: H.cart, rx: Math.PI / 2, seg: 10 });
        for (let i = 0; i < 8; i++) B.ball(0.12, ["#ff6a8a", YEL, "#6aa8ff", GREEN][i % 4], -6 + i * 1.6, 6.5 + (i % 3) * 0.4, -5, {});
        B.lamp(0, 5, 3, "#ffd8a0", 1.4, 14); B.lamp(-3, 2, 1.5, "#ff9ad0", 1.0, 6);
      },
      // scoreboard stage: two coin towers, PICKERS vs DEFAULT, shrinking
      score: (B) => {
        B.set.stage({ floor: "#e8eef6", back: "#2a3a6a" });
        H.bars = B.prop.bars3d({ x: 0, z: -0.6, vals: [1, 1], cols: ["metal:#e0b040", "metal:#e0b040"], bw: 1.1, gap: 1.3, h: 2.6 });
        H.lab1 = B.plate(1.3, 0.34, tt(B, "PICKERS", "#e07a3a", "#ffffff", 1.3, 0.34), -1.2, 0.2, 0.05, { d: 0.03 });
        H.lab2 = B.plate(1.3, 0.34, tt(B, "DEFAULT", "#3a8a5a", "#ffffff", 1.3, 0.34), 1.2, 0.2, 0.05, { d: 0.03 });
        B.plate(3.6, 0.5, tt(B, "OCT 2000 → OCT 2003", INK, GOLD, 3.6, 0.5), 0, 3.6, -1.6, { d: 0.05, edge: GOLD });
        B.lamp(0, 4.5, 2.5, "#fff0d8", 1.6, 12);
      },
    },
    shots: (() => {
      const tMost = W(0, "most-picked"), tBest = W(0, "best"), tCat0 = W(0, "catalogue."), tProb = W(1, "problem."), tAut = W(2, "Autumn"), tFour = W(2, "four"), tSw = W(2, "Swedes"),
        tPick2 = W(2, "pick"), tFunds2 = W(2, "funds."), t456 = W(3, "fifty-six"), tPast = W(3, "past"), tChoose = W(4, "choose."), tTwo = W(4, "Two"), tDo = W(4, "do."),
        tLazy = W(5, "Lazy"), tTicks = W(5, "ticks"), tLands = W(5, "lands"), tDef = W(5, "default."), tStar = W(6, "star:"), tCon = W(6, "Contura,"), tTech = W(6, "tech"),
        tUp = W(6, "up"), t34 = W(6, "thirty-four"), tYrs6 = W(6, "years."), tWorse = W(7, "worse"), tOff = W(7, "off?"), tSee = W(8, "see,"), tRoll = W(8, "roller"), tPeople = W(8, "people"),
        tScr = W(8, "screaming."), tOver = W(9, "over."), tYours = W(9, "Yours"), tTop = W(9, "top."), tOct = W(10, "October"), tLost = W(10, "lost"), t69 = W(10, "sixty-nine"), tPct10 = W(10, "percent."),
        tAct = W(11, "Active"), tForty = W(11, "forty"), tLazy2 = W(11, "Lazy"), tThirty = W(11, "thirty."), tBought = W(12, "bought"), tYou2 = W(12, "You", 1), tNext = W(12, "next"), tThree = W(12, "three.");
      const ride = (S, f, x, expr, key = "you") => { cartAt(x); S.actor(key, { x: x - 0.1, y: trackY(x) + 0.38, z: TZ + 0.05, mode: "sit", expr, scale: 0.85 }); };
      return [
        // 0 · hook: the fat fund catalogue drops into your mailbox, lid SNAPS, autumn leaves fly
        { set: "street", f: 0, light: "golden", cam: CAM.fit([-1.6, 1.15, 0.4], { w: 1.9, a0: -24, a1: -8, e0: 14, e1: 6, push: 0.18 }),
          act: (S, u, f) => { const k = E.prog(f, 0, 9); H.book.visible = f < 10; H.book.position.y = 2.4 - 1.25 * E.easeIn(k); H.book.rotation.y = 0.25 + 1.2 * (1 - k);
            H.mlid.rotation.x = f < 10 ? -1.2 : -1.2 * (1 - E.back(E.prog(f, 10, 16))); S.kick(10, 0.1); S.pop("puff", 10, 14, { x: -1.6, y: 1.2, z: 0.7, w: 0.9, h: 0.5 });
            S.pop("label", 12, 40, { x: -1.6, y: 1.75, z: 0.7, w: 1.0, h: 0.28, text: "SWEDEN", bg: BLUE, col: YEL, hold: true }); } },
        // 1 · the most-picked fund: top insert on the open catalogue, the gold row gets tick after tick
        { set: "living", word: [0, "most-picked"], trans: "whip", dir: 1, light: "interior", steady: true, coc: 11, cam: CAM.fit([0, 0.43, -0.5], { w: 0.82, a0: -4, a1: 4, elev: 70, push: 0.08 }),
          act: (S, u, f) => { H.cat.draw({ ticks: f >= tMost + 10 }); S.pop("ring", tMost + 8, 26, { x: 0.0, y: 0.47, z: -0.52, w: 0.62, h: 0.12 }); } },
        // 2 · the best record in the catalogue: the row glows, a gold star pops
        { set: "living", word: [0, "best"], trans: "dissolve", light: "interior", steady: true, coc: 11, cam: CAM.fit([0, 0.43, -0.48], { w: 0.6, a0: 4, a1: -2, elev: 62, push: 0.1 }),
          act: (S, u, f) => { H.cat.draw({ ticks: true, glow: true }); S.pop("label", tBest, 50, { x: 0.0, y: 0.62, z: -0.25, w: 0.55, h: 0.14, text: "BEST RECORD", bg: GOLD, col: INK, hold: true });
            S.pop("stars", tCat0 - 4, 20, { x: 0.15, y: 0.55, z: -0.5, w: 0.5, h: 0.3 }); } },
        // 3 · That was the problem: SMASH to the coaster at night, the cart tips over the peak, riders shocked
        { set: "park", beat: 1, trans: "smash", light: "neon", cam: CAM.fit([0.5, 4.2, TZ], { w: 3.0, a0: -14, a1: -4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { const x = 0.4 + 0.5 * E.easeIn(E.prog(f, S.a + 8, tProb + 6)); ride(S, f, x, f >= tProb ? "shock" : "nervous");
            S.kick(tProb, 0.14); S.pop("exclaim", tProb, 26, { x: x + 0.4, y: trackY(x) + 1.5, z: TZ + 0.3, w: 0.3, h: 0.5 }); } },
        // 4 · Autumn 2000: whip to the red-cottage street, wide, golden; AUTUMN 2000
        { set: "street", beat: 2, trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0, 1.8, -3], { w: 7.5, a0: 10, a1: -2, elev: 8, push: 0.08 }),
          act: (S, u, f) => { S.actor("you", { x: -1.0, z: -0.2, mode: "stroll", phase: f * 0.05, expr: "smile", look: 0.2 });
            S.pop("confetti", tAut, 30, { x: 0, y: 3.5, z: -1, w: 4, h: 2, col: "#f0a030", pop: false });
            S.pop("label", tAut + 2, 40, { x: 0.6, y: 3.0, z: -1.0, w: 2.0, h: 0.42, text: "AUTUMN 2000", bg: GOLD, col: INK, hold: true }); } },
        // 5 · about four million Swedes: four neighbours in a row on the street, label
        { set: "street", word: [2, "four"], light: "golden", cam: CAM.fit([0.2, 1.4, -0.4], { w: 3.6, a0: -12, a1: -4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { [["ann", -1.2], ["you", -0.4], ["olle", 0.4], ["lars", 1.2]].forEach(([id, x], i) => S.actor(id, { x, z: -0.4 + (i % 2) * 0.2, expr: i === 3 ? "smile_closed" : "grin", look: 0 }));
            S.pop("label", tFour, 46, { x: 0, y: 2.35, z: -0.2, w: 2.2, h: 0.36, text: "≈ 4,000,000 SWEDES", bg: BLUE, col: YEL, hold: true }); } },
        // 6 · may pick their pension funds: you pull the catalogue from the mailbox; YOU
        { set: "street", word: [2, "pick"], light: "golden", cam: CAM.fit([-1.4, 1.35, 0.2], { w: 2.0, a0: 16, a1: 6, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.mlid.rotation.x = -1.2; S.actor("you", { x: -1.0, z: 0.5, expr: "grin", prop: "paper", look: -0.4 });
            S.pop("label", tPick2, 40, { x: -1.0, y: 2.25, z: 0.6, w: 0.6, h: 0.26, text: "YOU", bg: GOLD, col: INK, hold: true }); } },
        // 7 · Your catalogue lists 456 funds: dissolve to your living room, you on the sofa reading; 456 FUNDS
        { set: "living", beat: 3, trans: "dissolve", light: "interior", cam: CAM.fit([0, 1.1, -1.4], { w: 3.0, a0: -14, a1: -4, elev: 10, push: 0.1 }),
          act: (S, u, f) => { S.actor("you", { x: 0, y: 0.05, z: -1.75, mode: "sit", expr: "neutral", prop: "paper", look: 0 }); H.tv.draw({ mode: "off" });
            S.pop("label", t456 - 4, 46, { x: 0.2, y: 2.2, z: -1.3, w: 1.3, h: 0.34, text: "456 FUNDS", bg: BLUE, col: YEL, hold: true }); } },
        // 8 · and their past returns: insert on the 5-YEARS column, arrows up
        { set: "living", word: [3, "past"], light: "interior", steady: true, coc: 11, cam: CAM.fit([0.15, 0.43, -0.5], { w: 0.7, a0: 6, a1: -2, elev: 66, push: 0.1 }),
          act: (S, u, f) => { H.cat.draw({}); S.pop("arrow", tPast + 2, 28, { x: 0.3, y: 0.55, z: -0.55, w: 0.12, h: 0.22, dir: "up" }); S.pop("arrow", tPast + 8, 24, { x: 0.18, y: 0.55, z: -0.45, w: 0.1, h: 0.18, dir: "up" }); } },
        // 9 · Ads say choose: whip to the TV, the ad shouts CHOOSE!
        { set: "living", beat: 4, trans: "whip", dir: 1, light: "interior", coc: 9, cam: CAM.fit([2.0, 0.95, -1.2], { w: 1.5, a0: -40, a1: -30, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.tv.draw({ mode: "ad", big: f % 12 < 6 }); S.say("Choose!", tChoose - 4, 26, { x: 1.7, y: 1.6, z: -0.9, w: 0.8, h: 0.4, tail: "right" }); } },
        // 10 · Two in three do: street, three neighbours; two hands shoot up, 2 IN 3
        { set: "street", word: [4, "Two"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0, 1.4, -0.4], { w: 3.0, a0: 8, a1: 0, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const up = f >= tTwo + 6; S.actor("ann", { x: -0.9, z: -0.4, expr: up ? "laugh" : "neutral", prop: up ? "up" : undefined, look: 0 });
            S.actor("you", { x: 0, z: -0.3, expr: up ? "grin" : "neutral", prop: up ? "up" : undefined, look: 0 }); S.actor("lars", { x: 0.9, z: -0.4, expr: "smile_closed", look: 0 });
            S.pop("label", tDo - 6, 40, { x: -0.4, y: 2.45, z: -0.2, w: 1.0, h: 0.34, text: "2 IN 3", bg: GOLD, col: INK, hold: true }); } },
        // 11 · Lazy Lars next door ticks nothing: whip to his birch garden, asleep in the deck chair, zz
        { set: "garden", beat: 5, trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0.2, 0.9, 0.0], { w: 2.4, a0: -16, a1: -6, elev: 8, push: 0.1 }),
          act: (S, u, f) => { S.actor("lars", { x: 0, y: 0.05, z: -0.1, mode: "sit", expr: "smile_closed", look: 0 }); S.fx("zz", { x: 0.4, y: 1.6, z: 0.0, w: 0.4, h: 0.5 });
            S.pop("label", tLazy, 50, { x: -0.3, y: 1.95, z: 0.1, w: 1.1, h: 0.28, text: "LAZY LARS", bg: RED, col: "#ffffff", hold: true }); } },
        // 12 · lands in the default: insert on his blank form, DEFAULT stamp SLAMS
        { set: "garden", word: [5, "lands"], light: "golden", steady: true, coc: 11, cam: CAM.fit([0.9, 0.52, 0.1], { w: 0.75, a0: 6, a1: 0, elev: 58, push: 0.1 }),
          act: (S, u, f) => { S.kick(tDef, 0.1); S.pop("label", tDef, 40, { x: 0.9, y: 0.62, z: 0.15, w: 0.5, h: 0.16, text: "DEFAULT", bg: "#3a8a5a", col: "#ffffff", hold: true });
            S.pop("puff", tDef, 12, { x: 0.9, y: 0.58, z: 0.15, w: 0.6, h: 0.3 }); } },
        // 13 · You pick the star: living room, you lean in and point at the catalogue, grinning
        { set: "living", beat: 6, trans: "whip", dir: -1, light: "interior", cam: CAM.fit([0, 1.0, -1.0], { w: 2.2, a0: 14, a1: 4, elev: 12, push: 0.12 }),
          act: (S, u, f) => { H.cat.draw({ glow: true }); S.actor("you", { x: -0.2, y: 0.05, z: -1.75, mode: "sit", expr: "grin", prop: "point", look: 0.3 });
            S.pop("stars", tStar - 2, 20, { x: 0.1, y: 0.7, z: -0.5, w: 0.6, h: 0.4 }); } },
        // 14 · Contura, tech and health care: insert on the gold row, ring, TECH & HEALTH
        { set: "living", word: [6, "Contura,"], light: "interior", steady: true, coc: 11, cam: CAM.fit([-0.05, 0.43, -0.52], { w: 0.62, a0: -4, a1: 2, elev: 66, push: 0.1 }),
          act: (S, u, f) => { H.cat.draw({ glow: true }); S.pop("ring", tCon, 30, { x: -0.05, y: 0.47, z: -0.52, w: 0.5, h: 0.1 }); } },
        // 15 · up 534% in five years: the TV chart rockets; +534%; you cheer
        { set: "living", word: [6, "up"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([1.6, 1.0, -1.3], { w: 2.4, a0: -28, a1: -18, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.tv.draw({ mode: "chart", k: Math.round(20 * E.prog(f, S.a, t34 + 4)) / 20 }); S.actor("you", { x: 0.7, z: -0.9, expr: f >= t34 ? "laugh" : "grin", prop: f >= t34 ? "fists" : "point", look: 0.6 });
            S.pop("word", t34 + 2, 34, { x: 2.0, y: 1.85, z: -1.0, w: 1.0, h: 0.36, text: "+534%", col: GREEN }); } },
        // 16 · Three years later, who's worse off?: dissolve to the street at dusk, you and Lars side by side, question marks
        { set: "street", beat: 7, trans: "dissolve", light: "sunset", cam: CAM.fit([-0.2, 1.4, -0.3], { w: 2.4, a0: -6, a1: 4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("you", { x: -0.55, z: -0.3, expr: "grin", look: 0.4 }); S.actor("lars", { x: 0.55, z: -0.3, expr: "smile", look: -0.4 });
            S.pop("question", tWorse - 2, 30, { x: -0.55, y: 2.2, z: -0.2, w: 0.3, h: 0.45, hold: true }); S.pop("question", tOff - 2, 24, { x: 0.55, y: 2.25, z: -0.2, w: 0.3, h: 0.45, hold: true }); } },
        // 17 · You see, it's like boarding a roller coaster: push THROUGH into the amusement park at sunset, the whole coaster
        { set: "park", beat: 8, trans: "zoom", light: "sunset", cam: CAM.fit([0, 2.6, TZ], { w: 9.5, a0: -8, a1: 4, elev: 8, push: 0.08 }),
          act: (S, u, f) => { const x = 3.6 + 1.3 * E.ss(E.prog(f, S.a, tPeople)); cartAt(x); S.actor("ann", { x: x - 0.2, y: 0.57, z: TZ + 0.05, mode: "sit", expr: "laugh", scale: 0.85 }); } },
        // 18 · the people getting off are screaming: riders hop off at the exit, arms up, WHEEE!
        { set: "park", word: [8, "people"], light: "sunset", cam: CAM.fit([5.0, 1.3, TZ + 0.8], { w: 2.8, a0: -14, a1: -4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { cartAt(5.0); S.actor("ann", { x: 4.7, y: 0.5, z: TZ + 1.2, expr: "laugh", prop: "up", look: 0.2 }); S.actor("olle", { x: 5.4, y: 0.5, z: TZ + 1.3, expr: "laugh", prop: "fists", look: -0.2 });
            S.say("Wheee!", tScr - 2, 30, { x: 5.0, y: 2.55, z: TZ + 1.2, w: 0.9, h: 0.4 }); } },
        // 19 · Their ride is over: crane up the climb to the peak station, you step into the cart under BOARD HERE
        { set: "park", beat: 9, trans: "whip", dir: -1, light: "sunset", cam: CAM.fit([0, 5.0, TZ - 0.4], { w: 3.0, a0: 10, a1: 2, e0: -4, e1: 2, push: 0.1 }),
          act: (S, u, f) => { cartAt(0.0); S.actor("you", { x: -0.1, y: 4.4, z: TZ - 1.0, expr: "grin", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.3), look: 0 });
            S.pop("label", tOver - 4, 36, { x: -1.0, y: 5.6, z: TZ + 0.2, w: 1.2, h: 0.3, text: "RIDE OVER", bg: RED, col: "#ffffff" }); } },
        // 20 · Yours starts at the top: you sit in the cart at the peak; it creeps over the edge, kick on "top."
        { set: "park", word: [9, "Yours"], light: "sunset", coc: 9, cam: CAM.fit([0.5, 4.8, TZ], { w: 1.9, a0: -10, a1: -2, elev: 2, push: 0.14 }),
          act: (S, u, f) => { const x = 0.1 + 0.55 * E.easeIn(E.prog(f, tYours, tTop + 4)); ride(S, f, x, f >= tTop ? "shock" : "grin"); S.kick(tTop, 0.12);
            S.pop("label", tTop, 30, { x: x, y: trackY(x) + 1.45, z: TZ + 0.3, w: 0.8, h: 0.26, text: "THE TOP", bg: GOLD, col: INK }); } },
        // 21 · By October 2003: SMASH, the cart plunges down the drop, OCT 2003
        { set: "park", beat: 10, trans: "smash", light: "storm", cam: CAM.fit([2.0, 2.6, TZ], { w: 4.2, a0: 14, a1: 4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const x = 0.9 + 2.3 * E.easeIn(E.prog(f, S.a, tLost)); ride(S, f, x, "shock"); S.pop("speed", S.a + 2, 30, { x: x, y: trackY(x) + 0.8, z: TZ + 0.4, w: 1.2, h: 1.0 });
            S.pop("label", tOct, 40, { x: 2.4, y: 4.5, z: TZ + 0.4, w: 1.3, h: 0.34, text: "OCT 2003", bg: INK, col: GOLD, hold: true }); } },
        // 22 · Contura has lost 69.5%: whip to the snowy street, you open the statement, shocked; -69.5% slams
        { set: "street", word: [10, "lost"], trans: "whip", dir: 1, light: "cold", snow: 0.6, cam: CAM.fit([-1.0, 1.4, 0.4], { w: 2.0, a0: -10, a1: -2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.snow(0.6); S.actor("you", { x: -1.0, z: 0.5, expr: f >= t69 ? "shock" : "nervous", prop: "paper", look: 0 }); S.kick(tPct10, 0.1);
            S.pop("impact", t69, 40, { x: -1.0, y: 2.35, z: 0.7, w: 1.1, h: 0.42, text: "-69.5%" }); } },
        // 23 · Active pickers are down almost forty percent: scoreboard stage, both coin towers sink; PICKERS tower -39.6%
        { set: "score", beat: 11, trans: "whip", dir: -1, light: K.backdrop("#2a3a6a"), cam: CAM.fit([0, 1.5, -0.4], { w: 4.0, a0: -8, a1: 2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const k1 = 1 - 0.396 * E.ss(E.prog(f, tAct, tForty + 8)), k2 = 1 - 0.299 * E.ss(E.prog(f, tAct, tForty + 8)); H.bars.grow([k1, k2]);
            S.actor("you", { x: 0, z: 0.5, expr: f >= tForty ? "shock" : "nervous", look: 0.4 });
            S.pop("label", tForty, 50, { x: -1.2, y: 2.6 * 0.604 + 0.45, z: 0.2, w: 1.0, h: 0.32, text: "-39.6%", bg: RED, col: "#ffffff", hold: true }); } },
        // 24 · Lazy Lars, just under thirty: his garden under snow, Lars wakes and stretches; -29.9%
        { set: "garden", word: [11, "Lazy"], trans: "dissolve", light: "cold", cam: CAM.fit([0.2, 0.95, 0.0], { w: 2.2, a0: 10, a1: 2, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.snowG.visible = true; S.snow(0.5); const aw = f >= tLazy2 + 10; S.actor("lars", { x: 0, y: 0.05, z: -0.1, mode: "sit", expr: aw ? "smile" : "smile_closed", prop: aw ? "up" : undefined, look: 0 });
            S.pop("label", tThirty - 4, 40, { x: 0.0, y: 2.0, z: 0.1, w: 0.9, h: 0.32, text: "-29.9%", bg: "#3a8a5a", col: "#ffffff", hold: true }); } },
        // 25 · You bought the last five years: coaster at dusk, you in the cart at the bottom, looking back up the climb (+534% sign)
        { set: "park", beat: 12, trans: "dissolve", light: "sunset", cam: CAM.fit([0.4, 2.4, TZ], { w: 7.0, a0: 10, a1: 2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { ride(S, f, 3.5, "dazed"); S.pop("ring", tBought + 2, 30, { x: -2.6, y: 2.95, z: TZ + 0.6, w: 2.4, h: 0.6 }); } },
        // 26 · You got the next three: the cart rolls into the buffer — CRASH on "three."
        { set: "park", word: [12, "You", 1], light: (u, lf, f) => K.light(f >= tThree ? "storm" : "sunset"), cam: CAM.fit([5.4, 0.9, TZ], { w: 2.4, a0: -14, a1: -6, elev: 4, push: 0.12 }),
          act: (S, u, f) => { const x = Math.min(5.75, 4.2 + 1.55 * E.easeIn(E.prog(f, tYou2, tThree))); const hit = f >= tThree; ride(S, f, x, hit ? "dazed" : "nervous");
            H.cart.rotation.z = hit ? 0.06 * Math.sin((f - tThree) * 1.5) * Math.exp(-(f - tThree) * 0.15) : 0;
            S.kick(tThree, 0.25); S.pop("burst", tThree, 16, { x: 6.1, y: 0.8, z: TZ + 0.3, w: 1.2, h: 1.0 }); S.pop("stars", tThree + 2, 30, { x: x - 0.1, y: 1.75, z: TZ + 0.3, w: 0.6, h: 0.4 });
            S.pop("impact", tThree, 32, { x: 5.4, y: 1.95, z: TZ + 0.4, w: 1.4, h: 0.44, text: "CRASH!" }); } },
        // 27 · Follow…: calm golden street, you face us, pleased, pointing up at the follow card, framed low
        { set: "street", word: [13, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0, 2.25, 0.4], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.mlid.rotation.x = 0; S.actor("you", { x: 0, z: 0.6, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
