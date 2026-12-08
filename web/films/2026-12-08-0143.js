// "The Machines Came Back" — the 1961 bowling boom. The automatic pinsetter made bowling a national rage and sent
// Brunswick's stock soaring (Brunswick history; ABHC; Time 1953 "The Automatic Pin Boy"). Brunswick sold pinsetters to
// alley owners on credit / the installment plan (Fortune Small Business 2003; Brunswick v. Pueblo Bowl-O-Mat, 1977;
// Int'l Directory of Company Histories). Sales $33M (1954) -> $422M (1961) (ABHC; FSB; IDCH). Boom ended 1962, stock
// $75 (1961) -> $13 (1962) (Brunswick history; ABHC; Time 1 Jun 1962: at half or less of 1961 highs). Overbuilding;
// owners couldn't pay; repossessions; Brunswick ended up owning 100+ centers (131 taken as payment by 1964 per
// Brunswick; 222 acquired per the Supreme Court opinion).
// Invented for illustration: Lenny and his alley, Sal the salesman, the rival owners, Penny's lemonade stand, the
// metaphor stage, all signs/labels and the look of every room.
// Worlds: a turquoise-and-orange 1961 bowling alley (day, night, golden); the clanking pinsetter room behind the pins;
// a 1961 suburban strip of bowling alleys at dusk/neon/night; the company's sunny glass HQ with a sales chart and a
// map of alleys; a broker's office with a price board (sunny, then storm); a sunny lemonade stand; a plum metaphor
// stage with a sales tower and an empty glass cash box.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#d8402e", GOLD = "#f2c14e", CREAM = "#f4efe2", TEAL = "#2aa39a", ORANGE = "#f28a3a", PLUM = "#5a2a5a", GREEN = "#2f9a5a", PINK = "#f07aa0";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };
  const tx = (B, s, bg, fg, w, h) => B.textTex(s, bg, fg, 1024, Math.round((1024 * h) / w));

  // one bowling pin (white body, red neck stripes), standing at y=0
  const pin = (B, x, z, inG) => { const g = B.grp(x, 0, z, 0, 1, inG); B.cyl(0.05, 0.035, 0.2, CREAM, 0, 0, 0, { in: g, seg: 12 }); B.ball(0.065, CREAM, 0, 0.17, 0, { in: g });
    B.cyl(0.03, 0.045, 0.1, CREAM, 0, 0.22, 0, { in: g, seg: 12 }); B.cyl(0.034, 0.034, 0.02, RED, 0, 0.26, 0, { in: g, seg: 12 }); B.ball(0.04, CREAM, 0, 0.34, 0, { in: g }); return g; };
  const rack = (B, x, z0, inG, dyn) => { const out = []; for (let r = 0; r < 4; r++) for (let c = 0; c <= r; c++) { const p = pin(B, x + (c - r / 2) * 0.3, z0 - r * 0.26, inG); out.push(dyn ? B.dyn(p) : p); } return out; };

  // price board: q.p = price text, q.down
  const board = (c, w, h, q) => { c.fillStyle = "#14202a"; c.fillRect(0, 0, w, h); c.strokeStyle = "#c9a44a"; c.lineWidth = 22; c.strokeRect(0, 0, w, h);
    c.fillStyle = "#f4f0e6"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `bold ${Math.round(h * 0.13)}px Arial`; c.fillText("BRUNSWICK", w / 2, h * 0.15);
    const pts = q.down ? [[0.1, 0.75], [0.3, 0.55], [0.5, 0.3], [0.62, 0.25], [0.75, 0.55], [0.9, 0.85]] : [[0.1, 0.85], [0.3, 0.72], [0.5, 0.5], [0.7, 0.4], [0.9, 0.25]];
    const n = Math.max(2, Math.round((q.k ?? 1) * pts.length)); c.strokeStyle = q.down ? "#ff5a4a" : "#4fd18b"; c.lineWidth = 14; c.beginPath(); pts.slice(0, n).forEach(([px, py], i) => (i ? c.lineTo : c.moveTo).call(c, px * w, py * h)); c.stroke();
    c.fillStyle = q.down ? "#ff6a5a" : "#f2c14e"; c.font = `bold ${Math.round(h * 0.2)}px Arial`; c.fillText(q.p ?? "$75", w * 0.5, h * 0.42 + (q.down ? h * 0.08 : 0)); };
  // wall map of alleys owned: q.n dots
  const map = (c, w, h, q) => { c.fillStyle = "#e8e0c8"; c.fillRect(0, 0, w, h); c.fillStyle = "#b8cca8"; c.beginPath(); c.ellipse(w * 0.5, h * 0.55, w * 0.42, h * 0.33, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = INK; c.textAlign = "center"; c.font = `bold ${Math.round(h * 0.11)}px Arial`; c.fillText("ALLEYS WE OWN", w / 2, h * 0.12);
    for (let i = 0; i < (q.n ?? 0); i++) { const a = i * 2.39996, r = Math.sqrt(i / 120); c.fillStyle = i % 3 ? RED : "#2a4aa0"; c.beginPath(); c.arc(w * (0.5 + 0.38 * r * Math.cos(a)), h * (0.55 + 0.28 * r * Math.sin(a)), h * 0.018, 0, Math.PI * 2); c.fill(); }
    c.font = `bold ${Math.round(h * 0.14)}px Arial`; c.fillStyle = RED; if (q.n) c.fillText(String(Math.min(q.n, 131)), w * 0.86, h * 0.92); };

  return {
    cast: {
      lenny: { jacket: TEAL, pants: "#3a3a48", boots: "#1a1a1a", hat: "hair", hair: "#3a2a1e", skin: "#f2c9a0", buttons: CREAM, patch: ORANGE },
      sal: { jacket: "#6a7280", pants: "#4a505c", boots: "#1a1a1a", hat: "hair", hair: "#c8a060", skin: "#f0c6a0", buttons: GOLD, build: "stout" },
      helper: { jacket: "#3f5a8a", pants: "#2f3f5a", boots: "#2a2a2a", hat: "cap", cap: "#d8402e", capColor: "#d8402e", skin: "#c8925a" },
      penny: { dress: PINK, jacket: PINK, pants: PINK, boots: "#f4efe2", hat: "hair", hair: "#c8642a", skin: "#f5c9a0", build: "kid" },
      tommy: { jacket: "#4a7ad0", pants: "#3a3f52", boots: "#3a2418", hat: "cap", cap: GOLD, capColor: GOLD, skin: "#e8b888", build: "kid" },
      rival1: { jacket: "#c0353a", pants: "#2a2a30", boots: "#1a1a1a", hat: "hair", hair: "#1a1a1a", skin: "#e0b088", moustache: "#1a1a1a" },
      rival2: { jacket: "#7a4ab0", pants: "#2a2a30", boots: "#1a1a1a", hat: "hair", hair: "#8a5a2a", skin: "#f2c9a0" },
      walker: { jacket: "#c9a44a", pants: "#4a4a5a", boots: "#2a2a2a", hat: "hair", hair: "#5a3a24", skin: "#c8925a" },
      broker: { jacket: "#2a3a5a", pants: "#2a2e3a", boots: "#14141a", hat: "hair", hair: "#2a2a2a", skin: "#f0c8a8", buttons: GOLD },
    },
    sets: {
      // 1961 bowling alley: five lanes, pins at the back, striped masking unit, seats and a ball rack
      lanes: (B) => {
        B.set.room({ style: "modern", wall: "panel:#2a7a74", floor: "carpet:#e86a3a", w: 12, d: 14, h: 4.4, windows: [], door: false });
        for (let i = -2; i <= 2; i++) { const x = i * 1.25; B.box(1.0, 0.04, 9.2, "floor:#d8a868", x, 0.0, -1.6, { cast: false }); for (const g of [-0.56, 0.56]) B.box(0.12, 0.02, 9.2, "#2a2a30", x + g, 0.0, -1.6, { cast: false });
          if (i !== 0) rack(B, x, -5.4, undefined, false); }
        H.pins = rack(B, 0, -5.4, undefined, true);
        B.box(12, 1.3, 0.3, "stripes:#f28a3a:#f4efe2", 0, 1.2, -6.4); B.box(12, 1.25, 0.2, "#1a1a22", 0, 0, -6.5);
        B.plate(3.0, 0.6, tx(B, "LENNY'S LANES", INK, GOLD, 3.0, 0.6), 0, 1.85, -6.22, { d: 0.05, edge: GOLD });
        for (let i = -2; i <= 2; i++) B.plate(0.4, 0.4, tx(B, String(i + 3), CREAM, INK, 0.4, 0.4), i * 1.25, 1.35, -6.22, { d: 0.03 });
        B.box(12, 0.06, 0.08, "#f4efe2", 0, 0.01, 2.0, { cast: false });
        for (const cx of [-2.2, 2.2]) B.prop.lamp({ kind: "hang", x: cx, y: 4.4, z: 1.0, cord: 0.6, col: ORANGE, intensity: 3.0, dist: 9 });
        B.lamp(0, 3.2, -4.6, "#fff4dc", 2.2, 8);
        for (const cx of [-3.6, -2.9, 2.9, 3.6]) B.prop.chair({ x: cx, z: 4.2, col: ORANGE });
        H.balls = []; [RED, "#2a4aa0", GREEN, "#1a1a1a", PLUM].forEach((col, i) => H.balls.push(B.ball(0.11, col, 4.2 + (i % 3) * 0.26, 0.85 + Math.floor(i / 3) * 0.24, 2.6)));
        B.box(0.9, 0.75, 0.4, "metal:#5a5e66", 4.45, 0, 2.6);
        H.ball = B.dyn(B.ball(0.11, "#2a4aa0", 0, 0.11, 2.4));
        H.crate = hide(B.dyn(B.grp(0, 0, 2.8, 0, 1))); B.box(1.2, 1.3, 0.9, "metal:#8d96a3", 0, 0.12, 0, { in: H.crate }); B.plate(1.0, 0.3, tx(B, "PINSETTER", GOLD, INK, 1.0, 0.3), 0, 1.0, 0.46, { in: H.crate, d: 0.02 });
        for (const sx of [-0.45, 0.45]) B.cyl(0.1, 0.1, 0.08, "#1a1a1a", sx, 0.1, 0.46, { in: H.crate, rx: Math.PI / 2, seg: 12 });
      },
      // the pinsetter room behind the pins: a big clanking machine with a deck that lowers ten pins
      pinroom: (B) => {
        B.set.room({ style: "factory", w: 8, d: 7, h: 4.2, windows: [], door: false });
        B.box(1.1, 0.04, 3.5, "floor:#d8a868", 0, 0, -1.4, { cast: false });
        for (const sx of [-1.3, 1.3]) B.box(0.16, 3.2, 0.16, "metal:#c9ccd2", sx, 0, -2.6); B.box(2.8, 0.18, 1.6, "metal:#c9ccd2", 0, 3.1, -2.0);
        B.box(2.2, 1.0, 0.4, "metal:#e86a3a", 0, 2.2, -3.1);
        B.plate(1.9, 0.38, tx(B, "PINSETTER", INK, GOLD, 1.9, 0.38), 0, 2.75, -2.88, { d: 0.04 });
        H.turret = B.dyn(B.grp(1.5, 3.45, -2.5, 0, 1)); B.cyl(0.6, 0.6, 0.12, "metal:#8d96a3", 0, 0, 0, { in: H.turret, seg: 20 }); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; B.box(0.08, 0.3, 0.08, GOLD, 0.5 * Math.cos(a), 0.1, 0.5 * Math.sin(a), { in: H.turret }); }
        H.deck = B.dyn(B.grp(0, 1.25, 0, 0, 1)); B.box(1.3, 0.06, 1.2, "metal:#a8b0ba", 0, 0.5, -1.95, { in: H.deck }); rack(B, 0, -1.55, H.deck, false);
        for (const sx of [-0.62, 0.62]) B.box(0.06, 0.06, 1.2, "metal:#5a5e66", sx, 0.5, -1.95, { in: H.deck });
        B.lamp(0, 3.0, -0.6, "#ffe8c0", 2.4, 7); B.lamp(-2, 1.5, 0.5, "#9ad8ff", 1.0, 6);
        H.gears = []; for (const [gx, gy] of [[-1.6, 1.6], [1.6, 2.2]]) { const g = B.dyn(B.grp(gx, gy, -3.2, 0, 1)); B.cyl(0.45, 0.45, 0.1, "metal:#c9a44a", 0, 0, 0, { in: g, rx: Math.PI / 2, seg: 10 }); H.gears.push(g); }
      },
      // 1961 suburban strip: rival bowling alleys on both sides, Lenny's lanes at the end
      suburb: (B) => {
        B.set.street({ style: ["modern", "shop"], seed: 23, length: 40, signs: ["BOWL", "BOWL-A-RAMA", "LANES", "STRIKE", "BOWL", "DINER", "BOWL", "LANES", "BOWL", "BOWL"], ground: "asphalt", lit: true });
        B.facade({ style: "modern", w: 9, x: 0, z: -6, seed: 7, lit: true, sign: "" });
        H.lsign = B.prop.bulbSign({ x: 0, y: 3.2, z: -5.85, w: 3.4, h: 0.85, text: "LENNY'S LANES", bg: TEAL, fg: GOLD });
        H.banner = hide(B.dyn(B.plate(2.6, 0.8, tx(B, "TAKEN BACK", RED, "#ffffff", 2.6, 0.8), 0, 3.6, -5.6, { d: 0.04 })));
        H.open = B.prop.sign({ x: -2.6, z: -4.8, post: true, w: 1.5, h: 0.45, text: "GRAND OPENING", bg: GOLD, fg: INK });
        B.prop.car({ x: 3.0, z: -2.5, ry: 0.3, col: "#5ab8c8" }); B.prop.car({ x: -3.4, z: 1.5, ry: -0.2, col: "#e8a0b8" });
        B.prop.lampPost({ x: 2.2, z: -0.5 });
        B.plate(1.4, 0.35, tx(B, "1961", CREAM, INK, 1.4, 0.35), 3.4, 2.6, -5.85, { d: 0.03 });
      },
      // the company's sunny glass HQ: a big sales chart (8 bars, 1954-1961) and the map of alleys owned
      hq: (B) => {
        B.set.room({ style: "modern", wall: "plaster:#e8e2d6", w: 10, d: 8, h: 4.2, windows: [-3.4, 3.4], door: false });
        B.prop.rug({ x: 0, z: -1.6, w: 4, d: 3, col: "#2a7a74" });
        B.box(3.4, 3.0, 0.08, "#f4f0e6", 0.9, 0.4, -3.85); B.plate(3.0, 0.4, tx(B, "SALES 1954 → 1961", CREAM, INK, 3.0, 0.4), 0.9, 3.1, -3.78, { d: 0.02 });
        H.bars = B.prop.bars3d({ x: 0.9, y: 0.5, z: -3.5, vals: [0.08, 0.12, 0.2, 0.32, 0.46, 0.62, 0.8, 1], cols: [GREEN], bw: 0.26, gap: 0.12, h: 2.4 });
        H.map = live(B, 1.8, 1.3, -2.6, 2.1, -3.85, map, { frame: "#6a4a2a", init: { n: 0 } });
        B.prop.desk({ x: -1.2, z: -1.2, w: 1.6 }); B.prop.lamp({ kind: "desk", x: -0.8, y: 0.78, z: -1.4, intensity: 2.6, dist: 5 }); B.prop.plant({ x: 3.8, z: -3.2 });
        H.keys = hide(B.dyn(B.grp(0, 0, 0, 0, 1))); for (let i = 0; i < 5; i++) B.box(0.04, 0.16, 0.01, GOLD, (i - 2) * 0.05, 0, 0, { in: H.keys });
      },
      // a broker's office with a big price board
      broker: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#4a5a8a", floor: "carpet:#3a3a4a", w: 9, d: 7, h: 4, windows: [-3.0], door: false });
        H.board = live(B, 2.6, 1.7, 0.6, 2.2, -3.42, board, { frame: "#c9a44a", init: { p: "$75" } });
        B.prop.desk({ x: -0.6, z: -1.2, w: 1.6 }); B.prop.phone({ x: -0.3, y: 0.78, z: -1.3 });
        H.paper = B.prop.newspaper({ x: -1.0, y: 0.8, z: -1.1, s: 0.6, flat: true, text: "BOWLING\nBOOM" });
        B.prop.lamp({ kind: "floor", x: -3.2, z: -2.6, intensity: 2.4, dist: 6 });
      },
      // sunny suburban sidewalk lemonade stand (analogy)
      lemonade: (B) => {
        B.set.landscape({ kind: "meadow", hills: true, seed: 31, clear: 9 });
        B.prop.fence({ x: 0, z: -3.6, w: 8 }); B.prop.tree({ kind: "oak", x: -3.4, z: -4.6 }); B.prop.tree({ kind: "oak", x: 3.8, z: -5.4 });
        B.box(1.8, 0.9, 0.7, "planks:#f2e0a8", 0, 0, -1.8); B.box(1.9, 0.06, 0.8, "#f4efe2", 0, 0.9, -1.8);
        B.plate(1.7, 0.45, tx(B, "LEMONADE 25¢", GOLD, INK, 1.7, 0.45), 0, 0.55, -1.42, { d: 0.02 });
        for (const sx of [-0.85, 0.85]) B.box(0.06, 1.2, 0.06, "#f4efe2", sx, 0.9, -2.1); B.box(1.9, 0.08, 0.9, "stripes:#f2c14e:#f4efe2", 0, 2.1, -1.9);
        B.cyl(0.14, 0.12, 0.34, "#f8e878", -0.5, 0.96, -1.9, { seg: 14 }); for (let i = 0; i < 3; i++) B.cyl(0.05, 0.04, 0.12, "#f4f6fa", 0.2 + i * 0.16, 0.96, -1.7, { seg: 10 });
        H.cashbox = B.box(0.3, 0.14, 0.22, "metal:#3a6a9a", 0.6, 0.96, -1.95);
      },
      // plum metaphor stage: a sales tower and an empty glass cash box
      stage: (B) => {
        B.set.stage({ floor: "#e8dcc8", back: PLUM });
        B.prop.pedestal({ x: -1.0, z: -2.0, r: 0.8, h: 0.3, col: "#f4efe2" }); B.prop.pedestal({ x: 1.1, z: -2.0, r: 0.8, h: 0.3, col: "#f4efe2" });
        H.tower = B.prop.bars3d({ x: -1.0, y: 0.3, z: -2.0, vals: [1], cols: [GOLD], bw: 0.9, h: 3.4 });
        B.plate(1.2, 0.4, tx(B, "SALES", GOLD, INK, 1.2, 0.4), -1.0, 0.65, -1.5, { d: 0.03 });
        const cb = B.grp(1.1, 0.3, -2.0, 0, 1); for (const sx of [-0.5, 0.5]) for (const sz of [-0.4, 0.4]) B.box(0.05, 0.8, 0.05, "metal:#c9ccd2", sx, 0, sz, { in: cb });
        for (const y of [0, 0.78]) for (const sz of [-0.4, 0.4]) B.box(1.05, 0.05, 0.05, "metal:#c9ccd2", 0, y, sz, { in: cb }); for (const y of [0, 0.78]) for (const sx of [-0.5, 0.5]) B.box(0.05, 0.05, 0.85, "metal:#c9ccd2", sx, y, 0, { in: cb });
        B.plate(1.0, 0.35, tx(B, "CASH", GREEN, "#ffffff", 1.0, 0.35), 1.1, 1.45, -2.0, { d: 0.03 });
        H.ious = []; for (let i = 0; i < 7; i++) H.ious.push(hide(B.dyn(B.plate(0.36, 0.22, tx(B, "IOU", CREAM, RED, 0.36, 0.22), -1.0, 3.0, -1.6, { d: 0.005 }))));
        B.lamp(0, 5, 3, "#fff0d8", 1.6, 14);
      },
    },
    shots: (() => {
      const tStock = W(0, "stock"), tMachine = W(1, "machine"), tAmerica = W(1, "America"), tImag = W(2, "Imagine"), tLenny2 = W(2, "Lenny,"), tBr3 = W(3, "Brunswick"), tPay = W(3, "pay"), tLittle = W(3, "little"),
        tSales = W(4, "Sales"), tThirty = W(4, "thirty-three"), tFour = W(4, "four"), tTwenty = W(4, "twenty-two"), tYour = W(5, "Your"), tFree = W(5, "free"), tIn = W(6, "In"), tSeventy = W(6, "seventy-five"), tThirteen = W(6, "thirteen."),
        tRecord = W(7, "Record"), tCrash = W(7, "crash?"), tYou = W(8, "You"), tLends = W(8, "lends"), tQuarter = W(8, "quarter."), tBooming = W(9, "Booming"), tEmpty = W(9, "Empty"), tBox = W(9, "box."),
        tThen = W(10, "Then"), tLenny10 = W(10, "Lenny"), tPayC = W(10, "pay,"), tNeither = W(10, "neither"), tBr11 = W(11, "Brunswick"), tThen11 = W(11, "then"), tCenters = W(11, "centers."),
        tSoon = W(12, "Soon"), tHundred = W(12, "hundred"), tBr13 = W(13, "Brunswick"), tSold = W(13, "sold"), tLent = W(13, "lent"), tThem = W(13, "them."), tFollow = W(14, "Follow.");
      // ball roll toward the centre rack, strike at f0+d
      const roll = (f, f0, d) => { const k = E.prog(f, f0, f0 + d); H.ball.position.set(0.04 * Math.sin(k * 3), 0.11, E.lerp(2.4, -5.3, k)); H.ball.rotation.x = -k * 30; return k; };
      const strike = (f, f0) => { const k = E.prog(f, f0, f0 + 16); if (k <= 0) return; H.pins.forEach((p, i) => { const a = i * 2.1 + 0.4, s = 0.9 + (i % 3) * 0.4; p.position.x += Math.cos(a) * s * k; p.position.z += -0.3 * k - Math.abs(Math.sin(a)) * 0.6 * k; p.position.y += 0.9 * Math.sin(Math.min(1, k) * Math.PI) * (0.5 + (i % 2)); p.rotation.z = (i % 2 ? 1 : -1) * 2.2 * k; p.rotation.x = 1.4 * k; }); };
      const machine = (f) => { H.turret.rotation.y = f * 0.08; H.gears.forEach((g, i) => (g.rotation.z = (i ? -1 : 1) * f * 0.12)); };
      const deck = (f, f0) => { const k = E.ss(E.prog(f, f0, f0 + 22)) - E.ss(E.prog(f, f0 + 34, f0 + 50)); H.deck.position.y = 1.25 - 1.22 * Math.max(0, k); };
      const bars = (k) => H.bars.grow(H.bars.bars.map((_, i) => E.ss(E.clamp ? E.clamp(k * 8 - i, 0, 1) : Math.min(1, Math.max(0, k * 8 - i)))));
      return [
        // 0 · frame 0: a ball already rolling down lane 3, the camera rides behind it; STRIKE on the pins; 1961
        { set: "lanes", f: 0, light: "interior", steady: true,
          cam: (u, lf, f) => { const k = E.prog(f, 0, 34), z = E.lerp(2.4, -5.3, Math.min(k, 1)); const cz = Math.max(z + 2.2, -2.6); return { p: [0.35, 0.75 + 0.3 * k, cz], t: [0, 0.3, Math.min(z, -3.6) - 1.2], fov: 42, roll: 0 }; },
          act: (S, u, f) => { roll(f, 0, 34); strike(f, 34); S.pop("impact", 34, 30, { x: 0, y: 1.0, z: -5.2, w: 1.4, h: 0.5, text: "STRIKE!" }); S.kick(35, 0.2);
            S.pop("label", 46, 40, { x: 0, y: 1.7, z: -5.0, w: 0.9, h: 0.32, text: "1961", bg: GOLD, col: INK, hold: true }); } },
        // 1 · America's hottest stock: whip to the broker's board, price climbing, green arrow; HOTTEST STOCK
        { set: "broker", word: [0, "stock"], lead: 4, trans: "whip", dir: 1, light: "office", cam: CAM.fit([0.3, 1.7, -2.6], { w: 3.2, a0: -14, a1: -4, e0: 6, e1: 3, push: 0.14 }),
          act: (S, u, f) => { H.board.draw({ p: "$75", k: Math.min(1, 0.3 + (f - tStock) / 50) }); S.actor("broker", { x: -0.6, z: -1.7, expr: "laugh", prop: "point", look: 0.6 });
            S.pop("arrow", tStock + 6, 40, { x: 1.95, y: 1.9, z: -3.2, w: 0.35, h: 0.6, dir: "up" }); S.pop("label", tStock - 2, 60, { x: 0.6, y: 3.35, z: -3.1, w: 1.8, h: 0.34, text: "HOTTEST STOCK", bg: RED, col: "#ffffff", hold: true }); } },
        // 2 · a machine set up the pins by itself: dissolve into the pinsetter room, the deck lowers ten pins
        { set: "pinroom", word: [1, "machine"], trans: "dissolve", light: "lamp", cam: CAM.fit([0, 1.7, -2.1], { w: 3.4, a0: -16, a1: 8, e0: 10, e1: 6, push: 0.1 }),
          act: (S, u, f) => { machine(f); deck(f, tMachine + 4); S.pop("sparks", tMachine + 26, 20, { x: 0, y: 0.3, z: -1.7, w: 1.2, h: 0.4 }); S.sfx("tap", tMachine + 24); } },
        // 3 · and America went bowling: whip to the neon suburban strip at dusk, families marching to the alleys
        { set: "suburb", word: [1, "America"], trans: "whip", dir: -1, light: "dusk", cam: CAM.fit([0, 2.0, -2.0], { w: 7, a0: -8, a1: 2, e0: 12, e1: 8, push: 0.1 }),
          act: (S, u, f) => { const ph = f * 0.05; S.actor("walker", { x: -1.6, z: 1.0 - u * 2.2, mode: "march", phase: ph, expr: "grin" }); S.actor("rival2", { key: "w2", x: 1.4, z: 1.6 - u * 2.4, mode: "march", phase: ph + 1, expr: "smile" });
            S.actor("tommy", { key: "w3", x: 0.4, z: 2.2 - u * 2.2, mode: "march", phase: ph + 2, expr: "laugh" }); S.actor("rival1", { key: "w4", x: -0.4, z: 2.8 - u * 2.0, mode: "march", phase: ph + 0.5, expr: "grin" }); } },
        // 4 · Imagine you're Lenny, opening a shiny new alley: Lenny before his alley; LENNY + GRAND OPENING
        { set: "suburb", word: [2, "Imagine"], light: "golden", cam: CAM.fit([0, 1.8, -3.6], { w: 3.0, a0: 12, a1: 2, e0: 6, e1: 4, push: 0.14 }),
          act: (S, u, f) => { S.actor("lenny", { x: 0.2, z: -3.6, expr: "laugh", prop: "fists", look: 0 });
            S.pop("label", tLenny2 - 2, 60, { x: 0.2, y: 2.5, z: -3.4, w: 0.9, h: 0.32, text: "LENNY", bg: GOLD, col: INK, hold: true }); S.pop("confetti", tLenny2 + 10, 40, { x: 0.2, y: 2.6, z: -3.4, w: 2.2, h: 1.0 }); } },
        // 5 · Brunswick sells you the pinsetters: whip inside the alley, salesman Sal shakes on it; bubble "Pay later!"
        { set: "lanes", word: [3, "Brunswick"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0, 1.45, 3.0], { w: 2.6, a0: -14, a1: -4, e0: 6, e1: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("sal", { x: -0.55, z: 3.0, expr: "grin", prop: "point", look: 0.5 }); S.actor("lenny", { x: 0.55, z: 3.0, expr: f > tPay ? "laugh" : "smile", prop: "hold", look: -0.5 });
            S.pop("label", tBr3 - 2, 40, { x: -0.55, y: 2.45, z: 3.2, w: 1.2, h: 0.3, text: "BRUNSWICK", bg: CREAM, col: INK, hold: true });
            S.say("Pay later!", tPay - 6, 40, { x: -0.1, y: AH + 0.6, z: 3.2, w: 0.9, h: 0.36, tail: "left" }); } },
        // 6 · a little each month: insert on Lenny holding the payment book, coins drip out; $ EACH MONTH
        { set: "lanes", word: [3, "little"], light: "interior", coc: 11, cam: CAM.fit([0.55, 1.4, 3.0], { w: 1.3, a0: 8, a1: 2, elev: 3, push: 0.1 }),
          act: (S, u, f) => { S.actor("lenny", { x: 0.55, z: 3.0, expr: "smile_closed", prop: "hold", look: 0 });
            for (let i = 0; i < 3; i++) S.pop("coin", tLittle + i * 9, 12, { x: 0.8, y: 1.3, z: 3.3, w: 0.18, h: 0.18, rise: -0.3 });
            S.pop("label", tLittle - 2, 36, { x: 0.55, y: 2.05, z: 3.2, w: 1.1, h: 0.26, text: "$ EACH MONTH", bg: GOLD, col: INK, hold: true }); } },
        // 7 · Sales jump from $33 million: whip to the sunny HQ, the sales chart starts climbing
        { set: "hq", word: [4, "Sales"], trans: "whip", dir: -1, light: "office", cam: CAM.fit([0.3, 1.8, -2.4], { w: 3.6, a0: -12, a1: -2, e0: 6, e1: 4, push: 0.12 }),
          act: (S, u, f) => { bars(E.prog(f, tSales, tFour + 30) * 0.5 + 0.06); S.actor("sal", { x: -1.0, z: -1.7, expr: "grin", prop: "point", look: 0.6 });
            S.pop("label", tThirty - 2, 50, { x: -0.1, y: 1.1, z: -3.0, w: 0.9, h: 0.3, text: "$33M", bg: CREAM, col: INK, hold: true }); } },
        // 8 · to $422 million: close on the tall bar topping out; $422M, kick
        { set: "hq", word: [4, "four"], light: "office", coc: 10, cam: CAM.fit([1.3, 2.4, -3.2], { w: 1.8, a0: 8, a1: 2, e0: -4, e1: 2, push: 0.12 }),
          act: (S, u, f) => { bars(0.55 + 0.45 * E.ss(E.prog(f, tFour, tTwenty + 10))); S.kick(tTwenty + 6, 0.1);
            S.pop("label", tTwenty, 40, { x: 1.55, y: 3.25, z: -3.2, w: 0.95, h: 0.32, text: "$422M", bg: GREEN, col: "#ffffff", hold: true }); S.pop("confetti", tTwenty + 4, 30, { x: 1.4, y: 3.2, z: -3.2, w: 1.4, h: 0.7 }); } },
        // 9 · Your town gets more lanes…: dissolve to a high crane over the strip at neon night, BOWL signs everywhere
        { set: "suburb", word: [5, "Your"], trans: "dissolve", light: "neon", cam: CAM.fit([0, 2.6, -4.0], { w: 8, a0: 0, a1: 4, e0: 16, e1: 12, push: 0.1 }),
          act: (S, u, f) => { S.pop("label", tYour + 6, 60, { x: 0, y: 4.4, z: -3.0, w: 3.4, h: 0.6, text: "BOWL · BOWL · BOWL", bg: PINK, col: INK, hold: true }); } },
        // 10 · …than people free on Tuesday night: three owners beg one passer-by; bubble "Bowl here!"
        { set: "suburb", word: [5, "free"], light: "neon", cam: CAM.fit([0, 1.4, -1.6], { w: 3.4, a0: -10, a1: -2, e0: 6, e1: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("walker", { x: 0, z: -1.2, expr: "nervous", prop: "shrug", look: 0 }); S.actor("lenny", { x: -1.1, z: -1.8, expr: "grin", prop: "point", look: 0.6 }); S.actor("rival1", { x: 1.1, z: -1.8, expr: "grin", prop: "point", look: -0.6 });
            S.actor("rival2", { x: 0.0, z: -2.6, expr: "laugh", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.5), look: 0 });
            S.say("Bowl here!", tFree - 4, 36, { x: -0.9, y: AH + 0.6, z: -1.4, w: 1.3, h: 0.48, tail: "right" }); } },
        // 11 · In 1962: smash to the broker's office in a storm, the board turns red; 1962
        { set: "broker", word: [6, "In"], trans: "smash", light: "storm", cam: CAM.fit([0.2, 1.7, -2.4], { w: 3.4, a0: 10, a1: 2, e0: 6, e1: 4, push: 0.1, roll: 2 }),
          act: (S, u, f) => { H.board.draw({ p: "$75", down: true, k: Math.min(1, (f - tIn) / 40 + 0.3) }); S.actor("broker", { x: -1.0, z: -1.9, expr: "nervous", prop: "chin", look: 0.6 });
            S.pop("label", tIn, 50, { x: -1.0, y: 2.45, z: -1.8, w: 0.9, h: 0.34, text: "1962", bg: CREAM, col: INK, hold: true }); } },
        // 12 · from $75 to $13: insert on the board, the price flips to $13, red arrow down; broker shocked
        { set: "broker", word: [6, "seventy-five"], light: "storm", coc: 9, cam: CAM.fit([0.2, 2.0, -2.6], { w: 2.6, a0: 6, a1: 0, elev: 3, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({ p: f >= tThirteen ? "$13" : "$75", down: true, k: 1 }); S.actor("broker", { x: -0.7, z: -1.9, expr: f >= tThirteen ? "shock" : "nervous", prop: "shrug", look: 0.5 }); S.kick(tThirteen, 0.16);
            S.pop("arrow", tThirteen, 30, { x: 1.95, y: 1.7, z: -3.2, w: 0.35, h: 0.6, dir: "down" }); } },
        // 13 · Record sales. So why the crash?: dissolve to the HQ, Sal under the tall chart, question mark
        { set: "hq", word: [7, "Record"], trans: "dissolve", light: "office", cam: CAM.fit([0.2, 1.8, -2.6], { w: 3.4, a0: 10, a1: 0, e0: 6, e1: 4, push: 0.12 }),
          act: (S, u, f) => { bars(1); S.actor("sal", { x: -1.2, z: -2.2, expr: "nervous", prop: "shrug", look: 0.3, headTilt: 8 }); S.pop("question", tCrash - 4, 30, { x: -0.8, y: AH + 0.5, z: -2.0, w: 0.35, h: 0.5, hold: true });
            S.pop("label", tRecord, 40, { x: 0.9, y: 3.6, z: -3.4, w: 1.5, h: 0.3, text: "RECORD SALES", bg: GREEN, col: "#ffffff", hold: true }); } },
        // 14 · You see, picture a lemonade stand: whip to a sunny lemonade stand, Penny serving Tommy
        { set: "lemonade", word: [8, "You"], trans: "whip", dir: 1, light: "noon", cam: CAM.fit([0, 1.1, -1.6], { w: 3.0, a0: -12, a1: -4, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { S.actor("penny", { x: -1.3, z: -1.5, expr: "smile", prop: "wave", wave: 0.5, look: 0.4 }); S.actor("tommy", { x: 0.9, z: -0.9, expr: "smile", prop: "point", look: -0.6 }); } },
        // 15 · that lends each customer the quarter: close, Penny hands Tommy a quarter, he hands it straight back; LOAN 25¢
        { set: "lemonade", word: [8, "lends"], light: "noon", coc: 10, cam: CAM.fit([0.0, 1.05, -1.2], { w: 2.2, a0: 12, a1: 4, elev: 3, push: 0.12 }),
          act: (S, u, f) => { S.actor("penny", { x: -0.6, z: -1.3, expr: "grin", prop: "point", look: 0.5 }); S.actor("tommy", { x: 0.6, z: -1.0, expr: f > tQuarter ? "laugh" : "smile", prop: "hold", look: -0.5 });
            S.pop("coin", tLends, 16, { x: 0.1, y: 1.05, z: -1.6, w: 0.18, h: 0.18, rise: 0.0 }); S.pop("coin", tQuarter + 2, 16, { x: 0.3, y: 1.05, z: -1.4, w: 0.18, h: 0.18 });
            S.pop("label", tLends - 2, 46, { x: 0.2, y: 1.85, z: -1.4, w: 1.0, h: 0.28, text: "LOAN: 25¢", bg: GOLD, col: INK, hold: true }); } },
        // 16 · Booming sales: push THROUGH the cashbox into the plum stage, the SALES tower shoots up
        { set: "stage", word: [9, "Booming"], trans: "zoom", light: K.backdrop(PLUM), cam: CAM.fit([0, 2.0, -2.0], { w: 4.2, a0: -10, a1: 0, e0: 10, e1: 6, push: 0.1 }),
          act: (S, u, f) => { H.tower.grow(0.05 + 0.95 * E.back(E.prog(f, tBooming - 2, tBooming + 16)));
            H.ious.forEach((p, i) => { const k = E.prog(f, tBooming + i * 4, tBooming + 30 + i * 4); p.visible = k > 0 && k < 1; p.position.set(-1.6 + i * 0.5, 3.6 - 3.2 * k, -1.4 + 0.1 * i); p.rotation.z = Math.sin(f * 0.2 + i) * 0.5; }); } },
        // 17 · Empty cash box: close on the glass box, nothing inside; CASH: $0, kick on "box."
        { set: "stage", word: [9, "Empty"], light: K.backdrop(PLUM), coc: 10, cam: CAM.fit([1.1, 0.9, -2.0], { w: 1.8, a0: 8, a1: 2, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.tower.grow(1); S.kick(tBox, 0.12); S.pop("puff", tBox, 18, { x: 1.1, y: 0.7, z: -1.9, w: 0.5, h: 0.3 });
            S.pop("label", tEmpty, 40, { x: 1.1, y: 1.95, z: -1.8, w: 0.9, h: 0.32, text: "$0", bg: RED, col: "#ffffff", hold: true }); } },
        // 18 · Then the bowlers stop coming: whip to Lenny's alley at night, empty lanes, Lenny alone
        { set: "lanes", word: [10, "Then"], trans: "whip", dir: -1, light: "night", cam: CAM.fit([0, 1.6, 0.8], { w: 4.2, a0: -6, a1: 2, e0: 10, e1: 6, push: 0.08 }),
          act: (S, u, f) => { S.actor("lenny", { x: 0.9, z: 2.8, expr: "nervous", prop: "chin", look: -0.3 }); S.pop("label", tThen + 4, 46, { x: 0, y: 2.5, z: -1.0, w: 2.4, h: 0.5, text: "NOBODY BOWLING", bg: CREAM, col: INK, hold: true }); } },
        // 19 · Lenny can't pay: close, Lenny turns out his empty pockets, sweat; bubble "Can't pay!"
        { set: "lanes", word: [10, "Lenny"], light: "night", coc: 10, cam: CAM.fit([0.9, 1.5, 2.8], { w: 1.5, a0: 10, a1: 4, elev: 3, push: 0.12 }),
          act: (S, u, f) => { S.actor("lenny", { x: 0.9, z: 2.8, expr: "nervous", prop: "shrug", look: 0 }); S.pop("sweat", tLenny10 + 4, 26, { x: 1.15, y: AH + 0.1, z: 3.0, w: 0.2, h: 0.2 });
            S.say("Can't pay!", tPayC - 6, 30, { x: 0.45, y: AH + 0.5, z: 3.0, w: 0.75, h: 0.32, tail: "right" }); } },
        // 20 · and neither can alley after alley: whip to the strip at night, CLOSED tags pop on alley after alley
        { set: "suburb", word: [10, "neither"], trans: "whip", dir: 1, light: "night", cam: CAM.fit([0, 2.6, -3.0], { w: 7.5, a0: 4, a1: -2, e0: 12, e1: 8, push: 0.08 }),
          act: (S, u, f) => { [[-1.3, 0], [1.3, 7], [-1.1, 14], [1.1, 21]].forEach(([x, d], i) => S.pop("label", tNeither + d, 60, { x, y: 2.3 + i * 0.6, z: -0.5 - i * 1.4, w: 1.5, h: 0.5, text: "CLOSED", bg: RED, col: "#ffffff", hold: true })); } },
        // 21 · Brunswick takes back the machines: back inside, Sal and a mover wheel a PINSETTER crate out; REPOSSESSED
        { set: "lanes", word: [11, "Brunswick"], trans: "whip", dir: -1, light: "night", cam: CAM.fit([0, 1.4, 2.6], { w: 3.2, a0: -12, a1: -4, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { const dx = -1.4 * E.prog(f, tBr11, tThen11 + 6); H.crate.visible = true; H.crate.position.set(0.2 + dx, 0, 2.5);
            S.actor("helper", { x: 1.1 + dx, z: 2.5, expr: "stern", prop: "fists", look: -0.5 }); S.actor("sal", { x: -1.1 + dx, z: 2.9, expr: "stern", prop: "point", look: 0.5 });
            S.pop("label", tBr11 + 6, 50, { x: 0.2, y: 2.25, z: 2.7, w: 1.4, h: 0.32, text: "REPOSSESSED", bg: RED, col: "#ffffff", hold: true }); } },
        // 22 · then whole bowling centers: whip outside, a red OWNED BY BRUNSWICK banner drops over Lenny's sign
        { set: "suburb", word: [11, "then"], trans: "whip", dir: 1, light: "storm", cam: CAM.fit([0, 2.5, -4.4], { w: 5.6, a0: -4, a1: 2, e0: 4, e1: 2, push: 0.06 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tThen11 + 6, tCenters)); H.banner.visible = k > 0; H.banner.position.y = 5.6 - 2.0 * k; S.kick(tCenters, 0.1);
            S.actor("lenny", { x: -0.9, z: -3.2, expr: "pained", prop: "shrug", look: 0.4 }); } },
        // 23 · Soon it owns over a hundred alleys: the HQ at night, the wall map fills with dots, Sal holds a ring of keys
        { set: "hq", word: [12, "Soon"], trans: "dissolve", light: "night", cam: CAM.fit([-1.9, 1.8, -2.8], { w: 2.8, a0: -10, a1: 0, e0: 6, e1: 4, push: 0.12 }),
          act: (S, u, f) => { H.map.draw({ n: Math.round(131 * E.ss(E.prog(f, tSoon + 4, tHundred + 14))) }); H.keys.visible = true; H.keys.position.set(-1.0, 1.2 + 0.03 * Math.sin(f * 0.4), -2.0);
            S.actor("sal", { x: -1.3, z: -2.3, expr: f > tHundred ? "shock" : "nervous", prop: "hold", look: 0.2 });
            S.pop("label", tHundred - 2, 50, { x: -2.6, y: 3.05, z: -3.6, w: 1.3, h: 0.32, text: "100+ ALLEYS", bg: RED, col: "#ffffff", hold: true }); } },
        // 24 · Brunswick hadn't really sold those machines: the empty alley, Sal alone at the foul line with a ball; SOLD?
        { set: "lanes", word: [13, "Brunswick"], trans: "whip", dir: 1, light: "night", cam: CAM.fit([0, 1.45, 2.6], { w: 2.2, a0: 14, a1: 6, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.ball.position.set(0.32, 0.95, 2.75); S.actor("sal", { x: 0.0, z: 2.6, expr: "nervous", prop: "hold", look: 0.2 });
            S.pop("label", tSold - 2, 46, { x: 0, y: 2.4, z: 2.8, w: 0.9, h: 0.32, text: "SOLD?", bg: CREAM, col: INK, hold: true }); } },
        // 25 · It had lent them: low behind the ball rolling into the pins — STRIKE on "them.": pins burst; LENT!
        { set: "lanes", word: [13, "lent"], lead: 6, light: "night", steady: true, cam: CAM.fit([0, 0.6, -4.6], { w: 2.2, a0: 4, a1: 0, e0: 4, e1: 4, push: 0.06 }),
          act: (S, u, f) => { const f0 = tThem - 12; const k = E.prog(f, f0, tThem); H.ball.position.set(0, 0.11, E.lerp(-2.6, -5.3, k)); H.ball.rotation.x = -k * 12; strike(f, tThem);
            S.kick(tThem, 0.3); S.pop("impact", tThem, 26, { x: 0, y: 1.2, z: -5.0, w: 1.3, h: 0.5, text: "LENT!" }); S.pop("burst", tThem, 18, { x: 0, y: 0.4, z: -5.2, w: 1.2, h: 0.8 }); } },
        // 26 · Follow…: calm alley in warm light, Lenny smiling, points up at the follow card, framed low
        { set: "lanes", word: [14, "Follow."], lead: 2, steady: true, light: "interior", cam: CAM.fit([0, 2.25, 2.8], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { S.actor("lenny", { x: 0, z: 3.0, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
