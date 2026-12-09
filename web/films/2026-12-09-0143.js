// "Every Year It Looked Too Late" — Coca-Cola stock, 1919-1993.
// Documented: Coca-Cola went public in 1919 at $40 a share (Berkshire Hathaway 1993 letter; Coca-Cola's own KO stock-growth
// table: 1919 close $40.00); by the end of 1920 the stock was battered down more than 50%, to $19.50 (both); 1920 sugar
// trouble (sugar inventory write-down in the 1920 report, GuruFocus; investor fears over sugar, Dividend Growth Investor);
// one 1919 share with dividends reinvested was worth $3,277 at the end of 1938 (both); Fortune 1938: serious investors
// look at Coca-Cola's record and conclude they are "looking too late" (Berkshire 1993 letter; Motley Fool 1999); a fresh
// $40 in 1938 grew to $25,000 by year-end 1993 (Berkshire; company table) and the 1919 share to more than $2.1 million.
// Invented for illustration: "you", Walt the brother-in-law and his hat, the soda jerk, the serious investor, the boy and
// the snowball, every sign and the look of every place. No company logo appears anywhere (plain text only).
// Worlds: a 1919 Atlanta soda fountain (marble counter, stools, glasses, wall calendar) at noon, sunset and gold; a 1919
// Atlanta brick street with a chalk price board (sun, then storm); a sugar wharf with SUGAR crates; a 1938 skyline plaza
// with a newsstand; a long snowy hill (analogy); a navy metaphor stage with a $40 coin, a growth tower and a gold pile.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#c8323a", GOLD = "#f2c14e", CREAM = "#f6f1e4", GREEN = "#2f8a5a", NAVY = "#27406e", MINT = "#d8ecd0", COLA = "#5a2a14", TEAL = "#3a8a8a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };
  const tx = (B, s, bg, fg, w, h) => B.textTex(s, bg, fg, 1024, Math.round((1024 * h) / w));

  // share certificate
  const certPaint = (c, w, h, q) => { c.fillStyle = "#f3ead0"; c.fillRect(0, 0, w, h); c.strokeStyle = GREEN; c.lineWidth = 34; c.strokeRect(18, 18, w - 36, h - 36); c.lineWidth = 8; c.strokeRect(62, 62, w - 124, h - 124);
    c.fillStyle = "#24503a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `bold ${Math.round(h * 0.12)}px Georgia, serif`; c.fillText("SHARE CERTIFICATE", w / 2, h * 0.3);
    c.font = `bold ${Math.round(h * 0.17)}px Georgia, serif`; c.fillText(q.t ?? "ONE SHARE", w / 2, h * 0.55); c.font = `italic ${Math.round(h * 0.09)}px Georgia, serif`; c.fillText(q.y ?? "1919", w / 2, h * 0.78);
    c.fillStyle = "#c9a44a"; c.beginPath(); c.arc(w * 0.85, h * 0.78, h * 0.08, 0, 7); c.fill(); };
  // chalk price board
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#24382c"; c.fillRect(0, 0, w, h); c.strokeStyle = "#8a6a3a"; c.lineWidth = 40; c.strokeRect(0, 0, w, h);
    c.fillStyle = "#f0eee4"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `bold ${Math.round(h * 0.16)}px "Comic Sans MS", sans-serif`; c.fillText("COLA CO. SHARES", w / 2, h * 0.24);
    c.font = `bold ${Math.round(h * 0.34)}px "Comic Sans MS", sans-serif`; c.fillStyle = q.red ? "#ff8a7a" : "#f0eee4"; c.fillText(q.p ?? "$40", w / 2, h * 0.64);
    if (q.cross) { c.strokeStyle = "#ff8a7a"; c.lineWidth = 22; c.beginPath(); c.moveTo(w * 0.25, h * 0.45); c.lineTo(w * 0.75, h * 0.85); c.stroke(); } };
  // wall calendar: a year, optionally stamped
  const calPaint = (c, w, h, q) => { c.fillStyle = "#fbf6ea"; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, h * 0.22);
    c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `bold ${Math.round(h * 0.13)}px Georgia, serif`; c.fillText("CALENDAR", w / 2, h * 0.11);
    c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.3)}px Georgia, serif`; c.fillText(String(q.y ?? 1919), w / 2, h * 0.52);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) { c.fillStyle = "#c8c0b0"; c.fillRect(w * (0.1 + k * 0.115), h * (0.72 + r * 0.08), w * 0.08, h * 0.05); }
    if (q.s) { c.save(); c.translate(w / 2, h * 0.55); c.rotate(-0.25); c.strokeStyle = q.good ? GREEN : RED; c.fillStyle = q.good ? GREEN : RED; c.lineWidth = 18; c.strokeRect(-w * 0.44, -h * 0.11, w * 0.88, h * 0.22);
      c.font = `bold ${Math.round(h * 0.15)}px "Arial Black", sans-serif`; c.fillText(q.s, 0, 0); c.restore(); } };
  // magazine page: the record 1919 -> 1938
  const magPaint = (c, w, h) => { c.fillStyle = "#f4ecd8"; c.fillRect(0, 0, w, h); c.fillStyle = NAVY; c.fillRect(0, 0, w, h * 0.2);
    c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `bold ${Math.round(h * 0.1)}px Georgia, serif`; c.fillText("BUSINESS · 1938", w / 2, h * 0.1);
    c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.085)}px Georgia, serif`; c.fillText("THE COLA RECORD", w / 2, h * 0.3);
    c.strokeStyle = "#8a8070"; c.lineWidth = 6; c.beginPath(); c.moveTo(w * 0.12, h * 0.4); c.lineTo(w * 0.12, h * 0.86); c.lineTo(w * 0.9, h * 0.86); c.stroke();
    c.strokeStyle = GREEN; c.lineWidth = 16; c.beginPath(); const pts = [[0.12, 0.8], [0.22, 0.83], [0.32, 0.78], [0.45, 0.72], [0.58, 0.64], [0.7, 0.58], [0.8, 0.5], [0.88, 0.42]];
    pts.forEach(([x, y], i) => (i ? c.lineTo(w * x, h * y) : c.moveTo(w * x, h * y))); c.stroke();
    c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.055)}px Georgia, serif`; c.fillText("1919", w * 0.16, h * 0.92); c.fillText("1938", w * 0.86, h * 0.92); };

  // a soda glass: tapered glass, cola, foam, straw
  const glass = (B, x, y, z, s = 1, dynamic = true) => { const g = B.grp(x, y, z, 0, s); if (dynamic) B.dyn(g);
    B.cyl(0.085, 0.06, 0.26, "glass:#cfe6ee", 0, 0, 0, { in: g, seg: 18 }); B.cyl(0.078, 0.056, 0.2, COLA, 0, 0.02, 0, { in: g, seg: 18 }); B.ball(0.08, "#fff4e4", 0, 0.235, 0, { in: g, sy: 0.45 });
    B.cyl(0.008, 0.008, 0.3, "stripes:#ffffff:#c8323a", 0.03, 0.12, 0, { in: g, rz: 0.2 }); return g; };
  // a bowler hat on its own
  const hatProp = (B) => { const g = hide(B.dyn(B.grp(0, 0, 0, 0, 1))); B.cyl(0.24, 0.24, 0.02, "#2a2a30", 0, 0, 0, { in: g, seg: 22 }); B.cyl(0.14, 0.16, 0.14, "#2a2a30", 0, 0.02, 0, { in: g, seg: 22 }); B.ball(0.14, "#2a2a30", 0, 0.16, 0, { in: g, sy: 0.6 }); return g; };

  // snowy hill geometry (slab tilted about x: far end up)
  const TH = 0.18, HY = 3.6, HZ = -10, sn = Math.sin(TH), cs = Math.cos(TH);
  const onHill = (lz, up = 0) => [0, HY - lz * sn + up, HZ + lz * cs];

  return {
    cast: {
      you: { jacket: TEAL, pants: "#3a3a48", boots: "#2a2a2a", hat: "cap", cap: "#e0b030", capColor: "#e0b030", skin: "#d8a070" },
      walt: { jacket: "#c89a3a", pants: "#5a4a3a", boots: "#3a2418", hat: "bowler", cap: "#2a2a30", skin: "#f2c9a0", moustache: "#6a4a2a", build: "stout", buttons: CREAM },
      waltBare: { jacket: "#c89a3a", pants: "#5a4a3a", boots: "#3a2418", hat: "hair", hair: "#6a4a2a", skin: "#f2c9a0", moustache: "#6a4a2a", build: "stout", buttons: CREAM },
      jerk: { jacket: "#f4f2ec", pants: "#3a3a48", boots: "#1a1a1a", hat: "cap", cap: "#ffffff", capColor: "#ffffff", skin: "#a8744a", buttons: RED, pins: RED },
      docker: { jacket: "#4a6a8a", pants: "#3a3a30", boots: "#2a2a2a", hat: "beanie", cap: "#8a3a2a", capColor: "#8a3a2a", skin: "#e8b888" },
      serious: { jacket: "#2a2d3a", pants: "#2a2d3a", boots: "#111111", hat: "tophat", cap: "#1a1a22", skin: "#f0c8a8", moustache: "#9a9a9a", pins: GOLD },
      kid: { jacket: RED, pants: "#3a4a6a", boots: "#2a2a2a", hat: "beanie", cap: "#2f5fb5", capColor: "#2f5fb5", pom: "#ffffff", skin: "#f0c6a0", build: "kid" },
    },
    sets: {
      // 1919 Atlanta soda fountain: marble counter, stools, glasses, back bar, calendar, sign
      fountain: (B) => {
        B.set.room({ style: "kitchen", w: 11, d: 8, h: 4.6, windows: [-3.8], door: false });
        B.prop.counter({ x: 0, z: -1.8, w: 7, h: 1.1, col: "marble:#efe8dc", top: "marble:#d8cfc0" });
        for (const sx of [-2.6, -1.4, -0.2, 2.2]) B.prop.stool({ x: sx, z: -0.95, col: RED });
        B.box(7, 2.2, 0.4, "panel:#5a3a24", 0, 0, -3.75); B.box(6.6, 0.06, 0.4, "#3a2418", 0, 1.5, -3.55);
        for (let i = 0; i < 12; i++) B.prop.bottle({ x: -3 + i * 0.52, y: 1.56, z: -3.6, col: i % 3 ? "#5a3a1a" : "#3a6a3a" });
        B.plate(3.8, 0.6, tx(B, "SODA FOUNTAIN · ATLANTA", RED, CREAM, 3.8, 0.6), -0.6, 3.6, -3.92, { d: 0.04, edge: GOLD });
        H.cal = live(B, 1.0, 1.2, 2.7, 2.55, -3.9, calPaint, { frame: "#8a6a3a", init: { y: 1919 } });
        for (let i = 0; i < 5; i++) glass(B, -3.0 + i * 0.35, 1.1, -2.0, 1, false);
        H.glass = glass(B, -3.0, 1.1, -1.7, 1.2);
        H.cert = live(B, 0.5, 0.34, 0, 1.4, -1.0, certPaint, { frame: "#c9a44a" }); hide(H.cert.p);
        H.stamp = hide(B.dyn(B.grp(2.7, 4.2, -3.6, 0, 1))); B.box(0.9, 0.3, 0.4, "#6a3a24", 0, 0, 0, { in: H.stamp }); B.box(0.92, 0.06, 0.42, GREEN, 0, -0.05, 0, { in: H.stamp }); B.cyl(0.07, 0.07, 0.5, "#5a3a24", 0, 0.3, 0, { in: H.stamp }); B.ball(0.15, "#7a4a2c", 0, 0.85, 0, { in: H.stamp });
        for (const cx of [-2.2, 1.4]) B.prop.lamp({ kind: "hang", x: cx, y: 4.6, z: -1.2, cord: 1.4, col: "#c9a44a", intensity: 3.0, dist: 10 });
        B.lamp(0, 3.6, 2.6, "#fff0d8", 1.5, 10);
      },
      // 1919 Atlanta street: brick & victorian fronts, a chalk price board on the sidewalk
      street: (B) => {
        B.set.street({ style: ["brick", "victorian", "shop"], seed: 19, length: 40, signs: ["DRUG STORE", "BANK", "HATS", "SODA", "HARDWARE", "BARBER", "TELEGRAPH", "GROCER"], ground: "cobble" });
        H.board = live(B, 1.7, 1.15, -2.2, 1.0, -4.0, boardPaint, { frame: "#8a6a3a", init: { p: "$40" } });
        B.box(0.1, 1.0, 0.1, "#5a3a24", -2.9, 0, -4.05); B.box(0.1, 1.0, 0.1, "#5a3a24", -1.5, 0, -4.05);
        B.prop.lampPost({ x: 3.4, z: -6 }); B.prop.lampPost({ x: -3.6, z: -12 }); B.prop.car({ x: 2.0, z: -10, ry: Math.PI / 2, col: "#2a2a30" });
        H.hat = hatProp(B);
      },
      // sugar wharf: dock, ship, SUGAR crates
      wharf: (B) => {
        B.set.harbor({ crates: ["SUGAR", "SUGAR", "SUGAR", "SUGAR"] });
        for (let i = 0; i < 5; i++) B.prop.crate({ x: 1.3 + (i % 2) * 0.85, y: 0.8 + Math.floor(i / 2) * 0.8, z: 5.2 - (i % 2) * 0.2, label: "SUGAR" });
        B.prop.sign({ x: -1.6, z: 3.0, y: 0.8, post: true, w: 1.6, h: 0.45, text: "SUGAR · 1920", bg: CREAM, fg: INK });
      },
      // 1938 skyline plaza with a newsstand
      plaza: (B) => {
        B.set.city({ seed: 38 });
        B.box(2.4, 2.3, 1.2, "planks:#2f5a3a", 1.8, 0, -3.6); B.box(2.8, 0.15, 1.6, "#c8323a", 1.8, 2.3, -3.4);
        B.plate(2.2, 0.4, tx(B, "NEWS · MAGAZINES", CREAM, INK, 2.2, 0.4), 1.8, 2.0, -2.99, { d: 0.02 });
        for (let i = 0; i < 4; i++) B.plate(0.4, 0.55, tx(B, ["BUSINESS", "MONEY", "NEWS", "TRADE"][i], [NAVY, RED, GOLD, GREEN][i], CREAM, 0.4, 0.55), 0.95 + i * 0.55, 1.15, -2.98, { d: 0.02 });
        H.mag = live(B, 0.5, 0.66, 1.0, 1.4, -2.2, magPaint, { frame: "#c9a44a" }); hide(H.mag.p);
        H.certs = []; for (let i = 0; i < 6; i++) H.certs.push(live(B, 0.42, 0.28, 0, 1.4, 0, certPaint, { frame: "#c9a44a", init: { t: "SHARE", y: "" } })); H.certs.forEach((c) => hide(c.p));
        H.coins = B.prop.coinStack({ x: -1.6, y: 0, z: -1.2, n: 14, r: 0.24 });
        B.prop.bench({ x: -3.0, z: -3.6 }); B.prop.lampPost({ x: -2.2, z: -4.5 }); B.prop.car({ x: 5.5, z: -6, ry: 0.4, col: "#7a2a2a" });
      },
      // a long snowy hill (analogy)
      hill: (B) => {
        B.set.landscape({ kind: "snow", seed: 12, count: 20, clear: 10 });
        const g = B.grp(0, HY, HZ, 0, 1); g.rotation.x = TH; B.box(9, 0.4, 42, "snow", 0, -0.4, 0, { in: g });
        for (const [px, lz] of [[-5, -18], [5.2, -14], [-5.4, -8], [5.6, -2], [-5.2, 4], [5.4, 10], [-5.6, 16]]) { const p = onHill(lz); B.prop.tree({ x: px, y: p[1] - 0.2, z: p[2], kind: "pine" }); }
        H.ball = hide(B.dyn(B.ball(1, "snow", 0, 0, 0, { seg: 24 })));
      },
      // navy metaphor stage: $40 coin on a pedestal, growth tower, gold pile, the 1919 certificate
      stage: (B) => {
        B.set.stage({ floor: "#efe8d8", back: NAVY });
        B.prop.pedestal({ x: -2.2, z: -0.8, r: 0.5, h: 0.9 }); H.coin40 = B.prop.coin({ x: -2.2, y: 1.25, z: -0.8, r: 0.3 });
        H.bars = B.prop.bars3d({ x: 0.2, z: -1.4, vals: [0.03, 1], cols: [GOLD, GREEN], bw: 0.9, gap: 0.5, h: 4.2 });
        H.pile = hide(B.dyn(B.grp(2.6, 0, -1.0, -0.3, 1))); B.prop.goldBars({ x: 0, z: 0, n: 6, in: H.pile }); B.prop.cash({ x: -0.6, z: 0.5, n: 6, in: H.pile });
        for (let i = 0; i < 4; i++) B.box(0.5, 0.16, 0.24, "#e8b83a", 0.5 + i * 0.15, 0.5 + i * 0.16, -0.2, { in: H.pile });
        B.prop.pedestal({ x: 2.6, z: 1.0, r: 0.5, h: 0.9 }); H.cert = live(B, 0.6, 0.4, 2.6, 1.0, 1.0, certPaint, { frame: "#c9a44a" });
        B.lamp(0, 5, 3, "#fff0d8", 1.6, 14);
      },
    },
    shots: (() => {
      const tHot = W(0, "hot"), tA0 = W(0, "A"), tHalf = W(0, "half."), tIts = W(1, "It's"), tCola = W(1, "Coca-Cola"), tPub = W(1, "public"), tForty = W(1, "forty"), tShare1 = W(1, "share."),
        tSugar = W(2, "Sugar"), tPrices = W(2, "prices"), tHay = W(2, "haywire."), tBy = W(3, "By"), tN2 = W(3, "nineteen", 1), tFifty = W(3, "fifty."),
        tYour4 = W(4, "Your"), tWalt = W(4, "Walt"), tSells = W(4, "sells"), tHat = W(4, "hat."), tJump = W(5, "Jump"), tThirty = W(5, "thirty-eight."),
        tYour6 = W(6, "Your"), tReinv = W(6, "reinvested,"), tWorth = W(6, "worth"), tThree = W(6, "three"), tHund = W(6, "hundred"), tSev = W(6, "seventy-seven"),
        tA7 = W(7, "A"), tMag = W(7, "magazine"), tSer = W(7, "serious"), tColas = W(7, "Coca-Cola's"), tDec = W(7, "deciding"), tLate7 = W(7, "late."),
        tSo = W(8, "So"), tThey = W(8, "they?"), tYou9 = W(9, "You"), tSmall = W(9, "small"), tIt10 = W(10, "It"), tLong = W(10, "long"), tIs = W(10, "is."),
        tForty11 = W(11, "Forty"), tGrew = W(11, "grew"), tTwenty = W(11, "twenty-five"), tBy11 = W(11, "by"), tNinety = W(11, "ninety-three."),
        tYour12 = W(12, "Your"), tOver = W(12, "Over"), tMill = W(12, "million"), tEv13 = W(13, "Every"), tLate13 = W(13, "late."), tEv14 = W(14, "Every"), tEarly = W(14, "early."), tFollow = W(15, "Follow");
      // glass slide along the counter (frame 0)
      const gx = (f) => E.lerp(-3.0, 0.75, E.ss(E.prog(f, 0, 34)));
      // snowball down the hill: param lz from -15 to +8, radius 0.12 -> 1.3
      const ballAt = (k) => { const lz = E.lerp(-15, 8, k), r = E.lerp(0.12, 1.3, k * k); const p = onHill(lz, r); return { p, r, lz }; };
      return [
        // 0 · frame 0: a soda glass slides down the marble counter with a share certificate under it, into your hand
        { set: "fountain", f: 0, light: "interior", steady: true,
          cam: (u, lf, f) => { const x = gx(f), k = E.ss(E.prog(f, 26, 50)); return { p: [E.lerp(x + 0.4, 1.3, k), E.lerp(1.45, 1.6, k), E.lerp(0.4, 1.4, k)], t: [E.lerp(x, 0.85, k), E.lerp(1.2, 1.4, k), E.lerp(-1.7, -1.3, k)], fov: 42, roll: 0 }; },
          act: (S, u, f) => { const x = gx(f); H.glass.position.set(x, 1.1, -1.7); H.cert.p.visible = true; H.cert.p.position.set(x - 0.05, 1.115, -1.55); H.cert.p.rotation.set(-Math.PI / 2, 0, 0.2);
            if (f < 34) S.fx("speed", { x: x - 0.5, y: 1.25, z: -1.7, w: 0.6, h: 0.3 });
            S.actor("you", { x: 1.05, z: -1.0, expr: f > 30 ? "grin" : "smile", prop: "hold", look: -0.3 }); S.actor("jerk", { x: -1.8, z: -2.6, expr: "grin", prop: "point", look: 0.4 });
            S.pop("label", tHot - 2, 50, { x: 0.9, y: 2.25, z: -1.2, w: 1.4, h: 0.32, text: "HOT NEW STOCK", bg: GOLD, col: INK, hold: true }); S.kick(32, 0.06); } },
        // 1 · A year later, it's worth half: close on you with the certificate; the calendar flips 1919 -> 1920; HALF slams
        { set: "fountain", word: [0, "A"], light: "interior", coc: 10, cam: CAM.fit([1.4, 1.65, -1.4], { w: 2.1, a0: 14, a1: 6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.glass.position.set(0.75, 1.1, -1.7); H.cert.p.visible = true; H.cert.p.position.set(1.25, 1.42, -0.7); H.cert.p.rotation.set(-0.2, -0.2, 0);
            H.cal.draw({ y: f < tA0 + 18 ? 1919 : 1920 }); const sh = f > tHalf; S.actor("you", { x: 1.05, z: -1.0, expr: sh ? "shock" : "smile", prop: "hold", look: 0.1 });
            S.pop("label", tA0 + 4, tHalf - tA0 - 4, { x: 1.9, y: 2.3, z: -1.1, w: 0.7, h: 0.34, text: "$40", bg: MINT, col: GREEN });
            S.pop("label", tHalf, 40, { x: 1.85, y: 2.3, z: -1.05, w: 0.9, h: 0.38, text: "HALF", bg: RED, col: "#ffffff", hold: true, spin: 0.2 }); S.pop("arrow", tHalf, 30, { x: 2.3, y: 1.9, z: -1.0, w: 0.4, h: 0.6, dir: "down" }); S.kick(tHalf, 0.16); } },
        // 2 · It's 1919: whip out to a sunny Atlanta street; you and Walt stroll past the shopfronts; ATLANTA · 1919
        { set: "street", word: [1, "It's"], trans: "whip", dir: 1, light: "noon", cam: CAM.fit([0.2, 1.6, -2.0], { w: 4.2, a0: -14, a1: -4, e0: 8, e1: 5, push: 0.1 }),
          act: (S, u, f) => { S.actor("you", { x: 0.6, z: -1.6 + 0.6 * u, mode: "stroll", phase: f * 0.05, expr: "grin", look: -0.2 }); S.actor("walt", { x: -0.6, z: -1.9 + 0.6 * u, mode: "stroll", phase: f * 0.05 + 1, expr: "smile", look: 0.3 });
            S.pop("label", tIts + 2, 60, { x: 0, y: 3.0, z: -2.2, w: 1.9, h: 0.4, text: "ATLANTA · 1919", bg: CREAM, col: INK, hold: true }); } },
        // 3 · and Coca-Cola: back in the fountain, the soda jerk pulls a row of glasses; COCA-COLA CO. (plain text, no logo)
        { set: "fountain", word: [1, "Coca-Cola"], light: "noon", cam: CAM.fit([-1.8, 1.55, -2.2], { w: 2.6, a0: -12, a1: -4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.glass.position.set(-1.0, 1.1, -1.7); S.actor("jerk", { x: -1.8, z: -2.6, expr: "grin", prop: "hold", look: 0.2 });
            S.pop("label", tCola, 50, { x: -1.8, y: 2.55, z: -2.3, w: 1.6, h: 0.34, text: "COCA-COLA CO.", bg: CREAM, col: RED, hold: true }); S.pop("burst", tCola + 4, 16, { x: -1.0, y: 1.45, z: -1.6, w: 0.5, h: 0.4 }); } },
        // 4 · just went public at forty dollars a share: the jerk waves a share certificate; "Fresh shares!"; $40 A SHARE
        { set: "fountain", word: [1, "public"], light: "noon", cam: CAM.fit([-0.6, 1.6, -1.8], { w: 3.0, a0: 8, a1: 0, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.glass.position.set(-1.0, 1.1, -1.7); H.cert.p.visible = true; H.cert.p.position.set(-1.25, 1.75 + 0.05 * Math.sin(f * 0.4), -2.25); H.cert.p.rotation.set(0, 0, 0.1 * Math.sin(f * 0.3));
            S.actor("jerk", { x: -1.6, z: -2.6, expr: "laugh", prop: "up", look: 0.3 }); S.actor("you", { x: 0.7, z: -1.0, expr: "grin", prop: "fists", look: -0.5 });
            S.say("Fresh shares!", tPub - 2, 34, { x: -1.1, y: AH + 1.0, z: -2.5, w: 1.1, h: 0.42, tail: "left" });
            S.pop("label", tForty, 50, { x: -0.5, y: 2.55, z: -1.6, w: 1.4, h: 0.36, text: "$40 A SHARE", bg: GOLD, col: INK, hold: true }); S.kick(tShare1, 0.08); } },
        // 5 · Sugar prices go haywire: whip to the sugar wharf, the price arrow zigzags up then crashes; a docker grabs his cap
        { set: "wharf", word: [2, "Sugar"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0.8, 1.9, 4.6], { w: 3.4, a0: 24, a1: 14, e0: 8, e1: 5, push: 0.1 }),
          act: (S, u, f) => { S.actor("docker", { x: 0.2, y: 0.8, z: 4.4, expr: f > tHay ? "shock" : "nervous", prop: f > tHay ? "shrug" : "point", look: 0.4 });
            S.pop("label", tSugar, 60, { x: 1.7, y: 3.3, z: 5.2, w: 1.1, h: 0.36, text: "SUGAR", bg: CREAM, col: INK, hold: true });
            S.pop("arrow", tPrices, 14, { x: 1.0, y: 2.6, z: 5.0, w: 0.5, h: 0.8, dir: "up" }); S.pop("arrow", tPrices + 14, 14, { x: 1.4, y: 2.6, z: 5.0, w: 0.5, h: 0.8, dir: "down" });
            S.pop("arrow", tHay - 2, 14, { x: 0.8, y: 2.6, z: 5.0, w: 0.5, h: 0.8, dir: "up" }); S.pop("arrow", tHay + 10, 22, { x: 1.2, y: 2.4, z: 5.0, w: 0.6, h: 0.9, dir: "down" });
            S.pop("sparks", tHay, 18, { x: 1.0, y: 2.2, z: 5.0, w: 0.9, h: 0.6 }); S.kick(tHay + 4, 0.12); } },
        // 6 · By late 1920: flash (time jump) to the street under a storm sky; the chalk board, $40 crossed out
        { set: "street", word: [3, "By"], trans: "flash", light: "storm", cam: CAM.fit([-1.6, 1.6, -3.4], { w: 3.4, a0: -16, a1: -6, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.board.draw({ p: "$40", cross: f > tBy + 20 ? 1 : 0 }); S.actor("walt", { x: -0.6, z: -3.0, expr: "nervous", prop: "chin", look: -0.5 });
            S.pop("label", tBy + 2, 60, { x: -1.2, y: 3.1, z: -3.6, w: 1.7, h: 0.38, text: "END OF 1920", bg: CREAM, col: INK, hold: true }); } },
        // 7 · it's nineteen dollars fifty: close on the board, the price flips to $19.50 in red; red arrow; thump on "fifty."
        { set: "street", word: [3, "nineteen", 1], light: "storm", coc: 10, cam: CAM.fit([-2.2, 1.6, -4.0], { w: 2.0, a0: 6, a1: 0, elev: 3, push: 0.12 }),
          act: (S, u, f) => { H.board.draw({ p: "$19.50", red: 1 }); S.pop("arrow", tFifty - 4, 30, { x: -1.15, y: 1.7, z: -3.8, w: 0.4, h: 0.6, dir: "down" }); S.kick(tFifty, 0.18); S.pop("puff", tFifty, 16, { x: -2.2, y: 1.2, z: -3.8, w: 1.4, h: 0.4 }); } },
        // 8 · Your brother-in-law Walt: Walt at the board, mouth open; WALT
        { set: "street", word: [4, "Your"], light: "storm", cam: CAM.fit([-0.8, 1.55, -3.1], { w: 2.0, a0: 14, a1: 6, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.board.draw({ p: "$19.50", red: 1 }); S.actor("walt", { x: -0.6, z: -3.0, expr: "shock", prop: "fists", look: 0.1 });
            S.pop("label", tWalt - 2, 40, { x: -0.6, y: 2.45, z: -2.8, w: 0.9, h: 0.32, text: "WALT", bg: GOLD, col: INK, hold: true }); S.pop("sweat", tWalt + 4, 30, { x: -0.3, y: 1.9, z: -2.8, w: 0.2, h: 0.3 }); } },
        // 9 · sells so fast he forgets his hat: Walt sprints out of frame, his bowler hangs in the air, then drops; SOLD!
        { set: "street", word: [4, "sells"], light: "storm", cam: CAM.fit([0.4, 1.4, -2.6], { w: 3.4, a0: -6, a1: 0, e0: 6, e1: 4, push: 0.06 }),
          act: (S, u, f) => { H.board.draw({ p: "$19.50", red: 1 }); const k = E.prog(f, tSells, tHat); S.actor("waltBare", { x: E.lerp(-0.6, 3.6, E.ss(k)), z: -2.6, side: true, mode: "march", phase: f * 0.12, expr: "shock" });
            H.hat.visible = true; const d = E.prog(f, tSells + 10, tHat + 6); H.hat.position.set(-0.3 + 0.2 * d, E.lerp(1.78, 0.02, d * d), -2.6); H.hat.rotation.set(0, f * 0.15 * (1 - d), 0.6 * d);
            S.fx("speed", { x: E.lerp(-1.2, 2.8, E.ss(k)), y: 1.2, z: -2.6, w: 0.9, h: 0.5 }); S.say("Sell!", tSells, 28, { x: 0.6, y: AH + 0.9, z: -2.6, w: 0.7, h: 0.38, tail: "left" });
            S.pop("label", tHat - 4, 40, { x: 0.4, y: 2.7, z: -2.4, w: 0.9, h: 0.34, text: "SOLD!", bg: RED, col: "#ffffff", hold: true }); S.pop("puff", tHat + 6, 14, { x: -0.1, y: 0.1, z: -2.6, w: 0.5, h: 0.3 }); } },
        // 10 · Jump to 1938: whip to a sunny skyline plaza with a newsstand; 1938
        { set: "plaza", word: [5, "Jump"], trans: "whip", dir: 1, light: "noon", cam: CAM.fit([0.2, 1.8, -2.2], { w: 4.6, a0: 16, a1: 6, e0: 10, e1: 6, push: 0.1 }),
          act: (S, u, f) => { S.actor("you", { x: -0.8, z: -1.4, expr: "smile", look: 0.2 }); S.actor("serious", { x: 1.6, z: -2.4, expr: "neutral", look: -0.2 });
            S.pop("label", tJump + 6, 50, { x: 0.2, y: 3.4, z: -2.4, w: 1.2, h: 0.5, text: "1938", bg: GOLD, col: INK, hold: true }); S.kick(tThirty, 0.08); } },
        // 11 · Your one share, dividends reinvested: you hold your 1919 certificate, it fans out into 25 shares
        { set: "plaza", word: [6, "Your"], light: "noon", cam: CAM.fit([-0.8, 1.6, -1.2], { w: 2.2, a0: -10, a1: -2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.certs.forEach((c, i) => { const k = E.back(E.prog(f, tReinv - 6 + i * 3, tReinv + 10 + i * 3)); c.p.visible = i === 0 || k > 0; const a = (i - 2.5) * 0.28 * (i === 0 ? 0 : k);
              c.p.position.set(-0.55 + Math.sin(a) * 0.5, 1.4 + 0.25 * Math.cos(a) * (i === 0 ? 0 : k), -0.85 + i * 0.01); c.p.rotation.set(0, 0, -a); });
            S.actor("you", { x: -0.8, z: -1.4, expr: f > tReinv ? "grin" : "smile", prop: "hold", look: 0.2 });
            S.pop("label", tYour6 + 4, tReinv - tYour6, { x: -0.8, y: 2.5, z: -1.2, w: 1.0, h: 0.3, text: "1 SHARE", bg: CREAM, col: INK });
            S.pop("label", tReinv, 40, { x: -0.8, y: 2.5, z: -1.15, w: 1.2, h: 0.32, text: "25 SHARES", bg: GOLD, col: INK, hold: true }); } },
        // 12 · is worth: coins stack up from the plaza floor beside you
        { set: "plaza", word: [6, "worth"], light: "noon", cam: CAM.fit([-1.2, 1.3, -1.2], { w: 2.4, a0: 12, a1: 4, e0: 8, e1: 5, push: 0.1 }),
          act: (S, u, f) => { H.coins.coins.forEach((c, i) => { c.visible = f > tWorth + i * 2; }); S.actor("you", { x: -0.6, z: -1.4, expr: "laugh", prop: "point", look: -0.5 });
            S.pop("label", tThree, 60, { x: -1.4, y: 2.2, z: -1.0, w: 1.2, h: 0.4, text: "$3,277", bg: MINT, col: GREEN, hold: true }); } },
        // 13 · three thousand two hundred seventy-seven dollars: close on the label and the coins; dollar burst on seventy-seven
        { set: "plaza", word: [6, "hundred"], light: "noon", coc: 10, cam: CAM.fit([-1.3, 1.5, -1.1], { w: 1.6, a0: -8, a1: 0, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("you", { x: -0.6, z: -1.4, expr: "laugh", prop: "fists", look: -0.4 }); S.fx("label", { x: -1.45, y: 2.2, z: -1.0, w: 1.2, h: 0.4, text: "$3,277", bg: MINT, col: GREEN });
            S.pop("dollar", tSev, 24, { x: -1.5, y: 1.4, z: -0.9, w: 0.9, h: 0.5 }); S.kick(tSev + 6, 0.1); } },
        // 14 · A business magazine: at the newsstand, a serious investor in a top hat picks up a magazine
        { set: "plaza", word: [7, "A"], light: "noon", cam: CAM.fit([1.4, 1.6, -2.4], { w: 2.6, a0: 14, a1: 4, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.mag.p.visible = true; const k = E.ss(E.prog(f, tA7, tMag + 6)); H.mag.p.position.set(E.lerp(1.0, 1.0, k), E.lerp(1.15, 1.55, k), E.lerp(-2.95, -2.05, k));
            S.actor("serious", { x: 1.2, z: -1.8, expr: "neutral", prop: "hold", look: -0.3, flip: true });
            S.pop("label", tMag - 2, 50, { x: 2.0, y: 2.8, z: -2.4, w: 1.6, h: 0.34, text: "BUSINESS MAGAZINE", bg: NAVY, col: CREAM, hold: true }); } },
        // 15 · says serious investors keep studying: close, the investor strokes his chin over the page
        { set: "plaza", word: [7, "serious"], light: "noon", coc: 10, cam: CAM.fit([1.1, 1.75, -1.9], { w: 1.7, a0: -10, a1: -2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.mag.p.visible = true; H.mag.p.position.set(0.85, 1.5, -1.45); H.mag.p.rotation.set(-0.2, 0.3, 0); S.actor("serious", { x: 1.2, z: -1.8, expr: "stern", prop: "chin", look: -0.4, headTilt: 6 });
            S.pop("label", tSer, 50, { x: 1.4, y: 2.55, z: -1.7, w: 1.5, h: 0.3, text: "SERIOUS INVESTORS", bg: CREAM, col: INK, hold: true }); } },
        // 16 · Coca-Cola's record: insert on the magazine page, the line rising 1919 -> 1938
        { set: "plaza", word: [7, "Coca-Cola's"], light: "noon", coc: 12, steady: true, cam: CAM.fit([0.85, 1.5, -1.45], { w: 0.95, a0: 6, a1: 2, elev: 2, push: 0.08 }),
          act: (S, u, f) => { H.mag.p.visible = true; H.mag.p.position.set(0.85, 1.5, -1.45); H.mag.p.rotation.set(0, 0, 0); S.pop("arrow", tColas + 8, 30, { x: 1.05, y: 1.6, z: -1.4, w: 0.15, h: 0.25, dir: "up" }); } },
        // 17 · and deciding they're too late: the investor slaps the magazine shut and shakes his head; "Too late." TOO LATE
        { set: "plaza", word: [7, "deciding"], light: "noon", cam: CAM.fit([1.2, 1.6, -1.9], { w: 2.2, a0: 10, a1: 2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.mag.p.visible = true; H.mag.p.position.set(0.85, 1.3, -1.45); H.mag.p.rotation.set(-0.6, 0.3, 0); S.actor("serious", { x: 1.2, z: -1.8, expr: "pained", prop: "shrug", look: -0.2, headTilt: 10 * Math.sin(f * 0.35) });
            S.say("Too late.", tDec, 36, { x: 1.7, y: AH + 1.05, z: -1.9, w: 0.9, h: 0.4, tail: "left" });
            S.pop("label", tLate7 - 2, 40, { x: 0.6, y: 2.7, z: -1.6, w: 1.2, h: 0.36, text: "TOO LATE", bg: RED, col: "#ffffff", hold: true, spin: 0.15 }); S.kick(tLate7, 0.1); } },
        // 18 · So were they?: you in the plaza, finger on chin, a question mark
        { set: "plaza", word: [8, "So"], light: "noon", cam: CAM.fit([-0.8, 1.6, -1.4], { w: 1.8, a0: -6, a1: 2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("you", { x: -0.8, z: -1.4, expr: "nervous", prop: "chin", look: 0.3, headTilt: 8 }); S.pop("question", tSo + 4, 30, { x: -0.6, y: AH + 0.55, z: -1.3, w: 0.32, h: 0.46 }); } },
        // 19 · You see, a snowball doesn't care how small it starts: whip to the top of a long snowy hill, a boy pats a tiny snowball
        { set: "hill", word: [9, "You"], trans: "whip", dir: -1, light: "cold",
          cam: (() => { const kp = onHill(-15.8); return CAM.fit([kp[0] + 0.3, kp[1] + 0.8, kp[2]], { w: 2.0, a0: -14, a1: -4, e0: 10, e1: 6, push: 0.12 }); })(),
          act: (S, u, f) => { const kp = onHill(-15.8), b = ballAt(0); H.ball.visible = true; H.ball.scale.setScalar(b.r); H.ball.position.set(0.55, b.p[1] - 0.05, kp[2] + 0.35);
            S.actor("kid", { x: -0.1, y: kp[1] - 0.05, z: kp[2], expr: "grin", prop: "point", look: 0.5 });
            S.pop("label", tSmall - 2, 40, { x: 0.55, y: kp[1] + 0.8, z: kp[2] + 0.4, w: 0.7, h: 0.3, text: "TINY", bg: CREAM, col: INK, hold: true }); S.pop("stars", tSmall + 6, 16, { x: 0.55, y: kp[1] + 0.3, z: kp[2] + 0.4, w: 0.4, h: 0.3 }); } },
        // 20 · It only cares how long the hill is: follow the snowball rolling down the long hill, growing; LONG HILL
        { set: "hill", word: [10, "It"], light: "cold", steady: true,
          cam: (u, lf, f) => { const b = ballAt(E.prog(f, tIt10 - 2, tForty11 + 4)); return { p: [b.p[0] + 3.2, b.p[1] + 1.4 + b.r, b.p[2] + 4.4 + b.r * 2], t: [b.p[0], b.p[1], b.p[2] - 1], fov: 46, roll: 0 }; },
          act: (S, u, f) => { const k = E.prog(f, tIt10 - 2, tForty11 + 4), b = ballAt(k); H.ball.visible = true; H.ball.scale.setScalar(b.r); H.ball.position.set(...b.p); H.ball.rotation.x = f * 0.25;
            S.fx("puff", { x: b.p[0], y: b.p[1] - b.r * 0.8, z: b.p[2] - b.r, w: b.r * 1.6, h: b.r * 0.6 });
            S.pop("label", tLong - 2, 40, { x: b.p[0] - 0.4, y: b.p[1] + b.r + 0.9, z: b.p[2], w: 1.3, h: 0.34, text: "LONG HILL", bg: CREAM, col: INK, hold: true }); } },
        // 21 · Forty fresh dollars put in that year: push THROUGH into the navy stage; the $40 coin on its pedestal; 1938: $40
        { set: "stage", word: [11, "Forty"], trans: "zoom", light: K.backdrop(NAVY), cam: CAM.fit([-1.6, 1.5, -0.8], { w: 3.0, a0: -10, a1: -2, e0: 8, e1: 6, push: 0.1 }),
          act: (S, u, f) => { H.bars.grow([1, 0.02]); H.coin40.rotation.y = f * 0.08; H.pile.visible = false; S.actor("you", { x: -1.2, z: -0.2, expr: "smile", prop: "point", look: -0.6 });
            S.pop("label", tForty11, 50, { x: -2.2, y: 2.1, z: -0.6, w: 1.1, h: 0.36, text: "1938: $40", bg: GOLD, col: INK, hold: true }); } },
        // 22 · grew past twenty-five thousand: the green tower shoots up past the tiny gold one; $25,000+; thump
        { set: "stage", word: [11, "grew"], light: K.backdrop(NAVY), cam: CAM.fit([0.4, 2.2, -1.2], { w: 3.6, a0: 10, a1: 2, e0: 4, e1: 12, push: 0.06 }),
          act: (S, u, f) => { H.bars.grow([1, 0.02 + 0.98 * E.back(E.prog(f, tGrew, tTwenty + 10))]); H.pile.visible = false;
            S.pop("label", tTwenty, 50, { x: 0.9, y: 4.6, z: -1.2, w: 1.5, h: 0.42, text: "$25,000 +", bg: MINT, col: GREEN, hold: true }); S.kick(tTwenty + 10, 0.14); S.pop("sparks", tTwenty + 10, 18, { x: 0.9, y: 4.3, z: -1.2, w: 1.0, h: 0.5 }); } },
        // 23 · by 1993: wide, you look up at the tower, gold confetti; 1993
        { set: "stage", word: [11, "by"], light: K.backdrop(NAVY), cam: CAM.fit([-0.4, 2.0, -0.8], { w: 4.4, a0: -12, a1: -4, e0: 6, e1: 4, push: 0.08 }),
          act: (S, u, f) => { H.bars.grow([1, 1]); H.pile.visible = false; S.actor("you", { x: -1.2, z: -0.2, expr: "shock", prop: "up", look: 0.4 });
            S.pop("label", tBy11 + 4, 40, { x: -1.4, y: 3.2, z: -0.5, w: 1.0, h: 0.4, text: "1993", bg: CREAM, col: INK, hold: true }); S.pop("confetti", tNinety, 30, { x: 0.4, y: 4.4, z: -1.0, w: 3, h: 1 }); } },
        // 24 · Your original share?: the 1919 certificate glows on its pedestal; you walk up to it
        { set: "stage", word: [12, "Your"], light: K.backdrop(NAVY), cam: CAM.fit([2.2, 1.5, 1.0], { w: 2.2, a0: 14, a1: 6, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.bars.grow([1, 1]); H.pile.visible = false; S.fx("glow", { x: 2.6, y: 1.2, z: 1.05, w: 0.9, h: 0.7, col: GOLD }); S.actor("you", { x: 1.7, z: 1.3, expr: "nervous", prop: "chin", look: 0.6 });
            S.pop("label", tYour12 + 2, 40, { x: 2.6, y: 2.0, z: 1.1, w: 1.2, h: 0.3, text: "1919 · 1 SHARE", bg: CREAM, col: GREEN, hold: true }); } },
        // 25 · Over two point one million dollars: a gold-and-cash mountain bursts up behind it; $2,100,000 +; you laugh
        { set: "stage", word: [12, "Over"], light: K.backdrop(NAVY), cam: CAM.fit([2.4, 1.7, 0.2], { w: 3.2, a0: -10, a1: -2, e0: 8, e1: 5, push: 0.08 }),
          act: (S, u, f) => { H.bars.grow([1, 1]); H.pile.visible = true; H.pile.scale.setScalar(Math.max(0.01, 2.2 * E.back(E.prog(f, tOver, tMill)))); S.actor("you", { x: 1.6, z: 1.3, expr: f > tMill ? "laugh" : "shock", prop: "fists", look: 0.4 });
            S.pop("label", tMill - 4, 50, { x: 2.4, y: 3.1, z: 0.2, w: 1.9, h: 0.44, text: "$2,100,000 +", bg: GOLD, col: INK, hold: true }); S.pop("confetti", tMill, 30, { x: 2.4, y: 3.6, z: 0, w: 3, h: 1 }); S.kick(tMill + 4, 0.14); } },
        // 26 · Every year, it looked too late.: dissolve to the fountain at sunset; the calendar races through the years, each stamped TOO LATE; Walt, older, frowns
        { set: "fountain", word: [13, "Every"], trans: "dissolve", light: "sunset", cam: CAM.fit([2.0, 2.0, -2.6], { w: 2.6, a0: 10, a1: 2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.glass.position.set(0.75, 1.1, -1.7); const y = Math.round(E.lerp(1920, 1990, E.prog(f, tEv13, tLate13 + 4))); H.cal.draw({ y, s: "TOO LATE" }); S.pop("label", tLate13 - 4, 30, { x: 2.0, y: 3.5, z: -3.0, w: 1.3, h: 0.4, text: "TOO LATE", bg: RED, col: "#ffffff", hold: true }); S.actor("walt", { x: 1.6, z: -1.2, expr: "stern", prop: "chin", look: 0.6 }); } },
        // 27 · Every year, it was early.: smash; a giant stamp slams EARLY! onto the calendar, the soda erupts; Walt dazed
        { set: "fountain", word: [14, "Every"], trans: "smash", light: "sunset", steady: true, cam: CAM.fit([2.0, 2.2, -2.6], { w: 2.9, a0: 6, a1: 2, e0: 6, e1: 4, push: 0.05 }),
          act: (S, u, f) => { H.glass.position.set(1.1, 1.1, -1.7); H.cal.draw({ y: f < tEarly ? 1993 : 1993, s: f < tEarly ? "TOO LATE" : "EARLY!", good: f >= tEarly ? 1 : 0 });
            H.stamp.visible = true; const k = E.prog(f, tEarly - 10, tEarly); H.stamp.position.y = 2.55; H.stamp.position.x = 2.7; H.stamp.position.z = f < tEarly ? E.lerp(-1.6, -3.62, k * k) : -3.62 + 0.8 * E.ss(E.prog(f, tEarly + 8, tEarly + 24)); H.stamp.rotation.x = Math.PI / 2;
            S.actor("walt", { x: 1.6, z: -1.2, expr: f > tEarly ? "dazed" : "nervous", prop: "shrug", look: 0.5 });
            S.kick(tEarly, 0.34); S.pop("impact", tEarly, 30, { x: 2.7, y: 3.3, z: -3.4, w: 1.2, h: 0.45, text: "EARLY!" }); S.pop("burst", tEarly, 20, { x: 1.1, y: 1.5, z: -1.6, w: 0.8, h: 0.8 }); S.pop("confetti", tEarly + 2, 30, { x: 1.4, y: 2.6, z: -1.6, w: 2, h: 1 }); } },
        // 28 · Follow…: calm golden fountain, you smile at the counter and point up at the follow card, framed low
        { set: "fountain", word: [15, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.6, 2.3, -0.4], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.glass.position.set(0.1, 1.1, -1.7); H.cal.draw({ y: 1993, s: "EARLY!", good: 1 }); S.actor("you", { x: 0.6, z: -1.0, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
