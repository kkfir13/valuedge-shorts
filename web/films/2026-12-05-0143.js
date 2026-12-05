// "The List Kept Hiring" — the first Dow Jones Industrial Average (May 26, 1896, 40.94, twelve stocks, sum / 12), the
// Distilling and Cattle Feeding Company (Peoria whiskey trust; distillery mash fed to cattle), every original member gone by
// 2018 (GE last, replaced by Walgreens), the Dow past 50,000 in Feb. 2026: the index swaps fading members for rising ones.
// Sources: S&P DJI "The Dow Turns 120" + "130 Years of Stewardship"; Motley Fool (fates of the first 12); Fortune 2018 (GE out);
// Peoria Magazine (Union Stock Yards: mash fed to cattle; trust renamed) + Good Beer Hunting (stillage fed to cattle);
// Washington Times / ABC (Dow 50,000).
// Invented for illustration: Walt (YOU), Jake the farmhand, Coach Mo, the football club, the name-tile board, the NOW HIRING
// window, the HIRED stamp. No real prices are shown on the ledger (only the result 40.94).
// Worlds: a deep-teal "board" stage with a giant twelve-tile list (metaphor); an 1896 New York newsroom with a chalkboard;
// a Peoria distillery yard with a copper still, barrels and cows at a mash trough; a night city plaza with a giant ticker
// screen; a football pitch with a grandstand (analogy).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#e0403a", TEAL = "#1f5a5a", PAPER = "#f6ecd0", CREAM = "#f4efe2", CLUB = "#c0353a";
  const NAMES = ["AMERICAN COTTON OIL", "AMERICAN SUGAR", "AMERICAN TOBACCO", "CHICAGO GAS", "DISTILLING &\nCATTLE FEEDING", "GENERAL ELECTRIC",
    "LACLEDE GAS", "NATIONAL LEAD", "NORTH AMERICAN", "TENNESSEE COAL & IRON", "U.S. LEATHER", "U.S. RUBBER"];
  const NEW = ["NEW CO.", "RISING CO.", "NEXT CO.", "FRESH CO.", "UPSTART CO.", "GROWTH CO.", "BRIGHT CO.", "BOLD CO.", "SMART CO.", "FAST CO.", "NEW CO.", "RISING CO."];

  const tt = (B, s, bg, fg, pw, ph, font = "Georgia") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
    g.fillStyle = bg; g.fillRect(0, 0, w, h); const lines = s.split("\n"); let fs = Math.round((h * 0.62) / lines.length); g.font = `bold ${fs}px ${font}`;
    const mw = Math.max(...lines.map((l) => g.measureText(l).width)); if (mw > w * 0.86) fs = Math.floor((fs * w * 0.86) / mw);
    g.font = `bold ${fs}px ${font}`; g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12 + 4));
    const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };

  // the ledger page: twelve names with scribbled prices, a running "+", then the line ÷ 12 = 40.94
  const ledgerPaint = (c, w, h, q) => { c.fillStyle = PAPER; c.fillRect(0, 0, w, h); c.strokeStyle = "#b8c8d8"; c.lineWidth = 2;
    for (let i = 0; i < 15; i++) { c.beginPath(); c.moveTo(0, h * (0.08 + i * 0.062)); c.lineTo(w, h * (0.08 + i * 0.062)); c.stroke(); }
    c.fillStyle = "#3a2a1a"; c.font = `bold ${Math.round(h * 0.04)}px Georgia`; c.textAlign = "left"; c.textBaseline = "middle";
    const n = q.n ?? 12; for (let i = 0; i < n; i++) { const y = h * (0.11 + i * 0.062); c.fillText(NAMES[i].replace("\n", " "), w * 0.06, y);
      c.strokeStyle = "#3a2a1a"; c.lineWidth = 4; c.beginPath(); for (let k = 0; k < 6; k++) c.lineTo(w * (0.78 + k * 0.025), y + (k % 2 ? -8 : 8)); c.stroke(); if (i) { c.fillText("+", w * 0.72, y); } }
    if (q.sum) { c.fillStyle = "#3a2a1a"; c.fillRect(w * 0.55, h * 0.855, w * 0.4, 5); c.fillStyle = RED; c.font = `bold ${Math.round(h * 0.07)}px Georgia`; c.textAlign = "right"; c.fillText("÷ 12", w * 0.94, h * 0.91); }
    if (q.res) { c.fillStyle = "#1d3f8a"; c.font = `bold ${Math.round(h * 0.075)}px Georgia`; c.textAlign = "left"; c.fillText("= 40.94", w * 0.06, h * 0.91); } };
  // the newsroom chalkboard: q.k = how much of 40.94 is chalked
  const chalkPaint = (c, w, h, q) => { c.fillStyle = "#24382e"; c.fillRect(0, 0, w, h); c.strokeStyle = "#5a4a2a"; c.lineWidth = 18; c.strokeRect(0, 0, w, h);
    c.fillStyle = "#e8eee4"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `bold ${Math.round(h * 0.12)}px Georgia`; c.fillText("THE AVERAGE · MAY 26, 1896", w / 2, h * 0.18);
    const s = "40.94", n = Math.round(s.length * (q.k ?? 0)); c.font = `bold ${Math.round(h * 0.46)}px Georgia`; c.fillText(s.slice(0, n), w / 2, h * 0.62);
    if (q.ul) { c.fillRect(w * 0.2, h * 0.86, w * 0.6, 10); } };
  // the city ticker screen: q.v = value shown
  const tickPaint = (c, w, h, q) => { c.fillStyle = "#0c1424"; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    c.fillStyle = GOLD; c.font = `bold ${Math.round(h * 0.14)}px Arial`; c.fillText("DOW JONES INDUSTRIAL AVERAGE", w / 2, h * 0.17);
    const v = q.v ?? 40.94; const s = v < 100 ? v.toFixed(2) : Math.round(v).toLocaleString("en-US");
    c.fillStyle = "#4fd18b"; c.font = `bold ${Math.round(h * 0.42)}px Arial`; c.fillText(s, w / 2, h * 0.58);
    c.font = `bold ${Math.round(h * 0.11)}px Arial`; c.fillStyle = "#9ab0c8"; c.fillText(q.yr ?? "1896", w / 2, h * 0.88);
    c.fillStyle = "#4fd18b"; c.beginPath(); c.moveTo(w * 0.1, h * 0.62); c.lineTo(w * 0.05, h * 0.62); c.lineTo(w * 0.075, h * 0.5); c.fill(); };
  // the 1896 club photo: sepia, two rows of round heads, caption
  const photoPaint = (c, w, h, q) => { c.fillStyle = "#e6d2a8"; c.fillRect(0, 0, w, h); c.fillStyle = "#8a6a44";
    for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { const x = w * (0.16 + i * 0.17), y = h * (0.3 + r * 0.3); c.beginPath(); c.arc(x, y, h * 0.07, 0, 7); c.fill(); c.fillRect(x - h * 0.08, y + h * 0.06, h * 0.16, h * 0.14); }
    c.fillStyle = "#5a3a20"; c.font = `bold ${Math.round(h * 0.1)}px Georgia`; c.textAlign = "center"; c.fillText("THE SQUAD OF 1896", w / 2, h * 0.9); };

  // a cartoon cow (body along local +x, head at +x); returns { g, head }
  const cow = (B, x, z, ry, s = 1) => { const g = B.dyn(B.grp(x, 0, z, ry, s));
    B.box(1.15, 0.55, 0.58, "#f4f0e8", 0, 0.5, 0, { in: g }); B.box(0.38, 0.3, 0.6, "#2a2420", -0.18, 0.62, 0, { in: g }); B.box(0.26, 0.24, 0.6, "#2a2420", 0.3, 0.7, 0, { in: g });
    for (const lx of [-0.42, 0.42]) for (const lz of [-0.2, 0.2]) B.cyl(0.07, 0.07, 0.52, "#f4f0e8", lx, 0, lz, { in: g, seg: 8 });
    B.cyl(0.03, 0.03, 0.4, "#2a2420", -0.6, 0.55, 0, { in: g, seg: 6 });
    const head = B.dyn(B.grp(0.62, 0.82, 0, 0, 1, g)); B.box(0.34, 0.34, 0.36, "#f4f0e8", 0.12, -0.12, 0, { in: head }); B.box(0.16, 0.2, 0.34, "#f2a8b0", 0.33, -0.16, 0, { in: head });
    for (const ez of [-0.11, 0.11]) { B.ball(0.04, "#1a1414", 0.29, 0.08, ez, { in: head }); B.cone(0.035, 0.12, "#e8dcc0", 0.12, 0.2, ez * 1.4, { in: head }); B.box(0.06, 0.06, 0.14, "#2a2420", 0.08, 0.1, ez * 2.3, { in: head }); }
    return { g, head }; };

  return {
    cast: {
      walt: { jacket: "#4a7a3a", pants: "#3a3a44", boots: "#2a1a14", hat: "bowler", skin: "#f0c8a4", moustache: "#5a3a24", buttons: GOLD },
      dow: { jacket: "#2a2a34", pants: "#2a2a30", boots: "#1a1414", hat: "hair", hair: "#6a5a4a", skin: "#efc6a6", moustache: "#6a5a4a", buttons: "#c9c9d8" },
      jake: { jacket: "#3a5a8a", pants: "#6a4a2a", boots: "#3a2418", hat: "cap", cap: "#a8743a", skin: "#d9a47a" },
      coach: { jacket: "#2a3a5a", pants: "#2a2d38", boots: "#1a1414", hat: "cap", cap: CLUB, skin: "#c99067", build: "stout", buttons: "#ffffff" },
      oldp: { jacket: CLUB, pants: "#f4f4f0", boots: "#2a1a14", hat: "hair", hair: "#e6e6e6", skin: "#efc6a6", moustache: "#e6e6e6", buttons: "#ffffff" },
      newp: { jacket: CLUB, pants: "#f4f4f0", boots: "#2a2a30", hat: "hair", hair: "#2a1a14", skin: "#8a5a3a", buttons: "#ffffff" },
    },
    sets: {
      // deep-teal stage: a giant list board with twelve name tiles; later a NOW HIRING sign and gold new tiles
      board: (B) => {
        B.set.stage({ floor: "#d8e4dc", back: TEAL });
        B.box(4.5, 3.5, 0.2, "panel:#2a2420", 0, 0.9, -1.75); B.box(4.7, 0.12, 0.4, GOLD, 0, 4.4, -1.7); B.box(4.7, 0.12, 0.4, GOLD, 0, 0.84, -1.7);
        for (const x of [-2.2, 2.2]) B.cyl(0.08, 0.1, 0.9, "#2a2420", x, 0, -1.75);
        B.plate(3.2, 0.5, tt(B, "THE DOW · 12 STOCKS", INK, GOLD, 3.2, 0.5), 0, 4.85, -1.68, { d: 0.05, edge: GOLD });
        H.tiles = NAMES.map((n, i) => B.dyn(B.plate(2.05, 0.4, tt(B, n, CREAM, "#2a2a3a", 2.05, 0.4), i % 2 ? 1.1 : -1.1, 3.95 - Math.floor(i / 2) * 0.52, -1.6, { d: 0.06, edge: "#8a7a5a", cast: true })));
        H.news = NEW.map((n, i) => hide(B.dyn(B.plate(2.05, 0.4, tt(B, n, GOLD, INK, 2.05, 0.4), i % 2 ? 1.1 : -1.1, 3.95 - Math.floor(i / 2) * 0.52, -1.6, { d: 0.06, edge: "#8a6a1a", cast: true }))));
        H.hiring = hide(B.dyn(B.plate(2.6, 0.55, tt(B, "NOW HIRING", RED, "#ffffff", 2.6, 0.55), 0, 5.5, -1.6, { d: 0.06, edge: "#8a1a1a" })));
        H.hired = hide(B.dyn(B.plate(3.2, 0.9, tt(B, "HIRED!", RED, "#ffffff", 3.2, 0.9), 0, 2.6, -1.35, { d: 0.05, edge: "#8a1a1a" })));
        B.lamp(0, 5.5, 2.5, "#fff0d8", 1.6, 12);
      },
      // 1896 New York newsroom: desks, a chalkboard for the average, a ledger on Dow's desk, paper piles
      newsroom: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#6a5a3a", floor: "floor:#7a5232", w: 9, d: 7, h: 3.8, windows: [-3.0, 3.0], door: false });
        B.prop.desk({ x: 0, z: -1.2, w: 2.0, col: "floor:#5a3a24" });
        B.prop.desk({ x: -2.8, z: -2.2, w: 1.6, col: "floor:#5a3a24" }); B.prop.telegraph({ x: -2.9, y: 0.78, z: -2.2 });
        H.chalk = live(B, 2.6, 1.4, 0.2, 2.25, -3.42, chalkPaint, { frame: "#5a4a2a", init: { k: 0 } });
        H.ledger = live(B, 0.62, 0.8, -0.2, 0.84, -1.15, ledgerPaint, { frame: "#c8b890", rx: -Math.PI / 2, init: { n: 12 } });
        B.prop.newspaper({ x: 0.75, y: 0.83, z: -1.2, text: "CUSTOMERS'\nAFTERNOON\nLETTER", flat: true });
        H.paper = hide(B.dyn(B.plate(0.9, 0.62, tt(B, "INDUSTRIAL\nAVERAGE\n40.94", CREAM, INK, 0.9, 0.62), 0, 1.4, 0.2, { d: 0.02, edge: "#a89878" })));
        B.plate(2.4, 0.42, tt(B, "NEWSROOM · NEW YORK", "#2a1a14", GOLD, 2.4, 0.42), 0.2, 3.3, -3.4, { d: 0.04, edge: GOLD });
        B.prop.lamp({ kind: "hang", x: 0, y: 3.8, z: -1.0, cord: 0.8, intensity: 3, dist: 8 }); B.prop.lamp({ kind: "desk", x: 0.8, y: 0.78, z: -1.5 });
        B.lamp(0, 2.8, 2.5, "#fff0d8", 1.4, 9);
      },
      // Peoria distillery yard: brick distillery with the company sign, copper still, barrels, fence, a mash trough, cows
      distillery: (B) => {
        B.set.landscape({ kind: "farm", seed: 11, clear: 9 });
        B.facade({ style: "brick", w: 9, x: 0, z: -6, sign: "DISTILLING & CATTLE FEEDING CO.", seed: 5 });
        B.cyl(0.35, 0.45, 9, "brick:#7a3a30", 3.2, 0, -7.5);
        const st = B.grp(2.6, 0, -3.0, 0, 1); B.cyl(0.6, 0.7, 1.5, "metal:#c8743a", 0, 0, 0, { in: st, seg: 20 }); B.ball(0.62, "metal:#c8743a", 0, 1.6, 0, { in: st, sy: 0.8 }); B.cyl(0.07, 0.07, 1.2, "metal:#a85a2a", 0.5, 1.9, 0, { in: st, rz: -1.0 });
        H.barrels = [[-2.8, -3.2], [-2.1, -3.4], [-2.45, -2.6], [3.6, -2.4]].map(([x, z]) => B.prop.barrel({ x, z }));
        H.roll = B.prop.barrel({ x: -3, z: 0.4 }); H.roll.rotation.z = Math.PI / 2; H.roll.position.y = 0.36; H.roll.userData.base.r.z = Math.PI / 2; H.roll.userData.base.p.y = 0.36;
        B.prop.fence({ x: -1.2, z: -2.0, len: 6 });
        B.box(3.2, 0.42, 0.5, "planks:#7a5a3a", 0, 0, -0.9); H.mash = B.dyn(B.box(3.0, 0.06, 0.36, "#b88a4a", 0, 0.38, -0.9));
        H.cows = [[-1.0, -1.85], [0.1, -1.8], [1.2, -1.85]].map(([x, z]) => cow(B, x, z, -Math.PI / 2, 0.95));
        B.plate(1.6, 0.36, tt(B, "PEORIA, ILL.", CREAM, "#5a2a1a", 1.6, 0.36), -3.6, 1.6, -1.95, { d: 0.04 });
      },
      // night city plaza with a giant ticker screen on two posts
      city: (B) => {
        B.set.city({ seed: 21, lit: true });
        H.tick = live(B, 4.4, 2.4, 0, 4.2, -5.0, tickPaint, { frame: "#2a2d36", init: { v: 40.94 } });
        for (const x of [-1.8, 1.8]) B.cyl(0.12, 0.14, 3.0, "metal:#3a3e46", x, 0, -5.1);
        B.prop.lampPost({ x: -2.6, z: -1.5 }); B.prop.bench({ x: 2.4, z: -1.8 });
        B.lamp(0, 4.0, -3.5, "#9ad8ff", 2.0, 9); B.lamp(0, 2.5, 2.0, "#fff0d8", 1.2, 8);
      },
      // football pitch: grass, white lines, a goal, a grandstand with the club banner, the old squad photo on a board
      pitch: (B) => {
        B.set.landscape({ kind: "meadow", seed: 4, clear: 14, mountains: false });
        for (const z of [-4.5, 3.5]) B.plate(14, 0.08, "#ffffff", 0, 0.012, z, { d: 0.01, rx: -Math.PI / 2, edge: "#ffffff" });
        B.plate(0.08, 8, "#ffffff", 0, 0.012, -0.5, { d: 0.01, rx: -Math.PI / 2, edge: "#ffffff" });
        const gl = B.grp(-3.6, 0, -3.2, 0.5, 1); for (const x of [-1.2, 1.2]) B.cyl(0.06, 0.06, 1.9, "#ffffff", x, 0, 0, { in: gl }); B.box(2.5, 0.1, 0.1, "#ffffff", 0, 1.9, 0, { in: gl });
        B.box(14, 2.2, 2.0, "planks:#5a6a7a", 0, 0, -8.0); B.box(14, 1.6, 1.6, "planks:#4a5a6a", 0, 2.2, -8.6);
        for (let i = 0; i < 26; i++) B.ball(0.16, ["#c0353a", "#f4f4f0", "#2a3a5a", "#f2c14e"][i % 4], -6 + i * 0.48, 2.45 + (i % 2) * 0.25, -7.1 - (i % 2) * 0.5);
        H.banner = B.dyn(B.plate(5.4, 0.7, tt(B, "CITY F.C. · SINCE 1896", CLUB, "#ffffff", 5.4, 0.7), 0, 4.4, -8.5, { d: 0.06, edge: "#ffffff" }));
        H.photo = live(B, 1.5, 1.0, 2.2, 1.7, -2.4, photoPaint, { frame: "#5a3a24", init: {} }); B.cyl(0.05, 0.05, 1.2, "#5a3a24", 2.2, 0, -2.45);
        H.ball = B.dyn(B.ball(0.13, "#f4f4f0", 0, 0.13, 0));
        B.prop.table({ x: -1.6, z: 0.4, w: 1.2, d: 0.7 }); H.contract = B.dyn(B.plate(0.4, 0.5, tt(B, "CONTRACT", CREAM, CLUB, 0.4, 0.5), -1.6, 0.8, 0.4, { d: 0.01, rx: -Math.PI / 2 }));
      },
    },
    shots: (() => {
      const tFam = W(0, "famous"), tWhis = W(0, "whiskey"), tFed = W(0, "fed"), tCows = W(0, "cows."), tCh = W(1, "Charles"), tAdds = W(1, "adds"), tDiv = W(1, "divides"), tTw = W(1, "twelve."),
        tFour = W(2, "four."), tBorn = W(3, "born."), tTw4 = W(4, "twelve,"), tDist = W(4, "Distilling"), tMash = W(4, "mash."), tGas = W(5, "gas"), tWh5 = W(5, "whiskey"), tThen = W(5, "Then"),
        tRest = W(5, "rest."), tGE = W(6, "General"), tDrop = W(6, "dropped"), tThou = W(7, "thousand."), tHow = W(7, "How?"), tOld = W(9, "old"), tGone = W(9, "gone,"), tSat = W(9, "Saturday."),
        tFades = W(10, "fades,"), tSigns = W(10, "signs"), tSame = W(10, "same"), tComp = W(10, "companies."), tStay = W(11, "stayed."), tMort = W(12, "mortal."), tHire = W(12, "hiring.");
      // tile choreography: slam in at frame 0, fall off at a given frame, lie on the floor afterwards
      const Y0 = (i) => 3.95 - Math.floor(i / 2) * 0.52, X0 = (i) => (i % 2 ? 1.1 : -1.1);
      const fall = (i, f, f0) => { const t = H.tiles[i]; if (f < f0) return; const k = f - f0, y = Math.max(0.08, Y0(i) - 0.006 * k * k);
        t.position.set(X0(i) * (1 + 0.15 * Math.min(1, k / 20)), y, -1.6 + 0.9 * Math.min(1, k / 18)); t.rotation.z = (i % 2 ? 1 : -1) * Math.min(0.5, k * 0.04); t.rotation.x = y <= 0.08 ? -Math.PI / 2 : -0.3 * Math.min(1, k / 10); };
      const lay = (i) => { const t = H.tiles[i]; t.position.set(-0.9 + (i % 3) * 0.9, 0.06, -0.05 + Math.floor(i / 3) * 0.3); t.rotation.set(-Math.PI / 2, 0, (i % 3 - 1) * 0.06); t.scale.setScalar(0.4); };
      const REST = [0, 1, 2, 7, 8, 9, 10, 11];
      const dropTimes = (f) => { [3, 6].forEach((i) => fall(i, f, tGas - 2)); fall(4, f, tWh5); REST.forEach((i, k) => fall(i, f, tThen + 2 + k * 3)); fall(5, f, tDrop + 2); };
      const allGone = () => NAMES.forEach((_, i) => { H.tiles[i].visible = false; });
      const newsIn = (f, f0) => H.news.forEach((t, i) => { const k = E.back(E.prog(f, f0 + i * 2.5, f0 + i * 2.5 + 8)); t.visible = f >= f0 + i * 2.5; t.position.x = X0(i) + (i % 2 ? 4 : -4) * (1 - k); });
      return [
        // 0 · hook: twelve name tiles SLAM onto the giant board, camera pushing in, FAMOUS stamp
        { set: "board", f: 0, light: K.backdrop(TEAL), cam: CAM.fit([0, 2.9, -1.6], { w: 4.9, a0: -16, a1: 4, e0: -8, e1: 2, push: 0.14 }),
          act: (S, u, f) => { H.tiles.forEach((t, i) => { const k = E.easeIn(E.prog(f, i * 1.5, i * 1.5 + 7)); t.position.y = Y0(i) + 3.2 * (1 - k); t.visible = f >= i * 1.5; });
            S.kick(26, 0.07); S.pop("word", tFam - 2, 34, { x: 0, y: 5.45, z: -1.4, w: 2.6, h: 0.62, text: "WORLD FAMOUS", col: GOLD }); S.pop("sparks", 26, 14, { x: 0, y: 2.6, z: -1.3, w: 3.0, h: 2.0 }); } },
        // 1 · a whiskey company: whip to the Peoria distillery yard, a barrel rolls past the still
        { set: "distillery", word: [0, "whiskey"], trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0.2, 1.6, -2.4], { w: 6.2, a0: -14, a1: -4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, S.a, S.a + 40); H.roll.position.x = -3.2 + 3.0 * k; H.roll.rotation.x = -k * 9; S.pop("smoke", S.a + 2, 30, { x: 3.2, y: 9.4, z: -7.3, w: 1.6, h: 1.6, pop: false });
            S.pop("label", tWhis + 2, 34, { x: 0, y: 3.4, z: -2.0, w: 1.9, h: 0.42, text: "WHISKEY", bg: "#8a4a1a", col: "#ffffff" }); } },
        // 2 · that fed cows: cows munching at the trough, Jake shovels mash
        { set: "distillery", word: [0, "fed"], lead: 3, light: "golden", cam: CAM.fit([0.3, 0.95, -1.4], { w: 3.6, a0: 12, a1: 4, elev: 10, push: 0.1 }),
          act: (S, u, f) => { H.cows.forEach((c, i) => { c.head.rotation.z = -0.35 + 0.18 * Math.sin(f * 0.35 + i * 2); });
            S.actor("jake", { x: 1.45, z: -0.3, expr: "grin", prop: ["shovel", 0.5 + 0.5 * Math.sin(f * 0.25)], look: -0.4 }); S.pop("word", tCows, 26, { x: -0.2, y: 2.0, z: -1.2, w: 1.1, h: 0.42, text: "MOO!", col: "#ffffff" }); } },
        // 3 · May 1896: time jump to the New York newsroom, crane down to Dow's desk
        { set: "newsroom", beat: 1, trans: "flash", light: "lamp", cam: CAM.move({ p: [1.8, 3.3, 3.6], t: [0, 1.4, -1.6], fov: 44 }, { p: [1.0, 2.0, 2.4], t: [0, 1.2, -1.0], fov: 42 }, E.ss),
          act: (S, u, f) => { H.chalk.draw({ k: 0 }); S.actor("dow", { x: 0.2, z: -0.45, expr: "neutral", prop: "paper", look: -0.2 });
            S.pop("label", S.a + 4, 44, { x: -0.6, y: 2.8, z: -1.6, w: 1.7, h: 0.4, text: "NEW YORK · MAY 1896", bg: PAPER, col: "#5a2a1a", hold: true }); } },
        // 4 · Charles Dow: medium on him, name tag
        { set: "newsroom", word: [1, "Charles"], light: "lamp", cam: CAM.fit([0.2, 1.4, -0.5], { w: 1.6, a0: 14, a1: 6, elev: 4, push: 0.12 }), coc: 8,
          act: (S, u, f) => { S.actor("dow", { x: 0.2, z: -0.45, expr: "smile_closed", prop: "chin", look: -0.2 });
            S.pop("label", tCh, 40, { x: 0.2, y: 2.15, z: -0.3, w: 1.2, h: 0.3, text: "CHARLES DOW", bg: "#1d3f8a", col: "#ffffff", hold: true }); } },
        // 5 · adds twelve stock prices: top-down insert on the ledger, lines appearing
        { set: "newsroom", word: [1, "adds"], trans: "dissolve", light: "lamp", steady: true, coc: 11, cam: CAM.fit([-0.2, 0.85, -1.15], { w: 0.9, a0: -4, a1: 4, elev: 70, push: 0.08 }),
          act: (S, u, f) => { H.ledger.draw({ n: Math.min(12, 1 + Math.floor((f - S.a) / 4)) }); S.pop("word", tAdds + 4, 22, { x: 0.15, y: 1.1, z: -1.0, w: 0.3, h: 0.25, text: "+", col: RED }); } },
        // 6 · and divides by twelve: the sum line, ÷ 12 circled
        { set: "newsroom", word: [1, "divides"], light: "lamp", steady: true, coc: 10, cam: CAM.fit([-0.1, 0.85, -1.0], { w: 0.75, a0: 4, a1: -2, elev: 64, push: 0.12 }),
          act: (S, u, f) => { H.ledger.draw({ n: 12, sum: true }); S.pop("ring", tTw, 24, { x: 0.05, y: 0.9, z: -0.85, w: 0.32, h: 0.2 }); } },
        // 7 · Forty point nine four: whip to the chalkboard, the number chalked digit by digit, SMASH underline
        { set: "newsroom", beat: 2, trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([0.2, 2.2, -3.3], { w: 2.9, a0: -6, a1: 4, elev: 0, push: 0.1 }),
          act: (S, u, f) => { H.chalk.draw({ k: Math.round(5 * E.prog(f, S.a + 2, tFour + 4)) / 5, ul: f >= tFour + 6 }); S.kick(tFour + 6, 0.06);
            S.pop("sparks", tFour + 6, 14, { x: 0.2, y: 1.7, z: -3.2, w: 1.6, h: 0.8 }); } },
        // 8 · The Dow Jones Industrial Average is born: Dow holds up the paper, confetti
        { set: "newsroom", beat: 3, trans: "dissolve", light: "lamp", cam: CAM.fit([0.1, 1.5, -0.2], { w: 2.3, a0: -12, a1: -2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.chalk.draw({ k: 1, ul: true }); H.paper.visible = true; H.paper.position.set(0.55, 1.75 + 0.05 * Math.sin(f * 0.2), -0.25);
            S.actor("dow", { x: 0.0, z: -0.45, expr: f >= tBorn ? "laugh" : "grin", prop: "up", look: 0 });
            S.pop("confetti", tBorn - 2, 30, { x: 0.2, y: 2.9, z: -0.6, w: 3.0, h: 1.6, pop: false }); S.pop("label", tBorn, 26, { x: -0.5, y: 2.45, z: -0.3, w: 0.9, h: 0.28, text: "BORN!", bg: GOLD, col: INK }); } },
        // 9 · Imagine you own all twelve: whip back to the board, Walt (YOU) proudly in front of it
        { set: "board", beat: 4, trans: "whip", dir: 1, light: K.backdrop(TEAL), cam: CAM.fit([-0.4, 2.2, -0.6], { w: 3.6, a0: -12, a1: -2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { S.actor("walt", { x: -0.9, z: 0.5, expr: "grin", prop: "hold", look: 0.3 });
            S.pop("label", S.a + 4, 50, { x: -0.9, y: 2.25, z: 0.6, w: 0.6, h: 0.26, text: "YOU", bg: GOLD, col: INK, hold: true }); S.say("All twelve!", tTw4 - 4, 30, { x: -0.2, y: AH + 0.95, z: 0.6, w: 1.1, h: 0.4 }); } },
        // 10 · including Distilling and Cattle Feeding: insert on that tile, it glows
        { set: "board", word: [4, "Distilling"], lead: 3, light: K.backdrop(TEAL), steady: true, coc: 10, cam: CAM.fit([-1.1, 2.75, -1.6], { w: 2.4, a0: 6, a1: -2, elev: 2, push: 0.12 }),
          act: (S, u, f) => { H.tiles[4].scale.setScalar(1 + 0.08 * E.back(E.prog(f, tDist, tDist + 8))); S.pop("sparks", tDist + 2, 16, { x: -1.1, y: 2.91, z: -1.4, w: 2.4, h: 0.8 });
            S.pop("label", tDist + 8, 36, { x: -1.1, y: 2.35, z: -1.4, w: 1.2, h: 0.28, text: "WHISKEY + COWS", bg: "#8a4a1a", col: "#ffffff" }); } },
        // 11 · whose cattle ate the whiskey mash: whip to the trough, mash pours, the cows chomp, MASH!
        { set: "distillery", word: [4, "whose"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([-0.2, 0.9, -1.1], { w: 2.4, a0: -16, a1: -6, elev: 14, push: 0.12 }),
          act: (S, u, f) => { H.cows.forEach((c, i) => { c.head.rotation.z = -0.4 + 0.22 * Math.sin(f * 0.45 + i * 2); }); H.mash.scale.y = 1 + 2 * E.prog(f, S.a, S.a + 30);
            S.actor("jake", { x: 1.7, z: -0.25, expr: "laugh", prop: ["shovel", 0.5 + 0.5 * Math.sin(f * 0.3)], look: -0.5 });
            S.pop("impact", tMash, 24, { x: -0.4, y: 1.5, z: -0.8, w: 1.2, h: 0.48, text: "CHOMP!" }); } },
        // 12 · Within three years, the gas companies...: the two gas tiles drop off the board
        { set: "board", beat: 5, trans: "whip", dir: 1, light: K.backdrop("#2a4a4a"), cam: CAM.fit([0, 2.5, -1.2], { w: 4.8, a0: 10, a1: 0, elev: 4, push: 0.08 }),
          act: (S, u, f) => { dropTimes(f); S.kick(tGas + 14, 0.06); S.actor("walt", { x: -1.9, z: 0.6, expr: f >= tGas + 4 ? "shock" : "neutral", prop: "hold", look: 0.4 });
            S.pop("label", S.a + 4, 50, { x: 1.4, y: 5.4, z: -1.3, w: 1.3, h: 0.34, text: "3 YEARS", bg: PAPER, col: INK, hold: true }); S.pop("puff", tGas + 14, 16, { x: 0, y: 0.4, z: -0.8, w: 3.0, h: 0.8 }); } },
        // 13 · and the whiskey trust are out: close on the distilling tile falling, OUT!
        { set: "board", word: [5, "whiskey"], lead: 2, light: K.backdrop("#2a4a4a"), cam: CAM.fit([-1.1, 1.3, -1.2], { w: 2.4, a0: -10, a1: -2, elev: 6, push: 0.1 }),
          act: (S, u, f) => { dropTimes(f); S.kick(tWh5 + 14, 0.06); S.pop("impact", tWh5 + 14, 22, { x: -1.1, y: 1.0, z: -0.9, w: 1.0, h: 0.45, text: "OUT!" }); } },
        // 14 · Then the rest: wide — tiles rain off the board one by one
        { set: "board", word: [5, "Then"], lead: 2, light: K.backdrop("#2a4a4a"), cam: CAM.fit([0, 2.5, -1.0], { w: 5.2, a0: -6, a1: 4, elev: 6, push: 0.06 }),
          act: (S, u, f) => { dropTimes(f); S.kick(tRest + 6, 0.08); S.pop("label", tThen + 4, 30, { x: 0, y: 5.4, z: -1.3, w: 1.6, h: 0.34, text: "ONE BY ONE", bg: PAPER, col: INK }); } },
        // 15 · By twenty eighteen: dissolve to a night board, one tile left, a spotlight
        { set: "board", beat: 6, trans: "dissolve", light: "night", cam: CAM.fit([0, 2.6, -1.4], { w: 4.6, a0: 6, a1: -2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { NAMES.forEach((_, i) => { if (i !== 5) H.tiles[i].visible = false; }); dropTimes(f);
            S.pop("label", S.a + 4, 50, { x: -1.0, y: 5.4, z: -1.3, w: 1.0, h: 0.36, text: "2018", bg: GOLD, col: INK, hold: true }); } },
        // 16 · only General Electric is left: close on the last original tile
        { set: "board", word: [6, "General"], lead: 2, light: "night", steady: true, coc: 9, cam: CAM.fit([1.1, 2.85, -1.6], { w: 2.4, a0: -6, a1: 2, elev: 0, push: 0.12 }),
          act: (S, u, f) => { NAMES.forEach((_, i) => { if (i !== 5) H.tiles[i].visible = false; }); dropTimes(f);
            S.pop("label", tGE + 10, 50, { x: 1.1, y: 3.45, z: -1.4, w: 1.4, h: 0.26, text: "LAST ORIGINAL", bg: RED, col: "#ffffff", hold: true }); } },
        // 17 · and then it's dropped too: it falls, CLANG
        { set: "board", word: [6, "dropped"], lead: 2, light: "night", cam: CAM.fit([1.0, 1.8, -1.2], { w: 3.0, a0: 8, a1: 0, elev: 6, push: 0.08 }),
          act: (S, u, f) => { NAMES.forEach((_, i) => { if (i !== 5) H.tiles[i].visible = false; }); dropTimes(f); S.kick(tDrop + 14, 0.1);
            S.pop("impact", tDrop + 14, 24, { x: 1.0, y: 1.0, z: -0.8, w: 1.2, h: 0.48, text: "CLANG!" }); } },
        // 18 · Yet this year, the Dow crossed fifty thousand: whip to the night city, the ticker climbs, confetti
        { set: "city", beat: 7, trans: "whip", dir: 1, light: "night", cam: CAM.fit([0, 3.0, -4.0], { w: 5.4, a0: -10, a1: 2, e0: -4, e1: 2, push: 0.1 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, S.a + 4, tThou)); H.tick.draw({ v: k >= 1 ? 50000 : 40.94 * Math.pow(50000 / 40.94, Math.round(k * 40) / 40), yr: k <= 0 ? "1896" : k < 1 ? "1896 → 2026" : "2026" });
            S.actor("walt", { x: -0.7, z: -1.2, expr: f >= tThou ? "shock" : "neutral", look: -0.2 }); S.pop("confetti", tThou, 30, { x: 0, y: 5.6, z: -4.6, w: 5.0, h: 2.0, pop: false });
            S.pop("arrow", tThou - 4, 26, { x: 2.0, y: 3.6, z: -4.4, w: 0.7, h: 1.2, dir: "up" }); } },
        // 19 · How?: close on Walt, puzzled, question mark
        { set: "city", word: [7, "How?"], lead: 2, light: "night", steady: true, coc: 9, cam: CAM.fit([-0.7, 1.5, -1.2], { h: 1.3, a0: 10, a1: 4, elev: 2, push: 0.12 }),
          act: (S, u, f) => { H.tick.draw({ v: 50000, yr: "2026" }); S.actor("walt", { x: -0.7, z: -1.2, expr: "nervous", prop: "chin", look: 0 });
            S.pop("question", tHow, 24, { x: -0.25, y: 2.15, z: -1.0, w: 0.35, h: 0.5, hold: true }); } },
        // 20 · You see, think of a football club: push THROUGH into the pitch, wide on the grandstand
        { set: "pitch", beat: 8, trans: "zoom", light: "desert", cam: CAM.fit([0, 2.6, -5.5], { w: 8.0, a0: -8, a1: 4, e0: 6, e1: 2, push: 0.1 }),
          act: (S, u, f) => { H.ball.position.set(-1 + 2.2 * E.prog(f, S.a, S.a + 50), 0.13 + 0.9 * Math.abs(Math.sin(f * 0.12)), -2.0); S.actor("newp", { x: -1.6, z: -2.2, mode: "stroll", phase: f * 0.06, expr: "grin" }); } },
        // 21 · The old players are gone: the 1896 squad photo; the old player waves and walks off
        { set: "pitch", beat: 9, trans: "dissolve", light: "golden", cam: CAM.fit([1.6, 1.4, -2.2], { w: 2.6, a0: 14, a1: 6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.photo.draw({}); const k = E.ss(E.prog(f, tGone - 6, tGone + 20)); S.actor("oldp", { x: 1.0 - 1.4 * k, z: -1.6, expr: "smile", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.3), look: 0.2 });
            S.pop("label", tOld + 2, 44, { x: 2.2, y: 2.45, z: -2.3, w: 1.1, h: 0.26, text: "SINCE 1896", bg: PAPER, col: "#5a3a20" }); S.pop("puff", tGone + 18, 16, { x: -0.3, y: 0.8, z: -1.6, w: 0.9, h: 0.9 }); } },
        // 22 · yet it still plays every Saturday: today's players chase the ball, SATURDAY
        { set: "pitch", word: [9, "still"], lead: 2, trans: "whip", dir: 1, light: "desert", cam: CAM.fit([0, 1.2, -1.6], { w: 3.6, a0: -16, a1: -2, elev: 8, push: 0.08 }),
          act: (S, u, f) => { const k = E.prog(f, S.a, S.a + 55); H.ball.position.set(-1.2 + 2.6 * k, 0.13 + 0.7 * Math.abs(Math.sin(f * 0.16)), -1.5);
            S.actor("newp", { x: -1.6 + 2.4 * k, z: -1.9, mode: "stroll", phase: f * 0.08, expr: "laugh" }); S.actor("coach", { x: 1.6, z: -0.6, expr: "grin", prop: "up" });
            S.pop("word", tSat, 26, { x: 0, y: 2.6, z: -1.6, w: 1.9, h: 0.5, text: "EVERY SATURDAY", col: GOLD }); } },
        // 23 · When a player fades, it signs a new one: Coach Mo signs the new player at the table
        { set: "pitch", beat: 10, light: "golden", cam: CAM.fit([-1.4, 1.35, 0.3], { w: 2.6, a0: 12, a1: 4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { S.actor("coach", { x: -2.0, z: 0.0, expr: "grin", prop: "point", look: 0.4 }); S.actor("newp", { x: -0.9, z: 0.2, expr: f >= tSigns ? "laugh" : "smile", prop: f >= tSigns ? "up" : "hold", look: -0.4 });
            S.pop("puff", tFades, 14, { x: -0.6, y: 1.0, z: 0.0, w: 0.6, h: 0.6 }); S.say("Welcome aboard!", tSigns - 2, 30, { x: -2.1, y: AH + 0.8, z: 0.2, w: 1.3, h: 0.42 });
            S.pop("impact", tSigns + 8, 20, { x: -1.6, y: 1.0, z: 0.6, w: 0.9, h: 0.38, text: "SIGNED!" }); } },
        // 24 · The Dow does the same with companies: whip to the board, gold new tiles slide in where the old ones hung
        { set: "board", word: [10, "The"], lead: 2, trans: "whip", dir: -1, light: K.backdrop(TEAL), cam: CAM.fit([0, 2.7, -1.4], { w: 4.8, a0: 8, a1: -4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { allGone(); newsIn(f, tSame - 6); S.pop("sparks", tComp, 14, { x: 0, y: 2.6, z: -1.3, w: 3.4, h: 2.0 }); } },
        // 25 · Not one of your twelve stayed: Walt alone at night with his certificates, they slip from his hands
        { set: "board", beat: 11, trans: "dissolve", light: "night", cam: CAM.fit([-0.5, 1.4, 0.4], { h: 2.2, a0: -8, a1: -2, elev: 4, push: 0.12 }), coc: 9,
          act: (S, u, f) => { allGone(); NAMES.forEach((_, i) => lay(i)); NAMES.forEach((_, i) => { H.tiles[i].visible = true; });
            S.actor("walt", { x: -0.5, z: 0.9, expr: f >= tStay ? "dazed" : "nervous", prop: f >= tStay ? "shrug" : "hold" }); S.pop("paper", tStay - 2, 30, { x: -0.3, y: 0.9, z: 1.1, w: 0.7, h: 0.7, pop: false }); } },
        // 26 · The companies were mortal: low over the old tiles lying on the floor, 1896–2018
        { set: "board", beat: 12, light: K.backdrop("#2a4a4a"), steady: true, coc: 10, cam: CAM.fit([0, 0.2, 0.45], { w: 3.0, a0: -4, a1: 4, elev: 62, push: 0.1 }),
          act: (S, u, f) => { NAMES.forEach((_, i) => lay(i)); S.pop("label", tMort - 4, 36, { x: 0, y: 0.75, z: 1.4, w: 1.4, h: 0.3, text: "1896 – 2018", bg: PAPER, col: INK, hold: true }); } },
        // 27 · The list just kept hiring: board full of new tiles, NOW HIRING drops, HIRED! slams across it
        { set: "board", word: [12, "list"], lead: 3, trans: "whip", dir: 1, light: (u, lf, f) => (f >= tHire ? K.light("danger") : K.backdrop(TEAL)), cam: CAM.fit([0, 3.2, -1.4], { w: 5.0, a0: -6, a1: 2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { allGone(); H.news.forEach((t) => (t.visible = true)); H.hiring.visible = true; H.hiring.position.y = 5.5 + 2.5 * (1 - E.back(E.prog(f, S.a, S.a + 10)));
            S.actor("walt", { x: -1.6, z: 0.8, expr: f >= tHire ? "shock" : "grin", prop: "point", look: 0.4 });
            const k = E.back(E.prog(f, tHire - 3, tHire + 5)); H.hired.visible = f >= tHire - 3; H.hired.scale.setScalar(Math.max(0.01, 1.8 - 0.8 * k)); H.hired.rotation.z = -0.14;
            S.kick(tHire, 0.24); S.pop("impact", tHire, 26, { x: 0, y: 4.3, z: -1.2, w: 1.8, h: 0.6, text: "SLAM!" }); S.pop("burst", tHire, 16, { x: 0, y: 2.6, z: -1.3, w: 3.0, h: 2.0 }); } },
        // 28 · Follow…: calm golden pitch — Walt faces us, pleased, pointing up at the follow card, framed low
        { set: "pitch", word: [13, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0, 2.0, 0.6], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.banner.visible = false; S.actor("walt", { x: 0, z: 0.75, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
