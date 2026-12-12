// "Fifty Cartons, One Truck" — Eendragt Maakt Magt, the first mutual fund (Amsterdam, 1774).
// Documented (Rouwenhorst, "The Origins of Mutual Funds", Yale ICF WP 04-48; Robeco, "A Concise Financial History of Europe";
// beursgeschiedenis.nl; DUFAS; Financial History magazine; RankiaPro; NBER c12795): founded in 1774 in Amsterdam by the
// broker/merchant Abraham van Ketwich; name "unity creates strength"; 2,000 shares of 500 guilders in 20 classes of ~50 bonds;
// foreign government and bank bonds (Austria, Denmark, Russia…) and mostly plantation loans in the West Indies; 4% target
// dividend; the Fourth Anglo-Dutch War (1780) disrupted shipping and colonial loan payments, the dividend was cut;
// 1811 low at 25% of the 500-guilder value; liquidated in 1824 at 561 guilders a share.
// Invented for illustration: Joost the investor, Van Ketwich's looks, the RISK imp, Dirk the driver and his egg truck,
// the ships, the bond choir on the teal stage, every face, sign and set design.
// Worlds: a 1774 Amsterdam harbour (gabled houses, merchant ship, cargo crates; frame 0: the camera swoops down the mast;
// night and golden versions); Van Ketwich's Delft-blue broker office (map wall, price board, UNITY MAKES STRENGTH banner);
// a stormy North Sea with a line of warships; a West Indies plantation shore (palms, crates, a ship offshore; no people);
// a sunny country road with a red egg truck, fifty cartons, a ROAD CLOSED barrier and a farm market (analogy);
// a teal metaphor stage where fifty bond certificates stand on choir risers and fall in perfect sync.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#c8402e", GOLD = "#f2c14e", CREAM = "#f6f1e4", DELFT = "#2a5aa8", TEAL = "#1f4f5a", GREEN = "#2f7a4a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const tx = (B, s, bg, fg, w, h) => B.textTex(s, bg, fg, 1024, Math.round((1024 * h) / w));
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };

  // the office wall map: Europe + Caribbean blobs, pins appear (q.pins = number shown)
  const PINS = [["RUSSIA", 0.78, 0.22], ["DENMARK", 0.6, 0.3], ["AUSTRIA", 0.64, 0.46], ["WEST INDIES", 0.2, 0.7]];
  const mapPaint = (c, w, h, q) => { c.fillStyle = "#e9dcb8"; c.fillRect(0, 0, w, h); c.fillStyle = "#9cc0d8"; c.fillRect(w * 0.02, h * 0.04, w * 0.96, h * 0.92);
    c.fillStyle = "#c8b47a"; c.beginPath(); c.ellipse(w * 0.66, h * 0.36, w * 0.24, h * 0.24, -0.2, 0, 7); c.fill(); c.beginPath(); c.ellipse(w * 0.82, h * 0.22, w * 0.14, h * 0.16, 0, 0, 7); c.fill();
    for (const [x, y, r] of [[0.16, 0.66, 0.05], [0.24, 0.72, 0.035], [0.3, 0.68, 0.025], [0.12, 0.8, 0.06]]) { c.beginPath(); c.ellipse(w * x, h * y, w * r, h * r * 1.4, 0, 0, 7); c.fill(); }
    c.strokeStyle = "#5a6a8a"; c.setLineDash([12, 10]); c.lineWidth = 4; c.beginPath(); c.moveTo(w * 0.24, h * 0.7); c.quadraticCurveTo(w * 0.4, h * 0.45, w * 0.58, h * 0.4); c.stroke(); c.setLineDash([]);
    ctr(c); const n = q.pins ?? 0;
    for (let i = 0; i < Math.min(n, PINS.length); i++) { const [t, x, y] = PINS[i]; c.fillStyle = RED; c.beginPath(); c.arc(w * x, h * y, h * 0.035, 0, 7); c.fill();
      c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.07)}px "Arial Black", sans-serif`; c.fillText(t, w * x, h * (y - 0.08)); }
    if (q.title) { c.fillStyle = "#3a2a1a"; c.font = `bold ${Math.round(h * 0.08)}px Georgia, serif`; c.fillText("50 BONDS", w * 0.3, h * 0.12); } };
  // the price board on the office wall: value and an arrow
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#1e2a26"; c.fillRect(0, 0, w, h); ctr(c);
    c.fillStyle = "#f4efe2"; c.font = `bold ${Math.round(h * 0.13)}px Georgia, serif`; c.fillText("ONE SHARE", w / 2, h * 0.14);
    const v = q.v ?? 500; c.fillStyle = v < 500 ? "#ff7a6a" : v > 500 ? "#9af0a8" : "#f4efe2"; c.font = `bold ${Math.round(h * 0.38)}px "Arial Black", sans-serif`; c.fillText(String(v), w * 0.46, h * 0.55);
    c.fillStyle = "#e8dcc0"; c.font = `bold ${Math.round(h * 0.11)}px Georgia, serif`; c.fillText("GUILDERS", w / 2, h * 0.86);
    if (q.down) { c.fillStyle = "#ff5a5a"; c.beginPath(); c.moveTo(w * 0.86, h * 0.78); c.lineTo(w * 0.96, h * 0.56); c.lineTo(w * 0.76, h * 0.56); c.fill(); c.fillRect(w * 0.84, h * 0.3, w * 0.04, h * 0.27); } };
  // the giant certificate on the stage
  const certPaint = (c, w, h, q) => { c.fillStyle = "#f2e8cc"; c.fillRect(0, 0, w, h); c.strokeStyle = "#8a6a2a"; c.lineWidth = 18; c.strokeRect(24, 24, w - 48, h - 48); ctr(c);
    c.fillStyle = "#5a3a22"; c.font = `bold ${Math.round(h * 0.06)}px Georgia, serif`; c.fillText("UNITY MAKES", w / 2, h * 0.14); c.fillText("STRENGTH", w / 2, h * 0.21);
    c.fillStyle = q.red ? "#b8302a" : "#2a1a10"; c.font = `bold ${Math.round(h * 0.2)}px Georgia, serif`; c.fillText(q.v ?? "500", w / 2, h * 0.5);
    c.fillStyle = "#5a3a22"; c.font = `bold ${Math.round(h * 0.07)}px Georgia, serif`; c.fillText("GUILDERS", w / 2, h * 0.66); c.font = `italic ${Math.round(h * 0.06)}px Georgia, serif`; c.fillText("Amsterdam 1774", w / 2, h * 0.82); };
  // the banner over the window, letters revealed by k
  const bannerPaint = (c, w, h, q) => { c.fillStyle = DELFT; c.fillRect(0, 0, w, h); ctr(c); const s = "UNITY MAKES STRENGTH", n = Math.round(s.length * (q.k ?? 1)), t = s.slice(0, n);
    c.fillStyle = q.glow ? "#ffe08a" : CREAM; c.font = `bold ${Math.round(h * 0.3)}px Georgia, serif`; c.fillText(t.slice(0, 11).padEnd(11, " "), w / 2, h * 0.3); c.fillText(t.slice(12), w / 2, h * 0.72); };

  // the egg truck: cab at +z, bed behind with fifty cartons (5 x 5 x 2); returns { g, cartons, wheels }
  const truck = (B, x, z) => { const g = B.dyn(B.grp(x, 0, z, 0, 1)); const body = B.dyn(B.grp(0, 0, 0, 0, 1, g));
    B.box(1.9, 1.35, 1.3, "#c8402e", 0, 0.45, 1.35, { in: body }); B.plate(1.5, 0.6, "#9cc4e8", 0, 1.45, 2.01, { in: body, d: 0.02 });
    B.box(2.0, 0.18, 3.0, "planks:#6a4a30", 0, 0.45, -0.8, { in: body }); for (const sx of [-1, 1]) B.box(0.08, 0.45, 3.0, "#a8302a", sx * 0.98, 0.63, -0.8, { in: body });
    for (const sx of [-0.55, 0.55]) B.ball(0.1, new B.THREE.MeshBasicMaterial({ color: "#fff6c8" }), sx, 0.75, 2.01, { in: body, cast: false });
    B.plate(1.2, 0.3, tx(B, "DIRK'S EGGS", CREAM, RED, 1.2, 0.3), 0, 1.2, 1.35 - 0.66, { in: body, d: 0.02, ry: Math.PI, edge: CREAM });
    const wheels = []; for (const wz of [1.3, -1.6]) for (const sx of [-1, 1]) wheels.push(B.dyn(B.cyl(0.38, 0.38, 0.25, "#2a2a2e", sx * 0.98, 0.38 - 0.125, wz, { in: g, rz: Math.PI / 2, seg: 18 })));
    const cartons = []; for (let l = 0; l < 2; l++) for (let r = 0; r < 5; r++) for (let cI = 0; cI < 5; cI++) cartons.push(B.dyn(B.box(0.33, 0.16, 0.5, l ? "#e8dcc0" : "#d8ccb0", (cI - 2) * 0.36, 0.63 + l * 0.17, -2.1 + r * 0.56, { in: body })));
    return { g, body, cartons, wheels }; };

  return {
    cast: {
      joost: { jacket: "#2a4a7a", pants: "#3a2a1a", boots: "#2a1a10", hat: "tricorn", cap: "#1e1a1a", skin: "#f2c8a0", buttons: GOLD },
      ketwich: { jacket: "#6a2a3a", pants: "#1e1a20", boots: "#1a1210", hat: "wig", hair: "#eeeae0", skin: "#efc4a0", buttons: GOLD, build: "stout" },
      risk: { jacket: "#6a6a78", pants: "#4a4a58", boots: "#2a2a30", hat: "beanie", cap: "#3a3a48", skin: "#b8c0a8", build: "kid" },
      dirk: { jacket: "#3a7a4a", pants: "#2a3a5a", boots: "#2a1a10", hat: "cap", cap: RED, capColor: RED, skin: "#e8b890", moustache: "#6a4a2a" },
    },
    sets: {
      // Amsterdam harbour, 1774: dock, merchant ship, cargo crates, tall gabled houses on the far quay
      harbor: (B) => {
        const hb = B.set.harbor({ crates: ["SUGAR", "COFFEE", "TEA", "BONDS"], shipX: -6.5 }); H.hship = hb.ship;
        const cols = ["#8a3a2e", "#6a4a3a", "#e8d8b8", "#4a5a6a", "#a85a3a", "#e0c89a", "#7a3a3a"];
        for (let i = 0; i < 7; i++) B.facade({ style: "village", w: 4.2, h: 8 + (i % 3), x: -15 + i * 4.4, z: -26, ry: 0, seed: 40 + i, col: cols[i] });
        B.box(40, 0.8, 3, "brick:#8a4a3a", 0, -0.2, -24.5);                                          // far quay wall
        B.lamp(1.4, 2.6, 5.0, "#ffd890", 0.9, 8);
        B.prop.sign({ x: -1.2, y: 0.7, z: 7.2, text: "AMSTERDAM", bg: CREAM, fg: DELFT, w: 1.8, h: 0.45, post: true, edge: "#3a2a1a" });
        // the BAD LOAN paper boat
        H.boat = B.dyn(B.grp(2.6, 0.05, 3.4, -0.4, 1)); B.box(0.7, 0.14, 0.32, "#f4f0e6", 0, 0, 0, { in: H.boat }); B.cone(0.16, 0.4, "#f4f0e6", 0, 0.14, 0, { in: H.boat, seg: 4 });
        B.plate(0.6, 0.18, tx(B, "BAD LOAN", RED, CREAM, 0.6, 0.18), 0, 0.1, 0.17, { in: H.boat, d: 0.01, edge: RED });
      },
      // Van Ketwich's broker office: Delft-blue tiles, checker floor, map wall, price board, banner, desk
      office: (B) => {
        B.set.room({ style: "office", wall: "tiles:#eef2f8:#2a5aa8", floor: "tiles:#f0ead8:#2a2a30", w: 9, d: 7, h: 4.2, door: false, windows: [0.4] });
        B.prop.desk({ x: 0.5, z: -2.3, col: "#4a2e1c" }); B.prop.chair({ x: 0.5, z: -2.9, ry: 0, col: "#4a2e1c" });
        H.coins = B.prop.coinStack({ x: 1.0, y: 0.81, z: -2.2, n: 8, r: 0.1 }); B.prop.newspaper({ x: 0.1, y: 0.82, z: -2.2, flat: true, text: "SHARES" });
        H.map = live(B, 2.7, 1.7, -2.6, 2.35, -3.42, mapPaint, { frame: "#5a3a22", init: { pins: 0 } });
        H.board = live(B, 1.8, 1.25, 2.9, 2.3, -3.42, boardPaint, { frame: "#5a3a22", init: { v: 500 } });
        H.banner = live(B, 2.0, 0.62, 0.4, 3.62, -3.42, bannerPaint, { frame: GOLD, init: { k: 1 } });
        B.prop.globe({ x: -3.6, z: -1.8 }); B.prop.rug({ x: 0, z: -0.6, w: 4.2, d: 2.6, col: "#2a3a6a" }); B.prop.moneyBag({ x: 3.7, z: -2.6 });
        H.bag = B.prop.moneyBag({ x: 0.15, y: 0, z: -0.2, size: 0.8 });
        B.lamp(0, 3.2, 2.5, "#fff0d8", 1.1, 12);
      },
      // stormy sea: the Dutch merchant ship and a line of warships that rise out of the fog
      sea: (B) => {
        B.ground("water", 600, 600, { tile: 10 });
        H.mship = B.prop.ship({ x: 0, z: -6, ry: -0.35, col: "#7a4a2a" });
        H.war = []; for (const [x, z] of [[-10, -20], [0, -23], [10, -20]]) H.war.push(B.prop.ship({ x, z, ry: 0.1, s: 1.6, col: "#2a2a30" }));
        for (const [x, y, z] of [[-12, 16, -40], [6, 18, -44], [18, 15, -38]]) B.prop.cloud3d({ x, y, z, s: 3, col: "#7a808c" });
      },
      // West Indies plantation shore: palms, planter house, crates, a ship anchored offshore (no people)
      plantation: (B) => {
        B.set.landscape({ kind: "beach", seed: 21, count: 30, clear: 7 });
        B.facade({ style: "village", w: 6, h: 4.2, x: -3.5, z: -9, ry: 0.35, seed: 7, col: "#f4efe2" });
        for (const [x, z] of [[-2.6, -4], [-6.5, -4], [-7.5, -11], [-1.5, -13]]) B.prop.tree({ kind: "palm", x, z });
        const labels = ["SUGAR", "COFFEE", "SUGAR", "COTTON"]; for (let i = 0; i < 4; i++) B.prop.crate({ x: 0.2 + (i % 2) * 0.9, z: -3.4 - Math.floor(i / 2) * 0.9, label: labels[i] });
        B.prop.barrel({ x: 2.2, z: -3.6 }); B.prop.barrel({ x: 2.6, z: -4.4 });
        H.pship = B.prop.ship({ x: 4, z: -26, ry: 0.5, col: "#7a4a2a" });
      },
      // country road: the egg truck, Dirk, a farm market, a ROAD CLOSED barrier
      road: (B) => {
        B.set.landscape({ kind: "farm", road: 5, seed: 12, count: 24, clear: 8, hills: true });
        H.truck = truck(B, 1.2, 0);
        B.facade({ style: "village", w: 5.5, h: 4.4, x: -6.2, z: -3, ry: Math.PI / 2, seed: 77, col: "#e8c89a" });
        B.prop.sign({ x: -3.6, z: -1.2, ry: Math.PI / 2, text: "FARM MARKET", bg: "#f4efe2", fg: RED, w: 1.9, h: 0.45, post: true });
        H.barrier = B.dyn(B.grp(1.2, 0, -9, 0, 1)); B.box(4.6, 0.3, 0.12, "stripes:#c8402e:#f4efe2", 0, 0.9, 0, { in: H.barrier }); for (const sx of [-2.1, 2.1]) B.box(0.14, 1.1, 0.14, "#3a3a40", sx, 0, 0, { in: H.barrier });
        B.plate(1.8, 0.42, tx(B, "ROAD CLOSED", RED, CREAM, 1.8, 0.42), 0, 1.55, 0.05, { in: H.barrier, d: 0.03, edge: CREAM });
        H.stack = B.dyn(B.grp(3.4, 0, 0.5, 0, 1)); for (let i = 0; i < 6; i++) B.box(0.33, 0.16, 0.5, "#e8dcc0", 0, i * 0.17, 0, { in: H.stack });
      },
      // teal stage: fifty bond certificates on choir risers; the giant certificate
      stage: (B) => {
        B.set.stage({ floor: "#2f6a6a", back: TEAL });
        const cv = document.createElement("canvas"); cv.width = 256; cv.height = 352; { const c = cv.getContext("2d"); c.fillStyle = "#f2e8cc"; c.fillRect(0, 0, 256, 352); c.strokeStyle = "#8a6a2a"; c.lineWidth = 14; c.strokeRect(12, 12, 232, 328);
          ctr(c); c.fillStyle = "#5a3a22"; c.font = 'bold 62px Georgia, serif'; c.fillText("BOND", 128, 120); c.fillStyle = "#b8302a"; c.beginPath(); c.arc(128, 240, 44, 0, 7); c.fill(); }
        const ctex = new B.THREE.CanvasTexture(cv); ctex.colorSpace = B.THREE.SRGBColorSpace;
        H.certs = []; for (let r = 0; r < 5; r++) { const z = -0.9 - r * 0.6, y = r * 0.36; if (r) B.box(6.4, y, 0.6, r % 2 ? "#e8dcc8" : "#d8ccb8", 0, 0, z);
          for (let i = 0; i < 10; i++) { const g = B.dyn(B.grp(-2.7 + i * 0.6, y, z, 0, 1)); B.plate(0.46, 0.64, ctex, 0, 0.32, 0, { in: g, d: 0.02, edge: "#8a6a2a" }); H.certs.push({ g, r, i }); } }
        H.cert = live(B, 1.5, 1.9, 0, 1.75, 0.6, certPaint, { frame: "#8a6a2a", init: { v: "500" } });
        B.lamp(0, 5, 3, "#fff0d8", 1.6, 16);
      },
    },
    shots: (() => {
      const tFirst = W(0, "first"), tOne0 = W(0, "one"), tLoan = W(0, "loan"), tSink = W(0, "sink"), tYou0 = W(0, "you."),
        tAms = W(1, "Amsterdam,"), t1774 = W(1, "seventeen"), tBroker = W(1, "Broker"), tAbr = W(1, "Abraham"), tUnity = W(1, "Unity"), tStrength = W(1, "Strength."),
        tYour2 = W(2, "Your"), tFifty2 = W(2, "fifty"), tRussia = W(2, "Russia"), tWest = W(2, "West"), tIndies = W(2, "Indies."),
        tIts3 = W(3, "It's"), tRisk = W(3, "risk"), tMap = W(3, "map."),
        tThen = W(4, "Then,"), t1780 = W(4, "eighty,"), tWar = W(4, "war"), tEngland = W(4, "England."),
        tAnd5 = W(5, "And"), tFall = W(5, "fall"), tTog = W(5, "together,"), tReh = W(5, "rehearsed."),
        tThe6 = W(6, "The"), tCut = W(6, "cut."), tPrice6 = W(6, "price"), tSinks = W(6, "sinks."),
        tSo7 = W(7, "So"), tFifty7 = W(7, "fifty"), tOnce = W(7, "once?"),
        tYou8 = W(8, "You"), tFifty8 = W(8, "fifty"), tCartons8 = W(8, "cartons,"), tAll8 = W(8, "all"), tTruck8 = W(8, "truck."),
        tMost = W(9, "Most"), tPlant = W(9, "plantation"), tPaid = W(9, "paid"), tShip = W(9, "ship"), tAcross = W(9, "across"), tBlocked = W(9, "blocked."),
        tFifty10 = W(10, "Fifty"), tOne10 = W(10, "One"), tTruck10 = W(10, "truck."),
        tBy = W(11, "By"), t1811 = W(11, "eleven,"), tFive11 = W(11, "five"), tQuarter = W(11, "quarter."),
        tIn12 = W(12, "In"), t1824 = W(12, "twenty-four,"), tPays = W(12, "pays"), t561 = W(12, "sixty-one."), tThe12 = W(12, "The"), tLate = W(12, "late."), tIt12 = W(12, "It", 1), tArrived = W(12, "arrived."),
        tFollow = W(13, "Follow");

      const office = (o = {}) => { H.map.draw({ pins: o.pins ?? 4, title: o.pins !== 0 }); H.board.draw({ v: o.v ?? 500, down: !!o.down }); H.banner.draw({ k: o.k ?? 1, glow: !!o.glow }); H.bag.visible = !!o.bag; };
      const stage = (o = {}) => { const fallF = o.fallF; for (const c of H.certs) { c.g.visible = o.certs !== false; let rise = 1;
          if (o.riseF != null) rise = E.back(E.prog(o.f, o.riseF + c.r * 4 + c.i * 0.6, o.riseF + c.r * 4 + c.i * 0.6 + 8)); c.g.scale.y = Math.max(0.01, rise);
          c.g.rotation.x = fallF != null ? -(Math.PI / 2) * E.easeIn(E.prog(o.f, fallF, fallF + 9)) : 0; }
        H.cert.p.visible = !!o.cert; H.cert.draw({ v: o.v ?? "500", red: !!o.red }); H.cert.p.scale.set(o.cs ?? 1, o.cs ?? 1, 1); };
      const tr = (o = {}) => { const t = H.truck; t.g.position.set(1.2, 0, o.z ?? 0); t.cartons.forEach((c, i) => (c.visible = i < (o.n ?? 50))); const sp = o.spin ?? 0; t.wheels.forEach((w) => (w.rotation.x = sp));
        t.body.rotation.x = o.pitch ?? 0; H.barrier.visible = !!o.barrier; H.stack.visible = !!o.stack; };
      const bob = (s, f, k = 1) => { s.rotation.z = 0.04 * k * Math.sin(f * 0.08); s.position.y = 0.06 * k * Math.sin(f * 0.06); };

      return [
        // 0 · frame 0: the camera swoops down the ship's mast to Joost on the dock, a share certificate in hand — FUND No. 1
        { set: "harbor", f: 0, light: "day", steady: true,
          cam: CAM.keys([[0, { p: [-4.5, 9.5, 4.5], t: [-5.5, 7, -6], fov: 50 }], [0.5, { p: [1.6, 3.2, 8.6], t: [0.2, 1.8, 3.4], fov: 46 }], [1, { p: [1.0, 2.3, 7.4], t: [0.3, 1.7, 3.5], fov: 42 }]]),
          act: (S, u, f) => { bob(H.hship, f); H.boat.visible = false; S.actor("joost", { x: 0.3, y: 0.8, z: 3.5, expr: "grin", prop: "paper", look: 0.1 });
            S.pop("label", tFirst + 2, 50, { x: 0.3, y: 3.15, z: 3.4, w: 1.9, h: 0.42, text: "FIRST MUTUAL FUND", bg: GOLD, col: INK, hold: true }); } },
        // 1 · one bad loan couldn't sink you: the BAD LOAN paper boat sinks beside the dock; Joost shrugs, unbothered
        { set: "harbor", word: [0, "one"], lead: 3, light: "day", cam: CAM.fit([1.6, 1.3, 3.4], { w: 2.8, a0: 32, a1: 24, elev: 8, push: 0.1 }),
          act: (S, u, f) => { bob(H.hship, f); const k = E.prog(f, tSink - 6, tYou0 + 8); H.boat.position.y = 0.05 - 0.7 * E.easeIn(k); H.boat.rotation.z = 0.5 * k;
            S.actor("joost", { x: 0.3, y: 0.8, z: 3.5, expr: f > tSink ? "smile_closed" : "grin", prop: f > tSink ? "shrug" : "paper", look: 0.5 });
            S.pop("puff", tSink + 2, 18, { x: 2.6, y: 0.2, z: 3.4, w: 0.9, h: 0.4, pop: false }); } },
        // 2 · Amsterdam, 1774: whip into Van Ketwich's Delft-blue office
        { set: "office", word: [1, "Amsterdam,"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([0.4, 2.0, -2.2], { w: 5.4, a0: -14, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { office({ pins: 0 }); S.actor("ketwich", { x: 0.5, z: -1.6, expr: "smile", look: 0.1 });
            S.pop("label", t1774 - 2, 60, { x: 0.4, y: 2.95, z: -1.6, w: 2.1, h: 0.42, text: "AMSTERDAM · 1774", bg: CREAM, col: DELFT, hold: true }); } },
        // 3 · Broker Abraham van Ketwich: medium on the broker, arms open
        { set: "office", word: [1, "Broker"], lead: 3, light: "office", cam: CAM.fit([0.5, 1.4, -1.6], { w: 2.2, a0: 12, a1: 6, elev: 4, push: 0.12 }),
          act: (S, u, f) => { office({ pins: 0 }); S.actor("ketwich", { x: 0.5, z: -1.6, expr: "grin", prop: f > tAbr ? "wave" : null, wave: 0.5 + 0.5 * Math.sin(f * 0.3), look: 0 });
            S.pop("label", tAbr - 2, 54, { x: 0.5, y: 2.35, z: -1.4, w: 2.0, h: 0.34, text: "ABRAHAM VAN KETWICH", bg: "#6a2a3a", col: GOLD, hold: true }); } },
        // 4 · calls it Unity Makes Strength: insert, the banner spells itself out and glows
        { set: "office", word: [1, "Unity"], lead: 4, light: "office", steady: true, coc: 10, cam: CAM.fit([0.4, 3.5, -3.4], { w: 2.5, a0: -4, a1: 4, e0: -4, e1: -2, push: 0.06 }),
          act: (S, u, f) => { office({ pins: 0, k: E.prog(f, tUnity - 2, tStrength + 6), glow: f > tStrength + 6 }); S.pop("sparks", tStrength + 6, 14, { x: 0.4, y: 3.62, z: -3.2, w: 2.0, h: 0.5 }); } },
        // 5 · Your money's spread: Joost pours coins into the broker's hands
        { set: "office", word: [2, "Your"], lead: 2, light: "office", cam: CAM.fit([0, 1.4, -1.2], { w: 2.8, a0: -16, a1: -8, elev: 5, push: 0.1 }),
          act: (S, u, f) => { office({ pins: 0 }); S.actor("joost", { x: -0.6, z: -0.9, expr: "grin", prop: "hold", look: 0.6 }); S.actor("ketwich", { x: 0.6, z: -1.4, expr: "smile", prop: "hold", look: -0.6 });
            for (let i = 0; i < 4; i++) S.pop("coin", tYour2 + 4 + i * 6, 12, { x: 0, y: 1.3 + 0.1 * i, z: -1.0, w: 0.2, h: 0.2, rise: 0.3 }); } },
        // 6 · over fifty bonds: push through into the teal stage, fifty BOND certificates pop up on the risers
        { set: "stage", word: [2, "fifty"], lead: 3, trans: "zoom", light: K.backdrop(TEAL), cam: CAM.fit([0, 1.1, -2.0], { w: 4.6, a0: -8, a1: 4, elev: 12, push: 0.08 }),
          act: (S, u, f) => { stage({ f, riseF: tFifty2 - 3 }); S.pop("label", tFifty2 + 6, 26, { x: 0, y: 2.7, z: -1.6, w: 1.5, h: 0.4, text: "50 BONDS", bg: GOLD, col: INK, hold: true }); } },
        // 7 · from Russia to the West Indies: whip to the wall map, pins pop
        { set: "office", word: [2, "Russia"], lead: 4, trans: "whip", dir: -1, light: "office", steady: true, coc: 10, cam: CAM.fit([-2.6, 2.35, -3.4], { w: 3.0, a0: -6, a1: 4, elev: 2, push: 0.08 }),
          act: (S, u, f) => { const n = f < tRussia ? 0 : f < tRussia + 6 ? 1 : f < tRussia + 10 ? 2 : f < tWest - 2 ? 3 : 4; office({ pins: n });
            S.pop("ring", tWest, 16, { x: -2.6 - 0.8, y: 2.35 - 0.34, z: -3.3, w: 0.5, h: 0.5 }); } },
        // 8 · even the risk needs a map: the little grey RISK imp squints at an upside-down map, lost
        { set: "office", word: [3, "It's"], lead: 2, light: "office", cam: CAM.fit([-2.4, 1.3, -2.2], { w: 2.6, a0: 18, a1: 10, elev: 5, push: 0.1 }),
          act: (S, u, f) => { office({ pins: 4 }); S.actor("risk", { x: -2.4, z: -2.2, expr: f > tMap - 4 ? "dazed" : "nervous", prop: "paper", look: 0.3, headTilt: 0.2 * Math.sin(f * 0.15) });
            S.pop("label", tRisk - 2, 40, { x: -2.4, y: 1.75, z: -2.0, w: 0.7, h: 0.3, text: "RISK", bg: "#4a4a58", col: CREAM, hold: true });
            S.pop("question", tMap - 6, 26, { x: -2.0, y: 1.9, z: -2.1, w: 0.35, h: 0.45 }); S.pop("question", tMap, 20, { x: -2.8, y: 1.95, z: -2.1, w: 0.3, h: 0.4 }); } },
        // 9 · Then, in 1780: smash to the stormy sea, the Dutch merchant ship pitching — 1780
        { set: "sea", word: [4, "Then,"], trans: "smash", light: "storm", cam: CAM.fit([0, 3.2, -6], { w: 13, a0: 18, a1: 10, elev: 6, push: 0.06 }),
          act: (S, u, f) => { bob(H.mship, f, 2.5); H.war.forEach((w) => (w.visible = false));
            S.pop("label", t1780 - 4, 40, { x: 0, y: 9.5, z: -5, w: 3.2, h: 1.1, text: "1780", bg: CREAM, col: RED, hold: true }); } },
        // 10 · war breaks out with England: warships rise out of the fog behind her — WAR!
        { set: "sea", word: [4, "war"], lead: 3, light: (u) => K.mixLight(K.light("storm"), K.light("danger"), 0.35 * E.ss(u)), cam: CAM.fit([0, 5, -16], { w: 24, a0: -8, a1: 2, elev: 4, push: 0.06 }),
          act: (S, u, f) => { bob(H.mship, f, 2.5); H.war.forEach((w, i) => { w.visible = true; bob(w, f + i * 20, 1.5); w.position.y += -6 * (1 - E.back(E.prog(f, tWar + i * 4, tWar + 12 + i * 4))); });
            S.kick(tWar + 2, 0.12); S.pop("impact", tEngland - 2, 26, { x: 0, y: 9, z: -14, w: 6, h: 3.2, text: "WAR!" }); } },
        // 11 · your fifty bonds fall together, like they'd rehearsed: the whole choir topples at once; Joost in front
        { set: "stage", word: [5, "And"], trans: "whip", dir: 1, light: K.backdrop(TEAL), cam: CAM.fit([0, 1.2, -0.6], { w: 3.8, a0: 8, a1: -2, elev: 9, push: 0.08 }),
          act: (S, u, f) => { stage({ f, fallF: tFall }); S.actor("joost", { x: 0, z: 0.4, expr: f > tFall + 4 ? "shock" : "smile", prop: f > tFall + 4 ? "fists" : null, look: f > tFall ? -0.9 : 0 });
            S.kick(tFall + 9, 0.12); S.pop("puff", tFall + 9, 18, { x: 0, y: 0.5, z: -1.8, w: 5.6, h: 0.6, pop: false });
            S.say("All at once?!", tReh - 12, 34, { x: 0.8, y: 2.25, z: 0.5, tail: "left" }); } },
        // 12 · The dividend's cut: back in the office, a red DIVIDEND CUT stamp slams onto the broker's desk
        { set: "office", word: [6, "The"], lead: 2, trans: "whip", dir: -1, light: "office", cam: CAM.fit([0.5, 1.3, -1.8], { w: 2.4, a0: -12, a1: -6, elev: 8, push: 0.1 }),
          act: (S, u, f) => { office({}); S.actor("ketwich", { x: 0.5, z: -1.5, expr: f > tCut ? "nervous" : "neutral", prop: "paper", look: 0.1 });
            S.kick(tCut + 2, 0.1); S.pop("label", tCut, 40, { x: 0.5, y: 2.3, z: -1.2, w: 1.7, h: 0.42, text: "DIVIDEND CUT", bg: RED, col: CREAM, hold: true }); S.pop("sweat", tCut + 6, 24, { x: 0.75, y: 1.75, z: -1.3, w: 0.22, h: 0.22, pop: false }); } },
        // 13 · The price sinks: insert on the price board, the number drops with a red arrow
        { set: "office", word: [6, "price"], lead: 3, light: "office", steady: true, coc: 11, cam: CAM.fit([2.9, 2.3, -3.4], { w: 2.3, a0: 6, a1: 0, elev: 0, push: 0.08 }),
          act: (S, u, f) => { const v = Math.round(E.lerp(500, 350, E.ss(E.prog(f, tSinks - 4, tSinks + 12))) / 5) * 5; office({ v, down: f > tSinks - 4 }); } },
        // 14 · So how do fifty bonds go down at once? Night on the dock, Joost alone under the lamp
        { set: "harbor", word: [7, "So"], trans: "dissolve", light: "night", cam: CAM.fit([0.6, 1.5, 4.4], { w: 2.6, a0: 22, a1: 14, elev: 4, push: 0.12 }),
          act: (S, u, f) => { bob(H.hship, f); H.boat.visible = false; S.actor("joost", { x: 0.4, y: 0.8, z: 4.4, expr: "nervous", prop: "chin", look: -0.2 });
            S.pop("question", tFifty7, 30, { x: 0.9, y: 2.75, z: 4.4, w: 0.4, h: 0.5 }); S.pop("question", tOnce - 4, 26, { x: -0.1, y: 2.85, z: 4.4, w: 0.35, h: 0.45 }); } },
        // 15 · You see, it's like fifty eggs: whip to a sunny country road, Dirk loads his red egg truck
        { set: "road", word: [8, "You"], trans: "whip", dir: 1, light: "day", cam: CAM.fit([2.2, 1.4, 0.4], { w: 5.0, a0: 34, a1: 24, elev: 6, push: 0.08 }),
          act: (S, u, f) => { tr({ n: 20, stack: true }); S.actor("dirk", { x: 3.3, z: 1.3, expr: "grin", prop: "hold", look: -0.4 }); } },
        // 16 · fifty eggs in fifty cartons: insert on the truck bed, cartons land one by one — 50 CARTONS
        { set: "road", word: [8, "fifty"], lead: 3, light: "day", steady: true, coc: 10, cam: CAM.fit([1.2, 0.9, -1.0], { w: 2.4, a0: 200, a1: 192, e0: 40, e1: 34, push: 0.06 }),
          act: (S, u, f) => { const n = 20 + Math.floor(30 * E.prog(f, tFifty8, tCartons8 + 8)); tr({ n, stack: true });
            S.pop("label", tCartons8, 30, { x: 1.2, y: 1.45, z: -1.6, w: 1.3, h: 0.34, text: "50 CARTONS", bg: CREAM, col: INK, hold: true }); } },
        // 17 · all loaded on one truck: wide, Dirk proud beside the full truck — ONE TRUCK
        { set: "road", word: [8, "all"], lead: 2, light: "day", cam: CAM.fit([1.6, 1.3, 0.6], { w: 5.0, a0: 24, a1: 16, elev: 6, push: 0.08 }),
          act: (S, u, f) => { tr({}); S.actor("dirk", { x: 2.8, z: 1.8, expr: "laugh", prop: "point", look: -0.6 });
            S.pop("label", tTruck8 - 2, 30, { x: 1.2, y: 2.4, z: 0.6, w: 1.3, h: 0.38, text: "ONE TRUCK", bg: RED, col: CREAM, hold: true }); S.say("One trip!", tAll8 + 4, 24, { x: 2.3, y: 2.35, z: 1.8, tail: "right" }); } },
        // 18 · Most were plantation loans: whip to the West Indies shore, crates by the planter house — PLANTATION LOANS
        { set: "plantation", word: [9, "Most"], trans: "whip", dir: -1, light: "noon", cam: CAM.fit([0.4, 1.4, -4], { w: 6.0, a0: -10, a1: 0, elev: 6, push: 0.08 }),
          act: (S, u, f) => { bob(H.pship, f); S.pop("label", tPlant, 44, { x: 0.4, y: 2.9, z: -3.2, w: 2.3, h: 0.42, text: "PLANTATION LOANS", bg: GREEN, col: CREAM, hold: true }); } },
        // 19 · paid by ship: long lens to the ship offshore, gold coins rising from the crates toward it
        { set: "plantation", word: [9, "paid"], lead: 3, light: "noon", cam: CAM.fit([2.6, 3.0, -16], { w: 12, a0: 14, a1: 8, elev: 3, push: 0.05 }),
          act: (S, u, f) => { bob(H.pship, f); for (let i = 0; i < 3; i++) S.pop("coin", tPaid + i * 5, 14, { x: 1.2 + i * 1.2, y: 2 + i * 0.6, z: -12 - i * 3, w: 0.7, h: 0.7, rise: 1.0 }); } },
        // 20 · across the sea the war just blocked: the merchant ship stops dead before the line of warships — BLOCKED
        { set: "sea", word: [9, "across"], trans: "whip", dir: 1, light: K.light("storm", { sat: 0.8 }), cam: CAM.fit([0, 4.0, -15], { w: 26, a0: 24, a1: 16, elev: 5, push: 0.06 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tAcross, tBlocked)); H.mship.position.z = -6 - 6 * k; bob(H.mship, f, 2); H.war.forEach((w, i) => bob(w, f + i * 20, 1.5));
            S.kick(tBlocked, 0.14); S.pop("impact", tBlocked, 28, { x: 0, y: 8.5, z: -12, w: 6.5, h: 3.0, text: "BLOCKED" }); } },
        // 21 · Fifty cartons: back on the road, insert on the full bed
        { set: "road", word: [10, "Fifty"], lead: 2, trans: "dissolve", light: "day", steady: true, coc: 10, cam: CAM.fit([1.2, 0.95, -1.0], { w: 2.2, a0: 160, a1: 168, e0: 36, e1: 32, push: 0.06 }),
          act: (S, u, f) => { tr({}); } },
        // 22 · One truck: the truck stops nose-first at a ROAD CLOSED barrier; Dirk's jaw drops
        { set: "road", word: [10, "One"], lead: 2, trans: "smash", light: "day", cam: CAM.fit([1.2, 1.2, -6.5], { w: 6.0, a0: 150, a1: 156, elev: 8, push: 0.05 }),
          act: (S, u, f) => { const k = E.prog(f, S.a, tTruck10 + 2); tr({ z: -6.8 - 0.6 * E.easeOut(k), barrier: true, pitch: f > tTruck10 && f < tTruck10 + 8 ? 0.04 * Math.sin((f - tTruck10) * 1.2) : 0 });
            S.actor("dirk", { x: 3.0, z: -7.4, expr: "shock", prop: "fists", look: 0.6 }); S.kick(tTruck10 + 2, 0.1); } },
        // 23 · By 1811: flash forward, the dusty office, Joost (grey wig now) clutching his share — 1811, board 125
        { set: "office", word: [11, "By"], trans: "flash", light: K.light("office", { sat: 0.7 }), cam: CAM.fit([0.5, 1.7, -1.4], { w: 3.4, a0: 14, a1: 6, elev: 5, push: 0.1 }),
          act: (S, u, f) => { office({ v: 125, down: true }); S.actor("joost", { x: 0.4, z: -1.0, expr: "dazed", prop: "paper", look: 0.4 });
            S.pop("label", t1811 - 4, 44, { x: 0.4, y: 2.7, z: -1.0, w: 1.2, h: 0.42, text: "1811", bg: CREAM, col: RED, hold: true }); } },
        // 24 · your five hundred guilder share trades at a quarter: the giant certificate shrinks to a quarter of its size — 25%
        { set: "stage", word: [11, "five"], lead: 3, trans: "whip", dir: -1, light: K.backdrop("#173a44"), steady: true, cam: CAM.fit([0, 1.75, 0.6], { w: 2.6, a0: -4, a1: 4, elev: 2, push: 0.05 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tQuarter - 14, tQuarter + 4)); stage({ certs: false, cert: true, v: k > 0.5 ? "125" : "500", red: k > 0.5, cs: E.lerp(1, 0.5, k) });
            S.pop("label", tQuarter, 30, { x: 0, y: 2.5, z: 0.7, w: 0.9, h: 0.42, text: "25%", bg: RED, col: CREAM, hold: true }); S.kick(tQuarter, 0.06); } },
        // 25 · In 1824 it closes: the office again, the old broker hands Joost a money bag — 1824
        { set: "office", word: [12, "In"], trans: "dissolve", light: "golden", cam: CAM.fit([0.1, 1.4, -1.2], { w: 3.0, a0: -10, a1: -4, elev: 5, push: 0.1 }),
          act: (S, u, f) => { office({ v: 125, bag: true }); S.actor("ketwich", { x: 0.7, z: -1.4, expr: "smile", prop: "hold", look: -0.5 }); S.actor("joost", { x: -0.6, z: -0.9, expr: "neutral", look: 0.6 });
            S.pop("label", t1824 - 4, 40, { x: 0.1, y: 2.45, z: -1.0, w: 1.2, h: 0.42, text: "1824", bg: CREAM, col: GREEN, hold: true }); } },
        // 26 · pays five hundred sixty-one: insert on the board, 125 rolls up to 561, coins burst
        { set: "office", word: [12, "pays"], lead: 3, light: "golden", steady: true, coc: 11, cam: CAM.fit([2.9, 2.3, -3.4], { w: 2.3, a0: -6, a1: 0, elev: 0, push: 0.1 }),
          act: (S, u, f) => { const v = Math.round(E.lerp(125, 561, E.ss(E.prog(f, tPays, t561 + 2)))); office({ v: f > t561 - 2 ? 561 : v });
            for (let i = 0; i < 5; i++) S.pop("coin", t561 - 2 + i * 3, 14, { x: 2.3 + i * 0.3, y: 1.8, z: -3.1, w: 0.25, h: 0.25, rise: 0.6 }); S.pop("sparks", t561 + 2, 14, { x: 2.9, y: 2.3, z: -3.2, w: 1.8, h: 1.2 }); } },
        // 27 · The truck was late: sunset road, the dusty truck rolls on toward us — LATE
        { set: "road", word: [12, "The"], lead: 2, trans: "whip", dir: 1, light: "sunset", cam: CAM.fit([1.2, 1.3, -10], { w: 7.5, a0: 28, a1: 22, elev: 5, push: 0.04 }),
          act: (S, u, f) => { tr({ z: -16 + 9 * u, spin: f * 0.4 }); S.pop("label", tLate - 2, 22, { x: 1.2, y: 2.9, z: -14.5 + 9 * u, w: 0.9, h: 0.38, text: "LATE", bg: CREAM, col: RED, hold: true }); } },
        // 28 · It still arrived. — the truck screeches up to the farm market and stops dead on "arrived." (ARRIVED!)
        { set: "road", word: [12, "It", 1], lead: 1, trans: "smash", light: "golden", cam: CAM.fit([0, 1.3, -1.0], { w: 6.4, a0: 36, a1: 30, elev: 7, push: 0.05 }),
          act: (S, u, f) => { const k = E.prog(f, S.a, tArrived); const z = E.lerp(-9, -1.2, E.easeOut(k)); const jolt = f > tArrived && f < tArrived + 10 ? 0.07 * Math.sin((f - tArrived) * 1.1) * (1 - (f - tArrived) / 10) : 0;
            tr({ z, spin: z * 2.6, pitch: jolt }); S.actor("dirk", { x: -2.6, z: 0.6, expr: f > tArrived ? "laugh" : "grin", prop: f > tArrived ? "up" : "point", look: 0.5 });
            S.kick(tArrived, 0.2); S.pop("impact", tArrived, 26, { x: 1.2, y: 2.8, z: -0.8, w: 2.4, h: 1.2, text: "ARRIVED!" }); S.pop("confetti", tArrived, 30, { x: 1.0, y: 2.2, z: -1.0, w: 4, h: 2 }); } },
        // 29 · Follow…: calm golden evening on the Amsterdam dock; Joost faces us and points up at the card, framed low
        { set: "harbor", word: [13, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.3, 2.45, 3.6], { w: 2.6, a0: 8, a1: 6, elev: 2, push: 0.03 }),
          act: (S, u, f) => { bob(H.hship, f); H.boat.visible = false; S.actor("joost", { x: 0.3, y: 0.8, z: 3.8, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
