// "He Paid to Be Right" — John Burr Williams and The Theory of Investment Value (Harvard University Press, 1938).
// Documented (Wikipedia; CFA Institute Research Foundation, Kahn 2018; CFA Institute blog, Larrabee 2012; Seeking Alpha 2009;
// Rubinstein 2006): Williams was a security analyst in the 1920s; he went back to Harvard for an economics PhD to learn what
// caused the 1929 crash; his thesis on the intrinsic value of common stock became the 1938 book; a stock is worth the present
// worth of all its future dividends; publishers refused the book because of its algebra and Harvard University Press printed it
// only after he agreed to pay part of the printing cost.
// Invented for illustration: Hot-Tip Harry, the editor, the press clerk, the buyers on the staircase, the apple tree, every face,
// sign and set design.
// Worlds: a 1930s publisher's office (red wallpaper, manuscript stacks, a rubber stamp; frame 0: the camera chases a flying
// manuscript across the room onto the editor's desk); a 1920s statistical department (two desks, HOT TIPS); a violet
// "next buyer" staircase stage; a Harvard library with a chalkboard; an apple orchard (day, golden); a bronze dividend stage
// (a row of future-dividend coins shrinking with distance, a VALUE jar); the Harvard University Press counter (crimson walls).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a32", CRIMSON = "#8a1c24", GREEN = "#2f8a4a", VIOLET = "#33244a", BRONZE = "#4a3016";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;

  // ---- canvases ----
  const algebraPaint = (c, w, h) => { c.fillStyle = "#f6f0de"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#2a2440"; c.font = font(h, 0.085, true);
    const L = ["V = D₁/(1+i) + D₂/(1+i)² + …", "P = D / (r − g)", "Σ dₜ vᵗ", "∫ π(t) e^(−it) dt"]; L.forEach((s, i) => c.fillText(s, w / 2, h * (0.16 + i * 0.22)));
    c.strokeStyle = "#9a90b0"; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(w * 0.1, h * (0.26 + i * 0.22)); c.lineTo(w * 0.9, h * (0.26 + i * 0.22)); c.stroke(); } };
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#24402f"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#eef2e6";
    if (!q.v) { c.font = font(h, 0.3, true); c.fillText("SHARE = ?", w / 2, h * 0.5); }
    else { c.font = font(h, 0.16, true); c.fillText("VALUE =", w / 2, h * 0.22); c.font = font(h, 0.13, true); c.fillText("D₁/(1+i) + D₂/(1+i)² + …", w / 2, h * 0.55);
      c.fillStyle = GOLD; c.font = font(h, 0.1); c.fillText("EVERY DIVIDEND, SHRUNK FOR THE WAIT", w / 2, h * 0.84); } };
  const billPaint = (c, w, h) => { c.fillStyle = "#fbf8ee"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = CRIMSON; c.font = font(w, 0.13, true); c.fillText("PRINTING", w / 2, w * 0.18); c.fillText("BILL", w / 2, w * 0.34);
    c.fillStyle = "#8a8070"; for (let y = w * 0.5; y < h - w * 0.1; y += w * 0.13) c.fillRect(w * 0.12, y, w * (0.5 + 0.25 * ((y * 7) % 3) / 3), w * 0.04); };
  const coverPaint = (c, w, h) => { c.fillStyle = CRIMSON; c.fillRect(0, 0, w, h); ctr(c); c.strokeStyle = GOLD; c.lineWidth = 10; c.strokeRect(w * 0.06, h * 0.05, w * 0.88, h * 0.9);
    c.fillStyle = GOLD; c.font = font(h, 0.075, true); ["THE THEORY", "OF INVESTMENT", "VALUE"].forEach((s, i) => c.fillText(s, w / 2, h * (0.22 + i * 0.1)));
    c.font = font(h, 0.05, true); c.fillText("JOHN BURR WILLIAMS", w / 2, h * 0.62); c.font = font(h, 0.08, true); c.fillText("1938", w / 2, h * 0.82); };

  // dividend coins on the bronze stage
  const NC = 7, coinPos = (i) => [0.9, 1.3, 0.6 - i * 1.5], JAR = [-1.0, 0, 0.9];

  return {
    cast: {
      you: { jacket: "#6a5440", pants: "#3a3430", boots: "#2a1a10", hat: "hair", hair: "#3a2a1e", skin: "#f0c6a0", buttons: GOLD },
      harry: { jacket: "#d8a83a", pants: "#7a3a2a", boots: "#3a1a10", hat: "cap", cap: "#e8d8a0", capColor: "#e8d8a0", skin: "#efc09a", moustache: "#2a1a10", buttons: RED },
      editor: { jacket: "#2a2a3a", pants: "#2a2a30", boots: "#1a1a20", hat: "hair", hair: "#c8c8c0", moustache: "#a8a8a0", skin: "#efc4a0", build: "stout", buttons: "#8a8a9a" },
      clerk: { jacket: CRIMSON, pants: "#2a2a30", boots: "#1a1a20", hat: "hair", hair: "#6a3a20", skin: "#c99067", buttons: GOLD },
      buyer: { jacket: "#4a5a7a", pants: "#2a2d38", boots: "#2a1a10", hat: "bowler", cap: "#1a1a20", skin: "#e8b890" },
    },
    sets: {
      // 1930s publisher's office
      pub: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#7a3a2a", floor: "carpet:#3a2a4a", w: 8, d: 6, h: 4, windows: [2.4], door: false });
        B.prop.desk({ x: 0, z: -1.3, w: 2.0 });
        B.prop.sign({ x: -1.6, y: 2.4, z: -2.94, text: "EDITOR", bg: "#2a1a14", fg: GOLD, w: 1.4, h: 0.4, edge: GOLD });
        for (let i = 0; i < 4; i++) B.box(0.5, 0.35 + 0.25 * (i % 3), 0.65, "#f2ecdc", -2.6 + i * 0.55, 0, -2.3 + (i % 2) * 0.3);
        B.prop.sign({ x: -2.0, y: 1.25, z: -2.5, text: "SUBMISSIONS", bg: CREAM, fg: INK, w: 1.5, h: 0.3 });
        B.cyl(0.25, 0.2, 0.5, "metal:#5a5a62", 1.4, 0, -0.6, { seg: 18 });                                                  // wastebasket
        B.prop.lamp({ kind: "desk", x: -0.75, y: 0.81, z: -1.5 }); B.prop.plant({ x: 3.2, z: -2.4 });
        H.ms = B.dyn(B.grp(0, 0, 0, 0, 1)); B.box(0.5, 0.09, 0.66, "#f2ecdc", 0, 0, 0, { in: H.ms });
        B.plate(0.46, 0.62, B.textTex("V = D/(r−g)", "#f6f0de", "#2a2440", 1024, 1380), 0, 0.1, 0, { in: H.ms, rx: -Math.PI / 2, d: 0.005 });
        H.page = live(B, 0.75, 0.95, 0.35, 1.55, -1.55, algebraPaint, { frame: "#d8d0c0" });
        H.stamp = B.dyn(B.grp(0.45, 0.83, -1.05, 0, 1)); B.box(0.24, 0.08, 0.16, "#3a2418", 0, 0, 0, { in: H.stamp }); B.cyl(0.04, 0.04, 0.22, "#c9a44a", 0, 0.08, 0, { in: H.stamp }); B.ball(0.07, RED, 0, 0.32, 0, { in: H.stamp });
        B.lamp(0, 3, 1.5, "#ffe2b8", 1.0, 12);
      },
      // 1920s statistical department
      office: (B) => {
        B.set.room({ style: "office", wall: "panel:#3e5a6a", floor: "floor:#7a5232", w: 9, d: 7, h: 4.2, windows: [-2.8, 2.8], door: false });
        B.prop.desk({ x: -1.3, z: -2.2, w: 1.7 }); B.prop.desk({ x: 1.5, z: -2.2, w: 1.7 });
        for (let i = 0; i < 5; i++) B.box(0.42, 0.06, 0.55, i % 2 ? "#e8e0c8" : "#c8d8e8", -1.6, 0.81 + i * 0.06, -2.2);               // your reports
        B.plate(0.9, 0.3, B.textTex("REPORTS", "#e8e0c8", INK, 1024, 341), -1.0, 1.0, -1.76, { d: 0.01 });
        B.prop.sign({ x: 1.5, y: 1.0, z: -1.74, text: "HOT TIPS", bg: RED, fg: CREAM, w: 1.2, h: 0.36 });
        B.prop.phone({ x: 2.0, y: 0.81, z: -2.3 });
        B.prop.sign({ x: 0.1, y: 3.0, z: -3.44, text: "STATISTICAL DEPT.", bg: "#1c2a34", fg: GOLD, w: 2.8, h: 0.42, edge: GOLD });
        H.clock = B.prop.clock({ x: 0.1, y: 2.2, z: -3.42 });
        B.prop.lamp({ kind: "hang", x: -1.3, y: 4.2, z: -2 }); B.prop.lamp({ kind: "hang", x: 1.5, y: 4.2, z: -2 });
        B.lamp(0, 3, 1.5, "#fff0d8", 0.9, 12);
      },
      // violet "next buyer" staircase
      stair: (B) => {
        B.set.stage({ floor: "#2a1f3a", back: VIOLET });
        for (let i = 0; i < 6; i++) B.box(1.1, 0.5 * (i + 1), 1.4, i % 2 ? "#5a4a7a" : "#6a5a8a", -2.75 + 1.1 * i, 0, 0);
        B.prop.sign({ x: 2.75, y: 3.0 + 0.2, z: -0.6, text: "NEXT GUY?", bg: GOLD, fg: INK, w: 1.3, h: 0.36 });
        H.cert = B.dyn(B.plate(0.55, 0.4, B.textTex("SHARE", "#f4ecd0", "#2a4a2a", 1024, 745), 0, 0, 0, { d: 0.02, edge: GOLD }));
        B.lamp(-1, 6, 4, "#e8d8ff", 1.3, 16);
      },
      // Harvard library with chalkboard
      lib: (B) => {
        B.set.room({ style: "library", w: 8, d: 6, h: 4.2, door: false });
        H.board = live(B, 2.8, 1.5, 0.9, 2.2, -2.93, boardPaint, { frame: "#5a3a24" });
        B.prop.sign({ x: -2.4, y: 3.3, z: -2.93, text: "HARVARD", bg: CRIMSON, fg: CREAM, w: 1.6, h: 0.42, edge: GOLD });
        B.prop.desk({ x: -2.0, z: -1.6, w: 1.5 }); B.prop.lamp({ kind: "desk", x: -2.4, y: 0.81, z: -1.7 });
        for (let i = 0; i < 4; i++) B.box(0.36, 0.08, 0.5, ["#8a1c24", "#2a4a6a", "#4a6a2a", "#6a4a2a"][i], -1.7, 0.81 + i * 0.08, -1.6);
        B.lamp(0, 3, 1, "#ffe8c0", 0.9, 10);
      },
      // apple orchard
      orchard: (B) => {
        B.set.landscape({ kind: "meadow", seed: 17, count: 10, clear: 8 });
        B.prop.tree({ kind: "oak", x: 0.2, z: -2.6, s: 0.75 }); B.prop.tree({ kind: "oak", x: -5, z: -9, s: 0.8 }); B.prop.tree({ kind: "oak", x: 5.5, z: -10, s: 0.8 }); B.prop.tree({ kind: "oak", x: 1, z: -14, s: 0.8 });
        H.apples = []; for (const [x, y] of [[-0.6, 2.7], [0.45, 3.3], [1.0, 2.6], [-0.15, 2.35], [0.2, 3.85], [-0.9, 3.4]]) H.apples.push(B.dyn(B.ball(0.11, RED, x + 0.2, y, -1.35)));
        B.cyl(0.32, 0.25, 0.3, "planks:#a87a4a", 1.2, 0, -0.9, { seg: 16 });                                                     // basket
        H.inBasket = B.dyn(B.grp(1.2, 0.3, -0.9, 0, 1)); for (let i = 0; i < 4; i++) B.ball(0.1, RED, -0.12 + (i % 2) * 0.22, 0.03 * i, -0.06 + Math.floor(i / 2) * 0.12, { in: H.inBasket });
        // the scale on a stump (today vs ten years away)
        B.cyl(0.35, 0.4, 0.6, "bark", -1.9, 0, -0.4, { seg: 12 });
        H.scale = B.prop.scale({ x: -1.9, y: 0.6, z: -0.4 });
        H.appleBig = B.dyn(B.ball(0.14, RED, 0, 0, 0)); H.appleSmall = B.dyn(B.ball(0.06, RED, 0, 0, 0));
        H.book = B.dyn(B.plate(0.36, 0.5, B.textTex("1938", CRIMSON, GOLD, 512, 711), 0, 0, 0, { d: 0.04, edge: GOLD }));
        H.drop = B.dyn(B.ball(0.12, RED, 0, 0, 0));
        B.lamp(0, 4, 3, "#fff0d0", 0.8, 12);
      },
      // bronze dividend stage
      div: (B) => {
        B.set.stage({ floor: "#5a3a1e", back: BRONZE });
        H.coins = []; for (let i = 0; i < NC; i++) { const [x, y, z] = coinPos(i); const g = B.dyn(B.grp(x, y, z, 0, 1)); B.cyl(0.36, 0.36, 0.08, GOLD, 0, -0.04, 0, { in: g, rx: Math.PI / 2, seg: 28 });
          B.plate(0.5, 0.16, B.textTex("YEAR " + (i + 1), "#3a2418", GOLD, 1024, 328), 0, -0.55, 0.05, { in: g, d: 0.01 }); H.coins.push(g); }
        B.prop.pedestal({ x: JAR[0], z: JAR[2], r: 0.55, h: 0.2 });
        H.fill = B.dyn(B.cyl(0.38, 0.38, 1.2, "metal:#f2c14e", JAR[0], 0.2, JAR[2], { seg: 24 }));
        B.plate(0.8, 0.26, B.textTex("VALUE", GREEN, CREAM, 1024, 333), JAR[0], 1.55, JAR[2] + 0.1, { d: 0.03, edge: GOLD });
        B.lamp(-1, 5, 4, "#ffe0b0", 1.3, 16);
      },
      // Harvard University Press counter
      press: (B) => {
        B.set.room({ style: "bank", wall: "plaster:#8a1c24", floor: "floor:#6a4630", w: 8, d: 6, h: 4.2, windows: [-2.6], door: false });
        B.prop.counter({ x: 0.2, z: -1.4, w: 4.0, col: "westwood:#5a3a22" });
        B.prop.sign({ x: 0.2, y: 2.9, z: -2.93, text: "HARVARD UNIVERSITY PRESS", bg: "#2a1a14", fg: GOLD, w: 3.6, h: 0.5, edge: GOLD });
        B.prop.shelf({ x: 2.6, z: -2.75, w: 1.6, h: 2.2 });
        H.bill = live(B, 0.45, 1.6, 0.0, 1.6, -0.98, billPaint, { frame: "#d8d0c0" });
        H.cover = live(B, 0.55, 0.75, -0.55, 1.5, -1.3, coverPaint, { frame: GOLD });
        H.cash = B.dyn(B.grp(-0.1, 1.12, -1.25, 0, 1)); for (let i = 0; i < 3; i++) B.box(0.3, 0.03, 0.16, "#7ab07a", 0, i * 0.03, 0, { in: H.cash });
        B.prop.lamp({ kind: "hang", x: 0, y: 4.2, z: -1 });
        B.lamp(0, 3, 1.5, "#ffe0c0", 1.0, 12);
      },
    },
    shots: (() => {
      const tPublishers = W(0, "publishers"), tAlg0 = W(0, "algebra."),
        tImagine = W(1, "Imagine"), tJohn = W(1, "John"), tAnalyst = W(1, "analyst"), tTwenties = W(1, "twenties."),
        tHot = W(2, "Hot-Tip"), tWhat2 = W(2, "what"), tPays = W(2, "pays."),
        tThen = W(3, "Then"), t29 = W(3, "twenty-nine"), tAnd3 = W(3, "and"), tVanish = W(3, "vanishes."),
        tSo4 = W(4, "So"), tHarvard = W(4, "Harvard"), tWhy = W(4, "why."),
        tWhat5 = W(5, "What"), tNobody = W(5, "nobody"),
        tYou6 = W(6, "You"), tApples = W(6, "apples"), tDrop = W(6, "drop."),
        tAnd7 = W(7, "And"), tTen = W(7, "ten"), tLess = W(7, "less"), tToday = W(7, "today."),
        tSo8 = W(8, "So"), tAdd = W(8, "add"), tShrunk = W(8, "shrunk"), tWait = W(8, "wait."),
        tThats = W(9, "That's"), tValue9 = W(9, "value,"), tWhatever = W(9, "whatever"), tShouts = W(9, "shouts."),
        tPub10 = W(10, "Publishers"), tAlg10 = W(10, "algebra"), tNo = W(10, "no."),
        tHarv11 = W(11, "Harvard's"), tYes = W(11, "yes,"), tPay11 = W(11, "pay"), tBill = W(11, "bill."),
        tSo12 = W(12, "So"), tPay12 = W(12, "pay"), tIdea = W(12, "idea"), tWorth = W(12, "worth"), tYou12 = W(12, "you."),
        tFollow = W(13, "Follow.");

      // ---- helpers ----
      const msFly = (k) => { const x = E.lerp(-3.0, 0.1, k), z = E.lerp(1.6, -1.15, k), y = E.lerp(2.5, 0.83, k) + 0.9 * Math.sin(Math.PI * k); return [x, y, z]; };
      const pub = (o = {}) => { const p = o.ms ?? [0.1, 0.83, -1.15]; H.ms.visible = o.ms !== null; if (o.ms !== null) { H.ms.position.set(p[0], p[1], p[2]); H.ms.rotation.y = o.spin ?? 0.15; }
        H.page.p.visible = !!o.page; H.stamp.position.y = 0.83 + (o.stamp ?? 0.4); };
      const stamp = (f, t0) => (f < t0 - 5 ? 0.45 : f < t0 ? 0.45 * (1 - E.easeIn(E.prog(f, t0 - 5, t0))) : 0.02 + 0.3 * E.ss(E.prog(f, t0 + 6, t0 + 16)));
      const step = (i) => [-2.75 + 1.1 * i, 0.5 * (i + 1)];
      const cert = (s, dy = 0) => { const i = Math.min(5, Math.floor(s)), j = Math.min(5, i + 1), k = s - i; const [x0, y0] = step(i), [x1, y1] = step(j);
        H.cert.position.set(E.lerp(x0, x1, k) + 0.25, E.lerp(y0, y1, k) + 1.95 + 0.25 * Math.sin(Math.PI * k) + dy, 0.35); };
      const buyers = (S, n, o = {}) => { for (let i = 0; i < n; i++) { const [x, y] = step(i); S.actor(i === 4 ? "harry" : "buyer", { key: "b" + i, x, y, z: 0.1, expr: o.expr?.(i) ?? "grin", prop: "up", look: 0.3 }); } };
      const orch = (o = {}) => { const fallen = o.fallen ?? 0; H.apples.forEach((a, i) => (a.visible = i >= fallen)); H.inBasket.visible = !!o.basket;
        const a = o.tilt ?? 0; H.scale.tilt(a); const cx = -1.9, cy = 0.6 + 1.4;
        H.appleBig.position.set(cx - 0.78 * Math.cos(a), cy - 0.78 * Math.sin(a) - 0.55 + 0.17, -0.4); H.appleSmall.position.set(cx + 0.78 * Math.cos(a), cy + 0.78 * Math.sin(a) - 0.55 + 0.09, -0.4);
        H.book.visible = !!o.book; if (o.book) { H.book.position.set(o.book[0], o.book[1], o.book[2]); H.book.rotation.x = -0.3; }
        H.drop.visible = !!o.drop; if (o.drop) H.drop.position.set(o.drop[0], o.drop[1], o.drop[2]); };
      const divs = (o = {}) => { const sh = o.shrink ?? 0, fly = o.fly ?? 0; H.coins.forEach((g, i) => { const [x, y, z] = coinPos(i); const sc = E.lerp(1, Math.pow(0.82, i), sh);
          const k = E.clamp(fly * 1.6 - i * 0.1); g.position.set(E.lerp(x, JAR[0], E.ss(k)), E.lerp(y, 1.6, E.ss(k)) + 0.6 * Math.sin(Math.PI * k), E.lerp(z, JAR[2], E.ss(k))); g.scale.setScalar(sc * (1 - 0.6 * k)); g.visible = k < 0.98; });
        H.fill.scale.y = Math.max(0.02, E.lerp(0.04, 1, o.fill ?? 0)); };
      const press = (o = {}) => { const L = o.bill ?? 0; H.bill.p.visible = L > 0.02; H.bill.p.scale.y = Math.max(0.02, L); H.bill.p.position.y = 1.6 + 0.8 - 0.8 * L - 0.8 * (1 - L) * 0 ;
        H.bill.p.position.y = 2.4 - 0.8 * L; H.cover.p.visible = !!o.book; H.cash.visible = !!o.cash; if (o.cashX != null) H.cash.position.x = o.cashX; };

      return [
        // 0 · frame 0: a manuscript flies across the publisher's office; the camera chases it onto the editor's desk
        { set: "pub", f: 0, light: "office", steady: true,
          cam: CAM.follow((u) => msFly(E.ss(Math.min(1, u * 1.1))), [1.3, 0.55, 2.4], [0, -0.2, -0.6], 50),
          act: (S, u, f) => { const k = E.ss(Math.min(1, u * 1.1)); pub({ ms: msFly(k), spin: 6 * (1 - k) }); S.actor("editor", { x: 0, z: -2.1, expr: "stern", look: -0.3 });
            for (let i = 0; i < 4; i++) S.pop("paper", 4 + i * 9, 22, { x: E.lerp(-2.6, -0.3, i / 4), y: 2.4, z: E.lerp(1.4, -0.4, i / 4), w: 0.3, h: 0.22, rise: -0.6, spin: 2 });
            S.pop("speed", 3, 30, { x: -2.2, y: 2.6, z: 1.2, w: 0.9, h: 0.9, pop: false }); } },
        // 1 · publishers turned it down for its algebra: the editor holds up a page of formulas, the stamp slams NO
        { set: "pub", word: [0, "publishers"], lead: 3, light: "office", cam: CAM.fit([0.15, 1.3, -1.6], { w: 2.4, a0: 12, a1: 6, elev: 5, push: 0.1 }),
          act: (S, u, f) => { pub({ page: true, stamp: stamp(f, tAlg0) }); S.actor("editor", { x: -0.25, z: -2.1, expr: f > tAlg0 - 10 ? "shock" : "stern", prop: "paper", look: 0.4 });
            S.pop("label", tAlg0 - 14, 40, { x: 0.35, y: 2.2, z: -1.4, w: 1.1, h: 0.34, text: "ALGEBRA?!", bg: CREAM, col: RED, hold: true });
            S.kick(tAlg0, 0.1); S.pop("impact", tAlg0, 24, { x: 0.6, y: 1.15, z: -0.9, w: 1.0, h: 0.6, text: "NO!" }); } },
        // 2 · Imagine you're John Burr Williams: whip into the 1920s statistical department, you walk to your desk
        { set: "office", word: [1, "Imagine"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.1, 1.7, -1.6], { w: 5.0, a0: -16, a1: -8, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.clock.time(9 + u); const k = E.ss(E.prog(f, S.a, S.a + 40)); S.actor("you", { x: E.lerp(-3.0, -1.3, k), z: E.lerp(0.2, -1.3, k), mode: k < 1 ? "stroll" : "stand", phase: f * 0.05, expr: "smile", look: 0.3 });
            S.actor("harry", { x: 1.5, z: -1.4, expr: "grin", look: -0.5 });
            S.pop("label", tJohn - 2, 60, { x: -1.3, y: 2.35, z: -1.1, w: 2.3, h: 0.36, text: "JOHN BURR WILLIAMS", bg: CREAM, col: INK, hold: true }); } },
        // 3 · a young stock analyst in the twenties: close on you with a report
        { set: "office", word: [1, "analyst"], lead: 3, light: "interior", cam: CAM.fit([-1.3, 1.4, -1.3], { w: 2.0, a0: 16, a1: 8, elev: 3, push: 0.12 }),
          act: (S, u, f) => { H.clock.time(10); S.actor("you", { x: -1.3, z: -1.3, expr: "grin", prop: "paper", look: 0.1 });
            S.pop("label", tTwenties - 6, 40, { x: -0.75, y: 2.2, z: -1.1, w: 0.9, h: 0.36, text: "1920s", bg: GOLD, col: INK, hold: true }); } },
        // 4 · Hot-Tip Harry: cut to the desk next door, Harry on the phone, HOT TIPS
        { set: "office", word: [2, "Hot-Tip"], lead: 2, light: "interior", cam: CAM.fit([1.5, 1.45, -1.5], { w: 2.4, a0: -16, a1: -8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.clock.time(10.5); S.actor("harry", { x: 1.4, z: -1.4, expr: "laugh", prop: "point", look: -0.2 });
            S.pop("label", tHot, 50, { x: 1.4, y: 2.3, z: -1.2, w: 1.7, h: 0.36, text: "HOT-TIP HARRY", bg: RED, col: CREAM, hold: true }); S.pop("dollar", tHot + 8, 20, { x: 2.0, y: 1.9, z: -1.2, w: 0.3, h: 0.3, rise: 0.4 }); } },
        // 5 · prices stocks by what the next guy pays: Harry shouts, you frown
        { set: "office", word: [2, "what"], lead: 3, light: "interior", cam: CAM.fit([0.2, 1.45, -1.3], { w: 3.4, a0: 10, a1: 4, elev: 3, push: 0.08 }),
          act: (S, u, f) => { H.clock.time(11); S.actor("harry", { x: 1.2, z: -1.4, expr: "laugh", prop: "up", look: -0.3 }); S.actor("you", { x: -0.9, z: -1.2, expr: "stern", prop: "chin", look: 0.5 });
            S.say("Someone'll pay more!", tWhat2 - 2, 46, { x: 0.75, y: 2.4, z: -1.2, w: 1.7, h: 0.46, tail: "right" }); } },
        // 6 · Then 1929 hits: smash to the violet staircase, buyers pass the share up toward NEXT GUY?
        { set: "stair", word: [3, "Then"], trans: "smash", light: K.backdrop(VIOLET), steady: true,
          cam: CAM.follow((u) => { const s = 4 * E.ss(u); return [-2.75 + 1.1 * s, 0.5 * s + 1.5, 0]; }, [0.6, 0.3, 5.4], [0.5, 0.1, 0], 46),
          act: (S, u, f) => { cert(4 * E.ss(u)); buyers(S, 5); S.actor("buyer", { key: "next", x: step(5)[0], y: step(5)[1], z: 0.1, expr: "grin", look: -0.3 });
            S.pop("label", t29 - 4, 50, { x: H.cert.position.x + 0.9, y: H.cert.position.y + 0.1, z: 0.5, w: 1.0, h: 0.4, text: "1929", bg: RED, col: CREAM, hold: true }); S.kick(t29, 0.08); } },
        // 7 · and the next guy vanishes: poof on the top step, the share drops past Harry
        { set: "stair", word: [3, "and"], lead: 2, light: K.light("storm", { sat: 0.8 }), cam: CAM.fit([1.9, 3.4, 0.2], { w: 3.6, a0: -8, a1: -2, elev: 2, push: 0.06 }),
          act: (S, u, f) => { const gone = f >= tVanish; const fall = E.easeIn(E.prog(f, tVanish + 2, tVanish + 20)); H.cert.position.set(step(5)[0] - 0.6, 4.2 - 3.4 * fall, 0.35); H.cert.rotation.z = 2.4 * fall;
            buyers(S, 5, { expr: (i) => (i === 4 && gone ? "shock" : "grin") }); if (!gone) S.actor("buyer", { key: "next", x: step(5)[0], y: step(5)[1], z: 0.1, expr: "neutral", look: -0.3 });
            S.pop("puff", tVanish, 20, { x: step(5)[0], y: step(5)[1] + 1.0, z: 0.4, w: 1.4, h: 1.4 }); S.kick(tVanish, 0.1); S.pop("exclaim", tVanish + 3, 20, { x: step(4)[0] + 0.3, y: step(4)[1] + 2.0, z: 0.4, w: 0.3, h: 0.45 }); } },
        // 8 · So you go back to Harvard: whip into the library, you arrive under the HARVARD sign
        { set: "lib", word: [4, "So"], trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([-0.6, 1.9, -1.6], { w: 4.4, a0: 14, a1: 6, elev: 5, push: 0.08 }),
          act: (S, u, f) => { H.board.draw({}); const k = E.ss(E.prog(f, S.a, S.a + 34)); S.actor("you", { x: E.lerp(1.6, -1.0, k), z: -1.1, mode: k < 1 ? "stroll" : "stand", phase: f * 0.05, expr: "nervous", prop: "hold", look: -0.2 });
            S.pop("question", tWhy - 2, 20, { x: -0.6, y: 2.4, z: -1.0, w: 0.35, h: 0.45 }); } },
        // 9 · What is a share worth if nobody wants it?: night, you point at the chalkboard SHARE = ?
        { set: "lib", word: [5, "What"], light: "night", cam: CAM.fit([0.4, 1.85, -1.8], { w: 3.6, a0: -12, a1: -4, elev: 3, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({}); S.actor("you", { x: -0.75, z: -1.0, expr: "nervous", prop: "point", look: 0.6 });
            S.pop("label", tNobody - 2, 30, { x: 0.9, y: 3.3, z: -2.7, w: 1.5, h: 0.36, text: "NO BUYERS", bg: RED, col: CREAM, hold: true }); S.pop("question", tWhat5 + 6, 40, { x: -0.6, y: 2.4, z: -1.0, w: 0.4, h: 0.5 }); } },
        // 10 · You see, a tree is worth the apples it'll drop: whip to the orchard, you beside the apple tree
        { set: "orchard", word: [6, "You"], trans: "whip", dir: 1, light: "day", cam: CAM.fit([0.0, 2.1, -1.4], { w: 4.2, a0: -14, a1: -6, elev: 4, push: 0.08 }),
          act: (S, u, f) => { orch({}); S.actor("you", { x: -0.55, z: -0.3, expr: "smile", prop: "point", look: 0.5 }); } },
        // 11 · the apples it'll drop: apples fall one by one into the basket
        { set: "orchard", word: [6, "apples"], lead: 2, light: "day", cam: CAM.fit([0.9, 1.4, -1.0], { w: 2.4, a0: 18, a1: 10, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const n = Math.min(3, Math.floor((f - S.a) / 9)); orch({ fallen: n, basket: n > 0 });
            const k = E.prog(f, S.a + n * 9, S.a + n * 9 + 9); if (n < 3) orch({ fallen: n, basket: n > 0, drop: [E.lerp(H.apples[n].position.x, 1.2, k), E.lerp(H.apples[n].position.y, 0.45, E.easeIn(k)), E.lerp(-1.35, -0.9, k)] });
            for (let i = 0; i < 3; i++) S.pop("coin", S.a + 9 + i * 9, 10, { x: 1.2, y: 0.7, z: -0.8, w: 0.2, h: 0.2, rise: 0.3 }); } },
        // 12 · an apple ten years away: dissolve, you weigh two apples on the stump scale, TODAY vs 10 YEARS
        { set: "orchard", word: [7, "And"], trans: "dissolve", light: "golden", cam: CAM.fit([-1.5, 1.6, -0.4], { w: 3.2, a0: -18, a1: -10, elev: 4, push: 0.08 }),
          act: (S, u, f) => { orch({ basket: true, fallen: 3, tilt: 0 }); S.actor("you", { x: -0.45, z: 0.2, expr: "neutral", prop: "chin", look: -0.6 });
            S.pop("label", tTen - 2, 60, { x: -1.1, y: 1.85, z: -0.2, w: 1.1, h: 0.3, text: "10 YEARS", bg: VIOLET, col: CREAM, hold: true }); S.pop("label", tAnd7 + 4, 60, { x: -2.45, y: 1.85, z: -0.2, w: 0.8, h: 0.3, text: "TODAY", bg: GREEN, col: CREAM, hold: true }); } },
        // 13 · worth less than one today: insert, the scale drops toward TODAY
        { set: "orchard", word: [7, "less"], lead: 3, light: "golden", steady: true, coc: 11, cam: CAM.fit([-1.9, 1.55, -0.4], { w: 2.5, a0: 6, a1: 2, elev: 2, push: 0.08 }),
          act: (S, u, f) => { const a = -0.28 * E.back(E.prog(f, tLess, tLess + 12)); orch({ basket: true, fallen: 3, tilt: a }); S.kick(tToday, 0.04);
            S.pop("label", tLess + 2, 50, { x: -2.45, y: 2.4, z: -0.2, w: 0.8, h: 0.3, text: "TODAY", bg: GREEN, col: CREAM, hold: true }); S.pop("label", tLess + 6, 50, { x: -1.35, y: 2.4, z: -0.2, w: 0.8, h: 0.3, text: "LATER", bg: VIOLET, col: CREAM, hold: true }); } },
        // 14 · So you add up every future dividend: push through into the bronze stage, a row of YEAR coins into the distance
        { set: "div", word: [8, "So"], trans: "zoom", light: K.backdrop(BRONZE), cam: CAM.fit([0.5, 1.4, -2.0], { w: 3.6, a0: -26, a1: -18, elev: 6, push: 0.1 }),
          act: (S, u, f) => { divs({}); S.actor("you", { x: 1.95, z: 0.9, expr: "grin", prop: "point", look: -0.5 });
            for (let i = 0; i < 4; i++) S.pop("sparks", tAdd + 4 + i * 6, 12, { x: 0.9, y: 1.3, z: 0.6 - i * 1.5, w: 0.7, h: 0.7 }); } },
        // 15 · each shrunk for the wait: the far coins shrink — DISCOUNTED
        { set: "div", word: [8, "shrunk"], lead: 3, light: K.backdrop(BRONZE), cam: CAM.fit([0.8, 1.3, -3.0], { w: 2.6, a0: 22, a1: 14, elev: 3, push: 0.08 }),
          act: (S, u, f) => { divs({ shrink: E.ss(E.prog(f, tShrunk, tWait + 6)) });
            S.pop("label", tShrunk + 4, 40, { x: 0.9, y: 2.3, z: -1.0, w: 1.6, h: 0.34, text: "SHRUNK FOR THE WAIT", bg: CREAM, col: INK, hold: true }); } },
        // 16 · That's the real value: the coins fly into the VALUE jar, it fills with gold
        { set: "div", word: [9, "That's"], lead: 2, light: K.backdrop(BRONZE), cam: CAM.fit([-0.4, 1.4, 0.0], { w: 3.0, a0: -10, a1: -4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, S.a, tValue9 + 8); divs({ shrink: 1, fly: k, fill: E.ss(k) }); S.actor("you", { x: -0.15, z: 1.5, expr: "laugh", prop: "up", look: -0.5 });
            S.pop("stars", tValue9, 18, { x: -1.0, y: 1.6, z: 1.0, w: 1.0, h: 0.8 }); } },
        // 17 · whatever Harry shouts: Harry storms in shouting, his shout bubble pops; the jar doesn't budge
        { set: "div", word: [9, "whatever"], lead: 2, light: K.backdrop(BRONZE), cam: CAM.fit([0.0, 1.45, 0.4], { w: 3.4, a0: 10, a1: 4, elev: 3, push: 0.08 }),
          act: (S, u, f) => { divs({ shrink: 1, fly: 1, fill: 1 }); S.actor("harry", { x: 1.0, z: 0.6, expr: "laugh", prop: "fists", look: -0.5 }); S.actor("you", { x: -0.35, z: 1.4, expr: "smile_closed", look: 0.4 });
            S.say("It's worth way more!", tWhatever - 2, 32, { x: 0.55, y: 2.4, z: 0.8, w: 1.7, h: 0.46, tail: "right" }); S.pop("puff", tShouts + 2, 16, { x: 0.55, y: 2.35, z: 0.9, w: 1.4, h: 0.9 }); } },
        // 18 · Publishers see the algebra: whip back to the publisher's office, the editor flips pages, sweating
        { set: "pub", word: [10, "Publishers"], trans: "whip", dir: -1, light: "office", cam: CAM.fit([0.0, 1.35, -1.6], { w: 2.6, a0: -12, a1: -6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { pub({ page: true }); S.actor("editor", { x: -0.25, z: -2.1, expr: "nervous", prop: "paper", look: 0.3 });
            for (let i = 0; i < 3; i++) S.pop("page", tAlg10 - 10 + i * 6, 14, { x: 0.4, y: 1.7, z: -1.4, w: 0.4, h: 0.5, rise: 0.4, spin: 1.5 }); S.pop("sweat", tAlg10, 30, { x: -0.55, y: 1.85, z: -1.9, w: 0.3, h: 0.3 }); } },
        // 19 · and say no: the stamp slams NO, the manuscript sails into the wastebasket
        { set: "pub", word: [10, "no."], lead: 6, trans: "smash", light: "office", cam: CAM.fit([0.6, 1.0, -0.9], { w: 2.4, a0: 20, a1: 14, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tNo + 4, tNo + 16)); pub({ stamp: stamp(f, tNo), ms: [E.lerp(0.1, 1.4, k), E.lerp(0.83, 0.5, k) + 0.5 * Math.sin(Math.PI * k), E.lerp(-1.15, -0.6, k)], spin: 3 * k });
            S.actor("editor", { x: -0.25, z: -2.1, expr: "stern", prop: "fists", look: 0.3 }); S.kick(tNo, 0.12); S.pop("impact", tNo, 22, { x: 0.95, y: 1.0, z: -0.7, w: 0.9, h: 0.55, text: "NO!" }); } },
        // 20 · Harvard's press says yes: whip to the crimson press counter, the clerk beams
        { set: "press", word: [11, "Harvard's"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.1, 1.75, -1.2], { w: 3.8, a0: -14, a1: -6, elev: 5, push: 0.08 }),
          act: (S, u, f) => { press({}); S.actor("clerk", { x: 0.5, z: -2.1, expr: "smile", prop: "wave", wave: 0.5, look: -0.4 }); S.actor("you", { x: -0.9, z: -0.3, expr: "grin", prop: "hold", look: 0.5 });
            S.say("Yes!", tYes - 2, 30, { x: 0.6, y: 2.45, z: -1.9, w: 0.8, h: 0.46, tail: "left" }); } },
        // 21 · if you pay part of the printing bill: the bill unrolls off the counter, you gulp
        { set: "press", word: [11, "pay"], lead: 4, light: "interior", cam: CAM.fit([-0.1, 1.45, -0.7], { w: 2.4, a0: 14, a1: 8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { press({ bill: E.ss(E.prog(f, S.a + 4, tBill)) }); S.actor("clerk", { x: 0.8, z: -2.1, expr: "smile", prop: "hold", look: -0.4 }); S.actor("you", { x: -0.8, z: -0.3, expr: f > tBill - 8 ? "shock" : "nervous", look: 0.5 });
            S.pop("sweat", tBill - 2, 26, { x: -0.55, y: 1.9, z: -0.2, w: 0.3, h: 0.3 }); } },
        // 22 · So you pay: you slide the cash across the counter
        { set: "press", word: [12, "So"], lead: 2, light: "interior", cam: CAM.fit([-0.2, 1.35, -1.0], { w: 2.2, a0: -14, a1: -8, elev: 5, push: 0.1 }),
          act: (S, u, f) => { press({ bill: 1, cash: true, cashX: E.lerp(-0.7, 0.3, E.ss(E.prog(f, tPay12, tPay12 + 14))) }); S.actor("you", { x: -0.8, z: -0.4, expr: "pained", prop: "hold", look: 0.5 });
            S.actor("clerk", { x: 0.8, z: -2.1, expr: "grin", look: -0.4 }); S.pop("label", tPay12, 28, { x: -0.35, y: 1.95, z: -0.6, w: 0.8, h: 0.3, text: "PAID", bg: GREEN, col: CREAM, hold: true }); } },
        // 23 · to publish the idea: the crimson book stands on the counter, 1938, it sparkles
        { set: "press", word: [12, "idea"], lead: 3, light: "interior", steady: true, coc: 10, cam: CAM.fit([-0.55, 1.5, -1.3], { w: 1.3, a0: 8, a1: 2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { press({ book: true }); S.pop("sparks", tIdea + 2, 18, { x: -0.55, y: 1.6, z: -1.1, w: 1.0, h: 1.0 }); S.sfx("ring", tIdea + 2); } },
        // 24 · that a thing's worth what it pays you: smash to the golden orchard, you read under the tree — an apple bonks you on "you."
        { set: "orchard", word: [12, "worth"], lead: 2, trans: "smash", light: "golden", cam: CAM.fit([-0.25, 1.55, -0.6], { w: 2.4, a0: 10, a1: 4, elev: 3, push: 0.08 }),
          act: (S, u, f) => { const k = E.easeIn(E.prog(f, tYou12 - 9, tYou12)); const hit = f >= tYou12;
            orch({ basket: true, fallen: hit ? 2 : 1, book: [-0.05, 1.05, -0.35], drop: hit ? [-0.05 + 0.5 * E.prog(f, tYou12, tYou12 + 10), 1.95 + 0.4 * Math.sin(Math.PI * E.prog(f, tYou12, tYou12 + 10)) - 1.4 * E.easeIn(E.prog(f, tYou12 + 5, tYou12 + 14)), -0.4] : [-0.25, E.lerp(2.6, 1.95, k), -0.45] });
            S.actor("you", { x: -0.25, z: -0.6, expr: hit ? "dazed" : "smile", prop: "hold", look: 0.2 });
            S.kick(tYou12, 0.16); S.pop("impact", tYou12, 26, { x: 0.35, y: 2.25, z: -0.3, w: 1.2, h: 0.7, text: "PAID!" }); S.pop("stars", tYou12 + 2, 22, { x: -0.25, y: 2.1, z: -0.4, w: 0.8, h: 0.5 }); } },
        // 25 · Follow…: calm golden orchard, you face us holding the apple and point up at the card, framed low
        { set: "orchard", word: [13, "Follow."], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.0, 1.65, 0.0], { w: 2.6, a0: 6, a1: 4, elev: 2, push: 0.03 }),
          act: (S, u, f) => { orch({ basket: true, fallen: 2 }); S.actor("you", { x: -0.1, z: 0.3, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
