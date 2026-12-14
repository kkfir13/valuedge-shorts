// "Every Press in Town" — Thales of Miletus and the olive presses (Aristotle, Politics I.11).
// Documented (Aristotle, Politics I.11 in the Ellis and Rackham translations; Internet Encyclopedia of Philosophy, "Thales";
// Linda Hall Library; Euronext on options history): Thales was taunted for his poverty as if philosophy were useless; from
// the stars he foresaw a big olive crop while it was still winter; he paid small deposits on all the olive presses in Miletus
// and Chios, hired cheap because nobody bid against him; at harvest everyone wanted presses at once, he let them out on his
// own terms and made a large sum; Aristotle: philosophers can easily be rich if they choose, and the scheme is a monopoly.
// Invented for illustration: Nikos the neighbour, the press keeper, farmers, the wedding hall and couples, every sign and prop.
// Worlds: a white-columned Miletus agora by the sea (golden, later sunset); a hillside olive grove under winter stars that
// swells in a dream and is loaded at harvest; a stone olive-press house with a millstone and amphorae; the Miletus harbour
// with a ship flying CHIOS; a pink wedding hall (analogy); a teal metaphor stage with a giant golden key and a ball-and-chain.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a32", TEAL = "#2a6a6a", OLIVE = "#4a2a4a",
    MARBLE = "plaster:#f2ead8", SEA = "#3f8fc0", PINK = "#e8a8bc";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;
  const pricePaint = (c, w, h, q) => { c.fillStyle = "#e8d6b0"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#5a3a24"; c.font = font(h, 0.2, true); c.fillText("PRESS RENT", w / 2, h * 0.2);
    c.fillStyle = q.hot ? RED : INK; c.font = font(h, 0.46); c.fillText(String(q.n ?? 1), w * 0.42, h * 0.62);
    c.drawImage(coinImg, w * 0.64, h * 0.42, h * 0.38, h * 0.38); };
  const coinImg = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 128; const c = cv.getContext("2d"); c.fillStyle = "#e8b830"; c.beginPath(); c.arc(64, 64, 58, 0, 7); c.fill();
    c.strokeStyle = "#8a6010"; c.lineWidth = 8; c.stroke(); c.fillStyle = "#8a6010"; ctr(c); c.font = "bold 64px Georgia, serif"; c.fillText("Ω", 64, 68); return cv; })();
  const calPaint = (c, w, h) => { c.fillStyle = "#fff6f0"; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, h * 0.24); ctr(c); c.fillStyle = CREAM; c.font = font(h, 0.13); c.fillText("ENGAGEMENT", w / 2, h * 0.12);
    c.fillStyle = INK; c.font = font(h, 0.12, true); c.fillText("SEASON", w / 2, h * 0.36);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) { const x = w * (0.1 + k * 0.14), y = h * (0.52 + r * 0.15); c.fillStyle = "#d8c8c0"; c.fillRect(x, y, w * 0.1, h * 0.1); c.fillStyle = RED; c.font = font(h, 0.08); c.fillText("♥", x + w * 0.05, y + h * 0.05); } };

  // key ring: torus + n keys (visible count animates)
  const keyRing = (B, s = 1) => { const g = B.dyn(B.grp(0, 0, 0, 0, s)); const tm = new B.THREE.Mesh(new B.THREE.TorusGeometry(0.09, 0.015, 8, 24), new B.THREE.MeshToonMaterial({ color: "#c9a44a" })); g.add(tm);
    g.keys = []; for (let i = 0; i < 7; i++) { const k = B.dyn(B.grp(0, 0, 0, 0, 1)); g.add(k); const a = -1.2 + i * 0.4; k.position.set(Math.sin(a) * 0.09, -Math.cos(a) * 0.09, 0); k.rotation.z = a;
      B.box(0.018, 0.16, 0.012, i % 2 ? "#b8862a" : "#d8a83a", 0, -0.16, 0, { in: k }); B.box(0.05, 0.025, 0.012, i % 2 ? "#b8862a" : "#d8a83a", 0.02, -0.16, 0, { in: k }); B.cyl(0.03, 0.03, 0.012, "#d8a83a", 0, -0.03, 0, { in: k, rx: Math.PI / 2 }); g.keys.push(k); }
    g.show = (n) => g.keys.forEach((k, i) => (k.visible = i < n)); return g; };
  const amphora = (B, x, z, s = 1, col = "#b8643a") => { const g = B.grp(x, 0, z, 0, s); B.ball(0.32, col, 0, 0.5, 0, { in: g, sy: 1.4, seg: 16 }); B.cyl(0.1, 0.14, 0.3, col, 0, 0.88, 0, { in: g }); B.cyl(0.16, 0.12, 0.06, col, 0, 1.15, 0, { in: g });
    B.cyl(0.08, 0.14, 0.14, col, 0, 0, 0, { in: g }); return g; };

  return {
    cast: {
      thales: { jacket: "#f2ead8", pants: "#e6d8bc", boots: "#7a4a2a", hat: "hair", hair: "#3a2a1e", skin: "#e8b88a", moustache: "#3a2a1e", buttons: "#c9a44a" },
      nikos: { jacket: "#3f7fa8", pants: "#2f4a6a", boots: "#5a3a24", hat: "hair", hair: "#1a1a1a", skin: "#e2a878", moustache: "#1a1a1a", build: "stout" },
      neighbor: { jacket: "#c25a3a", pants: "#7a3a2a", boots: "#5a3a24", hat: "hair", hair: "#9a9a9a", skin: "#eac09a" },
      keeper: { jacket: "#8a6a3a", pants: "#5a4a2a", boots: "#3a2418", hat: "cap", cap: "#6a4a2a", capColor: "#6a4a2a", skin: "#d89a6a", moustache: "#5a3a24", build: "stout" },
      farmer: { jacket: "#7a8a3a", pants: "#5a4a2a", boots: "#3a2418", hat: "cap", cap: "#d8b060", capColor: "#d8b060", skin: "#d8a070" },
      farmer2: { jacket: "#b8783a", pants: "#4a3a2a", boots: "#3a2418", hat: "hair", hair: "#5a3a1e", skin: "#c88a5a", moustache: "#5a3a1e" },
      aristotle: { jacket: "#5a3a7a", pants: "#3a2a4a", boots: "#3a2418", hat: "hair", hair: "#e2e2e2", skin: "#eac09a", moustache: "#e2e2e2", build: "stout", buttons: GOLD },
      bride: { jacket: "#ffffff", pants: "#ffffff", boots: "#e8e0d8", hat: "hair", hair: "#7a4a2a", dress: "#ffffff", skin: "#f2c8a4" },
      groom: { jacket: "#2a2a3a", pants: "#2a2a3a", boots: "#1a1a20", hat: "hair", hair: "#2a1a12", skin: "#d8a478", buttons: "#d8d8e0" },
    },
    sets: {
      // white-columned agora of Miletus by the sea
      agora: (B) => {
        B.ground("sand:#e6d2a8", 300, 300);
        const sea = new B.THREE.Mesh(new B.THREE.PlaneGeometry(400, 160), B.mat("water")); sea.rotation.x = -Math.PI / 2; sea.position.set(0, 0.02, -95); B.G.add(sea);
        B.box(12, 0.3, 4, MARBLE, 0, 0, -5);
        for (let i = 0; i < 8; i++) { const x = -5.25 + i * 1.5; B.cyl(0.24, 0.28, 3.6, "plaster:#f4ecdc", x, 0.3, -4.2, { seg: 16 }); B.box(0.6, 0.16, 0.6, "#e8dcc4", x, 3.9, -4.2); }
        B.box(12.4, 0.7, 1.2, MARBLE, 0, 4.06, -4.4); B.box(12.6, 0.18, 1.4, "#d86a4a", 0, 4.76, -4.4);
        B.box(12, 4.0, 0.3, "plaster:#e8d8b8", 0, 0.3, -6.6);
        B.prop.sign({ x: 0, y: 4.1, z: -3.75, text: "AGORA · MILETUS", bg: "#f4ecdc", fg: "#3a5a8a", w: 4.0, h: 0.6, edge: "#c8b890" });
        B.facade({ style: "adobe", w: 6, x: -8.5, z: 1, ry: Math.PI / 2, col: "#f2ead8", seed: 4 }); B.facade({ style: "adobe", w: 6, x: 8.5, z: -1, ry: -Math.PI / 2, col: "#eadcc4", seed: 8 });
        for (const [x, z] of [[-3.6, -2.2], [3.8, -2.4], [-5.5, 3.5]]) B.prop.tree({ kind: "oak", x, z, s: 0.8, col: "#8fa36a" });
        for (const [x, z, s] of [[-2.6, -3.2, 1], [-2.1, -3.4, 0.8], [2.6, -3.3, 0.9]]) amphora(B, x, z, s);
        // market stall with a bowl (Thales' empty bowl) and a table for the payoff
        H.table = B.prop.table({ x: 0.9, z: 0.6, w: 1.4, d: 0.8, col: "floor:#9a6a3a" });
        H.bowl = B.dyn(B.grp(0, 0, 0, 0, 1)); B.cyl(0.16, 0.09, 0.08, "#b8643a", 0, 0, 0, { in: H.bowl, seg: 18 });
        H.coin = B.dyn(B.grp(0, 0, 0, 0, 1)); B.cyl(0.07, 0.07, 0.015, "#e8b830", 0, 0, 0, { in: H.coin, rx: Math.PI / 2, seg: 18 });
        H.ringA = keyRing(B, 2.2); H.bag = B.prop.moneyBag({ x: 0, z: 0, size: 1.2 });
        H.scroll = B.dyn(B.grp(0, 0, 0, 0, 1)); B.plate(0.42, 0.3, B.textTex("POLITICS", "#f4e6c4", "#5a3a24", 420, 300), 0, 0, 0, { in: H.scroll, d: 0.01, edge: "#c8a870" });
        B.cyl(0.03, 0.03, 0.36, "#8a5a34", -0.22, -0.18, 0, { in: H.scroll }); B.cyl(0.03, 0.03, 0.36, "#8a5a34", 0.22, -0.18, 0, { in: H.scroll });
        B.lamp(0, 4, 3, "#fff0d8", 1.0, 16);
      },
      // hillside olive grove: winter stars, dream harvest, loaded harvest
      grove: (B) => {
        B.ground("grass", 400, 400, { tile: 8 }); for (let i = 0; i < 5; i++) B.ball(22 + i * 3, "grass", -60 + i * 30, -12, -70 - (i % 2) * 20, { sy: 0.3, seg: 20 });
        B.box(5, 0.6, 0.5, "plaster:#cbbfa8", 0, 0, 0.2); // low stone wall to sit on
        H.olives = []; H.trees = [];
        const spots = [[-2.6, -2.0], [2.4, -2.6], [-5.2, -5.5], [0.2, -6.0], [5.4, -5.0], [-3.6, -9.5], [3.6, -10.0]];
        spots.forEach(([x, z], ti) => { const t = B.prop.tree({ kind: "oak", x, z, s: 1, col: "#8fa36a" }); H.trees.push(t);
          for (let i = 0; i < 16; i++) { const a = i * 2.39996, yy = 0.65 - (i / 16) * 1.3, r = Math.sqrt(1 - yy * yy);
            const o = B.dyn(B.ball(0.12, OLIVE, Math.cos(a) * r * 1.75, 4.2 + yy * 1.6, Math.sin(a) * r * 1.75 + 0.2, { in: t, seg: 10 })); o.base = o.position.clone(); H.olives.push(o); } });
        H.stars = []; const sm = new B.THREE.MeshBasicMaterial({ color: "#fff8d8" });
        for (let i = 0; i < 46; i++) { const s = B.dyn(B.ball(0.25 + E.hash(i) * 0.25, sm, -30 + E.hash(i + 3) * 60, 9 + E.hash(i + 7) * 22, -45 - E.hash(i + 11) * 20, { cast: false, seg: 8 })); H.stars.push(s); }
        H.baskets = []; for (let i = 0; i < 3; i++) { const g = B.dyn(B.grp(0, 0, 0, 0, 1)); B.cyl(0.22, 0.17, 0.26, "planks:#b8864a", 0, 0, 0, { in: g }); for (let k = 0; k < 6; k++) B.ball(0.07, OLIVE, -0.1 + (k % 3) * 0.1, 0.27, -0.05 + Math.floor(k / 3) * 0.1, { in: g, seg: 8 }); H.baskets.push(g); }
        B.prop.sign({ x: 3.2, z: 0.4, text: "OLIVE GROVE", bg: "#f4ecdc", fg: "#4a6a2a", w: 1.6, h: 0.42, post: true, edge: "#6a4a2a" });
        B.lamp(0, 5, 4, "#fff0d8", 0.8, 16);
      },
      // stone olive-press house
      press: (B) => {
        B.set.room({ style: "cabin", wall: "plaster:#e2d2b0", floor: "concrete:#b8a88a", w: 7, d: 6, h: 3.4, windows: [2.3], door: false });
        B.cyl(0.95, 1.0, 0.75, "concrete:#a8a090", 0, 0, -1.4, { seg: 28 }); B.cyl(0.8, 0.8, 0.06, "#6a7a3a", 0, 0.72, -1.4, { seg: 28 });
        H.wheel = B.dyn(B.grp(0, 1.25, -1.4, 0, 1)); B.cyl(0.5, 0.5, 0.28, "concrete:#9a948a", 0, -0.14, 0, { in: H.wheel, rz: Math.PI / 2, seg: 24 }); B.box(2.6, 0.12, 0.12, "planks:#7a4a2a", 0, -0.06, 0, { in: H.wheel });
        B.cyl(0.08, 0.08, 1.8, "planks:#6a3e24", 0, 0.7, -1.4);
        for (let i = 0; i < 5; i++) amphora(B, -2.9 + i * 0.5, -2.5 + (i % 2) * 0.2, 0.9, i % 2 ? "#a85a34" : "#c06a3a");
        B.prop.sign({ x: 0, y: 2.7, z: -2.93, text: "OLIVE PRESS", bg: "#5a3a24", fg: GOLD, w: 2.2, h: 0.42, edge: "#3a2418" });
        H.price = live(B, 0.9, 0.62, 2.2, 1.55, -2.9, pricePaint, { frame: "#5a3a24" });
        H.dep = B.prop.coinStack({ x: 0.55, y: 0.75, z: -0.65, r: 0.08, n: 3 });
        H.ringP = keyRing(B, 1.6); H.hook = B.box(0.3, 0.06, 0.06, "#3a2418", -1.6, 1.7, -2.9);
        H.coins = []; for (let i = 0; i < 18; i++) { const g = B.dyn(B.grp(0, 0, 0, 0, 1)); B.cyl(0.06, 0.06, 0.014, "#e8b830", 0, 0, 0, { in: g, rx: Math.PI / 2, seg: 14 }); H.coins.push(g); }
        H.jar = amphora(B, 1.6, -0.6, 1.0, "#b8643a"); H.web = B.dyn(B.plate(0.8, 0.6, B.textTex("", "#e8e8e8", "#e8e8e8", 200, 150), -3.3, 3.0, -2.6, { d: 0.005, edge: "#d8d8d8" }));
        H.door = B.prop.door({ x: -2.4, z: -2.9 });
        B.lamp(1.5, 2.6, 0.5, "#ffe0b0", 1.1, 10);
      },
      // Miletus harbour, ship flying CHIOS
      harbor: (B) => {
        B.ground("water", 600, 600, { tile: 10 }); B.prop.dock({ x: 0, z: 2, len: 14 });
        H.ship = B.prop.ship({ x: -1.5, z: -9, ry: 0.15, flag: "CHIOS", col: "#7a4a2a" });
        B.prop.mountain({ x: -30, z: -90, r: 30, h: 16, col: "#6a8a6a" }); B.prop.mountain({ x: 20, z: -110, r: 34, h: 20, col: "#7a9a7a" });
        B.prop.sign({ x: 1.1, y: 0.7, z: 3.4, text: "MILETUS", bg: "#f4ecdc", fg: "#3a5a8a", w: 1.5, h: 0.42, post: true, edge: "#5a3a24" });
        for (const [x, z] of [[-0.7, 0.5], [0.7, 1.5]]) amphora(B, x, z, 0.8); B.prop.crate({ x: 0.6, y: 0.7, z: 0.0, label: "OIL" });
        H.ringH = keyRing(B, 1.8);
      },
      // pink wedding hall (analogy)
      hall: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#e8b8c8", floor: "floor:#c89a6a", w: 8, d: 6, h: 3.6, windows: [-2.6, 2.6], door: false });
        B.prop.sign({ x: 0, y: 2.85, z: -2.92, text: "WEDDING HALL", bg: "#fff4f6", fg: "#c23a6a", w: 2.6, h: 0.48, edge: "#c89a6a" });
        for (let i = 0; i < 14; i++) B.ball(0.1, i % 2 ? "#ffffff" : "#f28aa8", -3.4 + i * 0.52, 3.2 - 0.25 * Math.sin((i / 13) * Math.PI), -2.85, { seg: 10 });
        for (const [x, z] of [[-2.4, -0.6], [2.6, -0.4], [-2.0, 1.6]]) { B.prop.roundTable({ x, z, r: 0.6, felt: "#ffffff", col: "#e8d8d0" }); B.ball(0.12, "#f28aa8", x, 0.86, z, { seg: 10 }); }
        B.prop.counter({ x: 0.6, z: -1.6, w: 2.0, h: 1.05, col: "panel:#f4e6e8", top: "#c89a6a" });
        H.cal = live(B, 0.7, 0.8, -1.0, 1.7, -2.88, calPaint, { frame: "#c89a6a" });
        H.ringW = keyRing(B, 2.0);
        H.coinW = B.dyn(B.grp(0, 0, 0, 0, 1)); B.cyl(0.07, 0.07, 0.015, "#e8b830", 0, 0, 0, { in: H.coinW, rx: Math.PI / 2, seg: 18 });
        B.lamp(0, 3, 1.5, "#fff0f0", 1.1, 12);
      },
      // teal metaphor stage: the giant golden key (the right) and the ball-and-chain (the duty)
      keystage: (B) => {
        B.set.stage({ floor: "#1e3a4a", back: TEAL });
        B.prop.pedestal({ x: -0.6, z: -0.6, r: 0.9, h: 0.5, col: "#f4efe2" });
        H.bigKey = B.dyn(B.grp(-0.6, 1.9, -0.6, 0, 1));
        const km = new B.THREE.MeshToonMaterial({ color: "#f2c14e" }); const tor = new B.THREE.Mesh(new B.THREE.TorusGeometry(0.42, 0.1, 10, 28), km); tor.position.y = 0.6; H.bigKey.add(tor);
        B.box(0.16, 1.6, 0.12, "#e8b030", 0, -1.1, 0, { in: H.bigKey }); B.box(0.42, 0.14, 0.12, "#e8b030", 0.2, -1.0, 0, { in: H.bigKey }); B.box(0.3, 0.14, 0.12, "#e8b030", 0.15, -0.72, 0, { in: H.bigKey });
        H.chain = B.dyn(B.grp(0, 0, 0, 0, 1)); for (let i = 0; i < 7; i++) { const l = new B.THREE.Mesh(new B.THREE.TorusGeometry(0.1, 0.03, 6, 14), new B.THREE.MeshToonMaterial({ color: "#7a808a" })); l.position.set(0.25 + i * 0.17, 1.45 - i * 0.18, -0.6); l.rotation.y = i % 2 ? Math.PI / 2 : 0; H.chain.add(l); }
        H.ballc = B.dyn(B.grp(1.55, 0, -0.6, 0, 1)); B.ball(0.38, "metal:#3a3e46", 0, 0.38, 0, { in: H.ballc, seg: 18 }); B.plate(0.7, 0.24, B.textTex("DUTY", "#3a3e46", "#ffffff", 700, 240), 0, 0.42, 0.4, { in: H.ballc, d: 0.02 });
        H.smallCoin = B.dyn(B.grp(-1.6, 0.25, 0.4, 0, 1)); B.cyl(0.14, 0.14, 0.03, "#e8b830", 0, 0, 0, { in: H.smallCoin, rx: Math.PI / 2, seg: 20 });
        B.lamp(0, 4, 2.5, "#e8fff8", 1.2, 14);
      },
    },
    shots: (() => {
      const tOption = W(0, "option"), tMocked = W(0, "mocked"), tPoor = W(0, "poor."),
        tSo = W(1, "So"), tThales = W(1, "Thales,"), tMil1 = W(1, "Miletus."),
        tYour = W(2, "Your"), tLaugh = W(2, "laugh:"), tWhy = W(2, "why"), tBroke = W(2, "broke?"),
        tOne = W(3, "One"), tWinter = W(3, "winter,"), tStars = W(3, "stars"), tPredict = W(3, "predict"), tMonster = W(3, "monster"), tHarv = W(3, "harvest."),
        tYou4 = W(4, "You"), tDep = W(4, "deposits"), tEvery = W(4, "every"), tMil4 = W(4, "Miletus"), tChios = W(4, "Chios."),
        tWho = W(5, "Who"), tWinter5 = W(5, "winter?"), tNobody = W(5, "Nobody"), tBids = W(5, "bids"),
        tYou6 = W(6, "You"), tBook = W(6, "booking"), tHall = W(6, "hall"), tEng = W(6, "engagement"), tSeason = W(6, "season."),
        tNo = W(7, "No"), tDeposit7 = W(7, "deposit."), tA = W(7, "A"), tBoom = W(7, "boom?"), tHold = W(7, "hold"), tKey = W(7, "key."),
        tThats = W(8, "That's"), tOpt8 = W(8, "option:"), tRight = W(8, "right,"), tDuty = W(8, "duty."),
        tAt = W(9, "At"), tFarmer = W(9, "farmer"), tPress9 = W(9, "press"), tOnce = W(9, "once."),
        tYou10 = W(10, "You"), tCharge = W(10, "charge"), tLike = W(10, "like."), tCoins = W(10, "coins"), tIn = W(10, "in."),
        tArist = W(11, "Aristotle"), tPhil = W(11, "philosophers"), tRich = W(11, "rich"), tChoose = W(11, "choose."),
        tBut = W(12, "But"), tStars12 = W(12, "stars"), tSecret = W(12, "secret."),
        tYou13 = W(13, "You"), tOwned = W(13, "owned"), tTown = W(13, "town."),
        tFollow = W(14, "Follow");

      // ---- helpers ----
      const agora = (f, o = {}) => { H.bowl.visible = !!o.bowl; if (o.bowl) H.bowl.position.set(...o.bowl);
        H.coin.visible = !!o.coin; if (o.coin) { H.coin.position.set(...o.coin); H.coin.rotation.set(f * 0.4, f * 0.3, 0); }
        H.ringA.visible = !!o.ring; if (o.ring) { H.ringA.position.set(...o.ring); H.ringA.rotation.set(0, 0, o.ringR ?? Math.sin(f * 0.3) * 0.2); H.ringA.show(7); }
        H.bag.visible = !!o.bag; if (o.bag) H.bag.position.set(...o.bag);
        H.scroll.visible = !!o.scroll; if (o.scroll) H.scroll.position.set(...o.scroll); };
      const grove = (f, o = {}) => { const night = o.night ?? false, sz = o.olive ?? 0.6;
        H.stars.forEach((s, i) => { s.visible = night; s.scale.setScalar((o.starDim ?? 1) * (0.7 + 0.3 * Math.sin(f * 0.2 + i * 1.7))); });
        H.olives.forEach((ol, i) => { ol.scale.setScalar(Math.max(0.01, sz * (1 + 0.06 * Math.sin(f * 0.15 + i)))); });
        H.trees.forEach((t, i) => (t.visible = !(o.clearSky && (i === 0 || i === 1 || i === 3))));
        H.baskets.forEach((b, i) => { b.visible = !!o.baskets; if (o.baskets) b.position.set(...o.baskets[i]); }); };
      const press = (f, o = {}) => { H.price.draw({ n: o.n ?? 1, hot: (o.n ?? 1) > 3 }); H.wheel.rotation.y = o.spin ? f * 0.05 : 0;
        H.dep.visible = !!o.dep; H.web.visible = !!o.web;
        H.ringP.visible = !!o.ring; if (o.ring) { H.ringP.position.set(...o.ring); H.ringP.rotation.set(0, 0, Math.sin(f * 0.35) * 0.25); H.ringP.show(o.keys ?? 7); }
        H.coins.forEach((c, i) => { const k = o.pour ? ((f - o.pour - i * 3) / 22) : -1; c.visible = k > 0 && k < 1;
          if (c.visible) { c.position.set(1.6 + 0.25 * Math.sin(i * 2.1) * (1 - k), E.lerp(2.6, 1.05, E.easeIn(k)), -0.6 + 0.2 * Math.cos(i * 1.3) * (1 - k)); c.rotation.set(f * 0.3 + i, i, 0); } }); };
      const harbor = (f, o = {}) => {  H.ship.position.y = 0.05 * Math.sin(f * 0.08);
        H.ringH.visible = !!o.ring; if (o.ring) { H.ringH.position.set(...o.ring); H.ringH.rotation.set(0, 0, Math.sin(f * 0.35) * 0.25); H.ringH.show(o.keys ?? 7); } };
      const hall = (f, o = {}) => { H.ringW.visible = !!o.ring; if (o.ring) { H.ringW.position.set(...o.ring); H.ringW.rotation.set(0, 0, Math.sin(f * 0.4) * 0.3); H.ringW.show(1); }
        H.coinW.visible = !!o.coin; if (o.coin) { H.coinW.position.set(...o.coin); H.coinW.rotation.set(f * 0.5, f * 0.2, 0); } };
      const keys = (f, o = {}) => { H.bigKey.rotation.y = Math.sin(f * 0.05) * 0.4; H.bigKey.position.y = 1.9 + 0.06 * Math.sin(f * 0.1);
        const d = E.clamp(o.drop ?? 0); H.chain.position.set(0.6 * d, -1.6 * E.easeIn(d), 0.3 * d); H.chain.rotation.z = -0.8 * d; H.ballc.position.x = 1.55 + 0.9 * d; H.ballc.rotation.z = -1.2 * d; };

      return [
        // 0 · frame 0: a coin flies across the agora and clinks into Thales' empty bowl
        { set: "agora", f: 0, light: "golden", steady: true, cam: CAM.fit([0.2, 1.4, 1.0], { w: 3.2, a0: -18, a1: -6, e0: 16, e1: 6, push: 0.12 }),
          act: (S, u, f) => { const k = E.prog(f, 0, 30); agora(f, { bowl: [0.15, 0.95, 1.35], coin: k < 1 ? [E.lerp(2.4, 0.15, k), 0.95 + 1.6 * Math.sin(Math.PI * k), E.lerp(0.4, 1.35, k)] : [0.15, 1.0, 1.35] });
            S.actor("thales", { x: 0.0, z: 1.0, expr: f > 32 ? "smile" : "neutral", prop: "hold", look: 0.3 }); S.actor("neighbor", { x: 1.4, z: 0.2, expr: "laugh", prop: "point", look: -0.5 });
            S.sfx("coin", 30); S.pop("label", tOption - 2, 70, { x: 0.5, y: 2.75, z: 0.8, w: 2.0, h: 0.4, text: "OLDEST OPTION ON RECORD", bg: INK, col: GOLD, hold: true }); } },
        // 1 · mocked as poor: neighbours laugh and point, Thales with his bowl
        { set: "agora", word: [0, "mocked"], lead: 2, light: "golden", cam: CAM.fit([0.5, 1.45, 0.8], { w: 3.0, a0: 14, a1: 8, elev: 5, push: 0.1 }),
          act: (S, u, f) => { agora(f, { bowl: [0.15, 0.95, 1.35], coin: [0.15, 1.0, 1.35] }); S.actor("thales", { x: 0.0, z: 1.0, expr: f > tPoor ? "pained" : "nervous", prop: "hold", look: 0.3 });
            S.actor("neighbor", { x: 1.2, z: 0.3, expr: "laugh", prop: "point", look: -0.5 }); S.actor("nikos", { x: -1.1, z: 0.2, expr: "laugh", prop: "fists", look: 0.5 });
            S.pop("word", tPoor, 30, { x: 0.0, y: 2.5, z: 1.0, w: 1.2, h: 0.5, text: "POOR", col: RED }); } },
        // 2 · So the story goes: you're Thales, in ancient Miletus — dissolve to the wide agora by the sea
        { set: "agora", word: [1, "So"], trans: "dissolve", light: "golden", cam: CAM.keys([[0, { p: [0.4, 1.4, 8.0], t: [0, 2.0, -3], fov: 42 }], [1, { p: [0.2, 2.2, 7.0], t: [0, 2.6, -3.4], fov: 42 }]]),
          act: (S, u, f) => { agora(f, {}); S.actor("thales", { x: 0.0, z: 1.6, expr: "smile", look: 0, wave: E.prog(f, tThales, tThales + 20) });
            S.actor("neighbor", { x: -2.2, z: -1.0, expr: "grin", mode: "stroll", phase: f * 0.05 }); S.actor("nikos", { x: 2.0, z: -0.6, expr: "grin", look: -0.4 });
            S.pop("label", tThales - 2, 60, { x: 0.0, y: 2.45, z: 1.6, w: 1.2, h: 0.36, text: "THALES", bg: GOLD, col: INK, hold: true });
            S.pop("label", tMil1 - 2, 40, { x: 0.0, y: 5.6, z: -3.6, w: 2.6, h: 0.5, text: "ANCIENT MILETUS", bg: CREAM, col: "#3a5a8a", hold: true }); } },
        // 3 · Your neighbours laugh: whip onto Nikos laughing, speech bubble
        { set: "agora", word: [2, "Your"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([-0.5, 1.5, 0.6], { w: 2.4, a0: -16, a1: -8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { agora(f, {}); S.actor("nikos", { x: -0.9, z: 0.6, expr: "laugh", prop: "point", look: 0.5 }); S.actor("thales", { x: 0.5, z: 0.9, expr: "stern", look: -0.4 });
            S.pop("label", tYour, 30, { x: -0.9, y: 2.2, z: 0.6, w: 0.9, h: 0.3, text: "NIKOS", bg: CREAM, col: INK, hold: true });
            S.say("So clever, so broke!", tLaugh, 44, { x: -0.8, y: 2.5, z: 0.5, w: 1.6, h: 0.5, tail: "left" }); } },
        // 4 · why are you broke?: close on Thales shrugging, an empty purse puff
        { set: "agora", word: [2, "why"], lead: 2, light: "golden", coc: 11, cam: CAM.fit([0.4, 1.4, 0.9], { w: 1.5, a0: 8, a1: 3, elev: 3, push: 0.1 }),
          act: (S, u, f) => { agora(f, {}); S.actor("thales", { x: 0.4, z: 0.9, expr: f > tBroke ? "pained" : "nervous", prop: "shrug", look: 0 });
            S.pop("puff", tBroke, 18, { x: 0.75, y: 1.0, z: 1.1, w: 0.5, h: 0.4 }); S.pop("sweat", tBroke + 4, 16, { x: 0.65, y: 1.65, z: 1.0, w: 0.16, h: 0.24 }); } },
        // 5 · One winter, you read the stars: whip to the night grove, Thales on the wall looking up
        { set: "grove", word: [3, "One"], trans: "whip", dir: -1, light: K.light("night", { sat: 1.05 }), cam: CAM.fit([0, 1.4, 1.0], { w: 3.2, a0: 12, a1: 4, e0: -2, e1: 6, push: 0.08 }),
          act: (S, u, f) => { grove(f, { night: true, olive: 0.4 }); S.actor("thales", { x: 0.0, y: 0.6, z: 0.3, mode: "sit", expr: "smile", prop: "point", look: 0 });
            S.pop("label", tWinter - 2, 40, { x: 0.0, y: 2.4, z: 0.5, w: 1.1, h: 0.34, text: "WINTER", bg: "#a8c8f0", col: INK, hold: true }); } },
        // 6 · the stars: tilt up into the starfield, sparkle on "stars", bulb on "predict"
        { set: "grove", word: [3, "stars"], lead: 2, light: "night", steady: true, coc: 2, cam: CAM.keys([[0, { p: [0.3, 1.0, 5.2], t: [0, 3.0, -8], fov: 50 }], [1, { p: [0.2, 1.05, 4.8], t: [0, 4.0, -8], fov: 50 }]]),
          act: (S, u, f) => { grove(f, { night: true, olive: 0.4, clearSky: true }); S.actor("thales", { x: 0.0, y: 0.6, z: 0.3, mode: "sit", expr: f > tPredict ? "grin" : "smile", prop: "point", look: 0 });
            S.pop("stars", tStars, 20, { x: 0, y: 3.6, z: -2, w: 2.0, h: 1.0 }); S.pop("bulb", tPredict, 18, { x: 0.35, y: 1.9, z: 0.4, w: 0.3, h: 0.36 }); } },
        // 7 · a monster harvest: dissolve into the dream grove, olives balloon on every tree
        { set: "grove", word: [3, "monster"], trans: "dissolve", light: "dream", cam: CAM.fit([-0.4, 2.8, -1.5], { w: 6.0, a0: -10, a1: 6, elev: 10, push: 0.06 }),
          act: (S, u, f) => { grove(f, { olive: E.lerp(0.6, 2.4, E.back(E.prog(f, tMonster, tHarv + 6))) }); S.actor("thales", { x: 0.3, y: 0.6, z: 0.3, mode: "sit", expr: "laugh", prop: "up", look: -0.2 });
            S.pop("label", tHarv - 2, 30, { x: 0.3, y: 2.5, z: 0.6, w: 1.6, h: 0.38, text: "HUGE HARVEST", bg: "#6a3a6a", col: CREAM, hold: true }); } },
        // 8 · You put small deposits: whip into the press house, three coins on the press, the keeper hands over a key
        { set: "press", word: [4, "You"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.2, 1.3, -0.5], { w: 2.8, a0: -16, a1: -8, elev: 6, push: 0.1 }),
          act: (S, u, f) => { press(f, { dep: f > tDep - 4, ring: f > tDep + 8 ? [-0.55, 1.05, 0.1] : null, keys: 1 }); S.actor("thales", { x: -0.6, z: -0.1, expr: "grin", prop: "point", look: 0.4 });
            S.actor("keeper", { x: 1.0, z: -0.3, expr: "neutral", prop: "shrug", look: -0.4 });
            S.pop("label", tDep - 2, 40, { x: 0.5, y: 1.6, z: -0.5, w: 1.6, h: 0.34, text: "SMALL DEPOSIT", bg: GOLD, col: INK, hold: true }); S.pop("coin", tDep, 14, { x: 0.55, y: 1.0, z: -0.6, w: 0.3, h: 0.3 }); } },
        // 9 · on every olive press: insert on the key ring, keys clicking on one by one
        { set: "press", word: [4, "every"], lead: 2, light: "interior", steady: true, coc: 12, cam: CAM.fit([-0.55, 1.0, 0.1], { w: 0.9, a0: -4, a1: 3, elev: 2, push: 0.12 }),
          act: (S, u, f) => { const n = 1 + Math.floor(E.clamp((f - tEvery) / 6, 0, 6)); press(f, { dep: true, ring: [-0.55, 1.0, 0.1], keys: n });
            S.pop("label", tEvery, 34, { x: -0.55, y: 1.42, z: 0.15, w: 0.8, h: 0.2, text: "EVERY PRESS", bg: INK, col: GOLD, hold: true }); } },
        // 10 · in Miletus and Chios: whip to the harbour, the CHIOS ship, Thales jingles the keys on the dock
        { set: "harbor", word: [4, "Miletus"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([-0.4, 2.6, 0.5], { w: 5.6, a0: -12, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { harbor(f, { ring: [-0.15, 1.45, 2.65] }); S.actor("thales", { x: -0.4, y: 0.7, z: 2.6, expr: "grin", prop: "up", look: 0.3 });
            S.pop("label", tChios - 2, 40, { x: -1.2, y: 4.2, z: -6.0, w: 1.8, h: 0.5, text: "+ CHIOS", bg: GOLD, col: INK, hold: true }); } },
        // 11 · Who rents a press in winter?: cut to the cold, empty press house, keeper dozing
        { set: "press", word: [5, "Who"], light: "cold", cam: CAM.fit([0, 1.3, -0.8], { w: 3.2, a0: 10, a1: 4, elev: 8, push: 0.08 }),
          act: (S, u, f) => { press(f, { web: true }); S.actor("keeper", { x: 0.9, z: -0.2, mode: "sit", expr: "dazed", look: -0.2 });
            S.pop("zz", tWho + 6, 40, { x: 1.2, y: 1.6, z: -0.1, w: 0.4, h: 0.4 }); S.pop("question", tWinter5, 24, { x: -0.6, y: 2.0, z: -0.6, w: 0.4, h: 0.55 }); } },
        // 12 · Nobody bids against you: Thales grins, jingling the full key ring
        { set: "press", word: [5, "Nobody"], lead: 2, light: "cold", coc: 10, cam: CAM.fit([-0.5, 1.4, 0.4], { w: 1.6, a0: -8, a1: -3, elev: 3, push: 0.1 }),
          act: (S, u, f) => { press(f, { web: true, ring: [-0.2, 1.15, 0.55], keys: 7 }); S.actor("thales", { x: -0.6, z: 0.3, expr: "grin", prop: "hold", look: 0.3 });
            S.pop("label", tBids - 2, 36, { x: -0.5, y: 2.2, z: 0.4, w: 1.4, h: 0.32, text: "NO OTHER BIDS", bg: CREAM, col: INK, hold: true }); } },
        // 13 · You see, booking the only wedding hall: whip to the pink hall, Nikos at the booking desk
        { set: "hall", word: [6, "You"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.2, 1.5, -0.6], { w: 3.4, a0: -12, a1: -5, elev: 6, push: 0.08 }),
          act: (S, u, f) => { hall(f, { ring: f > tHall ? [-0.35, 1.05, -0.4] : null }); S.actor("nikos", { x: 0.8, z: -2.1, expr: f > tBook ? "shock" : "neutral", look: -0.4 }); S.actor("thales", { x: -0.6, z: -0.5, expr: "grin", prop: "hold", look: 0.5 });
            S.say("Booking? Now?", tBook + 2, 40, { x: 0.9, y: 2.5, z: -1.9, w: 1.3, h: 0.44, tail: "right" }); } },
        // 14 · before engagement season: insert on the wall calendar full of hearts
        { set: "hall", word: [6, "engagement"], lead: 2, light: "interior", steady: true, coc: 11, cam: CAM.fit([-1.0, 1.75, -2.8], { w: 1.2, a0: -4, a1: 3, elev: 2, push: 0.1 }),
          act: (S, u, f) => { hall(f, {}); S.pop("heart", tSeason, 20, { x: -0.6, y: 2.2, z: -2.6, w: 0.3, h: 0.3 }); S.pop("heart", tEng + 4, 20, { x: -1.4, y: 2.05, z: -2.6, w: 0.25, h: 0.25 }); } },
        // 15 · No weddings? You lose a deposit: empty hall in cold light, a coin flies out of Thales' hand
        { set: "hall", word: [7, "No"], light: "cold", cam: CAM.fit([0, 1.4, 0.2], { w: 3.4, a0: 10, a1: 4, elev: 8, push: 0.08 }),
          act: (S, u, f) => { const k = E.prog(f, tDeposit7 - 6, tDeposit7 + 14); hall(f, { coin: k > 0 ? [E.lerp(-0.35, 1.6, k), 1.1 + 1.6 * Math.sin(Math.PI * k), E.lerp(0.4, -1.5, k)] : [-0.35, 1.1, 0.45] });
            S.actor("thales", { x: -0.6, z: 0.4, expr: f > tDeposit7 ? "pained" : "neutral", prop: "shrug", look: 0.2 });
            S.pop("label", tDeposit7 - 2, 30, { x: -0.4, y: 2.25, z: 0.4, w: 1.4, h: 0.34, text: "− SMALL DEPOSIT", bg: RED, col: CREAM, hold: true }); } },
        // 16 · A boom? You hold every key: smash to the packed hall, confetti, couples beg, Thales lifts the key
        { set: "hall", word: [7, "A"], trans: "smash", light: K.light("interior", { sat: 1.3 }), cam: CAM.fit([0, 1.45, 0.0], { w: 3.6, a0: -12, a1: -5, elev: 6, push: 0.1 }),
          act: (S, u, f) => { hall(f, { ring: [-0.05, 1.95, 0.55] }); S.actor("thales", { x: 0.0, z: 0.5, expr: "laugh", prop: "up", look: 0 });
            [["bride", -1.3, -0.4], ["groom", -0.8, -0.9], ["bride", 0.9, -0.6], ["groom", 1.4, -0.2]].forEach(([c, x, z], i) => S.actor(c, { key: "c" + i, x, z, expr: "nervous", prop: "up", look: x < 0 ? 0.4 : -0.4 }));
            S.pop("confetti", tBoom, 40, { x: 0, y: 2.6, z: -0.2, w: 3.0, h: 1.4 }); S.pop("ring", tKey, 16, { x: -0.05, y: 1.95, z: 0.6, w: 0.5, h: 0.5 }); } },
        // 17 · That's an option: the right, not the duty: push-through to the teal key stage, the chain drops on "duty."
        { set: "keystage", word: [8, "That's"], trans: "zoom", light: K.backdrop(TEAL), cam: CAM.fit([0.3, 1.5, -0.4], { w: 3.6, a0: -8, a1: 6, elev: 6, push: 0.1 }),
          act: (S, u, f) => { keys(f, { drop: E.prog(f, tDuty - 2, tDuty + 10) }); S.kick(tDuty + 6, 0.1);
            S.pop("label", tOpt8 - 2, 40, { x: -0.6, y: 3.3, z: -0.4, w: 1.4, h: 0.42, text: "OPTION", bg: GOLD, col: INK, hold: true });
            S.pop("label", tRight - 2, 30, { x: -0.6, y: 0.85, z: 0.4, w: 1.3, h: 0.34, text: "THE RIGHT", bg: CREAM, col: INK, hold: true });
            S.pop("impact", tDuty + 6, 22, { x: 2.0, y: 0.8, z: -0.2, w: 1.1, h: 0.5, text: "CLUNK!" }); } },
        // 18 · At harvest: flash time jump to the loaded golden grove, farmers hurry with baskets
        { set: "grove", word: [9, "At"], trans: "flash", light: "golden", cam: CAM.fit([0, 1.7, 0.4], { w: 5.0, a0: -14, a1: -4, elev: 8, push: 0.08 }),
          act: (S, u, f) => { const m = E.prog(f, tAt, tOnce + 10); grove(f, { olive: 1.25, baskets: [[-1.3 + 1.2 * m, 0, 1.25], [0.2 + 1.2 * m, 0, 1.75], [1.6 + 1.2 * m, 0, 1.15]] });
            S.actor("farmer", { key: "a", x: -1.6 + 1.2 * m, z: 1.0, mode: "stroll", phase: f * 0.06, expr: "nervous", look: 0.3 }); S.actor("farmer2", { key: "b", x: -0.1 + 1.2 * m, z: 1.5, mode: "stroll", phase: f * 0.06 + 1, expr: "nervous", look: 0.3 });
            S.actor("farmer", { key: "c", x: 1.3 + 1.2 * m, z: 0.9, mode: "stroll", phase: f * 0.06 + 2, expr: "shock", look: 0.3 });
            S.pop("label", tAt + 2, 40, { x: 0.2, y: 2.6, z: 1.0, w: 1.3, h: 0.38, text: "HARVEST", bg: GOLD, col: INK, hold: true }); } },
        // 19 · every farmer needs a press at once: farmers crowd Thales at the press-house door
        { set: "press", word: [9, "press"], lead: 2, light: "interior", cam: CAM.fit([-1.4, 1.45, -1.6], { w: 3.0, a0: 16, a1: 8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { press(f, { ring: [-1.55, 1.25, -1.9], keys: 7 }); S.actor("thales", { x: -1.9, z: -2.1, expr: "grin", prop: "hold", look: 0.5 });
            S.actor("farmer", { key: "a", x: -0.8, z: -1.2, expr: "nervous", prop: "up", look: -0.5 }); S.actor("farmer2", { key: "b", x: -0.2, z: -0.7, expr: "nervous", prop: "up", look: -0.5 });
            S.say("Rent us one!", tFarmer, 40, { x: -0.5, y: 2.5, z: -1.0, w: 1.3, h: 0.44, tail: "left" }); S.pop("exclaim", tOnce, 16, { x: -0.1, y: 2.0, z: -0.6, w: 0.22, h: 0.36 }); } },
        // 20 · You charge whatever you like: whip to the rent board, the number climbs
        { set: "press", word: [10, "You"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([1.6, 1.5, -1.6], { w: 2.2, a0: -10, a1: -4, elev: 3, push: 0.1 }),
          act: (S, u, f) => { const n = [1, 2, 5, 10, 20][Math.min(4, Math.floor(E.clamp((f - tCharge) / 8, 0, 4)))]; press(f, { n, spin: true });
            S.actor("thales", { x: 1.1, z: -1.4, expr: "laugh", prop: "point", look: 0.5 }); S.pop("arrow", tLike, 16, { x: 2.7, y: 2.1, z: -2.7, w: 0.25, h: 0.4, dir: "up" }); } },
        // 21 · The coins pour in: insert, coins rain into the big jar
        { set: "press", word: [10, "coins"], lead: 2, light: "interior", steady: true, coc: 11, cam: CAM.fit([1.6, 1.35, -0.6], { w: 1.5, a0: 6, a1: 1, elev: 6, push: 0.1 }),
          act: (S, u, f) => { press(f, { n: 20, spin: true, pour: tCoins - 6 }); S.kick(tIn, 0.05); S.pop("coin", tIn, 18, { x: 1.6, y: 1.5, z: -0.4, w: 0.35, h: 0.35 }); S.pop("sparks", tIn + 2, 14, { x: 1.6, y: 1.3, z: -0.4, w: 0.6, h: 0.4 }); } },
        // 22 · Aristotle says it proves...: flash to the agora at sunset, Aristotle with his scroll
        { set: "agora", word: [11, "Aristotle"], trans: "flash", light: "sunset", cam: CAM.fit([-0.4, 1.5, 0.8], { w: 2.4, a0: -12, a1: -5, elev: 4, push: 0.08 }),
          act: (S, u, f) => { agora(f, { scroll: [-0.1, 1.15, 1.25] }); S.actor("aristotle", { x: -0.5, z: 0.9, expr: "smile", prop: "hold", look: 0.2 });
            S.pop("label", tArist - 2, 50, { x: -0.5, y: 2.3, z: 0.9, w: 1.5, h: 0.36, text: "ARISTOTLE", bg: CREAM, col: "#5a3a7a", hold: true }); } },
        // 23 · philosophers can get rich: Thales on his money bag, Nikos amazed, RICH
        { set: "agora", word: [11, "philosophers"], lead: 2, light: "sunset", cam: CAM.fit([0.3, 1.4, 0.9], { w: 3.0, a0: 14, a1: 6, elev: 5, push: 0.1 }),
          act: (S, u, f) => { agora(f, { bag: [0.9, 0, 1.0] }); S.actor("thales", { x: 0.2, z: 1.0, expr: "laugh", prop: "up", look: 0.2 }); S.actor("nikos", { x: -0.9, z: 0.4, expr: f > tRich ? "shock" : "neutral", look: 0.5 });
            S.pop("word", tRich, 30, { x: 0.4, y: 2.5, z: 1.0, w: 1.2, h: 0.5, text: "RICH", col: GOLD }); S.pop("coin", tChoose, 16, { x: 0.9, y: 1.2, z: 1.1, w: 0.3, h: 0.3 }); } },
        // 24 · But he says the stars weren't the secret: dissolve to the night grove, Aristotle waves the stars away; they dim
        { set: "grove", word: [12, "But"], trans: "dissolve", light: "night", cam: CAM.fit([0, 1.6, 0.6], { w: 3.0, a0: 8, a1: 2, e0: 4, e1: 10, push: 0.08 }),
          act: (S, u, f) => { grove(f, { night: true, olive: 1.0, starDim: 1 - 0.85 * E.prog(f, tStars12, tSecret + 6) }); S.actor("aristotle", { x: 0.1, z: 0.8, expr: "stern", prop: "point", look: 0 });
            S.pop("label", tStars12 - 2, 40, { x: 0.1, y: 2.45, z: 0.8, w: 1.6, h: 0.36, text: "NOT THE STARS", bg: RED, col: CREAM, hold: true }); S.pop("question", tSecret, 20, { x: 0.7, y: 2.0, z: 0.8, w: 0.35, h: 0.5 }); } },
        // 25 · You owned every press in town: the agora table, Thales slams the giant key ring down on "town."
        { set: "agora", word: [13, "You"], trans: "smash", light: "sunset", cam: CAM.fit([0.6, 1.35, 1.0], { w: 2.4, a0: -12, a1: -6, elev: 8, push: 0.12 }),
          act: (S, u, f) => { const k = E.easeIn(E.prog(f, tTown - 8, tTown)); agora(f, { ring: [0.9, E.lerp(1.85, 0.98, k), 0.75], ringR: f >= tTown ? 0 : 0.3 });
            S.actor("thales", { x: 0.2, z: 0.9, expr: f >= tTown ? "laugh" : "grin", prop: f >= tTown ? "point" : "up", look: 0.4 });
            S.kick(tTown, 0.18); S.pop("impact", tTown, 28, { x: 0.9, y: 1.8, z: 0.9, w: 1.4, h: 0.6, text: "MONOPOLY!" }); S.pop("stars", tTown + 1, 18, { x: 0.9, y: 1.1, z: 0.9, w: 0.9, h: 0.5 }); } },
        // 26 · Follow…: calm golden olive grove, Thales low in frame, smiling and pointing up at the card
        { set: "grove", word: [14, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.0, 1.75, 0.9], { w: 2.6, a0: -6, a1: -8, elev: 2, push: 0.03 }),
          act: (S, u, f) => { grove(f, { olive: 1.0 }); S.actor("thales", { x: 0.0, z: 1.0, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
