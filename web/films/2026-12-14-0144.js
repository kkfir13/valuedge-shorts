// "Somebody Had to Sell" — September 1939: John Templeton buys 100 shares of every stock at $1 or less.
// Documented (AP obituary via Star Tribune 2008; Fortune/CNN 2008; Motley Fool; Morningstar; LGT; American Rhodes
// Scholars; Philanthropy Roundtable; 24/7 Wall St.): as war broke out in Europe in 1939, John Templeton, 26, borrowed
// $10,000 and bought 100 shares in each of 104 companies selling at $1 a share or less, 34 of them in bankruptcy;
// only four turned out worthless and the rest made money. He called such moments "points of maximum pessimism".
// Invented for illustration: Nervous Norman, his mattress, the yard sale and the lamp, the newsboy, the lender, the FEAR
// stamp, every sign and prop; the company names on the list are made up.
// Worlds: a dusty-orange "junk heap" stage of $1 crates; a 1939 brick street at dusk with a newsboy; Norman's
// night-time bedroom with a cash-stuffed mattress; a green 1939 brokerage booth with a candlestick phone and a chalk
// board; a back-yard sale in the pouring rain; a teal price-tag conveyor under a giant FEAR stamp (metaphor).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a32", GREEN = "#2f9a52", RUST = "#b8683a",
    TEAL = "#1f4a4a", BILL = "#7fb86a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;

  const NAMES = ["TIN CAN WORKS", "PRAIRIE RAILWAY", "COPPER HOLLOW MINE", "ACME BUGGY CO.", "DELTA SHOE CO.", "NORTH STAR STEEL", "BLUE LAKE ICE", "GLOBE RADIO", "RIVER MILLS"];
  const PRICE = ["$1", "75¢", "50¢", "$1", "38¢", "88¢", "25¢", "$1", "63¢"];
  const listPaint = (c, w, h, q) => { c.fillStyle = "#fbf6e6"; c.fillRect(0, 0, w, h); c.fillStyle = INK; c.font = font(h, 0.06, true); ctr(c); c.fillText("BUY 100 OF EACH", w / 2, h * 0.06);
    c.textBaseline = "middle"; const n = q.n ?? 9; for (let i = 0; i < Math.min(n, 9); i++) { const y = h * (0.15 + i * 0.093); c.textAlign = "left"; c.fillStyle = INK; c.font = font(h, 0.04, true); c.fillText(NAMES[i], w * 0.06, y);
      c.textAlign = "right"; c.fillStyle = RED; c.font = font(h, 0.045); c.fillText(PRICE[i], w * 0.94, y); } };
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#24382c"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#f2f0e0"; c.font = font(h, 0.1); c.fillText("$1 OR LESS", w / 2, h * 0.1);
    const n = q.n ?? 0; c.font = font(h, 0.065, true); for (let i = 0; i < Math.min(n, 12); i++) { const col = i % 2, row = Math.floor(i / 2); c.fillStyle = "#e8e4d0";
      c.textAlign = "left"; c.fillText(NAMES[i % 9].split(" ")[0], w * (0.05 + col * 0.5), h * (0.27 + row * 0.12)); c.textAlign = "right"; c.fillStyle = "#ffd84a"; c.fillText(PRICE[i % 9], w * (0.46 + col * 0.5), h * (0.27 + row * 0.12)); }
    c.textAlign = "center"; c.fillStyle = "#ffd84a"; c.font = font(h, 0.09); if (q.count) c.fillText(String(q.count), w * 0.86, h * 0.1); };
  const tagPaint = (c, w, h, q) => { c.fillStyle = q.bg ?? "#fff6c8"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = q.col ?? RED; c.font = font(h, 0.62); c.fillText(q.p ?? "$5", w / 2, h * 0.55); };

  // builders
  const crateTag = (B, x, y, z, s, price, g) => { const t = B.dyn(B.grp(x, y, z, 0, 1, g)); B.plate(0.36 * s, 0.2 * s, B.textTex(price, "#fff6c8", RED, 360, 200), 0, 0, 0, { in: t, d: 0.01 }); return t; };
  const bill = (B, x, y, z, g, r = 0) => { const b = B.dyn(B.grp(x, y, z, r, 1, g)); B.box(0.3, 0.02, 0.14, BILL, 0, 0, 0, { in: b }); B.box(0.08, 0.021, 0.08, "#5a9a4a", 0, 0, 0, { in: b }); return b; };

  return {
    cast: {
      john: { jacket: "#6a4a32", pants: "#4a3a2c", boots: "#2a1a10", hat: "hair", hair: "#3a2416", skin: "#f2c8a2", buttons: "#d8c8a0" },
      norman: { jacket: "#9ab0d8", pants: "#9ab0d8", boots: "#6a4a3a", hat: "beanie", cap: "#d8d0f0", capColor: "#d8d0f0", pom: "#f4f0e4", skin: "#f0c09a", moustache: "#7a5a3a", buttons: "#f4f0e4", build: "stout" },
      newsboy: { jacket: "#8a6a4a", pants: "#4a4a52", boots: "#3a2418", hat: "cap", cap: "#5a5a62", capColor: "#5a5a62", skin: "#e8b894", build: "kid" },
      seller: { dress: "#c84a5a", jacket: "#c84a5a", pants: "#c84a5a", boots: "#3a2a20", hat: "bonnet", skin: "#f0c6a0", hair: "#7a4a2a" },
      lender: { jacket: "#3a3a44", pants: "#2a2a30", boots: "#1a1a20", hat: "bowler", skin: "#e8bc98", moustache: "#5a4a3a", buttons: GOLD, build: "stout" },
      walker: { jacket: "#4a4a5a", pants: "#2a2a30", boots: "#1a1a20", hat: "bowler", skin: "#eec4a0", buttons: "#c8c8d0" },
    },
    sets: {
      // dusty-orange junk heap of $1 crates
      junk: (B) => {
        B.set.stage({ floor: "#7a5a40", back: RUST });
        H.crates = []; const rows = [[-1.2, -0.6, 0, 0.6, 1.2], [-0.9, -0.3, 0.3, 0.9], [-0.6, 0, 0.6]];
        let k = 0; rows.forEach((r, ri) => r.forEach((x) => { const g = B.dyn(B.grp(x, ri * 0.6, -0.8 - ri * 0.05, 0.08 * Math.sin(k * 2.1), 1)); B.box(0.58, 0.58, 0.58, "planks:#a87a4a", 0, 0, 0, { in: g });
          const tag = crateTag(B, 0, 0.32, 0.3, 1, PRICE[k % 9], g); const bk = B.dyn(B.grp(0, 0.22, 0.3, -0.25, 1, g)); B.plate(0.52, 0.15, B.textTex("BANKRUPT", RED, CREAM, 512, 148), 0, 0, 0.01, { in: bk, d: 0.01 });
          H.crates.push({ g, tag, bk, x, y: ri * 0.6, z: -0.8 - ri * 0.05 }); k++; }));
        H.drop = B.dyn(B.grp(0, 1.8, -0.9, 0, 1)); B.box(0.58, 0.58, 0.58, "planks:#a87a4a", 0, 0, 0, { in: H.drop }); crateTag(B, 0, 0.32, 0.3, 1, "$1", H.drop);
        H.list = B.dyn(B.grp(1.55, 2.6, -0.3, -0.25, 1)); const lp = live(B, 0.9, 1.6, 0, -0.8, 0, listPaint, { frame: "#c8b890" }); H.list.add(lp.p); H.listDraw = lp.draw;
        B.cyl(0.04, 0.04, 1.0, "#7a4a2a", 1.55, 2.6, -0.3, { rz: Math.PI / 2 });
        B.prop.sign({ x: 0, y: 3.3, z: -1.6, text: "1939", bg: INK, fg: GOLD, w: 1.1, h: 0.42, edge: GOLD });
        B.lamp(0, 5, 3, "#fff0d8", 1.2, 16);
      },
      // 1939 brick street at dusk
      street: (B) => {
        B.set.street({ style: ["brick", "shop"], signs: ["NEWS", "BROKERS", "DINER", "HATS", "TAILOR", "BANK"], lit: true, seed: 39 });
        H.paper = B.dyn(B.grp(0, 0, 0, 0, 1)); B.plate(0.55, 0.72, B.textTex("WAR IN EUROPE!", "#f2ede0", INK, 512, 670), 0, 0, 0, { in: H.paper, d: 0.01 });
        B.prop.lampPost({ x: -3.6, z: 1 }); B.prop.lampPost({ x: 3.6, z: -6 }); B.prop.bench({ x: -3.8, z: -3, ry: Math.PI / 2 });
        for (let i = 0; i < 6; i++) B.prop.newspaper({ x: -2.2 + i * 0.05, y: 0.01, z: 1.4 + i * 0.12, flat: true, text: "WAR!" });
      },
      // Norman's bedroom at night
      bed: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#6a7a4a", floor: "floor:#8a5a3a", w: 7, d: 6, h: 3.4, windows: [-2.0], door: false });
        B.box(2.2, 0.35, 1.5, "#6a3a2a", 0.4, 0, -1.9); B.box(2.2, 1.0, 0.12, "#6a3a2a", 0.4, 0, -2.7);
        H.matt = B.dyn(B.grp(0.4, 0.35, -1.9, 0, 1)); B.box(2.1, 0.28, 1.4, "stripes:#e8e4f0:#9ab0d8", 0, 0, 0, { in: H.matt }); B.ball(0.22, "#f4f0e4", -0.75, 0.33, 0, { in: H.matt, sx: 1.4, sy: 0.5 });
        H.bills = []; for (let i = 0; i < 10; i++) H.bills.push(bill(B, -0.5 + (i % 5) * 0.3, 0.6, -1.4 + Math.floor(i / 5) * 0.1, undefined, 0.4 * Math.sin(i * 1.7)));
        H.burst = []; for (let i = 0; i < 14; i++) H.burst.push(bill(B, 0.4, 0.8, -1.9, undefined, i));
        H.certs = B.dyn(B.grp(0, 0, 0, 0, 1)); for (let i = 0; i < 4; i++) B.plate(0.4, 0.28, B.textTex("SHARE", "#f4ecd0", "#2a5a3a", 400, 280), 0, i * 0.03, -i * 0.01, { in: H.certs, d: 0.01, edge: "#2a5a3a" });
        B.prop.lamp({ kind: "desk", x: -1.2, y: 0.55, z: -2.3 }); B.box(0.5, 0.55, 0.4, "#5a3a2a", -1.2, 0, -2.3);
        H.clk = B.prop.clock({ x: 2.4, y: 2.3, z: -2.94, r: 0.25 }); B.prop.rug({ x: 0.4, z: -0.4, w: 2.4, d: 1.4, col: "#8c3b4a" });
        B.lamp(0, 3, 1.2, "#ffe2b0", 0.9, 12);
      },
      // green 1939 brokerage booth
      broker: (B) => {
        B.set.room({ style: "bank", wall: "panel:#3a5a4a", floor: "tiles:#e8e2d4:#5a6a5a", w: 8, d: 6, h: 3.6, windows: [2.7], door: false });
        H.board = live(B, 2.4, 1.6, -0.5, 2.15, -2.92, boardPaint, { frame: "#5a3a24" });
        B.prop.sign({ x: -0.5, y: 3.15, z: -2.94, text: "BROKERS · 1939", bg: INK, fg: GOLD, w: 2.0, h: 0.32, edge: "#c8a050" });
        B.prop.counter({ x: 0.2, z: -1.3, w: 3.2, h: 1.0, col: "westwood:#6a4630" });
        H.phone = B.prop.phone({ x: 0.8, y: 1.0, z: -1.25 }); H.bag = B.prop.moneyBag({ x: -0.9, y: 1.0, z: -1.2, size: 0.55 });
        H.bagTag = B.dyn(B.plate(0.46, 0.18, B.textTex("$10,000", GOLD, INK, 460, 180), -0.9, 1.5, -1.0, { d: 0.01 }));
        H.tick = B.dyn(B.grp(1.6, 1.0, -1.3, 0, 1)); B.cyl(0.18, 0.2, 0.3, "#8a6a3a", 0, 0, 0, { in: H.tick }); B.ball(0.16, "#e8e8f0", 0, 0.42, 0, { in: H.tick });
        B.prop.clock({ x: 2.6, y: 2.6, z: -2.94, r: 0.26 }); B.prop.lamp({ kind: "hang", x: 0.2, y: 3.6, z: -1.3, col: "#2f5f3a" }); B.lamp(0, 3, 1.4, "#fff2dc", 1.0, 12);
      },
      // back-yard sale in the rain
      yard: (B) => {
        B.set.landscape({ kind: "meadow", seed: 9, count: 14, clear: 9 });
        B.facade({ style: "village", w: 7, x: 0, z: -4.5, ry: 0, sign: "" }); B.prop.fence({ x: 0, z: 2.4, len: 8 });
        B.prop.table({ x: -0.8, z: -1.0, w: 1.6 }); B.prop.table({ x: 1.2, z: -1.2, w: 1.4 });
        B.prop.sign({ x: -2.6, z: -0.6, text: "YARD SALE", bg: CREAM, fg: RED, w: 1.2, h: 0.5, post: true, edge: "#5a3a24" });
        H.lampG = B.prop.lamp({ kind: "floor", x: 0.3, z: -0.2, col: "#f2c14e", glow: "#ffe9a8" });
        H.lampTag = live(B, 0.4, 0.24, 0.62, 1.15, -0.15, tagPaint, { frame: RED, init: { p: "$5" } });
        B.prop.clock({ x: -1.2, y: 0.95, z: -1.0, r: 0.16 }); B.box(0.3, 0.24, 0.22, "#3f7fd0", -0.5, 0.78, -1.0); B.box(0.24, 0.32, 0.2, "#e8772a", 1.0, 0.78, -1.2); B.prop.chair({ x: 1.6, z: -0.3, col: "#7a4a2c" });
        H.tags = []; for (const [x, z] of [[-1.2, -0.7], [-0.5, -0.7], [1.0, -0.85]]) H.tags.push(live(B, 0.3, 0.18, x, 1.12, z, tagPaint, { frame: RED, init: { p: "$3" } }));
        H.rain = []; const rm = new B.THREE.MeshBasicMaterial({ color: "#c8d8ec", transparent: true, opacity: 0.55 });
        for (let i = 0; i < 110; i++) { const r = B.dyn(B.box(0.012, 0.32, 0.012, rm, 0, 0, 0, { cast: false })); H.rain.push(r); }
        B.lamp(0, 5, 3, "#c8d4e8", 0.8, 16);
      },
      // metaphor: price tags on a conveyor under a giant FEAR stamp
      stamp: (B) => {
        B.set.stage({ floor: "#2a5a5a", back: TEAL });
        B.box(5.0, 0.7, 0.9, "metal:#5a6a72", 0, 0, -0.3); B.box(5.0, 0.04, 0.8, "#2a2d36", 0, 0.7, -0.3);
        for (let i = 0; i < 9; i++) B.cyl(0.08, 0.08, 0.92, "metal:#8a949c", -2.2 + i * 0.55, 0.62, -0.3, { rx: Math.PI / 2 });
        H.tagsHi = []; H.tagsLo = []; for (let i = 0; i < 7; i++) { const hi = B.dyn(B.grp(0, 0.74, -0.3, 0, 1)); B.plate(0.5, 0.3, B.textTex(["$5", "$8", "$3", "$12", "$6", "$9", "$4"][i], "#fff6c8", GREEN, 500, 300), 0, 0.15, 0, { in: hi, d: 0.02 });
          const lo = B.dyn(B.grp(0, 0.74, -0.3, 0, 1)); B.plate(0.5, 0.3, B.textTex(["$1", "75¢", "50¢", "$1", "38¢", "$1", "25¢"][i], "#fff6c8", RED, 500, 300), 0, 0.15, 0, { in: lo, d: 0.02 }); H.tagsHi.push(hi); H.tagsLo.push(lo); }
        H.stampG = B.dyn(B.grp(0, 2.2, -0.3, 0, 1)); B.cyl(0.1, 0.1, 1.6, "#7a4a2a", 0, 0.5, 0, { in: H.stampG }); B.ball(0.25, "#7a4a2a", 0, 2.15, 0, { in: H.stampG });
        B.box(1.0, 0.45, 0.7, "#8a2a2a", 0, 0, 0, { in: H.stampG }); B.plate(0.9, 0.36, B.textTex("FEAR", "#8a2a2a", CREAM, 600, 240), 0, 0.22, 0.36, { in: H.stampG, d: 0.01 });
        B.prop.sign({ x: 0, y: 3.9, z: -1.6, text: "MARKED DOWN", bg: INK, fg: "#ffd84a", w: 2.4, h: 0.42, edge: GOLD });
        B.lamp(0, 5, 3, "#e0fff8", 1.2, 16);
      },
    },
    shots: (() => {
      const tList = W(0, "list"), tJunk = W(0, "junk."),
        tSept = W(1, "September."), tWar = W(1, "War"), tEurope = W(1, "Europe,"), tWall = W(1, "Wall"), tWants = W(1, "wants"), tOut = W(1, "out."),
        tNorman = W(2, "Norman,"), tSells = W(2, "sells"), tStuffs = W(2, "stuffs"), tCash = W(2, "cash."),
        tTemp3 = W(3, "Templeton,"), tTwenty = W(3, "twenty-six,"), tBorrows = W(3, "borrows"), tTen = W(3, "ten"), tDollars = W(3, "dollars."),
        tTells = W(4, "tells"), tHundred4 = W(4, "hundred"), tEvery = W(4, "every"), tDollar = W(4, "dollar"), tLess = W(4, "less."),
        tFour5 = W(5, "four"), tComp = W(5, "companies."), tThirty = W(5, "Thirty-four"), tBank = W(5, "bankrupt."),
        tWhy = W(6, "Why"), tWrecks = W(6, "wrecks"), tBorrowed = W(6, "borrowed"),
        tSee = W(7, "see,"), tYard = W(7, "yard"), tRain7 = W(7, "rain."),
        tNobody = W(8, "Nobody"), tEverything = W(8, "everything"), tQuarter = W(8, "quarter,"), tEven = W(8, "even"), tLamp8 = W(8, "lamp."),
        tPrice = W(9, "price"), tLamp9 = W(9, "lamp."), tIts = W(9, "It's"), tRain9 = W(9, "rain."),
        tWasnt = W(10, "wasn't"), tOne = W(10, "one"), tCompany = W(10, "company."), tHe = W(10, "He"), tFear = W(10, "fear"), tMarked = W(10, "marked"), tDown = W(10, "down."),
        tEnd = W(11, "end,"), tOnly = W(11, "only"), tFour11 = W(11, "four"), tWorthless = W(11, "worthless."),
        tSomebody = W(12, "Somebody"), tSell = W(12, "sell"), tShares = W(12, "shares."), tNorman12 = W(12, "Norman"), tHappy = W(12, "happy"), tTo = W(12, "to.");

      // ---- helpers ----
      const junk = (f, o = {}) => { const bk = o.bk ?? 0, up = o.up ?? 0, dead = o.dead ?? 0, glow = o.glow ?? 0;
        H.crates.forEach((c, i) => { const isBk = i % 3 === 1; c.bk.visible = isBk && bk > (i / 12); const isDead = i === 4;
          c.g.position.set(c.x, c.y + (isDead ? 0 : 0.25 * up * (1 + (i % 3) * 0.2)), c.z); c.g.scale.setScalar(isDead ? Math.max(0.01, 1 - dead) : 1);
          c.tag.scale.setScalar(1 + 0.25 * glow); c.g.rotation.y = 0.08 * Math.sin(i * 2.1) + (isDead ? 0 : 0.15 * up * Math.sin(f * 0.05 + i)); });
        const d = o.drop ?? 1; H.drop.position.set(0, E.lerp(4.5, 1.8, E.easeIn(E.clamp(d))), -0.9); H.drop.rotation.z = 0.6 * (1 - d); H.drop.visible = o.dropOn ?? true;
        H.list.visible = (o.list ?? 0) > 0; H.list.scale.set(1, Math.max(0.01, o.list ?? 0), 1); H.listDraw({ n: Math.round(9 * E.clamp(o.list ?? 0)) }); };
      const street = (f, o = {}) => { H.paper.visible = !!o.paper; if (o.paper) H.paper.position.set(...o.paper); };
      const bed = (f, o = {}) => { const s = o.stuff ?? 0, br = o.burst ?? 0; H.matt.scale.set(1, 1 + 0.9 * s, 1); H.matt.position.y = 0.35 - 0.12 * br;
        H.bills.forEach((b, i) => { b.visible = s > i / 10 && br < 0.05; b.position.y = 0.37 + 0.28 * (1 + 0.9 * s); });
        H.burst.forEach((b, i) => { b.visible = br > 0.02; if (b.visible) { const a = i * 0.45, k = E.clamp(br); b.position.set(0.4 + Math.cos(a) * 1.4 * k, 0.8 + 1.6 * Math.sin(Math.PI * Math.min(1, k * 1.2)) + 0.3, -1.9 + Math.sin(a) * 0.9 * k); b.rotation.set(i + f * 0.2, i * 0.7, f * 0.1); } });
        H.certs.visible = !!o.certs; if (o.certs) H.certs.position.set(...o.certs); H.clk.time(o.h ?? 23.5); };
      const broker = (f, o = {}) => { H.board.draw({ n: o.n ?? 0, count: o.count }); H.bag.visible = (o.bag ?? 0) > 0; H.bagTag.visible = (o.bag ?? 0) > 0.6;
        if (o.bag) { const k = E.ss(E.clamp(o.bag)); H.bag.position.set(E.lerp(-1.8, -0.9, k), 1.0 + 0.3 * Math.sin(Math.PI * k), -1.2); }
        H.tick.rotation.y = f * 0.1; H.phone.visible = !o.noPhone; };
      const yard = (f, o = {}) => { const r = o.rain ?? 1; H.rain.forEach((d, i) => { d.visible = r > 0; const k = ((f * 0.045 + i * 0.6180339) % 1);
          d.position.set(-3 + ((i * 0.37) % 1) * 6, 4.5 - 4.6 * k, -2.5 + ((i * 0.713) % 1) * 4.6); });
        H.tags.forEach((t) => t.draw({ p: o.cheap ? "25¢" : "$3" })); H.lampTag.draw({ p: o.lampCheap ? "25¢" : "$5", bg: o.lampCheap ? "#ffd84a" : "#fff6c8" }); };
      const stamp = (f, o = {}) => { const speed = o.speed ?? 0.018, xs = 0, cyc = o.cyc ?? 36;
        H.tagsHi.forEach((hi, i) => { const x = -2.4 + ((f * speed + i * 0.72) % 5.0); const after = x > xs + 0.05; hi.position.x = x; H.tagsLo[i].position.x = x; hi.visible = !after; H.tagsLo[i].visible = after; });
        const ph = ((f % cyc) / cyc); const down = ph < 0.15 ? E.easeIn(ph / 0.15) : ph < 0.3 ? 1 : 1 - E.ss((ph - 0.3) / 0.7); H.stampG.position.y = o.hold != null ? E.lerp(2.2, 0.98, o.hold) : E.lerp(2.2, 0.98, down); };

      return [
        // 0 · frame 0: a $1 crate drops onto the junk heap, dust, camera cranes down
        { set: "junk", f: 0, light: K.backdrop(RUST), steady: true, cam: CAM.fit([0, 1.4, -0.6], { w: 3.4, a0: -18, a1: -6, e0: 20, e1: 6, push: 0.12 }),
          act: (S, u, f) => { junk(f, { drop: E.prog(f, 0, 14) }); S.kick(14, 0.1); S.pop("puff", 13, 18, { x: 0, y: 1.5, z: -0.6, w: 1.4, h: 0.6 });
            S.pop("label", 30, 60, { x: -0.9, y: 3.0, z: 0, w: 1.4, h: 0.36, text: "BEST BUY?", bg: GOLD, col: INK, hold: true }); } },
        // 1 · was a list of junk: the shopping list unrolls beside the heap
        { set: "junk", word: [0, "list"], lead: 3, light: K.backdrop(RUST), cam: CAM.fit([1.3, 2.0, -0.3], { w: 2.2, a0: -14, a1: -6, elev: 3, push: 0.1 }),
          act: (S, u, f) => { junk(f, { list: E.ss(E.prog(f, tList - 4, tJunk + 10)) }); S.pop("label", tJunk, 40, { x: 0.9, y: 0.75, z: 0.2, w: 0.9, h: 0.32, text: "JUNK", bg: RED, col: CREAM, hold: true }); } },
        // 2 · September. War breaks out in Europe: whip to the dusk street, the newsboy shouts with his paper
        { set: "street", word: [1, "September."], trans: "whip", dir: 1, light: "dusk", cam: CAM.fit([0, 1.2, 3], { w: 2.8, a0: -8, a1: -2, elev: 5, push: 0.1 }),
          act: (S, u, f) => { street(f, { paper: [0.6, 0.8, 3.2] }); S.actor("newsboy", { x: 0, z: 3, expr: f > tWar ? "shock" : "grin", prop: "hold", look: 0 });
            S.say("War in Europe!", tWar - 4, 40, { x: -0.5, y: 1.75, z: 3.1, w: 1.15, h: 0.42, tail: "right" }); S.pop("exclaim", tEurope, 18, { x: 0.5, y: 1.6, z: 3.1, w: 0.25, h: 0.4 }); } },
        // 3 · and Wall Street wants out: bowler-hatted men march off down the street, red arrow down
        { set: "street", word: [1, "and"], lead: 2, light: "dusk", cam: CAM.fit([0, 1.3, 0], { w: 4.0, a0: 22, a1: 14, elev: 7, push: 0.08 }),
          act: (S, u, f) => { street(f); const k = (f - S.a) * 0.03; for (let i = 0; i < 3; i++) S.actor("walker", { key: "w" + i, x: -1.2 + i * 1.0, z: 0.8 - i * 0.6 - k, mode: "march", phase: f * 0.06 + i, expr: "nervous", look: 0 });
            S.pop("arrow", tWants, 30, { x: 0.8, y: 2.6, z: 0, w: 0.4, h: 0.6, dir: "down" }); S.pop("label", tOut - 2, 30, { x: -0.4, y: 2.7, z: 0, w: 0.8, h: 0.32, text: "SELL!", bg: RED, col: CREAM, hold: true }); } },
        // 4 · Your neighbour, Nervous Norman: whip to his bedroom, Norman in pyjamas clutching cash
        { set: "bed", word: [2, "Your"], trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([0, 1.3, -0.6], { w: 3.0, a0: -10, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { bed(f, { stuff: 0 }); S.actor("norman", { x: -0.6, z: -0.5, expr: "nervous", prop: "hold", look: 0.2 }); S.pop("sweat", tNorman, 20, { x: -0.35, y: 1.75, z: -0.4, w: 0.2, h: 0.3 });
            S.pop("label", tNorman - 4, 50, { x: -0.15, y: 2.25, z: -0.4, w: 1.6, h: 0.34, text: "NERVOUS NORMAN", bg: "#9ab0d8", col: INK, hold: true }); S.pop("dollar", tSells, 20, { x: -0.2, y: 1.3, z: -0.3, w: 0.3, h: 0.3, rise: 0.4 }); } },
        // 5 · stuffs his mattress with cash: insert, the mattress bulges, bills sticking out
        { set: "bed", word: [2, "stuffs"], lead: 3, light: "lamp", coc: 11, cam: CAM.fit([-0.1, 0.95, -1.4], { w: 2.7, a0: 14, a1: 6, elev: 16, push: 0.1 }),
          act: (S, u, f) => { bed(f, { stuff: E.ss(E.prog(f, tStuffs, tCash + 10)) }); S.actor("norman", { x: -0.6, z: -0.9, expr: "grin", prop: "hold", look: 0.6 });
            S.pop("bill", tCash, 18, { x: 0.4, y: 1.0, z: -1.4, w: 0.3, h: 0.2, rise: 0.4 }); } },
        // 6 · Then John Templeton, twenty-six: whip to the green brokerage booth, John strides in
        { set: "broker", word: [3, "Then"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0, 1.6, -0.6], { w: 3.4, a0: -12, a1: -5, elev: 6, push: 0.08 }),
          act: (S, u, f) => { broker(f, {}); const k = E.ss(E.prog(f, S.a, S.a + 40)); S.actor("john", { x: E.lerp(2.0, 0.3, k), z: -0.4, mode: k < 1 ? "stroll" : "stand", phase: f * 0.05, expr: "smile", look: -0.2 });
            S.pop("label", tTemp3, 60, { x: 0.2, y: 2.45, z: -0.3, w: 1.7, h: 0.34, text: "JOHN TEMPLETON", bg: GOLD, col: INK, hold: true }); S.pop("label", tTwenty, 44, { x: 0.2, y: 2.05, z: -0.3, w: 0.7, h: 0.3, text: "AGE 26", bg: CREAM, col: INK, hold: true }); } },
        // 7 · borrows ten thousand dollars: the lender slides a money bag along the counter
        { set: "broker", word: [3, "borrows"], lead: 2, light: "interior", cam: CAM.fit([-0.6, 1.45, -0.8], { w: 2.8, a0: 10, a1: 4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { broker(f, { bag: E.prog(f, tBorrows, tDollars) }); S.actor("lender", { x: -1.4, z: -0.6, expr: "grin", prop: "point", look: 0.5 }); S.actor("john", { x: 0.1, z: -0.5, expr: f > tDollars ? "grin" : "smile", look: -0.5 });
            S.pop("coin", tTen, 18, { x: -0.9, y: 1.7, z: -1.0, w: 0.22, h: 0.22, rise: 0.4 }); } },
        // 8 · He tells his broker: John on the candlestick phone — "A dollar or less!"
        { set: "broker", word: [4, "He"], lead: 2, light: "interior", cam: CAM.fit([0.6, 1.55, -0.9], { w: 2.0, a0: -14, a1: -8, elev: 5, push: 0.1 }),
          act: (S, u, f) => { broker(f, { bag: 1 }); S.actor("john", { x: 0.55, z: -0.75, expr: "grin", prop: "hold", look: 0.3 });
            S.say("A dollar or less!", tHundred4 - 6, 50, { x: 0.15, y: 2.15, z: -0.5, w: 1.25, h: 0.42, tail: "right" }); } },
        // 9 · every stock at a dollar or less: insert on the chalk board, rows of $1 stocks fill in
        { set: "broker", word: [4, "every"], lead: 2, light: "interior", steady: true, coc: 11, cam: CAM.fit([-0.5, 2.15, -2.9], { w: 2.6, a0: -3, a1: 3, elev: 1, push: 0.1 }),
          act: (S, u, f) => { broker(f, { bag: 1, n: Math.round(E.lerp(0, 12, E.prog(f, tEvery - 2, tLess + 12))) }); S.pop("ring", tDollar, 16, { x: -1.2, y: 2.4, z: -2.8, w: 0.6, h: 0.6 }); } },
        // 10 · A hundred and four companies: dissolve back to the heap, a 104 counter
        { set: "junk", word: [5, "A"], trans: "dissolve", light: K.backdrop(RUST), cam: CAM.fit([0, 1.2, -0.6], { w: 3.4, a0: 10, a1: 2, elev: 8, push: 0.1 }),
          act: (S, u, f) => { junk(f, { glow: 0.2 }); S.pop("label", tFour5, 50, { x: 0, y: 2.75, z: 0, w: 1.0, h: 0.42, text: "104", bg: GOLD, col: INK, hold: true });
            S.pop("word", tComp, 20, { x: 0, y: 2.3, z: 0, w: 1.4, h: 0.32, text: "COMPANIES", col: CREAM }); } },
        // 11 · Thirty-four are bankrupt: smash, danger light, BANKRUPT stamps slap onto crates
        { set: "junk", word: [5, "Thirty-four"], trans: "smash", light: "danger", cam: CAM.fit([0, 1.0, -0.4], { w: 2.8, a0: -10, a1: -3, elev: 6, push: 0.1 }),
          act: (S, u, f) => { junk(f, { bk: E.prog(f, tThirty, tBank + 8) }); S.kick(tBank + 2, 0.12); S.pop("impact", tBank + 2, 24, { x: 0.6, y: 2.2, z: 0.2, w: 1.1, h: 0.6, text: "34!" }); } },
        // 12 · Why buy wrecks with borrowed money?: John on top of the heap, Norman below scratching his head
        { set: "junk", word: [6, "Why"], trans: "whip", dir: -1, light: K.backdrop(RUST), cam: CAM.fit([0.2, 1.4, 0.2], { w: 3.2, a0: 16, a1: 8, elev: 6, push: 0.08 }),
          act: (S, u, f) => { junk(f, { bk: 1 }); S.actor("john", { x: -0.1, y: 1.8, z: -0.85, expr: "smile", look: 0.3 }); S.actor("norman", { x: 1.1, z: 0.8, expr: "dazed", prop: "chin", look: -0.4 });
            S.pop("question", tWhy, 30, { x: 1.4, y: 2.1, z: 0.8, w: 0.35, h: 0.45 }); S.pop("question", tBorrowed, 24, { x: 0.8, y: 2.25, z: 0.8, w: 0.4, h: 0.5 }); } },
        // 13 · You see, picture a yard sale in pouring rain: whip to the soaked yard sale, seller alone
        { set: "yard", word: [7, "You"], trans: "whip", dir: 1, light: "storm", cam: CAM.fit([0, 1.2, -0.4], { w: 3.6, a0: -10, a1: -4, elev: 7, push: 0.08 }),
          act: (S, u, f) => { yard(f); S.actor("seller", { x: -1.15, z: -0.1, expr: "nervous", look: 0.3 }); S.pop("label", tYard, 40, { x: 0.3, y: 2.3, z: -0.4, w: 1.3, h: 0.34, text: "YARD SALE", bg: CREAM, col: RED, hold: true });
            S.pop("sweat", tRain7, 20, { x: -0.95, y: 1.8, z: -0.1, w: 0.2, h: 0.3 }); } },
        // 14 · Nobody comes, so everything goes for a quarter: tags flip to 25¢
        { set: "yard", word: [8, "Nobody"], lead: 2, light: "storm", cam: CAM.fit([-0.4, 1.0, -0.8], { w: 2.6, a0: 12, a1: 6, elev: 10, push: 0.1 }),
          act: (S, u, f) => { yard(f, { cheap: f > tQuarter - 2 }); S.actor("seller", { x: -1.15, z: -0.1, expr: f > tQuarter ? "pained" : "nervous", prop: "shrug", look: 0.5 });
            S.pop("label", tNobody, 30, { x: 0.4, y: 1.9, z: -0.4, w: 0.9, h: 0.3, text: "NOBODY", bg: INK, col: CREAM, hold: true }); S.pop("word", tQuarter, 22, { x: -0.6, y: 1.55, z: -0.5, w: 0.8, h: 0.35, text: "25¢", col: GOLD }); } },
        // 15 · even the good lamp: insert, the lamp glows, its tag flips to 25¢
        { set: "yard", word: [8, "even"], lead: 2, light: "storm", coc: 11, cam: CAM.fit([0.4, 1.2, -0.1], { w: 1.4, a0: -10, a1: -4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { yard(f, { cheap: true, lampCheap: f > tLamp8 - 4 }); S.pop("glow", tLamp8 - 2, 26, { x: 0.3, y: 1.55, z: -0.1, w: 0.7, h: 0.7 }); S.pop("stars", tLamp8, 18, { x: 0.45, y: 1.6, z: 0, w: 0.6, h: 0.4 }); } },
        // 16 · That price isn't about the lamp: dissolve, the seller beside the lamp, a GOOD LAMP tag
        { set: "yard", word: [9, "That"], trans: "dissolve", light: "storm", cam: CAM.fit([-0.4, 1.3, 0.1], { w: 2.4, a0: 18, a1: 10, elev: 5, push: 0.08 }),
          act: (S, u, f) => { yard(f, { cheap: true, lampCheap: true }); S.actor("seller", { x: -0.6, z: 0.1, expr: "smile", prop: "point", look: 0.6 });
            S.pop("label", tLamp9 - 4, 36, { x: 0.3, y: 2.05, z: -0.1, w: 1.0, h: 0.3, text: "WORKS FINE", bg: GREEN, col: CREAM, hold: true }); } },
        // 17 · It's about the rain: the camera tilts up into the downpour, RAIN label
        { set: "yard", word: [9, "It's"], lead: 2, light: K.light("storm", { sat: 0.8 }), cam: CAM.keys([[0, { p: [0.6, 1.2, 2.6], t: [0, 1.4, -0.5], fov: 40 }], [1, { p: [0.6, 1.0, 2.4], t: [0, 3.2, -1.5], fov: 40 }]]),
          act: (S, u, f) => { yard(f, { cheap: true, lampCheap: true, rain: 1 }); S.actor("seller", { x: -0.6, z: 0.1, expr: "dazed", look: 0 }); S.pop("label", tRain9 - 2, 30, { x: 0, y: 3.0, z: -1.0, w: 0.9, h: 0.36, text: "RAIN", bg: "#3f7fd0", col: CREAM, hold: true }); } },
        // 18 · Templeton wasn't betting on one company: whip to the heap, John taps one crate and shakes his head
        { set: "junk", word: [10, "Templeton"], trans: "whip", dir: -1, light: K.backdrop(RUST), cam: CAM.fit([0.2, 1.2, 0.2], { w: 2.6, a0: -16, a1: -8, elev: 6, push: 0.08 }),
          act: (S, u, f) => { junk(f, { bk: 1 }); S.actor("john", { x: 0.9, z: 0.4, expr: "smile", prop: "point", look: -0.5 }); S.pop("ring", tOne, 18, { x: -0.6, y: 0.4, z: -0.4, w: 0.8, h: 0.8 });
            S.pop("label", tCompany - 2, 26, { x: -0.6, y: 1.2, z: -0.3, w: 0.5, h: 0.4, text: "✗", bg: RED, col: CREAM, hold: true }); } },
        // 19 · He was betting fear had marked them all down: push-through into the FEAR-stamp conveyor
        { set: "stamp", word: [10, "He"], trans: "zoom", light: K.backdrop(TEAL), cam: CAM.fit([0, 1.4, -0.3], { w: 3.0, a0: -8, a1: 4, elev: 8, push: 0.12 }),
          act: (S, u, f) => { stamp(f, { cyc: 30, speed: 0.022 }); S.pop("label", tFear, 30, { x: 0.9, y: 2.9, z: 0.2, w: 0.9, h: 0.34, text: "FEAR", bg: RED, col: CREAM, hold: true });
            S.pop("arrow", tDown - 2, 26, { x: 1.4, y: 1.9, z: 0, w: 0.3, h: 0.45, dir: "down" }); S.kick(tMarked, 0.06); S.kick(tDown + 2, 0.1); } },
        // 20 · In the end, only four turned out worthless: flash time-jump, golden heap rises, one crate crumbles
        { set: "junk", word: [11, "In"], trans: "flash", light: K.light("golden", { sat: 1.1 }), cam: CAM.fit([0, 1.4, -0.6], { w: 3.4, a0: 6, a1: -2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { junk(f, { up: E.ss(E.prog(f, S.a, tWorthless)), glow: 1, dead: E.easeIn(E.prog(f, tWorthless - 4, tWorthless + 8)) });
            S.pop("label", tOnly, 50, { x: 0, y: 3.0, z: 0, w: 1.1, h: 0.4, text: "ONLY 4", bg: CREAM, col: RED, hold: true }); S.pop("puff", tWorthless, 20, { x: -0.6, y: 0.8, z: -0.4, w: 0.8, h: 0.5 });
            S.pop("arrow", S.a + 6, 30, { x: 1.4, y: 1.6, z: 0, w: 0.3, h: 0.45, dir: "up" }); } },
        // 21 · Somebody had to sell him all those cheap shares: whip to Norman's bedroom, Norman hands John a stack of share certificates
        { set: "bed", word: [12, "Somebody"], trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([0, 1.35, -0.4], { w: 3.0, a0: 10, a1: 4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tSell, tShares + 6)); bed(f, { stuff: 1, certs: [E.lerp(-0.5, 0.4, k), 1.15, -0.25] });
            S.actor("norman", { x: -0.8, z: -0.4, expr: "grin", prop: "hold", look: 0.5 }); S.actor("john", { x: 1.0, z: -0.3, expr: "smile", prop: "hold", look: -0.5 });
            S.pop("label", tShares - 2, 30, { x: 0, y: 2.2, z: -0.3, w: 0.8, h: 0.3, text: "SOLD", bg: RED, col: CREAM, hold: true }); } },
        // 22 · Norman was happy to.: Norman flops onto the mattress — it bursts into flying cash on "to."
        { set: "bed", word: [12, "Norman"], lead: 2, light: "lamp", cam: CAM.fit([0.3, 1.1, -1.0], { w: 2.8, a0: -12, a1: -6, elev: 8, push: 0.08 }),
          act: (S, u, f) => { const fl = E.prog(f, tHappy, tTo + 2); bed(f, { stuff: 1, burst: E.prog(f, tTo + 2, tTo + 26) });
            S.actor("norman", { x: E.lerp(-0.8, 0.3, E.ss(fl)), y: 0.3 * E.ss(fl), z: E.lerp(-0.6, -1.6, E.ss(fl)), mode: fl > 0.6 ? "fall" : "stand", expr: f > tTo + 4 ? "shock" : "laugh", look: 0 });
            S.say("Happy to!", tNorman12, 24, { x: -0.3, y: 2.1, z: -0.5, w: 0.95, h: 0.38, tail: "left" }); S.kick(tTo + 3, 0.16); S.pop("impact", tTo + 3, 26, { x: 0.6, y: 1.6, z: -1.2, w: 1.1, h: 0.6, text: "POOF!" }); } },
        // 23 · Follow…: calm brokerage booth, John stands low in frame, smiling, pointing up at the card
        { set: "broker", word: [13, "Follow"], lead: 2, steady: true, light: "interior", cam: CAM.fit([1.4, 1.65, -0.6], { w: 2.6, a0: -8, a1: -10, elev: 2, push: 0.03 }),
          act: (S, u, f) => { broker(f, { bag: 1, n: 0 }); S.actor("john", { x: 1.4, z: -0.3, expr: "smile", prop: "up", look: -0.2 }); } },
      ];
    })(),
  };
};
