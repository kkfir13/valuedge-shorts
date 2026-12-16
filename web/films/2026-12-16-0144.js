// "The Bond From Nowhere" — the Poyais loan, London 1822.
// Documented (Clavel, Penn economic-history paper on MacGregor; History Today; History.com; Undiscovered Scotland; Wigglesworth
// excerpt on CrimeReads; Global Financial Data; STV; AM Digital): October 1822, a £200,000 6% loan for the "State of Poyais"
// was sold in London at about 80 per £100 bond; Gregor MacGregor, a Scottish soldier of the South American wars, styled himself
// Cazique (prince) of Poyais; a printed guidebook, a promised capital and Poyais dollars; about 250 settlers sailed on the
// first two ships and found jungle; about two-thirds died; in 1825 a second Poyais loan of £300,000.
// Invented for illustration: "you" (a London bond buyer), Mr. Pim the clerk, the settlers' faces, the travel agency, every sign
// and prop.
// Worlds: a candle-lit City counting house of 1822 (counter, price board, wall map); MacGregor's crimson reception hall with a
// gilded throne and POYAIS banners; a misty London quay with the emigrant ship; a rain-dark jungle with a CAPITAL CITY signpost
// pointing at trees; a bright modern travel agency (analogy); an ochre stage with a giant bond, a checklist and a painted POYAIS
// scenery flat (mechanism, push-through; the flat falls flat on the last word).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#c23a32", GREEN = "#2f7a4a", CRIMSON = "#7a1f2e", NAVY = "#24345a", OCHRE = "#d9a441";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;

  // ---- painters ----
  const mapPaint = (c, w, h, q) => { c.fillStyle = "#e8dcb8"; c.fillRect(0, 0, w, h); c.strokeStyle = "#7a5a3a"; c.lineWidth = 20; c.strokeRect(10, 10, w - 20, h - 20);
    c.fillStyle = "#9ec6d8"; c.fillRect(20, 20, w - 40, h - 40); c.fillStyle = "#b8c890"; c.beginPath(); c.moveTo(w * 0.05, h * 0.2); c.bezierCurveTo(w * 0.4, h * 0.1, w * 0.6, h * 0.35, w * 0.95, h * 0.3);
    c.lineTo(w * 0.95, h * 0.95); c.lineTo(w * 0.05, h * 0.95); c.fill(); ctr(c); c.fillStyle = "#5a3a24"; c.font = font(h, 0.08, true); c.fillText("MOSQUITO SHORE", w * 0.5, h * 0.12);
    if (q.gone) { c.strokeStyle = RED; c.lineWidth = 14; c.setLineDash([30, 20]); c.strokeRect(w * 0.25, h * 0.42, w * 0.5, h * 0.36); c.setLineDash([]); c.fillStyle = RED; c.font = font(h, 0.28); c.fillText("?", w * 0.5, h * 0.62); }
    else { c.fillStyle = "#d8a84a"; c.fillRect(w * 0.25, h * 0.42, w * 0.5, h * 0.36); c.strokeStyle = "#7a4a2a"; c.lineWidth = 10; c.strokeRect(w * 0.25, h * 0.42, w * 0.5, h * 0.36);
      c.fillStyle = CRIMSON; c.font = font(h, 0.11, true); c.fillText("POYAIS", w * 0.5, h * 0.6); } };
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#1f2a24"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#e8e2c8"; c.font = font(h, 0.13, true); c.fillText("NEW LOANS · 1822", w / 2, h * 0.14);
    const rows = [["COLOMBIA", "6%"], ["CHILE", "6%"], ["POYAIS", q.six ? "6%" : ""]]; rows.forEach(([n, r], i) => { const y = h * (0.36 + i * 0.22);
      c.fillStyle = i === 2 ? GOLD : "#e8e2c8"; c.textAlign = "left"; c.font = font(h, 0.12, true); c.fillText(n, w * 0.08, y); c.textAlign = "right"; c.fillText(r, w * 0.92, y); }); };
  const bondPaint = (c, w, h, q) => { c.fillStyle = "#f4ecd2"; c.fillRect(0, 0, w, h); c.strokeStyle = q.edge ?? "#8a5a2a"; c.lineWidth = 34; c.strokeRect(17, 17, w - 34, h - 34);
    c.lineWidth = 6; c.strokeRect(52, 52, w - 104, h - 104); ctr(c); c.fillStyle = CRIMSON; c.font = font(h, 0.11, true); c.fillText("STATE OF POYAIS", w / 2, h * 0.2);
    c.fillStyle = INK; c.font = font(h, 0.08, true); c.fillText(q.sub ?? "SIX PER CENT BOND", w / 2, h * 0.36); c.fillStyle = "#3a2a1a"; c.font = font(h, 0.26, true); c.fillText(q.big ?? "£100", w / 2, h * 0.62);
    c.fillStyle = "#c8a04a"; c.beginPath(); c.arc(w * 0.82, h * 0.8, h * 0.09, 0, 7); c.fill(); };
  const tagPaint = (c, w, h, q) => { c.fillStyle = q.bg ?? GOLD; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = font(h, 0.22); c.fillText(q.t1 ?? "", w / 2, h * 0.32); c.font = font(h, 0.42); c.fillText(q.t2 ?? "", w / 2, h * 0.7); };
  const bookPaint = (c, w, h, q) => { c.fillStyle = "#f6efdc"; c.fillRect(0, 0, w, h); c.fillStyle = "#c8b890"; c.fillRect(w / 2 - 6, 0, 12, h); ctr(c);
    c.fillStyle = INK; c.font = font(h, 0.06, true); c.fillText("SKETCH OF THE", w * 0.25, h * 0.12); c.fillText("MOSQUITO SHORE", w * 0.25, h * 0.2); c.font = font(h, 0.045, true); c.fillText("& THE TERRITORY", w * 0.25, h * 0.3); c.fillText("OF POYAIS", w * 0.25, h * 0.36);
    c.fillStyle = "#6a8a4a"; for (let i = 0; i < 5; i++) c.fillRect(w * 0.08, h * (0.48 + i * 0.09), w * 0.34 * (0.6 + 0.4 * ((i * 37) % 10) / 10), h * 0.025);
    // right page: the capital city engraving
    c.fillStyle = "#e8dcbc"; c.fillRect(w * 0.55, h * 0.12, w * 0.4, h * 0.6); c.fillStyle = "#8a6a4a"; for (let i = 0; i < 5; i++) { const x = w * (0.58 + i * 0.075), bh = h * (0.18 + ((i * 3) % 4) * 0.06); c.fillRect(x, h * 0.62 - bh, w * 0.06, bh); }
    c.beginPath(); c.arc(w * 0.75, h * 0.36, w * 0.07, Math.PI, 0); c.fill(); c.fillRect(w * 0.73, h * 0.2, w * 0.04, h * 0.1);
    c.fillStyle = q.hi ? RED : INK; c.font = font(h, 0.07, true); c.fillText("THE CAPITAL", w * 0.75, h * 0.82); };
  const notePaint = (c, w, h) => { c.fillStyle = "#cfe0f0"; c.fillRect(0, 0, w, h); c.strokeStyle = NAVY; c.lineWidth = 26; c.strokeRect(13, 13, w - 26, h - 26); ctr(c);
    c.fillStyle = NAVY; c.font = font(h, 0.16, true); c.fillText("BANK OF POYAIS", w / 2, h * 0.28); c.font = font(h, 0.36, true); c.fillText("1 DOLLAR", w / 2, h * 0.66);
    c.beginPath(); c.arc(w * 0.1, h * 0.5, h * 0.12, 0, 7); c.fill(); c.beginPath(); c.arc(w * 0.9, h * 0.5, h * 0.12, 0, 7); c.fill(); };
  const brochPaint = (c, w, h, q) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#5ac8f0"); g.addColorStop(1, "#ffe2a8"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = "#fbf6ea"; c.fillRect(w * 0.2, h * 0.3, w * 0.6, h * 0.36); c.fillStyle = "#e8a85a"; c.fillRect(w * 0.16, h * 0.25, w * 0.68, h * 0.07);
    c.fillStyle = "#7ac8e8"; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) c.fillRect(w * (0.25 + i * 0.14), h * (0.36 + j * 0.13), w * 0.08, h * 0.08);
    c.fillStyle = "#3ab0d8"; c.fillRect(w * 0.1, h * 0.7, w * 0.8, h * 0.08); ctr(c); c.fillStyle = "#ffffff"; c.font = font(h, 0.09); c.fillText("PARADISE HOTEL", w / 2, h * 0.12);
    c.fillStyle = GOLD; c.font = font(h, 0.08); c.fillText("★★★★★", w / 2, h * 0.21);
    if (q.price) { c.fillStyle = RED; c.fillRect(w * 0.55, h * 0.8, w * 0.4, h * 0.15); c.fillStyle = "#ffffff"; c.font = font(h, 0.07); c.fillText("FAIR PRICE", w * 0.75, h * 0.875); } };
  const checkPaint = (c, w, h, q) => { c.fillStyle = "#fbf7ea"; c.fillRect(0, 0, w, h); c.fillStyle = NAVY; c.fillRect(0, 0, w, h * 0.17); ctr(c); c.fillStyle = CREAM; c.font = font(h, 0.09); c.fillText("BOND BUYER'S CHECKS", w / 2, h * 0.085);
    const rows = [["PRICE", q.a], ["INTEREST", q.b], ["PAPERWORK", q.c], ["THE LAND", q.d]];
    rows.forEach(([n, v], i) => { const y = h * (0.3 + i * 0.19); c.textAlign = "left"; c.fillStyle = INK; c.font = font(h, 0.085, true); c.fillText(n, w * 0.08, y);
      c.strokeStyle = "#5a5a66"; c.lineWidth = 8; c.strokeRect(w * 0.74, y - h * 0.065, h * 0.13, h * 0.13); c.textAlign = "center";
      if (v === 1) { c.fillStyle = GREEN; c.font = font(h, 0.13); c.fillText("✓", w * 0.74 + h * 0.065, y + 4); } if (v === 2) { c.fillStyle = RED; c.font = font(h, 0.13); c.fillText("?", w * 0.74 + h * 0.065, y + 4); } }); };
  const posterPaint = (c, w, h, q) => { c.fillStyle = "#f4e6c8"; c.fillRect(0, 0, w, h); c.strokeStyle = CRIMSON; c.lineWidth = 24; c.strokeRect(12, 12, w - 24, h - 24); ctr(c);
    c.fillStyle = CRIMSON; c.font = font(h, 0.09, true); c.fillText("POYAIS LOAN", w / 2, h * 0.2); c.fillStyle = INK; c.font = font(h, 0.06, true); c.fillText(q.yr ?? "1825", w / 2, h * 0.32);
    if (q.two) { c.fillStyle = RED; c.font = font(h, 0.2); c.fillText("No. 2", w / 2, h * 0.52); } c.fillStyle = "#3a2a1a"; c.font = font(h, 0.11, true); c.fillText("£300,000", w / 2, h * 0.76); };
  const flatPaint = (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#8ac8e8"); g.addColorStop(1, "#f8e0b0"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = "#e8d8b0"; for (let i = 0; i < 7; i++) { const x = w * (0.06 + i * 0.13), bh = h * (0.2 + ((i * 5) % 7) * 0.04); c.fillRect(x, h * 0.72 - bh, w * 0.1, bh); }
    c.fillStyle = "#d8c098"; c.beginPath(); c.arc(w * 0.5, h * 0.42, w * 0.09, Math.PI, 0); c.fill(); c.fillStyle = "#5a9a4a"; c.fillRect(0, h * 0.72, w, h * 0.28);
    ctr(c); c.fillStyle = CRIMSON; c.font = font(h, 0.12, true); c.fillText("POYAIS", w / 2, h * 0.86); };

  return {
    cast: {
      you: { jacket: "#2f6a4a", pants: "#d8c8a0", boots: "#2a1a14", hat: "tophat", skin: "#f2c8a4", buttons: GOLD },
      youNow: { jacket: "#3a7ab8", pants: "#3a3a4a", boots: "#f4f4ee", hat: "hair", hair: "#6a4428", skin: "#f2c8a4" },
      pim: { jacket: "#5a4a3a", pants: "#3a3030", boots: "#1a1414", hat: "hair", hair: "#9a9a94", skin: "#eab896", buttons: "#c9a44a" },
      greg: { jacket: "#b82a2a", pants: "#f4efe2", boots: "#1a1414", hat: "shako", pom: GOLD, skin: "#f0c09a", moustache: "#c86a3a", buttons: GOLD, pins: GOLD },
      setA: { jacket: "#7a6a9a", dress: "#7a6a9a", pants: "#7a6a9a", boots: "#3a2418", hat: "bonnet", skin: "#f2c8a4" },
      setB: { jacket: "#8a5a34", pants: "#5a5a4a", boots: "#3a2418", hat: "cap", cap: "#4a5a3a", capColor: "#4a5a3a", skin: "#e8b48a", moustache: "#7a4a2a" },
      agent: { jacket: "#f2a03a", pants: "#2a2d36", boots: "#1a1a20", hat: "hair", hair: "#2a1a14", skin: "#c88a5a" },
    },
    sets: {
      // 1822 City counting house: counter, price board, wall map, chest for the loan
      bank: (B) => {
        B.set.room({ style: "office", wall: "panel:#6a4a30", floor: "floor:#7a5232", w: 10, d: 8, h: 4.2, windows: [3.2], door: false });
        B.prop.counter({ x: 0.6, z: -1.6, w: 4.6, h: 1.05, col: "westwood:#6a3e24", top: "#2a1a10" });
        H.map = live(B, 2.0, 1.4, -3.0, 2.3, -3.9, mapPaint, { frame: "#5a3a24" });
        H.board = live(B, 2.2, 1.4, 1.4, 2.7, -3.9, boardPaint, { frame: "#3a2418" });
        H.bag = B.prop.moneyBag({ x: 0, y: 1.05, z: -1.6, size: 0.6 }); H.bagTag = B.dyn(B.plate(0.7, 0.24, B.textTex("£200,000", GOLD, INK, 600, 200), 0, 0, 0, { d: 0.02 }));
        H.chest = B.dyn(B.grp(2.5, 1.05, -1.6, 0, 1)); B.box(0.9, 0.55, 0.6, "planks:#7a4a2a", 0, 0, 0, { in: H.chest }); B.box(0.95, 0.08, 0.65, "metal:#c9a44a", 0, 0.55, 0, { in: H.chest });
        B.plate(0.7, 0.2, B.textTex("POYAIS", CRIMSON, CREAM, 600, 170), 0, 0.3, 0.31, { in: H.chest, d: 0.01 });
        H.bond = live(B, 0.9, 0.62, 0, 0, 0, bondPaint, { frame: "#8a5a2a" }); H.tag = live(B, 0.5, 0.34, 0, 0, 0, tagPaint, { frame: INK });
        H.book = live(B, 1.1, 0.7, 0, 0, 0, bookPaint, { frame: "#5a3a24" });
        for (let i = 0; i < 3; i++) B.prop.lamp({ kind: "hang", x: -3 + i * 3, y: 4.2, z: -1.0, col: "#ffe0a0", cord: 0.6, intensity: 2.6 });
        B.box(0.12, 0.25, 0.12, "#f4efe2", -1.3, 1.05, -1.5); B.ball(0.05, new B.THREE.MeshBasicMaterial({ color: "#ffd060" }), -1.3, 1.33, -1.5, { cast: false });
        B.prop.shelf?.({ x: 4.3, z: -3.6 }); B.lamp(0, 3.4, 2, "#ffe6c0", 0.7, 14);
      },
      // MacGregor's crimson reception hall: gilded throne, banners, red carpet
      hall: (B) => {
        B.set.room({ style: "bank", wall: "wallpaper:#7a1f2e", floor: "marble", w: 10, d: 8, h: 4.6, door: false });
        B.prop.rug({ x: 0, z: 0, w: 2.0, d: 9, col: "#a8202a" });
        const th = B.grp(0, 0, -3.1, 0, 1); B.box(1.5, 0.5, 1.0, "#c9a44a", 0, 0, 0, { in: th }); B.box(1.5, 2.6, 0.25, "#c9a44a", 0, 0, -0.45, { in: th }); B.box(1.2, 2.2, 0.06, "#a8202a", 0, 0.4, -0.3, { in: th });
        B.ball(0.22, "#e8c04a", 0, 2.75, -0.45, { in: th }); for (const sx of [-0.7, 0.7]) B.box(0.15, 1.0, 1.0, "#c9a44a", sx, 0.4, 0, { in: th });
        for (const sx of [-1, 1]) { B.box(0.08, 3.6, 0.08, "#c9a44a", sx * 2.6, 0, -3.7); B.plate(1.1, 2.0, B.textTex("POYAIS", "#f4efe2", CRIMSON, 300, 560), sx * 2.6 + sx * 0.6, 2.4, -3.68, { d: 0.02, edge: GOLD }); }
        H.notes = []; for (let i = 0; i < 5; i++) H.notes.push(live(B, 0.56, 0.28, 0, -5, 0, notePaint, { frame: NAVY }));
        H.poster = live(B, 1.2, 1.6, 2.2, 1.0, -1.0, posterPaint, { frame: CRIMSON }); H.easel = B.dyn(B.grp(2.2, 0, -1.05, 0, 1)); for (const sx of [-0.4, 0.4]) B.box(0.06, 1.1, 0.06, "#5a3a24", sx, 0, 0, { in: H.easel });
        H.cloth = B.dyn(B.box(1.3, 1.7, 0.04, "#3a2a4a", 2.2, 0.95, -0.95));
        for (let i = 0; i < 2; i++) B.prop.lamp({ kind: "hang", x: -1.8 + i * 3.6, y: 4.6, z: -1.2, col: "#ffd890", cord: 0.8, intensity: 3 });
        B.lamp(0, 3.6, 2, "#ffd8b0", 0.8, 16);
      },
      // misty London quay: dock, the emigrant ship, crates and trunks
      quay: (B) => {
        const r = B.set.harbor({ shipX: -5.5, shipCol: "#5a3424", crates: ["SEEDS", "TOOLS", "POYAIS", "TRUNK"] });
        B.facade({ style: "brick", w: 8, x: 8, z: -6, ry: -0.5, seed: 5 }); B.prop.barrel({ x: 1.2, z: 3.4, y: 0.7 }); B.prop.lampPost?.({ x: 1.3, z: 0.2, y: 0.7 });
        B.prop.sign({ x: -1.2, z: 0.5, y: 0.7, text: "TO POYAIS", bg: CRIMSON, fg: CREAM, w: 1.6, h: 0.45, post: true });
      },
      // rain-dark jungle: dense trees, palms, a CAPITAL CITY signpost pointing into the trees
      jungle: (B) => {
        B.set.landscape({ kind: "forest", count: 70, clear: 6, seed: 23, mountains: false });
        for (let i = 0; i < 14; i++) { const a = i * 0.9, r = 5 + (i % 4) * 1.3; B.prop.tree({ x: Math.cos(a) * r, z: Math.sin(a) * r - 4, kind: "palm", ry: i }); }
        for (let i = 0; i < 18; i++) B.prop.bush({ x: (E.hash(i) - 0.5) * 12, z: -2 - E.hash(i + 5) * 6 });
        for (let i = 0; i < 6; i++) { const l = B.plate(0.9, 1.8, "leaves:#3a7a3a", -3 + i * 1.3, 0.8, -1.8 - (i % 2), { d: 0.02 }); l.rotation.z = (i % 2 ? 0.4 : -0.4); }
        H.post = B.prop.sign({ x: 1.6, z: -0.4, text: "CAPITAL CITY →", bg: "#e8dcb8", fg: "#5a3a24", w: 1.6, h: 0.42, post: true });
        H.hat = B.dyn(B.grp(-0.6, 0, 0.4, 0, 1)); B.box(0.06, 1.2, 0.06, "#5a3a24", 0, 0, 0, { in: H.hat }); B.cyl(0.24, 0.24, 0.03, "#4a5a3a", 0, 1.2, 0, { in: H.hat, seg: 18 }); B.cyl(0.15, 0.15, 0.14, "#4a5a3a", 0, 1.22, 0, { in: H.hat, seg: 18 });
        H.shovel = B.dyn(B.grp(-0.2, 0, 0.6, 0, 1)); B.box(0.04, 1.0, 0.04, "#7a5a3a", 0, 0.2, 0, { in: H.shovel }).rotation.z = 0.35; B.box(0.22, 0.28, 0.03, "metal:#8a8e96", -0.15, 0.1, 0, { in: H.shovel });
        H.gbook = live(B, 0.6, 0.38, 0, -5, 0, bookPaint, { frame: "#5a3a24" });
        B.lamp(0, 4, 3, "#d8f0d8", 0.4, 14);
      },
      // modern travel agency (analogy): desk, brochure stand, a big hotel brochure
      agency: (B) => {
        B.set.room({ style: "modern", wall: "plaster:#bfe3f0", floor: "tiles:#f4f0e6:#d8e8f0", w: 9, d: 7, h: 3.6, door: false });
        B.prop.desk({ x: 0, z: -1.2, w: 2.4, col: "#f4f4ee" }); B.box(0.6, 0.4, 0.05, "#2a2d36", 0.6, 0.78, -1.45);
        H.broch = live(B, 1.2, 1.6, 0, 0, 0, brochPaint, { frame: "#f4f4ee" });
        B.plate(3.2, 0.5, B.textTex("SUNNY TRAVEL", "#f2a03a", "#ffffff", 1200, 190), 0, 3.0, -3.45, { d: 0.03 });
        for (let i = 0; i < 3; i++) B.plate(0.8, 1.1, B.textTex(["BEACH", "SKI", "CITY"][i], ["#5ac8f0", "#e8f0ff", "#f2c14e"][i], INK, 300, 400), -3.2 + i * 1.0, 1.8, -3.45, { d: 0.02 });
        H.stamp = B.dyn(B.grp(0, 0, 0, 0, 1)); B.cyl(0.08, 0.08, 0.2, "#5a3a24", 0, 0.12, 0, { in: H.stamp }); B.box(0.24, 0.1, 0.16, RED, 0, 0, 0, { in: H.stamp });
        B.lamp(0, 3.2, 2, "#ffffff", 0.9, 14);
      },
      // ochre stage (mechanism): giant bond on a pedestal, checklist board, a painted POYAIS scenery flat
      stage: (B) => {
        B.set.stage({ floor: "#f4e8cc", back: OCHRE });
        B.prop.pedestal({ x: -1.6, z: -0.6, r: 0.8, h: 0.6 }); H.gbond = live(B, 1.6, 1.1, -1.6, 1.25, -0.6, bondPaint, { frame: "#8a5a2a" });
        H.check = live(B, 1.7, 1.6, 1.7, 1.6, -0.8, checkPaint, { frame: "#3a3a42" }); B.box(0.08, 0.9, 0.08, "#5a3a24", 1.7, 0, -0.85);
        H.flat = B.dyn(B.grp(0, 0, -3.2, 0, 1)); B.plate(6.0, 3.6, (() => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 614; flatPaint(cv.getContext("2d"), 1024, 614);
          const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; })(), 0, 1.8, 0, { in: H.flat, d: 0.06, edge: "#8a6a4a" });
        for (const sx of [-2.6, 2.6]) B.box(0.1, 3.2, 0.1, "#8a6a4a", sx, 0, -0.15, { in: H.flat });
        H.big = B.prop.moneyBag({ x: 0, y: 0, z: 0.4, size: 1.6 }); H.bigTag = B.dyn(B.plate(1.0, 0.32, B.textTex("£300,000", GOLD, INK, 600, 190), 0, 0, 0, { d: 0.02 }));
        H.toyShip = B.prop.ship({ x: 3.3, z: 0.6, s: 0.15 });
        B.lamp(0, 5, 3, "#fff6e0", 1.0, 16);
      },
    },
    shots: (() => {
      const tLent = W(0, "lent"), tThousand0 = W(0, "thousand"), tPounds0 = W(0, "pounds"), tCountry0 = W(0, "country"), tExist0 = W(0, "exist."),
        tCity1 = W(1, "City."), tBond1 = W(1, "bond"),
        tScottish = W(2, "Scottish"), tPrince = W(2, "prince"), tPoyais2 = W(2, "Poyais."),
        tSix = W(3, "six"), tHundred3 = W(3, "hundred-pound"), tCosts = W(3, "costs"), tEighty = W(3, "eighty."),
        tGuide = W(4, "guidebook,"), tCapital4 = W(4, "capital"), tEven = W(4, "even"), tNotes = W(4, "banknotes."),
        tSo5 = W(5, "So"), tBuy = W(5, "buy."),
        tThen6 = W(6, "Then"), tSettlers = W(6, "settlers"), tOut = W(6, "out."),
        tThey = W(7, "They"), tNo7 = W(7, "no"), tPoyais7 = W(7, "Poyais."), tJust = W(7, "Just"), tJungle = W(7, "jungle."),
        tMost = W(8, "Most"), tHome = W(8, "home."),
        tSo9 = W(9, "So"), tCareful = W(9, "careful"), tMiss = W(9, "miss"), tIt9 = W(9, "it?"),
        tYou10 = W(10, "You"), tHotel = W(10, "hotel"), tBroch = W(10, "brochure."),
        tPictures = W(11, "pictures"), tPerfect = W(11, "perfect,"), tPrice11 = W(11, "price"), tFair = W(11, "fair,"), tNobody11 = W(11, "nobody"), tChecks = W(11, "checks."),
        tBond12 = W(12, "Bond"), tPrice12 = W(12, "price"), tPaper = W(12, "paperwork."), tNobody12 = W(12, "Nobody"), tSailed = W(12, "sailed"), tLand = W(12, "land."),
        tThen13 = W(13, "Then,"), tTwentyFive = W(13, "twenty-five,"), tSecond = W(13, "second"), tLoan = W(13, "loan."),
        tThree = W(14, "Three"), tPounds14 = W(14, "pounds,"), tCountry14 = W(14, "country"), tStill = W(14, "still"), tExist14 = W(14, "exist."),
        tFollow = W(15, "Follow");

      // ---- helpers ----
      const hide = (o) => { o.p.visible = false; };
      const bank = (f, o = {}) => { H.map.draw({ gone: !!o.gone }); H.board.draw({ six: !!o.six });
        if (o.bag) { H.bag.visible = true; H.bag.position.set(o.bag[0], 1.05, -1.6); H.bag.rotation.z = o.bag[1] ?? 0; H.bagTag.visible = true; H.bagTag.position.set(o.bag[0], 1.25, -1.2); }
        else { H.bag.visible = false; H.bagTag.visible = false; }
        H.chest.scale.setScalar(o.chest ?? 1); H.chest.visible = (o.chest ?? 1) > 0.02;
        if (o.bond) { H.bond.p.visible = true; H.bond.p.position.set(...o.bond); H.bond.p.rotation.set(-1.35, 0, 0.04); H.bond.draw({}); } else hide(H.bond);
        if (o.tag) { H.tag.p.visible = true; H.tag.p.position.set(...o.tag.pos); H.tag.p.rotation.set(-1.3, 0, -0.12); H.tag.draw(o.tag.q); } else hide(H.tag);
        if (o.book) { H.book.p.visible = true; H.book.p.position.set(...o.book); H.book.p.rotation.set(-1.2, 0, 0); H.book.draw({ hi: !!o.bookHi }); } else hide(H.book); };
      const hall = (f, o = {}) => { H.notes.forEach((n, i) => { if (o.notes === undefined) { n.p.visible = false; return; } const k = (o.notes * 1.2 + i / 5) % 1;
          n.p.visible = true; n.p.position.set(-0.4 + (i - 2) * 0.35 + 0.2 * Math.sin(f * 0.05 + i), 2.6 - 2.2 * k, -0.6 + 0.3 * Math.cos(i)); n.p.rotation.set(0.4 * Math.sin(f * 0.1 + i), f * 0.05 + i, 0.5 * Math.sin(f * 0.08 + i)); });
        const show = !!o.poster; H.poster.p.visible = show; H.easel.visible = show; H.cloth.visible = show && (o.cloth ?? 0) < 1;
        if (show) { H.poster.draw({ two: !!o.two }); H.cloth.position.y = 0.95 + 2.2 * (o.cloth ?? 0); } };
      const jungle = (f, o = {}) => { H.hat.visible = !!o.hat; H.shovel.visible = !!o.hat; if (o.gbook) { H.gbook.p.visible = true; H.gbook.p.position.set(...o.gbook); H.gbook.p.rotation.set(-0.3, 0.2, 0); H.gbook.draw({ hi: true }); } else hide(H.gbook); };
      const agency = (f, o = {}) => { H.broch.p.visible = true; H.broch.p.position.set(...(o.broch ?? [-0.3, 1.25, -0.9])); H.broch.p.rotation.set(o.flat ? -1.2 : -0.15, 0, 0.03); H.broch.draw({ price: !!o.price });
        H.stamp.visible = o.stamp !== undefined; if (o.stamp !== undefined) H.stamp.position.set(0.35, 0.79 + 0.35 * (1 - o.stamp), -1.0); };
      const stage = (f, o = {}) => { H.gbond.draw({}); H.check.draw(o.chk ?? {}); H.flat.rotation.x = -(o.fall ?? 0) * Math.PI / 2;
        H.big.visible = o.big !== undefined; H.bigTag.visible = o.big !== undefined; if (o.big !== undefined) { H.big.position.set(0, o.big, 0.4); H.bigTag.position.set(0, o.big + 0.9, 1.25); } };

      return [
        // 0 · frame 0: a fat money bag slides along the counting-house counter, the camera rides with it
        { set: "bank", f: 0, light: "interior", cam: CAM.keys([[0, { p: [-2.2, 1.9, 2.4], t: [-0.8, 1.45, -1.8], fov: 44 }], [1, { p: [0.6, 2.0, 2.6], t: [1.2, 1.45, -1.8], fov: 44 }]]),
          act: (S, u, f) => { const k = E.easeOut(E.prog(f, 0, tThousand0 + 6)); bank(f, { bag: [E.lerp(-1.8, 1.4, k), 0.06 * Math.sin(f * 0.4) * (1 - k)] });
            S.fx("speed", { x: E.lerp(-2.4, 0.9, k), y: 1.4, z: -1.5, w: 1.0, h: 0.5 }); S.sfx("whoosh", 1);
            S.pop("label", tLent - 2, 60, { x: -0.2, y: 2.4, z: -1.3, w: 1.3, h: 0.36, text: "LONDON 1822", bg: NAVY, col: CREAM, hold: true }); } },
        // 1 · two hundred thousand pounds: insert, the bag thumps into the POYAIS chest
        { set: "bank", word: [0, "thousand"], lead: 2, light: "interior", coc: 10, cam: CAM.fit([2.2, 1.45, -1.6], { w: 2.2, a0: -14, a1: -6, elev: 6, push: 0.12 }),
          act: (S, u, f) => { const k = E.easeIn(E.prog(f, tThousand0, tPounds0 + 6)); bank(f, { bag: [E.lerp(1.4, 2.5, k), 0] }); if (f > tPounds0 + 6) { H.bag.visible = false; H.bagTag.visible = false; }
            S.kick(tPounds0 + 6, 0.06); S.pop("coin", tPounds0 + 6, 20, { x: 2.5, y: 1.9, z: -1.2, w: 0.3, h: 0.3, rise: 0.5 }); } },
        // 2 · to a country that didn't exist: whip to the wall map, POYAIS turns into a dashed "?"
        { set: "bank", word: [0, "country"], lead: 3, trans: "whip", dir: -1, light: "interior", steady: true, coc: 10, cam: CAM.fit([-3.0, 2.3, -3.9], { w: 2.5, a0: 6, a1: -2, elev: 0, push: 0.1 }),
          act: (S, u, f) => { bank(f, { gone: f >= tExist0 + 4 }); S.pop("puff", tExist0 + 2, 18, { x: -3.0, y: 2.25, z: -3.6, w: 1.2, h: 0.9 });
            S.pop("label", tExist0 + 4, 30, { x: -3.0, y: 1.4, z: -3.6, w: 1.6, h: 0.32, text: "DIDN'T EXIST", bg: RED, col: CREAM, hold: true }); } },
        // 3 · Imagine you're a bond buyer in the City: you in a top hat stride up to the counter
        { set: "bank", word: [1, "Imagine"], trans: "dissolve", light: "interior", cam: CAM.fit([-0.2, 1.55, -0.6], { w: 4.2, a0: 18, a1: 8, elev: 5, push: 0.1 }),
          act: (S, u, f) => { bank(f); const k = E.easeOut(E.prog(f, tBond1 - 30, tCity1)); S.actor("you", { x: E.lerp(-2.6, -1.0, k), z: -0.3, expr: "grin", mode: k < 1 ? "stroll" : "stand", phase: f * 0.05, look: 0.4 });
            S.actor("pim", { x: 1.0, z: -2.5, expr: "smile", look: -0.4 });
            S.pop("label", tBond1 - 2, 40, { x: -1.0, y: 2.55, z: -0.3, w: 1.4, h: 0.34, text: "BOND BUYER", bg: GREEN, col: CREAM, hold: true }); } },
        // 4 · A Scottish soldier: whip to the crimson hall, MacGregor strides down the red carpet
        { set: "hall", word: [2, "A"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0, 1.6, -0.6], { w: 4.4, a0: -6, a1: 4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { hall(f); const k = E.easeOut(E.prog(f, tScottish - 6, tPrince - 4)); S.actor("greg", { x: 0, z: E.lerp(-2.3, -0.6, k), expr: "grin", mode: k < 1 ? "march" : "stand", phase: f * 0.05, look: 0, prop: k >= 1 ? "up" : undefined });
            S.pop("label", tScottish - 2, 34, { x: 0, y: 2.7, z: -0.6, w: 2.0, h: 0.36, text: "GREGOR MACGREGOR", bg: NAVY, col: CREAM, hold: true }); } },
        // 5 · calls himself the prince of Poyais: close, a crown pops over the shako, CAZIQUE banner
        { set: "hall", word: [2, "prince"], lead: 3, light: "interior", coc: 10, cam: CAM.fit([0, 1.75, -0.6], { w: 1.8, a0: 10, a1: 4, elev: 2, push: 0.12 }),
          act: (S, u, f) => { hall(f); S.actor("greg", { x: 0, z: -0.6, expr: "laugh", prop: "up", look: 0 }); S.pop("sparks", tPrince, 18, { x: 0, y: 2.4, z: -0.5, w: 0.8, h: 0.5 });
            S.pop("label", tPrince, 50, { x: 0, y: 1.0, z: -0.3, w: 1.6, h: 0.32, text: "PRINCE OF POYAIS", bg: GOLD, col: CRIMSON, hold: true });
            S.say("Call me Prince!", tPrince - 4, 40, { x: 0.3, y: 2.5, z: -0.4, w: 0.95, h: 0.34, tail: "left" }); } },
        // 6 · His bonds pay six percent: dissolve to the price board, POYAIS 6% lights up beside Colombia and Chile
        { set: "bank", word: [3, "His"], trans: "dissolve", light: "interior", coc: 9, cam: CAM.fit([1.2, 2.3, -3.2], { w: 3.0, a0: -10, a1: -4, elev: 0, push: 0.1 }),
          act: (S, u, f) => { bank(f, { six: f >= tSix }); S.actor("pim", { x: 0.2, z: -2.7, expr: "grin", prop: "point", look: 0.4 }); S.pop("ring", tSix + 2, 18, { x: 2.2, y: 2.25, z: -3.8, w: 0.6, h: 0.4 });
            S.pop("label", tSix, 34, { x: 1.4, y: 3.65, z: -3.7, w: 0.8, h: 0.36, text: "6%", bg: GREEN, col: CREAM, hold: true }); } },
        // 7 · a hundred-pound bond costs just eighty: insert on the bond, a gold tag slaps down £80
        { set: "bank", word: [3, "a", 0], lead: 2, light: "interior", steady: true, coc: 12, cam: CAM.fit([0.45, 1.1, -1.45], { w: 1.5, a0: -4, a1: 3, elev: 50, push: 0.1 }),
          act: (S, u, f) => { const on = f >= tEighty; bank(f, { bond: [0.3, 1.1, -1.5], tag: on ? { pos: [0.72, 1.13, -1.3], q: { t1: "YOU PAY", t2: "£80" } } : undefined });
            S.kick(tEighty, 0.06); S.pop("burst", tEighty, 14, { x: 0.72, y: 1.25, z: -1.2, w: 0.6, h: 0.4 }); } },
        // 8 · There's a guidebook: insert, the guidebook falls open on the counter
        { set: "bank", word: [4, "There's"], trans: "whip", dir: -1, light: "interior", steady: true, coc: 12, cam: CAM.fit([-0.4, 1.2, -1.45], { w: 1.5, a0: 4, a1: -3, elev: 34, push: 0.1 }),
          act: (S, u, f) => { bank(f, { book: [-0.4, 1.12, -1.55], bookHi: f >= tCapital4 }); S.pop("label", tGuide - 2, 30, { x: -0.4, y: 0.95, z: -1.1, w: 0.9, h: 0.2, text: "GUIDEBOOK", bg: NAVY, col: CREAM, hold: true });
            S.pop("ring", tCapital4 + 2, 20, { x: -0.18, y: 1.22, z: -1.45, w: 0.4, h: 0.3 }); } },
        // 9 · even Poyais banknotes: whip to the hall, MacGregor showers banknotes
        { set: "hall", word: [4, "even"], lead: 2, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0, 1.6, -0.6], { w: 2.8, a0: -12, a1: -4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { hall(f, { notes: E.prog(f, tEven, tEven + 60) }); S.actor("greg", { x: 0, z: -0.8, expr: "laugh", prop: "up", look: 0.2 });
            S.pop("label", tNotes - 2, 30, { x: 0, y: 0.7, z: -0.2, w: 1.4, h: 0.3, text: "POYAIS DOLLARS", bg: NAVY, col: CREAM, hold: true }); } },
        // 10 · So you buy: back at the counter, you slap down your money, Pim stamps
        { set: "bank", word: [5, "So"], trans: "whip", dir: -1, light: "interior", cam: CAM.fit([0, 1.5, -1.0], { w: 2.8, a0: 14, a1: 8, elev: 5, push: 0.12 }),
          act: (S, u, f) => { bank(f, { bond: [0.1, 1.1, -1.5] }); S.actor("you", { x: -0.7, z: -0.5, expr: "grin", prop: "hold", look: 0.3 }); S.actor("pim", { x: 0.8, z: -2.5, expr: "laugh", prop: "up", look: -0.3 });
            S.pop("impact", tBuy, 22, { x: 0.1, y: 2.3, z: -1.0, w: 1.0, h: 0.42, text: "SOLD!" }); S.kick(tBuy, 0.05); S.pop("coin", tBuy, 16, { x: -0.3, y: 1.4, z: -1.2, w: 0.2, h: 0.2, rise: 0.4 }); } },
        // 11 · about two hundred and fifty settlers sail out: whip to the misty quay, settlers wave beside the ship
        { set: "quay", word: [6, "Then"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([-0.6, 2.2, 6.4], { w: 4.2, a0: 26, a1: 16, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const w = (f * 0.07) % 1; S.actor("setA", { x: -0.6, y: 0.7, z: 7.0, expr: "smile", prop: "wave", wave: w, look: -0.3 }); S.actor("setB", { x: 0.4, y: 0.7, z: 6.6, expr: "grin", prop: "wave", wave: (w + 0.4) % 1, look: -0.4 });
            S.pop("label", tSettlers - 2, 50, { x: -0.1, y: 3.0, z: 6.8, w: 1.6, h: 0.36, text: "≈250 SETTLERS", bg: GREEN, col: CREAM, hold: true }); S.pop("heart", tOut, 20, { x: -0.6, y: 2.5, z: 7.0, w: 0.3, h: 0.3 }); } },
        // 12 · They find no capital: flash (months later) into the rain-dark jungle, the CAPITAL CITY sign points at trees
        { set: "jungle", word: [7, "They"], trans: "flash", light: "storm", cam: CAM.fit([1.0, 1.5, 0.4], { w: 3.6, a0: -16, a1: -6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { jungle(f, { gbook: [0.3, 1.25, 0.85] }); S.actor("setB", { x: 0.1, z: 0.6, expr: "shock", prop: "paper", look: 0.4 }); S.pop("question", tNo7 + 4, 30, { x: 1.6, y: 3.2, z: -0.3, w: 0.5, h: 0.7 });
            S.pop("label", tPoyais7 - 2, 24, { x: 0.1, y: 2.45, z: 0.6, w: 1.2, h: 0.32, text: "NO POYAIS", bg: RED, col: CREAM, hold: true }); } },
        // 13 · Just jungle: wide crane up over the trees, the two settlers tiny below
        { set: "jungle", word: [7, "Just"], lead: 2, light: "storm", cam: CAM.fit([0.3, 1.8, -0.5], { w: 7.0, a0: 8, a1: -6, e0: 8, e1: 20, push: 0.06 }),
          act: (S, u, f) => { jungle(f); S.actor("setA", { x: -0.4, z: 0.4, expr: "nervous", look: 0.3 }); S.actor("setB", { x: 0.6, z: 0.5, expr: "dazed", prop: "shrug", look: -0.3 });
            S.pop("impact", tJungle, 26, { x: 0.2, y: 3.0, z: 0.4, w: 1.8, h: 0.6, text: "JUNGLE." }); } },
        // 14 · Most never come home: dissolve, the empty clearing in the rain, a hat on a stick and a shovel
        { set: "jungle", word: [8, "Most"], lead: 2, trans: "dissolve", light: K.mixLight(K.light("storm"), K.light("night"), 0.5), steady: true, coc: 10, cam: CAM.fit([-0.4, 1.0, 0.5], { w: 2.4, a0: -6, a1: 2, elev: 3, push: 0.08 }),
          act: (S, u, f) => { jungle(f, { hat: true }); S.fx("smoke", { x: 0.6, y: 1.5, z: -1.0, w: 1.6, h: 1.0 }); } },
        // 15 · So how did London's careful money miss it?: whip to the lamp-lit counting house, you and Pim baffled
        { set: "bank", word: [9, "So"], trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([0, 1.55, -1.0], { w: 3.4, a0: -12, a1: -4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { bank(f, { gone: true }); S.actor("you", { x: -0.9, z: -0.4, expr: "nervous", prop: "chin", look: 0.3 }); S.actor("pim", { x: 0.9, z: -2.5, expr: "shock", prop: "shrug", look: -0.3 });
            S.pop("label", tCareful - 2, 30, { x: -0.5, y: 2.55, z: -0.4, w: 1.6, h: 0.34, text: "CAREFUL MONEY", bg: NAVY, col: CREAM, hold: true }); S.pop("question", tIt9, 26, { x: 0.0, y: 2.7, z: -1.2, w: 0.5, h: 0.7 }); } },
        // 16 · You see, it's like booking a hotel from its brochure: whip to the bright travel agency, you at the desk, agent offers the brochure
        { set: "agency", word: [10, "You"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([0, 1.5, -0.6], { w: 3.6, a0: -12, a1: -4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { agency(f, { broch: [0.0, 1.25, -0.75] }); S.actor("agent", { x: 1.15, z: -2.0, expr: "grin", prop: "point", look: -0.4 }); S.actor("youNow", { x: -1.0, z: -0.1, expr: "smile", look: 0.4 });
            S.say("Paradise!", tHotel - 2, 34, { x: 1.3, y: 2.5, z: -1.8, w: 1.0, h: 0.38, tail: "left" }); } },
        // 17 · The pictures look perfect: insert on the brochure, sparkle
        { set: "agency", word: [11, "The"], lead: 2, light: "office", steady: true, coc: 12, cam: CAM.fit([0, 1.25, -0.75], { w: 1.5, a0: -4, a1: 3, elev: 2, push: 0.1 }),
          act: (S, u, f) => { agency(f, { broch: [0.0, 1.25, -0.75], price: f >= tPrice11 }); S.pop("sparks", tPerfect, 20, { x: 0.0, y: 1.6, z: -0.6, w: 0.9, h: 0.5 }); S.pop("burst", tPrice11 + 4, 14, { x: 0.25, y: 0.75, z: -0.6, w: 0.6, h: 0.3 }); } },
        // 18 · and nobody checks: you stamp BOOKED without looking up
        { set: "agency", word: [11, "and"], lead: 2, light: "office", cam: CAM.fit([0, 1.35, -0.8], { w: 2.6, a0: 14, a1: 8, elev: 10, push: 0.12 }),
          act: (S, u, f) => { const st = E.prog(f, tChecks - 6, tChecks + 2); agency(f, { broch: [-0.3, 0.83, -1.0], flat: true, stamp: E.easeIn(st) }); S.actor("youNow", { x: -0.6, z: -0.2, expr: "smile_closed", prop: "hold", look: -0.6 });
            S.kick(tChecks + 2, 0.05); S.pop("label", tChecks + 2, 30, { x: 0.35, y: 1.25, z: -0.9, w: 0.9, h: 0.26, text: "BOOKED", bg: RED, col: CREAM, hold: true }); } },
        // 19 · Bond buyers checked the price and the paperwork: push-through into the ochre stage, the checklist ticks
        { set: "stage", word: [12, "Bond"], trans: "zoom", light: K.backdrop(OCHRE, { hemi: 1.5 }), cam: CAM.fit([0.2, 1.5, -0.4], { w: 4.6, a0: -8, a1: 2, elev: 5, push: 0.1 }),
          act: (S, u, f) => { stage(f, { chk: { a: f >= tPrice12 ? 1 : 0, b: f >= tPrice12 + 10 ? 1 : 0, c: f >= tPaper ? 1 : 0 } }); S.actor("you", { x: 0.3, z: 0.5, expr: "grin", prop: "point", look: 0.5 });
            for (const t of [tPrice12, tPrice12 + 10, tPaper]) S.pop("sparks", t, 12, { x: 2.15, y: 1.6, z: -0.6, w: 0.4, h: 0.3 }); } },
        // 20 · Nobody sailed to check the land: close, THE LAND gets a red "?", a tiny toy ship sits beached
        { set: "stage", word: [12, "Nobody"], lead: 2, light: K.backdrop(OCHRE, { hemi: 1.5 }), coc: 10, cam: CAM.fit([2.3, 1.4, -0.2], { w: 2.6, a0: 12, a1: 4, elev: 6, push: 0.12 }),
          act: (S, u, f) => { stage(f, { chk: { a: 1, b: 1, c: 1, d: f >= tLand ? 2 : 0 } }); S.actor("you", { x: 2.9, z: 1.3, expr: f > tLand ? "nervous" : "neutral", prop: "shrug", look: 0.3 });
            S.pop("question", tLand + 2, 24, { x: 3.3, y: 1.4, z: 0.7, w: 0.4, h: 0.55 }); } },
        // 21 · Then, in eighteen twenty-five (twist): whip to the darkened hall, MacGregor at a draped easel
        { set: "hall", word: [13, "Then,"], trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([1.1, 1.6, -0.8], { w: 3.6, a0: -12, a1: -4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { hall(f, { poster: true, cloth: E.easeOut(E.prog(f, tSecond - 10, tSecond + 4)) }); S.actor("greg", { x: 0.2, z: -0.6, expr: "grin", prop: "point", look: 0.5 });
            S.pop("label", tTwentyFive - 2, 40, { x: 0.2, y: 2.6, z: -0.6, w: 0.9, h: 0.36, text: "1825", bg: GOLD, col: INK, hold: true }); } },
        // 22 · a second Poyais loan: insert on the poster, "No. 2" stamps on
        { set: "hall", word: [13, "second"], lead: 1, light: "lamp", steady: true, coc: 12, cam: CAM.fit([2.2, 1.8, -1.0], { w: 1.7, a0: -4, a1: 3, elev: 2, push: 0.1 }),
          act: (S, u, f) => { hall(f, { poster: true, cloth: 1, two: f >= tSecond + 6 }); S.kick(tSecond + 6, 0.05); S.pop("burst", tSecond + 6, 14, { x: 2.2, y: 1.85, z: -0.9, w: 0.9, h: 0.5 }); } },
        // 23 · Three hundred thousand pounds (finale): the ochre stage, a giant £300,000 bag drops onto the stage
        { set: "stage", word: [14, "Three"], trans: "whip", dir: 1, light: K.backdrop(OCHRE, { hemi: 1.5 }), cam: CAM.fit([0, 1.6, -0.2], { w: 5.2, a0: 6, a1: -2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const k = E.easeIn(E.prog(f, tThree - 4, tPounds14)); stage(f, { big: E.lerp(4.5, 0, k), chk: { a: 1, b: 1, c: 1, d: 2 } }); S.kick(tPounds14, 0.1);
            S.pop("puff", tPounds14, 20, { x: 0, y: 0.3, z: 0.6, w: 2.0, h: 0.8 }); S.actor("you", { x: 1.1, z: 1.2, expr: f > tPounds14 ? "shock" : "neutral", look: 0.4 }); } },
        // 24 · for the same country that still didn't exist: the painted POYAIS flat falls over backwards with a slam
        { set: "stage", word: [14, "country"], lead: 3, light: K.backdrop(OCHRE, { hemi: 1.5 }), cam: CAM.fit([0.2, 1.8, -0.6], { w: 5.2, a0: -4, a1: 3, elev: 8, push: 0.06 }),
          act: (S, u, f) => { const fl = E.easeIn(E.prog(f, tExist14 - 10, tExist14)); stage(f, { big: 0, fall: fl, chk: { a: 1, b: 1, c: 1, d: 2 } }); const hit = f >= tExist14;
            S.actor("you", { x: 1.1, z: 1.2, expr: hit ? "dazed" : "nervous", prop: hit ? "shrug" : undefined, look: 0.2 });
            S.kick(tExist14, 0.24); S.pop("puff", tExist14, 26, { x: 0, y: 0.4, z: -4.0, w: 6.0, h: 1.4 }); S.pop("impact", tExist14, 30, { x: 0.3, y: 3.1, z: -0.4, w: 2.6, h: 0.9, text: "NO POYAIS!" }); } },
        // 25 · Follow…: calm golden counting house, you low in frame, pleased, pointing up at the card
        { set: "bank", word: [15, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([-0.8, 1.85, -0.2], { w: 2.6, a0: -6, a1: -8, elev: 2, push: 0.03 }),
          act: (S, u, f) => { bank(f); S.actor("you", { x: -0.8, z: 0.0, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
