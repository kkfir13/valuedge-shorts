// "He Never Opened the Mail" — the 1929 "twenty-five years to recover" myth.
// Documented (Mark Hulbert, NYT 26 Apr 2009 via History News Network; MyMoneyBlog; Benzinga; MoneyWeek; Fool.ca;
// Robert Shiller's monthly S&P composite / dividend / CPI data): the Dow closed at 381.17 on 3 Sep 1929 and at 41.22 on
// 8 Jul 1932 (about 89% lower); it first closed above 381.17 on 23 Nov 1954 (382.74); at the 1932 low the market's dividend
// yield was close to 14%; consumer prices fell (CPI in late 1936 more than 18% below fall 1929); counting reinvested dividends
// and deflation, money put into the average stock at the 1929 top was back to even by late 1936 (Shiller data: Nov 1936).
// Invented for illustration: you, Gloomy Gus, the clerk, the tenant, the rental house, the bakery, the mailbox, every face,
// sign and set design. The chart shapes follow the real Dow path and Shiller's real total return only roughly.
// Worlds: a midnight-blue stage holding a giant 3D Dow chart (a red cliff from 1929, a long valley to 1954, a dashed gold
// 381 line; frame 0: the camera rides a gold coin down the cliff); a 1929 brokerage customers' room (panelled walls, green
// quote board, ticker, counter); a 1932 cobbled shopping street (bakery, hat and shoe shops, lamp post); a suburban yard
// (Gus's porch with his easel chart, your blue mailbox, the rental house next door with its price tag and rent basket).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const AH = 1.55;
  const INK = "#1d1a26", RED = "#e2453c", GOLD = "#f2c14e", CREAM = "#f6f1e4", NAVY = "#13213f", GREEN = "#2f8a4a", CHALK = "#24402f";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;

  // ---- the chart: real Dow path (year, close) and Shiller real total return (year, multiple of the 1929 money) ----
  const X = (yr) => -6 + ((yr - 1929.67) * 12) / 25.23, Yd = (v) => 0.25 + (v / 381) * 5, Yr = (r) => 0.25 + r * 5;
  const DOW = [[1929.67, 381], [1930.3, 290], [1930.9, 180], [1931.3, 190], [1931.9, 80], [1932.52, 41], [1932.8, 75], [1933.6, 100], [1934.5, 95], [1935.3, 110], [1936.2, 160],
    [1937.1, 190], [1938.2, 100], [1939.7, 150], [1940.4, 120], [1942.3, 93], [1943.5, 140], [1945.2, 160], [1946.4, 212], [1947.4, 165], [1949.5, 165], [1950.5, 230], [1952, 270], [1953.5, 275], [1954.9, 383]].map(([y, v]) => [X(y), Yd(v)]);
  const REAL = [[1929.67, 1], [1930.17, 0.8], [1930.67, 0.72], [1931.17, 0.67], [1931.67, 0.48], [1932.17, 0.38], [1932.42, 0.23], [1932.67, 0.42], [1933.17, 0.35], [1933.67, 0.58],
    [1934.17, 0.6], [1934.67, 0.49], [1935.17, 0.48], [1935.67, 0.67], [1936.17, 0.88], [1936.67, 0.94], [1936.83, 1.02]].map(([y, r]) => [X(y), Yr(r)]);
  const along = (pts, s) => { const i = Math.max(0, Math.min(pts.length - 2, Math.floor(s))), k = E.clamp(s - i); return [E.lerp(pts[i][0], pts[i + 1][0], k), E.lerp(pts[i][1], pts[i + 1][1], k)]; };
  const line = (B, pts, col, th, z, keep) => { const segs = []; for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy);
      const m = B.box(L + th * 0.6, th, 0.3, col, (x0 + x1) / 2, (y0 + y1) / 2 - th / 2, z); m.rotation.z = Math.atan2(dy, dx); segs.push(keep ? B.dyn(m) : m); } return segs; };

  // ---- canvases ----
  const quotePaint = (c, w, h, q) => { c.fillStyle = CHALK; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#e8efe0"; c.font = font(h, 0.13, true); c.fillText(q.date ?? "SEPT 3, 1929", w / 2, h * 0.15);
    c.fillStyle = q.red ? "#ff7a6a" : "#f4f0d8"; c.font = font(h, 0.3); c.fillText("DOW " + (q.v ?? "381.17"), w / 2, h * 0.55);
    c.strokeStyle = "#cfd8c4"; c.lineWidth = 6; c.beginPath(); c.moveTo(w * 0.08, h * 0.86); c.lineTo(w * 0.92, h * 0.86); c.stroke();
    c.fillStyle = "#cfd8c4"; c.font = font(h, 0.09, true); c.fillText("STEEL · RAILS · RADIO · MOTORS", w / 2, h * 0.93); };
  const easelPaint = (c, w, h, q) => { c.fillStyle = "#f2ede0"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = font(h, 0.13, true); c.fillText("THE DOW", w / 2, h * 0.12);
    c.strokeStyle = "#c8c0a8"; c.lineWidth = 3; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(w * 0.06, h * (0.2 + i * 0.15)); c.lineTo(w * 0.94, h * (0.2 + i * 0.15)); c.stroke(); }
    c.strokeStyle = RED; c.lineWidth = 16; c.lineJoin = "round"; c.beginPath(); c.moveTo(w * 0.07, h * 0.26); c.lineTo(w * 0.17, h * 0.84); c.lineTo(w * 0.4, h * 0.64); c.lineTo(w * 0.55, h * 0.74); c.lineTo(w * 0.8, h * 0.5); c.lineTo(w * 0.93, h * 0.27); c.stroke();
    c.fillStyle = "#3a3a48"; c.font = font(h, 0.08, true); c.fillText("1929", w * 0.1, h * 0.95); c.fillText("1954", w * 0.88, h * 0.95);
    if (q.yrs) { c.fillStyle = RED; c.font = font(h, 0.14); c.fillText("25 YEARS", w * 0.52, h * 0.38); } };
  const tagPaint = (c, w, h, q) => { c.fillStyle = q.down ? "#fbe4e0" : CREAM; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = font(h, 0.22, true); c.fillText("PRICE", w * 0.38, h * 0.3);
    c.fillStyle = q.down ? RED : GREEN; c.font = font(h, 0.36); c.fillText(q.down ? "$ ▼" : "$ ▲", w * 0.38, h * 0.7);
    if (q.down) { c.fillStyle = RED; c.beginPath(); c.moveTo(w * 0.84, h * 0.88); c.lineTo(w * 0.96, h * 0.6); c.lineTo(w * 0.72, h * 0.6); c.fill(); c.fillRect(w * 0.81, h * 0.15, w * 0.06, h * 0.46); } };
  const breadPaint = (c, w, h, q) => { c.fillStyle = "#3a2418"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#f4e6b8"; c.font = font(h, 0.24, true); c.fillText("BREAD", w / 2, h * 0.24);
    c.fillStyle = q.down ? "#9af0a8" : "#f4e6b8"; c.font = font(h, 0.26); c.fillText(q.down ? "CHEAPER" : "FRESH", w / 2, h * 0.62);
    if (q.down) { c.fillStyle = "#ff7a6a"; c.font = font(h, 0.2); c.fillText("▼ ▼ ▼", w / 2, h * 0.88); } };

  return {
    cast: {
      you: { jacket: "#2f4a7a", pants: "#2a2d38", boots: "#2a1a10", hat: "bowler", cap: "#2a2420", skin: "#f2c8a0", buttons: GOLD },
      gus: { jacket: "#7a7a68", pants: "#4a4a52", boots: "#2a2420", hat: "hair", hair: "#cfcfc6", moustache: "#a8a8a0", skin: "#efc4a0", build: "stout", buttons: "#5a5a50" },
      clerk: { jacket: "#f4f1ea", pants: "#2a2a30", boots: "#1a1a20", hat: "hair", hair: "#2a201a", skin: "#d8a880", buttons: "#9aa3ad" },
      tenant: { jacket: "#a8582a", pants: "#3a3a48", boots: "#2a1a10", hat: "cap", cap: "#4a7a3a", capColor: "#4a7a3a", skin: "#c99067" },
    },
    sets: {
      // midnight-blue stage with the giant Dow chart
      chart: (B) => {
        B.set.stage({ floor: "#1c2c50", back: NAVY });
        for (let i = 0; i <= 5; i++) B.box(13.4, 0.025, 0.05, "#2e4676", 0, 0.25 + i, -0.3);                          // grid
        for (const yr of [1929.67, 1932.52, 1936.83, 1942, 1948, 1954.9]) B.box(0.025, 5.4, 0.05, "#2e4676", X(yr), 0, -0.3);
        line(B, DOW, RED, 0.17, 0, false);
        for (let x = -6.6; x < 6.8; x += 0.5) B.box(0.28, 0.07, 0.12, GOLD, x, Yd(381) - 0.035, -0.15);               // dashed 381 line
        B.plate(1.3, 0.42, B.textTex("381", NAVY, GOLD, 1024, 330), -6.95, Yd(381) + 0.35, 0, { d: 0.03, edge: GOLD });
        for (const [yr, t] of [[1929.67, "1929"], [1932.52, "1932"], [1936.83, "1936"], [1954.9, "1954"]]) B.plate(0.9, 0.34, B.textTex(t, NAVY, "#cfe0ff", 1024, 386), X(yr), 0.0 + 0.17, 0.35, { d: 0.03, edge: "#2e4676" });
        H.gold = line(B, REAL, GOLD, 0.15, 0.25, true);
        H.coin = B.dyn(B.cyl(0.26, 0.26, 0.07, "#f2c14e", 0, 0, 0, { rx: Math.PI / 2, seg: 28 }));
        B.lamp(-3, 5, 4, "#cfe0ff", 1.4, 16);
      },
      // 1929 brokerage customers' room
      broker: (B) => {
        B.set.room({ style: "bank", wall: "panel:#5a3a28", floor: "floor:#7a5232", w: 9, d: 7, h: 4.2, windows: [-3.2], door: false });
        H.quote = live(B, 3.4, 1.7, 0.6, 2.55, -3.42, quotePaint, { frame: "#6a4a2a" });
        B.prop.counter({ x: 1.6, z: -1.9, w: 3.0, col: "westwood:#6a3a22" });
        H.ticker = B.prop.telegraph({ x: 0.7, y: 1.1, z: -1.9 });
        B.box(0.12, 0.01, 1.4, "#f4f0e6", 0.7, 1.12, -1.2);                                                           // ticker tape spilling forward
        H.stack = B.prop.coinStack({ x: 1.6, y: 1.1, z: -1.7, n: 10, r: 0.09 });
        B.prop.lamp({ kind: "hang", x: 0, y: 4.2, z: -1 }); B.prop.plant({ x: -3.7, z: -2.8 }); B.prop.chair({ x: -2.2, z: -1.0, ry: 0.5 });
        B.prop.sign({ x: -2.1, y: 2.6, z: -3.44, text: "CUSTOMERS' ROOM", bg: "#2a1a10", fg: GOLD, w: 2.2, h: 0.4, edge: GOLD });
        H.env = []; for (let i = 0; i < 3; i++) H.env.push(B.dyn(B.plate(0.3, 0.18, "#f4f0e6", 0.55 + i * 0.12, 1.16 + i * 0.01, -1.55, { rx: -Math.PI / 2, d: 0.01, edge: "#d8d0c0" })));
        B.lamp(0, 3.2, 1.5, "#ffe0b0", 1.0, 12);
      },
      // 1932 cobbled shopping street
      street: (B) => {
        B.ground("cobble", 200, 200);
        B.facade({ style: "brick", w: 6, x: 0, z: -6, seed: 11, sign: "BAKERY", floors: 3 });
        B.facade({ style: "brick", w: 6, x: -6.2, z: -6, seed: 23, sign: "HATS", floors: 2 });
        B.facade({ style: "brick", w: 6, x: 6.2, z: -6, seed: 37, sign: "SHOES", floors: 4 });
        B.box(30, 0.15, 3, "concrete:#c8c2b8", 0, 0, -4.4);
        B.prop.lampPost({ x: -2.6, z: -3.3 }); B.prop.bench({ x: 3.2, z: -3.6 });
        const post = B.grp(1.4, 0, -3.4, -0.2, 1); B.box(0.08, 1.0, 0.08, "#3a2a20", 0, 0, 0, { in: post });
        H.bread = live(B, 1.1, 0.75, 1.4, 1.35, -3.36, breadPaint, { frame: GOLD, ry: -0.2 });
        H.loaves = B.dyn(B.grp(0, 0, 0, 0, 1)); for (let i = 0; i < 5; i++) B.ball(0.11, "#c8863a", -0.2 + (i % 3) * 0.2, 0.07 * Math.floor(i / 3) + 0.05 * (i % 2), 0, { in: H.loaves, sx: 1.8, sy: 0.8, sz: 0.9 });
      },
      // suburban yard: Gus's porch + easel chart, your mailbox, the rental house next door
      yard: (B) => {
        B.set.landscape({ kind: "meadow", seed: 9, count: 16, clear: 9 });
        B.facade({ style: "victorian", w: 6, x: -5.2, z: -5.5, ry: 0.35, seed: 5, col: "#a8c8d8" });
        B.facade({ style: "victorian", w: 6, x: 0.6, z: -11, seed: 8, col: "#e8d8a0" });
        B.facade({ style: "village", w: 5.5, x: 5.6, z: -8, ry: -0.35, seed: 14, col: "#f0e6d0" });
        B.prop.fence({ x: -1.6, z: -2.9, len: 4 }); B.prop.tree({ kind: "oak", x: 3.0, z: -10 }); B.prop.bush({ x: -1.2, z: -3.4 });
        // easel with Gus's newspaper chart
        for (const sx of [-0.4, 0.4]) { const leg = B.box(0.06, 1.75, 0.06, "#5a3a24", -2.3 + sx, 0, -1.7); leg.rotation.z = -sx * 0.15; }
        H.easel = live(B, 1.15, 0.9, -2.3, 1.55, -1.62, easelPaint, { frame: "#5a3a24", ry: 0.2 });
        // the rental house's price tag on a post, and the rent basket
        B.box(0.08, 1.2, 0.08, "#5a3a24", 3.3, 0, -3.4);
        H.tag = live(B, 1.0, 0.75, 3.3, 1.55, -3.34, tagPaint, { frame: "#5a3a24", ry: -0.25 });
        B.box(0.6, 0.35, 0.45, "planks:#a87a4a", 4.1, 0, -2.6); B.plate(0.5, 0.16, B.textTex("RENT", "#e8dcc0", "#3a2418", 1024, 330), 4.1, 0.2, -2.37, { d: 0.01 });
        H.rent = []; for (let i = 0; i < 6; i++) H.rent.push(B.dyn(B.plate(0.3, 0.18, "#f4f0e6", 3.95 + (i % 3) * 0.12, 0.38 + Math.floor(i / 3) * 0.03, -2.6 + (i % 2) * 0.05, { rx: -1.3, d: 0.01, edge: "#d8d0c0" })));
        // your mailbox
        H.mb = B.dyn(B.grp(0.9, 0, 0.5, -0.15, 1)); B.cyl(0.05, 0.05, 1.0, "#5a3a24", 0, 0, 0, { in: H.mb });
        B.box(0.34, 0.3, 0.56, "#3a66b0", 0, 1.0, 0, { in: H.mb }); B.box(0.36, 0.04, 0.58, "#2a4a8a", 0, 1.3, 0, { in: H.mb });
        B.plate(0.4, 0.12, B.textTex("YOU", "#3a66b0", CREAM, 1024, 307), 0.18, 1.15, 0, { in: H.mb, ry: Math.PI / 2, d: 0.01, edge: "#3a66b0" });
        H.flag = B.dyn(B.grp(-0.19, 1.05, -0.1, 0, 1, H.mb)); B.box(0.03, 0.3, 0.03, RED, 0, 0, 0, { in: H.flag }); B.box(0.03, 0.1, 0.14, RED, 0, 0.2, 0.06, { in: H.flag });
        H.door = B.dyn(B.grp(0, 1.0, 0.285, 0, 1, H.mb)); B.plate(0.34, 0.3, "#2f5aa0", 0, 0.15, 0, { in: H.door, d: 0.02, edge: "#2a4a8a" });
        H.mail = []; for (let i = 0; i < 5; i++) H.mail.push(B.dyn(B.plate(0.26, 0.16, i % 2 ? "#f4f0e6" : "#f2e2b0", -0.08 + (i % 3) * 0.08, 1.12 + Math.floor(i / 3) * 0.08, 0.3 + i * 0.012, { in: H.mb, d: 0.01, edge: "#c8b890" })));
        B.lamp(-1, 3, 3, "#fff0d8", 0.9, 10);
      },
    },
    shots: (() => {
      const tChart = W(0, "chart"), tLeaves = W(0, "leaves"), tMoney = W(0, "money."),
        tImagine = W(1, "Imagine"), tNineteen1 = W(1, "nineteen"), tBuy = W(1, "buy"), tTop = W(1, "top."),
        tB2 = T.beat(2).a, t381 = W(2, "eighty-one."),
        tBy3 = W(3, "By"), tJuly = W(3, "July"), t41 = W(3, "forty-one."),
        tNearly = W(4, "Nearly"), tGone = W(4, "gone."),
        tYour = W(5, "Your"), tGloomy = W(5, "Gloomy"), tTaps = W(5, "taps"), t25 = W(5, "twenty-five"),
        tB6 = T.beat(6).a, tAgain = W(6, "again"), t1954 = W(6, "fifty-four."),
        tSo = W(7, "So"), tLong = W(7, "long?"),
        tYou8 = W(8, "You"), tPrice = W(8, "price"), tForget = W(8, "forgetting"), tRent = W(8, "rent."),
        tAt = W(9, "At"), t14 = W(9, "fourteen"), tDiv9 = W(9, "dividends."),
        tAnd = W(10, "And"), tFell = W(10, "fell"), tBought = W(10, "bought"), tBread = W(10, "bread."),
        tReinvest = W(11, "Reinvest"), tCount = W(11, "count"), tBy11 = W(11, "by"), t36 = W(11, "thirty-six"), tBack = W(11, "back"), tEven = W(11, "even."),
        tGus = W(12, "Gus"), tNever = W(12, "never"), tMail = W(12, "mail."),
        tFollow = W(13, "Follow.");

      const chart = (o = {}) => { const n = H.gold.length, k = o.gold ?? 0; H.gold.forEach((s, i) => (s.visible = i < k * n)); H.coin.visible = o.coin !== false;
        if (o.cp) H.coin.position.set(o.cp[0], o.cp[1] + 0.3, 0.2); };
      const broker = (o = {}) => { H.quote.draw({ v: o.v ?? "381.17", date: o.date ?? "SEPT 3, 1929", red: !!o.red }); H.env.forEach((e) => (e.visible = !!o.env)); };
      const yard = (o = {}) => { H.easel.draw({ yrs: !!o.yrs }); H.tag.draw({ down: !!o.down }); const r = o.rent ?? 0; H.rent.forEach((e, i) => (e.visible = i < r));
        const m = o.mail ?? 0; H.mail.forEach((e, i) => (e.visible = i < m)); H.flag.rotation.z = o.flag ? -1.4 : 0; H.door.rotation.x = o.open ?? 0; };
      const drop = (s) => along(DOW, s);

      return [
        // 0 · frame 0: the camera rides a gold coin over the 1929 peak and down the red cliff
        { set: "chart", f: 0, light: K.backdrop(NAVY), steady: true,
          cam: CAM.follow((u) => { const [x, y] = drop(Math.min(5, 5 * E.easeIn(Math.min(1, u * 1.15)))); return [x, y + 0.3, 0.2]; }, [1.4, 0.7, 3.8], [0.3, -0.4, 0], 48),
          act: (S, u, f) => { chart({ cp: drop(Math.min(5, 5 * E.easeIn(Math.min(1, u * 1.15)))) }); S.pop("speed", 6, 30, { x: -5.6, y: 4.0, z: 0.5, w: 1.0, h: 1.4, pop: false });
            S.pop("label", tChart - 2, 40, { x: -5.2, y: 5.9, z: 0.4, w: 2.0, h: 0.45, text: "THE CHART", bg: GOLD, col: INK, hold: true }); } },
        // 1 · leaves out the money: wide on the whole chart, dollar bills flutter off its edge
        { set: "chart", word: [0, "leaves"], lead: 3, light: K.backdrop(NAVY), cam: CAM.fit([-3.6, 3.0, 0], { w: 6.0, a0: -10, a1: 4, elev: 4, push: 0.06 }),
          act: (S, u, f) => { chart({ cp: DOW[5] }); for (let i = 0; i < 4; i++) S.pop("bill", tLeaves + 2 + i * 5, 26, { x: -5.6 + i * 0.5, y: 4.4 + i * 0.3, z: 0.6, w: 0.8, h: 0.5, rise: 1.4, spin: 1 });
            S.pop("question", tMoney, 24, { x: -3.6, y: 5.4, z: 0.6, w: 0.7, h: 0.9 }); } },
        // 2 · Imagine it's 1929: whip into the panelled customers' room, you walk in under the quote board
        { set: "broker", word: [1, "Imagine"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.3, 1.9, -1.6], { w: 5.6, a0: -16, a1: -6, elev: 6, push: 0.08 }),
          act: (S, u, f) => { broker({}); const k = E.ss(E.prog(f, S.a, S.a + 40)); S.actor("you", { x: E.lerp(-2.4, -0.6, k), z: E.lerp(0.2, -0.6, k), mode: k < 1 ? "stroll" : "stand", phase: f * 0.05, expr: "grin", look: 0.4 });
            S.actor("clerk", { x: 1.8, z: -2.5, expr: "smile", look: -0.4 }); S.pop("label", tNineteen1 - 2, 50, { x: 0.6, y: 3.75, z: -3.2, w: 1.4, h: 0.45, text: "1929", bg: CREAM, col: INK, hold: true }); } },
        // 3 · you buy stocks at the top: you hold up the certificate, the clerk beams — THE TOP
        { set: "broker", word: [1, "buy"], lead: 3, light: "interior", cam: CAM.fit([0.3, 1.35, -1.2], { w: 2.6, a0: 14, a1: 6, elev: 4, push: 0.12 }),
          act: (S, u, f) => { broker({}); S.actor("you", { x: -0.4, z: -0.7, expr: "laugh", prop: "paper", look: 0.3 }); S.actor("clerk", { x: 1.0, z: -2.4, expr: "grin", prop: "point", look: -0.5 });
            S.pop("arrow", tTop - 4, 30, { x: -0.4, y: 2.35, z: -0.6, w: 0.4, h: 0.6, dir: "up" }); S.pop("label", tTop, 24, { x: 0.4, y: 2.5, z: -0.6, w: 1.1, h: 0.36, text: "THE TOP", bg: GOLD, col: INK, hold: true }); } },
        // 4 · The Dow closes at 381: insert on the chalk quote board, numbers roll up and sparkle
        { set: "broker", f: tB2, light: "interior", steady: true, coc: 11, cam: CAM.fit([0.6, 2.55, -3.4], { w: 3.6, a0: -5, a1: 3, elev: 0, push: 0.08 }),
          act: (S, u, f) => { const v = E.lerp(352, 381.17, E.ss(E.prog(f, S.a, t381 + 2))); broker({ v: v.toFixed(2) }); S.pop("sparks", t381 + 2, 16, { x: 0.6, y: 2.6, z: -3.2, w: 3.0, h: 1.2 }); } },
        // 5 · By July 1932 it's at 41: smash to the chart floor, the coin crashes into the trough
        { set: "chart", word: [3, "By"], trans: "smash", light: K.light("studio", { skyTop: "#2a1430", skyHor: "#2a1430", fog: "#2a1430", sat: 0.9 }), cam: CAM.fit([-4.6, 1.9, 0], { w: 4.4, a0: 14, a1: 6, elev: 3, push: 0.08 }),
          act: (S, u, f) => { const k = E.easeIn(E.prog(f, S.a, t41)); chart({ cp: [DOW[5][0], DOW[5][1] + 3.2 * (1 - k)] }); S.kick(t41, 0.14);
            S.pop("label", tJuly - 2, 60, { x: -4.6, y: 3.6, z: 0.4, w: 1.9, h: 0.42, text: "JULY 1932", bg: CREAM, col: INK, hold: true });
            S.pop("impact", t41, 26, { x: -4.0, y: 2.0, z: 0.5, w: 1.4, h: 0.8, text: "41" }); } },
        // 6 · Nearly ninety cents of every dollar, gone: whip to the 1932 street, you turn out empty pockets
        { set: "street", word: [4, "Nearly"], trans: "whip", dir: -1, light: K.light("storm", { sat: 0.75 }), cam: CAM.fit([0, 1.3, -2.4], { w: 3.0, a0: -14, a1: -6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.bread.draw({}); H.loaves.visible = false; S.actor("you", { x: 0, z: -2.4, expr: f > tGone - 4 ? "pained" : "shock", prop: "shrug", look: 0 });
            S.pop("label", tNearly + 6, 70, { x: 0.75, y: 2.35, z: -2.2, w: 0.95, h: 0.42, text: "-89%", bg: RED, col: CREAM, hold: true });
            S.pop("bill", tGone - 6, 12, { x: -0.3, y: 1.1, z: -2.0, w: 0.5, h: 0.32 }); S.pop("puff", tGone, 18, { x: -0.3, y: 1.3, z: -2.0, w: 0.8, h: 0.6 }); } },
        // 7 · Your neighbor, Gloomy Gus: whip to the yard, Gus by his easel chart
        { set: "yard", word: [5, "Your"], trans: "whip", dir: 1, light: "day", cam: CAM.fit([-2.0, 1.4, -1.2], { w: 4.4, a0: 18, a1: 10, elev: 5, push: 0.08 }),
          act: (S, u, f) => { yard({}); S.actor("gus", { x: -3.1, z: -1.3, expr: "stern", look: 0.3 }); S.actor("you", { x: -0.6, z: -0.4, expr: "neutral", look: -0.6 });
            S.pop("label", tGloomy - 2, 44, { x: -3.1, y: 2.45, z: -1.2, w: 1.6, h: 0.38, text: "GLOOMY GUS", bg: "#5a5a6a", col: CREAM, hold: true }); } },
        // 8 · taps the chart: you're stuck for 25 years
        { set: "yard", word: [5, "taps"], lead: 2, light: "day", cam: CAM.fit([-2.6, 1.45, -1.4], { w: 2.4, a0: -12, a1: -4, elev: 3, push: 0.12 }),
          act: (S, u, f) => { yard({ yrs: f > t25 - 4 }); S.actor("gus", { x: -3.2, z: -1.2, expr: f > t25 ? "grin" : "stern", prop: "point", look: 0.6 }); S.kick(tTaps + 4, 0.02);
            S.say("Twenty-five years!", t25 - 6, 40, { x: -3.5, y: AH + 0.75, z: -1.0, w: 1.5, h: 0.46, tail: "right" }); } },
        // 9 · The Dow doesn't see 381 again: whip back to the chart, the camera flies low along the long valley
        { set: "chart", f: tB6, trans: "whip", dir: 1, light: K.backdrop(NAVY), steady: true, cam: CAM.move({ p: [-4.6, 1.5, 3.4], t: [-1.0, 1.4, 0], fov: 46 }, { p: [1.5, 2.6, 4.2], t: [5.0, 3.4, 0], fov: 46 }),
          act: (S, u, f) => { chart({ coin: false }); S.pop("speed", tB6 + 4, 30, { x: 2.0, y: 2.6, z: 1.2, w: 1.2, h: 1.0, pop: false }); } },
        // 10 · until 1954: the line finally touches the dashed 381 line — NOV 1954
        { set: "chart", word: [6, "again"], lead: 2, light: K.backdrop(NAVY), cam: CAM.fit([5.2, 4.3, 0], { w: 3.6, a0: -10, a1: 2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { chart({ coin: false }); S.pop("label", t1954 - 4, 50, { x: 5.0, y: 6.1, z: 0.4, w: 1.8, h: 0.42, text: "NOV 1954", bg: GOLD, col: INK, hold: true });
            S.pop("sparks", t1954, 16, { x: 6.0, y: 5.3, z: 0.4, w: 1.6, h: 1.6 }); S.pop("label", t1954 + 8, 30, { x: 5.0, y: 3.2, z: 0.4, w: 1.6, h: 0.4, text: "25 YEARS", bg: RED, col: CREAM, hold: true }); } },
        // 11 · So were you really stuck that long? Night in the yard, you on the path, worried
        { set: "yard", word: [7, "So"], trans: "dissolve", light: "night", cam: CAM.fit([0.1, 1.3, 0.2], { w: 2.6, a0: 20, a1: 12, elev: 4, push: 0.12 }),
          act: (S, u, f) => { yard({}); S.actor("you", { x: -0.1, z: 0.0, expr: "nervous", prop: "chin", look: -0.2 });
            S.pop("question", tSo + 8, 40, { x: 0.45, y: 2.25, z: 0.1, w: 0.4, h: 0.5 }); S.pop("question", tLong - 4, 24, { x: -0.55, y: 2.35, z: 0.1, w: 0.35, h: 0.45 }); } },
        // 12 · You see, like judging a rental house by its price: whip to the house next door, its price tag flips red
        { set: "yard", word: [8, "You"], trans: "whip", dir: 1, light: "day", cam: CAM.fit([3.6, 1.6, -3.6], { w: 4.0, a0: -22, a1: -14, elev: 5, push: 0.08 }),
          act: (S, u, f) => { yard({ down: f > tPrice - 2 }); S.kick(tPrice, 0.04); S.pop("arrow", tPrice, 26, { x: 2.6, y: 1.9, z: -3.2, w: 0.4, h: 0.6, dir: "down" }); } },
        // 13 · and forgetting the rent: the tenant drops envelope after envelope into the RENT basket
        { set: "yard", word: [8, "forgetting"], lead: 3, light: "day", cam: CAM.fit([4.2, 1.1, -2.4], { w: 2.4, a0: 14, a1: 8, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const n = Math.min(6, 1 + Math.floor((f - S.a) / 6)); yard({ down: true, rent: n }); S.actor("tenant", { x: 4.6, z: -2.9, expr: "smile", prop: "hold", look: -0.3 });
            S.pop("label", tRent - 2, 26, { x: 3.8, y: 1.45, z: -2.2, w: 0.8, h: 0.34, text: "RENT", bg: GREEN, col: CREAM, hold: true });
            for (let i = 0; i < 3; i++) S.pop("coin", tForget + 4 + i * 6, 12, { x: 4.1, y: 0.9, z: -2.4, w: 0.18, h: 0.18, rise: 0.3 }); } },
        // 14 · At the bottom, nearly 14% a year in dividends: push through into the chart trough, coins fountain up
        { set: "chart", word: [9, "At"], trans: "zoom", light: K.backdrop(NAVY), cam: CAM.fit([-4.6, 1.8, 0], { w: 3.6, a0: -12, a1: 0, elev: 3, push: 0.12 }),
          act: (S, u, f) => { chart({ cp: DOW[5] }); for (let i = 0; i < 9; i++) S.pop("coin", tAt + 6 + i * 5, 18, { x: -4.6 + 0.4 * Math.sin(i * 2.1), y: 1.3 + 0.12 * i, z: 0.5, w: 0.3, h: 0.3, rise: 1.2 });
            S.pop("label", t14 - 2, 50, { x: -4.6, y: 3.4, z: 0.5, w: 1.8, h: 0.44, text: "14% A YEAR", bg: GREEN, col: CREAM, hold: true }); } },
        // 15 · in dividends: your mailbox, DIVIDEND envelopes slide in and the red flag pops up
        { set: "yard", word: [9, "dividends."], lead: 4, light: "day", steady: true, coc: 10, cam: CAM.fit([0.9, 1.2, 0.5], { w: 1.3, a0: 18, a1: 10, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const n = Math.min(5, Math.floor((f - S.a) / 4)); yard({ mail: n, flag: f > tDiv9 + 4 });
            S.pop("label", tDiv9 + 2, 24, { x: 0.9, y: 1.62, z: 0.7, w: 0.9, h: 0.26, text: "DIVIDENDS", bg: GOLD, col: INK, hold: true }); } },
        // 16 · And shop prices fell too: whip to the bakery, the sign flips to CHEAPER
        { set: "street", word: [10, "And"], trans: "whip", dir: -1, light: "day", cam: CAM.fit([0.7, 1.6, -3.6], { w: 3.6, a0: -18, a1: -10, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.bread.draw({ down: f > tFell - 2 }); H.loaves.visible = false; S.kick(tFell, 0.03); S.pop("arrow", tFell, 24, { x: 2.2, y: 1.8, z: -3.2, w: 0.35, h: 0.55, dir: "down" }); } },
        // 17 · each dollar bought more bread: you, arms full of loaves, grinning — MORE
        { set: "street", word: [10, "bought"], lead: 4, light: "day", cam: CAM.fit([0, 1.25, -2.2], { w: 2.2, a0: 12, a1: 4, elev: 3, push: 0.12 }),
          act: (S, u, f) => { H.bread.draw({ down: true }); H.loaves.visible = true; H.loaves.position.set(0, 1.0, -1.85); S.actor("you", { x: 0, z: -2.3, expr: "laugh", prop: "hold", look: 0 });
            S.pop("label", tBread - 4, 30, { x: 0.65, y: 2.3, z: -2.1, w: 0.8, h: 0.36, text: "MORE", bg: GREEN, col: CREAM, hold: true }); S.pop("stars", tBread, 16, { x: 0, y: 1.3, z: -1.8, w: 0.8, h: 0.6 }); } },
        // 18 · Reinvest those dividends: whip back to 1932's customers' room, you slide envelopes to the clerk, coins stack up
        { set: "broker", word: [11, "Reinvest"], trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([0.8, 1.35, -1.5], { w: 2.8, a0: -14, a1: -6, elev: 5, push: 0.1 }),
          act: (S, u, f) => { broker({ v: "41.22", date: "JULY 8, 1932", red: true, env: f < tReinvest + 18 }); S.actor("you", { x: 0.3, z: -0.9, expr: "grin", prop: "hold", look: 0.5 });
            S.actor("clerk", { x: 1.6, z: -2.5, expr: "smile", look: -0.4 }); const n = Math.round(E.lerp(3, 10, E.ss(E.prog(f, tReinvest + 14, tCount)))); H.stack.coins.forEach((c, i) => (c.visible = i < n));
            for (let i = 0; i < 3; i++) S.pop("coin", tReinvest + 16 + i * 5, 12, { x: 1.6, y: 1.5, z: -1.6, w: 0.18, h: 0.18, rise: 0.2 }); } },
        // 19 · count what your money buys: insert, the growing coin stack beside the ticker
        { set: "broker", word: [11, "count"], lead: 3, light: "lamp", steady: true, coc: 11, cam: CAM.fit([1.3, 1.3, -1.8], { w: 1.4, a0: 24, a1: 14, elev: 14, push: 0.1 }),
          act: (S, u, f) => { broker({ v: "41.22", date: "JULY 8, 1932", red: true }); const n = Math.min(10, 6 + Math.floor((f - S.a) / 6)); H.stack.coins.forEach((c, i) => (c.visible = i < n));
            S.pop("label", tCount + 6, 34, { x: 1.4, y: 1.95, z: -1.6, w: 0.95, h: 0.3, text: "$1 BUYS MORE", bg: GREEN, col: CREAM, hold: true }); } },
        // 20 · by late 1936: flash (time jump) to the chart, a gold line climbs back to the 381 line
        { set: "chart", word: [11, "by"], trans: "flash", light: K.backdrop(NAVY), cam: CAM.fit([-4.0, 3.0, 0], { w: 5.4, a0: -8, a1: 4, elev: 3, push: 0.06 }),
          act: (S, u, f) => { chart({ coin: false, gold: E.ss(E.prog(f, S.a, t36 + 10)) });
            S.pop("label", t36 - 6, 60, { x: -2.6, y: 6.1, z: 0.5, w: 1.9, h: 0.42, text: "LATE 1936", bg: GOLD, col: INK, hold: true });
            S.pop("label", S.a + 8, 60, { x: -4.6, y: 2.9, z: 0.5, w: 2.4, h: 0.36, text: "WITH DIVIDENDS", bg: CREAM, col: INK, hold: true }); } },
        // 21 · the average stock had you back to even: you below the gold peak, arms up — BACK TO EVEN
        { set: "chart", word: [11, "back"], lead: 3, light: K.backdrop("#1a2c56"), cam: CAM.fit([-3.0, 2.6, 0.9], { w: 4.6, a0: 16, a1: 8, elev: 3, push: 0.08 }),
          act: (S, u, f) => { chart({ coin: false, gold: 1 }); S.actor("you", { x: -2.7, z: 1.3, expr: "laugh", prop: "up", look: 0 });
            S.pop("label", tEven - 4, 40, { x: -2.6, y: 6.0, z: 0.6, w: 2.4, h: 0.44, text: "BACK TO EVEN", bg: GREEN, col: CREAM, hold: true }); S.pop("stars", tEven, 18, { x: -2.6, y: 5.3, z: 0.6, w: 1.4, h: 1.0 }); } },
        // 22 · Gus kept watching the chart: whip to the yard, Gus glued to the easel, the stuffed mailbox behind him
        { set: "yard", word: [12, "Gus"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([-1.6, 1.3, -0.6], { w: 3.4, a0: 22, a1: 16, elev: 4, push: 0.08 }),
          act: (S, u, f) => { yard({ mail: 5, flag: true }); S.actor("gus", { x: -2.9, z: -1.0, expr: "stern", prop: "chin", look: 0.8 }); H.mb.rotation.z = 0.02 * Math.sin(f * 0.9); } },
        // 23 · He never opened the mail. — the stuffed mailbox shakes, then bursts open on "mail." (OPEN IT!); Gus jumps
        { set: "yard", word: [12, "never"], lead: 2, trans: "smash", light: "golden", cam: CAM.fit([0.45, 1.35, 0.2], { w: 2.6, a0: -8, a1: -2, elev: 3, push: 0.1 }),
          act: (S, u, f) => { const burst = f >= tMail; yard({ mail: burst ? 0 : 5, flag: true, open: burst ? 1.6 * E.back(E.prog(f, tMail, tMail + 6)) : 0 });
            H.mb.rotation.z = burst ? 0 : 0.05 * Math.sin(f * 2.2) * E.prog(f, S.a, tMail); S.actor("gus", { x: -0.35, z: -0.8, expr: burst ? "shock" : "stern", prop: burst ? "fists" : "chin", look: 0.6 });
            S.kick(tMail, 0.2); S.pop("impact", tMail, 26, { x: 1.0, y: 1.95, z: 0.7, w: 1.4, h: 0.8, text: "OPEN IT!" });
            for (let i = 0; i < 6; i++) S.pop("paper", tMail + i, 24, { x: 0.9 + 0.25 * Math.sin(i * 1.7), y: 1.3 + 0.12 * i, z: 0.9, w: 0.32, h: 0.22, rise: 0.9, spin: 1 });
            S.pop("coin", tMail + 2, 20, { x: 1.2, y: 1.4, z: 0.9, w: 0.25, h: 0.25, rise: 0.8 }); } },
        // 24 · Follow…: calm golden yard, you face us and point up at the card, framed low; the mailbox beside you
        { set: "yard", word: [13, "Follow."], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.2, 1.65, 0.6], { w: 2.6, a0: 6, a1: 4, elev: 2, push: 0.03 }),
          act: (S, u, f) => { yard({ mail: 5, flag: true }); S.actor("you", { x: 0.0, z: 0.9, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
