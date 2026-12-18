// "The Fund That Can't Buy Stocks" — the Corporate Leaders Trust (indenture dated November 18, 1935, New York; today Voya
// Corporate Leaders Trust Fund): the same number of shares of 30 big U.S. companies, never allowed to buy a new stock; a holding
// may be sold only if it stops paying dividends, is delisted or fails; mergers and spin-offs bring the buyers' shares in.
// Pennsylvania Railroad dropped out (bankrupt 1970); Woolworth's seat became Foot Locker; Morningstar (2015): it beat 98% of its
// large-value peers over five and ten years; its Atchison, Topeka & Santa Fe railroad ended up inside Berkshire Hathaway.
// Sources: Reuters via FA Magazine (27 Feb 2015), Business Insider (2015), InvestmentNews (14 Jun 2016), Mutual Fund Observer,
// SEC 485BPOS (2019) and N-30D (1997), Jason Zweig (WSJ, 31 Dec 2019), Voya fund page (Dec 2026).
// Invented for illustration: Steady Stan (you, the trustee), Flashy Frank, Aunt Rose and the groom, all sets, signs and props.
// Worlds: a 1935 steel trust vault (glass cabinet of 30 certificates, gold padlock, the RULES plaque); Flashy Frank's neon
// sock-and-stock shop; a storm-lit rail yard with a sputtering locomotive; a 2015 night arena with a scoreboard and the fund as a
// block of ice on the podium; a pink family wedding banquet hall; a burnt-orange mechanism stage: a long table of company chairs.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a3a", GREEN = "#2f9a5a", NAVY = "#1c2a52", ICE = "#bfe8ff", RUST = "#8a3a12", PINK = "#e8c0c8";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;
  const glassMat = (B, col, op) => new B.THREE.MeshToonMaterial({ color: col, transparent: true, opacity: op, depthWrite: false });

  // ---- painters ----
  const certPaint = (name) => (c, w, h) => { c.fillStyle = "#f3ead2"; c.fillRect(0, 0, w, h); c.strokeStyle = "#3a6a4a"; c.lineWidth = Math.round(h * 0.07); c.strokeRect(0, 0, w, h);
    c.strokeStyle = "#9ab89a"; c.lineWidth = Math.round(h * 0.02); c.strokeRect(h * 0.1, h * 0.1, w - h * 0.2, h - h * 0.2); ctr(c);
    c.fillStyle = "#2a4a34"; c.font = font(h, name.length > 16 ? Math.min(0.15, (1.2 * w / h) / name.length) : name.length > 12 ? 0.15 : 0.19, true); c.fillText(name, w / 2, h * 0.42); c.font = font(h, 0.11, true); c.fillStyle = "#6a5a3a"; c.fillText("100 SHARES", w / 2, h * 0.72); };
  const rulesPaint = (c, w, h, q) => { c.fillStyle = "#1e2a24"; c.fillRect(0, 0, w, h); c.strokeStyle = "#c9a44a"; c.lineWidth = 18; c.strokeRect(9, 9, w - 18, h - 18); ctr(c);
    c.fillStyle = "#f2d38a"; c.font = font(h, 0.12, true); c.fillText("THE RULES · 1935", w / 2, h * 0.14);
    c.textAlign = "left"; c.fillStyle = "#efe8d8"; c.font = font(h, 0.085);
    c.fillText("1. NEVER BUY ANYTHING NEW", w * 0.07, h * 0.36); c.fillText("2. SELL ONLY IF:", w * 0.07, h * 0.55);
    c.font = font(h, 0.075); c.fillText("DIVIDENDS STOP", w * 0.22, h * 0.71); c.fillText("THE COMPANY FAILS", w * 0.22, h * 0.86);
    const tick = (y, on) => { c.strokeStyle = on ? "#7ee08a" : "#5a6a62"; c.lineWidth = 12; c.strokeRect(w * 0.1, y - h * 0.05, h * 0.1, h * 0.1); if (on) { c.beginPath(); c.moveTo(w * 0.105, y); c.lineTo(w * 0.125, y + h * 0.04); c.lineTo(w * 0.16, y - h * 0.06); c.stroke(); } };
    tick(h * 0.71, q.a); tick(h * 0.86, q.b); if (q.one) { c.strokeStyle = RED; c.lineWidth = 10; c.beginPath(); c.ellipse(w * 0.45, h * 0.36, w * 0.42, h * 0.09, 0, 0, 7); c.stroke(); } };
  const ledgerPaint = (c, w, h) => { c.fillStyle = "#e8dcbc"; c.fillRect(0, 0, w, h); c.strokeStyle = "#5a2a1a"; c.lineWidth = 16; c.strokeRect(8, 8, w - 16, h - 16); ctr(c);
    c.fillStyle = "#3a1a10"; c.font = font(h, 0.16, true); c.fillText("CORPORATE LEADERS", w / 2, h * 0.3); c.fillText("TRUST", w / 2, h * 0.5); c.font = font(h, 0.11, true); c.fillText("NOV. 18, 1935", w / 2, h * 0.75); };
  const tickerPaint = (c, w, h, q) => { c.fillStyle = "#0e0a1c"; c.fillRect(0, 0, w, h); c.strokeStyle = "#ff4fd8"; c.lineWidth = 16; c.strokeRect(8, 8, w - 16, h - 16); ctr(c);
    c.fillStyle = "#9af0ff"; c.font = font(h, 0.13); c.fillText("FRANK'S HOT PICKS", w / 2, h * 0.17);
    const n = q.n ?? 0; for (let i = 0; i < 4; i++) { const buy = (i + n) % 2 === 0; c.fillStyle = buy ? "#7ee08a" : "#ff6a6a"; c.font = font(h, 0.15); c.fillText(buy ? "BUY!" : "SELL!", w * (0.2 + 0.2 * i), h * 0.5 + (i % 2) * h * 0.2); }
    c.fillStyle = "#ffd25a"; c.font = font(h, 0.09); c.fillText("TRADES TODAY: " + (40 + n * 7), w / 2, h * 0.88); };
  const scorePaint = (c, w, h, q) => { c.fillStyle = "#0c1226"; c.fillRect(0, 0, w, h); c.strokeStyle = "#ffd25a"; c.lineWidth = 18; c.strokeRect(9, 9, w - 18, h - 18); ctr(c);
    c.fillStyle = "#e8eefc"; c.font = font(h, 0.1); c.fillText("FUND SCORES · 2015", w / 2, h * 0.12); c.font = font(h, 0.065); c.fillStyle = "#9aa8c8"; c.fillText("SIMILAR FUNDS · 10 YEARS", w / 2, h * 0.22);
    const k = q.k ?? 0; for (let i = 0; i < 100; i++) { const col = i % 20, row = Math.floor(i / 20), x = w * 0.1 + col * w * 0.042, y = h * 0.36 + row * h * 0.075;
      c.fillStyle = i === 99 ? "#7ee08a" : i < 98 * k ? "#4a5068" : i === 98 ? "#f2c14e" : "#c8d0e8"; c.beginPath(); c.arc(x, y, h * 0.022, 0, 7); c.fill(); }
    c.fillStyle = k > 0.5 ? "#7ee08a" : "#e8eefc"; c.font = font(h, 0.15); c.fillText(k > 0.5 ? "YOU BEAT 98%" : "YOUR FUND: ?", w / 2, h * 0.84); };
  const cardPaint = (c, w, h, q) => { c.fillStyle = q.bg ?? "#f6f1e4"; c.fillRect(0, 0, w, h); c.strokeStyle = q.edge ?? "#8a6a3a"; c.lineWidth = Math.round(h * 0.08); c.strokeRect(0, 0, w, h); ctr(c);
    const t = q.t ?? "", lines = t.split("|"); c.fillStyle = q.col ?? INK; const L = Math.max(...lines.map((x) => x.length)); const fs = Math.min(lines.length > 1 ? 0.3 : 0.42, (1.25 * w / h) / L); c.font = font(h, fs);
    lines.forEach((ln, i) => c.fillText(ln, w / 2, h * (0.5 + (i - (lines.length - 1) / 2) * 0.34))); };

  // a long-boiler cartoon steam locomotive; returns parts to animate
  const loco = (B, x, z, s, col, label) => { const g = B.dyn(B.grp(x, 0, z, 0, s)); const body = B.dyn(B.grp(0, 0, 0, 0, 1, g));
    B.cyl(0.55, 0.55, 2.6, col, 0.2, 1.05, 0, { in: body, rz: Math.PI / 2, seg: 20 }); B.box(1.2, 1.5, 1.2, col, -1.6, 0.6, 0, { in: body }); B.box(1.4, 0.12, 1.4, "#2a2228", -1.6, 2.1, 0, { in: body });
    B.cyl(0.16, 0.24, 0.7, "#2a2228", 1.0, 1.5, 0, { in: body }); B.box(3.6, 0.3, 1.1, "#2a2228", -0.3, 0.45, 0, { in: body }); B.cone(0.5, 0.6, "#c8383a", 1.75, 0.45, 0, { in: body, rz: -Math.PI / 2 });
    if (label) B.plate(1.05, 0.4, B.textTex(label, "#f2d38a", "#3a1a10", 1000, 380), -1.6, 0.95, 0.62, { in: body, d: 0.02 });
    const wheels = []; for (const wx of [-1.6, -0.5, 0.5, 1.3]) for (const sz of [-0.58, 0.58]) wheels.push(B.dyn(B.cyl(0.36, 0.36, 0.12, "#c8383a", wx, 0.36 - 0.06, sz, { in: g, rx: Math.PI / 2, seg: 16 })));
    return { g, body, wheels }; };
  // a tall company chair whose back carries a name card
  const bigChair = (B, x, z, name, col) => { const g = B.dyn(B.grp(x, 0, z, 0, 1)); B.box(0.8, 0.1, 0.7, col, 0, 0.62, 0, { in: g }); for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.box(0.07, 0.62, 0.07, "#3a2418", sx * 0.34, 0, sz * 0.29, { in: g });
    B.box(0.8, 1.2, 0.08, col, 0, 0.72, -0.32, { in: g }); const card = live(B, 0.72, 0.42, 0, 1.55, -0.27, cardPaint, { in: g, frame: "#5a3a24", init: { t: name } }); return { g, card, name }; };

  return {
    cast: {
      stan: { jacket: "#2f4a5e", pants: "#2a2d38", boots: "#2a1a14", hat: "hair", hair: "#6a4a2a", moustache: "#6a4a2a", skin: "#f2c8a0", buttons: GOLD },
      frank: { jacket: "#e8782a", pants: "#6a2a8a", boots: "#f4efe2", hat: "hair", hair: "#1a1414", moustache: "#1a1414", skin: "#d89a6a", buttons: "#ffd25a", build: "stout" },
      aunt: { jacket: "#c25a8a", pants: "#c25a8a", boots: "#4a2e24", hat: "hair", hair: "#dedad2", dress: "#c25a8a", skin: "#f2c8a0", buttons: GOLD },
      groom: { jacket: "#1d1a26", pants: "#1d1a26", boots: "#0e0c12", hat: "hair", hair: "#2a1a14", skin: "#c98a5c", buttons: CREAM },
      uncle: { jacket: "#5a7a4a", pants: "#3a3a40", boots: "#2a1a14", hat: "hair", hair: "#9a9690", moustache: "#9a9690", skin: "#e8b890", build: "stout" },
      conductor: { jacket: NAVY, pants: NAVY, boots: "#1a1414", hat: "cap", cap: NAVY, capColor: NAVY, skin: "#e0a878", buttons: GOLD },
    },
    sets: {
      // the 1935 trust vault: steel walls, the round vault door, a glass cabinet of 30 certificates with a gold padlock, the RULES plaque
      vault: (B) => {
        B.set.room({ style: "vault", w: 9, d: 7, h: 4.2, door: false });
        H.vdoor = B.prop.vaultDoor({ x: -2.9, z: -3.3, r: 1.25 });
        const cab = B.grp(0.5, 0, -2.6, 0, 1); B.box(2.7, 0.85, 0.95, "floor:#5a3a24", 0, 0, 0, { in: cab }); B.box(2.8, 0.08, 1.05, "metal:#c9a44a", 0, 0.85, 0, { in: cab });
        B.box(2.8, 0.08, 1.05, "metal:#c9a44a", 0, 2.85, 0, { in: cab }); for (const sx of [-1.36, 1.36]) B.box(0.08, 2.0, 0.08, "metal:#c9a44a", sx, 0.85, 0.48, { in: cab });
        B.box(2.6, 2.0, 0.04, "#4a3a2a", 0, 0.88, -0.44, { in: cab });
        const gl = new B.THREE.Mesh(new B.THREE.BoxGeometry(2.66, 1.94, 0.9), glassMat(B, "#d8f0ff", 0.18)); gl.position.set(0.5, 1.88, -2.6); B.G.add(gl);
        const names = ["DUPONT", "GENERAL ELECTRIC", "SEARS ROEBUCK", "PROCTER & GAMBLE", "AT&T", "INT'L HARVESTER", "STANDARD OIL N.J.", "WOOLWORTH", "SANTA FE RAILWAY", "UNION PACIFIC", "PENNSYLVANIA R.R.", "N.Y. CENTRAL", "AMERICAN CAN", "AMERICAN TOBACCO", "ALLIED CHEMICAL", "WESTINGHOUSE", "EASTMAN KODAK"];
        H.certs = []; for (let i = 0; i < 30; i++) { const col = i % 6, row = Math.floor(i / 6), nm = names[i] ?? "COMMON STOCK";
          H.certs.push(live(B, 0.38, 0.29, 0.5 - 1.05 + col * 0.42, 1.12 + (4 - row) * 0.35, -2.85, certPaint(nm), { frame: "#3a6a4a" })); }
        H.lock = B.dyn(B.grp(0.5, 1.55, -2.1, 0, 1)); B.box(0.46, 0.4, 0.14, "metal:#e8b83a", 0, 0, 0, { in: H.lock }); B.ball(0.05, INK, 0, 0.2, 0.08, { in: H.lock });
        H.shackle = B.dyn(B.grp(0, 0.4, 0, 0, 1, H.lock)); for (const sx of [-0.15, 0.15]) B.box(0.06, 0.32, 0.06, "metal:#c8ccd2", sx, 0, 0, { in: H.shackle }); B.box(0.36, 0.06, 0.06, "metal:#c8ccd2", 0, 0.3, 0, { in: H.shackle });
        H.rules = live(B, 1.7, 1.25, 3.0, 2.25, -3.43, rulesPaint, { frame: "#c9a44a" });
        B.prop.desk({ x: 3.0, z: -1.6, w: 1.5 }); H.ledger = live(B, 0.75, 0.5, 2.9, 0.85, -1.55, ledgerPaint, { frame: "#5a2a1a", rx: -1.2 });
        H.fly = live(B, 0.42, 0.32, 0, 2, 2, certPaint("COMMON STOCK"), { frame: "#3a6a4a" });
        B.prop.lamp({ kind: "hang", x: 0.5, y: 4.2, z: -1.6, col: "#2f5f3a", cord: 1.0, intensity: 3 }); B.prop.lamp({ kind: "desk", x: 3.5, y: 0.81, z: -1.8 });
        B.prop.rug({ x: 0.5, z: -0.6, w: 3.2, d: 2.0, col: "#7a2a2a" });
        B.lamp(0, 3.2, 2.4, "#ffe8c8", 0.9, 16);
      },
      // Flashy Frank's neon sock-and-stock shop: hot-picks board, a clothesline of the same old socks, phones, flying slips
      frank: (B) => {
        B.set.room({ style: "modern", wall: "wallpaper:#3a2a6a", floor: "tiles:#1a1430:#ff4fd8", w: 8, d: 6, h: 3.6, door: false });
        H.ticker = live(B, 2.6, 1.3, -0.6, 2.1, -2.93, tickerPaint, { frame: "#ff4fd8" });
        B.prop.desk({ x: -0.4, z: -1.2, w: 2.0, col: "#ff4fd8" }); B.prop.phone({ x: -1.0, y: 0.81, z: -1.2 }); B.prop.phone({ x: 0.2, y: 0.81, z: -1.25 });
        for (const sx of [1.4, 3.6]) B.cyl(0.03, 0.03, 2.4, "#c8ccd2", sx, 0, -1.6);
        B.box(2.2, 0.02, 0.02, "#e8e4dc", 2.5, 2.3, -1.6); H.socks = [];
        for (let i = 0; i < 5; i++) { const sg = B.dyn(B.grp(1.7 + i * 0.4, 2.28, -1.6, 0, 1)); const c = ["#e8e4dc", "#c8383a", "#3a7ac8", "#e8e4dc", "#f2c14e"][i];
          B.box(0.12, 0.42, 0.06, c, 0, -0.42, 0, { in: sg }); B.box(0.22, 0.1, 0.06, c, 0.05, -0.47, 0, { in: sg }); H.socks.push(sg); }
        B.prop.sign({ x: 2.5, y: 2.75, z: -1.62, text: "SOCKS", bg: "#ffd25a", fg: INK, w: 1.0, h: 0.32 });
        B.lamp(-1.5, 3, 1, "#ff4fd8", 1.2, 10); B.lamp(2, 3, 1, "#4fd8ff", 1.0, 10);
      },
      // a storm-lit rail yard: two tracks, a long locomotive of the Pennsylvania Railroad, a water tower, telegraph poles
      rail: (B) => {
        B.set.landscape({ kind: "farm", count: 10, clear: 10, seed: 35 });
        for (const z of [-3, 1.2]) { for (const dz of [-0.55, 0.55]) B.box(60, 0.1, 0.1, "metal:#8a8e98", 0, 0.1, z + dz, { cast: false }); for (let x = -30; x < 30; x += 0.9) B.box(0.22, 0.06, 1.6, "#5a3a24", x, 0.04, z, { cast: false }); }
        H.loco = loco(B, 0.5, -3, 1.2, "#3a4a3a", "PENN R.R.");
        const wt = B.grp(-6, 0, -7, 0, 1); for (const [sx, sz] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) B.box(0.12, 3.2, 0.12, "#4a3226", sx, 0, sz, { in: wt }); B.cyl(1.3, 1.3, 1.6, "planks:#7a5232", 0, 3.2, 0, { in: wt }); B.cone(1.4, 0.8, "#4a3226", 0, 4.8, 0, { in: wt });
        for (let i = 0; i < 5; i++) { B.cyl(0.08, 0.1, 5, "#4a3226", -12 + i * 6, 0, -6); B.box(1.2, 0.08, 0.08, "#4a3226", -12 + i * 6, 4.6, -6); }
        B.lamp(0, 6, 4, "#c8d8ff", 0.6, 30);
      },
      // a 2015 night arena: a big scoreboard, a three-step podium, the fund as a block of ice with a padlock, 100 rival fund jars
      arena: (B) => {
        B.set.stage({ floor: "#1a2238", back: "#22305a" });
        H.score = live(B, 4.2, 2.5, 0, 3.9, -6.5, scorePaint, { frame: "#ffd25a" });
        for (const [x, h, c] of [[0, 1.0, "#f2c14e"], [-1.5, 0.6, "#c8ccd2"], [1.5, 0.4, "#c87a3a"]]) B.box(1.4, h, 1.2, c, x, 0, -2.6);
        const ice = new B.THREE.Mesh(new B.THREE.BoxGeometry(1.1, 1.2, 0.9), glassMat(B, ICE, 0.55)); ice.position.set(0, 1.6, -2.6); B.G.add(ice);
        for (let i = 0; i < 6; i++) live(B, 0.28, 0.21, -0.32 + (i % 3) * 0.32, 1.35 + Math.floor(i / 3) * 0.4, -2.75, certPaint("SHARES"), { frame: "#3a6a4a" });
        B.box(0.3, 0.26, 0.1, "metal:#e8b83a", 0, 1.3, -2.12); B.plate(1.0, 0.28, B.textTex("CAN'T BUY", "#1c2a52", "#e8f6ff", 900, 250), 0, 2.32, -2.12, { d: 0.03 });
        H.jars = []; for (let i = 0; i < 40; i++) { const sd = i < 20 ? -1 : 1, j = i % 20, x = sd * (2.6 + (j % 5) * 0.55), z = -4.2 + Math.floor(j / 5) * 0.7;
          const g = B.dyn(B.grp(x, 0, z, 0, 1)); B.cyl(0.17, 0.17, 0.5, ["#5a8ad8", "#d85a5a", "#5ac88a", "#d8a85a"][i % 4], 0, 0, 0, { in: g, seg: 14 }); B.cyl(0.19, 0.19, 0.06, "#e8e4dc", 0, 0.5, 0, { in: g, seg: 14 }); H.jars.push(g); }
        for (const x of [-4, 4]) B.lamp(x, 7, 2, "#ffe8c0", 1.0, 18); B.lamp(0, 6, -1, "#bfe0ff", 1.0, 12);
      },
      // a pink family wedding banquet hall: long dressed table, six chairs, name cards, a cake, garlands, chandeliers
      wedding: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:" + PINK, floor: "floor:#9a6b42", w: 10, d: 8, h: 4, windows: [-3.2, 3.2], door: false });
        B.box(4.6, 0.08, 1.2, "#f6f1e4", 0, 0.74, -1.4); B.box(4.6, 0.7, 0.04, "#f6f1e4", 0, 0.04, -0.82); for (const sx of [-2.1, 2.1]) B.box(0.08, 0.74, 0.08, "#5a3a24", sx, 0, -1.4);
        H.wchairs = []; for (let i = 0; i < 6; i++) { const x = -1.9 + i * 0.76; H.wchairs.push(B.prop.chair({ x, z: -0.3, col: "#f2d38a" })); }
        const cake = B.grp(0.95, 0.78, -1.35, 0, 1); B.cyl(0.32, 0.32, 0.22, CREAM, 0, 0, 0, { in: cake, seg: 20 }); B.cyl(0.22, 0.22, 0.2, CREAM, 0, 0.22, 0, { in: cake, seg: 20 }); B.cyl(0.13, 0.13, 0.18, "#f4b8c8", 0, 0.42, 0, { in: cake, seg: 20 });
        H.wcard = live(B, 0.4, 0.18, 1.9, 0.86, -1.0, cardPaint, { frame: "#c9a44a", init: { t: "NEWCOMER", bg: CREAM, col: "#8a2a4a" } });
        for (let i = 0; i < 5; i++) B.prop.bottle({ x: -1.6 + i * 0.7, y: 0.78, z: -1.6, col: i % 2 ? "#5a2a3a" : "#3a6a3a" });
        B.prop.sign({ x: 0, y: 2.7, z: -3.9, text: "THE FAMILY DINNER", bg: "#f6f1e4", fg: "#8a2a4a", w: 3.2, h: 0.5 });
        for (let i = 0; i < 9; i++) B.ball(0.12, ["#f4b8c8", "#f2d38a", "#c8e0f4"][i % 3], -4 + i, 3.75 - 0.25 * Math.sin((i / 8) * Math.PI), -3.8);
        for (const x of [-2, 2]) B.prop.lamp({ kind: "hang", x, y: 4, z: -1.4, col: "#f2d38a", cord: 1.0, intensity: 2.6 });
        B.lamp(0, 3.2, 2.5, "#ffe8d0", 0.9, 16);
      },
      // burnt-orange mechanism stage: the fund's long table of company chairs, a toy Santa Fe train, a big buyer's jaws, the ice block
      table: (B) => {
        B.set.stage({ floor: "#3a1a0e", back: RUST });
        B.box(7.4, 0.12, 1.0, "floor:#5a3a24", 0, 0.8, -1.9); for (const sx of [-3.5, 3.5]) B.box(0.12, 0.8, 0.9, "#3a2418", sx, 0, -1.9);
        const list = [["SEARS", "#4a6a8a"], ["DUPONT", "#6a4a8a"], ["WOOLWORTH", "#8a2a2a"], ["SANTA FE", "#2a6a5a"], ["UNION PACIFIC", "#8a6a2a"], ["GENERAL ELECTRIC", "#3a5a8a"], ["PROCTER & GAMBLE", "#5a7a3a"]];
        H.chairs = list.map(([nm, col], i) => bigChair(B, -3.0 + i * 1.0, -2.75, nm.length > 10 ? nm.replace(" ", "|") : nm, col));
        H.toy = loco(B, 0, 0.72, 0.18, "#c8383a", ""); H.toy.g.position.set(0, 0.72, -2.75);
        H.jaw = B.dyn(B.grp(0, 6, -2.75, 0, 1)); B.box(1.5, 0.5, 1.2, "#1d1a26", 0, 0, 0, { in: H.jaw }); for (let i = 0; i < 5; i++) B.cone(0.1, 0.25, CREAM, -0.6 + i * 0.3, -0.37, 0.5, { in: H.jaw, rx: Math.PI });
        B.plate(1.3, 0.34, B.textTex("BIGGER BUYER", RED, CREAM, 900, 240), 0, 0.05, 0.62, { in: H.jaw, d: 0.02 });
        H.fund = B.dyn(B.grp(0, 0, 0, 0, 1)); B.prop.pedestal({ x: 0, z: 0.4, r: 0.75, h: 0.5, col: "#e8dcc8", in: H.fund });
        const ice = new B.THREE.Mesh(new B.THREE.BoxGeometry(1.0, 1.1, 0.8), glassMat(B, ICE, 0.55)); ice.position.set(0, 1.05, 0.4); H.fund.add(ice);
        for (let i = 0; i < 4; i++) live(B, 0.28, 0.21, -0.16 + (i % 2) * 0.32, 0.85 + Math.floor(i / 2) * 0.38, 0.25, certPaint("SHARES"), { frame: "#3a6a4a", in: H.fund });
        B.box(0.28, 0.24, 0.1, "metal:#e8b83a", 0, 0.8, 0.84, { in: H.fund }); B.plate(1.0, 0.26, B.textTex("YOUR FUND", NAVY, "#e8f6ff", 900, 240), 0, 1.75, 0.84, { d: 0.03, in: H.fund });
        H.bigCert = live(B, 1.5, 0.95, 0, 6, 1.2, certPaint("BERKSHIRE HATHAWAY"), { frame: "#3a6a4a" });
        for (let i = 0; i < 26; i++) B.ball(0.04, "#ffd8b0", -12 + E.hash(i) * 24, 4 + E.hash(i + 9) * 10, -12 - E.hash(i + 4) * 1.5, { cast: false });
        B.lamp(0, 7, 5, "#ffe0c8", 1.0, 24);
      },
    },
    shots: (() => {
      const tStocks0 = W(0, "stocks"), tBeat0 = W(0, "beat"), tRivals = W(0, "rivals."),
        tNew1 = W(1, "New"), tThirtyFive = W(1, "thirty-five:"), tYou1 = W(1, "you"), tThirty = W(1, "thirty"), tCompanies = W(1, "companies,"), tEqual = W(1, "equal"), tEach = W(1, "each."),
        tNever = W(2, "Never"), tNew2 = W(2, "new."), tSell = W(2, "Sell"), tDividends = W(2, "dividends"), tStop = W(2, "stop"), tOr = W(2, "or"), tFails = W(2, "fails."),
        tNext = W(3, "Next"), tFrank = W(3, "Frank"), tStocks3 = W(3, "stocks"), tSocks = W(3, "socks."),
        tThe4 = W(4, "The"), tBust = W(4, "bust"), tDrops = W(4, "drops"), tOff = W(4, "off."),
        tIn5 = W(5, "In"), tFifteen = W(5, "fifteen,"), tBeat5 = W(5, "beat"), tNinety = W(5, "ninety-eight"), tOver5 = W(5, "over"), tYears5 = W(5, "years."),
        tSo6 = W(6, "So"), tFrozen = W(6, "frozen"), tWin = W(6, "win?"),
        tYou7 = W(7, "You"), tFamily = W(7, "family"), tWhoever = W(7, "whoever"), tMarries = W(7, "marries"), tChair7 = W(7, "chair."),
        tWhen = W(8, "When"), tBought = W(8, "bought,"), tThe8 = W(8, "the"), tBuyer8 = W(8, "buyer"), tChair8 = W(8, "chair."),
        tWool = W(9, "Woolworth's"), tFoot = W(9, "Foot"),
        tWinners = W(10, "Winners"), tNever10 = W(10, "never"), tEarly = W(10, "early."),
        tAnd11 = W(11, "And"), tSanta = W(11, "Santa"), tSwallowed = W(11, "swallowed"), tBuyer11 = W(11, "buyer."),
        tSo12 = W(12, "So"), tNow12 = W(12, "now"), tOwns = W(12, "owns"), tBerk = W(12, "Berkshire"), tHath = W(12, "Hathaway."),
        tCould = W(13, "Could");

      const vault = (o = {}) => { H.fly.p.visible = !!o.fly; H.shackle.position.y = 0.4 + (o.open ?? 0) * 0.22; H.rules.draw(o.rules ?? {});
        const shown = o.shown ?? 30; H.certs.forEach((c, i) => { c.p.visible = i < shown && !(o.gone ?? []).includes(i); }); };
      const chairs = (o = {}) => { H.chairs.forEach((ch, i) => { ch.card.draw({ t: (o.names ?? {})[i] ?? ch.name, bg: (o.hot ?? []).includes(i) ? "#f2d38a" : undefined });
        const gr = (o.grow ?? {})[i] ?? 1; ch.g.scale.set(gr, gr, gr); }); H.bigCert.p.visible = false; H.jaw.visible = !!o.jaw; H.toy.g.visible = o.toy !== false; H.fund.visible = o.fund !== false; };
      const TA = K.backdrop("#22305a", { hemi: 1.2 }), TT = K.backdrop(RUST, { hemi: 1.3 });
      const PEN = 10, SANTA = 3, WOOL = 2;

      return [
        // 0 · frame 0: the camera chases a flying certificate into the glass cabinet; the gold padlock snaps shut; hook title
        { set: "vault", f: 0, light: "lamp", cam: CAM.keys([[0, { p: [0.2, 2.3, 3.6], t: [0.3, 1.9, -0.5], fov: 46 }], [1, { p: [0.5, 1.95, 1.5], t: [0.5, 1.8, -2.6], fov: 44 }]]),
          act: (S, u, f) => { const k = E.easeIn(E.prog(f, 0, 30)); vault({ fly: k < 1, shown: k < 1 ? 29 : 30, open: f < 36 ? 1 : 0 });
            H.fly.p.position.set(0.3 + 0.45 * k, 1.35 + 1.0 * k + 0.06 * Math.sin(f * 0.3), 2.4 - 5.25 * k); H.fly.p.rotation.z = 0.5 * (1 - k) * Math.sin(f * 0.25); H.fly.p.rotation.y = 0.4 * (1 - k);
            S.sfx("whoosh", 1); S.kick(36, 0.08); S.pop("impact", 36, 22, { x: 0.85, y: 1.2, z: -2.0, w: 0.6, h: 0.24, text: "CLICK!" });
            S.pop("label", 0, 62, { x: 0.5, y: 2.6 - 0.1 * u, z: -1.9, w: 1.35, h: 0.32, text: "FORBIDDEN TO BUY", bg: RED, col: CREAM, hold: true }); } },
        // 1 · beat almost all its rivals.: whip to the 2015 arena (flash-forward): the ice-block fund on top of the podium, rival jars topple
        { set: "arena", word: [0, "beat"], trans: "whip", dir: 1, light: TA, cam: CAM.fit([0, 1.5, -2.8], { w: 4.6, a0: -12, a1: 6, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.score.draw({ k: 0 }); const k = E.prog(f, tBeat0 + 6, tRivals + 20); H.jars.forEach((j, i) => { const kk = E.ss(E.clamp((k - (i % 20) * 0.03) * 2.5, 0, 1)); j.rotation.z = (i < 20 ? -1 : 1) * 1.45 * kk; });
            S.pop("glow", tBeat0 + 4, 40, { x: 0, y: 1.6, z: -2.5, w: 1.6, h: 1.6, hold: true }); S.pop("stars", tRivals, 24, { x: 0, y: 2.6, z: -2.4, w: 1.4, h: 0.6 }); } },
        // 2 · New York, 1935: dissolve into the vault, wide; Stan carries the ledger past the cabinet
        { set: "vault", word: [1, "New"], lead: 3, trans: "dissolve", light: "lamp", cam: CAM.fit([0.4, 1.7, -2.0], { w: 5.6, a0: -16, a1: -6, elev: 8, push: 0.06 }),
          act: (S, u, f) => { vault({ shown: 0 }); S.actor("stan", { x: -1.2 + u * 0.9, z: -1.2, mode: "stroll", phase: f * 0.05, expr: "smile", prop: "paper", look: 0.4 });
            S.pop("label", tThirtyFive - 8, 60, { x: 0.4, y: 3.5, z: -2.4, w: 2.4, h: 0.48, text: "NEW YORK · 1935", bg: GOLD, col: INK, hold: true }); } },
        // 3 · you get thirty giant companies: Stan faces us, certificates pop into the cabinet behind him one by one
        { set: "vault", word: [1, "you"], lead: 2, light: "lamp", cam: CAM.fit([0.45, 1.55, -1.8], { w: 3.0, a0: 10, a1: 4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const n = Math.floor(30 * E.prog(f, tThirty - 4, tEqual - 2)); vault({ shown: n });
            S.actor("stan", { x: 1.45, z: -1.3, expr: "grin", prop: "point", look: -0.6 });
            S.pop("label", tYou1 + 2, 50, { x: 1.05, y: 2.3, z: -1.2, w: 1.2, h: 0.3, text: "STAN (YOU)", bg: NAVY, col: CREAM, hold: true });
            S.pop("label", tCompanies - 2, 30, { x: 0.5, y: 3.15, z: -2.2, w: 1.6, h: 0.36, text: "30 GIANTS", bg: GREEN, col: CREAM, hold: true }); } },
        // 4 · equal shares each.: insert on the grid of certificates, every one 100 SHARES
        { set: "vault", word: [1, "equal"], lead: 2, light: "lamp", steady: true, coc: 11, cam: CAM.fit([0.5, 1.85, -2.8], { w: 2.3, a0: 6, a1: -4, elev: 0, push: 0.1 }),
          act: (S, u, f) => { vault({}); S.pop("label", tEqual + 2, 40, { x: 0.5, y: 2.6, z: -2.0, w: 1.4, h: 0.34, text: "EQUAL SHARES", bg: GOLD, col: INK, hold: true });
            S.pop("sparks", tEach, 18, { x: 0.5, y: 1.9, z: -2.1, w: 2.4, h: 1.4 }); } },
        // 5 · Never buy anything new.: the padlock up close, the RULES plaque behind; rule 1 circled; the lock rattles
        { set: "vault", word: [2, "Never"], lead: 2, light: "lamp", coc: 10, cam: CAM.fit([0.5, 1.7, -2.1], { w: 1.4, a0: -8, a1: 0, elev: 2, push: 0.12 }),
          act: (S, u, f) => { vault({ rules: { one: true } }); H.lock.rotation.z = 0.12 * Math.sin((f - tNever) * 0.9) * Math.max(0, 1 - (f - tNever) / 14);
            S.kick(tNever + 1, 0.06); S.pop("impact", tNew2, 20, { x: 0.95, y: 2.05, z: -1.95, w: 0.9, h: 0.32, text: "NO!" }); } },
        // 6 · Sell only if: Stan at the RULES plaque, pointing
        { set: "vault", word: [2, "Sell"], lead: 2, light: "lamp", cam: CAM.fit([2.7, 1.75, -2.2], { w: 2.9, a0: -14, a1: -6, elev: 4, push: 0.08 }),
          act: (S, u, f) => { vault({ rules: { a: f >= tStop } }); S.actor("stan", { x: 2.0, z: -1.5, expr: "stern", prop: "point", look: 0.7 }); } },
        // 7 · or the company fails.: insert on the plaque, the second box ticks; a red FAILED stamp
        { set: "vault", word: [2, "or"], lead: 2, light: "lamp", steady: true, coc: 11, cam: CAM.fit([3.0, 2.2, -3.4], { w: 2.15, a0: 4, a1: -2, elev: 0, push: 0.1 }),
          act: (S, u, f) => { vault({ rules: { a: true, b: f >= tFails } }); S.pop("ring", tFails, 22, { x: 2.42, y: 1.8, z: -3.3, w: 0.32, h: 0.32 }); } },
        // 8 · Next door, Flashy Frank: whip to his neon shop; the hot-picks board flips BUY/SELL; Frank yells
        { set: "frank", word: [3, "Next"], trans: "whip", dir: 1, light: "neon", cam: CAM.fit([-0.3, 1.5, -1.4], { w: 3.4, a0: -14, a1: -6, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.ticker.draw({ n: Math.floor((f - S.a) / 6) }); S.actor("frank", { x: -0.3, z: -0.6, expr: "laugh", prop: (Math.floor(f / 8) % 2) ? "point" : "up", look: 0.2 });
            S.say("Buy! Sell! Buy!", tFrank + 2, 34, { x: -0.9, y: 2.45, z: -0.5, w: 1.4, h: 0.42, tail: "right" });
            for (let i = 0; i < 4; i++) S.pop("paper", tFrank + i * 7, 22, { x: 0.3 + 0.2 * i, y: 1.6 + 0.15 * i, z: -0.4, w: 0.3, h: 0.3, sfx: i === 0 }); } },
        // 9 · swaps stocks more often than socks.: the clothesline of the same old socks; stink puff on "socks."
        { set: "frank", word: [3, "stocks"], lead: 2, light: "neon", coc: 9, cam: CAM.fit([2.2, 1.6, -1.3], { w: 2.6, a0: 10, a1: 4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.ticker.draw({ n: 9 }); H.socks.forEach((s, i) => { s.rotation.z = 0.15 * Math.sin(f * 0.15 + i); });
            S.actor("frank", { x: 1.5, z: -0.7, expr: f >= tSocks ? "nervous" : "grin", prop: "hold", look: 0.5 });
            S.pop("smoke", tSocks, 30, { x: 2.5, y: 1.9, z: -1.4, w: 1.2, h: 0.8, col: "#8ad86a" }); S.pop("label", tSocks + 2, 24, { x: 2.5, y: 2.95, z: -1.5, w: 1.6, h: 0.32, text: "SAME SOCKS", bg: GREEN, col: CREAM, hold: true }); } },
        // 10 · The Pennsylvania Railroad: whip to the storm rail yard, the locomotive puffing, the conductor proud
        { set: "rail", word: [4, "The"], trans: "whip", dir: -1, light: "storm", cam: CAM.fit([0.2, 1.4, -3], { w: 6.5, a0: 20, a1: 12, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.loco.wheels.forEach((w) => (w.rotation.y = f * 0.1)); S.actor("conductor", { x: -1.3, z: -0.4, expr: "grin", prop: "point", look: 0.5 });
            for (let t = S.a; t < S.a + 50; t += 12) S.pop("smoke", t, 30, { x: 1.7, y: 2.6, z: -3, w: 1.0, h: 1.0, sfx: false }); } },
        // 11 · goes bust: smash — wheels fly, the boiler slumps; BANKRUPT
        { set: "rail", word: [4, "bust"], lead: 2, trans: "smash", light: "storm", cam: CAM.fit([0.2, 1.1, -3], { w: 5.0, a0: 6, a1: 2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tBust, tBust + 12)); H.loco.body.rotation.z = -0.22 * k; H.loco.body.position.y = -0.25 * k;
            H.loco.wheels.forEach((w, i) => { w.position.x += (i % 2 ? 1 : -1) * 0.6 * k * (1 + i * 0.1); w.rotation.x = Math.PI / 2 + 0.8 * k * (i % 2 ? 1 : -1); });
            S.actor("conductor", { x: -1.3, z: -0.4, expr: "shock", prop: "fists", look: 0.6 });
            S.kick(tBust + 2, 0.12); S.pop("impact", tBust + 2, 24, { x: 0.3, y: 2.6, z: -2.4, w: 1.6, h: 0.5, text: "BANKRUPT" }); S.pop("puff", tBust + 2, 20, { x: 0.3, y: 0.6, z: -2.4, w: 2.4, h: 1.0 }); } },
        // 12 · and drops off.: back in the vault, the PENNSYLVANIA certificate puffs out of the cabinet
        { set: "vault", word: [4, "drops"], lead: 2, light: "lamp", steady: true, coc: 10, cam: CAM.fit([0.5, 1.85, -2.8], { w: 2.3, a0: -6, a1: 2, elev: 0, push: 0.1 }),
          act: (S, u, f) => { const gone = f >= tOff ? [PEN] : []; vault({ gone }); const c = H.certs[PEN].p; if (f < tOff) c.position.y += 0.4 * E.easeIn(E.prog(f, tDrops, tOff));
            S.pop("puff", tOff, 20, { x: c.position.x, y: c.position.y + 0.4, z: -2.7, w: 0.6, h: 0.6 }); } },
        // 13 · In 2015: flash (time jump) to the night arena, the scoreboard lights up
        { set: "arena", word: [5, "In"], lead: 2, trans: "flash", light: TA, cam: CAM.fit([0, 2.8, -4.8], { w: 6.4, a0: -6, a1: 4, e0: 4, e1: 10, push: 0.06 }),
          act: (S, u, f) => { H.score.draw({ k: E.prog(f, tFifteen + 10, tBeat5 + 30) * 0.4 }); S.pop("label", tFifteen - 4, 50, { x: 0, y: 5.6, z: -6.0, w: 2.0, h: 0.6, text: "2015", bg: GOLD, col: INK, hold: true }); } },
        // 14 · your fund beat 98% of its peers: the scoreboard fills grey, YOU BEAT 98%; the ice block glows
        { set: "arena", word: [5, "beat"], lead: 2, light: TA, steady: true, coc: 9, cam: CAM.fit([0, 3.4, -6.4], { w: 4.7, a0: 4, a1: -2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.score.draw({ k: E.prog(f, tBeat5 - 4, tNinety + 14) }); S.pop("sparks", tNinety + 14, 22, { x: 0, y: 3.0, z: -6.3, w: 3.6, h: 1.2 }); } },
        // 15 · over ten years.: Frank in the arena, open-mouthed beside the toppled rival jars
        { set: "arena", word: [5, "over"], lead: 2, light: TA, cam: CAM.fit([-2.6, 1.3, -2.4], { w: 3.2, a0: -18, a1: -10, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.score.draw({ k: 1 }); H.jars.forEach((j, i) => (j.rotation.z = (i < 20 ? -1 : 1) * 1.45));
            S.actor("frank", { x: -2.4, z: -1.6, expr: "shock", prop: "fists", look: 0.6 }); S.pop("sweat", tYears5, 24, { x: -2.15, y: 1.95, z: -1.5, w: 0.3, h: 0.3 }); } },
        // 16 · So how does a frozen fund win?: Stan beside the ice block on the podium, scratching his chin; question marks
        { set: "arena", word: [6, "So"], lead: 2, light: TA, cam: CAM.fit([0.5, 1.6, -2.4], { w: 2.9, a0: 14, a1: 8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.score.draw({ k: 1 }); H.jars.forEach((j, i) => (j.rotation.z = (i < 20 ? -1 : 1) * 1.45));
            S.actor("stan", { x: 1.3, z: -1.7, expr: "nervous", prop: "chin", look: -0.6 }); S.pop("question", tFrozen, 26, { x: 1.6, y: 2.2, z: -1.6, w: 0.4, h: 0.5 }); S.pop("question", tWin, 22, { x: 0.9, y: 2.4, z: -1.6, w: 0.4, h: 0.5 }); } },
        // 17 · You see, it's like a family dinner: whip to the pink banquet hall, Aunt Rose and Uncle at the table
        { set: "wedding", word: [7, "You"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([-0.4, 1.3, -0.6], { w: 3.4, a0: -10, a1: -2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { S.actor("aunt", { x: -1.14, z: -0.3, mode: "sit", expr: "laugh", look: 0.3 }); S.actor("uncle", { x: -0.38, z: -0.3, mode: "sit", expr: "grin", look: -0.3 });
            S.pop("label", tFamily, 40, { x: -0.4, y: 2.45, z: -0.6, w: 1.8, h: 0.36, text: "FAMILY DINNER", bg: "#8a2a4a", col: CREAM, hold: true }); } },
        // 18 · whoever marries in gets a chair.: the groom strolls in and sits; Aunt Rose waves him in
        { set: "wedding", word: [7, "whoever"], lead: 2, light: "golden", cam: CAM.fit([1.0, 1.3, -0.5], { w: 3.0, a0: 12, a1: 6, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tWhoever, tChair7)); S.actor("aunt", { x: 0.38, z: -0.3, mode: "sit", expr: "smile", prop: "wave", wave: (f * 0.15) % 1, look: 0.5 });
            if (k < 1) S.actor("groom", { x: 2.6 - 1.46 * k, z: 0.4 - 0.7 * k, mode: "stroll", phase: f * 0.06, expr: "grin", look: -0.4 });
            else S.actor("groom", { x: 1.14, z: -0.3, mode: "sit", expr: "smile", look: -0.2 });
            S.say("Pull up a chair!", tMarries - 4, 34, { x: 0.5, y: 2.1, z: -0.2, w: 1.4, h: 0.42, tail: "right" }); S.pop("heart", tChair7, 24, { x: 1.14, y: 1.85, z: -0.2, w: 0.4, h: 0.4 }); } },
        // 19 · When a company you own gets bought: push through the name card into the burnt-orange stage — the fund's table of chairs
        { set: "table", word: [8, "When"], trans: "zoom", light: TT, cam: CAM.keys([[0, { p: [0, 2.6, 5.4], t: [0, 1.4, -2.6], fov: 46 }], [1, { p: [0, 2.4, 4.0], t: [0, 1.4, -2.7], fov: 46 }]]),
          act: (S, u, f) => { chairs({ toy: false }); S.pop("label", tWhen + 6, 40, { x: 0, y: 3.3, z: -2.6, w: 2.4, h: 0.42, text: "YOUR FUND'S TABLE", bg: GOLD, col: INK, hold: true }); } },
        // 20 · the buyer takes its chair.: the DUPONT chair's card flips to THE BUYER, a glow; Stan points
        { set: "table", word: [8, "the"], lead: 2, light: TT, cam: CAM.fit([-1.4, 1.4, -2.3], { w: 3.0, a0: -14, a1: -8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { chairs({ fund: false, toy: false, names: f >= tBuyer8 + 2 ? { 1: "THE|BUYER" } : {}, hot: f >= tBuyer8 + 2 ? [1] : [] });
            S.actor("stan", { x: -0.55, z: -1.5, expr: "grin", prop: "point", look: -0.6 }); S.pop("puff", tBuyer8, 16, { x: -2.0, y: 1.55, z: -2.5, w: 0.8, h: 0.6 }); } },
        // 21 · Woolworth's chair is now Foot Locker's.: insert on the WOOLWORTH card; it flips to FOOT LOCKER on "Foot"
        { set: "table", word: [9, "Woolworth's"], lead: 2, light: TT, steady: true, coc: 11, cam: CAM.fit([-1.0, 1.45, -2.7], { w: 1.9, a0: 6, a1: -2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { chairs({ fund: false, toy: false, names: f >= tFoot ? { [WOOL]: "FOOT|LOCKER" } : {}, hot: f >= tFoot ? [WOOL] : [] }); S.pop("sparks", tFoot, 20, { x: -1.0, y: 1.6, z: -2.6, w: 1.0, h: 0.6 }); } },
        // 22 · Winners are never sold early.: the winners' chairs grow tall, green arrows rise; nobody sells
        { set: "table", word: [10, "Winners"], lead: 2, light: TT, cam: CAM.fit([0, 1.6, -2.7], { w: 5.2, a0: 8, a1: 2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tWinners, tEarly)); chairs({ toy: false, names: { [WOOL]: "FOOT|LOCKER" }, grow: { 4: 1 + 0.45 * k, 5: 1 + 0.3 * k, 6: 1 + 0.35 * k } });
            for (const [i, x] of [[4, 1.0], [5, 2.0], [6, 3.0]]) S.pop("arrow", tWinners + (i - 4) * 5, 34, { x, y: 2.9, z: -2.5, w: 0.3, h: 0.7, dir: "up", hold: true });
            S.pop("label", tNever10, 30, { x: 1.3, y: 3.6, z: -2.4, w: 1.6, h: 0.34, text: "NEVER SOLD", bg: GREEN, col: CREAM, hold: true }); } },
        // 23 · And your old Santa Fe railroad: dissolve to the SANTA FE chair, a little red toy train puffing on its seat (twist: music stops)
        { set: "table", word: [11, "And"], lead: 2, trans: "dissolve", light: TT, coc: 10, cam: CAM.fit([0, 1.2, -2.75], { w: 1.9, a0: -10, a1: -4, elev: 8, push: 0.1 }),
          act: (S, u, f) => { chairs({ fund: false, names: { [WOOL]: "FOOT|LOCKER" } }); H.toy.wheels.forEach((w) => (w.rotation.y = f * 0.2));
            for (let t = S.a; t < S.a + 60; t += 14) S.pop("smoke", t, 26, { x: 0.18, y: 1.1, z: -2.75, w: 0.3, h: 0.3, sfx: false }); } },
        // 24 · was finally swallowed by a bigger buyer.: the BIGGER BUYER's jaws drop and gulp the train
        { set: "table", word: [11, "swallowed"], lead: 2, light: "danger", cam: CAM.fit([0, 1.5, -2.7], { w: 2.6, a0: 6, a1: 2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const k = E.easeIn(E.prog(f, tSwallowed - 2, tSwallowed + 10)); const gulp = f >= tSwallowed + 10; chairs({ fund: false, jaw: true, toy: !gulp, names: { [WOOL]: "FOOT|LOCKER" } });
            H.jaw.position.y = gulp ? 0.95 + 0.12 * E.easeOut(E.prog(f, tSwallowed + 10, tSwallowed + 22)) : 6 - 5.05 * k; H.jaw.scale.y = gulp ? 1 + 0.15 * Math.sin((f - tSwallowed) * 0.8) * Math.max(0, 1 - (f - tSwallowed - 10) / 16) : 1;
            S.kick(tSwallowed + 10, 0.1); S.pop("impact", tSwallowed + 10, 24, { x: 0.7, y: 2.2, z: -2.4, w: 1.2, h: 0.42, text: "GULP!" }); } },
        // 25 · So the fund that can't buy stocks: wide, the locked ice block on its pedestal before the table; the jaws sit on the Santa Fe chair
        { set: "table", word: [12, "So"], lead: 2, light: TT, cam: CAM.fit([0, 1.4, -0.6], { w: 4.2, a0: -10, a1: -4, elev: 8, push: 0.08 }),
          act: (S, u, f) => { chairs({ jaw: true, toy: false, names: { [WOOL]: "FOOT|LOCKER" } }); H.jaw.position.y = 1.07;
            S.actor("stan", { x: -1.4, z: 0.6, expr: "neutral", prop: "point", look: 0.5 }); S.pop("label", tSo12 + 10, 40, { x: 0, y: 2.25, z: 0.6, w: 1.4, h: 0.32, text: "LOCKED", bg: RED, col: CREAM, hold: true }); } },
        // 26 · now owns Berkshire Hathaway.: the Santa Fe card flips to BERKSHIRE HATHAWAY; a giant certificate slams onto the ice block on "Hathaway."
        { set: "table", word: [12, "now"], lead: 2, light: TT, cam: CAM.fit([0, 1.75, -0.8], { w: 3.2, a0: 6, a1: 2, e0: 10, e1: 6, push: 0.12 }),
          act: (S, u, f) => { const hit = tHath + 2; chairs({ jaw: false, toy: false, names: { [WOOL]: "FOOT|LOCKER", [SANTA]: f >= tBerk ? "BERKSHIRE|HATHAWAY" : "SANTA FE" }, hot: f >= tBerk ? [SANTA] : [] });
            H.bigCert.p.visible = true; const k = E.easeIn(E.prog(f, hit - 9, hit)); H.bigCert.p.position.set(0, f < hit ? 4.4 - 2.3 * k : 2.1 + 0.06 * E.easeOut(E.prog(f, hit, hit + 6)) * Math.max(0, 1 - (f - hit) / 12), f < hit ? 0.7 - 0.3 * k : 0.4);
            H.bigCert.p.rotation.z = f < hit ? 0.3 * (1 - k) : 0; S.actor("stan", { x: -1.25, z: 0.9, expr: f >= hit ? "laugh" : "shock", prop: f >= hit ? "up" : "fists", look: 0.5 });
            S.kick(hit, 0.14); S.pop("impact", hit, 26, { x: 0.45, y: 2.95, z: 0.9, w: 1.2, h: 0.44, text: "OWNED!" }); S.pop("puff", hit, 18, { x: 0, y: 1.65, z: 0.6, w: 1.8, h: 0.7 }); } },
        // 27 · follow/question shot: the calm golden vault, Stan faces camera and points up at the card
        { set: "vault", word: [13, "Could"], light: "golden", steady: true, cam: CAM.fit([-2.6, 2.0, -1.1], { w: 2.4, a0: -4, a1: -6, elev: 2, push: 0.03 }),
          act: (S, u, f) => { vault({}); S.actor("stan", { x: -2.6, z: -1.1, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
