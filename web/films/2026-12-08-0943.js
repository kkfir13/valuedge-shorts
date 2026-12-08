// "The Deck Never Charged a Fee" — Alfred Cowles 3rd tests the stock-market forecasters, 1928-1932.
// Cowles ran an investment service in Colorado Springs (Colorado College; CC Reader; Wikipedia; Cowles Foundation) and
// dropped his own forecasting service after the 1929 crash (CC Reader; Wikipedia). "Can Stock Market Forecasters
// Forecast?" (Econometrica 1933; read 31 Dec 1932): ~7,500 recommendations of 16 financial services, 24 financial
// publications Jan 1928-Jun 1932, W. P. Hamilton's 90 changes of position over 26 years, 45 right / 45 wrong (paper;
// Novel Investor; econwpa). Random records made by shuffling and drawing numbered cards; the publications did worse
// than the card-drawn records; the best records were no better than chance (paper; PS Mag; Novel Investor; Indexology).
// Invented for illustration: Tip-Sheet Ted, Lucky Lou and the coin crowd, the three top-hatted experts, the cardboard
// fake forecasters, every sign, newsletter name and the look of every room.
// Worlds: a burgundy New Year's Eve meeting hall with a green-felt card table and a chalk scoreboard; a snowy
// Colorado Springs street under a white peak; Cowles's blue office (morning, storm, lamplight, golden); a records room
// with a wall of 16 tip-sheet mastheads and a magazine tower; a 1920s newspaper editor's office with a balance scale;
// a sunny fairground coin-toss crowd under a striped tent; a teal metaphor stage of cardboard forecasters fed by a deck.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#c8323a", GOLD = "#f2c14e", CREAM = "#f6f1e4", TEAL = "#1f6a72", NAVY = "#2f3a56", GREEN = "#2f8a5a", BURG = "#6a2236", CHALK = "#24483a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };
  const tx = (B, s, bg, fg, w, h) => B.textTex(s, bg, fg, 1024, Math.round((1024 * h) / w));

  // a big 3D playing card: face texture on +z, red patterned back on -z
  const card = (B, face, x, y, z, s = 1, inG) => { const g = B.dyn(B.grp(x, y, z, 0, s, inG));
    B.plate(0.5, 0.7, tx(B, face, "#fbf8f0", face === "SELL" || /[♥♦]/.test(face) ? RED : INK, 0.5, 0.7), 0, 0, 0.006, { in: g, d: 0.01, edge: "#e8e2d4" });
    B.plate(0.5, 0.7, "stripes:#b8303a:#e8d8c8", 0, 0, -0.006, { in: g, d: 0.01, ry: Math.PI, edge: "#e8e2d4" }); return g; };
  const FACES = ["A♠", "7♥", "K♣", "3♦", "Q♠", "9♥", "5♣", "J♦", "2♠", "10♥", "4♣", "8♦"];
  // cascade shuffle: cards arc from the left pile to the right pile around (cx,cy,cz)
  const riffle = (cards, f, f0, cx, cy, cz, s = 1, speed = 0.05) => cards.forEach((c, i) => { const k = (((f - f0) * speed + i / cards.length) % 1 + 1) % 1;
    c.visible = true; c.position.set(cx + s * (-0.6 + 1.2 * k), cy + s * 0.75 * Math.sin(Math.PI * k), cz + 0.02 * i); c.rotation.set(-0.3, 0, -Math.PI * k); });

  // chalk scoreboard: q.cover (0 hides results), q.e / q.c bar heights 0..1
  const score = (c, w, h, q) => { c.fillStyle = CHALK; c.fillRect(0, 0, w, h); c.strokeStyle = "#8a6a3a"; c.lineWidth = 26; c.strokeRect(0, 0, w, h);
    c.fillStyle = "#f4f0e6"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `bold ${Math.round(h * 0.12)}px Georgia, serif`; c.fillText("EXPERTS  vs  CARDS", w / 2, h * 0.13);
    const base = h * 0.86, top = h * 0.26; const bar = (x, k, col, lab) => { const bh = (base - top) * Math.max(0.02, k); c.fillStyle = col; c.fillRect(x - w * 0.12, base - bh, w * 0.24, bh); c.fillStyle = "#f4f0e6"; c.font = `bold ${Math.round(h * 0.08)}px Arial`; c.fillText(lab, x, h * 0.93); };
    bar(w * 0.3, q.e ?? 0, "#d8564a", "EXPERTS"); bar(w * 0.7, q.c ?? 0, GOLD, "CARDS");
    if ((q.cover ?? 0) > 0) { const ch = h * q.cover; c.fillStyle = "#efe6cf"; c.fillRect(0, 0, w, ch); c.fillStyle = BURG; c.font = `bold ${Math.round(h * 0.16)}px Georgia, serif`; if (q.cover > 0.5) c.fillText("RESULTS", w / 2, ch * 0.5); } };
  // records-room counter: q.n
  const counter = (c, w, h, q) => { c.fillStyle = "#1a1a22"; c.fillRect(0, 0, w, h); c.strokeStyle = GOLD; c.lineWidth = 20; c.strokeRect(0, 0, w, h);
    c.fillStyle = GOLD; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `bold ${Math.round(h * 0.42)}px Arial`; c.fillText((q.n ?? 0).toLocaleString("en-US"), w / 2, h * 0.42);
    c.fillStyle = "#f4f0e6"; c.font = `bold ${Math.round(h * 0.2)}px Arial`; c.fillText("TIPS", w / 2, h * 0.8); };
  const MAST = ["TIPS", "TREND", "BULL", "SCOUT", "WIRE", "BOOM", "MOVES", "SURE", "HOT", "PICKS", "EDGE", "GAIN", "STAR", "PULSE", "SIGNS", "RALLY"];

  return {
    cast: {
      cowles: { jacket: NAVY, pants: "#2a2e3a", boots: "#1a1a1a", hat: "hair", hair: "#4a3020", skin: "#f0c8a8", buttons: GOLD, pins: CREAM },
      pundit: { jacket: "#3a2a4a", pants: "#2a2430", boots: "#141414", hat: "tophat", cap: "#1a1a22", skin: "#f0c6a0", moustache: "#2a1a14", buttons: GOLD },
      pundit2: { jacket: "#6a3a24", pants: "#3a2a20", boots: "#141414", hat: "bowler", cap: "#2a1a14", skin: "#e8b888", moustache: "#5a3a24" },
      pundit3: { jacket: "#2a4a3a", pants: "#24302a", boots: "#141414", hat: "hair", hair: "#d8d8d8", skin: "#f2cca8", moustache: "#d8d8d8", build: "stout" },
      hamilton: { jacket: "#5a4632", pants: "#3a3028", boots: "#1a1a1a", hat: "hair", hair: "#c8c8c8", skin: "#f0c8a8", moustache: "#c8c8c8", build: "stout", buttons: GOLD },
      ted: { jacket: "#d8a838", pants: "#4a3a2a", boots: "#2a1a14", hat: "bowler", cap: "#3a2a1e", skin: "#f2c9a0", buttons: RED, patch: RED },
      lou: { jacket: RED, pants: "#2a3a5a", boots: "#2a2a2a", hat: "cap", cap: "#2a5aa0", capColor: "#2a5aa0", skin: "#c8925a" },
      crowdA: { jacket: "#4a7ad0", pants: "#3a3a48", boots: "#2a2a2a", hat: "hair", hair: "#2a1a10", skin: "#e8b888" },
      crowdB: { dress: "#e07aa0", jacket: "#e07aa0", pants: "#e07aa0", boots: "#3a2a2a", hat: "hair", hair: "#c8642a", skin: "#f5c9a0" },
      crowdC: { jacket: GREEN, pants: "#3a3a30", boots: "#2a2a2a", hat: "cap", cap: GOLD, capColor: GOLD, skin: "#a8744a" },
      crowdD: { jacket: "#8a5ab0", pants: "#30283a", boots: "#2a2a2a", hat: "beanie", cap: RED, capColor: RED, skin: "#f0c6a0" },
      dummy: { jacket: "#c8a878", pants: "#b89868", boots: "#8a6a48", hat: "bowler", cap: "#a88858", skin: "#e0c8a0", buttons: "#8a6a48" },
      stat1: { jacket: "#5a6070", pants: "#3a3e48", boots: "#1a1a1a", hat: "hair", hair: "#3a2a1e", skin: "#f0c8a8" },
      stat2: { jacket: "#7a5a48", pants: "#3a3028", boots: "#1a1a1a", hat: "hair", hair: "#8a8a8a", skin: "#d8a878", moustache: "#8a8a8a" },
    },
    sets: {
      // New Year's Eve meeting hall: burgundy walls, platform with a lectern, chalk scoreboard, green-felt card table
      hall: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#6a2236", floor: "floor:#7a5232", w: 12, d: 10, h: 5.2, windows: [], door: false });
        B.box(7, 0.4, 2.2, "planks:#5a3a24", 0, 0, -3.9);
        H.score = live(B, 3.4, 2.1, 0.6, 2.75, -4.82, score, { frame: "#8a6a3a", init: { cover: 1 } });
        B.plate(4.6, 0.5, tx(B, "NEW YEAR'S EVE · 1932", GOLD, BURG, 4.6, 0.5), 0.3, 4.4, -4.8, { d: 0.04, edge: GOLD });
        for (let i = 0; i < 9; i++) { B.box(1.4, 0.06, 0.06, i % 2 ? GOLD : "#e8e2d4", -5.6 + i * 1.4, 4.9 - 0.25 * Math.abs(Math.sin(i * 1.3)), -4.7); B.ball(0.12, i % 2 ? RED : GOLD, -4.9 + i * 1.4, 4.6, -4.65); }
        B.box(0.7, 1.15, 0.5, "westwood:#7a4a2c", -2.4, 0.4, -3.5); B.plate(0.6, 0.22, tx(B, "1932", CREAM, BURG, 0.6, 0.22), -2.4, 1.3, -3.24, { d: 0.02 });
        B.prop.roundTable({ x: 0, z: 0.7, r: 0.9, felt: "#2f7a4a" });
        H.deck = B.dyn(B.grp(0, 0.77, 0.7, 0, 1)); for (let i = 0; i < 8; i++) B.box(0.5, 0.012, 0.7, i % 2 ? "#fbf8f0" : "#e8e2d4", 0, i * 0.012, 0, { in: H.deck });
        H.cards = FACES.map((fc, i) => hide(card(B, fc, 0, 1.2, 0.7, 0.7)));
        H.hero = hide(card(B, "A♠", 0, 2, 0.7, 1));
        for (const cx of [-2.4, 2.4]) B.prop.lamp({ kind: "hang", x: cx, y: 5.2, z: 0.2, cord: 1.0, col: GOLD, intensity: 3.0, dist: 10 });
        B.lamp(0, 3.6, -2.4, "#ffe8c8", 2.0, 9);
        for (const [cx, cz] of [[-4.2, 1.4], [-4.2, 2.4], [4.2, 1.4], [4.2, 2.4]]) B.prop.chair({ x: cx, z: cz, col: "#7a2a3a" });
      },
      // snowy Colorado Springs street under a white peak; Cowles & Co. at the end
      springs: (B) => {
        B.set.street({ style: ["brick", "victorian"], seed: 11, length: 34, signs: ["DRUGS", "HOTEL", "BOOKS", "CAFE", "BANK", "TAILOR", "NEWS", "HARDWARE", "BARBER", "GROCER"], ground: "cobble", end: false });
        B.facade({ style: "brick", w: 8, x: 0, z: -14, seed: 21, sign: "COWLES & CO." });
        B.prop.mountain({ x: 6, z: -110, r: 55, h: 52, col: "#8a9ab8" }); B.prop.mountain({ x: -50, z: -130, r: 45, h: 36, col: "#7a8aa8" });
        B.prop.car({ x: 2.6, z: -6.5, ry: 0.1, col: "#2a2a30" }); B.prop.lampPost({ x: -2.8, z: -8 }); B.prop.lampPost({ x: 2.8, z: -2 });
        B.prop.sign({ x: -3.4, z: -11, post: true, w: 1.9, h: 0.45, text: "COLORADO SPRINGS", bg: "#2a4a6a", fg: CREAM });
      },
      // Cowles's office: blue wallpaper, desk, desk sign that flips, tip sheets, filing cabinet
      office: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#2f4a6a", floor: "carpet:#5a3a2a", w: 9, d: 7, h: 4, windows: [-2.8, 2.8], door: false });
        B.prop.desk({ x: 0, z: -1.0, w: 2.0 }); B.prop.lamp({ kind: "desk", x: -0.7, y: 0.78, z: -1.2, intensity: 2.6, dist: 5 }); B.prop.phone({ x: 0.75, y: 0.78, z: -1.25 });
        H.sign = B.dyn(B.grp(0.25, 0.78, -0.75, 0, 1)); B.plate(1.15, 0.22, tx(B, "FORECASTS", CREAM, NAVY, 1.15, 0.22), 0, 0.15, 0.012, { in: H.sign, d: 0.02, edge: GOLD });
        B.plate(1.15, 0.22, tx(B, "CLOSED", RED, "#ffffff", 1.15, 0.22), 0, 0.15, -0.012, { in: H.sign, d: 0.02, ry: Math.PI, edge: GOLD });
        for (let i = 0; i < 4; i++) B.box(0.34, 0.05 + i * 0.03, 0.25, "#f2ede0", -0.25 + (i % 2) * 0.05, 0.78 + i * 0.002, -1.35, {});
        B.box(0.7, 1.5, 0.55, "metal:#6a7280", 3.6, 0, -3.0); for (let i = 0; i < 3; i++) B.box(0.5, 0.08, 0.02, "#c9a44a", 3.6, 0.35 + i * 0.45, -2.71);
        H.paper = hide(B.dyn(B.grp(0, 1.5, 0.5, 0, 1))); B.plate(1.0, 0.32, tx(B, "CRASH!", "#f2ede0", RED, 1.0, 0.32), 0, 0, 0, { in: H.paper, d: 0.01, edge: "#d8d0c0" });
        H.mail = []; for (let i = 0; i < 12; i++) H.mail.push(hide(B.dyn(B.plate(0.34, 0.22, tx(B, MAST[i], "#f2ede0", NAVY, 0.34, 0.22), 0, 3, -1, { d: 0.01 }))));
        B.prop.plant({ x: -3.6, z: -2.6 });
      },
      // records room: book walls, a wall of 16 tip-sheet mastheads, a counter, a magazine tower
      archive: (B) => {
        B.set.room({ style: "library", w: 10, d: 8, h: 5, windows: [], door: false });
        B.prop.table({ x: -1.2, z: -0.8, w: 2.4, d: 1.0 }); for (let i = 0; i < 6; i++) B.box(0.4, 0.04 + (i % 3) * 0.05, 0.3, "#f2ede0", -2.0 + i * 0.32, 0.78, -0.8);
        H.counter = live(B, 1.8, 0.9, -1.6, 3.4, -3.85, counter, { frame: GOLD, init: { n: 0 } });
        H.mast = MAST.map((m, i) => hide(B.dyn(B.plate(0.72, 0.28, tx(B, m, i % 3 ? "#f2ede0" : GOLD, INK, 0.72, 0.28), 0.6 + (i % 4) * 0.85, 1.35 + Math.floor(i / 4) * 0.56, -3.82, { d: 0.03, edge: NAVY }))));
        H.mags = []; for (let i = 0; i < 24; i++) H.mags.push(hide(B.dyn(B.box(0.62, 0.11, 0.45, ["#c8323a", "#2f5fb5", GOLD, GREEN, "#f2ede0", "#8a5ab0"][i % 6], 3.0 + 0.04 * Math.sin(i * 1.7), i * 0.115, -1.0, { ry: 0.12 * Math.sin(i * 2.3) }))));
        B.plate(1.5, 0.3, tx(B, "PUBLICATIONS", CREAM, INK, 1.5, 0.3), 3.0, 0.3, -0.7, { d: 0.02 });
        B.prop.lamp({ kind: "floor", x: -3.8, z: -2.6, intensity: 2.6, dist: 7 }); B.lamp(0, 3.6, 0.5, "#ffe8c8", 1.6, 9);
      },
      // 1920s newspaper editor's office: rolltop desk, typewriter, piles of editions, balance scale on a pedestal
      newsroom: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#4a5a3a", floor: "floor:#6a4630", w: 10, d: 8, h: 4.2, windows: [3.4], door: false });
        B.prop.desk({ x: -1.4, z: -1.6, w: 1.8, col: "floor:#5a3a24" });
        H.tw = B.dyn(B.grp(-1.4, 0.78, -1.45, 0, 1)); B.box(0.5, 0.16, 0.38, "#1a1a1a", 0, 0, 0, { in: H.tw }); B.cyl(0.05, 0.05, 0.5, "#2a2a2a", 0, 0.2, -0.12, { in: H.tw, rz: Math.PI / 2 });
        B.plate(0.34, 0.34, "#fbf8f0", 0, 0.42, -0.14, { in: H.tw, d: 0.01, edge: "#d8d0c0" });
        for (let i = 0; i < 4; i++) B.box(0.55, 0.3 + i * 0.12, 0.4, "#ebe4d4", -3.4 + i * 0.05, 0, -2.6 + i * 0.45);
        B.plate(1.3, 0.4, tx(B, "EDITOR", "#e8dcc0", INK, 1.3, 0.4), -1.4, 3.0, -3.86, { d: 0.03, edge: GOLD });
        B.prop.pedestal({ x: 1.7, z: -1.6, r: 0.55, h: 0.6, col: "#e8dcc8" });
        H.scale = B.prop.scale({ x: 1.7, y: 0.6, z: -1.6, s: 1.15 });
        H.pages = []; for (let i = 0; i < 8; i++) H.pages.push(hide(B.dyn(B.plate(0.3, 0.4, tx(B, "EDITORIAL", "#fbf8f0", INK, 0.3, 0.4), 0, 1, -1, { d: 0.005 }))));
        B.prop.lamp({ kind: "hang", x: -1.4, y: 4.2, z: -1.0, cord: 1.4, col: GREEN, intensity: 3.0, dist: 7 });
      },
      // sunny fairground: striped tent, bunting, a crowd flipping coins
      fair: (B) => {
        B.set.landscape({ kind: "meadow", hills: true, seed: 17, clear: 10 });
        B.cyl(3.2, 3.2, 2.6, "stripes:#c8323a:#f6f1e4", 0, 0, -8.5, { seg: 24 }); B.cone(3.6, 2.2, "#c8323a", 0, 2.6, -8.5, { seg: 24 }); B.cyl(0.04, 0.04, 1.0, "#5a3a24", 0, 4.8, -8.5); B.plate(0.6, 0.35, "#f2c14e", 0.3, 5.6, -8.5, { d: 0.02 });
        for (let i = 0; i < 14; i++) B.cone(0.18, 0.3, i % 3 === 0 ? RED : i % 3 === 1 ? GOLD : "#2f5fb5", -4.5 + i * 0.7, 3.1, -4.6, {});
        B.box(9.8, 0.03, 0.03, "#3a2a20", 0, 3.42, -4.6);
        for (const sx of [-4.9, 4.9]) B.cyl(0.06, 0.06, 3.5, "#5a3a24", sx, 0, -4.6);
        B.prop.sign({ x: 0, y: 2.4, z: -6.0, w: 2.6, h: 0.55, text: "COIN TOSS · 100 PLAYERS", bg: GOLD, fg: INK });
      },
      // teal metaphor stage: a giant deck on a pedestal feeding five cardboard forecasters at podiums
      stage: (B) => {
        B.set.stage({ floor: "#e8dcc8", back: TEAL });
        B.prop.pedestal({ x: 0, z: 0.6, r: 0.7, h: 0.6, col: CREAM });
        H.sdeck = B.dyn(B.grp(0, 0.6, 0.6, 0, 1)); for (let i = 0; i < 10; i++) B.box(0.55, 0.02, 0.78, i % 2 ? "#fbf8f0" : "#b8303a", 0, i * 0.02, 0, { in: H.sdeck });
        H.scards = FACES.slice(0, 10).map((fc) => hide(card(B, fc, 0, 1, 0.6, 0.8)));
        H.pods = []; H.bets = [];
        [-2.4, -1.2, 0, 1.2, 2.4].forEach((x, i) => { const z = -2.2 - 0.3 * Math.abs(i - 2); B.box(0.8, 1.0, 0.5, "planks:#c8a878", x, 0, z); B.plate(0.4, 0.28, tx(B, "#" + (i + 1), CREAM, INK, 0.4, 0.28), x, 0.7, z + 0.26, { d: 0.02 });
          H.pods.push([x, z]); H.bets.push(hide(card(B, ["BUY", "SELL", "HOLD", "SELL", "BUY"][i], x, 1.35, z + 0.4, 0.9))); });
        B.plate(3.2, 0.5, tx(B, "FAKE FORECASTERS", GOLD, INK, 3.2, 0.5), 0, 3.6, -3.6, { d: 0.04 });
        B.lamp(0, 5, 3, "#fff0d8", 1.6, 14);
      },
    },
    shots: (() => {
      const tLost = W(0, "lost"), tShuf = W(0, "shuffled"), tCards0 = W(0, "cards."), tImag = W(1, "Imagine"), tAlfred = W(1, "Alfred"), tColo = W(1, "Colorado"),
        tAfter = W(2, "After"), tCrash = W(2, "crash"), tShut = W(2, "shut"), tFore = W(2, "forecasts."), tThen = W(3, "Then"), tColl = W(3, "collect"),
        tSeven = W(4, "Seven"), tSixteen = W(4, "sixteen"), tServ = W(4, "services."), tTwenty = W(5, "Twenty-four"), tPubs = W(5, "publications."),
        tWall = W(6, "Wall"), tWilliam = W(6, "William"), tNinety = W(6, "ninety"), tF1 = W(7, "Forty-five"), tWrong = W(7, "wrong."),
        tSo = W(8, "So"), tLucky = W(8, "lucky?"), tYou9 = W(9, "You"), tCoins = W(9, "coins."), tSome = W(10, "Someone"), tFive = W(10, "five"), tStraight = W(10, "straight."), tTed = W(10, "Tip-Sheet"), tGenius = W(10, "genius."),
        tSo11 = W(11, "So"), tFake = W(11, "fake"), tYou12 = W(12, "You"), tDraw = W(12, "draw"), tRandom = W(12, "random."),
        tOn = W(13, "On"), tNine = W(13, "nineteen"), tReveal = W(13, "reveal"), tThe14 = W(14, "The"), tBeat = W(14, "beat"), tPub14 = W(14, "publications."),
        tBest = W(15, "best"), tLuck = W(15, "luck."), tThe2 = W(15, "The", 1), tDeck = W(15, "deck"), tFee = W(15, "fee."), tFollow = W(16, "Follow,");
      const scoreAt = (f) => { const k = E.prog(f, tThe14 + 4, tPub14 + 6); return { cover: 0, e: 0.15 + 0.35 * E.ss(k), c: 0.15 + 0.7 * E.ss(k) }; };
      return [
        // 0 · frame 0: an ace flies across the hall, the camera rides with it; it slaps onto the felt before three experts — LOST!
        { set: "hall", f: 0, light: "interior", steady: true,
          cam: (u, lf, f) => { const k = E.ss(E.prog(f, 0, 44)); return { p: [E.lerp(-2.6, 0.2, k), E.lerp(2.6, 1.9, k), E.lerp(3.0, 3.6, k)], t: [E.lerp(-1.2, 0, k), E.lerp(2.0, 1.1, k), E.lerp(0.2, 0.2, k)], fov: 42, roll: 0 }; },
          act: (S, u, f) => { const k = E.prog(f, 0, 44); H.hero.visible = true; H.hero.position.set(E.lerp(-2.4, 0, k), E.lerp(2.4, 0.8, E.ss(k)) + 0.5 * Math.sin(Math.PI * k), E.lerp(0.4, 0.9, k)); H.hero.rotation.set(-Math.PI / 2 * E.ss(k), 0, (1 - k) * 6);
            const sh = f > tLost - 6; S.actor("pundit", { x: 0, z: -0.5, expr: sh ? "shock" : "grin", prop: sh ? "shrug" : "point", look: 0 });
            S.actor("pundit2", { x: -1.0, z: -0.7, expr: sh ? "shock" : "smile", prop: sh ? "shrug" : "chin", look: 0.4 }); S.actor("pundit3", { x: 1.0, z: -0.7, expr: sh ? "pained" : "smile", prop: "hold", look: -0.4 });
            S.kick(44, 0.18); S.pop("impact", tLost - 2, 26, { x: 0, y: 2.55, z: -0.2, w: 1.3, h: 0.5, text: "LOST!" }); } },
        // 1 · to a shuffled deck of cards: insert on the deck cascading from hand to hand above the felt
        { set: "hall", word: [0, "shuffled"], light: "interior", coc: 11, cam: CAM.fit([0, 1.35, 0.7], { w: 1.6, a0: -10, a1: 6, elev: 8, push: 0.12 }),
          act: (S, u, f) => { H.hero.visible = true; H.hero.position.set(0.5, 0.79, 1.1); H.hero.rotation.set(-Math.PI / 2, 0, 0.3); riffle(H.cards, f, tShuf - 10, 0, 1.0, 0.75, 0.9, 0.045);
            S.pop("label", tCards0 - 4, 40, { x: 0, y: 2.05, z: 0.8, w: 1.2, h: 0.3, text: "VS. THE EXPERTS", bg: GOLD, col: INK, hold: true }); } },
        // 2 · Imagine you're Alfred Cowles: whip to a snowy Colorado Springs street, Cowles walks toward us
        { set: "springs", word: [1, "Imagine"], trans: "whip", dir: 1, light: "cold", snow: 0.35, cam: CAM.fit([0, 1.45, -6.2], { w: 2.6, a0: -12, a1: -4, e0: 4, e1: 3, push: 0.1 }),
          act: (S, u, f) => { S.actor("cowles", { x: 0, z: -7.2 + 1.4 * u, mode: "stroll", phase: f * 0.05, expr: "smile", look: 0 });
            S.pop("label", tAlfred - 2, 70, { x: 0, y: 2.35, z: -6.6 + 1.0 * u, w: 1.4, h: 0.32, text: "ALFRED COWLES", bg: CREAM, col: NAVY, hold: true }); } },
        // 3 · in Colorado Springs: crane up over the street to the peak and the Cowles & Co. sign
        { set: "springs", word: [1, "Colorado"], trans: "dissolve", light: "cold", snow: 0.35, cam: CAM.crane([0, 3.4, -14], 11, 1.6, 4.5, 0),
          act: (S, u, f) => { S.actor("cowles", { x: 0.2, z: -10.6, expr: "smile", prop: "wave", wave: 0.6, look: 0 }); } },
        // 4 · After the crash of '29: smash into the office in storm light, the CRASH! paper flies at us; Cowles shocked
        { set: "office", word: [2, "After"], trans: "smash", light: "storm", cam: CAM.fit([0, 1.5, -1.6], { w: 2.8, a0: 8, a1: 0, e0: 6, e1: 4, push: 0.12, roll: 2 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tAfter, tCrash + 14)); H.paper.visible = true; H.paper.position.set(1.2 - 0.75 * k, 1.0 + 0.5 * k, -1.6 + 0.3 * k); H.paper.rotation.set(0, 0, (1 - k) * 3);
            S.actor("cowles", { x: -0.5, z: -1.9, expr: f > tCrash ? "shock" : "nervous", prop: "shrug", look: 0.4 }); S.kick(tCrash, 0.14);
            S.pop("label", tCrash, 50, { x: -0.5, y: 2.45, z: -1.7, w: 0.8, h: 0.32, text: "1929", bg: RED, col: "#ffffff", hold: true }); } },
        // 5 · so you shut down your own forecasts: close, Cowles flips his desk sign to CLOSED — thump on "forecasts."
        { set: "office", word: [2, "shut"], light: "storm", coc: 10, cam: CAM.fit([0.1, 1.25, -1.0], { w: 1.7, a0: -8, a1: -2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.sign.rotation.y = Math.PI * E.back(E.prog(f, tShut, tFore + 2)); S.actor("cowles", { x: -0.45, z: -1.6, expr: "stern", prop: "point", look: 0.5 }); S.kick(tFore + 2, 0.12);
            S.pop("puff", tFore + 2, 16, { x: 0.25, y: 0.95, z: -0.7, w: 0.6, h: 0.3 }); } },
        // 6 · Then you collect everyone else's: tip sheets rain onto the desk, Cowles grins with an armful
        { set: "office", word: [3, "Then"], trans: "dissolve", light: "office", cam: CAM.fit([0, 1.6, -1.3], { w: 2.9, a0: -10, a1: 2, e0: 8, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.sign.rotation.y = Math.PI; H.mail.forEach((m, i) => { const k = E.prog(f, tThen + i * 3, tThen + 18 + i * 3); m.visible = k > 0; m.position.set(-0.9 + (i % 6) * 0.36, E.lerp(3.6, 0.82 + 0.012 * i, E.ss(k)), -1.0 + 0.1 * Math.floor(i / 6)); m.rotation.set(-Math.PI / 2 * E.ss(k), 0, Math.sin(i * 2.1) * (1 - k) * 2); });
            S.actor("cowles", { x: 0.2, z: -1.8, expr: "laugh", prop: "hold", look: 0 }); } },
        // 7 · 7,500 tips: whip into the records room, the counter rolls up; Cowles sorting at the table
        { set: "archive", word: [4, "Seven"], trans: "whip", dir: -1, light: "interior", cam: CAM.fit([-1.3, 1.9, -1.6], { w: 3.0, a0: -12, a1: -2, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { H.counter.draw({ n: Math.round(7500 * E.ss(E.prog(f, tSeven, tSixteen - 4)) / 50) * 50 }); S.actor("cowles", { x: -1.2, z: -1.4, expr: "grin", prop: "paper", look: 0.2 }); } },
        // 8 · from sixteen advisory services: the masthead wall fills, four by four; 16 SERVICES
        { set: "archive", word: [4, "sixteen"], light: "interior", cam: CAM.fit([1.85, 2.2, -3.0], { w: 3.5, a0: 8, a1: 0, elev: 3, push: 0.1 }),
          act: (S, u, f) => { H.counter.draw({ n: 7500 }); H.mast.forEach((m, i) => { const k = E.back(E.prog(f, tSixteen + i * 2, tSixteen + i * 2 + 8)); m.visible = k > 0; m.scale.setScalar(Math.max(0.01, k)); });
            S.pop("label", tServ - 4, 40, { x: 1.85, y: 3.55, z: -3.6, w: 1.4, h: 0.32, text: "16 SERVICES", bg: RED, col: "#ffffff", hold: true }); } },
        // 9 · Twenty-four financial publications: the magazine tower stacks up, camera tilts up it
        { set: "archive", word: [5, "Twenty-four"], light: "interior", cam: CAM.keys([[0, { p: [2.6, 1.1, 2.8], t: [3.35, 0.9, -1.0], fov: 40 }], [1, { p: [2.5, 2.2, 3.2], t: [3.35, 2.0, -1.0], fov: 40 }]]),
          act: (S, u, f) => { H.mast.forEach((m) => { m.visible = true; }); const n = Math.round(24 * E.prog(f, tTwenty, tPubs + 6)); H.mags.forEach((m, i) => { m.visible = i < n; });
            S.actor("cowles", { x: 3.85, z: -1.5, expr: "shock", prop: "up", look: -0.4 }); S.pop("label", tPubs - 4, 40, { x: 3.3, y: 3.3, z: -0.8, w: 1.6, h: 0.32, text: "24 PUBLICATIONS", bg: GOLD, col: INK, hold: true }); } },
        // 10 · the Journal's editor William Hamilton: whip to the 1920s editor's office, Hamilton typing
        { set: "newsroom", word: [6, "Wall"], trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([-1.4, 1.5, -1.6], { w: 2.4, a0: -14, a1: -4, e0: 8, e1: 5, push: 0.12 }),
          act: (S, u, f) => { H.tw.position.y = 0.78 + 0.01 * Math.sin(f * 1.3); S.actor("hamilton", { x: -1.4, z: -2.2, expr: "stern", prop: "hold", look: 0 }); H.scale.tilt(0);
            S.pop("label", tWilliam - 2, 40, { x: -1.4, y: 2.55, z: -1.8, w: 1.5, h: 0.32, text: "W. P. HAMILTON", bg: CREAM, col: INK, hold: true }); } },
        // 11 · ninety calls: editorials fly off the typewriter; 90 CALLS
        { set: "newsroom", word: [6, "ninety"], light: "lamp", coc: 10, cam: CAM.fit([-1.3, 1.4, -1.6], { w: 1.8, a0: 10, a1: 2, elev: 6, push: 0.12 }),
          act: (S, u, f) => { S.actor("hamilton", { x: -1.4, z: -2.2, expr: "grin", prop: "point", look: 0.3 }); H.pages.forEach((p, i) => { const k = E.prog(f, tNinety - 6 + i * 3, tNinety + 20 + i * 3); p.visible = k > 0 && k < 1; p.position.set(-1.05 + (0.3 + i * 0.14) * k, 1.25 + 1.3 * Math.sin(Math.PI * k * 0.9), -1.4 + 0.4 * k); p.rotation.z = (i % 2 ? 1 : -1) * 3 * k; });
            S.pop("label", tNinety, 40, { x: -1.3, y: 2.62, z: -1.3, w: 1.0, h: 0.32, text: "90 CALLS", bg: GOLD, col: INK, hold: true }); } },
        // 12 · Forty-five right. Forty-five wrong.: the balance scale wobbles and settles dead level; Hamilton shrugs
        { set: "newsroom", word: [7, "Forty-five"], trans: "dissolve", light: "lamp", cam: CAM.fit([1.4, 1.8, -1.6], { w: 3.3, a0: 12, a1: 4, e0: 4, e1: 3, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, tF1, tWrong + 10); H.scale.tilt(0.35 * Math.sin(k * 14) * (1 - k)); S.actor("hamilton", { x: 0.2, z: -2.3, expr: f > tWrong ? "nervous" : "smile", prop: "shrug", look: 0.5 });
            S.pop("label", tF1, 60, { x: 0.9, y: 2.95, z: -1.5, w: 0.9, h: 0.3, text: "45 RIGHT", bg: GREEN, col: "#ffffff", hold: true }); S.pop("label", tWrong - 6, 40, { x: 2.5, y: 2.95, z: -1.5, w: 0.9, h: 0.3, text: "45 WRONG", bg: RED, col: "#ffffff", hold: true }); S.kick(tWrong, 0.1); } },
        // 13 · skilled, or lucky?: dissolve to Cowles's office at night, lamp on, chin in hand; question mark + bubble
        { set: "office", word: [8, "So"], trans: "dissolve", light: "lamp", cam: CAM.fit([0, 1.6, -1.3], { w: 2.2, a0: 12, a1: 4, e0: 6, e1: 4, push: 0.12 }),
          act: (S, u, f) => { H.sign.rotation.y = Math.PI; S.actor("cowles", { x: 0, z: -1.8, expr: "nervous", prop: "chin", look: 0, headTilt: 8 });
            S.say("Skill... or luck?", tSo + 4, tLucky - tSo + 18, { x: 0.55, y: AH + 0.6, z: -1.6, w: 1.2, h: 0.45, tail: "left" }); S.pop("question", tLucky, 24, { x: -0.5, y: AH + 0.55, z: -1.6, w: 0.3, h: 0.45 }); } },
        // 14 · picture a hundred people flipping coins: whip to a sunny fairground, the crowd flips, coins everywhere
        { set: "fair", word: [9, "You"], trans: "whip", dir: -1, light: "noon", cam: CAM.fit([0, 1.6, -2.6], { w: 5.2, a0: -8, a1: 2, e0: 10, e1: 6, push: 0.1 }),
          act: (S, u, f) => { const ppl = [["crowdA", -1.8, -2.2], ["crowdB", -0.6, -2.8], ["lou", 0.6, -2.4], ["crowdC", 1.8, -2.2], ["crowdD", -1.2, -3.8], ["crowdA", 1.2, -3.8]];
            ppl.forEach(([id, x, z], i) => { S.actor(id, { key: "p" + i, x, z, expr: i % 2 ? "grin" : "smile", prop: "up", look: 0 }); for (let r = 0; r < 3; r++) S.pop("coin", tYou9 + i * 5 + r * 26, 22, { x: x + 0.25, y: 2.0, z: z + 0.2, w: 0.2, h: 0.2, rise: 0.6, sfx: r === 0 && i === 0 }); }); } },
        // 15 · Someone flips five heads straight: close on Lucky Lou, five coins pop up in a row; 5 HEADS!
        { set: "fair", word: [10, "Someone"], light: "noon", coc: 10, cam: CAM.fit([0.6, 1.5, -2.4], { w: 1.8, a0: 10, a1: 2, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("lou", { x: 0.6, z: -2.4, expr: f > tStraight ? "laugh" : "grin", prop: "up", look: 0 });
            for (let i = 0; i < 5; i++) S.pop("label", tFive - 4 + i * 4, 60, { x: 0.05 + i * 0.28, y: 2.45, z: -2.2, w: 0.24, h: 0.24, text: "H", bg: GOLD, col: INK, hold: true });
            S.pop("stars", tStraight, 22, { x: 0.6, y: 2.3, z: -2.2, w: 1.2, h: 0.6 }); } },
        // 16 · Tip-Sheet Ted calls him a genius: Ted bursts in pointing; bubble "A genius!"
        { set: "fair", word: [10, "Tip-Sheet"], light: "noon", cam: CAM.fit([0.1, 1.5, -2.0], { w: 2.8, a0: -12, a1: -4, e0: 6, e1: 4, push: 0.1 }),
          act: (S, u, f) => { S.actor("lou", { x: 0.7, z: -2.4, expr: "laugh", prop: "fists", look: 0 }); S.actor("ted", { x: -0.7, z: -1.9, expr: "laugh", prop: "point", look: 0.6 });
            S.pop("label", tTed, 40, { x: -0.3, y: 2.35, z: -1.7, w: 1.4, h: 0.3, text: "TIP-SHEET TED", bg: GOLD, col: INK, hold: true });
            S.say("A genius!", tGenius - 8, 30, { x: -0.3, y: AH + 0.75, z: -1.6, w: 1.0, h: 0.4, tail: "left" }); S.pop("heart", tGenius, 20, { x: 0.7, y: 2.4, z: -2.2, w: 0.4, h: 0.4 }); } },
        // 17 · So you build fake forecasters: push THROUGH into the teal stage, five cardboard forecasters at podiums
        { set: "stage", word: [11, "So"], trans: "zoom", light: K.backdrop(TEAL), cam: CAM.fit([0, 1.6, -1.8], { w: 5.6, a0: -6, a1: 4, e0: 10, e1: 7, push: 0.1 }),
          act: (S, u, f) => { H.pods.forEach(([x, z], i) => S.actor("dummy", { key: "d" + i, x, z: z - 0.4, expr: "neutral", look: 0 })); S.actor("cowles", { x: 1.9, z: 0.6, expr: "grin", prop: "point", look: -0.6 }); } },
        // 18 · You shuffle numbered cards: low insert on the giant deck cascading over the pedestal
        { set: "stage", word: [12, "You"], light: K.backdrop(TEAL), coc: 10, cam: CAM.fit([0, 1.3, 0.6], { w: 2.0, a0: 12, a1: -4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { riffle(H.scards, f, tYou12 - 20, 0, 1.0, 0.7, 1.1, 0.05); S.pop("label", tYou12 + 8, 46, { x: 0, y: 2.35, z: 0.6, w: 1.5, h: 0.3, text: "NUMBERED CARDS", bg: GOLD, col: INK, hold: true }); } },
        // 19 · and draw their bets at random: cards fly from the deck to each podium — BUY / SELL / HOLD; AT RANDOM
        { set: "stage", word: [12, "draw"], light: K.backdrop(TEAL), cam: CAM.fit([0, 1.4, -1.4], { w: 5.2, a0: 6, a1: -2, e0: 8, e1: 6, push: 0.08 }),
          act: (S, u, f) => { H.pods.forEach(([x, z], i) => S.actor("dummy", { key: "d" + i, x, z: z - 0.4, expr: f > tDraw + 10 + i * 5 ? "grin" : "neutral", look: 0 }));
            H.bets.forEach((c, i) => { const [x, z] = H.pods[i]; const k = E.prog(f, tDraw + i * 5, tDraw + 14 + i * 5); c.visible = k > 0; c.position.set(E.lerp(0, x, k), E.lerp(0.9, 1.35, k) + 1.0 * Math.sin(Math.PI * k), E.lerp(0.6, z + 0.4, k)); c.rotation.set(0, Math.PI * (1 - k) * 2, 0); });
            S.pop("label", tRandom - 4, 40, { x: 0, y: 3.0, z: -1.0, w: 1.4, h: 0.32, text: "AT RANDOM", bg: RED, col: "#ffffff", hold: true }); } },
        // 20 · New Year's Eve, 1932: time jump into the hall at night, Cowles at the lectern, statisticians at the sides
        { set: "hall", word: [13, "On"], trans: "flash", light: "lamp", cam: CAM.fit([-1.0, 2.2, -3.4], { w: 4.6, a0: -8, a1: 2, e0: 8, e1: 5, push: 0.1 }),
          act: (S, u, f) => { H.score.draw({ cover: 1 }); S.actor("cowles", { x: -2.4, y: 0.4, z: -3.9, expr: "smile", prop: "point", look: 0.5 }); S.actor("stat1", { x: -3.6, z: -1.6, expr: "neutral", look: 0.5 }); S.actor("stat2", { x: 3.0, z: -1.6, expr: "neutral", prop: "chin", look: -0.5 });
            S.pop("confetti", tNine, 40, { x: 0.3, y: 4.0, z: -4.0, w: 4.0, h: 1.2 }); } },
        // 21 · you reveal the results: Cowles pulls the paper off the scoreboard
        { set: "hall", word: [13, "reveal"], light: "lamp", cam: CAM.fit([0.0, 2.5, -4.2], { w: 4.2, a0: 6, a1: 0, elev: 2, push: 0.08 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tReveal, tReveal + 26)); H.score.draw({ cover: Math.round((1 - k) * 20) / 20, e: 0.15, c: 0.15 }); S.actor("cowles", { x: -1.25, y: 0.4, z: -3.8, expr: "grin", prop: "up", look: 0.5 }); } },
        // 22 · The shuffled cards beat the publications: the CARDS bar towers over EXPERTS; statisticians shocked
        { set: "hall", word: [14, "The"], light: "lamp", cam: CAM.fit([0.6, 2.4, -3.4], { w: 4.6, a0: -8, a1: 0, e0: 4, e1: 2, push: 0.12 }),
          act: (S, u, f) => { H.score.draw(scoreAt(f)); const sh = f > tBeat; S.actor("stat1", { x: -1.2, z: -2.0, expr: sh ? "shock" : "neutral", prop: sh ? "shrug" : undefined, look: 0.3 }); S.actor("stat2", { x: 2.4, z: -2.0, expr: sh ? "shock" : "neutral", prop: sh ? "shrug" : "chin", look: -0.3 });
            S.pop("exclaim", tPub14, 24, { x: 1.4, y: 4.0, z: -4.4, w: 0.4, h: 0.6 }); } },
        // 23 · The best experts? No better than luck.: whip to the top-hatted expert at the felt table, a coin flips over him; = LUCK
        { set: "hall", word: [15, "The"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0, 1.5, 0.0], { w: 2.4, a0: -10, a1: -2, e0: 6, e1: 4, push: 0.12 }),
          act: (S, u, f) => { H.score.draw({ cover: 0, e: 0.5, c: 0.85 }); S.actor("pundit", { x: 0, z: -0.4, expr: f > tLuck ? "nervous" : "grin", prop: f > tLuck ? "shrug" : "fists", look: 0 });
            S.pop("label", tBest - 2, 40, { x: 0, y: 2.5, z: -0.1, w: 1.3, h: 0.3, text: "BEST EXPERT", bg: GOLD, col: INK, hold: true }); S.pop("coin", tLuck - 6, 26, { x: 0.55, y: 2.0, z: 0.0, w: 0.24, h: 0.24, rise: 0.8 });
            S.pop("label", tLuck, 30, { x: 0, y: 2.5, z: -0.05, w: 1.0, h: 0.32, text: "= LUCK", bg: RED, col: "#ffffff", hold: true }); } },
        // 24 · The deck just never charged a fee.: his $ tip-sheet stall; a giant card slaps down on the table — FREE!
        { set: "hall", word: [15, "The", 1], light: "interior", steady: true, cam: CAM.fit([0, 1.35, 0.4], { w: 2.6, a0: 8, a1: 2, e0: 4, e1: 3, push: 0.08 }),
          act: (S, u, f) => { S.actor("pundit", { x: 0, z: -0.4, expr: f > tFee ? "dazed" : "nervous", prop: "hold", look: 0 }); S.pop("label", tThe2, 60, { x: -0.6, y: 2.45, z: 0.0, w: 1.4, h: 0.32, text: "$ SUBSCRIPTION", bg: CREAM, col: RED, hold: true });
            const k = E.prog(f, tFee - 12, tFee); H.hero.visible = true; H.hero.scale.setScalar(2.2); H.hero.position.set(0.1, E.lerp(3.4, 0.86, k * k), 0.9); H.hero.rotation.set(-Math.PI / 2 * E.ss(k), 0, 0.2 * (1 - k));
            S.kick(tFee, 0.32); S.pop("impact", tFee, 30, { x: 0.3, y: 1.8, z: 1.0, w: 1.3, h: 0.5, text: "FREE!" }); S.pop("burst", tFee, 18, { x: 0, y: 0.9, z: 1.0, w: 1.4, h: 0.6 }); } },
        // 25 · Follow…: calm golden office, Cowles smiles and points up at the follow card, framed low
        { set: "office", word: [16, "Follow,"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0, 2.2, -1.2], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.sign.rotation.y = Math.PI; S.actor("cowles", { x: 0, z: -1.7, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
