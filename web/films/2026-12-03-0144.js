// "The Spare Key Inside the House" — Enron employees' 401(k), Houston, 2000-2001.
// Sources: GAO-02-480T (63% of 401(k) assets in company stock end-2000; match paid in Enron stock; lockdown while changing
// recordkeepers), Sen. Lieberman hearing statement (about two-thirds; locked out at least two weeks late Oct / early Nov 2001),
// Reason 27 Dec 2001 (62%; freeze Oct 26 - Nov 12), CBS News (10-day freeze; workers went down with the ship), CNN Money 2002,
// Britannica ($90 mid-2000 -> under $1; Chapter 11 on Dec 2, 2001), History.com ($90.75 Aug 2000; $0.26 Nov 30 2001; Dec 2, 2001).
// Invented for illustration: Dale the office worker and his coworker Rita, the house and the spare key, the ship at sea.
// Worlds: a Houston office-tower lobby with a giant stock screen; a 2001 cubicle floor with Dale's beige PC (his 401(k) pie);
// a suburban house at night with the spare key hanging inside the window (analogy); a storm-sea stage where the ENRON ship
// carries PAYCHECK and SAVINGS crates and sinks (metaphor).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const PI = Math.PI;
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#d8392f", GREEN = "#2fae5a", NAVY = "#1b2a44";
  const SEA = K.backdrop("#3a4f78");

  const tt = (B, s, bg, fg, pw, ph, font = "Arial") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
    g.fillStyle = bg; g.fillRect(0, 0, w, h); const lines = s.split("\n"); let fs = Math.round((h * 0.62) / lines.length); g.font = `bold ${fs}px ${font}`;
    const mw = Math.max(...lines.map((l) => g.measureText(l).width)); if (mw > w * 0.88) fs = Math.floor((fs * w * 0.88) / mw);
    g.font = `bold ${fs}px ${font}`; g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12 + 4));
    const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const center = (c, txt, x, y, fs, col, font = "Arial Black") => { c.fillStyle = col; c.font = `bold ${fs}px ${font}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, x, y); };
  const fit = (c, txt, x, y, fs, maxw, col, font = "Arial Black") => { c.font = `bold ${fs}px ${font}`; const m = c.measureText(txt).width; if (m > maxw) fs = Math.floor((fs * maxw) / m); center(c, txt, x, y, fs, col, font); };

  // the lobby's giant stock screen. q.p price text, q.c colour, q.up 0..1 rise drawn, q.dn 0..1 crash drawn, q.crack, q.note
  const bigPaint = (c, w, h, q) => { c.fillStyle = "#0e1726"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(255,255,255,0.07)"; c.lineWidth = 3; for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(0, (i * h) / 8); c.lineTo(w, (i * h) / 8); c.stroke(); }
    fit(c, "ENRON CORP.", w / 2, h * 0.08, Math.round(h * 0.07), w * 0.7, "#b8c4d8", "Arial");
    const pts = []; const up = q.up ?? 1, dn = q.dn ?? 0; const X0 = w * 0.06, X1 = w * 0.94, Y = (v) => h * 0.5 - v * h * 0.32;
    for (let i = 0; i <= 60 * up; i++) { const x = i / 60; pts.push([X0 + x * (X1 - X0) * 0.62, Y(0.15 + 0.8 * x ** 1.4 + 0.04 * Math.sin(i * 1.7))]); }
    if (dn > 0) for (let i = 1; i <= 30 * dn; i++) { const x = i / 30; pts.push([X0 + (X1 - X0) * (0.62 + 0.36 * x), Y(0.95 - 1.12 * x ** 0.7 + 0.03 * Math.sin(i * 2.3))]); }
    const col = dn > 0 ? "#ff4a4a" : "#4fe08b"; c.lineJoin = c.lineCap = "round";
    c.strokeStyle = col + "55"; c.lineWidth = 30; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
    c.strokeStyle = col; c.lineWidth = 12; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
    c.fillStyle = "rgba(0,0,0,0.35)"; c.fillRect(0, h * 0.6, w, h * 0.34);
    fit(c, q.p ?? "$90", w / 2, h * 0.76, Math.round(h * 0.26), w * 0.9, q.c ?? "#4fe08b");
    if (q.note) fit(c, q.note, w / 2, h * 0.965, Math.round(h * 0.05), w * 0.9, "#ffd25a", "Arial");
    if (q.crack) { c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 6; const cx = w * 0.62, cy = h * 0.42;
      for (let a = 0; a < 9; a++) { const ang = a * 0.7 + 0.3; c.beginPath(); c.moveTo(cx, cy); let x = cx, y = cy; for (let s = 0; s < 4; s++) { x += Math.cos(ang + Math.sin(a * 3 + s) * 0.4) * w * 0.07; y += Math.sin(ang + Math.cos(a * 5 + s) * 0.4) * w * 0.07; c.lineTo(x, y); } c.stroke(); } } };
  // Dale's PC: his 401(k) pie. q.k = how much of the ENRON slice is drawn, q.frozen = iced + LOCKED, q.sell = blinking SELL button
  const pcPaint = (c, w, h, q) => { c.fillStyle = "#1d4f8a"; c.fillRect(0, 0, w, h); c.fillStyle = "#e8eef5"; c.fillRect(0, 0, w, h * 0.13);
    fit(c, "MY 401(k)", w / 2, h * 0.07, Math.round(h * 0.09), w * 0.8, NAVY, "Arial");
    const cx = w * 0.5, cy = h * 0.52, r = h * 0.3, k = q.k ?? 1, a0 = -PI / 2;
    c.fillStyle = "#7fb8e8"; c.beginPath(); c.arc(cx, cy, r, 0, 2 * PI); c.fill();
    c.fillStyle = RED; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, r, a0, a0 + (4 * PI / 3) * k); c.closePath(); c.fill();
    c.strokeStyle = "#ffffff"; c.lineWidth = 8; c.beginPath(); c.arc(cx, cy, r, 0, 2 * PI); c.stroke();
    if (k > 0.5) fit(c, "ENRON", cx - r * 0.25, cy + r * 0.28, Math.round(h * 0.1), r * 1.1, "#ffffff");
    fit(c, "OTHER", cx + r * 0.55, cy - r * 0.45, Math.round(h * 0.055), r * 0.6, NAVY, "Arial");
    if (q.sell) { c.fillStyle = q.blink ? "#ffd25a" : "#c8a040"; c.fillRect(w * 0.3, h * 0.86, w * 0.4, h * 0.11); fit(c, "SELL", w / 2, h * 0.915, Math.round(h * 0.08), w * 0.35, INK); }
    if (q.frozen) { c.fillStyle = "rgba(200,235,255,0.72)"; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(255,255,255,0.9)"; c.lineWidth = 5;
      for (let i = 0; i < 14; i++) { const x = (i * 97) % w, y = (i * 61) % h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 60, y + 40); c.moveTo(x + 60, y); c.lineTo(x, y + 40); c.stroke(); }
      c.fillStyle = "#1d3a6a"; c.fillRect(w * 0.08, h * 0.38, w * 0.84, h * 0.26); fit(c, "LOCKED", w / 2, h * 0.51, Math.round(h * 0.17), w * 0.78, "#ffffff"); } };
  // the house window at night: warm room with a hook and the spare key
  const winPaint = (c, w, h, q) => { c.fillStyle = q.dark ? "#3a4a6a" : "#ffd98a"; c.fillRect(0, 0, w, h); c.fillStyle = q.dark ? "#2a3550" : "#f2b85a"; c.fillRect(0, h * 0.7, w, h * 0.3);
    c.fillStyle = "#8a5a34"; c.fillRect(w * 0.42, h * 0.3, w * 0.16, h * 0.05); c.fillStyle = "#5a3a24"; c.fillRect(w * 0.49, h * 0.35, w * 0.02, h * 0.06);
    c.fillStyle = GOLD; c.strokeStyle = "#5a4010"; c.lineWidth = 10; const kx = w * 0.5, ky = h * 0.46;
    c.beginPath(); c.arc(kx, ky, w * 0.075, 0, 2 * PI); c.fill(); c.stroke(); c.fillStyle = q.dark ? "#3a4a6a" : "#ffd98a"; c.beginPath(); c.arc(kx, ky, w * 0.03, 0, 2 * PI); c.fill();
    c.fillStyle = GOLD; c.fillRect(kx - w * 0.022, ky + w * 0.07, w * 0.044, h * 0.3); c.strokeRect(kx - w * 0.022, ky + w * 0.07, w * 0.044, h * 0.3);
    for (const [dy, len] of [[0.2, 0.07], [0.27, 0.05], [0.33, 0.08]]) { c.fillRect(kx + w * 0.02, ky + h * dy, w * len, h * 0.035); c.strokeRect(kx + w * 0.02, ky + h * dy, w * len, h * 0.035); }
    c.strokeStyle = "#ffffff"; c.lineWidth = 18; c.strokeRect(0, 0, w, h); c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h * 0.28); c.moveTo(0, h * 0.25); c.lineTo(w * 0.4, h * 0.25); c.moveTo(w * 0.6, h * 0.25); c.lineTo(w, h * 0.25); c.stroke(); };

  return {
    cast: {
      dale: { jacket: "#f4f1ea", pants: "#b89a6a", boots: "#4a3020", hat: "hair", hair: "#6a4428", skin: "#f0c49a", buttons: "#3f6fb5", moustache: "#6a4428" },
      rita: { jacket: "#c25a7a", dress: "#c25a7a", pants: "#3b3f52", boots: "#2a1a14", hat: "hair", hair: "#2a1a14", skin: "#b87a52", buttons: "#ffffff" },
      ted: { jacket: "#2a3a5a", pants: "#2a3a5a", boots: "#141418", hat: "hair", hair: "#c8a070", skin: "#f5d2b4", buttons: GOLD, build: "stout" },
    },
    sets: {
      // Houston office-tower lobby: marble, glass, the giant stock screen and the ENRON sign
      lobby: (B) => {
        B.set.room({ style: "modern", w: 12, d: 9, h: 6.2, door: false, wall: "concrete:#c9ccd2", floor: "marble", windows: [-4.6, 4.6] });
        H.big = live(B, 3.2, 3.0, 0, 1.15, -4.35, bigPaint, { frame: "#2a2d36", init: {} });
        H.sign = B.dyn(B.plate(3.0, 0.7, tt(B, "ENRON", NAVY, "#ffffff", 3.0, 0.7, "Arial Black"), 0, 4.75, -4.36, { d: 0.08, edge: GOLD }));
        B.prop.counter({ x: -3.2, z: -2.4, w: 2.6, h: 1.05, col: "marble", top: NAVY });
        for (const x of [-5, 5]) B.prop.plant({ x, z: -3.6 }); B.prop.plant({ x: 3.0, z: -3.4 });
        B.prop.bench({ x: 3.6, z: -1.0, col: "metal:#5a6a7a" });
        H.boxes = [0, 1, 2].map((i) => B.prop.crate({ x: -1.6 + i * 0.5, y: -5, z: 0.4, size: 0.45, col: "#c8a878" }));
        B.lamp(0, 5.6, 0, "#fff4e0", 4, 14);
      },
      // 2001 cubicle floor: grey partitions, Dale's desk, beige PC with the 401(k) pie, a padlock waiting to drop
      office: (B) => {
        B.set.room({ style: "office", w: 9, d: 7, h: 3.1, door: false, wall: "wallpaper:#9fb2a6", floor: "carpet:#5a6478", windows: [-3, 3] });
        for (const x of [-1.6, 1.6]) B.box(0.08, 1.4, 2.2, "concrete:#8a929a", x, 0, -1.4);
        B.box(3.3, 1.4, 0.08, "concrete:#8a929a", 0, 0, -2.5);
        B.prop.desk({ x: 0, z: -1.6, w: 2.4, col: "#d8cdb6" });
        B.box(0.72, 0.62, 0.55, "#e4dcc6", 0, 0.78, -1.9); B.box(0.2, 0.06, 0.2, "#d8cdb6", 0, 0.78, -1.65);
        H.pc = live(B, 0.6, 0.48, 0, 1.12, -1.615, pcPaint, { frame: "#cfc6ae", init: { k: 0 } });
        B.box(0.5, 0.03, 0.18, "#e4dcc6", 0, 0.79, -1.25); B.box(0.08, 0.03, 0.12, "#e4dcc6", 0.4, 0.79, -1.25);
        B.cyl(0.05, 0.05, 0.12, NAVY, -0.75, 0.78, -1.4); B.plate(0.24, 0.18, tt(B, "ENRON", NAVY, "#ffffff", 0.24, 0.18), -0.75, 0.84, -1.34, { d: 0.005 });
        B.prop.plant({ x: -3.6, z: -2.8 }); B.prop.clock({ x: 2.6, y: 2.3, z: -3.42, r: 0.3 });
        H.cal = live(B, 0.55, 0.65, -2.4, 1.9, -3.43, (c, w, h, q) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, h * 0.25);
          fit(c, q.m ?? "OCT", w / 2, h * 0.13, Math.round(h * 0.16), w * 0.8, "#ffffff"); fit(c, q.d ?? "26", w / 2, h * 0.6, Math.round(h * 0.5), w * 0.8, INK); }, { frame: "#9a9a9a", init: {} });
        H.lock = B.dyn(B.grp(0, 3.5, -1.5, 0, 1)); B.box(0.42, 0.36, 0.16, "metal:#e8b83a", 0, 0, 0, { in: H.lock });
        for (const sx of [-0.13, 0.13]) B.box(0.06, 0.22, 0.06, "metal:#8a929a", sx, 0.36, 0, { in: H.lock }); B.box(0.32, 0.06, 0.06, "metal:#8a929a", 0, 0.56, 0, { in: H.lock });
        B.ball(0.04, INK, 0, 0.18, 0.085, { in: H.lock }); B.box(0.03, 0.08, 0.02, INK, 0, 0.1, 0.085, { in: H.lock }); H.lock.visible = false; H.lock.userData.base.v = false;
        H.chains = [-1, 1].map((s) => B.dyn(B.box(1.1, 0.05, 0.05, "metal:#a8b0b8", 0, 1.15, -1.58, { rz: s * 0.6 }))); H.chains.forEach((c) => { c.visible = false; c.userData.base.v = false; });
        B.prop.lamp({ kind: "hang", x: 0, y: 3.1, z: -1.4, col: "#c9ccd2", cord: 0.6, glow: "#fff4d0" });
      },
      // suburban house at night (analogy): the locked front door, the lit window with the spare key on its hook
      house: (B) => {
        B.set.landscape({ kind: "meadow", count: 0, mountains: false, hills: true, seed: 5 });
        B.box(3.2, 0.04, 6, "concrete:#a8a49a", 0.6, 0, 1.0, { cast: false });
        B.box(6.4, 2.9, 3.4, "plaster:#e8d2a8", 0, 0, -2.6);
        const roof = B.cone(4.6, 1.6, "#8a3a2a", 0, 2.9, -2.6, { seg: 4 }); roof.rotation.y = PI / 4; roof.scale.set(1.0, 1, 0.62);
        H.door = B.prop.door({ x: 0.6, z: -0.88, col: "planks:#2f6ab5" });
        H.win = live(B, 1.3, 1.1, -1.7, 1.55, -0.86, winPaint, { frame: "#f4f4f0", init: {} });
        B.box(1.5, 0.08, 0.2, "#f4f4f0", -1.7, 0.96, -0.8);
        B.box(0.9, 0.03, 0.55, "carpet:#6a3a2a", 0.6, 0.0, -0.45, { cast: false });
        B.prop.bush({ x: -2.8, z: -0.4 }); B.prop.bush({ x: 2.6, z: -0.5, col: "#3f7a3a" });
        B.prop.tree({ x: -4.5, z: -5, kind: "oak" }); B.prop.tree({ x: 5, z: -6, kind: "pine" }); B.prop.lampPost({ x: 3.4, z: 1.6 });
        B.prop.fence({ x: -3.4, z: 1.2, len: 3 });
        B.lamp(0.6, 2.6, 0.2, "#ffe2a0", 1.6, 5);
      },
      // storm sea stage (metaphor): the ENRON ship carrying the PAYCHECK and SAVINGS crates
      sea: (B) => {
        B.set.stage({ floor: "#1d3550", back: "#3a4f78" });
        B.box(40, 0.04, 40, "water", 0, 0.12, 0, { cast: false });
        H.ship = B.prop.ship({ x: 0, z: 0, s: 0.42, col: "#6a3e24", flag: "ENRON" });
        H.cargo = B.dyn(B.grp(0, 0.66, 0, 0, 1));
        const crate = (x, txt, col) => { B.box(0.62, 0.48, 0.5, "planks:#c8925a", x, 0, 0, { in: H.cargo }); B.plate(0.58, 0.2, tt(B, txt, col, "#ffffff", 0.58, 0.2), x, 0.24, 0.26, { in: H.cargo, d: 0.01 }); };
        crate(-0.75, "PAYCHECK", GREEN); crate(0.7, "SAVINGS", NAVY);
        H.clouds = [[-3, 5.5, -4], [2.8, 6.2, -5]].map(([x, y, z]) => { const g = B.dyn(B.grp(x, y, z, 0, 0.7)); for (let k = 0; k < 4; k++) B.ball(0.7, "#5a6680", (k - 1.5) * 0.8, 0.2 * (k % 2), 0, { in: g, sy: 0.7 }); return g; });
        B.lamp(0, 7, 5, "#d8e4ff", 4, 22);
      },
    },
    shots: (() => {
      const tTo = W(0, "to"), tOne = W(0, "one:"), tWork = W(0, "workers"), tRet = W(0, "retirement"), tIn0 = W(0, "in.");
      const tTwo1 = W(1, "two"), tThirds = W(1, "thirds"), tSat = W(1, "sat"), tIt1 = W(1, "it.");
      const tOct = W(2, "October"), tPrice = W(2, "price"), tSlid = W(2, "slid,"), tPlan2 = W(2, "plan"), tFroze = W(2, "froze.");
      const tWeeks = W(3, "weeks,"), tNobody = W(3, "nobody"), tSell = W(3, "sell.");
      const tWhy = W(4, "why"), tBet4 = W(4, "bet"), tStock4 = W(4, "stock?");
      const tSee = W(5, "see,"), tBet5 = W(5, "bet."), tIt5 = W(5, "It"), tComp = W(5, "company.");
      const tSpare = W(6, "spare"), tKey = W(6, "key"), tHouse = W(6, "house.");
      const tDec = W(7, "December"), tEnron = W(7, "Enron"), tBank = W(7, "bankrupt.");
      const tPay = W(8, "paychecks"), tSav = W(8, "savings"), tSank = W(8, "sank"), tShip = W(8, "ship.");
      const crashVals = [90, 84, 71, 55, 38, 22, 11, 4, 0.26];
      const money = (v) => (v < 1 ? "$" + v.toFixed(2) : "$" + Math.round(v));
      // ship pose: sink 0..1
      const shipAt = (S, f, sink, daleOn = true) => { const bob = 0.05 * Math.sin(f * 0.12), tilt = 0.04 * Math.sin(f * 0.09) + 0.35 * sink * sink;
        const y = bob - 2.4 * sink * sink; H.ship.position.y = y; H.ship.rotation.z = tilt; H.cargo.position.set(0, 0.66 + y + 0.05 * Math.sin(f * 0.12 + 0.4), 0); H.cargo.rotation.z = tilt;
        if (daleOn && sink < 0.6) S.actor("dale", { x: 0, y: 0.62 + y, z: 0.25, scale: 0.42, expr: sink > 0.05 ? "shock" : "nervous", prop: sink > 0.05 ? "up" : "hold", tilt: tilt * 40 }); };
      return [
        // 0 · frame 0: the giant ENRON price screen — green line racing up at $90, then the crash races the number to $0.26, the glass cracks
        { set: "lobby", f: 0, light: "office", cam: CAM.fit([0, 2.65, -4.3], { w: 3.5, a0: -6, a1: 4, elev: -2, push: 0.16 }),
          act: (S, u, f) => { const up = E.prog(f, 0, tTo - 2), dn = E.prog(f, tTo - 2, tOne + 4); const n = Math.min(crashVals.length - 1, Math.floor(dn * (crashVals.length - 1) + 1e-6));
            H.big.draw({ up: Math.max(0.35, up), dn, p: dn > 0 ? money(crashVals[n]) : "$90", c: dn > 0 ? "#ff4a4a" : "#4fe08b", crack: f >= tOne + 4 });
            for (let i = 1; i < crashVals.length; i++) S.pop("arrow", Math.round(E.lerp(tTo - 2, tOne + 4, i / (crashVals.length - 1))), 9, { x: 1.35, y: 1.9, z: -4.1, w: 0.35, h: 0.55, dir: "down" });
            S.kick(tOne + 4, 0.18); S.pop("impact", tOne + 4, 22, { x: 0.6, y: 2.9, z: -4.0, w: 1.8, h: 0.6, text: "CRASH!" }); S.pop("sparks", tOne + 4, 16, { x: 0.4, y: 2.6, z: -4.0, w: 1.6, h: 1.2 }); } },
        // 1 · Enron's workers: whip to the wide lobby — Dale and Rita walk in under the ENRON sign, YOU label
        { set: "lobby", word: [0, "workers"], lead: 3, trans: "whip", dir: 1, light: "office", cam: CAM.fit([0, 2.6, -2.4], { w: 5.6, a0: -10, a1: -3, elev: 4, push: 0.05 }),
          act: (S, u, f) => { H.big.draw({ up: 1, dn: 0, p: "$90", c: "#4fe08b", note: "2000 · EMPLOYEE OWNED" });
            S.actor("dale", { x: E.lerp(-1.2, -0.4, u), z: -1.2, mode: "stroll", phase: f * 0.05, expr: "grin", look: 0.3 }); S.actor("rita", { x: E.lerp(0.3, 1.0, u), z: -1.6, mode: "stroll", phase: f * 0.05 + 1, expr: "smile", look: -0.3 });
            S.pop("label", tWork + 4, 60, { x: -0.6, y: AH + 0.6, z: -1.0, w: 0.9, h: 0.34, text: "YOU: DALE", bg: GOLD, col: INK, hold: true, w: 1.3, h: 0.46 }); } },
        // 2 · kept their retirement in.: whip to the cubicle — the PC's pie starts filling with ENRON
        { set: "office", word: [0, "retirement"], lead: 3, trans: "whip", dir: -1, light: "office", steady: true, coc: 10, cam: CAM.fit([0, 1.36, -1.6], { w: 1.0, a0: 6, a1: 0, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.pc.draw({ k: 0.15 }); S.pop("label", tRet, 40, { x: 0, y: 1.78, z: -1.5, w: 0.8, h: 0.2, text: "RETIREMENT", bg: GREEN, col: "#ffffff", hold: true }); } },
        // 3 · About two thirds of their whole plan: the red ENRON slice sweeps to 2/3
        { set: "office", beat: 1, light: "office", steady: true, coc: 11, cam: CAM.fit([0, 1.36, -1.6], { w: 0.82, a0: -4, a1: 2, elev: 1, push: 0.12 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, S.a, tThirds + 8)); H.pc.draw({ k: Math.round(Math.max(0.15, k) * 40) / 40 });
            S.pop("label", tThirds - 2, 50, { x: -0.18, y: 1.72, z: -1.5, w: 0.42, h: 0.18, text: "2/3", bg: RED, col: "#ffffff", hold: true }); S.pop("burst", tThirds + 8, 14, { x: 0, y: 1.36, z: -1.5, w: 0.6, h: 0.5 }); } },
        // 4 · sat in it.: Dale at his desk, relaxed with his ENRON mug — "It's our company!"
        { set: "office", word: [1, "sat"], lead: 4, light: "office", cam: CAM.fit([0.4, 1.2, -1.1], { w: 2.5, a0: 18, a1: 10, elev: 5, push: 0.08 }),
          act: (S, u, f) => { H.pc.draw({ k: 1 }); S.actor("dale", { x: 0.95, z: -0.95, expr: "smile_closed", prop: "hold", look: -0.4 });
            S.pop("heart", tIt1, 26, { x: 1.2, y: AH + 0.45, z: -0.8, w: 0.3, h: 0.3, rise: 0.3 }); } },
        // 5 · Then, in October two thousand one, the price slid,: whip to the lobby screen — OCT 2001, the line slides red
        { set: "lobby", beat: 2, trans: "whip", dir: 1, light: "storm", cam: CAM.fit([0, 2.65, -4.3], { w: 3.8, a0: 8, a1: -2, elev: -2, push: 0.08 }),
          act: (S, u, f) => { const dn = 0.25 + 0.45 * E.ss(E.prog(f, tPrice, tSlid + 10)); const v = E.lerp(33, 14, E.ss(E.prog(f, tPrice, tSlid + 10)));
            H.big.draw({ up: 1, dn: Math.round(dn * 30) / 30, p: "$" + Math.round(v), c: "#ff4a4a", note: "OCTOBER 2001" });
            S.pop("label", tOct - 2, 40, { x: 0, y: 4.0, z: -4.0, w: 1.7, h: 0.4, text: "OCT 2001", bg: "#ffffff", col: INK }); S.pop("arrow", tSlid, 26, { x: 1.4, y: 2.0, z: -4.0, w: 0.35, h: 0.6, dir: "down" }); } },
        // 6 · and the plan froze.: smash to the PC — a padlock slams onto it, chains, the screen ices over: LOCKED
        { set: "office", word: [2, "plan"], lead: 2, trans: "smash", light: (u) => K.mixLight(K.light("office"), K.light("cold"), E.ss(u)), steady: true, cam: CAM.fit([0, 1.3, -1.6], { w: 1.4, a0: -6, a1: 4, elev: 3, push: 0.1 }),
          act: (S, u, f) => { H.lock.visible = true; const hit = tFroze; const k = E.prog(f, S.a, hit); H.lock.position.set(0, 1.0 + 2.2 * (1 - E.easeIn(k)), -1.45); H.chains.forEach((c) => (c.visible = f >= hit));
            H.pc.draw({ k: 1, frozen: f >= hit }); S.kick(hit, 0.14); S.pop("impact", hit, 20, { x: 0.35, y: 1.75, z: -1.3, w: 0.9, h: 0.36, text: "FROZEN!" }); S.pop("puff", hit, 14, { x: 0, y: 1.0, z: -1.3, w: 1.0, h: 0.4 }); } },
        // 7 · For about two weeks,: the wall calendar flips OCT 26 -> NOV 12, Dale stares
        { set: "office", beat: 3, trans: "cut", light: "cold", cam: CAM.fit([-2.35, 1.7, -2.4], { w: 2.1, a0: 14, a1: 6, elev: 2, push: 0.08 }),
          act: (S, u, f) => { const days = ["26", "29", "31", "2", "5", "7", "9", "12"]; const i = Math.min(7, Math.floor(E.prog(f, S.a + 2, tWeeks + 6) * 7.99)); H.cal.draw({ m: i < 3 ? "OCT" : "NOV", d: days[i] });
            for (let q = 1; q < 8; q++) S.pop("page", Math.round(E.lerp(S.a + 2, tWeeks + 6, q / 8)), 8, { x: -2.4, y: 2.0, z: -3.2, w: 0.4, h: 0.4, pop: false });
            S.actor("dale", { x: -2.0, z: -1.5, expr: "nervous", look: -0.6 }); S.pop("label", tWeeks - 2, 36, { x: -2.4, y: 2.75, z: -3.0, w: 1.1, h: 0.36, text: "2 WEEKS", bg: "#ffffff", col: INK }); } },
        // 8 · nobody could sell.: Dale hammers the SELL key at the iced PC, sweating — "SELL!"
        { set: "office", word: [3, "nobody"], lead: 3, light: "cold", cam: CAM.fit([0.2, 1.35, -1.2], { w: 2.1, a0: -20, a1: -12, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.lock.visible = true; H.lock.position.set(0, 1.0, -1.45); H.chains.forEach((c) => (c.visible = true)); H.pc.draw({ k: 1, frozen: true });
            S.actor("dale", { x: 0.5, z: -0.95, expr: "pained", prop: "fists", tilt: 3 * Math.sin(f * 0.9), look: -0.5 }); for (let q = 0; q < 5; q++) S.kick(tNobody + q * 6, 0.015);
            S.say("SELL!", tNobody - 2, 30, { x: 0.05, y: AH + 0.55, z: -0.8, w: 0.7, h: 0.38, tail: "right" }); S.pop("sweat", tNobody + 4, 30, { x: 0.75, y: AH + 0.25, z: -0.8, w: 0.25, h: 0.25, pop: false }); } },
        // 9 · So why bet a retirement on one stock?: dissolve to the lobby at night — Dale alone under the sign, a big ?
        { set: "lobby", beat: 4, trans: "dissolve", light: "night", cam: CAM.fit([0, 2.2, -2.6], { w: 3.6, a0: 12, a1: 4, elev: 6, push: 0.06 }),
          act: (S, u, f) => { H.big.draw({ up: 1, dn: 0.8, p: "$9", c: "#ff4a4a" }); S.actor("dale", { x: 0, z: -1.6, expr: "neutral", prop: "chin", look: 0 });
            S.pop("question", tWhy - 2, 60, { x: 0.45, y: AH + 0.6, z: -1.4, w: 0.45, h: 0.65, hold: true }); S.pop("label", tStock4 - 4, 30, { x: 0, y: 0.6, z: -1.0, w: 1.4, h: 0.36, text: "ONE STOCK", bg: RED, col: "#ffffff" }); } },
        // 10 · You see, it never felt like a bet.: whip to the sunny lobby — Dale, Rita and Ted beam at the sign
        { set: "lobby", word: [5, "You"], lead: 2, trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0, 2.3, -2.2], { w: 4.4, a0: -12, a1: -4, elev: 4, push: 0.06 }),
          act: (S, u, f) => { H.big.draw({ up: 1, dn: 0, p: "$90", c: "#4fe08b" }); S.actor("dale", { x: -0.2, z: -1.5, expr: "grin", prop: "point", look: 0.2 });
            S.actor("rita", { x: -1.3, z: -1.9, expr: "laugh", prop: "up" }); S.actor("ted", { x: 1.0, z: -1.9, expr: "smile", prop: "hold" });
            S.pop("label", tBet5 - 4, 34, { x: 0, y: AH + 1.1, z: -1.3, w: 1.4, h: 0.36, text: "A BET? NAH.", bg: "#ffffff", col: INK }); } },
        // 11 · It was their company.: close on Dale — badge, hand on heart, hearts float, "Our company!"
        { set: "lobby", word: [5, "It"], lead: 2, light: "golden", cam: CAM.fit([-0.2, AH - 0.05, -1.5], { w: 1.4, a0: 6, a1: 2, elev: 1, push: 0.12 }), coc: 9,
          act: (S, u, f) => { S.actor("dale", { x: -0.2, z: -1.5, expr: "smile_closed", prop: "hold", look: 0 });
            S.say("Our company!", tIt5, 34, { x: 0.2, y: AH + 0.6, z: -1.3, w: 1.0, h: 0.38, tail: "left" }); S.pop("heart", tComp, 24, { x: -0.45, y: AH + 0.4, z: -1.3, w: 0.3, h: 0.3, rise: 0.4 }); } },
        // 12 · That's like hiding your spare key: push THROUGH to the house at night — Dale at the locked door, patting his pockets
        { set: "house", beat: 6, trans: "zoom", light: "night", cam: CAM.fit([-0.4, 1.3, -0.6], { w: 3.4, a0: -14, a1: -6, elev: 5, push: 0.06 }),
          act: (S, u, f) => { H.win.draw({}); S.actor("dale", { x: 0.4, z: -0.4, expr: "nervous", prop: "shrug", look: -0.3 });
            S.pop("question", W(6, "hiding"), 30, { x: 0.75, y: AH + 0.55, z: -0.3, w: 0.35, h: 0.5 }); } },
        // 13 · spare key inside the house.: insert on the window — the key hangs inside; Dale's face presses against the glass
        { set: "house", word: [6, "spare"], lead: 3, light: "night", steady: true, coc: 10, cam: CAM.fit([-1.7, 1.5, -0.85], { w: 1.7, a0: 8, a1: 2, elev: 0, push: 0.1 }),
          act: (S, u, f) => { H.win.draw({}); S.pop("label", tKey - 2, 50, { x: -1.7, y: 2.35, z: -0.6, w: 1.0, h: 0.3, text: "SPARE KEY", bg: GOLD, col: INK, hold: true });
            S.pop("glow", tKey, 40, { x: -1.7, y: 1.55, z: -0.75, w: 0.6, h: 0.6, pop: false });
            if (f >= tHouse - 4) S.actor("dale", { x: -1.1, z: -0.55, expr: "shock", prop: "fists", look: -0.8 }); S.kick(tHouse, 0.05); } },
        // 14 · On December second, Enron went bankrupt.: flash — the lobby in storm light, $0.26, CHAPTER 11, the ENRON sign drops — CRASH on "bankrupt."
        { set: "lobby", beat: 7, trans: "flash", light: "storm", cam: CAM.fit([0, 2.9, -3.6], { w: 4.6, a0: -6, a1: 3, elev: -2, push: 0.05 }),
          act: (S, u, f) => { H.big.draw({ up: 1, dn: 1, p: "$0.26", c: "#ff4a4a", crack: true, note: "CHAPTER 11" });
            const k = E.prog(f, tBank - 8, tBank); H.sign.position.y = f < tBank - 8 ? 4.75 : E.lerp(4.75, 0.4, E.easeIn(k)); H.sign.rotation.z = 0.5 * E.easeIn(k);
            S.pop("label", tDec - 2, 50, { x: 0, y: 5.2, z: -3.8, w: 2.0, h: 0.42, text: "DEC 2, 2001", bg: "#ffffff", col: INK, hold: true });
            S.kick(tBank, 0.2); S.pop("impact", tBank, 24, { x: 0, y: 1.4, z: -3.6, w: 2.4, h: 0.6, text: "BANKRUPT" }); S.pop("puff", tBank, 18, { x: 0, y: 0.3, z: -3.8, w: 2.6, h: 0.6 }); } },
        // 15 · Their paychecks and their savings: whip to the storm sea — the ENRON ship with PAYCHECK and SAVINGS aboard, Dale on deck
        { set: "sea", beat: 8, trans: "whip", dir: 1, light: SEA, cam: CAM.fit([0, 1.2, 0], { w: 4.6, a0: -16, a1: -8, elev: 6, push: 0.06 }),
          act: (S, u, f) => { shipAt(S, f, 0); H.clouds.forEach((g, i) => (g.position.x += (i ? -0.4 : 0.4) * u));
            S.pop("label", tPay - 2, 30, { x: -0.75, y: 1.75, z: 0.3, w: 1.1, h: 0.3, text: "PAYCHECK", bg: GREEN, col: "#ffffff" });
            S.pop("label", tSav - 2, 30, { x: 0.7, y: 1.75, z: 0.3, w: 1.0, h: 0.3, text: "SAVINGS", bg: NAVY, col: "#ffffff" }); } },
        // 16 · sank with the same ship.: the ship lurches and goes under — SPLASH on "ship."
        { set: "sea", word: [8, "sank"], lead: 3, light: (u) => K.mixLight(SEA, K.light("storm"), 0.5), cam: CAM.fit([0, 0.9, 0], { w: 4.0, a0: 8, a1: 4, elev: 4, push: 0.04 }),
          act: (S, u, f) => { const sink = E.prog(f, tSank - 2, tShip + 2); shipAt(S, f, sink); S.kick(tSank, 0.06);
            S.kick(tShip, 0.28); S.pop("impact", tShip, 26, { x: 0, y: 1.6, z: 0.6, w: 2.0, h: 0.6, text: "SPLASH!" }); S.pop("puff", tShip, 22, { x: 0, y: 0.4, z: 0.6, w: 3.0, h: 0.9 }); } },
        // 17 · Send this to the friend…: calm morning at the house — Dale, spare key in hand, faces us and points up at the card
        { set: "house", word: [9, "Send"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.5, 2.25, -0.4], { w: 2.4, a0: 6, a1: 4, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.win.draw({ dark: false }); S.actor("dale", { x: 0.5, z: -0.35, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
