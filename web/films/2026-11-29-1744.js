// "The Tanks Were Full of Water" — the 1963 salad oil swindle. Tino De Angelis's Allied Crude Vegetable Oil Refining
// borrowed from fifty-one lenders against soybean oil in a Bayonne, N.J. tank farm; American Express's warehousing
// subsidiary vouched for the oil. Inspectors measured from the top: the tanks were water under a thin slick of oil.
// Allied went bust (Nov 19, 1963); about $150M of oil collateral, about $6M real. American Express was not legally
// liable but offered $60M; its stock fell from ~$62 to ~$35; traveler's cheque sales still rose in 1964 and the shares
// passed their old price within three years.
// Worlds: the Bayonne tank farm at dusk/night (giant silver tanks, pipes, a valve wheel, a catwalk, a golden oil pool
// with a tiny marble HQ sinking in it), a 1963 lender's office (teak panels, receipt stamped VERIFIED), a navy x-ray
// cutaway stage of one tank (water under a gold slick, a fish), a 1963 boardroom with a $60,000,000 cheque, an orange
// stage with a giant brass elevator-style price dial, a village bakery with a pond (the van rolls in), and a purple
// "trust" stage with a glass jar filling with traveler's cheques.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const PI = Math.PI;
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#d23a3a", GREEN = "#2f9a5a", NAVY = "#173a5c", ORANGE = "#d96a2a", PURPLE = "#4a2f7a", WATER = "#4f9ad8";
  const XRAY = K.backdrop(NAVY), DIAL = K.backdrop(ORANGE), TRUST = K.backdrop(PURPLE);
  const cl = (x) => Math.max(0, Math.min(1, x));

  const tt = (B, s, bg, fg, pw, ph, font = "Arial") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = Math.max(6, Math.min(16, h * 0.06)); g.strokeRect(10, 10, w - 20, h - 20);
    const lines = s.split("\n"); let fs = Math.round((h * 0.56) / lines.length); g.font = `bold ${fs}px ${font}`;
    const mw = Math.max(...lines.map((l) => g.measureText(l).width)); if (mw > w * 0.86) fs = Math.floor((fs * w * 0.86) / mw);
    g.font = `bold ${fs}px ${font}`; g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12 + 4));
    const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const hide = (o) => { o.visible = false; if (o.userData && o.userData.base) o.userData.base.v = false; return o; };
  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 768; cv.height = Math.round((768 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const center = (c, txt, x, y, fs, col, font = "Arial") => { c.fillStyle = col; c.font = `bold ${fs}px ${font}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, x, y); };
  const glassM = (B, col, op = 0.28) => new B.THREE.MeshToonMaterial({ color: col, transparent: true, opacity: op, depthWrite: false });
  const torus = (B, r, t, col, x, y, z, inG, rx = 0) => { const me = new B.THREE.Mesh(new B.THREE.TorusGeometry(r, t, 8, 32), B.mat(col)); me.position.set(x, y, z); me.rotation.x = rx; me.castShadow = true; (inG || B.G).add(me); return me; };
  const pipe = (B, x1, z1, x2, z2, y, r = 0.22) => { const L = Math.hypot(x2 - x1, z2 - z1); const m = B.cyl(r, r, L, "metal:#8a9098", 0, 0, 0, { seg: 12 }); m.position.set((x1 + x2) / 2, y, (z1 + z2) / 2); m.rotation.set(0, Math.atan2(z2 - z1, -(x2 - x1)), PI / 2); return m; };
  const tank = (B, x, z, r, h, col = "metal:#c8ccd2") => { B.cyl(r, r, h, col, x, 0, z, { seg: 32 }); B.cyl(r * 1.02, r * 0.3, 0.6, "metal:#b8bcc4", x, h, z, { seg: 32 }); for (const y of [h * 0.33, h * 0.66]) torus(B, r * 1.005, 0.05, "#8a9098", x, y, z, null, PI / 2); };

  // painters
  const receiptPaint = (c, w, h, q) => { c.fillStyle = "#f6f0dc"; c.fillRect(0, 0, w, h); c.strokeStyle = "#2f5a8a"; c.lineWidth = 14; c.strokeRect(12, 12, w - 24, h - 24);
    center(c, "WAREHOUSE RECEIPT", w / 2, h * 0.14, Math.round(h * 0.085), "#2f5a8a", "Georgia"); c.fillStyle = INK; c.fillRect(w * 0.08, h * 0.22, w * 0.84, 4);
    center(c, "SOYBEAN OIL", w / 2, h * 0.34, Math.round(h * 0.1), INK); center(c, "TANK No. 6 · BAYONNE, N.J.", w / 2, h * 0.46, Math.round(h * 0.055), INK);
    c.fillStyle = "#9a9488"; for (let i = 0; i < 3; i++) c.fillRect(w * 0.12, h * (0.56 + i * 0.06), w * 0.76, h * 0.018);
    center(c, "AMERICAN EXPRESS WAREHOUSING", w / 2, h * 0.84, Math.round(h * 0.05), "#2f5a8a", "Georgia");
    if (q.stamp) { c.save(); c.translate(w * 0.55, h * 0.62); c.rotate(-0.18); c.strokeStyle = GREEN; c.lineWidth = 16; c.strokeRect(-w * 0.34, -h * 0.08, w * 0.68, h * 0.16); center(c, "VERIFIED ✓", 0, 6, Math.round(h * 0.1), GREEN); c.restore(); } };
  const chequePaint = (c, w, h, q) => { c.fillStyle = "#e4f2e0"; c.fillRect(0, 0, w, h); c.strokeStyle = "#2f6a4a"; c.lineWidth = 12; c.strokeRect(10, 10, w - 20, h - 20);
    center(c, "PAY TO: THE CREDITORS", w * 0.38, h * 0.22, Math.round(h * 0.11), INK, "Georgia"); c.fillStyle = "#fff"; c.fillRect(w * 0.08, h * 0.38, w * 0.84, h * 0.3); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(w * 0.08, h * 0.38, w * 0.84, h * 0.3);
    center(c, "$60,000,000", w / 2, h * 0.54, Math.round(h * 0.22), "#2f6a4a", "Georgia"); c.fillStyle = INK; c.fillRect(w * 0.55, h * 0.86, w * 0.36, 4); center(c, "1963", w * 0.15, h * 0.85, Math.round(h * 0.09), INK); };
  const dialPaint = (c, w, h) => { c.fillStyle = "#fbf1dc"; c.fillRect(0, 0, w, h); const cx = w / 2, cy = h * 0.92, R = h * 0.8;
    c.fillStyle = "#f4e2b8"; c.beginPath(); c.arc(cx, cy, R * 1.05, PI, 2 * PI); c.fill(); c.strokeStyle = INK; c.lineWidth = 8; c.stroke();
    for (let v = 30; v <= 70; v += 5) { const a = ((50 - v) / 20) * 1.3, sx = -Math.sin(a), cy2 = -Math.cos(a); c.lineWidth = v % 10 === 0 ? 10 : 5; c.beginPath(); c.moveTo(cx + sx * R * 0.86, cy + cy2 * R * 0.86); c.lineTo(cx + sx * R, cy + cy2 * R); c.stroke();
      if (v % 10 === 0) center(c, "$" + v, cx + sx * R * 0.68, cy + cy2 * R * 0.68, Math.round(h * 0.1), INK); }
    const a = ((50 - 62) / 20) * 1.3; c.strokeStyle = RED; c.lineWidth = 14; c.beginPath(); c.moveTo(cx - Math.sin(a) * R * 0.5, cy - Math.cos(a) * R * 0.5); c.lineTo(cx - Math.sin(a) * R * 1.05, cy - Math.cos(a) * R * 1.05); c.stroke();
    center(c, "OLD $62", cx - Math.sin(a) * R * 0.42 + 40, cy - Math.cos(a) * R * 0.42, Math.round(h * 0.07), RED); };
  const calPaint = (c, w, h, q) => { c.fillStyle = "#fbfaf2"; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, h * 0.28); center(c, "YEAR", w / 2, h * 0.15, Math.round(h * 0.17), "#ffffff");
    center(c, q.y ?? "1963", w / 2, h * 0.64, Math.round(h * 0.34), INK); };

  return {
    cast: {
      you: { jacket: "#34507a", pants: "#4a4e58", boots: "#1a1a20", hat: "hair", hair: "#3a2a1a", skin: "#f5c9a0", buttons: "#e8d8a8" },
      tino: { jacket: "#2a2a30", pants: "#2a2a30", boots: "#141418", hat: "hair", hair: "#1a1a1a", skin: "#e8b890", buttons: GOLD, build: "stout" },
      hank: { jacket: "#5a6a4a", pants: "#3a4232", boots: "#2a1a10", hat: "cap", cap: "#3a4a2a", skin: "#f0c09a", moustache: "#7a5a3a", buttons: GOLD },
      boss: { jacket: "#1f2128", pants: "#2a2d36", boots: "#141418", hat: "hair", hair: "#c8c4bc", skin: "#f8d8c0", buttons: "#c9c9d0" },
      rosa: { jacket: "#f4f0e8", pants: "#6a4a3a", boots: "#5a3b2a", hat: "bonnet", hair: "#5a3a24", dress: "#f4f0e8", skin: "#ffe2c2" },
      cust1: { jacket: "#c25a3a", pants: "#3b3f52", boots: "#3a2418", hat: "hair", hair: "#e0b050", skin: "#ffe2c2", dress: "#c25a3a" },
      cust2: { jacket: "#3a7a5a", pants: "#3b3f52", boots: "#3a2418", hat: "cap", cap: "#8a6a3a", skin: "#c89068" },
    },
    sets: {
      // the Bayonne tank farm: a hero tank with ladder, catwalk and hatch; more giant tanks; pipes; a valve wheel; the ALLIED
      // sign; a golden oil pool with a tiny marble HQ and a giant salad-oil bottle
      tanks: (B) => {
        B.ground("concrete:#8e8a82", 300, 300, { tile: 6 });
        tank(B, 0, -5, 3, 9);
        B.plate(4.2, 1.0, tt(B, "ALLIED · SOYBEAN OIL", "#f4efe2", "#2a3a5a", 4.2, 1.0), 0, 5.2, -1.9, { d: 0.04, edge: "#2a3a5a" });
        for (let i = 0; i < 16; i++) B.box(0.7, 0.05, 0.05, "#5a5e66", -1.25, 0.4 + i * 0.55, -2.2); for (const sx of [-1.6, -0.9]) B.box(0.06, 9, 0.06, "#5a5e66", sx, 0, -2.25);
        torus(B, 2.95, 0.04, "#5a5e66", 0, 9.8, -5, null, PI / 2); for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI; B.box(0.05, 0.8, 0.05, "#5a5e66", Math.cos(a) * 2.95, 9.0, -5 + Math.sin(a) * 2.95); }
        B.cyl(0.4, 0.4, 0.3, "metal:#6a6e76", -0.4, 9.0, -4.2, { seg: 16 });
        H.hatch = B.dyn(B.grp(-0.4, 9.3, -4.2, 0, 1)); B.cyl(0.45, 0.45, 0.06, "metal:#9aa0a8", 0, 0, 0, { in: H.hatch, seg: 16 });
        H.tape = B.dyn(B.grp(-0.1, 9.3, -4.0, 0, 1)); B.box(0.05, 1, 0.02, "#f2d24a", 0, -1, 0, { in: H.tape }); hide(H.tape);
        H.geyser = B.dyn(B.grp(-0.4, 9.3, -4.2, 0, 1)); B.cyl(0.38, 0.6, 1, "#7ac8f0", 0, 0, 0, { in: H.geyser, seg: 16 }); hide(H.geyser);
        H.jet = B.dyn(B.grp(-1.5, 1.6, -2.4, 0, 1)); { const m = B.cyl(0.42, 0.75, 1, "#bfe6ff", 0, 0, 0, { in: H.jet, seg: 16, rx: PI / 2 }); m.position.set(0, 0, 0.5); } hide(H.jet);
        tank(B, -8, -9, 3, 8); tank(B, 7.5, -8.5, 3.2, 10); tank(B, -15, -20, 3.4, 9); tank(B, 3, -21, 3.6, 11); tank(B, 14, -19, 3, 8); tank(B, -5, -31, 3.5, 10); tank(B, 11, -33, 3.4, 9);
        pipe(B, -2.9, -5, -5.1, -8, 1.2); pipe(B, 2.9, -5.5, 4.5, -7.5, 1.0); pipe(B, -2.6, -4.2, -8, 0.5, 0.5); pipe(B, 2.6, -4.0, 8, 0.6, 0.6); pipe(B, -8, -6, -13, -18, 0.8); pipe(B, 7.5, -5.3, 4, -18, 0.8);
        H.wheel = B.dyn(B.grp(-3.9, 1.85, -6.1, 0.6, 1)); torus(B, 0.32, 0.05, RED, 0, 0, 0, H.wheel); for (let i = 0; i < 3; i++) { const b = B.box(0.62, 0.05, 0.05, RED, 0, -0.025, 0, { in: H.wheel }); b.rotation.z = (i * PI) / 3; }
        H.drops = []; for (let i = 0; i < 6; i++) H.drops.push(B.dyn(B.ball(0.07, GOLD, -3.9, 1.0, -6.0)));
        H.sign = B.prop.sign({ x: -6.6, z: 2.6, text: "ALLIED CRUDE VEGETABLE OIL", post: true, w: 3.6, h: 0.6, bg: "#f4efe2", fg: "#2a3a5a", edge: "#2a3a5a" });
        B.prop.lampPost({ x: 3.2, z: 1.5 }); B.prop.lampPost({ x: -6.2, z: -2.0 }); B.prop.fence({ x: 4, z: 6.5, len: 8 }); B.prop.barrel({ x: 2.4, z: -1.2 }); B.prop.barrel({ x: 3.0, z: -0.8 });
        // the oil-pool corner
        B.cyl(2.6, 2.6, 0.05, "#e8b830", 10, 0, 4, { seg: 40, cast: false });
        H.hq = B.dyn(B.grp(10, 0, 4, -0.3, 1)); B.box(1.9, 1.4, 1.2, "marble:#ece6da", 0, 0, 0, { in: H.hq }); B.box(2.1, 0.2, 1.4, "marble:#e0d8c8", 0, 1.4, 0, { in: H.hq });
        for (let i = 0; i < 4; i++) B.cyl(0.08, 0.08, 1.1, "#f4f0e8", -0.66 + i * 0.44, 0.1, 0.66, { in: H.hq, seg: 10 });
        B.plate(1.9, 0.28, tt(B, "AMERICAN EXPRESS", "#ece6da", "#2a3a5a", 1.9, 0.28, "Georgia"), 0, 1.75, 0.72, { in: H.hq, d: 0.02, edge: "#ece6da" });
        B.cyl(0.75, 0.75, 3.0, "#f2c14e", 13.2, 0, 2.6, { seg: 24 }); B.cyl(0.3, 0.6, 0.7, "#f2c14e", 13.2, 3.0, 2.6, { seg: 24 }); B.cyl(0.32, 0.32, 0.3, RED, 13.2, 3.7, 2.6, { seg: 16 });
        B.plate(1.2, 0.8, tt(B, "SALAD\nOIL", "#fbf3dc", "#7a5a1a", 1.2, 0.8), 13.2, 1.5, 3.37, { d: 0.02, edge: "#7a5a1a" });
        B.lamp(0, 8, 4, "#ffe2b0", 5, 22); B.lamp(10, 4, 7, "#fff0d0", 4, 12);
      },
      // a 1963 lender's office: teak panels, a desk with a phone, the warehouse receipt and a bag of money
      office: (B) => {
        B.set.room({ style: "office", w: 7, d: 6, h: 3.4, door: false, wall: "panel:#a8784a", floor: "carpet:#2f5a6a", windows: [2.2] });
        B.prop.desk({ x: 0, z: -1.6, w: 2.1, col: "floor:#8a5a34" }); B.prop.chair({ x: 0, z: -2.3, col: "#2f3a4a" });
        H.receipt = live(B, 0.7, 0.5, -0.45, 0.86, -1.35, receiptPaint, { frame: "#2f5a8a", init: {} }); H.receipt.p.rotation.x = -1.0; H.receipt.p.userData.base.r.copy(H.receipt.p.rotation);
        H.bag = B.prop.moneyBag({ x: 0.55, y: 0.81, z: -1.5, size: 0.55 });
        B.prop.phone({ x: -0.85, y: 0.81, z: -1.75 }); B.prop.lamp({ kind: "desk", x: 0.85, y: 0.81, z: -1.85, col: "#c9a44a" }); B.prop.plant({ x: -2.9, z: -2.4 }); B.prop.globe({ x: 2.7, z: -2.4 });
        B.prop.poster({ x: -1.6, y: 1.3, z: -2.96, w: 1.0, h: 0.75, text: "LOANS\n1963", bg: "#f4e6c8", fg: "#2a3a5a" });
        B.lamp(0, 3.1, 0.5, "#fff0d8", 4, 10);
      },
      // navy x-ray stage: one tank cut open — water under a thin slick of oil; and the $150M-vs-$6M corner
      xray: (B) => {
        B.set.stage({ floor: "#d8e4ee", back: NAVY });
        B.cyl(1.75, 1.75, 0.25, "metal:#9aa0a8", 0, 0, 0, { seg: 32 });
        B.plate(3.3, 4.2, WATER, 0, 0.25 + 2.1, -0.05, { d: 0.06, edge: "#2a6aa8" });
        B.plate(3.3, 0.22, GOLD, 0, 4.45 + 0.11, -0.05, { d: 0.08, edge: "#c8962a" });
        const sh = new B.THREE.Mesh(new B.THREE.CylinderGeometry(1.7, 1.7, 5, 32, 1, true), glassM(B, "#cfe8ff", 0.22)); sh.position.set(0, 2.75, 0); B.G.add(sh);
        torus(B, 1.7, 0.05, "#9aa0a8", 0, 5.25, 0, null, PI / 2);
        for (let i = 0; i < 6; i++) B.ball(0.06 + (i % 3) * 0.02, "#bfe2ff", -1.0 + i * 0.4, 0.8 + ((i * 0.7) % 3), 0.06);
        H.xtape = B.dyn(B.grp(0.6, 5.6, 0.1, 0, 1)); B.box(0.07, 1, 0.02, "#f2d24a", 0, -1, 0, { in: H.xtape });
        H.fish = B.dyn(B.grp(-0.4, 1.8, 0.25, 0, 1)); B.ball(0.22, "#f28a3a", 0, 0, 0, { in: H.fish, sx: 1.5 }); { const t = B.cone(0.16, 0.3, "#f28a3a", -0.42, -0.15, 0, { in: H.fish }); t.rotation.z = PI / 2; } B.ball(0.04, INK, 0.2, 0.06, 0.12, { in: H.fish });
        // the $150M ghost tank and the $6M can
        const gh = new B.THREE.Mesh(new B.THREE.CylinderGeometry(2.0, 2.0, 5, 32, 1, false), glassM(B, GOLD, 0.25)); gh.position.set(6.5, 2.5, -0.5); B.G.add(gh);
        torus(B, 2.0, 0.05, GOLD, 6.5, 5.0, -0.5, null, PI / 2); torus(B, 2.0, 0.05, GOLD, 6.5, 0.02, -0.5, null, PI / 2);
        H.can = B.dyn(B.grp(6.5, 0, 1.9, 0, 1)); B.cyl(0.28, 0.28, 0.5, "metal:#e8b83a", 0, 0, 0, { in: H.can, seg: 20 }); B.cyl(0.08, 0.08, 0.12, "#3a3a40", 0.12, 0.5, 0, { in: H.can, seg: 10 });
        B.lamp(0, 7, 5, "#f0f8ff", 6, 20); B.lamp(6.5, 4, 4, "#fff0c8", 4, 12);
      },
      // a 1963 boardroom: dark panels, long table, portraits, the $60,000,000 cheque
      board: (B) => {
        B.set.room({ style: "office", w: 8, d: 6, h: 3.6, door: false, wall: "panel:#5a3a2a", floor: "carpet:#7a2a2a", windows: [-2.4, 2.4], lit: true });
        B.prop.table({ x: 0, z: -1.2, w: 3.6, d: 1.3, col: "floor:#4a2e1c" }); for (const sx of [-1.2, 0, 1.2]) B.prop.chair({ x: sx, z: -0.2, ry: PI, col: "#3a2418" });
        for (const sx of [-1.0, 1.0]) B.prop.poster({ x: sx, y: 1.6, z: -2.95, w: 0.7, h: 0.9, text: "", bg: "#3a2a20" });
        H.cheque = live(B, 1.6, 0.64, 0, 0.83, -1.8, chequePaint, { frame: "#2f6a4a" }); H.cheque.p.rotation.x = -1.2; H.cheque.p.userData.base.r.copy(H.cheque.p.rotation);
        H.bags = [-1.3, 1.3].map((x) => B.prop.moneyBag({ x, y: 0.78, z: -1.6, size: 0.5 }));
        B.prop.lamp({ kind: "hang", x: 0, y: 3.6, z: -1.2, col: "#2f5f3a", cord: 0.9 });
      },
      // orange stage: a giant brass elevator-style share-price dial
      dial: (B) => {
        B.set.stage({ floor: "#f4e0c8", back: ORANGE });
        B.box(0.8, 2.0, 0.5, "metal:#a87a3a", 0, 0, -0.1);
        B.cyl(2.75, 2.75, 0.3, "metal:#c9a44a", 0, 2.0, -0.35, { seg: 40, rx: PI / 2 });
        live(B, 5.0, 2.6, 0, 3.3, 0.0, dialPaint, { frame: "#8a5a2a" });
        H.needle = B.dyn(B.grp(0, 2.15, 0.12, 0, 1)); B.box(0.12, 2.0, 0.05, RED, 0, 0, 0, { in: H.needle }); B.cyl(0.18, 0.18, 0.1, INK, 0, -0.05, 0.02, { in: H.needle, rx: PI / 2, seg: 16 });
        B.plate(3.4, 0.55, tt(B, "AMERICAN EXPRESS · SHARES", "#fbf3dc", "#7a3a1a", 3.4, 0.55), 0, 5.05, 0.0, { d: 0.04, edge: "#7a3a1a" });
        H.cal = live(B, 0.9, 1.1, 1.8, 1.0, 0.9, calPaint, { frame: INK, init: { y: "1964" } }); hide(H.cal.p);
        B.lamp(0, 7, 5, "#fff4e8", 7, 20); B.lamp(-3, 3, 3, "#ffe0c0", 3, 10);
      },
      // village bakery with a pond beside it; a cream delivery van parked on the slope
      bakery: (B) => {
        B.set.landscape({ kind: "meadow", count: 16, clear: 10, mountains: false, hills: true, seed: 12 });
        B.facade({ style: "village", w: 6, x: -1, z: -6, sign: "BAKERY" });
        B.ground("dirt", 4, 14, { x: -1, z: -1, y: 0.01 });
        B.cyl(3.2, 3.2, 0.04, "water", 6.2, -0.01, -0.5, { seg: 40, cast: false }); for (let i = 0; i < 9; i++) { const a = (i / 9) * 2 * PI; B.prop.rock({ x: 6.2 + Math.cos(a) * 3.3, z: -0.5 + Math.sin(a) * 3.3, r: 0.3, seed: i }); }
        H.van = B.prop.car({ x: 0.6, z: 0.6, col: "#f4e6c8" }); B.plate(1.6, 0.42, tt(B, "FRESH BREAD", "#f4e6c8", "#a0522d", 1.6, 0.42), -0.2, 0.62, 0.87, { in: H.van.body, d: 0.02, edge: "#f4e6c8" });
        B.box(1.6, 0.9, 0.6, "planks:#a87a4a", -3.0, 0, -5.4); for (let i = 0; i < 4; i++) B.ball(0.16, "#c8884a", -3.5 + i * 0.32, 1.0, -5.3, { sx: 1.6 });
        B.prop.tree({ x: -6, z: -3 }); B.prop.bush({ x: 3, z: -5 });
        B.lamp(-1, 4, 0, "#fff6e0", 3, 12);
      },
      // purple stage: a tiny SIDELINE tank on a pedestal, the glass jar of TRUST, the 1963/1964 cheque bars
      trust: (B) => {
        B.set.stage({ floor: "#ece4f4", back: PURPLE });
        B.prop.pedestal({ x: -3.0, z: -0.4, r: 0.8, h: 0.6, col: "#ffffff", trim: GOLD }); B.cyl(0.45, 0.45, 0.9, "metal:#c8ccd2", -3.0, 0.6, -0.4, { seg: 24 }); B.cyl(0.46, 0.15, 0.2, "metal:#b8bcc4", -3.0, 1.5, -0.4, { seg: 24 });
        B.prop.pedestal({ x: 1, z: 0, r: 1.5, h: 0.3, col: "#ffffff", trim: GOLD });
        H.fill = B.dyn(B.grp(1, 0.3, 0, 0, 1)); B.cyl(1.15, 1.15, 1, "#a8e0b0", 0, 0, 0, { in: H.fill, seg: 32 });
        const jar = new B.THREE.Mesh(new B.THREE.CylinderGeometry(1.25, 1.25, 3.0, 32, 1, true), glassM(B, "#e8f4ff", 0.3)); jar.position.set(1, 1.8, 0); B.G.add(jar);
        torus(B, 1.27, 0.08, GOLD, 1, 3.3, 0, null, PI / 2);
        B.plate(1.8, 0.55, tt(B, "TRUST", "#fbf3dc", PURPLE, 1.8, 0.55, "Georgia"), 1, 3.9, 0.2, { d: 0.05, edge: GOLD });
        H.bars = B.prop.bars3d({ x: 5.5, z: 0, vals: [0.82, 0.95], cols: ["#9ac8a8", "#3fb06a"], h: 3.0, bw: 0.9, gap: 0.5 });
        B.lamp(0, 7, 5, "#fff0ff", 7, 20); B.lamp(3, 3, 3, "#f0e8ff", 3, 10);
      },
    },
    shots: (() => {
      const valve = (f) => { H.wheel.rotation.z = f * 0.12; H.drops.forEach((d, i) => { const k = ((f * 0.04 + i / 6) % 1); d.position.y = 1.0 - k * 1.0; d.scale.setScalar(k > 0.95 ? 0.01 : 1); }); };
      const needleTo = (v) => { H.needle.rotation.z = ((50 - v) / 20) * 1.3; };
      const tBust = W(5, "bust."), tWas = W(13, "was.");
      return [
        // 0 · frame 0: the camera sweeps low along the pipes past a spinning valve dripping oil, toward the giant tank; 1963
        { set: "tanks", f: 0, light: "dusk", steady: true, cam: CAM.move({ p: [-6.5, 1.5, -1.0], t: [-3.9, 1.6, -6.0], fov: 44 }, { p: [0.5, 3.2, 8.5], t: [0, 5.0, -5], fov: 42 }, "ss"),
          act: (S, u, f) => { valve(f); S.actor("tino", { x: 1.6, z: 0.2, expr: "grin", look: -0.4 });
            S.pop("label", W(0, "nineteen") - 2, 46, { x: -1.6, y: 7.5, z: -1.6, w: 2.4, h: 0.8, text: "1963", bg: "#ffffff", col: INK }); } },
        // 1 · salad oil nearly sank American Express.: the oil pool — the tiny marble HQ tilts and sinks; GLUG!
        { set: "tanks", word: [0, "salad"], lead: 3, light: "dusk", cam: CAM.fit([11.0, 1.4, 3.6], { w: 5.0, a0: -14, a1: -6, elev: 8, push: 0.1 }),
          act: (S, u, f) => { const t = W(0, "sank"), k = E.ss(E.prog(f, t - 4, W(0, "Express.") + 8)); H.hq.position.y = -1.3 * k; H.hq.rotation.z = 0.25 * k; S.kick(t, 0.15);
            S.pop("label", W(0, "salad") - 2, 30, { x: 13.2, y: 4.5, z: 3.0, w: 1.6, h: 0.42, text: "SALAD OIL", bg: GOLD, col: INK }); S.pop("impact", t + 2, 28, { x: 10.2, y: 2.6, z: 4.6, w: 1.6, h: 0.6, text: "GLUG!" }); S.pop("puff", t + 4, 20, { x: 10, y: 0.4, z: 4.4, w: 2.0, h: 0.6 }); } },
        // 2 · Imagine lending to…: whip into your 1963 office — you push the money bag across the desk
        { set: "office", word: [1, "Imagine"], lead: 3, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.5, 1.4, -1.4], { w: 3.6, a0: -12, a1: -6, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const t = W(1, "lending"), k = E.ss(E.prog(f, t, t + 16)); H.bag.position.x = E.lerp(0.55, 0.95, k); H.bag.position.z = E.lerp(-1.5, -1.25, k);
            S.actor("you", { x: -0.15, z: -2.35, expr: "smile", prop: f > t ? "point" : "hold", look: 0.5 }); S.actor("tino", { x: 1.55, z: -0.7, expr: "grin", look: -0.5 });
            S.pop("label", t - 2, 34, { x: 0.3, y: 2.6, z: -1.2, w: 1.1, h: 0.36, text: "LOAN", bg: GREEN, col: "#ffffff" }); } },
        // 3 · Tino De Angelis,: close on Tino, beaming, patting the bag
        { set: "office", word: [1, "Tino"], lead: 3, light: "interior", cam: CAM.fit([1.35, 1.4, -0.8], { w: 1.9, a0: 14, a1: 8, elev: 4, push: 0.14 }),
          act: (S, u, f) => { H.bag.position.x = 0.95; H.bag.position.z = -1.25; S.actor("tino", { x: 1.55, z: -0.7, expr: "laugh", prop: "hold", look: -0.3 });
            S.pop("label", W(1, "Angelis,") - 3, 36, { x: 1.4, y: 2.45, z: -0.6, w: 1.5, h: 0.34, text: "TINO DE ANGELIS", bg: "#ffffff", col: INK }); } },
        // 4 · against giant oil tanks in Bayonne, New Jersey.: dissolve — crane up the giant tanks; BAYONNE, N.J.
        { set: "tanks", word: [1, "against"], lead: 3, trans: "dissolve", light: "dusk", cam: CAM.move({ p: [3.5, 1.4, 9], t: [0, 2.5, -5], fov: 44 }, { p: [4.5, 3.5, 12], t: [0, 7.5, -6], fov: 44 }, "ss"),
          act: (S, u, f) => { valve(f); S.actor("tino", { x: 1.4, z: 1.4, expr: "grin", prop: "point", look: -0.5 });
            S.pop("label", W(1, "Bayonne,") - 3, 44, { x: -1.6, y: 10.8, z: -1.6, w: 3.0, h: 0.7, text: "BAYONNE, N.J.", bg: "#ffffff", col: INK, hold: true }); } },
        // 5 · American Express's warehouse arm vouches for the oil.: insert — the receipt gets stamped VERIFIED
        { set: "office", word: [2, "American"], lead: 3, steady: true, coc: 11, light: "interior", cam: CAM.fit([-0.45, 0.9, -1.35], { w: 0.95, a0: -6, a1: 0, elev: 38, push: 0.1 }),
          act: (S, u, f) => { const t = W(2, "vouches"); H.receipt.draw({ stamp: f >= t }); S.kick(t, 0.12); S.pop("puff", t, 14, { x: -0.3, y: 1.0, z: -1.25, w: 0.5, h: 0.2 }); } },
        // 6 · An inspector drops a tape measure in.: whip to the top of the tank — Hank on the catwalk lowers the tape
        { set: "tanks", word: [3, "An"], lead: 3, trans: "whip", dir: -1, light: "dusk", cam: CAM.fit([0.2, 10.3, -3.6], { w: 3.0, a0: 16, a1: 8, elev: 14, push: 0.1 }),
          act: (S, u, f) => { const t = W(3, "drops"); H.tape.visible = f >= t; H.tape.scale.y = 0.2 + 1.2 * E.ss(E.prog(f, t, W(3, "in.") + 6)); H.hatch.rotation.x = -1.2; H.hatch.position.z = -4.6; H.hatch.position.y = 9.6;
            S.actor("hank", { x: 0.9, y: 9.0, z: -3.3, expr: "stern", prop: "hold", look: -0.6 }); S.pop("label", W(3, "inspector") - 3, 34, { x: 1.0, y: 11.5, z: -3.0, w: 1.3, h: 0.36, text: "INSPECTOR", bg: "#ffffff", col: INK }); } },
        // 7 · Full!: close on Hank, thumb up — "Full!"
        { set: "tanks", word: [3, "Full!"], lead: 4, light: "dusk", cam: CAM.fit([0.8, 10.3, -3.3], { w: 1.8, a0: -10, a1: -4, elev: 6, push: 0.14 }),
          act: (S, u, f) => { H.tape.visible = true; H.tape.scale.y = 1.4; H.hatch.rotation.x = -1.2; H.hatch.position.z = -4.6; H.hatch.position.y = 9.6;
            S.actor("hank", { x: 0.9, y: 9.0, z: -3.3, expr: "grin", prop: "up", look: 0.2 }); S.say("Full!", W(3, "Full!") - 4, 26, { x: 0.35, y: 9 + AH + 0.7, z: -3.1, w: 0.9, h: 0.5, tail: "right" }); } },
        // 8 · Under a thin slick of oil? Water.: push through the hatch into the navy x-ray stage — gold slick on top, water below, a fish
        { set: "xray", word: [4, "Under"], lead: 3, trans: "zoom", light: XRAY, cam: CAM.fit([0, 2.9, 0], { w: 4.4, a0: -10, a1: 6, e0: 8, e1: 4, push: 0.08 }),
          act: (S, u, f) => { H.xtape.scale.y = 1.0; H.fish.position.x = -0.9 + 1.6 * u; H.fish.position.y = 1.8 + 0.15 * Math.sin(f * 0.2);
            S.pop("label", W(4, "slick") - 3, 30, { x: 0.8, y: 5.4, z: 0.4, w: 1.5, h: 0.38, text: "OIL SLICK", bg: GOLD, col: INK });
            S.pop("impact", W(4, "Water.") - 2, 30, { x: 0, y: 2.9, z: 1.0, w: 2.2, h: 0.8, text: "WATER!" }); S.kick(W(4, "Water."), 0.12); } },
        // 9 · His company goes bust.: smash to the tank farm at night — the ALLIED sign crashes down; BANKRUPT
        { set: "tanks", word: [5, "His"], lead: 2, trans: "smash", light: "night", cam: CAM.fit([-5.4, 1.8, 2.6], { w: 5.6, a0: 12, a1: 6, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const k = E.easeIn(E.prog(f, tBust - 6, tBust)); H.sign.rotation.x = -1.45 * k; S.kick(tBust, 0.25);
            S.actor("tino", { x: -4.3, z: 3.8, expr: f > tBust ? "shock" : "nervous", look: -0.4 }); S.pop("impact", tBust + 1, 32, { x: -6.2, y: 2.9, z: 3.0, w: 2.4, h: 0.7, text: "BANKRUPT" }); S.pop("puff", tBust + 1, 18, { x: -6.6, y: 0.3, z: 2.8, w: 3.0, h: 0.7 }); } },
        // 10 · A hundred and fifty million dollars of oil?: whip to the x-ray corner — the giant golden ghost tank, $150M PROMISED
        { set: "xray", word: [5, "A"], lead: 3, trans: "whip", dir: 1, light: XRAY, cam: CAM.fit([6.5, 2.6, -0.3], { w: 5.6, a0: -12, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { S.actor("you", { x: 4.4, z: 1.4, expr: "smile", prop: "point", look: 0.5 });
            S.pop("label", W(5, "fifty") - 3, 50, { x: 6.5, y: 5.6, z: 0.2, w: 2.6, h: 0.6, text: "$150 MILLION", bg: GOLD, col: INK, hold: true }); } },
        // 11 · About six million was real.: tilt down to the tiny can — $6M REAL; you, shocked
        { set: "xray", word: [5, "About"], lead: 3, light: XRAY, cam: CAM.fit([5.8, 1.0, 1.9], { w: 2.4, a0: 8, a1: 2, elev: 10, push: 0.14 }),
          act: (S, u, f) => { S.actor("you", { x: 4.9, z: 1.7, expr: "shock", look: 0.6 }); H.can.scale.setScalar(1 + 0.08 * Math.sin(f * 0.3));
            S.pop("label", W(5, "six") - 3, 40, { x: 6.5, y: 1.15, z: 2.1, w: 1.0, h: 0.34, text: "$6M REAL", bg: GREEN, col: "#ffffff" }); S.pop("exclaim", W(5, "real.") - 2, 22, { x: 4.9, y: AH + 0.6, z: 1.8, w: 0.18, h: 0.3 }); } },
        // 12 · American Express isn't legally liable.: whip to the 1963 boardroom — the chairman spreads his hands; NOT LIABLE
        { set: "board", word: [6, "American"], lead: 3, trans: "whip", dir: -1, light: "office", cam: CAM.fit([0, 1.5, -1.6], { w: 3.6, a0: 10, a1: 4, elev: 8, push: 0.1 }),
          act: (S, u, f) => { S.actor("boss", { x: 0, z: -2.35, expr: "stern", prop: "shrug", look: 0 });
            S.pop("label", W(6, "liable.") - 4, 34, { x: 0.9, y: 2.75, z: -1.8, w: 1.5, h: 0.4, text: "NOT LIABLE", bg: "#ffffff", col: INK }); } },
        // 13 · It offers sixty million anyway.: the giant cheque slides across the table — $60,000,000
        { set: "board", word: [6, "It"], lead: 3, steady: true, coc: 10, light: "office", cam: CAM.fit([0, 1.2, -1.2], { w: 2.2, a0: -6, a1: 0, elev: 22, push: 0.12 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, W(6, "offers") - 2, W(6, "sixty") + 6)); H.cheque.p.position.z = E.lerp(-1.95, -0.95, k);
            S.actor("boss", { x: 0, z: -2.35, expr: "smile", prop: "point", look: 0 }); S.pop("coin", W(6, "million") - 2, 18, { x: -1.3, y: 1.4, z: -1.5, w: 0.25, h: 0.25, rise: 0.5 }); S.pop("coin", W(6, "anyway.") - 2, 18, { x: 1.3, y: 1.4, z: -1.5, w: 0.25, h: 0.25, rise: 0.5 }); } },
        // 14 · Its stock sinks from sixty-two to thirty-five dollars.: whip to the orange stage — the brass dial's needle drops $62 → $35
        { set: "dial", word: [7, "Its"], lead: 3, trans: "whip", dir: 1, light: DIAL, cam: CAM.fit([0, 3.1, 0], { w: 5.8, a0: -8, a1: 4, e0: 4, e1: 8, push: 0.08 }),
          act: (S, u, f) => { const a = W(7, "from"), b = W(7, "thirty-five"); needleTo(62 - 27 * E.ss(E.prog(f, a, b + 6))); S.actor("you", { x: 2.4, z: 1.6, expr: f > b ? "shock" : "nervous", look: -0.6 });
            S.pop("arrow", W(7, "sinks") - 2, 34, { x: -2.6, y: 3.6, z: 0.8, w: 0.6, h: 0.8, dir: "down" }); S.pop("label", b - 2, 30, { x: -1.9, y: 1.4, z: 0.8, w: 1.0, h: 0.42, text: "$35", bg: RED, col: "#ffffff" }); S.kick(b + 2, 0.15); } },
        // 15 · Finished?: close on you beside the dial — shrug, question marks
        { set: "dial", word: [7, "Finished?"], lead: 3, light: DIAL, cam: CAM.fit([2.2, 1.6, 1.6], { w: 2.0, a0: 12, a1: 6, elev: 4, push: 0.16 }),
          act: (S, u, f) => { needleTo(35); S.actor("you", { x: 2.4, z: 1.6, expr: "nervous", prop: "shrug", look: -0.3 }); S.pop("question", S.a + 3, 26, { x: 2.0, y: AH + 0.7, z: 1.7, w: 0.3, h: 0.4 }); } },
        // 16 · You see, your favorite bakery's van…: whip to the village bakery — Rosa waves; the van parked on the slope
        { set: "bakery", word: [8, "You"], lead: 3, trans: "whip", dir: -1, light: "day", cam: CAM.fit([0.6, 1.6, -1.6], { w: 7.0, a0: -10, a1: -4, e0: 8, e1: 5, push: 0.08 }),
          act: (S, u, f) => { S.actor("rosa", { x: -2.4, z: -4.6, expr: "smile", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.3), look: 0.3 });
            S.pop("label", W(8, "bakery's") - 3, 36, { x: -1, y: 4.4, z: -5.4, w: 2.4, h: 0.5, text: "YOUR BAKERY", bg: "#ffffff", col: INK }); } },
        // 17 · …rolls into a pond.: the van rolls down into the pond — SPLASH!
        { set: "bakery", word: [8, "rolls"], lead: 3, light: "day", cam: CAM.fit([4.0, 1.2, 0.4], { w: 5.0, a0: 10, a1: 4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const t = W(8, "pond."), k = E.easeIn(E.prog(f, S.a, t)); H.van.position.x = E.lerp(0.6, 5.6, k); H.van.position.y = -0.6 * E.ss(E.prog(f, t - 3, t + 6)); H.van.rotation.z = -0.18 * E.ss(E.prog(f, t - 4, t + 4));
            H.van.wheels.forEach((w) => { w.rotation.y = -k * 8; }); S.kick(t, 0.22); S.pop("impact", t, 30, { x: 5.6, y: 2.4, z: 0.4, w: 2.0, h: 0.7, text: "SPLASH!" }); S.pop("puff", t + 1, 22, { x: 5.6, y: 0.6, z: 0.6, w: 3.4, h: 1.0 });
            S.actor("rosa", { x: 1.2, z: -2.4, expr: f > t ? "shock" : "nervous", look: 0.6 }); } },
        // 18 · Do you stop buying the bread?: at the bakery door — a line of customers; "Two loaves!"
        { set: "bakery", word: [9, "Do"], lead: 3, light: "day", cam: CAM.fit([-1.8, 1.5, -4.2], { w: 3.8, a0: 14, a1: 8, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.van.position.x = 5.6; H.van.position.y = -0.6; H.van.rotation.z = -0.18;
            S.actor("rosa", { x: -3.2, z: -4.8, expr: "grin", prop: "hold", look: 0.5 }); S.actor("cust1", { x: -2.2, z: -4.0, expr: "smile", prop: "point", look: -0.5 }); S.actor("cust2", { x: -1.3, z: -3.6, expr: "smile", look: -0.4 }); S.actor("you", { x: -0.5, z: -3.3, expr: "grin", look: -0.5 });
            S.say("Two loaves!", W(9, "stop") - 4, 30, { x: -1.6, y: AH + 0.75, z: -3.8, w: 1.4, h: 0.5, tail: "left" }); } },
        // 19 · The tanks were a sideline.: push through into the purple stage — a tiny tank on a side pedestal; SIDELINE
        { set: "trust", word: [10, "The"], lead: 3, trans: "zoom", light: TRUST, cam: CAM.fit([-2.6, 1.3, -0.2], { w: 3.2, a0: -14, a1: -6, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.fill.scale.y = 0.8; S.pop("label", W(10, "sideline.") - 3, 34, { x: -3.0, y: 2.25, z: 0.2, w: 1.5, h: 0.4, text: "SIDELINE", bg: "#ffffff", col: INK }); } },
        // 20 · The real business was trust:: pan to the giant glass jar of TRUST, glowing
        { set: "trust", word: [10, "The", 1], lead: 3, light: TRUST, cam: CAM.fit([1, 2.2, 0], { w: 4.2, a0: 10, a1: 2, e0: 6, e1: 10, push: 0.08 }),
          act: (S, u, f) => { H.fill.scale.y = 0.8; S.actor("you", { x: -1.0, z: 1.6, expr: "smile", prop: "point", look: 0.6 }); S.pop("glow", W(10, "trust:") - 2, 30, { x: 1, y: 2.0, z: 0.6, w: 2.8, h: 3.2 }); } },
        // 21 · traveler's cheques and cards.: insert — cheques and cards rain into the jar, it fills
        { set: "trust", word: [10, "traveler's"], lead: 3, light: TRUST, cam: CAM.fit([1, 2.4, 0.2], { w: 2.8, a0: -6, a1: 0, elev: 12, push: 0.12 }),
          act: (S, u, f) => { H.fill.scale.y = 0.8 + 0.9 * E.ss(u); for (let i = 0; i < 4; i++) S.pop("bill", W(10, "traveler's") + i * 4, 18, { x: 0.4 + i * 0.4, y: 3.6, z: 0.4, w: 0.42, h: 0.24, rise: -0.9, spin: 1.5 });
            for (let i = 0; i < 2; i++) S.pop("card", W(10, "cards.") - 3 + i * 5, 18, { x: 0.8 + i * 0.5, y: 3.6, z: 0.4, w: 0.34, h: 0.46, rise: -0.8, spin: 2, text: "CARD" }); } },
        // 22 · People bought even more cheques the next year.: dissolve — the 1964 bar grows past 1963
        { set: "trust", word: [11, "People"], lead: 3, trans: "dissolve", light: TRUST, cam: CAM.fit([5.3, 1.8, 0.4], { w: 3.8, a0: -12, a1: -4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.fill.scale.y = 1.7; H.bars.grow([1, cl(E.back(E.prog(f, W(11, "more") - 6, W(11, "year.") + 4)))]);
            S.actor("you", { x: 4.1, z: 1.6, expr: "grin", prop: "up", look: 0.5 }); S.pop("label", S.a + 4, 70, { x: 4.8, y: 0.35, z: 0.7, w: 0.8, h: 0.3, text: "1963", bg: "#ffffff", col: INK, hold: true });
            S.pop("label", W(11, "next") - 3, 40, { x: 6.2, y: 3.4, z: 0.7, w: 1.0, h: 0.34, text: "1964 ↑", bg: GREEN, col: "#ffffff", hold: true }); } },
        // 23 · Within three years,: whip back to the dial — the calendar flips 1964 → 1966
        { set: "dial", word: [12, "Within"], lead: 3, trans: "whip", dir: 1, light: DIAL, cam: CAM.fit([2.2, 1.8, 0.8], { w: 3.6, a0: 12, a1: 6, elev: 4, push: 0.12 }),
          act: (S, u, f) => { needleTo(35 + 10 * E.ss(u)); H.cal.p.visible = true; const ys = ["1964", "1965", "1966"]; H.cal.draw({ y: ys[Math.min(2, Math.floor(E.prog(f, S.a + 4, W(12, "years,") + 2) * 2.99))] });
            S.actor("you", { x: 3.0, z: 1.8, expr: "smile", look: -0.6 }); } },
        // 24 · …the shares beat their old price.: the needle swings back up past the red OLD $62 mark — burst
        { set: "dial", word: [12, "the"], lead: 3, light: DIAL, cam: CAM.fit([0, 3.3, 0], { w: 4.8, a0: -6, a1: 2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const t = W(12, "beat"); needleTo(45 + 21 * E.back(E.prog(f, S.a, t + 8))); S.kick(t + 6, 0.18); S.actor("you", { x: 2.4, z: 1.6, expr: f > t ? "laugh" : "smile", prop: f > t ? "up" : "point", look: -0.6 });
            S.pop("impact", t + 6, 32, { x: -0.2, y: 5.8, z: 0.6, w: 2.6, h: 0.7, text: "ABOVE $62!" }); S.pop("confetti", t + 8, 34, { x: 0, y: 5.0, z: 0.6, w: 4.0, h: 2.0 }); } },
        // 25 · The tanks were full of water.: whip to the tank farm at night — the hatch flips open and a water geyser shoots up
        { set: "tanks", word: [13, "The"], lead: 3, trans: "whip", dir: -1, light: "night", cam: CAM.fit([0, 8.0, -3.2], { w: 6.4, a0: -12, a1: -6, e0: 6, e1: 10, push: 0.08 }),
          act: (S, u, f) => { const t = W(13, "water."); H.hatch.rotation.x = -1.6 * E.back(E.prog(f, t - 8, t)); H.hatch.position.y = 9.3 + 0.8 * E.ss(E.prog(f, t - 8, t));
            H.geyser.visible = f >= t - 4; H.geyser.scale.set(1, 0.1 + 3.4 * E.back(E.prog(f, t - 4, t + 8)), 1); S.kick(t, 0.15); S.pop("puff", t, 20, { x: -0.4, y: 12.4, z: -3.8, w: 2.4, h: 1.0 }); } },
        // 26 · The business never was.: you at the tank, dry, holding a cheque — on "was." the tank bursts: SPLOOSH!
        { set: "tanks", word: [13, "The", 1], lead: 3, light: "night", cam: CAM.fit([0.2, 1.6, 0.0], { w: 4.2, a0: 14, a1: 8, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.geyser.visible = true; H.geyser.scale.set(1, 3.4, 1); H.jet.visible = f >= tWas - 1; H.jet.scale.set(1, 1, 0.1 + 6 * E.back(E.prog(f, tWas - 1, tWas + 8)));
            S.kick(tWas, 0.4); S.actor("you", { x: 1.5, z: 0.6, expr: f >= tWas ? "laugh" : "smile", prop: "hold", look: -0.4 });
            S.pop("impact", tWas, 34, { x: -0.3, y: 3.2, z: 0.6, w: 2.2, h: 0.8, text: "SPLOOSH!" }); S.pop("puff", tWas + 1, 22, { x: -1.4, y: 0.6, z: 1.6, w: 3.0, h: 1.0 }); S.pop("sparks", tWas + 2, 18, { x: -1.5, y: 1.6, z: 2.4, w: 2.0, h: 1.2, col: "#bfe6ff" }); } },
        // 27 · Follow for another true market story tomorrow.: calm dusk at the tank farm — you face the camera, pointing up at the card
        { set: "tanks", word: [14, "Follow"], lead: 2, steady: true, light: "dusk", cam: CAM.fit([1.0, 2.25, 3.6], { w: 2.4, a0: 4, a1: 2, elev: 2, push: 0.03 }),
          act: (S, u, f) => { valve(f); S.actor("you", { x: 1.0, z: 3.6, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
