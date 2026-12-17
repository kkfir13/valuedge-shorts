// "The Bubble That Built a Hospital" — Thomas Guy (1644-1724), London bookseller and Bible printer, had bought Royal Navy
// seamen's pay tickets; in 1711 they became South Sea Company stock. He held for the steady government payment and sold
// into the 1720 bubble (shares ~£128 in January, ~£1,000 by summer, under £200 by autumn) for more than £200,000, then
// founded Guy's Hospital for about 400 poor patients (died Dec 1724, before it opened). Sources: Wikipedia (Thomas Guy,
// South Sea Company), PMC 3072263, National Archives blog, Gresham lecture (H. Paul), GSTT Foundation historical report,
// EBSCO, British History Online, Hektoen International.
// Invented for illustration: Ned (you), the barber, his cat, the coffee house, the strangers, the cow and herd, all signs.
// Worlds: a golden Georgian street with a giant floating soap bubble (frame 0) that pops over the hospital courtyard; an
// 18th-century coffee house with a chalk price board; Guy's corner Bible shop; a grey naval dock (time jump); a green
// meadow with a milk cow and a whole herd (analogy); a teal "interest tap and price balloon" stage (mechanism, push-through);
// the hospital ward with rows of beds (twist).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#c8383a", GREEN = "#2f8a52", NAVY = "#1c2a52", TEAL = "#1f6f6a", STONE = "#e6dcc4";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;

  // ---- painters ----
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#1f2a24"; c.fillRect(0, 0, w, h); c.strokeStyle = "#8a6a3a"; c.lineWidth = 20; c.strokeRect(10, 10, w - 20, h - 20); ctr(c);
    c.fillStyle = "#efe8d8"; c.font = font(h, 0.13, true); c.fillText("SOUTH SEA STOCK", w / 2, h * 0.2);
    c.fillStyle = q.col ?? "#ffe08a"; c.font = font(h, 0.36, true); c.fillText("£" + (q.v ?? 128).toLocaleString("en-GB"), w / 2, h * 0.58);
    c.fillStyle = "#cfc8b8"; c.font = font(h, 0.1, true); c.fillText(q.note ?? "PRICE PER SHARE", w / 2, h * 0.87); };
  const certPaint = (c, w, h, q) => { c.fillStyle = "#f3e7c8"; c.fillRect(0, 0, w, h); c.strokeStyle = "#7a5a2a"; c.lineWidth = 16; c.strokeRect(16, 16, w - 32, h - 32); c.lineWidth = 4; c.strokeRect(40, 40, w - 80, h - 80); ctr(c);
    if (q.ticket) { c.fillStyle = NAVY; c.font = font(h, 0.13, true); c.fillText("SEAMAN'S PAY TICKET", w / 2, h * 0.32); c.fillStyle = INK; c.font = font(h, 0.24); c.fillText("I.O.U.", w / 2, h * 0.64); return; }
    c.fillStyle = "#7a2a2a"; c.font = font(h, 0.15, true); c.fillText("SOUTH SEA", w / 2, h * 0.3); c.fillText("COMPANY STOCK", w / 2, h * 0.5);
    c.fillStyle = INK; c.font = font(h, 0.09, true); c.fillText("ONE SHARE · 1720", w / 2, h * 0.75); };

  // primitive animals
  const cow = (B, x, z, ry = 0, s = 1) => { const g = B.dyn(B.grp(x, 0, z, ry, s));
    for (const [lx, lz] of [[-0.5, -0.2], [-0.5, 0.2], [0.5, -0.2], [0.5, 0.2]]) B.cyl(0.08, 0.07, 0.62, "#f4efe6", lx, 0, lz, { in: g });
    B.box(1.4, 0.62, 0.7, "#f6f2ea", 0, 0.6, 0, { in: g });
    for (const [px, py, pz, r] of [[-0.2, 1.05, 0.33, 0.2], [0.35, 0.85, 0.34, 0.16], [0.1, 1.0, -0.33, 0.2], [-0.45, 0.8, -0.34, 0.14]]) B.ball(r, "#2a2420", px, py, pz, { in: g, sy: 0.3 });
    B.box(0.42, 0.46, 0.42, "#f6f2ea", 0.86, 0.95, 0, { in: g }); B.box(0.22, 0.2, 0.36, "#f0a8a8", 1.1, 0.92, 0, { in: g });
    for (const sz of [-1, 1]) { B.ball(0.05, "#1a1414", 1.05, 1.22, sz * 0.13, { in: g }); B.cone(0.04, 0.18, "#e8dcc0", 0.86, 1.4, sz * 0.16, { in: g }); B.box(0.08, 0.06, 0.22, "#f6f2ea", 0.8, 1.28, sz * 0.3, { in: g }); }
    B.ball(0.14, "#f4a8b0", -0.1, 0.52, 0, { in: g, sy: 0.7 }); B.cyl(0.02, 0.02, 0.6, "#f6f2ea", -0.72, 0.5, 0, { in: g, rz: 0.3 });
    return g; };
  const cat = (B, x, y, z, ry = 0) => { const g = B.dyn(B.grp(x, y, z, ry, 1));
    B.ball(0.16, "#e08a3a", 0, 0.14, 0, { in: g, sy: 1.1 }); B.ball(0.12, "#e08a3a", 0, 0.38, 0.04, { in: g });
    for (const sx of [-1, 1]) { B.cone(0.05, 0.1, "#e08a3a", sx * 0.07, 0.46, 0.04, { in: g }); B.ball(0.022, "#1a1414", sx * 0.045, 0.4, 0.15, { in: g }); }
    B.ball(0.018, "#f08aa0", 0, 0.37, 0.16, { in: g }); B.cyl(0.025, 0.02, 0.35, "#d07a2a", -0.14, 0.04, -0.1, { in: g, rz: -0.9 });
    return g; };

  return {
    cast: {
      ned: { jacket: "#3f6a9a", pants: "#e8dcc0", boots: "#2a1a14", hat: "tricorn", cap: "#2a2420", skin: "#f2c8a0", hair: "#6a3a1a", buttons: GOLD },
      guy: { jacket: "#4a3a2c", pants: "#2e2620", boots: "#1a1414", hat: "wig", cap: "#ece8e0", hair: "#e8e4dc", skin: "#e8b890", buttons: "#c9a44a" },
      barber: { jacket: "#f2efe8", pants: "#4a3a30", boots: "#2a1a14", hat: "wig", cap: "#dcd4c4", hair: "#d8d0c0", skin: "#d89a6a", moustache: "#7a5a3a" },
      sailor: { jacket: NAVY, pants: "#e8e4dc", boots: "#1a1414", hat: "cap", cap: NAVY, capColor: NAVY, skin: "#c98a5c" },
      stranger: { jacket: "#7a2a3a", pants: "#2a2d38", boots: "#1a1414", hat: "tricorn", cap: "#1a1a22", skin: "#f0c09a", buttons: GOLD },
      statue: { jacket: "#8a6a3a", pants: "#8a6a3a", boots: "#7a5a30", hat: "hair", hair: "#8a6a3a", skin: "#9a7a4a", buttons: "#8a6a3a" },
    },
    sets: {
      // Georgian street at golden hour: Exchange Alley, Guy's corner Bible shop, the floating bubble, the hospital courtyard at the far end
      street: (B) => {
        B.set.street({ style: ["brick", "shop"], signs: ["COFFEE", "BOOKS", "WIGS", "TEA", "SILKS", "TAILOR", "CANDLES", "MAPS"], ground: "cobble", seed: 17, length: 50, end: false });
        B.plate(3.4, 0.55, B.textTex("EXCHANGE ALLEY", NAVY, CREAM, 1200, 190), 7.4, 4.2, -3, { d: 0.05, ry: -Math.PI / 2 });
        // Guy's shop front (left side, near camera)
        const shop = B.grp(-4.6, 0, 1.5, Math.PI / 2, 1); B.box(4.2, 3.6, 0.3, "panel:#2f4a3a", 0, 0, 0, { in: shop });
        B.plate(3.6, 0.6, B.textTex("T. GUY · BIBLES", "#241726", "#f4e6b8", 1200, 200), 0, 3.0, 0.2, { in: shop, d: 0.05 });
        B.plate(1.4, 1.5, "glass:#ffe8a8:lit", -1.1, 1.5, 0.18, { in: shop, d: 0.03 }); B.plate(1.0, 2.2, "planks:#5a3a24", 0.9, 1.1, 0.18, { in: shop, d: 0.03 });
        for (let i = 0; i < 3; i++) B.box(0.3, 0.4, 0.06, ["#7a2a2a", "#2a3a6a", "#2a5a3a"][i], -1.5 + i * 0.4, 1.0, 0.22, { in: shop });
        H.cart = B.dyn(B.grp(-2.6, 0, 3.4, 0.3, 1)); B.box(1.4, 0.5, 0.9, "planks:#8a5a34", 0, 0.35, 0, { in: H.cart }); for (const sz of [-0.5, 0.5]) B.cyl(0.32, 0.32, 0.08, "#4a3020", -0.2, 0.32, sz, { in: H.cart, rx: Math.PI / 2 });
        for (let i = 0; i < 4; i++) B.prop.moneyBag({ x: -0.4 + (i % 2) * 0.6, y: 0.85, z: -0.2 + Math.floor(i / 2) * 0.4, size: 0.7, in: H.cart });
        for (const [x, z] of [[-3.4, -2], [3.4, -2], [-3.4, -14], [3.4, -14]]) B.prop.lampPost({ x, z, glow: "#ffd890" });
        // the bubble with a share certificate inside
        H.bubble = B.dyn(B.grp(0, 2.6, 0, 0, 1)); B.ball(0.9, "glass:#cfe8f4", 0, 0, 0, { in: H.bubble, seg: 28 });
        H.bcert = live(B, 0.9, 0.6, 0, 0, 0, certPaint, { frame: "#7a5a2a" }); H.bubble.add(H.bcert.p); H.bcert.p.position.set(0, 0, 0);
        // the hospital, at the far end of the street
        const hosp = B.grp(0, 0, -28, 0, 1); B.box(20, 9, 4, "plaster:" + STONE, 0, 0, -2, { in: hosp }); B.box(7, 11.5, 4.4, "plaster:#efe6d2", 0, 0, -1.8, { in: hosp });
        for (let r = 0; r < 2; r++) for (let k = 0; k < 8; k++) if (Math.abs(k - 3.5) > 1.2) B.plate(0.9, 1.4, "glass:#9ab8c8", -8.4 + k * 2.4, 2.4 + r * 3.4, 0.05, { in: hosp, d: 0.03 });
        B.plate(5.4, 0.9, B.textTex("GUY'S HOSPITAL", "#efe6d2", "#3a2a1a", 1400, 230), 0, 9.6, 0.45, { in: hosp, d: 0.04 });
        B.plate(1.8, 3.0, "planks:#4a2e1c", 0, 1.5, 0.45, { in: hosp, d: 0.03 });
        B.prop.pedestal({ x: 0, z: -24, r: 0.8, h: 1.2, col: "#d8ccb0" }); H.statueSpot = [0, 1.2, -24];
        B.box(14, 0.03, 14, "cobble", 0, 0.01, -25, { cast: false });
        B.lamp(0, 6, 2, "#ffd8a0", 0.6, 30);
      },
      // coffee house: wooden panels, chalk price board, counter, the barber and his cat
      coffee: (B) => {
        B.set.room({ style: "saloon", wall: "panel:#6a4428", floor: "planks:#7a5232", w: 10, d: 8, h: 4, windows: [-3.2], door: false });
        H.board = live(B, 2.8, 1.8, 1.0, 2.5, -3.9, boardPaint, { frame: "#5a3a24" });
        B.plate(3.6, 0.5, B.textTex("COFFEE HOUSE · EXCHANGE ALLEY", "#2a1a10", "#f2d38a", 1400, 190), 1.0, 3.7, -3.9, { d: 0.03 });
        B.prop.counter({ x: -1.2, z: -2.2, w: 4.0, h: 1.05 });
        for (let i = 0; i < 3; i++) { B.cyl(0.08, 0.07, 0.14, "#f4efe6", -2.6 + i * 0.5, 1.05, -2.2); }
        B.cyl(0.18, 0.22, 0.4, "metal:#b8863a", -0.2, 1.05, -2.3); B.cone(0.06, 0.3, "metal:#b8863a", 0.05, 1.25, -2.3).rotation.z = -1.0;
        H.cat = cat(B, 0.4, 1.05, -2.1, -0.3);
        H.catPaper = B.dyn(B.plate(0.26, 0.18, B.textTex("BUY", RED, CREAM, 400, 260), 0.62, 1.32, -1.96, { d: 0.01 }));
        B.prop.table({ x: 2.6, z: -0.6, w: 1.6, d: 1.0 }); B.prop.table({ x: -3.0, z: 0.2, w: 1.4, d: 0.9 });
        for (let i = 0; i < 4; i++) B.prop.newspaper({ x: 2.2 + i * 0.25, y: 0.79, z: -0.6, flat: true, text: "STOCK" });
        for (let i = 0; i < 2; i++) B.prop.lamp({ kind: "hang", x: -2.5 + i * 4, y: 4, z: -1.0, col: "#3a2a1a", cord: 0.9, intensity: 2.8 });
        B.lamp(0, 3.4, 2.4, "#ffe0b0", 0.9, 16);
      },
      // naval dock, years earlier: a warship, sailors paid in tickets
      dock: (B) => {
        const hb = B.set.harbor({ shipX: -5.5, crates: ["NAVY", "RUM", "ROPE", "SALT"] }); H.ship = hb.ship;
        B.box(0.8, 0.9, 0.6, "planks:#7a5232", 0.6, 0.8, 1.0); B.box(1.0, 0.06, 0.7, "#5a3a24", 0.6, 1.7, 1.0);
        H.tickets = []; for (let i = 0; i < 5; i++) H.tickets.push(B.dyn(B.plate(0.32, 0.2, B.textTex("I.O.U.", "#f3e7c8", NAVY, 400, 250), 0.3 + i * 0.12, 1.77 + i * 0.012, 1.0, { d: 0.005, rx: -Math.PI / 2 })));
        B.lamp(0, 6, 4, "#e8f0ff", 0.6, 30);
      },
      // green meadow: Ned's milk cow, a pail, a whole herd coming over the hill
      meadow: (B) => {
        B.set.landscape({ kind: "farm", count: 12, seed: 23, clear: 12, hills: true });
        H.cow = cow(B, 0.4, -1.0, 0.2, 1);
        H.pail = B.dyn(B.grp(1.3, 0.4, 0.0, 0, 1)); B.cyl(0.2, 0.16, 0.36, "metal:#b8bcc2", 0, 0, 0, { in: H.pail }); H.milk = B.dyn(B.cyl(0.18, 0.18, 0.02, "#fbfaf6", 0, 0.1, 0, { in: H.pail }));
        H.bigcoin = B.dyn(B.cyl(0.17, 0.17, 0.04, "metal:#f2c14e", 1.3, 9, 0.0, { rx: Math.PI / 2 }));
        H.stump = B.cyl(0.35, 0.4, 0.4, "#7a5232", 1.3, 0, 0.0);
        H.herd = []; for (let i = 0; i < 7; i++) H.herd.push(cow(B, -5 + (i % 4) * 1.9, -6 - Math.floor(i / 4) * 2.2, 0.15 + E.hash(i) * 0.3, 0.8));
        B.prop.fence({ x: 3, z: -3, len: 6 });
        B.lamp(0, 8, 6, "#ffe0a0", 0.8, 40);
      },
      // mechanism stage: a share on a pedestal with an interest tap dripping coins; a PRICE balloon rises far above the value line
      tap: (B) => {
        B.set.stage({ floor: "#123c3a", back: TEAL });
        B.prop.pedestal({ x: -0.6, z: -0.6, r: 0.9, h: 0.9, col: "#e8dcc8" });
        H.scert = live(B, 1.2, 0.8, -0.6, 1.5, -0.6, certPaint, { frame: "#7a5a2a" });
        B.cyl(0.05, 0.05, 0.5, "metal:#c9a44a", 1.15, 0.6, -0.6); B.box(0.2, 0.06, 0.06, "metal:#c9a44a", 1.07, 1.08, -0.6);
        B.plate(1.3, 0.3, B.textTex("STEADY INTEREST", GREEN, CREAM, 800, 180), 1.15, 0.2, -0.05, { d: 0.02 });
        B.cyl(0.32, 0.26, 0.45, "metal:#b8bcc2", 1.15, 0, -0.6);
        // value line
        B.box(5.2, 0.05, 0.05, "#f6f1e4", 0.6, 2.3, -1.4); B.plate(1.8, 0.3, B.textTex("WHAT IT EARNS", CREAM, TEAL, 800, 140), -1.4, 2.55, -1.38, { d: 0.02 });
        // the price balloon
        H.balloon = B.dyn(B.grp(1.9, 2.0, -1.0, 0, 1)); B.ball(0.75, RED, 0, 0.75, 0, { in: H.balloon, sy: 1.15, seg: 24 }); B.cone(0.1, 0.16, RED, 0, -0.12, 0, { in: H.balloon });
        H.string = B.dyn(B.cyl(0.012, 0.012, 1, "#f6f1e4", 1.9, 0, -1.0));
        B.plate(0.9, 0.32, B.textTex("PRICE", RED, CREAM, 500, 180), 0, 0.85, 0.82, { in: H.balloon, d: 0.01 });
        for (let i = 0; i < 26; i++) B.ball(0.04, "#bff0e8", -12 + E.hash(i) * 24, 4 + E.hash(i + 9) * 10, -12 - E.hash(i + 4) * 1.5, { cast: false });
        B.lamp(0, 7, 5, "#d0fff4", 1.0, 24);
      },
      // hospital ward: two rows of beds
      ward: (B) => {
        B.set.room({ style: "home", wall: "plaster:#efe6d2", floor: "planks:#9a7a52", w: 9, d: 14, h: 4.4, windows: [-2.6, 0, 2.6], door: false });
        for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const x = r ? 2.8 : -2.8, z = -5.6 + i * 1.7; B.box(1.9, 0.5, 0.95, "#6a4a2c", x, 0, z); B.box(1.85, 0.16, 0.9, "#f6f4ee", x, 0.5, z); B.box(0.3, 0.12, 0.7, "#ffffff", x + (r ? 0.7 : -0.7), 0.66, z); B.box(1.1, 0.06, 0.92, "#8ab0d0", x + (r ? -0.3 : 0.3), 0.66, z); B.box(0.08, 0.9, 0.95, "#5a3a24", x + (r ? 0.95 : -0.95), 0, z); }
        B.prop.rug({ x: 0, z: -1.5, w: 1.6, d: 11, col: "#7a3a3a" });
        for (let i = 0; i < 3; i++) B.prop.lamp({ kind: "hang", x: 0, y: 4.4, z: -5 + i * 3.5, col: "#3a2a1a", cord: 1.0, intensity: 2.6 });
        B.lamp(0, 3.6, 3, "#fff0d8", 0.9, 20);
      },
    },
    shots: (() => {
      const tOne = W(0, "One"), tHosp = W(0, "hospitals"), tPaid = W(0, "paid"), tStock = W(0, "stock"), tBubble = W(0, "bubble."),
        tPicture = W(1, "Picture"), tSeventeen = W(1, "seventeen"), tSouth1 = W(1, "South"), tThirty = W(1, "thirty"), tPounds = W(1, "pounds."),
        tBy2 = W(2, "By"), tSummer = W(2, "summer,"), tThousand = W(2, "thousand."),
        tYour = W(3, "Your"), tBuying3 = W(3, "buying."), tSo3 = W(3, "So"), tCat = W(3, "cat."),
        tBut = W(4, "But"), tThomas = W(4, "Thomas"), tQuietly = W(4, "quietly"), tSelling = W(4, "selling."),
        tHed = W(5, "He'd"), tSailors = W(5, "sailors'"), tIOUs = W(5, "IOUs"), tNow5 = W(5, "Now"), tShares5 = W(5, "shares."),
        tSo6 = W(6, "So"), tNow6 = W(6, "now,"), tEveryone = W(6, "everyone's"), tBuying6 = W(6, "buying?"),
        tYou7 = W(7, "You"), tCow7 = W(7, "cow"), tMilk7 = W(7, "milk."),
        tStrangers = W(8, "Strangers"), tHerd = W(8, "herd"), tSell8 = W(8, "Sell"), tCow8 = W(8, "cow."),
        tGuy9 = W(9, "Guy"), tSteady = W(9, "steady"), tInterest = W(9, "interest."), tWhen = W(9, "When"), tRan = W(9, "ran"), tPast = W(9, "past"), tHe9 = W(9, "he"), tSold9 = W(9, "sold."),
        tMore = W(10, "More"), tTwo10 = W(10, "two"), tPounds10 = W(10, "pounds."),
        tBy11 = W(11, "By"), tAutumn = W(11, "autumn,"), tBack = W(11, "back"), tUnder = W(11, "under"), tTwo11 = W(11, "two"),
        tHe12 = W(12, "He"), tHospital12 = W(12, "hospital"), tFour = W(12, "four"), tPatients = W(12, "patients."),
        tHe13 = W(13, "He"), tGuessed = W(13, "guessed"), tTop = W(13, "top."), tHe13b = W(13, "He", 1), tKnew = W(13, "knew"), tMilk13 = W(13, "milk"), tWorth = W(13, "worth."),
        tWould = W(14, "Would");

      // ---- helpers ----
      const bubble = (x, y, z, f) => { H.cart.visible = false; H.bubble.position.set(x, y + 0.12 * Math.sin(f * 0.08), z); H.bubble.rotation.y = f * 0.02; H.bubble.visible = true; };
      const price = (v, col, note) => H.board.draw({ v, col, note });
      const balloon = (y, sc = 1) => { H.balloon.position.y = y; H.balloon.scale.setScalar(sc); H.string.scale.y = Math.max(0.01, y); H.string.visible = sc > 0.2; H.balloon.visible = sc > 0.05; };
      const drip = (S, f0, f1) => { for (let t = f0; t < f1; t += 16) S.pop("coin", t, 14, { x: 1.15, y: 0.55, z: -0.6, w: 0.25, h: 0.25, sfx: false }); };
      const herd = (k) => H.herd.forEach((c, i) => { c.position.z = -9 - Math.floor(i / 4) * 2.2 + k * 5; c.position.y = Math.abs(Math.sin(k * 20 + i)) * 0.04; });
      const statue = (S) => S.actor("statue", { x: 0, y: 1.2, z: -24, expr: "smile_closed", prop: "paper", look: 0 });

      return [
        // 0 · frame 0: the camera chases a giant shimmering bubble with a share inside down a golden Georgian street; hook title
        { set: "street", f: 0, light: "golden", cam: CAM.follow((u) => [0, 2.6, 2 - u * 7], [0.6, 0.4, 6.0], [0, 0.5, -1], 46),
          act: (S, u, f) => { bubble(0, 2.6, 2 - u * 7, f); H.bcert.draw({});
            S.pop("label", 0, 62, { x: 0, y: 4.1, z: 1.6 - u * 7, w: 2.4, h: 0.62, text: "A BUBBLE BUILT A HOSPITAL", bg: RED, col: CREAM, hold: true }); S.sfx("whoosh", 1); } },
        // 1 · great hospitals: dissolve down the street to the hospital courtyard, the bubble drifting in, the bronze statue
        { set: "street", word: [0, "hospitals"], trans: "dissolve", light: "golden", cam: CAM.fit([0, 4.5, -27], { w: 14, a0: -6, a1: 2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { bubble(-1.5 + u * 1.5, 5.2, -22.5, f); statue(S); } },
        // 2 · by a stock bubble.: close on the bubble over the statue; it POPS on "bubble."
        { set: "street", word: [0, "stock"], lead: 2, light: "golden", coc: 9, cam: CAM.fit([0, 3.6, -23], { w: 3.6, a0: 8, a1: 2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { if (f < tBubble + 3) bubble(0, 4.2, -23, f); else H.bubble.visible = false; H.cart.visible = false; statue(S);
            S.pop("burst", tBubble + 3, 18, { x: 0, y: 4.2, z: -23, w: 2.2, h: 2.2 }); S.pop("impact", tBubble + 3, 22, { x: 0, y: 5.4, z: -22.8, w: 1.4, h: 0.5, text: "POP!" }); S.kick(tBubble + 3, 0.1); } },
        // 3 · Picture London, 1720: whip up Exchange Alley, Ned (you) in a tricorn strides in
        { set: "street", word: [1, "Picture"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0.2, 1.8, -2], { w: 4.2, a0: -14, a1: -6, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.bubble.visible = false; H.cart.visible = false; S.actor("ned", { x: 0.4, z: -1.2 + u * 0.8, mode: "stroll", phase: f * 0.05, expr: "grin", look: 0.2 });
            S.actor("stranger", { x: -1.4, z: -3.4, expr: "neutral", prop: "paper", look: 0.4 });
            S.pop("label", tSeventeen - 2, 60, { x: 0, y: 3.5, z: -3.0, w: 2.6, h: 0.45, text: "LONDON · 1720", bg: GOLD, col: INK, hold: true });
            S.pop("label", tPicture + 8, 40, { x: 0.4, y: 2.2, z: -0.6, w: 1.4, h: 0.3, text: "NED (YOU)", bg: NAVY, col: CREAM, hold: true }); } },
        // 4 · South Sea shares start near 130 pounds: whip into the coffee house, the chalk board reads £128
        { set: "coffee", word: [1, "South"], trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([0.6, 2.0, -2.6], { w: 4.6, a0: -12, a1: -4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { price(128); S.actor("ned", { x: -0.4, z: -0.8, expr: "neutral", prop: "paper", look: 0.5 }); S.actor("barber", { x: -2.0, z: -2.9, expr: "neutral", look: 0.3 });
            S.pop("ring", tThirty, 22, { x: 1.0, y: 2.4, z: -3.8, w: 2.2, h: 1.2 }); } },
        // 5 · By summer, they're near a thousand.: insert, the board's number rolls up to £1,000, arrow up
        { set: "coffee", word: [2, "By"], lead: 2, light: "lamp", steady: true, coc: 11, cam: CAM.fit([1.0, 2.5, -3.9], { w: 3.2, a0: 4, a1: -4, elev: 0, push: 0.1 }),
          act: (S, u, f) => { const k = E.easeIn(E.prog(f, tSummer, tThousand)); const v = Math.round((128 + k * 872) / 4) * 4; price(k >= 1 ? 1000 : v, k >= 1 ? "#7ee08a" : "#ffe08a");
            S.pop("arrow", tSummer, 40, { x: 2.7, y: 2.6, z: -3.7, w: 0.4, h: 0.8, dir: "up", hold: true }); S.pop("sparks", tThousand + 2, 20, { x: 1.0, y: 2.6, z: -3.7, w: 2.4, h: 1 }); } },
        // 6 · Your barber's buying.: the barber waves a share over the counter, Ned gapes
        { set: "coffee", word: [3, "Your"], lead: 2, trans: "dissolve", light: "lamp", cam: CAM.fit([-1.2, 1.5, -1.8], { w: 3.4, a0: 14, a1: 8, elev: 4, push: 0.08 }),
          act: (S, u, f) => { price(1000, "#7ee08a"); S.actor("barber", { x: -1.6, z: -2.9, expr: "laugh", prop: "paper", look: 0.4 }); S.actor("ned", { x: -0.3, z: -0.9, expr: "shock", look: -0.5 });
            S.say("Buy, buy, buy!", tYour + 2, 32, { x: -1.9, y: 2.4, z: -2.7, w: 1.4, h: 0.46, tail: "right" }); } },
        // 7 · So is his cat.: insert, the cat on the counter with a BUY slip
        { set: "coffee", word: [3, "So"], lead: 2, light: "lamp", steady: true, coc: 12, cam: CAM.fit([0.45, 1.3, -2.1], { w: 1.2, a0: 10, a1: 2, elev: 8, push: 0.1 }),
          act: (S, u, f) => { H.cat.rotation.z = 0.06 * Math.sin(f * 0.2); S.pop("word", tCat, 26, { x: 0.2, y: 1.85, z: -2.0, w: 0.6, h: 0.22, text: "MEOW!", col: GOLD }); } },
        // 8 · But old Bible seller Thomas Guy: whip back to the street, Guy in the doorway of his Bible shop
        { set: "street", word: [4, "But"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([-3.7, 1.5, 1.9], { w: 2.8, a0: 52, a1: 44, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.bubble.visible = false; H.cart.visible = false; S.actor("guy", { x: -3.7, z: 1.9, expr: "smile_closed", prop: "paper", look: 0.4 });
            S.pop("label", tThomas - 2, 60, { x: -3.6, y: 2.35, z: 1.9, w: 1.6, h: 0.32, text: "THOMAS GUY", bg: GOLD, col: INK, hold: true }); } },
        // 9 · is quietly selling.: a buyer hands over coins, Guy hands over the share; SOLD
        { set: "street", word: [4, "quietly"], lead: 2, light: "golden", coc: 9, cam: CAM.fit([-3.1, 1.5, 2.4], { w: 3.0, a0: 30, a1: 22, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.cart.visible = false; S.actor("guy", { x: -4.0, z: 1.8, expr: "smile", prop: "hold", look: 0.6 }); S.actor("stranger", { x: -2.2, z: 2.8, expr: "laugh", prop: "paper", look: -0.6 });
            S.pop("coin", tQuietly, 24, { x: -3.1, y: 1.3, z: 2.5, w: 0.4, h: 0.4 }); S.pop("label", tSelling, 30, { x: -3.1, y: 2.45, z: 2.4, w: 1.0, h: 0.32, text: "SOLD", bg: RED, col: CREAM }); } },
        // 10 · He'd bought sailors' pay IOUs years ago (time jump): grey naval dock, a sailor hands Guy a pay ticket
        { set: "dock", word: [5, "He'd"], trans: "flash", light: "cold", cam: CAM.fit([0.0, 1.9, 1.2], { w: 3.6, a0: 18, a1: 10, elev: 6, push: 0.08 }),
          act: (S, u, f) => { S.actor("sailor", { x: -0.8, y: 0.8, z: 1.4, expr: "grin", prop: "paper", look: 0.4 }); S.actor("guy", { x: 1.2, y: 0.8, z: 1.4, expr: "neutral", prop: "hold", look: -0.4 });
            S.pop("label", tHed, 50, { x: 0, y: 3.2, z: 0.6, w: 1.8, h: 0.34, text: "YEARS EARLIER", bg: NAVY, col: CREAM, hold: true });
            S.pop("label", tIOUs - 2, 40, { x: 0.2, y: 2.75, z: 1.2, w: 2.2, h: 0.32, text: "SAILORS' PAY IOUs", bg: GOLD, col: INK, hold: true }); } },
        // 11 · Now they're South Sea shares.: dissolve to an insert, the pay ticket turns into a South Sea share
        { set: "tap", word: [5, "Now"], lead: 2, trans: "dissolve", light: K.backdrop(TEAL, { hemi: 1.3 }), steady: true, coc: 10, cam: CAM.fit([-0.6, 1.5, -0.6], { w: 1.7, a0: 0, a1: 4, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.scert.draw(f < tShares5 - 6 ? { ticket: true } : {}); balloon(2, 0); H.string.visible = false;
            S.pop("sparks", tShares5 - 6, 20, { x: -0.6, y: 1.5, z: -0.4, w: 1.4, h: 0.8 }); S.pop("label", tShares5 - 4, 40, { x: -0.6, y: 2.2, z: -0.5, w: 1.0, h: 0.26, text: "1711", bg: GOLD, col: INK, hold: true }); } },
        // 12 · So why sell now?: whip to the coffee house, Ned and the barber cheer the board; Ned shrugs at the window
        { set: "coffee", word: [6, "So"], trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([0.2, 1.6, -1.6], { w: 4.0, a0: -16, a1: -8, elev: 4, push: 0.08 }),
          act: (S, u, f) => { price(1000, "#7ee08a"); S.actor("ned", { x: 0.2, z: -0.8, expr: "shock", prop: "shrug", look: 0.1 }); S.actor("barber", { x: -1.4, z: -2.9, expr: "laugh", prop: "fists", look: 0.2 });
            S.say("Why sell?!", tSo6 + 4, 30, { x: -0.6, y: 2.2, z: -0.5, w: 1.1, h: 0.42, tail: "right" }); } },
        // 13 · when everyone's buying?: crane up Exchange Alley, a crowd waving shares, question marks
        { set: "street", word: [6, "everyone's"], lead: 2, light: "golden", cam: CAM.crane([0, 1.8, -4], 8, 2.0, 5.5, 0.1),
          act: (S, u, f) => { H.bubble.visible = false; H.cart.visible = false; for (let i = 0; i < 5; i++) S.actor(["ned", "barber", "stranger", "sailor", "stranger"][i], { key: "c" + i, x: -2.4 + i * 1.2, z: -3.5 - (i % 2) * 1.2, expr: "laugh", prop: "paper", look: 0, wave: (f * 0.05 + i * 0.2) % 1 });
            S.pop("question", tBuying6, 30, { x: 0, y: 4.0, z: -4, w: 0.7, h: 0.9 }); } },
        // 14 · You see, say you own a cow for her milk.: whip to a green meadow, Ned with his cow
        { set: "meadow", word: [7, "You"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0.4, 1.2, -0.6], { w: 3.8, a0: -16, a1: -8, elev: 6, push: 0.08 }),
          act: (S, u, f) => { herd(0); H.bigcoin.visible = false; H.cow.rotation.y = 0.2 + 0.03 * Math.sin(f * 0.1); S.actor("ned", { x: 1.8, z: 0.2, expr: "smile", prop: "point", look: -0.6 });
            S.pop("heart", tCow7, 26, { x: 1.2, y: 1.8, z: -0.8, w: 0.4, h: 0.4 }); } },
        // 15 · for her milk.: insert, the milk pail fills
        { set: "meadow", word: [7, "milk."], lead: 6, light: "golden", steady: true, coc: 12, cam: CAM.fit([1.3, 0.7, 0.0], { w: 1.1, a0: 10, a1: 2, elev: 30, push: 0.1 }),
          act: (S, u, f) => { herd(0); H.bigcoin.visible = false; H.milk.position.y = 0.1 + 0.2 * u; S.pop("label", tMilk7 + 2, 30, { x: 1.3, y: 1.2, z: 0.1, w: 0.7, h: 0.2, text: "MILK", bg: CREAM, col: INK, hold: true }); } },
        // 16 · Strangers offer you a whole herd: strangers arrive, a herd of cows trots over the hill behind them
        { set: "meadow", word: [8, "Strangers"], trans: "dissolve", light: "golden", cam: CAM.fit([-0.2, 1.3, -1.6], { w: 5.0, a0: 12, a1: 6, elev: 6, push: 0.06 }),
          act: (S, u, f) => { herd(E.easeOut(E.prog(f, tStrangers, tHerd + 20))); H.bigcoin.visible = false; S.actor("stranger", { x: -1.0, z: -1.4, expr: "laugh", prop: "point", look: 0.5 });
            S.actor("stranger", { key: "s2", x: -2.0, z: -2.0, expr: "grin", look: 0.4 }); S.actor("ned", { x: 1.8, z: 0.2, expr: "shock", look: -0.6 });
            S.say("A herd for her!", tStrangers + 6, 40, { x: -1.4, y: 2.4, z: -1.2, w: 1.5, h: 0.46, tail: "right" }); } },
        // 17 · Sell the cow.: Ned hands over the rope, grinning; DEAL!
        { set: "meadow", word: [8, "Sell"], lead: 2, light: "golden", coc: 9, cam: CAM.fit([0.6, 1.4, -0.4], { w: 3.0, a0: 24, a1: 16, elev: 4, push: 0.1 }),
          act: (S, u, f) => { herd(1); H.bigcoin.visible = false; S.actor("ned", { x: 1.4, z: 0.2, expr: "laugh", prop: "hold", look: -0.5 }); S.actor("stranger", { x: 0.1, z: 0.6, expr: "grin", prop: "hold", look: 0.5 });
            S.kick(tCow8 + 2, 0.06); S.pop("impact", tCow8 + 2, 22, { x: 0.5, y: 2.4, z: -0.2, w: 1.4, h: 0.5, text: "DEAL!" }); } },
        // 18 · Guy kept them for the government's steady interest: push through the milk pail into the teal mechanism stage
        { set: "tap", word: [9, "Guy"], trans: "zoom", light: K.backdrop(TEAL, { hemi: 1.3 }), cam: CAM.fit([-0.4, 1.6, -0.4], { w: 4.8, a0: -6, a1: 0, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.scert.draw({}); balloon(2.0); S.actor("guy", { x: -1.7, z: 0.5, expr: "smile_closed", prop: "point", look: 0.6 }); drip(S, tGuy9, tWhen + 10);
            S.pop("ring", tSteady, 22, { x: 1.15, y: 0.5, z: -0.4, w: 1.0, h: 1.0 }); } },
        // 19 · When the price ran far past that: the PRICE balloon shoots up far above the line; the camera tilts up with it
        { set: "tap", word: [9, "When"], lead: 2, light: K.backdrop(TEAL, { hemi: 1.3 }), cam: CAM.keys([[0, { p: [0.6, 2.2, 6.6], t: [0.8, 2.2, -0.8], fov: 46 }], [1, { p: [0.6, 3.6, 8.2], t: [1.2, 4.6, -1], fov: 48 }]]),
          act: (S, u, f) => { H.scert.draw({}); balloon(2.0 + 5.0 * E.easeIn(E.prog(f, tRan - 4, tPast + 14))); drip(S, tWhen, tHe9 + 10); S.actor("guy", { x: -0.9, z: 1.2, expr: "stern", look: 0.6 });
            S.pop("arrow", tRan, 40, { x: 3.0, y: 4.0, z: -0.8, w: 0.5, h: 1.0, dir: "up", hold: true }); } },
        // 20 · he sold.: Guy lifts the share and hands it off-stage; SOLD! stamps
        { set: "tap", word: [9, "he"], lead: 3, light: K.backdrop(TEAL, { hemi: 1.3 }), coc: 9, cam: CAM.fit([-1.2, 1.5, -0.2], { w: 2.8, a0: 14, a1: 8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.scert.p.visible = f < tSold9; balloon(7.0); S.actor("guy", { x: -1.4, z: 0.4, expr: f >= tSold9 ? "laugh" : "smile", prop: f >= tSold9 ? "paper" : "hold", look: 0.7 });
            S.kick(tSold9 + 2, 0.08); S.pop("impact", tSold9 + 2, 24, { x: -0.6, y: 2.05, z: 0.6, w: 1.2, h: 0.45, text: "SOLD!" }); } },
        // 21 · More than two hundred thousand pounds.: whip to the street at sunset, a cart heaped with money bags
        { set: "street", word: [10, "More"], trans: "whip", dir: -1, light: "sunset", cam: CAM.fit([-2.9, 1.2, 3.2], { w: 3.6, a0: 40, a1: 30, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.bubble.visible = false; H.cart.visible = true; S.actor("guy", { x: -3.6, z: 2.2, expr: "smile_closed", look: 0.5 });
            for (let i = 0; i < 3; i++) S.pop("coin", tMore + i * 6, 30, { x: -2.6 + i * 0.3, y: 1.8, z: 3.4, w: 0.4, h: 0.4 });
            S.pop("label", tTwo10 - 2, 50, { x: -2.7, y: 2.5, z: 3.2, w: 1.9, h: 0.4, text: "£200,000+", bg: GREEN, col: CREAM, hold: true }); } },
        // 22 · By autumn, the shares were back under two hundred: smash to the stage at storm light, the balloon sags and drops
        { set: "tap", word: [11, "By"], trans: "smash", light: K.backdrop("#2a3a48", { hemi: 1.1 }), cam: CAM.fit([1.0, 2.6, -0.8], { w: 5.6, a0: -6, a1: 0, elev: 6, push: 0.06 }),
          act: (S, u, f) => { H.scert.p.visible = false; const k = E.easeIn(E.prog(f, tAutumn, tBack + 6)); balloon(E.lerp(7.0, 1.0, k), E.lerp(1, 0.45, k));
            S.pop("arrow", tBack, 30, { x: 3.0, y: 3.0, z: -0.8, w: 0.5, h: 1.0, dir: "down" });
            S.pop("label", tTwo11 - 4, 40, { x: 0.6, y: 4.2, z: -1.0, w: 2.2, h: 0.5, text: "UNDER £200", bg: RED, col: CREAM, hold: true }); } },
        // 23 · …under two hundred: the coffee house at night, board shows £190, Ned and the barber dazed, the cat hides
        { set: "coffee", word: [11, "under"], lead: 2, light: "night", cam: CAM.fit([-0.2, 1.6, -1.8], { w: 3.8, a0: 10, a1: 4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { price(190, "#ff6a5a", "AUTUMN 1720"); H.catPaper.visible = false; S.actor("ned", { x: 0.3, z: -0.8, expr: "dazed", look: 0.2 }); S.actor("barber", { x: -1.4, z: -2.9, expr: "pained", look: 0.3 });
            S.fx("sweat", { x: 0.55, y: 1.75, z: -0.7, w: 0.3, h: 0.3 }); } },
        // 24 · He built a hospital (twist, music stops): dissolve to the hospital courtyard in warm light, the statue and the front
        { set: "street", word: [12, "He"], trans: "dissolve", light: "golden", cam: CAM.fit([0, 4.8, -27], { w: 15, a0: 8, a1: 0, elev: 4, push: 0.06 }),
          act: (S, u, f) => { H.bubble.visible = false; H.cart.visible = false; statue(S); S.pop("sparks", tHospital12, 24, { x: 0, y: 9.6, z: -29.4, w: 4, h: 1 }); } },
        // 25 · for four hundred poor patients.: the ward, two long rows of beds
        { set: "ward", word: [12, "four"], lead: 3, light: "interior", cam: CAM.keys([[0, { p: [0.6, 1.7, 4.8], t: [-0.4, 0.5, -4], fov: 54 }], [1, { p: [0.6, 1.6, 3.8], t: [-0.4, 0.5, -4], fov: 52 }]]),
          act: (S, u, f) => { S.pop("label", tFour, 50, { x: 0, y: 3.3, z: -4.5, w: 3.2, h: 0.6, text: "400 PATIENTS", bg: GREEN, col: CREAM, hold: true }); } },
        // 26 · He never guessed the top.: back on the stage, the balloon floats high, Guy shrugs at it
        { set: "tap", word: [13, "He"], lead: 2, trans: "whip", dir: 1, light: K.backdrop(TEAL, { hemi: 1.3 }), cam: CAM.fit([0.4, 3.0, -0.6], { w: 6.4, a0: -10, a1: -4, elev: 6, push: 0.06 }),
          act: (S, u, f) => { H.scert.draw({}); balloon(7.0); S.actor("guy", { x: -1.4, z: 0.4, expr: "smile_closed", prop: "shrug", look: 0.2 });
            S.pop("question", tTop - 4, 30, { x: 1.9, y: 8.9, z: -1.0, w: 0.7, h: 0.9 }); } },
        // 27 · He just knew what the milk was worth. (finale): the meadow, a gold coin drops into the milk pail — CLUNK
        { set: "meadow", word: [13, "He", 1], lead: 2, trans: "dissolve", light: "golden", coc: 9, cam: CAM.fit([0.9, 1.0, 0.3], { w: 2.4, a0: 8, a1: 2, elev: 8, push: 0.08 }),
          act: (S, u, f) => { herd(0); H.milk.position.y = 0.3; const land = tWorth + 4; H.bigcoin.position.y = E.lerp(4.5, 0.85, E.easeIn(E.prog(f, tMilk13, land))); H.bigcoin.visible = f < land + 1;
            H.cow.rotation.y = 0.2; S.actor("guy", { x: 0.3, z: 0.7, expr: f >= land ? "laugh" : "smile", prop: "point", look: 0.6 });
            S.kick(land, 0.2); S.pop("impact", land, 30, { x: 1.3, y: 1.75, z: 0.1, w: 1.4, h: 0.5, text: "CLUNK!" }); S.pop("sparks", land, 20, { x: 1.3, y: 0.95, z: 0.1, w: 0.8, h: 0.5 }); } },
        // 28 · cta: calm golden meadow, Ned low in frame, pleased, pointing up at the card
        { set: "meadow", word: [14, "Would"], lead: 2, steady: true, light: "golden", cam: CAM.fit([1.8, 1.95, 1.0], { w: 2.6, a0: -6, a1: -8, elev: 2, push: 0.03 }),
          act: (S, u, f) => { herd(0); H.bigcoin.visible = false; S.actor("ned", { x: 1.8, z: 1.0, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
