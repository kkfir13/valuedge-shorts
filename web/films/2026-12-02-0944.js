// "The Partner Who Doesn't Exist" — Benjamin Graham's Mr. Market (The Intelligent Investor, 1949).
// Sources: Wikipedia (Mr. Market; introduced in The Intelligent Investor, 1949), Columbia C250 (Graham 1894-1976, Columbia faculty
// 1928-1955, The Intelligent Investor 1949), American Heritage, and two reproductions of Graham's passage (legomate, wealthbuch) plus
// Kiplinger: "you own a small share that cost you $1,000", Mr. Market "every day" tells you what your interest is worth and offers to buy
// you out or sell you more; his enthusiasm or fears run away with him; you can take advantage of the price or leave it alone.
// Invented illustrations (the parable is Graham's, the staging is ours): Pete's bakery, the prices on Mr. Market's signs, the neighbour Gus
// and his alley, the mood elevator.
// Worlds: a teal stage with a lone red door (hook); Graham's 1949 Manhattan study at night (typewriter, manuscript); Pete's bakery
// (brick oven, counter of buns, the green back door Mr. Market knocks on); the bakery's sunny shop street; a brownstone alley with a
// fire escape and laundry line (analogy); a coral "mood elevator" stage (metaphor: the price rides up and down, the business stays put).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const PI = Math.PI;
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#c8392f", GREEN = "#2f7a4a", CREAM = "#f4ecd8", PURPLE = "#7a3fb0";
  const TEAL = K.backdrop("#2bb3a6"), CORAL = K.backdrop("#ff8a6a");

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

  // typewriter page: q.n = letters of "MR. MARKET" typed so far
  const pagePaint = (c, w, h, q) => { c.fillStyle = "#fbf8ee"; c.fillRect(0, 0, w, h); c.fillStyle = "#b8b0a0"; for (let i = 0; i < 6; i++) c.fillRect(w * 0.12, h * (0.55 + i * 0.07), w * (0.76 - (i % 3) * 0.12), h * 0.018);
    fit(c, "CHAPTER 8", w / 2, h * 0.14, Math.round(h * 0.06), w * 0.6, "#5a5040", "Courier New"); fit(c, "MR. MARKET".slice(0, q.n ?? 10) || " ", w / 2, h * 0.34, Math.round(h * 0.13), w * 0.84, INK, "Courier New"); };
  // the share certificate
  const certPaint = (c, w, h) => { c.fillStyle = "#f6efd8"; c.fillRect(0, 0, w, h); c.strokeStyle = GREEN; c.lineWidth = 22; c.strokeRect(14, 14, w - 28, h - 28); c.lineWidth = 6; c.strokeRect(44, 44, w - 88, h - 88);
    fit(c, "SHARE CERTIFICATE", w / 2, h * 0.24, Math.round(h * 0.11), w * 0.78, GREEN, "Georgia"); fit(c, "PETE'S BAKERY", w / 2, h * 0.46, Math.round(h * 0.13), w * 0.7, INK, "Georgia");
    fit(c, "$1,000", w / 2, h * 0.72, Math.round(h * 0.2), w * 0.6, RED); };
  // Mr. Market's price board: q.p text, q.c colour
  const pricePaint = (c, w, h, q) => { c.fillStyle = q.bg ?? "#fff6c8"; c.fillRect(0, 0, w, h); c.strokeStyle = INK; c.lineWidth = 16; c.strokeRect(8, 8, w - 16, h - 16);
    fit(c, q.p ?? "$1,000", w / 2, h * 0.55, Math.round(h * 0.6), w * 0.84, q.c ?? INK); };

  const bun = (B, x, y, z, into) => B.ball(0.1, "#d8944a", x, y, z, { in: into, sy: 0.65 });

  return {
    cast: {
      market: { jacket: PURPLE, pants: "#2a2440", boots: "#141018", hat: "tophat", capColor: "#1a1424", skin: "#f2c8a0", moustache: "#3a2418", buttons: GOLD, build: "stout" },
      graham: { jacket: "#3a3f4a", pants: "#3a3f4a", boots: "#141418", hat: "hair", hair: "#5a4a3c", skin: "#ecc8a6", buttons: "#f4efe2" },
      pete: { jacket: "#f4f1ea", pants: "#3a4a6a", boots: "#5a3b2a", hat: "cap", cap: "#f6f6f2", skin: "#d8a07a", buttons: "#c9a44a" },
      gus: { jacket: "#e8e4da", pants: "#5a4a3a", boots: "#2a1a14", hat: "beanie", cap: "#2f6ab5", pom: GOLD, skin: "#f0c8a0", moustache: "#2a1a10", build: "stout" },
    },
    sets: {
      // hook stage: a lone red door standing on a teal stage
      doorstage: (B) => {
        B.set.stage({ floor: "#1f7a72", back: "#2bb3a6" });
        H.sdoor = B.prop.door({ x: 0, z: -0.4, w: 1.2, h: 2.4, col: "planks:#c8392f", frame: GOLD });
        B.prop.rug({ x: 0, z: 0.6, w: 2.2, d: 1.4, col: "#f2c14e" });
        B.lamp(0, 5, 4, "#fffbe8", 5, 18);
      },
      // 1949: Graham's Manhattan study at night
      study: (B) => {
        B.set.room({ style: "home", w: 7, d: 6, h: 3.4, door: false, wall: "wallpaper:#2a3a5a", floor: "floor:#6a4a32", windows: [2.2] });
        B.prop.table({ x: 0, z: -1.2, w: 1.7, d: 0.85, h: 0.76, col: "floor:#4a2e1e" });
        const tw = B.grp(-0.1, 0.76, -1.0, 0, 1); B.box(0.56, 0.14, 0.4, "#24242a", 0, 0, 0, { in: tw }); B.box(0.6, 0.07, 0.12, "#3a3a42", 0, 0.2, -0.12, { in: tw });
        for (let i = 0; i < 9; i++) B.ball(0.022, "#e8e4d8", -0.2 + i * 0.05, 0.15, 0.1, { in: tw });
        H.page = live(B, 0.34, 0.42, -0.1, 1.1, -1.12, pagePaint, { frame: "#d8d0c0", init: { n: 10 } });
        B.box(0.36, 0.22, 0.46, "#f6f0e0", 0.55, 0.76, -1.05); B.plate(0.36, 0.2, tt(B, "THE INTELLIGENT\nINVESTOR", "#1f3a6a", "#ffffff", 0.36, 0.2, "Georgia"), 0.55, 0.88, -0.815, { d: 0.01 });
        B.prop.lamp({ kind: "desk", x: -0.65, y: 0.76, z: -1.4, glow: "#ffcf80", intensity: 5 });
        B.prop.shelf({ x: -2.4, z: -2.7, w: 1.6, h: 2.2 }); B.prop.clock({ x: -0.2, y: 2.6, z: -2.92, r: 0.3 });
        B.plate(1.2, 0.5, tt(B, "N.Y. 1949", "#2a1a10", GOLD, 1.2, 0.5, "Georgia"), 0.9, 2.55, -2.94, { d: 0.02, edge: GOLD });
        B.prop.rug({ x: 0, z: 0, w: 3.4, d: 2.2, col: "#7a2a2a" });
      },
      // Pete's bakery: oven, counter of buns, sign, the green back door
      bakery: (B) => {
        B.set.room({ style: "kitchen", w: 9, d: 7, h: 3.6, door: false, wall: "tiles:#f4e6c8:#e8d4a8", floor: "floor:#9a6b42", windows: [-3.2] });
        B.box(1.7, 1.9, 1.0, "brick:#a5503a", -2.5, 0, -2.95); B.box(0.9, 0.5, 0.05, "#ff9a3a", -2.5, 0.7, -2.43); B.lamp(-2.5, 0.9, -2.0, "#ff9a4a", 1.6, 4);
        B.prop.counter({ x: 0, z: -0.7, w: 2.8, h: 1.0, col: "westwood:#a8744a" });
        for (let i = 0; i < 7; i++) bun(B, -1.1 + i * 0.36, 1.06, -0.6 + (i % 2) * 0.12);
        B.plate(2.4, 0.6, tt(B, "PETE'S BAKERY", "#3f8f6a", "#ffffff", 2.4, 0.6), -0.2, 2.85, -3.44, { d: 0.03, edge: GOLD });
        B.box(1.2, 2.3, 0.02, "#bfe4ff", 2.6, 0, -3.45);
        H.door = B.prop.door({ x: 2.6, z: -3.4, w: 1.2, h: 2.3, col: "planks:#3f8f6a", frame: "#5a3a24" });
        B.prop.shelf({ x: 0.9, z: -3.1, w: 1.2, h: 1.6 }); B.prop.lamp({ kind: "hang", x: 0.3, y: 3.6, z: -1.2, col: GOLD, cord: 0.9, glow: "#ffe2a0" });
        H.cert = live(B, 0.56, 0.4, 0, 1.2, -0.9, certPaint, { frame: "#c9a44a", init: {} }); H.cert.p.visible = false;
        H.price = live(B, 0.8, 0.45, 2.6, 2.0, -2.6, pricePaint, { frame: INK, init: {} }); H.price.p.visible = false;
        H.coin = B.dyn(B.cyl(0.09, 0.09, 0.02, GOLD, 2.0, 1.1, -2.4, { rx: PI / 2, seg: 20 })); H.coin.visible = false;
        B.lamp(0, 3.0, 2.5, "#ffe8c8", 2.4, 10);
      },
      // the bakery's street on a sunny morning
      street: (B) => {
        B.set.landscape({ kind: "meadow", count: 6, clear: 13, seed: 4 });
        B.facade({ style: "shop", w: 6, x: 0, z: -5, seed: 5, sign: "PETE'S BAKERY" }); B.facade({ style: "brick", w: 6, x: -6.6, z: -5.3, seed: 8 }); B.facade({ style: "village", w: 6, x: 6.6, z: -5.3, seed: 2 });
        B.box(30, 0.04, 3.2, "concrete:#c8c2b8", 0, 0, -1.4); B.box(30, 0.03, 6, "asphalt", 0, 0, 3.2);
        B.prop.lampPost({ x: 2.6, z: -0.2 }); B.prop.bench({ x: -2.6, z: -2.4 }); B.prop.plant({ x: 1.6, z: -2.6 }); B.prop.plant({ x: -1.4, z: -2.6 });
        B.prop.car({ x: 4.6, z: 2.4, ry: PI / 2, col: "#c8392f" });
      },
      // brownstone alley (analogy): your house on the left, Gus on his fire escape on the right
      alley: (B) => {
        B.set.landscape({ kind: "meadow", count: 0, clear: 13, seed: 2 });
        B.facade({ style: "village", w: 5, x: -2.8, z: -4.6, seed: 11 }); B.facade({ style: "brick", w: 5, x: 2.8, z: -4.6, seed: 12 });
        B.box(12, 0.03, 6, "cobble", 0, 0, -1.2);
        B.box(2.0, 0.08, 1.0, "metal:#3a3a40", 2.4, 2.6, -3.6); B.box(2.0, 0.5, 0.05, "metal:#3a3a40", 2.4, 2.68, -3.1);
        B.box(5.2, 0.02, 0.02, "#f4efe2", 0, 3.9, -3.3); ["#e2453c", "#f2c14e", "#3f8fe0", "#ffffff", "#4fd18b"].forEach((c, i) => B.box(0.4, 0.5, 0.02, c, -1.8 + i * 0.85, 3.4, -3.3));
        B.plate(1.3, 0.38, tt(B, "YOUR HOUSE", "#fff6e0", INK, 1.3, 0.38), -2.2, 2.55, -3.9, { d: 0.02, edge: INK });
        B.prop.door({ x: -1.8, z: -3.95, w: 1.0, h: 2.1, col: "planks:#2f6ab5" });
        B.lamp(0, 5, 3, "#fff2d8", 2.6, 14);
      },
      // the mood elevator (metaphor): a glass lift carries the PRICE up and down; the bakery model (VALUE) stays put
      elevator: (B) => {
        B.set.stage({ floor: "#7a2a4a", back: "#ff8a6a" });
        for (const x of [0.75, 2.25]) B.box(0.1, 6.4, 0.1, "#f4efe2", x, 0, -0.6);
        B.plate(1.6, 0.42, tt(B, "EUPHORIA", "#4fd18b", "#ffffff", 1.6, 0.42), 1.5, 6.1, -0.7, { d: 0.02 });
        B.plate(1.4, 0.42, tt(B, "GLOOM", "#3a4a6a", "#ffffff", 1.4, 0.42), 1.5, 0.05 + 0.0, -0.75, { d: 0.02 });
        H.car = B.dyn(B.grp(1.5, 0, -0.6, 0, 1)); B.box(1.3, 0.1, 0.9, GOLD, 0, 0, 0, { in: H.car }); B.box(1.3, 0.1, 0.9, GOLD, 0, 2.1, 0, { in: H.car });
        for (const x of [-0.62, 0.62]) B.box(0.06, 2.1, 0.06, GOLD, x, 0, 0.42, { in: H.car });
        H.carTag = live(B, 0.9, 0.42, 1.5, 2.5, -0.15, pricePaint, { frame: INK, init: { p: "PRICE" } });
        B.prop.pedestal({ x: -1.2, z: -0.4, r: 0.8, h: 0.7, col: "#ffffff", trim: GOLD });
        const m = B.grp(-1.2, 0.7, -0.4, 0, 1); B.box(1.0, 0.75, 0.7, "brick:#a5503a", 0, 0, 0, { in: m }); B.cone(0.72, 0.5, "#3f8f6a", 0, 0.75, 0, { in: m, seg: 4, ry: PI / 4 });
        B.plate(0.8, 0.22, tt(B, "PETE'S BAKERY", "#3f8f6a", "#ffffff", 0.8, 0.22), 0, 0.45, 0.36, { in: m, d: 0.01 });
        B.plate(0.9, 0.34, tt(B, "VALUE", "#ffffff", GREEN, 0.9, 0.34), -1.2, 2.25, -0.4, { d: 0.02 });
        B.lamp(0, 7, 5, "#fffbe8", 6, 22);
      },
    },
    shots: (() => {
      const tPartner = W(0, "partner"), tExist = W(0, "exist.");
      const tBen = W(1, "Benjamin"), tMade = W(1, "made"), tNine = W(1, "nineteen");
      const tYou2 = W(2, "you"), tThou = W(2, "thousand-dollar"), tShare2 = W(2, "share"), tPriv = W(2, "private");
      const tMr = W(3, "Mr."), tKnocks = W(3, "knocks"), tPrice3 = W(3, "price");
      const tGiddy = W(4, "giddy"), tOffers = W(4, "offers"), tCrazy = W(4, "crazy");
      const tGloomy = W(5, "gloomy"), tBegs = W(5, "begs"), tPennies = W(5, "pennies.");
      const tSame = W(6, "Same"), tDiff = W(6, "Different"), tMood = W(6, "mood.");
      const tWorth = W(7, "worth?");
      const tYelling = W(8, "yelling"), tEvery8 = W(8, "every"), tMorning = W(8, "morning.");
      const tMove = W(9, "move"), tGrumpy = W(9, "grumpy.");
      const tOffer = W(10, "offer."), tYou10 = W(10, "You"), tJudge = W(10, "judge"), tBiz10 = W(10, "business.");
      const tPanics = W(11, "panics,"), tBuy = W(11, "buy"), tWhen2 = W(11, "When", 2), tSell = W(11, "sell.");
      const tGraham12 = W(12, "Graham"), tLeave = W(12, "leave"), tAlone = W(12, "alone.");
      const tKnock13 = W(13, "knock"), tAgain = W(13, "again"), tOnly = W(13, "only"), tOpen = W(13, "open"), tDoor = W(13, "door.");
      const carY = (f) => 0.15 + 3.75 * (0.5 + 0.5 * Math.sin(f * 0.11));
      const ride = (S, f, y, expr) => { H.car.position.y = y; H.carTag.p.position.y = y + 2.5; S.actor("market", { x: 1.5, y: y + 0.05, z: -0.6, expr, look: -0.3 }); };
      const doorOpen = (k) => { H.door.leaf.rotation.y = 1.45 * k; };
      return [
        // 0 · frame 0: the red door bursts open on the teal stage, Mr. Market strides out
        { set: "doorstage", f: 0, light: TEAL, steady: true, cam: CAM.fit([0, 1.35, -0.2], { w: 3.4, a0: -16, a1: -4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, 0, 6)); H.sdoor.leaf.rotation.y = -1.5 * E.clamp(k); S.kick(3, 0.12); const s = E.ss(E.prog(f, 4, 26));
            S.actor("market", { x: 0.1, z: E.lerp(-0.7, 0.3, s), mode: s < 1 ? "march" : "stand", phase: f * 0.06, expr: "laugh", prop: s >= 1 ? "wave" : null, wave: 0.5 + 0.5 * Math.sin(f * 0.5) });
            S.pop("label", tPartner - 3, 40, { x: 0.1, y: AH + 1.05, z: 0.4, w: 1.5, h: 0.4, text: "YOUR PARTNER", bg: GOLD, col: INK }); } },
        // 1 · doesn't exist.: close on his grin — POOF, he vanishes, his top hat... gone
        { set: "doorstage", word: [0, "ever"], lead: 3, light: TEAL, cam: CAM.fit([0.1, AH + 0.1, 0.3], { w: 1.4, a0: 10, a1: 4, elev: 2, push: 0.12 }),
          act: (S, u, f) => { H.sdoor.leaf.rotation.y = -1.5; if (f < tExist) S.actor("market", { x: 0.1, z: 0.3, expr: "grin", prop: "point" });
            S.pop("puff", tExist - 1, 22, { x: 0.1, y: AH - 0.2, z: 0.5, w: 1.6, h: 1.8 }); S.pop("question", tExist + 6, 30, { x: 0.1, y: AH + 0.1, z: 0.5, w: 0.5, h: 0.7, hold: true }); } },
        // 2 · The father of value investing, Benjamin Graham,: whip to his Manhattan study at night
        { set: "study", beat: 1, trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([0, 1.35, -1.3], { w: 2.6, a0: -14, a1: -6, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.page.draw({ n: 0 }); S.actor("graham", { x: 0, z: -1.85, expr: "smile", prop: "chin", look: 0.2 });
            S.pop("label", tBen - 3, 70, { x: 0, y: AH + 0.95, z: -1.6, w: 1.9, h: 0.4, text: "BENJAMIN GRAHAM", bg: GOLD, col: INK, hold: true }); } },
        // 3 · made him up in nineteen forty-nine.: insert — the typewriter types MR. MARKET
        { set: "study", word: [1, "made"], lead: 3, steady: true, coc: 11, light: "lamp", cam: CAM.fit([-0.1, 1.05, -1.1], { w: 0.95, a0: 6, a1: 0, elev: 12, push: 0.1 }),
          act: (S, u, f) => { H.page.draw({ n: Math.min(10, Math.floor((f - tMade + 2) / 3)) }); for (let i = 0; i < 10; i++) S.sfx("sweat", tMade + i * 3);
            S.pop("label", tNine - 3, 50, { x: -0.1, y: 1.48, z: -0.95, w: 0.55, h: 0.22, text: "1949", bg: GOLD, col: INK }); S.pop("bulb", tMade + 30, 24, { x: 0.25, y: 1.4, z: -0.95, w: 0.2, h: 0.26 }); } },
        // 4 · Imagine you own: dissolve to Pete's bakery — you, behind the counter
        { set: "bakery", beat: 2, trans: "dissolve", light: "interior", cam: CAM.fit([0, 1.4, -1.2], { w: 3.0, a0: -12, a1: -4, elev: 6, push: 0.06 }),
          act: (S, u, f) => { S.actor("pete", { x: 0, z: -1.25, expr: "grin", look: 0 }); S.pop("label", tYou2 - 3, 40, { x: 0, y: AH + 0.95, z: -1.0, w: 0.8, h: 0.4, text: "YOU", bg: GOLD, col: INK }); } },
        // 5 · a thousand-dollar share: Pete holds up the certificate
        { set: "bakery", word: [2, "thousand-dollar"], lead: 3, light: "interior", cam: CAM.fit([0, 1.35, -1.0], { w: 1.6, a0: 8, a1: 2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { S.actor("pete", { x: 0, z: -1.25, expr: "smile", prop: "hold", look: 0 }); H.cert.p.visible = true; H.cert.p.position.set(0, 1.2, -0.3); H.cert.p.scale.setScalar(0.85);
            S.pop("sparks", tShare2, 16, { x: 0, y: 1.3, z: -0.7, w: 1.0, h: 0.8 }); } },
        // 6 · in a private business.: wide on the bakery street, sunny
        { set: "street", word: [2, "private"], lead: 3, trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0, 2.0, -3.0], { w: 5.0, a0: -10, a1: -4, elev: 6, push: 0.05 }),
          act: (S, u, f) => { S.actor("pete", { x: -0.6, z: -2.4, expr: "smile", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.5) }); } },
        // 7 · Every day your partner,: Mr. Market strolls down the street to the bakery
        { set: "street", beat: 3, light: "golden", cam: CAM.fit([0, 1.4, -2.0], { w: 3.4, a0: 14, a1: 6, elev: 4, push: 0.05 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, S.a, tMr)); S.actor("market", { x: E.lerp(-2.4, 0.2, k), z: -2.0, mode: k < 1 ? "stroll" : "stand", phase: f * 0.06, expr: "grin" });
            S.pop("label", S.a + 2, 40, { x: 0.4, y: 2.9, z: -2.0, w: 1.5, h: 0.42, text: "EVERY DAY", bg: "#ffffff", col: INK }); } },
        // 8 · Mr. Market,: close on him, tipping his top hat
        { set: "street", word: [3, "Mr."], lead: 3, light: "golden", cam: CAM.fit([0.2, AH + 0.05, -2.0], { w: 1.5, a0: -8, a1: -2, elev: 2, push: 0.12 }),
          act: (S, u, f) => { S.actor("market", { x: 0.2, z: -2.0, expr: "grin", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.4) });
            S.pop("label", tMr - 2, 30, { x: 0.2, y: AH + 0.75, z: -1.8, w: 1.3, h: 0.36, text: "MR. MARKET", bg: PURPLE, col: "#ffffff" }); } },
        // 9 · knocks: inside the bakery, the green back door shakes — KNOCK KNOCK
        { set: "bakery", word: [3, "knocks"], lead: 2, trans: "whip", dir: 1, steady: true, light: "interior", cam: CAM.fit([1.9, 1.3, -2.8], { w: 2.7, a0: -20, a1: -14, elev: 2, push: 0.06 }),
          act: (S, u, f) => { doorOpen(0); for (const d of [0, 7]) { S.kick(tKnocks + d, 0.05); }
            S.pop("impact", tKnocks, 18, { x: 2.6, y: 1.6, z: -3.0, w: 0.9, h: 0.4, text: "KNOCK!" }); S.pop("impact", tKnocks + 8, 16, { x: 2.5, y: 1.1, z: -3.0, w: 0.8, h: 0.36, text: "KNOCK!" });
            S.actor("pete", { x: 1.2, z: -2.2, expr: "neutral", look: 0.7 }); } },
        // 10 · with a price for your share.: door open — Mr. Market holds up his price board
        { set: "bakery", word: [3, "price"], lead: 3, light: "interior", cam: CAM.fit([2.1, 1.6, -2.6], { w: 2.4, a0: -16, a1: -10, elev: 3, push: 0.06 }),
          act: (S, u, f) => { doorOpen(1); S.actor("market", { x: 2.6, z: -2.9, expr: "smile", prop: "up" }); H.price.draw({ p: "$1,000" }); H.price.p.visible = true; H.price.p.position.set(2.75, 2.25, -2.6);
            S.actor("pete", { x: 1.2, z: -2.2, expr: "neutral", look: 0.7 }); } },
        // 11 · Some days he's giddy and offers: golden light, he's laughing; "I'll pay $5,000!"
        { set: "bakery", beat: 4, trans: "dissolve", light: "golden", cam: CAM.fit([2.0, 1.6, -2.6], { w: 2.6, a0: 14, a1: 8, elev: 3, push: 0.06 }),
          act: (S, u, f) => { doorOpen(1); S.actor("market", { x: 2.6, z: -2.9, expr: "laugh", prop: "up", tilt: 4 * Math.sin(f * 0.4) }); H.price.draw({ p: "$5,000!", bg: "#d8ffe0", c: GREEN }); H.price.p.visible = true; H.price.p.position.set(2.75, 2.25, -2.6);
            S.actor("pete", { x: 1.2, z: -2.2, expr: "shock", look: 0.7 }); S.pop("confetti", tGiddy - 2, 30, { x: 2.5, y: 2.2, z: -2.5, w: 2.2, h: 1.6, pop: false });
            S.say("I'll pay five grand!", tOffers - 4, 40, { x: 2.0, y: 2.75, z: -2.4, w: 1.6, h: 0.45, tail: "right" }); } },
        // 12 · a crazy price.: insert — the price board, dollars flying
        { set: "bakery", word: [4, "crazy"], lead: 3, steady: true, coc: 11, light: "golden", cam: CAM.fit([2.75, 2.2, -2.6], { w: 1.2, a0: 6, a1: 0, elev: 0, push: 0.12 }),
          act: (S, u, f) => { doorOpen(1); H.price.draw({ p: "$5,000!", bg: "#d8ffe0", c: GREEN }); H.price.p.visible = true; H.price.p.position.set(2.75, 2.25, -2.6); S.kick(tCrazy, 0.06);
            for (let i = 0; i < 3; i++) S.pop("dollar", tCrazy + i * 4, 20, { x: 2.4 + i * 0.3, y: 2.6, z: -2.4, w: 0.25, h: 0.25, rise: 0.5 }); } },
        // 13 · Other days he's gloomy and begs: whip — storm light, he's slumped: "Mine for a dime?"
        { set: "bakery", beat: 5, trans: "whip", dir: -1, light: "storm", cam: CAM.fit([2.0, 1.6, -2.6], { w: 2.6, a0: -14, a1: -8, elev: 3, push: 0.06 }),
          act: (S, u, f) => { doorOpen(1); S.actor("market", { x: 2.6, z: -2.9, expr: "pained", prop: "shrug", headTilt: -8 }); H.price.draw({ p: "10¢", bg: "#ffd8d0", c: RED }); H.price.p.visible = true; H.price.p.position.set(2.75, 2.25, -2.6);
            S.actor("pete", { x: 1.2, z: -2.2, expr: "nervous", look: 0.7 }); S.pop("sweat", tGloomy, 30, { x: 2.85, y: AH + 0.35, z: -2.7, w: 0.25, h: 0.3 });
            S.say("Mine, for a dime?", tBegs - 3, 40, { x: 2.1, y: 2.75, z: -2.4, w: 1.4, h: 0.45, tail: "right" }); } },
        // 14 · for pennies.: insert — one coin drops into his palm (pennies) — tink
        { set: "bakery", word: [5, "pennies."], lead: 4, steady: true, coc: 11, light: "storm", cam: CAM.fit([2.75, 2.2, -2.6], { w: 1.2, a0: -6, a1: 0, elev: 0, push: 0.12 }),
          act: (S, u, f) => { doorOpen(1); H.price.draw({ p: "10¢", bg: "#ffd8d0", c: RED }); H.price.p.visible = true; H.price.p.position.set(2.75, 2.25, -2.6);
            S.pop("coin", tPennies, 20, { x: 2.75, y: 1.8, z: -2.4, w: 0.25, h: 0.25 }); S.pop("arrow", tPennies - 2, 22, { x: 3.2, y: 2.3, z: -2.4, w: 0.25, h: 0.4, dir: "down" }); } },
        // 15 · Same business. Different mood.: whip to the coral mood elevator — the lift shoots up and down, the bakery stays put
        { set: "elevator", beat: 6, trans: "whip", dir: 1, light: CORAL, cam: CAM.fit([0.3, 3.0, -0.4], { w: 4.6, a0: -12, a1: -4, elev: 6, push: 0.05 }),
          act: (S, u, f) => { const y = f < tDiff ? 3.9 * E.ss(E.prog(f, S.a, tDiff - 4)) : 3.9 * (1 - E.ss(E.prog(f, tDiff, tMood + 4))); ride(S, f, 0.15 + y, f < tDiff ? "laugh" : "pained"); H.carTag.draw({ p: f < tDiff ? "$5,000" : "10¢", c: f < tDiff ? GREEN : RED });
            S.pop("label", tSame - 2, 60, { x: -1.2, y: 2.75, z: -0.2, w: 1.6, h: 0.36, text: "SAME BUSINESS", bg: "#ffffff", col: INK, hold: true }); S.pop("label", tMood - 3, 26, { x: 1.5, y: 4.6, z: 0.0, w: 1.2, h: 0.36, text: "MOOD", bg: PURPLE, col: "#ffffff" }); } },
        // 16 · So what is your share really worth?: back in the bakery, Pete stares at his certificate
        { set: "bakery", beat: 7, trans: "dissolve", light: "interior", cam: CAM.fit([0, 1.4, -1.0], { w: 1.7, a0: -10, a1: -4, elev: 3, push: 0.1 }),
          act: (S, u, f) => { S.actor("pete", { x: 0, z: -1.25, expr: "nervous", prop: "chin", look: 0.2 }); H.cert.p.visible = true; H.cert.p.position.set(-0.45, 1.1, -0.8);
            S.pop("question", tWorth - 6, 30, { x: 0.4, y: AH + 0.6, z: -1.0, w: 0.4, h: 0.55, hold: true }); } },
        // 17 · You see, picture a neighbour: whip to a brownstone alley — Gus leans off his fire escape
        { set: "alley", beat: 8, trans: "whip", dir: 1, light: "spring", cam: CAM.fit([0.4, 2.2, -3.0], { w: 4.6, a0: -8, a1: 0, elev: 6, push: 0.05 }),
          act: (S, u, f) => { S.actor("gus", { x: 2.4, y: 2.66, z: -3.7, expr: "stern", look: -0.5 }); S.actor("pete", { x: -1.4, z: -3.2, expr: "neutral", look: 0.5 }); } },
        // 18 · yelling a new price for your house: close on Gus shouting
        { set: "alley", word: [8, "yelling"], lead: 3, light: "spring", cam: CAM.fit([2.2, 3.9, -3.6], { w: 1.8, a0: 12, a1: 6, elev: -6, push: 0.1 }),
          act: (S, u, f) => { S.actor("gus", { x: 2.4, y: 2.66, z: -3.7, expr: "laugh", prop: "point", look: -0.5 }); S.say("Your house? Two bucks!", tYelling + 2, 44, { x: 2.35, y: 4.6, z: -3.4, w: 1.5, h: 0.45, tail: "left" }); } },
        // 19 · every morning.: Pete on his stoop with a coffee as prices flip on cards: MON / TUE
        { set: "alley", word: [8, "every"], lead: 3, light: "golden", cam: CAM.fit([-1.4, 1.6, -3.2], { w: 2.2, a0: -10, a1: -4, elev: 3, push: 0.08 }),
          act: (S, u, f) => { S.actor("pete", { x: -1.4, z: -3.2, expr: "neutral", prop: "hold", look: 0.6 });
            S.pop("label", tEvery8 - 2, 9, { x: -1.4, y: 2.95, z: -3.0, w: 1.2, h: 0.34, text: "MON: $2", bg: "#ffd8d0", col: RED });
            S.pop("label", tEvery8 + 7, 9, { x: -1.4, y: 2.95, z: -3.0, w: 1.4, h: 0.34, text: "TUE: $9 MILLION", bg: "#d8ffe0", col: GREEN });
            S.pop("label", tEvery8 + 16, 20, { x: -1.4, y: 2.95, z: -3.0, w: 1.2, h: 0.34, text: "WED: $40", bg: "#fff6c8", col: INK }); } },
        // 20 · You wouldn't move out because he's grumpy.: Pete shrugs and sips, Gus fumes above
        { set: "alley", beat: 9, light: "golden", cam: CAM.fit([0.5, 2.3, -3.2], { w: 5.2, a0: 6, a1: 2, elev: 4, push: 0.05 }),
          act: (S, u, f) => { S.actor("pete", { x: -1.4, z: -3.2, expr: "smile_closed", prop: "shrug", look: 0.3 }); S.actor("gus", { x: 2.4, y: 2.66, z: -3.7, expr: "stern", prop: "fists", look: -0.5 });
            S.pop("smoke", tGrumpy - 4, 30, { x: 2.4, y: 4.6, z: -3.6, w: 0.8, h: 0.6 }); S.pop("label", tMove - 3, 40, { x: -1.1, y: 3.15, z: -3.0, w: 1.2, h: 0.36, text: "STAYING", bg: GOLD, col: INK }); } },
        // 21 · The price is just an offer.: push THROUGH into the mood elevator — the PRICE tag rides, it's only an OFFER
        { set: "elevator", beat: 10, trans: "zoom", light: CORAL, cam: CAM.fit([0.4, 2.4, -0.4], { w: 4.2, a0: 10, a1: 2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { const y = carY(f); ride(S, f, y, y > 2.2 ? "laugh" : "pained"); H.carTag.draw({ p: "OFFER", c: PURPLE }); S.pop("label", tOffer - 3, 30, { x: 1.5, y: 5.4, z: 0.2, w: 1.5, h: 0.4, text: "JUST AN OFFER", bg: "#ffffff", col: PURPLE }); } },
        // 22 · You judge the business.: Pete studies the bakery model — SALES, PROFITS, OVENS
        { set: "elevator", word: [10, "You"], lead: 3, light: CORAL, cam: CAM.fit([-0.9, 1.45, -0.2], { w: 2.4, a0: -16, a1: -8, elev: 5, push: 0.06 }),
          act: (S, u, f) => { ride(S, f, carY(f), "grin"); S.actor("pete", { x: -0.2, z: 0.3, expr: "smile", prop: "chin", look: -0.6 });
            S.pop("label", tJudge - 2, 50, { x: -1.7, y: 2.75, z: -0.1, w: 0.9, h: 0.3, text: "SALES", bg: "#ffffff", col: GREEN, hold: true }); S.pop("label", tJudge + 6, 44, { x: -0.7, y: 2.95, z: -0.1, w: 1.0, h: 0.3, text: "PROFITS", bg: "#ffffff", col: GREEN, hold: true });
            S.pop("label", tBiz10, 30, { x: -1.2, y: 3.3, z: -0.1, w: 0.9, h: 0.3, text: "OVENS", bg: "#ffffff", col: GREEN }); } },
        // 23 · When he panics, you can buy cheap.: whip to the stormy back door — coin for certificate: BUY
        { set: "bakery", beat: 11, trans: "whip", dir: -1, light: "storm", cam: CAM.fit([1.9, 1.5, -2.5], { w: 2.6, a0: -14, a1: -8, elev: 3, push: 0.06 }),
          act: (S, u, f) => { doorOpen(1); S.actor("market", { x: 2.6, z: -2.9, expr: "shock", prop: "hold" }); S.actor("pete", { x: 1.4, z: -2.3, expr: "grin", prop: "point", look: 0.6 }); H.price.draw({ p: "10¢", bg: "#ffd8d0", c: RED }); H.price.p.visible = true; H.price.p.position.set(2.75, 2.25, -2.6);
            S.pop("sweat", tPanics - 2, 30, { x: 2.9, y: AH + 0.35, z: -2.7, w: 0.25, h: 0.3 }); S.pop("label", tBuy - 2, 36, { x: 1.4, y: 2.75, z: -2.2, w: 0.8, h: 0.38, text: "BUY", bg: GREEN, col: "#ffffff" }); } },
        // 24 · When he's giddy, you can sell.: whip to golden — he waves cash: SELL
        { set: "bakery", word: [11, "When", 2], lead: 3, trans: "whip", dir: 1, light: "golden", cam: CAM.fit([1.9, 1.5, -2.5], { w: 2.6, a0: 14, a1: 8, elev: 3, push: 0.06 }),
          act: (S, u, f) => { doorOpen(1); S.actor("market", { x: 2.6, z: -2.9, expr: "laugh", prop: "up" }); S.actor("pete", { x: 1.4, z: -2.3, expr: "smile", prop: "hold", look: 0.6 }); H.price.draw({ p: "$5,000!", bg: "#d8ffe0", c: GREEN }); H.price.p.visible = true; H.price.p.position.set(2.75, 2.25, -2.6);
            for (let i = 0; i < 3; i++) S.pop("bill", tSell - 6 + i * 3, 20, { x: 2.2 + i * 0.2, y: 2.0, z: -2.3, w: 0.3, h: 0.2, rise: 0.4 }); S.pop("label", tSell - 2, 30, { x: 1.4, y: 2.75, z: -2.2, w: 0.9, h: 0.38, text: "SELL", bg: RED, col: "#ffffff" }); } },
        // 25 · The rest of the time, Graham said, leave him alone.: dissolve to the study — Graham at his desk, calm
        { set: "study", beat: 12, trans: "dissolve", light: "lamp", cam: CAM.fit([0, 1.4, -1.4], { w: 2.0, a0: 12, a1: 4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.page.draw({ n: 10 }); S.actor("graham", { x: 0, z: -1.85, expr: f >= tLeave ? "smile_closed" : "smile", prop: f >= tLeave ? "wave" : "chin", wave: 0.3, look: 0 });
            S.pop("label", tLeave - 3, 46, { x: 0, y: AH + 0.95, z: -1.6, w: 1.8, h: 0.4, text: "LEAVE HIM ALONE", bg: "#ffffff", col: INK }); } },
        // 26 · He'll knock again tomorrow.: night in the bakery, the back door rattles: KNOCK... KNOCK
        { set: "bakery", beat: 13, trans: "cut", steady: true, light: "night", cam: CAM.fit([1.9, 1.35, -2.6], { w: 2.6, a0: -10, a1: -6, elev: 2, push: 0.05 }),
          act: (S, u, f) => { doorOpen(0); S.actor("pete", { x: 1.2, z: -2.2, expr: "neutral", look: 0.7 }); S.kick(tKnock13, 0.05); S.kick(tAgain, 0.05);
            S.pop("impact", tKnock13, 16, { x: 2.6, y: 1.6, z: -3.0, w: 0.9, h: 0.4, text: "KNOCK!" }); S.pop("impact", tAgain + 2, 16, { x: 2.5, y: 1.1, z: -3.0, w: 0.9, h: 0.4, text: "KNOCK!" }); } },
        // 27 · He only wins if you open the door.: the door creaks open, Mr. Market's grin peeks in — SLAM shut on "door."
        { set: "bakery", word: [13, "only"], lead: 6, light: "night", cam: CAM.fit([2.2, 1.45, -2.7], { w: 2.0, a0: -18, a1: -12, elev: 2, push: 0.07 }),
          act: (S, u, f) => { const k = f < tDoor - 3 ? 0.55 * E.ss(E.prog(f, S.a, tOpen)) : 0; doorOpen(k); if (f < tDoor - 3) S.actor("market", { x: 2.75, z: -3.25, expr: "grin", look: -0.4 });
            S.actor("pete", { x: 1.75, z: -2.5, expr: f >= tDoor ? "smile_closed" : "stern", prop: f >= tDoor - 3 ? "fists" : null, look: 0.6 });
            S.kick(tDoor, 0.3); S.pop("impact", tDoor, 26, { x: 2.5, y: 1.9, z: -2.9, w: 1.1, h: 0.48, text: "SLAM!" }); S.pop("puff", tDoor, 14, { x: 2.6, y: 0.2, z: -3.0, w: 1.4, h: 0.4 }); } },
        // 28 · Follow for another true story tomorrow.: calm sunset on the bakery street — Pete faces us and points up at the card
        { set: "street", word: [14, "Follow"], lead: 2, steady: true, light: "sunset", cam: CAM.fit([0.2, 2.15, -1.2], { w: 2.4, a0: 8, a1: 5, elev: 2, push: 0.03 }),
          act: (S, u, f) => { S.actor("pete", { x: 0.2, z: -1.4, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
