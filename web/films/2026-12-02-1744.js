// "The Hole in the Ground" — the Poseidon nickel bubble, Western Australia, 1969-70.
// Sources: TIME 24 Oct 1969 ("Australia: Nickel and Dime Boom": Ken Shirley, 40 years prospecting for gold; brokers screaming for
// shares; secretaries in the gallery; ~$35 after the 3.5% assay), The Spectator 28 Mar 1970 (single borehole 3.56%; clerks, typists
// rushed to buy), State Library of WA (Ken Shirley; boom; delisted 1976, Western Mining took over), WA heritage register (production
// 1974, ore not as rich as first thought), Wikipedia (Poseidon bubble; Windarra Nickel Mine: receivership Sept 1976, mined to 1991),
// Firstlinks, Mining Journal, Winton (80c -> $280 Feb 1970; Canadian strike).
// Invented for illustration: Dottie the typist, the coat at the flea market, the kite on a string tied to the rock.
// Worlds: red-dirt outback drill camp (ute, tent, drill rig, POSEIDON N.L.); 1969 exchange floor with gold carpet and a chalk price
// board; a 1960s typing pool; a night flea market with string lights (analogy); a sky-blue kite stage (metaphor: the PRICE kite on a
// string tied to the nickel rock, a hole in the floor); the 1974 Windarra mine (headframe, rails, ore cart).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const PI = Math.PI;
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#c8392f", GREEN = "#2f7a4a", NICK = "#8fa3a0", DIRT = "sand:#c4643a";
  const SKY = K.backdrop("#6cc4ee"), DARK = K.backdrop("#2c3550");

  const tt = (B, s, bg, fg, pw, ph, font = "Arial") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = Math.max(6, Math.min(16, h * 0.06)); g.strokeRect(10, 10, w - 20, h - 20);
    const lines = s.split("\n"); let fs = Math.round((h * 0.56) / lines.length); g.font = `bold ${fs}px ${font}`;
    const mw = Math.max(...lines.map((l) => g.measureText(l).width)); if (mw > w * 0.86) fs = Math.floor((fs * w * 0.86) / mw);
    g.font = `bold ${fs}px ${font}`; g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12 + 4));
    const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const center = (c, txt, x, y, fs, col, font = "Arial") => { c.fillStyle = col; c.font = `bold ${fs}px ${font}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, x, y); };
  const fit = (c, txt, x, y, fs, maxw, col, font = "Arial Black") => { c.font = `bold ${fs}px ${font}`; const m = c.measureText(txt).width; if (m > maxw) fs = Math.floor((fs * maxw) / m); center(c, txt, x, y, fs, col, font); };

  // the exchange's chalk board: q.p = Poseidon price text, q.c = its colour, q.note = status line
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#1f3a2e"; c.fillRect(0, 0, w, h); c.strokeStyle = "#8a6a3a"; c.lineWidth = 26; c.strokeRect(0, 0, w, h);
    c.fillStyle = "rgba(242,193,78,0.22)"; c.fillRect(30, 30, w - 60, h * 0.56);
    fit(c, "POSEIDON", w / 2, h * 0.13, Math.round(h * 0.12), w * 0.8, "#ffffff", "Arial Black"); fit(c, q.p ?? "80¢", w / 2, h * 0.38, Math.round(h * 0.26), w * 0.86, q.c ?? "#ffffff", "Arial Black");
    c.strokeStyle = "rgba(240,240,230,0.5)"; c.lineWidth = 5; for (const y of [0.62, 0.8]) { c.beginPath(); c.moveTo(30, h * y); c.lineTo(w - 30, h * y); c.stroke(); }
    fit(c, "NICKEL EXPL.  " + (q.p2 ?? "40¢"), w / 2, h * 0.71, Math.round(h * 0.08), w * 0.84, "#d8d4c0", "Arial");
    fit(c, q.note ?? "GOLD MINES  1.10", w / 2, h * 0.89, Math.round(h * 0.08), w * 0.84, q.nc ?? "#d8d4c0", "Arial"); };
  // the coat's price tag
  const tagPaint = (c, w, h, q) => { c.fillStyle = "#fff3c4"; c.fillRect(0, 0, w, h); fit(c, q.p ?? "$1", w / 2, h * 0.55, Math.round(h * 0.62), w * 0.84, q.c ?? INK); };

  // outback ground: red dirt over the desert landscape, no mesas
  const outback = (B, seed) => {
    B.set.landscape({ kind: "desert", count: 0, mountains: false, hills: true, seed });
    B.box(80, 0.02, 80, DIRT, 0, 0, -10, { cast: false });
    const sp = [[-3.4, -3.2], [3.6, -4.6], [-5.2, -7.5], [5.8, -2.4], [-1.8, -9.5], [7.5, -8], [-7.5, -3.6], [2.4, -11]];
    sp.forEach(([x, z], i) => B.prop.bush({ x, z, col: i % 2 ? "#9aa04a" : "#7f8a3c" }));
    B.prop.tree({ x: -6.5, z: -6.5, kind: "bare" }); B.prop.tree({ x: 8.5, z: -10, kind: "oak" }); B.prop.tree({ x: -10, z: -14, kind: "oak" });
    [[4.6, -6.5, 0.7], [-4.4, -11, 1.0], [9, -5, 0.5]].forEach(([x, z, r], i) => B.prop.rock({ x, z, r, seed: i + 3, col: "#9a4a2a" }));
  };

  return {
    cast: {
      ken: { jacket: "#c8a46a", pants: "#6a5a40", boots: "#4a3020", hat: "cowboy", capColor: "#7a5a3a", skin: "#d89a6a", moustache: "#9a9088", buttons: "#5a4030" },
      dottie: { jacket: "#2fa4a8", dress: "#2fa4a8", pants: "#2fa4a8", boots: "#f4efe2", hat: "hair", hair: "#c8642a", skin: "#f5d2b4", buttons: "#ffffff" },
      broker: { jacket: "#2a3550", pants: "#2a3550", boots: "#141418", hat: "hair", hair: "#3a2a1a", skin: "#ecc0a0", buttons: "#f4efe2" },
      broker2: { jacket: "#5a3a2a", pants: "#3a2a20", boots: "#141418", hat: "hair", hair: "#1a1410", skin: "#c88a60", moustache: "#1a1410", buttons: GOLD },
      receiver: { jacket: "#5a5e66", pants: "#4a4e56", boots: "#141418", hat: "bowler", capColor: "#1a1a1e", skin: "#efc8a8", buttons: "#d8d8d8", build: "stout" },
      bidder: { jacket: "#b84a6a", pants: "#3a3a52", boots: "#2a1a14", hat: "cap", cap: "#f2c14e", skin: "#f0c8a0" },
      bidder2: { jacket: "#4a7a3a", pants: "#5a4a3a", boots: "#2a1a14", hat: "beanie", cap: "#c8392f", pom: "#ffffff", skin: "#b8784a", build: "stout" },
    },
    sets: {
      // 1969: the red-dirt outback near Windarra — Ken's ute and tent, Poseidon's drill rig, nickel rocks
      outback: (B) => {
        outback(B, 7);
        B.prop.car({ x: -3.2, z: -2.6, ry: 0.35, col: "#e2dccb" }); B.cone(1.1, 1.5, "#d8c8a0", 3.4, 0, -4.0, { seg: 4 });
        // drill rig (right)
        const rig = B.grp(2.0, 0, -2.6, 0, 1);
        for (const sx of [-0.55, 0.55]) B.box(0.14, 4.6, 0.14, "metal:#c8392f", sx, 0, 0, { in: rig });
        for (const y of [1.2, 2.4, 3.6]) B.box(1.3, 0.1, 0.1, "metal:#c8392f", 0, y, 0, { in: rig });
        B.box(1.5, 0.3, 0.6, "metal:#3a3a40", 0, 4.6, 0, { in: rig });
        H.hammer = B.dyn(B.box(0.38, 0.6, 0.38, "metal:#5a5e66", 2.0, 1.0, -2.6));
        B.cyl(0.07, 0.07, 1.0, "#3a3a40", 2.0, 0, -2.6);
        B.plate(1.4, 0.4, tt(B, "POSEIDON N.L.", "#f2c14e", INK, 1.4, 0.4), 2.0, 2.0, -2.5, { d: 0.03, edge: INK });
        // nickel rocks (left, near the camera)
        H.nrocks = [[-0.6, -0.6, 0.32], [-0.2, -0.9, 0.22], [-0.95, -1.0, 0.2]].map(([x, z, r], i) => B.prop.rock({ x, z, r, seed: i + 11, col: NICK }));
        H.chip = B.dyn(B.ball(0.09, NICK, -0.5, 0.2, -0.5, { sy: 0.7 }));
        // assay card on a crate
        B.prop.crate({ x: 0.8, z: -1.3, size: 0.7 });
        H.assay = B.dyn(B.plate(0.8, 0.5, tt(B, "ASSAY\n3.5% NICKEL", "#ffffff", GREEN, 0.8, 0.5), 0.8, 1.0, -1.0, { d: 0.02, edge: GREEN })); H.assay.visible = false;
        B.lamp(-1.6, 0.6, -0.6, "#ff8a3a", 1.6, 6);
        B.cone(0.25, 0.4, "#ff9a3a", -1.6, 0, -0.6, { seg: 6 });
      },
      // 1969 exchange floor: gold carpet, panelled walls, the chalk price board, a raised gallery on the left
      exchange: (B) => {
        B.set.room({ style: "bank", w: 12, d: 9, h: 5.2, door: false, wall: "panel:#7a5236", floor: "carpet:#c9a44a", windows: [-4.4, 4.4] });
        H.board = live(B, 3.0, 3.0, 0.6, 2.6, -4.35, boardPaint, { frame: "#6a4a2a", init: {} });
        B.plate(3.2, 0.5, tt(B, "STOCK EXCHANGE", "#2a1a10", GOLD, 3.2, 0.5, "Georgia"), 0.6, 4.75, -4.38, { d: 0.02, edge: GOLD });
        B.box(3.4, 0.8, 2.6, "panel:#5a3a24", -3.8, 0, -1.6); B.box(3.4, 0.6, 0.08, "metal:#c9a44a", -3.8, 0.8, -0.32);
        B.plate(1.4, 0.32, tt(B, "GALLERY", "#2a1a10", GOLD, 1.4, 0.32), -3.8, 0.5, -0.26, { d: 0.02 });
        for (const x of [0.2, 2.6]) { B.prop.desk({ x, z: -2.2, w: 1.5, col: "floor:#6a4630" }); B.prop.phone({ x: x + 0.4, y: 0.78, z: -2.1 }); }
        B.lamp(0, 4.6, 0, "#fff0d0", 4, 14);
      },
      // a 1960s typing pool: orange wallpaper, rows of typewriters, the newspaper, a globe
      typing: (B) => {
        B.set.room({ style: "office", w: 8, d: 6, h: 3.2, door: false, wall: "wallpaper:#e0903a", floor: "tiles:#efe6d2:#3a8a8a", windows: [-2.2, 2.2] });
        const tw = (x, z) => { B.prop.desk({ x, z, w: 1.3, col: "#e8e0d0" }); B.box(0.46, 0.14, 0.34, "#3a8a8a", x, 0.78, z + 0.05); B.box(0.5, 0.06, 0.1, "#2a2a30", x, 0.92, z - 0.06); B.plate(0.3, 0.2, "#fbf8ee", x, 1.05, z - 0.1, { d: 0.01 }); };
        tw(0, -1.0); tw(-2.4, -2.0); tw(2.4, -2.0);
        H.paper = B.dyn(B.plate(0.56, 0.72, tt(B, "STRIKE\nSHUTS\nCANADA\nNICKEL", "#f2ede0", INK, 0.56, 0.72, "Georgia"), 0.75, 1.15, -0.95, { d: 0.01, edge: "#b8b0a0" }));
        B.prop.globe({ x: -0.7, y: 0.78, z: -1.0 }); H.globe = B.prop.globe({ x: -3.1, y: 0, z: 1.4, s: 2.2 });
        B.prop.clock({ x: 0, y: 2.5, z: -2.92, r: 0.28 }); B.plate(1.3, 0.4, tt(B, "TYPING POOL", "#3a8a8a", "#ffffff", 1.3, 0.4), 1.8, 2.5, -2.94, { d: 0.02 });
        B.prop.lamp({ kind: "hang", x: 0, y: 3.2, z: -1.0, col: "#3a8a8a", cord: 0.7, glow: "#ffe2a0" });
      },
      // night flea market (analogy): string lights, stalls, a coat on a rack with a price tag
      market: (B) => {
        B.set.landscape({ kind: "meadow", count: 0, mountains: false, seed: 3 });
        B.box(30, 0.02, 20, "cobble", 0, 0, -3, { cast: false });
        B.facade({ style: "brick", w: 6, x: -4, z: -6.5, seed: 21, lit: true }); B.facade({ style: "village", w: 6, x: 3.2, z: -6.5, seed: 22, lit: true });
        for (const [x, c] of [[-2.6, "#c8392f"], [2.8, "#2f6ab5"]]) { B.prop.table({ x, z: -2.6, w: 1.6, d: 0.8, h: 0.8, col: "#8a6a4a" }); B.box(1.8, 0.06, 1.0, "stripes:" + c + ":#f4efe2", x, 2.3, -2.6); for (const sx of [-0.8, 0.8]) B.box(0.06, 2.3, 0.06, "#5a3a24", x + sx, 0, -2.2); B.prop.crate({ x: x + 0.4, z: -2.0, size: 0.5 }); }
        B.box(9, 0.02, 0.02, "#3a3a3a", 0, 3.2, -1.6); for (let i = 0; i < 11; i++) B.ball(0.07, i % 2 ? "#ffe08a" : "#ff9ad0", -4 + i * 0.8, 3.05 - 0.12 * Math.sin((i / 10) * PI), -1.6, { cast: false });
        // coat rack
        B.cyl(0.04, 0.04, 2.0, "#2a2a30", 0, 0, -1.8); B.box(1.0, 0.04, 0.04, "#2a2a30", 0, 1.95, -1.8);
        const coat = B.grp(0, 0.85, -1.75, 0, 1); B.box(0.62, 1.05, 0.16, "#7a4a2a", 0, 0, 0, { in: coat }); B.box(0.22, 0.25, 0.17, "#5a3420", 0, 0.82, 0, { in: coat });
        for (const sx of [-0.38, 0.38]) B.box(0.16, 0.85, 0.15, "#7a4a2a", sx, 0.15, 0, { in: coat }); for (let i = 0; i < 3; i++) B.ball(0.03, GOLD, 0, 0.75 - i * 0.25, 0.09, { in: coat });
        H.tag = live(B, 0.5, 0.28, 0.42, 1.55, -1.6, tagPaint, { frame: INK, init: {} });
        B.lamp(0, 3.0, 0.5, "#ffd8a0", 3.2, 10); B.lamp(-3, 2.6, -2, "#ff9ad0", 1.4, 6);
      },
      // kite stage (metaphor): the nickel rock on a pedestal, the PRICE kite on a string, a hole in the floor
      kite: (B) => {
        B.set.stage({ floor: "#2f5a7a", back: "#6cc4ee" });
        B.prop.pedestal({ x: -0.9, z: -0.4, r: 0.75, h: 0.6, col: "#f4efe2", trim: GOLD });
        B.prop.rock({ x: -0.9, y: 0.6, z: -0.4, r: 0.55, seed: 4, col: NICK });
        for (let i = 0; i < 5; i++) B.ball(0.05, "#e8f4f0", -1.15 + i * 0.13, 0.95 + (i % 2) * 0.12, -0.05, { cast: false });
        B.plate(1.5, 0.42, tt(B, "NICKEL IN\nTHE GROUND", "#ffffff", GREEN, 1.5, 0.42), -0.9, 0.3, 0.38, { d: 0.02 });
        H.kite = B.dyn(B.grp(0.9, 3.5, -0.3, 0, 1));
        const dia = B.box(0.95, 0.95, 0.04, "#f2c14e", 0, -0.475, 0, { in: H.kite }); dia.rotation.z = PI / 4;
        B.box(0.05, 1.3, 0.05, "#7a4a2a", 0, -0.65, 0.03, { in: H.kite });
        B.plate(0.86, 0.3, tt(B, "PRICE", RED, "#ffffff", 0.86, 0.3), 0, 0, 0.06, { in: H.kite, d: 0.02 });
        for (let i = 0; i < 4; i++) B.box(0.16, 0.08, 0.02, ["#c8392f", "#2f6ab5", "#4fd18b", "#ffffff"][i], 0.05 * (i % 2), -1.05 - i * 0.22, 0.02, { in: H.kite });
        H.string = B.dyn(B.box(0.025, 1, 0.025, "#f4efe2", 0, 0, 0)); H.string.geometry.translate(0, -0.5, 0);
        H.hole = B.cyl(0.62, 0.62, 0.03, "#140e0c", 1.0, 0.03, 0.7, { seg: 28 }); B.cyl(0.74, 0.8, 0.06, "dirt", 1.0, -0.03, 0.7, { seg: 28 });
        H.clouds = [[-2.2, 5.0, -2.0], [2.6, 5.8, -2.4]].map(([x, y, z], i) => B.dyn(B.grp(x, y, z, 0, 0.5))); H.clouds.forEach((g, i) => { for (let k = 0; k < 4; k++) B.ball(0.5, "#ffffff", (k - 1.5) * 0.6, 0.15 * (k % 2), 0, { in: g, sy: 0.7 }); });
        B.lamp(0, 7, 5, "#fffbe8", 6, 22);
      },
      // 1974: the Windarra mine — headframe, rails, an ore cart, a tailings heap
      mine: (B) => {
        outback(B, 12);
        const hf = B.grp(-1.2, 0, -3.6, 0, 1);
        for (const sx of [-1, 1]) { const l = B.box(0.18, 6.2, 0.18, "metal:#5a5e66", sx * 1.0, 0, 0, { in: hf }); l.rotation.z = sx * 0.12; }
        for (const y of [1.6, 3.2, 4.6]) B.box(2.2 - y * 0.2, 0.12, 0.12, "metal:#5a5e66", 0, y, 0, { in: hf });
        B.cyl(0.7, 0.7, 0.12, "metal:#c8392f", 0, 5.6, 0.1, { in: hf, rx: PI / 2, seg: 24 });
        B.box(3.2, 2.0, 2.2, "metal:#9aa0a8", 2.4, 0, -4.4); B.plate(2.2, 0.5, tt(B, "WINDARRA", "#2f5a7a", "#ffffff", 2.2, 0.5), 2.4, 1.6, -3.28, { d: 0.03 });
        B.cone(2.6, 2.2, "sand:#b88a6a", -5.2, 0, -6.0, { seg: 10 });
        for (const z of [-0.9, -0.3]) B.box(16, 0.06, 0.08, "metal:#6a6a72", 0, 0.02, z);
        for (let i = 0; i < 14; i++) B.box(0.18, 0.04, 1.0, "planks:#6a4a30", -7 + i * 1.0, 0, -0.6);
        H.cart = B.dyn(B.grp(-1.0, 0, -0.6, 0, 1)); B.box(1.1, 0.6, 0.8, "metal:#7a5a3a", 0, 0.2, 0, { in: H.cart });
        for (const sx of [-0.35, 0.35]) for (const sz of [-0.3, 0.3]) B.cyl(0.14, 0.14, 0.06, "#2a2a30", sx, 0.14, sz, { in: H.cart, rx: PI / 2 });
        for (let i = 0; i < 6; i++) B.ball(0.17, NICK, -0.3 + (i % 3) * 0.3, 0.85, -0.15 + Math.floor(i / 3) * 0.3, { in: H.cart, sy: 0.8 });
      },
    },
    shots: (() => {
      const tNick0 = W(0, "nickel."), tThat = W(0, "That"), tProb = W(0, "problem.");
      const tNine1 = W(1, "Nineteen"), tKen = W(1, "Ken"), tGold1 = W(1, "Gold"), tSpots = W(1, "spots"), tOut = W(1, "outback.");
      const tTiny = W(2, "tiny"), tPos2 = W(2, "Poseidon,"), tDrills = W(2, "drills:"), tThree = W(2, "three"), tNick2 = W(2, "nickel!");
      const tCan = W(3, "Canadian"), tStrike = W(3, "strike"), tWorld = W(3, "world"), tShort = W(3, "short");
      const tDottie = W(4, "Dottie,"), tTypist = W(4, "typist."), tPos4 = W(4, "Poseidon"), tUnder = W(4, "under");
      const tWeeks = W(5, "weeks,"), tThirty = W(5, "thirty."), tBrokers = W(5, "Brokers"), tScream = W(5, "screaming");
      const tFeb = W(6, "February,"), tTwo = W(6, "two"), tShare6 = W(6, "share.");
      const tLose = W(7, "lose"), tReal7 = W(7, "real");
      const tTwenty = W(8, "twenty"), tCoat1 = W(8, "coat."), tStreet = W(8, "street"), tBids = W(8, "bids"), tThou = W(8, "thousand");
      const tPrice9 = W(9, "price"), tGround9 = W(9, "ground."), tBought = W(9, "bought"), tImag = W(9, "imagined.");
      const tMine10 = W(10, "mine"), tPoorer = W(10, "poorer"), tCheaper = W(10, "cheaper");
      const tNine11 = W(11, "nineteen"), tRecv = W(11, "receivership.");
      const tReal12 = W(12, "real."), tYears = W(12, "years.");
      const tOnly = W(13, "Only"), tHole = W(13, "hole"), tGround = W(13, "ground.");
      const rig = (f, on = true) => { if (on) H.hammer.position.y = 1.0 + 0.9 * Math.abs(Math.sin(f * 0.18)); };
      const boardAt = (p, c, extra = {}) => H.board.draw({ p, c, ...extra });
      // kite: height h (y of the kite's top), string from the rock to the kite's tail
      const kiteAt = (x, y, sway = 0, f = 0) => { H.kite.position.set(x, y, -0.3); H.kite.rotation.z = sway * Math.sin(f * 0.15);
        const ax = -0.9, ay = 1.15, az = -0.4, bx = x, by = y - 0.95, dx = bx - ax, dy = by - ay, L = Math.max(0.05, Math.hypot(dx, dy));
        H.string.position.set(bx, by, az + 0.05); H.string.scale.set(1, L, 1); H.string.rotation.z = Math.atan2(-dx, dy); };
      const climb = [0.8, 1.2, 6.6, 12, 21, 35];
      return [
        // 0 · frame 0: Ken's shovel bites the red dirt, a green-grey chip flies up — REAL NICKEL
        { set: "outback", f: 0, light: "desert", cam: CAM.fit([-0.5, 1.1, -0.9], { w: 2.4, a0: -18, a1: -6, elev: 8, push: 0.12 }),
          act: (S, u, f) => { rig(f); S.actor("ken", { x: -0.15, z: -1.45, expr: "stern", prop: ["shovel", 0.5 + 0.5 * Math.sin(f * 0.35)], look: -0.3 }); S.kick(2, 0.1);
            const k = E.prog(f, 0, 18); H.chip.position.set(E.lerp(-0.5, -0.4, k), 0.2 + 1.6 * Math.sin(k * PI) * (1 - 0.3 * k), -0.5);
            S.pop("puff", 0, 16, { x: -0.5, y: 0.2, z: -0.4, w: 0.9, h: 0.5 }); S.pop("sparks", 8, 16, { x: -0.45, y: 1.3, z: -0.4, w: 0.8, h: 0.6 });
            S.pop("label", tNick0 - 3, 30, { x: -0.5, y: 2.45, z: -0.6, w: 1.5, h: 0.4, text: "REAL NICKEL", bg: GREEN, col: "#ffffff" }); } },
        // 1 · That was the problem.: close on Ken, grin -> shock, a red ! pops
        { set: "outback", word: [0, "That"], lead: 3, light: "desert", cam: CAM.fit([-0.15, AH + 0.05, -1.45], { w: 1.4, a0: 10, a1: 4, elev: 2, push: 0.12 }),
          act: (S, u, f) => { rig(f); S.actor("ken", { x: -0.15, z: -1.45, expr: f < tProb ? "grin" : "shock", prop: "hold", look: 0 }); S.kick(tProb, 0.12);
            S.pop("exclaim", tProb, 30, { x: 0.35, y: AH + 0.55, z: -1.3, w: 0.3, h: 0.5, hold: true }); } },
        // 2 · Nineteen sixty-nine.: whip to the wide outback — ute, tent, rig, red dirt
        { set: "outback", beat: 1, trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0, 1.8, -2.4], { w: 7.2, a0: -14, a1: -6, elev: 8, push: 0.05 }),
          act: (S, u, f) => { rig(f); S.actor("ken", { x: -1.0, z: -1.6, mode: "stroll", phase: f * 0.05, expr: "neutral", look: 0.3 });
            S.pop("label", tNine1 - 2, 40, { x: 0, y: 3.6, z: -1.8, w: 2.6, h: 0.46, text: "1969 · W. AUSTRALIA", bg: GOLD, col: INK }); } },
        // 3 · Gold hunter Ken Shirley: medium — Ken leaning on his shovel, name label
        { set: "outback", word: [1, "Gold"], lead: 3, light: "golden", cam: CAM.fit([-0.6, 1.35, -1.6], { w: 2.0, a0: 14, a1: 6, elev: 3, push: 0.08 }),
          act: (S, u, f) => { rig(f); S.actor("ken", { x: -0.6, z: -1.6, expr: "smile", prop: ["shovel", 0.2], look: 0.2 });
            S.pop("label", tKen - 3, 48, { x: -0.6, y: AH + 0.85, z: -1.4, w: 1.5, h: 0.38, text: "KEN SHIRLEY", bg: "#ffffff", col: INK, hold: true });
            S.pop("label", tGold1 - 2, 30, { x: -0.6, y: AH + 1.3, z: -1.4, w: 1.3, h: 0.32, text: "GOLD HUNTER", bg: GOLD, col: INK }); } },
        // 4 · spots nickel in the Australian outback.: insert — the green-grey rocks glint in the red dirt
        { set: "outback", word: [1, "spots"], lead: 3, trans: "dissolve", steady: true, coc: 11, light: "golden", cam: CAM.fit([-0.55, 0.35, -0.8], { w: 1.3, a0: -6, a1: 4, elev: 22, push: 0.1 }),
          act: (S, u, f) => { S.pop("stars", tSpots, 28, { x: -0.5, y: 0.55, z: -0.6, w: 0.9, h: 0.6 }); S.pop("label", tSpots + 8, 40, { x: -0.55, y: 0.95, z: -0.5, w: 0.8, h: 0.26, text: "NICKEL?", bg: "#ffffff", col: GREEN }); } },
        // 5 · His tiny company, Poseidon, drills: cut to the rig pounding, POSEIDON N.L.
        { set: "outback", beat: 2, light: "desert", cam: CAM.fit([2.0, 2.0, -2.6], { w: 3.0, a0: -10, a1: -2, elev: 4, push: 0.08 }),
          act: (S, u, f) => { rig(f); for (let k = 0; k < 8; k++) S.kick(tDrills + k * 17, 0.04); S.actor("ken", { x: 1.0, z: -1.9, expr: "grin", prop: "point", look: 0.5 });
            S.pop("label", tTiny - 2, 34, { x: 2.0, y: 3.4, z: -2.3, w: 1.6, h: 0.4, text: "TINY COMPANY", bg: "#ffffff", col: INK });
            S.pop("puff", tDrills, 18, { x: 2.0, y: 0.2, z: -2.3, w: 1.2, h: 0.5 }); } },
        // 6 · three and a half percent nickel!: smash — the assay card slaps onto the crate, Ken whoops
        { set: "outback", word: [2, "three"], lead: 2, trans: "smash", light: "desert", cam: CAM.fit([0.55, 1.3, -1.2], { w: 1.8, a0: 12, a1: 6, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.assay.visible = true; const k = E.back(E.prog(f, tThree - 2, tThree + 6)); H.assay.scale.setScalar(Math.max(0.01, k));
            S.actor("ken", { x: 0.0, z: -1.5, expr: "laugh", prop: "up", look: 0.4 }); S.pop("burst", tThree, 20, { x: 0.8, y: 1.3, z: -0.9, w: 1.2, h: 1.0 });
            S.pop("confetti", tNick2 - 2, 26, { x: 0.4, y: 2.2, z: -1.0, w: 2.0, h: 1.4, pop: false }); } },
        // 7 · A Canadian strike: whip to the typing pool — Dottie holds the paper, the headline
        { set: "typing", beat: 3, trans: "whip", dir: -1, steady: true, coc: 10, light: "office", cam: CAM.fit([0.75, 1.15, -0.95], { w: 1.0, a0: 6, a1: 0, elev: 2, push: 0.1 }),
          act: (S, u, f) => { S.pop("label", tStrike - 2, 30, { x: 0.75, y: 1.62, z: -0.85, w: 0.6, h: 0.18, text: "STRIKE!", bg: RED, col: "#ffffff" }); } },
        // 8 · has the world short of nickel.: the big globe spins, SHORT OF NICKEL, arrow down
        { set: "typing", word: [3, "world"], lead: 3, light: "office", cam: CAM.fit([-3.1, 1.4, 1.4], { w: 1.8, a0: -12, a1: 4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.globe.sph.rotation.y = f * 0.08; S.pop("label", tShort - 3, 34, { x: -3.1, y: 2.4, z: 1.7, w: 1.5, h: 0.36, text: "SHORT OF NICKEL", bg: "#ffffff", col: RED });
            S.pop("arrow", tShort, 24, { x: -2.3, y: 1.6, z: 1.7, w: 0.3, h: 0.5, dir: "down" }); } },
        // 9 · Imagine you're Dottie, a typist.: Dottie at her typewriter turns to us
        { set: "typing", beat: 4, trans: "dissolve", light: "office", cam: CAM.fit([0, 1.35, -1.3], { w: 2.2, a0: -10, a1: -2, elev: 5, push: 0.08 }),
          act: (S, u, f) => { S.actor("dottie", { x: 0, z: -1.65, expr: f < tDottie ? "neutral" : "smile", prop: f < tTypist ? null : "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.5), look: 0 });
            for (let i = 0; i < 6; i++) S.sfx("sweat", W(4, "Imagine") + i * 4);
            S.pop("label", tDottie - 3, 46, { x: 0, y: AH + 0.9, z: -1.4, w: 1.4, h: 0.4, text: "YOU: DOTTIE", bg: GOLD, col: INK, hold: true }); } },
        // 10 · Poseidon is under a dollar.: whip to the exchange — the chalk board: POSEIDON 80¢
        { set: "exchange", word: [4, "Poseidon"], lead: 3, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.6, 2.6, -4.3], { w: 3.4, a0: -8, a1: 0, elev: -4, push: 0.08 }),
          act: (S, u, f) => { boardAt("80¢", "#ffffff"); S.pop("label", tUnder - 2, 30, { x: 0.6, y: 0.85, z: -4.0, w: 1.4, h: 0.4, text: "UNDER $1", bg: "#ffffff", col: INK }); } },
        // 11 · Within weeks, over thirty.: the price climbs on the board, chalk flying, arrows up
        { set: "exchange", beat: 5, steady: true, coc: 10, light: "interior", cam: CAM.fit([0.6, 3.0, -4.3], { w: 2.5, a0: 6, a1: 0, elev: -2, push: 0.1 }),
          act: (S, u, f) => { const n = Math.min(climb.length - 1, Math.floor(E.prog(f, S.a + 4, tThirty + 2) * (climb.length - 1) + 1e-6)); const v = climb[n];
            boardAt(v < 1 ? Math.round(v * 100) + "¢" : "$" + (v % 1 ? v.toFixed(2) : v), n > 0 ? "#7dff9a" : "#ffffff");
            for (let i = 1; i < climb.length; i++) { const fi = Math.round(E.lerp(S.a + 4, tThirty + 2, i / (climb.length - 1))); S.pop("arrow", fi, 10, { x: 1.45, y: 3.0, z: -4.1, w: 0.3, h: 0.5, dir: "up" }); }
            S.kick(tThirty, 0.08); } },
        // 12 · Brokers are screaming for shares.: wide floor — brokers yell into phones, Dottie waves from the gallery
        { set: "exchange", word: [5, "Brokers"], lead: 3, light: "interior", cam: CAM.fit([1.05, 1.75, -1.35], { w: 2.9, a0: 10, a1: 4, elev: 4, push: 0.06 }),
          act: (S, u, f) => { boardAt("$35", "#7dff9a"); S.actor("broker", { x: 0.4, z: -1.5, expr: "laugh", prop: "up", tilt: 4 * Math.sin(f * 0.6) }); S.actor("broker2", { x: 1.7, z: -1.2, expr: "stern", prop: "fists", tilt: -4 * Math.sin(f * 0.6) });
            S.say("BUY POSEIDON!", tScream - 6, 40, { x: 0.5, y: 2.2, z: -1.2, w: 1.6, h: 0.46, tail: "right" }); } },
        // 13 · By February,: flash (time jump) — the board reads $280, confetti, FEB 1970
        { set: "exchange", beat: 6, trans: "flash", light: "golden", cam: CAM.fit([0.6, 2.7, -4.3], { w: 3.6, a0: 10, a1: 2, elev: -3, push: 0.08 }),
          act: (S, u, f) => { boardAt("$280", GOLD, { p2: "$9", note: "EVERYONE BUYING NICKEL", nc: "#7dff9a" }); S.pop("label", tFeb - 2, 40, { x: 0.6, y: 4.5, z: -4.0, w: 1.6, h: 0.4, text: "FEB 1970", bg: GOLD, col: INK });
            S.pop("confetti", tTwo, 40, { x: 0.6, y: 3.6, z: -3.9, w: 4.0, h: 2.0, pop: false }); S.kick(tTwo, 0.1); } },
        // 14 · dollars a share.: close on Dottie in the gallery — jaw drops, dollars rise
        { set: "exchange", word: [6, "dollars"], lead: 3, light: "golden", cam: CAM.fit([-3.8, 0.8 + AH, -1.0], { w: 1.4, a0: -10, a1: -4, elev: 2, push: 0.12 }),
          act: (S, u, f) => { S.actor("dottie", { x: -3.8, y: 0.8, z: -1.0, expr: "shock", prop: "hold", look: 0.2 });
            for (let i = 0; i < 3; i++) S.pop("dollar", tShare6 - 8 + i * 4, 20, { x: -4.2 + i * 0.4, y: 0.8 + AH + 0.5, z: -0.8, w: 0.25, h: 0.25, rise: 0.5 }); } },
        // 15 · So how do you lose money on real nickel?: dissolve to the outback at night — Ken by the rocks, a big ?
        { set: "outback", beat: 7, trans: "dissolve", light: "night", cam: CAM.fit([-0.5, 1.3, -1.2], { w: 2.4, a0: 14, a1: 6, elev: 5, push: 0.08 }),
          act: (S, u, f) => { S.actor("ken", { x: -0.2, z: -1.5, expr: "nervous", prop: "chin", look: -0.3 }); S.pop("glow", S.a, 80, { x: -1.6, y: 0.6, z: -0.6, w: 1.0, h: 0.8, pop: false, hold: true });
            S.pop("question", tLose - 4, 50, { x: 0.45, y: AH + 0.6, z: -1.3, w: 0.45, h: 0.65, hold: true }); S.pop("label", tReal7 - 3, 26, { x: -0.6, y: 0.85, z: -0.5, w: 0.9, h: 0.3, text: "REAL", bg: GREEN, col: "#ffffff" }); } },
        // 16 · You see, you find twenty dollars in an old coat.: whip to the night flea market — Dottie finds a $20 in the coat
        { set: "market", beat: 8, trans: "whip", dir: 1, light: "night", cam: CAM.fit([0.1, 1.4, -1.6], { w: 2.3, a0: -12, a1: -4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.tag.draw({ p: "$1" }); S.actor("dottie", { x: -0.6, z: -1.3, expr: f < tTwenty ? "neutral" : "grin", prop: f < tTwenty ? "point" : "up", look: 0.4 });
            S.pop("bill", tTwenty - 2, 30, { x: -0.3, y: 1.9, z: -1.1, w: 0.4, h: 0.25, rise: 0.3, hold: true }); S.pop("label", tTwenty + 4, 30, { x: -0.6, y: 2.55, z: -1.1, w: 0.8, h: 0.34, text: "$20!", bg: GREEN, col: "#ffffff" }); } },
        // 17 · So the street bids a thousand for the coat.: the crowd raises hands — the tag flips $1 -> $1,000
        { set: "market", word: [8, "So"], lead: 3, light: "night", cam: CAM.fit([0.2, 1.5, -1.2], { w: 3.6, a0: 12, a1: 6, elev: 5, push: 0.06 }),
          act: (S, u, f) => { H.tag.draw(f < tThou ? { p: "$1" } : { p: "$1,000", c: RED }); S.actor("dottie", { x: -0.6, z: -1.3, expr: "shock", prop: "hold", look: 0.6 });
            const up = f >= tBids - 2; S.actor("bidder", { x: 1.0, z: -0.6, expr: "laugh", prop: up ? "up" : null, look: -0.6 }); S.actor("bidder2", { x: 1.8, z: -1.0, expr: "grin", prop: up ? "up" : null, look: -0.7 });
            S.actor("broker", { x: -1.7, z: -0.7, key: "b3", expr: "stern", prop: up ? "up" : null, look: 0.6 });
            S.say("A thousand!", tThou - 4, 36, { x: 1.3, y: 2.6, z: -0.5, w: 1.3, h: 0.42, tail: "left" }); S.pop("burst", tThou, 16, { x: 0.42, y: 1.55, z: -1.4, w: 0.8, h: 0.6 }); } },
        // 18 · The price wasn't buying nickel in the ground.: push THROUGH into the kite stage — rock on the pedestal, PRICE kite on its string
        { set: "kite", beat: 9, trans: "zoom", light: SKY, cam: CAM.fit([0, 2.2, -0.4], { w: 4.0, a0: -10, a1: -2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { kiteAt(0.9, 3.4 + 0.15 * Math.sin(f * 0.1), 0.06, f); S.pop("label", tPrice9 - 2, 40, { x: 1.9, y: 3.6, z: 0.0, w: 1.0, h: 0.34, text: "PRICE", bg: RED, col: "#ffffff" });
            S.pop("label", tGround9 - 3, 30, { x: -0.9, y: 2.2, z: 0.0, w: 1.3, h: 0.34, text: "VALUE", bg: GREEN, col: "#ffffff" }); } },
        // 19 · It bought the nickel people imagined.: wind gusts, the kite soars, dream clouds of nickel
        { set: "kite", word: [9, "It"], lead: 3, light: (u) => K.mixLight(SKY, "dream", u), cam: CAM.fit([0.4, 3.6, -0.4], { w: 4.4, a0: 8, a1: 2, elev: -2, push: 0.06 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, S.a, tImag + 6)); kiteAt(0.9 + 0.3 * k, 3.4 + 2.8 * k, 0.12, f); H.clouds.forEach((g, i) => (g.position.x += (i ? -1 : 1) * 0.6 * k));
            S.pop("speed", S.a + 2, 30, { x: -0.6, y: 4.0, z: 0.0, w: 1.6, h: 0.8, dir: 1 }); S.pop("stars", tImag - 4, 30, { x: 1.2, y: 6.0, z: -0.2, w: 1.6, h: 1.0 });
            S.pop("label", tImag - 3, 34, { x: 0.5, y: 5.0, z: 0.2, w: 1.5, h: 0.4, text: "IMAGINED", bg: "#b8a8f0", col: INK }); } },
        // 20 · Then the mine opens:: whip to Windarra, 1974 — the headframe, the WINDARRA shed
        { set: "mine", beat: 10, trans: "whip", dir: -1, light: "desert", cam: CAM.fit([0, 2.6, -3.2], { w: 6.6, a0: -12, a1: -4, elev: 6, push: 0.05 }),
          act: (S, u, f) => { H.cart.position.x = -1.0 + 1.5 * E.ss(u); S.pop("label", tMine10 - 3, 40, { x: -1.2, y: 6.6, z: -3.2, w: 1.0, h: 0.4, text: "1974", bg: GOLD, col: INK }); } },
        // 21 · poorer ore, cheaper nickel.: insert on the ore cart — POORER ORE, then NICKEL PRICE, both arrows down
        { set: "mine", word: [10, "poorer"], lead: 3, steady: true, coc: 10, light: "desert", cam: CAM.fit([0.5, 0.9, -0.6], { w: 1.8, a0: 10, a1: 4, elev: 10, push: 0.08 }),
          act: (S, u, f) => { H.cart.position.x = 0.5; S.pop("label", tPoorer - 2, 22, { x: 0.5, y: 1.55, z: -0.3, w: 1.2, h: 0.32, text: "POORER ORE", bg: "#ffffff", col: RED });
            S.pop("label", tCheaper - 2, 30, { x: 0.5, y: 1.55, z: -0.3, w: 1.4, h: 0.32, text: "NICKEL PRICE", bg: "#ffffff", col: RED }); S.pop("arrow", tPoorer, 40, { x: 1.35, y: 1.2, z: -0.2, w: 0.3, h: 0.5, dir: "down" }); } },
        // 22 · By nineteen seventy-six, the company is in receivership.: whip to the exchange in storm light — the receiver chalks it off
        { set: "exchange", beat: 11, trans: "whip", dir: 1, light: "storm", cam: CAM.fit([0.8, 2.4, -3.4], { w: 4.2, a0: -10, a1: -4, elev: 2, push: 0.06 }),
          act: (S, u, f) => { boardAt(f < tRecv - 2 ? "$280" : "—", f < tRecv - 2 ? "#ffffff" : RED, { note: f < tRecv - 2 ? "1976" : "IN RECEIVERSHIP", nc: f < tRecv - 2 ? "#d8d4c0" : "#ff8a7a" });
            S.actor("receiver", { x: 2.0, z: -2.9, expr: "stern", prop: "point", look: -0.6 }); S.pop("label", tNine11 - 2, 40, { x: -0.6, y: 4.6, z: -4.0, w: 1.0, h: 0.4, text: "1976", bg: "#ffffff", col: INK });
            S.pop("impact", tRecv, 20, { x: 0.6, y: 2.0, z: -4.0, w: 1.4, h: 0.4, text: "DELISTED" }); S.kick(tRecv, 0.1); } },
        // 23 · The nickel was real.: dissolve to the mine at sunset — the ore cart rolls out, REAL
        { set: "mine", beat: 12, trans: "dissolve", light: "sunset", cam: CAM.fit([0, 1.2, -0.8], { w: 3.0, a0: 12, a1: 4, elev: 6, push: 0.06 }),
          act: (S, u, f) => { H.cart.position.x = E.lerp(-1.6, 1.0, E.ss(E.prog(f, S.a, tYears))); S.pop("label", tReal12 - 3, 30, { x: 0, y: 2.0, z: -0.4, w: 1.0, h: 0.38, text: "REAL", bg: GREEN, col: "#ffffff" });
            S.pop("sparks", tReal12, 16, { x: 0, y: 1.1, z: -0.4, w: 0.8, h: 0.5 }); } },
        // 24 · They mined it for years.: wide — the headframe at dusk, the cart passes, 1974-1991
        { set: "mine", word: [12, "They"], lead: 3, light: "dusk", cam: CAM.fit([0, 2.6, -2.8], { w: 6.2, a0: -8, a1: 2, elev: 5, push: 0.05 }),
          act: (S, u, f) => { H.cart.position.x = E.lerp(1.0, 4.0, u); S.pop("label", tYears - 6, 40, { x: -1.2, y: 6.6, z: -3.2, w: 1.8, h: 0.42, text: "1974 → 1991", bg: GOLD, col: INK }); } },
        // 25 · Only the price: cut to the kite stage in dark light — the wind dies, the kite tumbles
        { set: "kite", word: [13, "Only"], lead: 4, light: DARK, cam: CAM.fit([0.3, 2.6, 0.0], { w: 4.2, a0: -6, a1: 2, elev: 4, push: 0.05 }),
          act: (S, u, f) => { const k = E.prog(f, S.a, tHole + 2); kiteAt(1.0, 5.8 - 3.6 * k * k, 0.5, f); S.pop("label", tOnly - 2, 30, { x: -0.9, y: 2.2, z: 0.0, w: 1.3, h: 0.34, text: "VALUE", bg: GREEN, col: "#ffffff" }); } },
        // 26 · was a hole in the ground.: close on the hole — the PRICE kite plunges in — THUD on "ground."
        { set: "kite", word: [13, "hole"], lead: 3, steady: true, light: DARK, cam: CAM.fit([0.9, 1.0, 0.6], { w: 2.0, a0: 8, a1: 4, elev: 16, push: 0.08 }),
          act: (S, u, f) => { const k = E.prog(f, S.a, tGround); const y = f < tGround ? 3.4 - 2.6 * k * k : 0.75; kiteAt(1.0, y, f < tGround ? 0.2 : 0, f); H.kite.position.z = f < tGround ? E.lerp(-0.3, 0.7, k) : 0.7; if (f >= tGround) H.kite.rotation.z = 0.35;
            S.kick(tGround, 0.32); S.pop("impact", tGround, 26, { x: 1.0, y: 1.6, z: 0.9, w: 1.6, h: 0.6, text: "THUD!" }); S.pop("puff", tGround, 18, { x: 1.0, y: 0.2, z: 0.9, w: 1.6, h: 0.5 }); } },
        // 27 · Follow, and tomorrow I'll tell you another one.: calm outback sunset — Ken faces us and points up at the card
        { set: "outback", word: [14, "Follow,"], lead: 2, steady: true, light: "sunset", cam: CAM.fit([-0.15, 2.15, -1.2], { w: 2.4, a0: 8, a1: 5, elev: 2, push: 0.03 }),
          act: (S, u, f) => { S.actor("ken", { x: -0.15, z: -1.45, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
