// "Wall Street Built a Second Door" — Clarence Saunders and the 1923 Piggly Wiggly corner.
// Documented: Saunders founded Piggly Wiggly in Memphis in 1916, the first self-service grocery, customers entering through
// a turnstile (Wikipedia; Yahoo/plaque; UPI 1980); bears shorted the stock in late 1922 (~$40); he borrowed about $10 million
// and bought almost all of the 200,000 floating shares (Wikipedia; Global Financial Data; Of Dollars and Data); on March 20,
// 1923 he called for delivery and the price hit 124 (AP dispatch of March 20, 1923; GFD; Wikipedia); the NYSE governors
// suspended trading and gave the shorts about five extra days (AP; Wikipedia; GFD; Time 1929); shares came in from distant
// places and the shorts delivered; Saunders was left with stock and debt and lost Piggly Wiggly (Wikipedia; Time; UPI).
// Invented for illustration: Sam the short seller, the traders and governors' faces, the concert-ticket theatre, the small
// town, the crimson stage with the giant turnstile, the giant cash register and the second door, every sign and set design.
// Worlds: a bright 1916 self-service store (red-and-cream checker floor, product shelves, a turnstile, the pig sign); the
// marble 1923 Exchange floor with a wooden trading post and price board; the governors' blue boardroom with a calendar and
// a RULES book; a red-velvet theatre with a ticket booth (analogy); a small farm town with a post office and a mail car;
// a crimson metaphor stage (giant turnstile, giant register, a door in the dark).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#d8402e", GOLD = "#f2c14e", CREAM = "#f6f1e4", CRIMSON = "#7a1f2b", NAVY = "#24324f", GREEN = "#2f7a4a", CASH = "#6fae5e";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };
  const tx = (B, s, bg, fg, w, h) => B.textTex(s, bg, fg, 1024, Math.round((1024 * h) / w));
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };

  // trading-post price board: q.p price text, q.sub line, q.up/down colour, q.susp
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#1a1d22"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#f4f0e2"; c.font = `bold ${Math.round(h * 0.15)}px Georgia, serif`; c.fillText("PIGGLY WIGGLY", w / 2, h * 0.16);
    if (q.susp) { c.fillStyle = "#ff6a5a"; c.font = `bold ${Math.round(h * 0.2)}px "Arial Black", sans-serif`; c.fillText("TRADING", w / 2, h * 0.47); c.fillText("SUSPENDED", w / 2, h * 0.72); return; }
    c.fillStyle = q.down ? "#ff6a5a" : q.up ? "#7ae08a" : "#f4f0e2"; c.font = `bold ${Math.round(h * 0.42)}px "Arial Black", sans-serif`; c.fillText(q.p ?? "$40", w / 2, h * 0.57);
    c.fillStyle = "#cfd2c8"; c.font = `${Math.round(h * 0.11)}px Georgia, serif`; c.fillText(q.sub ?? "1922", w / 2, h * 0.88); };
  // register display / share counter
  const dispPaint = (c, w, h, q) => { c.fillStyle = "#14261c"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#9cf0a8"; c.font = `bold ${Math.round(h * 0.42)}px "Courier New", monospace`; c.fillText(q.t ?? "$0", w / 2, h * 0.45);
    if (q.s) { c.font = `bold ${Math.round(h * 0.2)}px "Courier New", monospace`; c.fillStyle = "#cfe8d0"; c.fillText(q.s, w / 2, h * 0.82); } };
  // wall calendar
  const calPaint = (c, w, h, q) => { c.fillStyle = CREAM; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, h * 0.28); ctr(c); c.fillStyle = "#ffffff"; c.font = `bold ${Math.round(h * 0.18)}px Georgia, serif`; c.fillText("MARCH 1923", w / 2, h * 0.14);
    c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.55)}px "Arial Black", sans-serif`; c.fillText(String(q.d ?? 21), w / 2, h * 0.66); };

  // product shelf unit: frame + three boards of colourful cans and boxes
  const goods = (B, x, z, ry, w = 2.4, seed = 1) => { const g = B.grp(x, 0, z, ry, 1); B.box(w, 2.0, 0.5, "#efe6d2", 0, 0, -0.05, { in: g });
    const cols = ["#d8402e", "#f2c14e", "#3f8fe0", "#2f7a4a", "#e07a32", "#f4efe2", "#a84a8a", "#8ac0d8"];
    for (let r = 0; r < 3; r++) { const y = 0.25 + r * 0.6; B.box(w, 0.05, 0.5, "#c9b896", 0, y, 0.02, { in: g });
      for (let i = 0; i < 7; i++) { const k = (i * 3 + r * 5 + seed) % cols.length, bx = -w / 2 + 0.2 + i * ((w - 0.4) / 6);
        if ((i + r + seed) % 3 === 0) B.cyl(0.1, 0.1, 0.3, cols[k], bx, y + 0.05, 0.08, { in: g, seg: 12 }); else B.box(0.24, 0.36, 0.22, cols[k], bx, y + 0.05, 0.08, { in: g }); } }
    return g; };
  // turnstile: post + three spinning arms; returns {g, arms}
  const turnstile = (B, x, z, s = 1, col = "#c9a44a") => { const g = B.dyn(B.grp(x, 0, z, 0, s)); B.cyl(0.11, 0.14, 1.0, "metal:#8a9098", 0, 0, 0, { in: g, seg: 14 }); B.ball(0.14, col, 0, 1.0, 0, { in: g });
    const arms = B.dyn(B.grp(0, 0.88, 0, 0, 1, g)); for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2, b = B.box(0.72, 0.07, 0.07, col, 0, 0, 0, { in: arms }); b.position.set(Math.cos(a) * 0.38, 0, Math.sin(a) * 0.38); b.rotation.y = -a; }
    B.box(0.06, 0.9, 1.2, "metal:#8a9098", -0.75, 0, 0, { in: g }); B.box(0.06, 0.9, 1.2, "metal:#8a9098", 0.75, 0, 0, { in: g });
    return { g, arms }; };
  // cash register: body + live display + drawer; returns {g, disp, drawer}
  const register = (B, x, y, z, s, o = {}) => { const g = B.dyn(B.grp(x, y, z, o.ry ?? 0, s)); B.box(0.9, 0.5, 0.7, o.col ?? "#c9a44a", 0, 0.12, 0, { in: g }); B.box(0.9, 0.4, 0.3, o.col ?? "#c9a44a", 0, 0.62, -0.2, { in: g });
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) B.ball(0.04, "#f4efe2", -0.3 + i * 0.2, 0.66, 0.08 + j * 0.08, { in: g });
    const drawer = B.dyn(B.box(0.8, 0.12, 0.6, "#a8842a", 0, 0.0, 0.05, { in: g }));
    const disp = live(B, 0.7, 0.3, x, y + (o.dy ?? 1.18) * s, z - 0.2 * s + 0.16 * s, dispPaint, { frame: "#3a2a1a", init: { t: o.t0 ?? "$0" } }); disp.p.scale.setScalar(s); return { g, disp, drawer }; };

  return {
    cast: {
      clarence: { jacket: "#ece4cc", pants: "#d8ceb2", boots: "#5a3a24", hat: "hair", hair: "#6a584a", skin: "#f0c8a4", buttons: "#c9a44a", pins: true },
      sam: { jacket: "#2f3f63", pants: "#2a2d38", boots: "#1a1a1e", hat: "bowler", cap: "#1d1a26", skin: "#f2cdb0", moustache: "#5a3a24", buttons: "#c9ccd2" },
      t1: { jacket: "#5a3a2a", pants: "#3a3a30", boots: "#1a1a1a", hat: "bowler", cap: "#3a2a20", skin: "#c88a5a" },
      t2: { jacket: "#4a5466", pants: "#2a2d38", boots: "#111111", hat: "hair", hair: "#c8a060", skin: "#f0c8a8", moustache: "#c8a060" },
      t3: { jacket: "#6a2a3a", pants: "#2a2d38", boots: "#111111", hat: "bowler", cap: "#24202a", skin: "#e8b890" },
      gov1: { jacket: "#1d1a26", pants: "#2a2a30", boots: "#111111", hat: "tophat", cap: "#1d1a26", skin: "#f0d0b8", moustache: "#e8e4dc", buttons: "#c9ccd2" },
      gov2: { jacket: "#2a2a34", pants: "#2a2a30", boots: "#111111", hat: "hair", hair: "#d8d4cc", skin: "#e8c0a0", buttons: "#c9ccd2" },
      shopper: { jacket: "#3f8fe0", pants: "#3a3a40", boots: "#3a2418", hat: "bonnet", cap: "#f2c14e", dress: "#3f8fe0", skin: "#f5d0b0" },
      farmer: { jacket: "#4a6a9a", pants: "#3a5a8a", boots: "#4a2e1c", hat: "cowboy", cap: "#c8a060", skin: "#e8b890", moustache: "#8a5a34" },
      widow: { jacket: "#5a3a5a", pants: "#3a3a40", boots: "#2a2a2a", hat: "bonnet", cap: "#5a3a5a", dress: "#5a3a5a", skin: "#f0c8a8" },
    },
    sets: {
      // 1916 Memphis self-service store: checker floor, product shelves, turnstile in front, cashier stand, pig sign
      store: (B) => {
        B.set.room({ style: "kitchen", wall: "plaster:#f4ead0", floor: "tiles:#f4efe2:#d8402e", w: 10, d: 9, h: 4.2, door: false, windows: [-3.4, 3.4] });
        for (const [x, z, s] of [[-2.1, -1.4, 2], [2.1, -1.4, 5], [-2.1, -3.7, 3], [2.1, -3.7, 7]]) goods(B, x, z, 0, 2.0, s);
        for (const sx of [-4.7, 4.7]) goods(B, sx, -0.6, sx < 0 ? Math.PI / 2 : -Math.PI / 2, 3.6, sx < 0 ? 4 : 6);
        H.pigSign = B.dyn(B.plate(4.2, 0.9, tx(B, "PIGGLY WIGGLY", RED, "#ffffff", 4.2, 0.9), 0, 3.5, -4.35, { d: 0.12, edge: GOLD }));
        B.plate(2.2, 0.4, tx(B, "HELP YOURSELF", CREAM, INK, 2.2, 0.4), 0, 2.8, -4.4, { d: 0.03 });
        const t = turnstile(B, 0, 1.4, 1.0); H.turn = t.arms;
        B.prop.counter({ x: 0, z: -2.9, w: 1.8, h: 1.0, col: "panel:#b8402e", top: "#3a2418" });
        const r = register(B, 0.45, 1.0, -2.9, 0.6, { t0: "$0.25" }); H.sreg = r;
        H.pile = hide(B.dyn(B.grp(-1.0, 0, 2.6, 0, 1))); for (let i = 0; i < 10; i++) B.box(0.55, 0.03, 0.4, i % 2 ? "#e8f0dc" : "#dfe8cf", (i % 3 - 1) * 0.02, 0.5 + i * 0.035, 0, { in: H.pile });
        B.prop.crate({ x: -1.0, z: 2.6, size: 0.5, label: "STOCK" });
        H.ious = [0, 1, 2, 3].map((i) => hide(B.dyn(B.plate(0.34, 0.22, tx(B, "IOU", CREAM, RED, 0.34, 0.22), -0.4 + i * 0.25, 0.53, 2.75 + (i % 2) * 0.1, { d: 0.005, rx: -Math.PI / 2 }))));
        for (const lx of [-2, 2]) B.prop.lamp({ kind: "hang", x: lx, y: 4.2, z: -1.0, cord: 1.0, col: "#e8e0c0", intensity: 3, dist: 10 });
        B.lamp(0, 3, 3.5, "#fff0d8", 1.4, 12);
      },
      // 1923 Exchange floor: marble, wooden trading post with the price board
      floor: (B) => {
        B.set.room({ style: "bank", w: 14, d: 10, h: 6.5, door: false, windows: [-4.5, 4.5] });
        B.plate(6.4, 0.7, tx(B, "STOCK EXCHANGE · 1923", "#e9e2d4", INK, 6.4, 0.7), 0, 5.1, -4.92, { d: 0.05, edge: "#b8a888" });
        for (const cx of [-5.2, 5.2]) B.cyl(0.4, 0.45, 6.5, "marble:#e9e2d4", cx, 0, -3.8, { seg: 16 });
        B.cyl(1.15, 1.2, 2.3, "westwood:#7a4a2c", 0, 0, -2.4, { seg: 8 }); B.cyl(1.3, 1.3, 0.12, "#3a2418", 0, 2.3, -2.4, { seg: 8 });
        H.board = live(B, 2.4, 1.3, 0, 3.05, -1.4, boardPaint, { frame: "#3a2418", init: { p: "$40" } });
        for (let i = 0; i < 9; i++) B.plate(0.3, 0.2, "#f4efe2", -3 + (i * 0.77) % 6, 0.012, 0.5 + (i * 1.3) % 3, { d: 0.003, rx: -Math.PI / 2, ry: i });
        for (const lx of [-2.6, 2.6]) B.prop.lamp({ kind: "hang", x: lx, y: 6.5, z: -1.2, cord: 2.2, col: "#c9a44a", intensity: 3, dist: 12 });
        B.lamp(0, 4, 3, "#fff0d8", 1.4, 14);
      },
      // the governors' blue boardroom: long table, RULES book, gavel, calendar, clock
      board: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#2f3a5a", floor: "carpet:#6a2a2a", w: 9, d: 7, h: 4.0, door: false, windows: [] });
        B.prop.table({ x: 0, z: -1.5, w: 4.2, d: 1.1, col: "floor:#5a3a24" });
        H.cal = live(B, 1.0, 1.2, 2.3, 2.4, -3.4, calPaint, { frame: "#5a3a24", init: { d: 21 } });
        H.clock = B.prop.clock({ x: -2.3, y: 2.8, z: -3.42, r: 0.45 });
        H.book = B.dyn(B.grp(-0.6, 0.78, -1.2, 0, 1)); B.box(0.9, 0.12, 0.62, RED, 0, 0, 0, { in: H.book }); B.box(0.84, 0.04, 0.58, "#f4efe2", 0, 0.12, 0, { in: H.book });
        B.plate(0.6, 0.2, tx(B, "RULES", RED, GOLD, 0.6, 0.2), 0, 0.17, 0.05, { in: H.book, d: 0.004, rx: -Math.PI / 2 });
        H.page = B.dyn(B.grp(0, 0.17, 0, 0, 1, H.book)); B.box(0.42, 0.01, 0.56, "#fbf7ea", 0.21, 0, 0, { in: H.page });
        H.gavel = B.dyn(B.grp(0.9, 0.82, -1.15, 0, 1)); B.cyl(0.025, 0.025, 0.42, "#5a3a24", 0, 0, 0, { in: H.gavel, rz: Math.PI / 2 }); B.cyl(0.07, 0.07, 0.2, "#6a4026", 0.22, 0, 0, { in: H.gavel });
        B.plate(1.8, 0.4, tx(B, "BOARD OF GOVERNORS", NAVY, GOLD, 1.8, 0.4), 0, 3.3, -3.4, { d: 0.03, edge: GOLD });
        B.prop.lamp({ kind: "hang", x: 0, y: 4.0, z: -1.4, cord: 1.1, col: GREEN, intensity: 3.5, dist: 9 });
        B.lamp(0, 3, 2.5, "#fff0d8", 1.2, 10);
      },
      // red-velvet theatre with rows of seats and a ticket booth (analogy)
      theatre: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#7a1e2a", floor: "carpet:#5a1a22", w: 10, d: 10, h: 5.5, door: false, windows: [] });
        B.box(8, 0.8, 2.4, "planks:#8a5a34", 0, 0, -3.8); for (const sx of [-1, 1]) B.box(1.6, 4.6, 0.2, "stripes:#b8243a:#9a1e30", sx * 3.4, 0.8, -3.0);
        B.box(8, 0.8, 0.2, "#c9a44a", 0, 4.6, -3.0); B.plate(3.0, 0.6, tx(B, "TONIGHT!", GOLD, CRIMSON, 3.0, 0.6), 0, 3.4, -4.9, { d: 0.03 });
        H.seats = []; H.tags = [];
        for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) { const x = -2.5 + i * 1.0, z = -1.2 + r * 1.0, y = r * 0.12;
          B.box(0.7, 0.45 + y, 0.55, "#b8243a", x, 0, z); B.box(0.7, 0.62, 0.1, "#b8243a", x, 0.45 + y, z - 0.25);
          H.tags.push(hide(B.dyn(B.plate(0.46, 0.2, tx(B, "SOLD", GOLD, INK, 0.46, 0.2), x, 0.82 + y, z - 0.19, { d: 0.005 })))); }
        H.booth = B.grp(3.4, 0, 3.0, -0.4, 1); B.box(1.3, 1.1, 0.9, "planks:#c9a44a", 0, 0, 0, { in: H.booth }); B.box(1.4, 0.1, 1.0, "#5a3a24", 0, 2.1, 0, { in: H.booth });
        for (const sx of [-0.62, 0.62]) B.box(0.08, 1.0, 0.08, "#5a3a24", sx, 1.1, 0.4, { in: H.booth });
        B.plate(1.1, 0.3, tx(B, "TICKETS", CRIMSON, GOLD, 1.1, 0.3), 0, 1.95, 0.48, { in: H.booth, d: 0.02 });
        B.prop.lamp({ kind: "hang", x: 0, y: 5.5, z: 0.5, cord: 1.5, col: GOLD, intensity: 3, dist: 12 });
        B.lamp(0, 3, 4, "#ffe0c0", 1.3, 12);
      },
      // a small farm town: general store, post office, a mail car, a mailbox
      town: (B) => {
        B.set.landscape({ kind: "farm", seed: 23, clear: 14, count: 16, hills: true });
        const road = new B.THREE.Mesh(new B.THREE.PlaneGeometry(4, 200), B.mat("dirt")); road.rotation.x = -Math.PI / 2; road.rotation.z = Math.PI / 2; road.position.set(0, 0.02, -1.2); B.G.add(road);
        B.facade({ style: "village", w: 5.5, x: -3.4, z: -5.5, ry: 0, seed: 11, sign: "GENERAL STORE" });
        B.facade({ style: "shop", w: 5, x: 3.2, z: -5.5, ry: 0, seed: 12, sign: "POST OFFICE" });
        B.box(0.08, 1.0, 0.08, "#5a3a24", -0.9, 0, -3.0); H.mbox = B.dyn(B.grp(-0.9, 1.0, -3.0, 0, 1)); B.box(0.5, 0.3, 0.32, "#2f5a8a", 0, 0, 0, { in: H.mbox });
        const car = B.prop.car({ x: 4, z: -1.2, ry: 0, col: "#2f5a8a" }); H.car = car; H.carG = car.body.parent;
        B.plate(1.5, 0.32, tx(B, "U.S. MAIL", "#2f5a8a", CREAM, 1.5, 0.32), 0, 0.5, 0.87, { in: car.body, d: 0.01 });
      },
      // crimson metaphor stage: giant turnstile, giant register, and a door in the dark
      stage: (B) => {
        B.set.stage({ floor: "#d8b8a0", back: CRIMSON });
        const t = turnstile(B, -0.6, 0.6, 1.8, GOLD); H.bigTurn = t.arms; H.bigTurnG = t.g;
        const r = register(B, 1.7, 0, -1.4, 2.4, { col: RED, t0: "0", dy: 1.18 }); H.breg = r;
        H.door = B.prop.door({ x: -2.9, z: -2.6, w: 1.4, h: 2.6, col: "planks:#3a2a2a", frame: "#1d1a26" });
        H.doorLight = hide(B.dyn(B.plate(1.36, 2.56, "#fff3b0", -2.9, 1.28, -2.66, { d: 0.01 })));
        H.exit = B.dyn(B.plate(1.0, 0.3, tx(B, "EXIT", "#1d1a26", "#7ae08a", 1.0, 0.3), -2.9, 2.9, -2.55, { d: 0.02 }));
        H.bags = [0, 1, 2].map((i) => hide(B.dyn(B.grp(0.9 + i * 1.0, 0, 1.9 - (i % 2) * 0.4, 0, 1)))); H.bags.forEach((g) => B.prop.moneyBag({ in: g, size: 0.7 }));
        B.prop.pedestal({ x: 1.7, z: -1.4, r: 1.5, h: 0.12, col: "#f4efe2" });
        B.lamp(0, 7, 3, "#fff0d8", 1.6, 16);
      },
    },
    shots: (() => {
      const tGrocer = W(0, "grocer"), tCornered = W(0, "cornered"), tSo = W(0, "so"), tChanged = W(0, "changed"), tRules = W(0, "rules."),
        tClar = W(1, "Clarence"), tSelf = W(1, "self-service"), tPiggly1 = W(1, "Piggly"), tTurn = W(1, "turnstile"), tDoor1 = W(1, "door."),
        tImagine = W(2, "Imagine"), tShort = W(2, "short,"), tFalls = W(2, "falls."),
        tSaund3 = W(3, "Saunders"), tTen = W(3, "ten"), tDollars = W(3, "dollars"), tBuys3 = W(3, "buys"), tShare3 = W(3, "share."),
        tSo4 = W(4, "So"), tOwe = W(4, "owe?"),
        tYou5 = W(5, "You"), tConcert = W(5, "concert"), tThen5 = W(5, "then"), tEvery5 = W(5, "every"), tSeat = W(5, "seat."),
        tMarch = W(6, "March"), tDemands = W(6, "demands"), tThe6 = W(6, "The"), tHits = W(6, "hits"), t124 = W(6, "twenty-four."),
        tExit = W(7, "exit"), tReg = W(7, "register."),
        tThen8 = W(8, "Then"), tSusp = W(8, "suspends"), tGives = W(8, "gives"), tFive = W(8, "five"), tDays = W(8, "days."),
        tShares9 = W(9, "Shares"), tSmall = W(9, "small"), tYou9 = W(9, "You"), tDeliver = W(9, "deliver."),
        tSaund10 = W(10, "Saunders"), tStuck = W(10, "stuck"), tDebt = W(10, "debt,"), tLoses = W(10, "loses"), tWiggly10 = W(10, "Wiggly."),
        tHed = W(11, "He'd"), tOne11 = W(11, "one"), tOut = W(11, "out."),
        tWall12 = W(12, "Wall"), tSecond = W(12, "second"), tDoor12 = W(12, "door.");

      const spin = (arms, f, f0, speed = 0.18, stop) => { const ff = stop != null ? Math.min(f, stop) : f; arms.rotation.y = Math.max(0, ff - f0) * speed; };
      const storeBase = (o = {}) => { H.pile.visible = !!o.pile; H.ious.forEach((p) => (p.visible = !!o.pile)); H.pigSign.position.y = 3.5; H.pigSign.rotation.z = 0; };
      const stageBase = () => { H.bags.forEach((b) => (b.visible = false)); H.door.leaf.rotation.y = 0; H.doorLight.visible = false; H.breg.drawer.position.z = 0.05; };
      const tagsTo = (n) => H.tags.forEach((t, i) => (t.visible = i < n));
      const traders = (S, o = {}) => { S.actor("t1", { x: -1.25, z: -0.2, expr: o.e1 ?? "neutral", look: 0.4, prop: o.p1 }); S.actor("t2", { x: 1.25, z: -0.1, expr: o.e2 ?? "neutral", look: -0.4, prop: o.p2 }); if (!o.no3) S.actor("t3", { x: 2.0, z: -0.9, expr: o.e3 ?? "neutral", look: -0.5 }); };

      return [
        // 0 · frame 0: the turnstile arm swings at the lens and the camera rushes through it, down the checker aisle to the grocer at his register — A GROCER
        { set: "store", f: 0, light: "interior", steady: true,
          cam: CAM.keys([[0, { p: [0.1, 1.05, 2.7], t: [0, 1.0, 0.0], fov: 54 }], [0.5, { p: [0.0, 1.45, 0.4], t: [0, 1.4, -3.4], fov: 46 }], [1, { p: [0.0, 1.55, -0.6], t: [-0.1, 1.45, -3.6], fov: 40 }]]),
          act: (S, u, f) => { storeBase(); spin(H.turn, f, 0, 0.22, 26); H.sreg.disp.draw({ t: "$0.25" });
            S.actor("shopper", { x: -0.75, z: -1.0, expr: "smile", prop: "hold", look: 0.3 });
            S.actor("clarence", { x: -0.35, z: -3.5, expr: f > tGrocer ? "grin" : "smile", prop: f > tGrocer ? "point" : null, look: 0 });
            S.pop("ring", 4, 12, { x: 0, y: 0.9, z: 1.4, w: 0.6, h: 0.6 }); S.pop("label", tGrocer - 2, 20, { x: -0.3, y: 2.35, z: -3.3, w: 1.2, h: 0.32, text: "A GROCER", bg: GOLD, col: INK, hold: true }); } },
        // 1 · cornered Wall Street: whip to the 1923 Exchange floor, traders recoil from the post — CORNERED!
        { set: "floor", word: [0, "cornered"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([0, 2.0, -1.0], { w: 4.0, a0: -10, a1: -3, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({ p: "$40", sub: "1923" }); traders(S, { e1: "shock", e2: "shock", e3: "nervous", p1: "fists" });
            S.kick(tCornered + 4, 0.14); S.pop("impact", tCornered + 2, 30, { x: 0.1, y: 2.4, z: 0.4, w: 1.15, h: 0.5, text: "CORNERED!" }); } },
        // 2 · so Wall Street changed the rules: whip to the blue boardroom; a governor flips the RULES book — NEW RULES
        { set: "board", word: [0, "so"], trans: "whip", dir: -1, light: "office", cam: CAM.fit([-0.2, 1.4, -1.6], { w: 3.0, a0: 10, a1: 3, elev: 8, push: 0.12 }),
          act: (S, u, f) => { H.cal.draw({ d: 21 }); H.page.rotation.z = Math.PI * E.ss(E.prog(f, tChanged, tRules)); H.gavel.rotation.z = 0;
            S.actor("gov1", { x: -0.6, z: -2.3, expr: "stern", prop: "point", look: 0.2 }); S.actor("gov2", { x: 0.9, z: -2.35, expr: "smile_closed", look: -0.3 });
            S.pop("label", tChanged - 2, 30, { x: -0.6, y: 1.35, z: -0.9, w: 1.4, h: 0.34, text: "NEW RULES", bg: RED, col: CREAM, hold: true }); S.kick(tRules, 0.1); } },
        // 3 · Clarence Saunders: dissolve to the store; he stands by the turnstile, arms wide — CLARENCE SAUNDERS
        { set: "store", word: [1, "Clarence"], trans: "dissolve", light: "interior", cam: CAM.fit([0.2, 1.5, 1.0], { w: 2.8, a0: -12, a1: -4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { storeBase(); H.turn.rotation.y = 0.4; S.actor("clarence", { x: 0.9, z: 1.1, expr: "grin", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.25), look: -0.2 });
            S.pop("label", tClar + 4, 40, { x: 0.6, y: 2.45, z: 1.0, w: 2.1, h: 0.34, text: "CLARENCE SAUNDERS", bg: INK, col: CREAM, hold: true }); } },
        // 4 · invented the self-service grocery: the shopper takes cans off the shelf herself — SELF-SERVICE
        { set: "store", word: [1, "self-service"], light: "interior", coc: 9, cam: CAM.fit([-1.0, 1.4, -0.6], { w: 2.3, a0: 14, a1: 6, elev: 4, push: 0.12 }),
          act: (S, u, f) => { storeBase(); S.actor("shopper", { x: -0.6, z: -0.6, expr: "laugh", prop: "hold", look: -0.4 });
            S.pop("paper", tSelf + 4, 14, { x: -1.2, y: 1.3, z: -1.0, w: 0.25, h: 0.3, rise: -0.4 });
            S.pop("label", tSelf - 2, 34, { x: -0.8, y: 2.45, z: -0.6, w: 1.7, h: 0.36, text: "SELF-SERVICE", bg: GOLD, col: INK, hold: true }); } },
        // 5 · Piggly Wiggly: low angle on the pig sign as it drops into place with sparks — MEMPHIS · 1916
        { set: "store", word: [1, "Piggly"], light: "interior", cam: CAM.fit([0, 3.1, -4.2], { w: 5.0, a0: 6, a1: -2, e0: -8, e1: -4, push: 0.08 }),
          act: (S, u, f) => { storeBase(); const k = E.prog(f, tPiggly1 - 4, tPiggly1 + 8); H.pigSign.position.y = 3.5 + 2.4 * (1 - k * k);
            S.kick(tPiggly1 + 8, 0.1); S.pop("sparks", tPiggly1 + 8, 16, { x: 0, y: 3.3, z: -4.1, w: 4.0, h: 0.6 });
            S.pop("label", tPiggly1 + 10, 26, { x: 0, y: 2.25, z: -4.2, w: 2.0, h: 0.4, text: "MEMPHIS · 1916", bg: CREAM, col: INK, hold: true }); } },
        // 6 · with a turnstile at the door: insert on the turnstile, it clacks round — TURNSTILE
        { set: "store", word: [1, "turnstile"], light: "interior", coc: 11, steady: true, cam: CAM.fit([0, 0.95, 1.4], { w: 1.8, a0: -16, a1: -6, e0: 16, e1: 12, push: 0.1 }),
          act: (S, u, f) => { storeBase(); spin(H.turn, f, tTurn, 0.16); S.pop("ring", tTurn + 6, 12, { x: 0, y: 1.0, z: 1.5, w: 0.5, h: 0.5 }); S.pop("ring", tDoor1, 12, { x: 0, y: 1.0, z: 1.5, w: 0.5, h: 0.5 });
            S.pop("label", tTurn - 2, 34, { x: 0, y: 1.55, z: 1.5, w: 1.2, h: 0.28, text: "TURNSTILE", bg: INK, col: GOLD, hold: true }); } },
        // 7 · Imagine you sold his stock short: whip to the floor; Sam sells at the post, the board's arrow points down — SOLD SHORT
        { set: "floor", word: [2, "Imagine"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([-0.3, 1.8, -0.8], { w: 3.0, a0: -14, a1: -6, elev: 5, push: 0.12 }),
          act: (S, u, f) => { H.board.draw({ p: "$40", sub: "1922", down: 1 }); S.actor("sam", { x: -0.5, z: -0.6, expr: f > tShort ? "grin" : "smile", prop: "paper", look: 0.3 });
            S.pop("label", tShort - 2, 30, { x: -0.5, y: 2.4, z: -0.5, w: 1.4, h: 0.34, text: "SOLD SHORT", bg: RED, col: CREAM, hold: true });
            S.pop("arrow", tFalls - 4, 26, { x: 1.3, y: 3.0, z: -1.3, w: 0.32, h: 0.5, dir: "down" }); } },
        // 8 · Saunders borrows ten million dollars: whip to the crimson stage; money bags pop in around him — $10,000,000
        { set: "stage", word: [3, "Saunders"], trans: "whip", dir: -1, light: K.backdrop(CRIMSON), cam: CAM.fit([1.5, 1.2, 1.1], { w: 3.0, a0: 10, a1: 3, e0: 10, e1: 7, push: 0.1 }),
          act: (S, u, f) => { stageBase(); spin(H.bigTurn, f, 0, 0); H.breg.disp.draw({ t: "0", s: "OF 200,000" });
            H.bags.forEach((b, i) => { const k = E.prog(f, tTen - 4 + i * 5, tTen + 4 + i * 5); b.visible = k > 0; b.scale.setScalar(E.back(k)); });
            S.actor("clarence", { x: 1.6, z: 1.2, expr: "grin", prop: "fists", look: 0.2 });
            S.pop("label", tTen - 2, 40, { x: 1.5, y: 2.45, z: 1.2, w: 1.9, h: 0.42, text: "$10,000,000", bg: CASH, col: INK, hold: true }); S.pop("coin", tDollars, 16, { x: 2.2, y: 1.8, z: 0.8, w: 0.4, h: 0.4 }); } },
        // 9 · and buys almost every share: certificates fly into the giant register; the counter races to 196,000 of 200,000
        { set: "stage", word: [3, "buys"], light: K.backdrop(CRIMSON), cam: CAM.fit([1.6, 1.9, -0.4], { w: 3.8, a0: -8, a1: -2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { stageBase(); H.bags.forEach((b) => (b.visible = true)); const k = E.ss(E.prog(f, tBuys3, tShare3 + 6));
            H.breg.disp.draw({ t: (Math.round(196 * k) * 1000).toLocaleString("en-US"), s: "OF 200,000" });
            for (let i = 0; i < 5; i++) S.pop("paper", tBuys3 + i * 5, 16, { x: 0.2 + i * 0.25, y: 1.4 + i * 0.1, z: -0.4, w: 0.36, h: 0.25, rise: 0.6 });
            S.actor("clarence", { x: 1.5, z: 1.4, expr: "laugh", prop: "point", look: 0.5 }); S.kick(tShare3 + 4, 0.08); } },
        // 10 · So who sells you the shares you owe?: the floor, Sam alone at the post, sweating — "Who's selling?"
        { set: "floor", word: [4, "So"], trans: "dissolve", light: "cold", cam: CAM.fit([-0.4, 1.6, -0.6], { w: 2.2, a0: 10, a1: 4, elev: 3, push: 0.12 }),
          act: (S, u, f) => { H.board.draw({ p: "$70", sub: "NO SELLERS", up: 1 }); S.actor("sam", { x: -0.4, z: -0.6, expr: "nervous", prop: "shrug", look: 0.2 });
            S.pop("sweat", tSo4 + 4, 30, { x: -0.1, y: 1.85, z: -0.4, w: 0.2, h: 0.25 }); S.say("Who's selling?", tSo4 + 2, 34, { x: -0.15, y: AH + 0.7, z: -0.4, w: 1.05, h: 0.4, tail: "left" }); } },
        // 11 · You see, it's like selling concert tickets you don't own yet: whip to the theatre booth; Sam hands out IOU tickets — TICKETS: I.O.U.
        { set: "theatre", word: [5, "You"], trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([3.0, 1.6, 3.2], { w: 2.6, a0: -16, a1: -8, elev: 4, push: 0.1 }),
          act: (S, u, f) => { tagsTo(0); S.actor("sam", { x: 2.7, z: 3.9, expr: "grin", prop: "paper", look: 0.2 });
            for (let i = 0; i < 3; i++) S.pop("card", tConcert + i * 7, 18, { x: 2.3 - i * 0.3, y: 1.5 + i * 0.1, z: 4.2, w: 0.34, h: 0.22, text: "IOU", rise: 0.4 });
            S.pop("label", tConcert - 2, 40, { x: 3.0, y: 2.55, z: 3.6, w: 1.6, h: 0.32, text: "NOT HIS YET", bg: RED, col: CREAM, hold: true }); } },
        // 12 · then one guy buys every seat: the theatre wide; SOLD tags pop down the rows; Clarence sits in the middle, grinning
        { set: "theatre", word: [5, "then"], light: "lamp", cam: CAM.fit([0, 1.3, 1.0], { w: 5.0, a0: 6, a1: -2, e0: 16, e1: 12, push: 0.06 }),
          act: (S, u, f) => { tagsTo(Math.round(24 * E.prog(f, tEvery5 - 4, tSeat + 4))); S.actor("clarence", { x: 0.0, z: 2.4, expr: f > tSeat ? "laugh" : "grin", prop: "up", look: 0 });
            if (f > tEvery5 && f < tSeat + 6 && (f - tEvery5) % 3 === 0) S.sfx("pop", f);
            S.pop("label", tSeat - 2, 30, { x: 0, y: 2.7, z: 0.4, w: 2.0, h: 0.44, text: "SOLD OUT", bg: GOLD, col: INK, hold: true }); S.kick(tSeat, 0.1); } },
        // 13 · March twentieth, he demands his shares: flash (time jump) to the floor; Clarence slams a paper on the post — "Deliver!"
        { set: "floor", word: [6, "March"], trans: "flash", light: "office", cam: CAM.fit([0.2, 1.8, -0.6], { w: 3.0, a0: -8, a1: -2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.board.draw({ p: "$75", sub: "MARCH 20, 1923", up: 1 }); S.actor("clarence", { x: 0.7, z: -0.5, expr: "stern", prop: "point", look: -0.4 }); S.actor("sam", { x: -0.8, z: -0.4, expr: f > tDemands ? "shock" : "nervous", look: 0.4 });
            S.pop("label", tMarch, 30, { x: 0, y: 4.1, z: -1.3, w: 2.2, h: 0.4, text: "MARCH 20, 1923", bg: CREAM, col: INK, hold: true });
            S.say("Deliver!", tDemands, 30, { x: 1.0, y: AH + 0.75, z: -0.4, w: 0.95, h: 0.4, tail: "left" }); S.kick(tDemands + 4, 0.12); } },
        // 14 · The price hits a hundred twenty-four: close on the board, the price rockets 75 -> 124; traders shocked — $124!
        { set: "floor", word: [6, "The"], light: "office", coc: 9, cam: CAM.fit([0, 2.3, -0.9], { w: 4.0, a0: 8, a1: 2, e0: -2, e1: 0, push: 0.12 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tHits, t124 + 6)); H.board.draw({ p: "$" + Math.round(E.lerp(75, 124, k)), sub: "MARCH 20, 1923", up: 1 }); traders(S, { e1: "shock", e2: "shock", e3: "shock", no3: true });
            S.pop("arrow", tHits, 30, { x: 1.4, y: 3.2, z: -1.2, w: 0.32, h: 0.55, dir: "up" }); S.kick(t124 + 6, 0.22); S.pop("impact", t124 + 6, 26, { x: 0, y: 4.05, z: -1.1, w: 1.4, h: 0.46, text: "$124!" }); } },
        // 15 · The only exit runs through his register: PUSH THROUGH to the stage; Sam and the shorts queue at the giant turnstile, which feeds the giant register
        { set: "stage", word: [7, "The"], trans: "zoom", light: K.backdrop(CRIMSON), cam: CAM.fit([0.1, 1.4, 0.9], { w: 4.6, a0: -12, a1: -4, e0: 12, e1: 8, push: 0.08 }),
          act: (S, u, f) => { stageBase(); spin(H.bigTurn, f, tExit, 0.05); H.breg.disp.draw({ t: "$$$" });
            S.actor("sam", { x: -0.9, z: 2.1, expr: "nervous", look: 0.4 }); S.actor("t1", { x: -1.6, z: 2.5, expr: "nervous", look: 0.4 }); S.actor("t2", { x: -2.3, z: 2.9, expr: "pained", look: 0.3 });
            S.actor("clarence", { x: 2.2, z: 1.0, expr: "grin", look: -0.5 });
            S.pop("label", tExit - 2, 40, { x: -0.6, y: 2.75, z: 0.8, w: 1.5, h: 0.36, text: "ONLY EXIT", bg: GOLD, col: INK, hold: true }); S.pop("arrow", tExit + 4, 30, { x: 0.6, y: 1.6, z: 0.4, w: 0.3, h: 0.5, dir: "up" }); } },
        // 16 · his register: insert; the drawer shoots out with a ka-ching, the display reads $$$
        { set: "stage", word: [7, "register."], light: K.backdrop(CRIMSON), coc: 10, steady: true, cam: CAM.fit([1.7, 2.0, -1.0], { w: 2.6, a0: 8, a1: 3, e0: 10, e1: 8, push: 0.1 }),
          act: (S, u, f) => { stageBase(); H.breg.disp.draw({ t: "$$$" }); H.breg.drawer.position.z = 0.05 + 0.5 * E.back(E.prog(f, tReg, tReg + 8));
            S.actor("clarence", { x: 2.4, z: 0.6, expr: "laugh", prop: "point", look: -0.5 });
            S.pop("coin", tReg + 4, 18, { x: 1.7, y: 1.4, z: 0.2, w: 0.4, h: 0.4 }); S.pop("label", tReg + 2, 24, { x: 1.7, y: 3.3, z: -0.6, w: 1.4, h: 0.38, text: "KA-CHING!", bg: GOLD, col: INK, hold: true }); } },
        // 17 · Then the Exchange suspends trading: whip to the boardroom; the gavel slams — TRADING SUSPENDED
        { set: "board", word: [8, "Then"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([0.3, 1.5, -1.6], { w: 3.0, a0: -10, a1: -3, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.cal.draw({ d: 21 }); H.page.rotation.z = Math.PI; const k = E.prog(f, tSusp - 8, tSusp + 2); H.gavel.rotation.z = k < 1 ? 0.9 * Math.sin(k * Math.PI) : 0;
            S.actor("gov1", { x: 0.9, z: -2.3, expr: "stern", prop: "fists", look: -0.2 }); S.actor("gov2", { x: -0.6, z: -2.35, expr: "stern", look: 0.3 });
            S.kick(tSusp + 2, 0.24); S.pop("impact", tSusp + 2, 34, { x: 0.2, y: 2.5, z: -1.2, w: 1.9, h: 0.5, text: "SUSPENDED!" }); } },
        // 18 · and gives you five more days: insert on the calendar flipping 21 -> 26 — +5 DAYS
        { set: "board", word: [8, "gives"], light: "office", coc: 10, steady: true, cam: CAM.fit([2.3, 2.3, -3.3], { w: 1.8, a0: -10, a1: -4, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.cal.draw({ d: Math.min(26, 21 + Math.floor(6 * E.prog(f, tFive - 6, tDays + 2))) });
            if (f > tFive - 6 && f < tDays + 4 && (f - tFive) % 5 === 0) S.sfx("pop", f);
            S.pop("label", tFive - 2, 30, { x: 2.3, y: 3.15, z: -3.2, w: 1.3, h: 0.36, text: "+5 DAYS", bg: GREEN, col: CREAM, hold: true }); } },
        // 19 · Shares trickle in from small towns: whip to a farm town; a farmer and a widow hand envelopes to the mail car — SMALL TOWNS
        { set: "town", word: [9, "Shares"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([-0.1, 1.4, -2.0], { w: 3.6, a0: -10, a1: -2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tShares9, tYou9)); H.carG.position.set(E.lerp(3.2, 1.4, k), 0, -1.2);
            S.actor("farmer", { x: -0.4, z: -2.4, expr: "smile", prop: "paper", look: 0.3 }); S.actor("widow", { x: -1.4, z: -2.6, expr: "smile", prop: "paper", look: 0.4 });
            for (let i = 0; i < 4; i++) S.pop("paper", tTrickleSafe(tShares9) + i * 6, 16, { x: -0.6 + i * 0.35, y: 1.3 + (i % 2) * 0.2, z: -2.0, w: 0.34, h: 0.24, rise: 0.4 });
            S.pop("label", tSmall - 2, 30, { x: 0.2, y: 3.0, z: -2.6, w: 1.9, h: 0.4, text: "SMALL TOWNS", bg: CREAM, col: INK, hold: true }); } },
        // 20 · You deliver: whip to the floor; Sam slaps a stack of shares into Clarence's hands — DELIVERED
        { set: "floor", word: [9, "You"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([0, 1.6, -0.6], { w: 2.6, a0: 12, a1: 5, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.board.draw({ susp: 1 }); S.actor("sam", { x: -0.6, z: -0.5, expr: f > tDeliver ? "laugh" : "grin", prop: "paper", look: 0.4 }); S.actor("clarence", { x: 0.7, z: -0.6, expr: f > tDeliver ? "shock" : "nervous", look: -0.4 });
            S.pop("paper", tDeliver - 4, 12, { x: 0.05, y: 1.3, z: -0.3, w: 0.4, h: 0.28 }); S.kick(tDeliver + 2, 0.12);
            S.pop("label", tDeliver + 2, 26, { x: 0, y: 2.45, z: -0.5, w: 1.5, h: 0.38, text: "DELIVERED", bg: GREEN, col: CREAM, hold: true }); } },
        // 21 · Saunders is stuck with the stock and the debt: dissolve to the store at night; he sits by a pile of certificates and IOUs — STOCK + DEBT
        { set: "store", word: [10, "Saunders"], trans: "dissolve", light: "night", cam: CAM.fit([-0.8, 1.2, 2.6], { w: 2.6, a0: 10, a1: 4, elev: 8, push: 0.1 }),
          act: (S, u, f) => { storeBase({ pile: true }); S.actor("clarence", { x: -0.3, z: 2.4, mode: "sit", expr: "dazed", prop: "chin", look: -0.3 });
            S.pop("label", tStuck - 2, 40, { x: -0.8, y: 2.15, z: 2.6, w: 1.6, h: 0.34, text: "STOCK + DEBT", bg: RED, col: CREAM, hold: true }); S.pop("zz", tDebt, 24, { x: -0.1, y: 1.6, z: 2.5, w: 0.3, h: 0.3 }); } },
        // 22 · and loses Piggly Wiggly: storm light; the PIGGLY WIGGLY sign swings loose and crashes — LOST
        { set: "store", word: [10, "loses"], light: "storm", cam: CAM.fit([0, 2.3, -2.4], { w: 4.6, a0: -6, a1: 0, e0: -4, e1: -2, push: 0.1 }),
          act: (S, u, f) => { storeBase({ pile: true }); const k = E.prog(f, tLoses + 2, tWiggly10 + 6); H.pigSign.rotation.z = -0.5 * E.ss(Math.min(1, k * 2)); H.pigSign.position.y = 3.5 - 2.9 * Math.max(0, k * 2 - 1) ** 2;
            S.actor("clarence", { x: 1.1, z: 0.0, expr: f > tWiggly10 ? "pained" : "shock", look: -0.3 });
            S.kick(tWiggly10 + 6, 0.26); S.pop("impact", tWiggly10 + 6, 26, { x: -0.2, y: 2.2, z: -3.4, w: 1.2, h: 0.46, text: "LOST" }); } },
        // 23 · He'd built a store with one way out: the crimson stage, spotlight; Clarence pats his giant turnstile — ONE WAY OUT
        { set: "stage", word: [11, "He'd"], trans: "dissolve", light: K.backdrop(CRIMSON), cam: CAM.fit([-0.4, 1.5, 1.1], { w: 3.4, a0: 8, a1: 2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { stageBase(); H.bigTurn.rotation.y = 0.3; H.breg.disp.draw({ t: "$$$" }); S.actor("clarence", { x: 0.2, z: 2.2, expr: "smile", prop: "point", look: -0.4 });
            S.pop("label", tOne11 - 2, 40, { x: -0.6, y: 2.75, z: 0.6, w: 1.7, h: 0.36, text: "ONE WAY OUT", bg: GOLD, col: INK, hold: true }); } },
        // 24 · Wall Street just built a second door.: the shorts turn to the dark side; on "door." the door bursts open in light — SECOND DOOR!
        { set: "stage", word: [12, "Wall"], light: K.backdrop(CRIMSON), cam: CAM.fit([-2.9, 1.5, -0.8], { w: 3.4, a0: -16, a1: -8, elev: 5, push: 0.1 }),
          act: (S, u, f) => { stageBase(); H.bigTurn.rotation.y = 0.3; H.breg.disp.draw({ t: "$$$" }); const op = f >= tDoor12;
            H.door.leaf.rotation.y = op ? -1.9 * E.back(E.prog(f, tDoor12, tDoor12 + 8)) : 0; H.doorLight.visible = op;
            S.actor("sam", { x: -2.5, z: 0.4, expr: op ? "laugh" : "nervous", prop: op ? "fists" : null, look: -0.5 }); S.actor("t1", { x: -3.3, z: 0.8, expr: op ? "grin" : "nervous", look: -0.2 });
            S.kick(tDoor12, 0.34); S.pop("burst", tDoor12, 16, { x: -2.9, y: 1.4, z: -2.3, w: 2.2, h: 2.2 }); S.pop("impact", tDoor12, 30, { x: -2.85, y: 3.2, z: -1.4, w: 1.45, h: 0.48, text: "NEW DOOR!" }); } },
        // 25 · Follow…: calm warm Exchange floor; Sam smiles at camera and points up at the follow card, framed low
        { set: "floor", word: [13, "Follow."], lead: 2, steady: true, light: "golden", cam: CAM.fit([3.4, 2.75, 0.6], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.board.draw({ p: "$40", sub: "1923" }); S.actor("sam", { x: 3.4, z: 1.0, expr: "smile", prop: "up", look: 0 }); } },
      ];
      function tTrickleSafe(x) { return x + 4; }
    })(),
  };
};
