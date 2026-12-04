// "The Capital Is at Hazard" — Harvard College v. Amory (Massachusetts Supreme Judicial Court, 1830), the prudent man rule.
// Sources: the opinion (Putnam J.; will: "safe and productive stock"; Boston Manufacturing Co. and Merrimack Manufacturing Co.;
// remaindermen asked the trustee to "make up the deficiency"; "how men of prudence, discretion and intelligence manage their own
// affairs"; "Do what you will, the capital is at hazard."), Wikipedia (McLean d. 1823, $50,000 trust, widow Ann, Harvard + MGH,
// trustees Jonathan and Francis Amory), Financial History magazine 148 (two manufacturing stocks + insurance, sharp decline in
// value, Putnam judged the process, not the outcome), whenandwhereinboston.org (Putnam, 1830, prudent man rule).
// Invented for illustration: the flying lawsuit scroll, the Harvard lawyer and hospital doctor, Ned the driver, the hail,
// the snowy price slope with certificate sleds, the SAFE STOCK vault and the storm inside it.
// Worlds: 1830 wood-panelled courtroom with a high bench; snowy 1820s Boston street with company signs; the widow's violet
// parlour with fireplace; a pale-blue stage with a snowy price slope (metaphor); a farm road in a hailstorm (analogy);
// a steel bank vault marked SAFE STOCK (metaphor).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#e0403a", GREEN = "#2fae5a", CRIMSON = "#9a1c2a", PAPER = "#f6ecd0";
  const SKY = K.backdrop("#7aa6d8");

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
  const fit = (c, txt, x, y, fs, maxw, col, font = "Georgia") => { c.font = `bold ${fs}px ${font}`; const m = c.measureText(txt).width; if (m > maxw) fs = Math.floor((fs * maxw) / m);
    c.fillStyle = col; c.font = `bold ${fs}px ${font}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, x, y); };
  // the will: k = 0..1 highlight of the key line
  const willPaint = (c, w, h, q) => { c.fillStyle = PAPER; c.fillRect(0, 0, w, h); fit(c, "LAST WILL", w / 2, h * 0.12, Math.round(h * 0.09), w * 0.8, "#5a2a1a");
    c.fillStyle = "#b8a888"; for (let i = 0; i < 4; i++) c.fillRect(w * 0.1, h * (0.24 + i * 0.07), w * (0.8 - (i % 2) * 0.15), h * 0.018);
    if (q.k) { c.fillStyle = "#ffe06a"; c.fillRect(w * 0.05, h * 0.55, w * 0.9 * q.k, h * 0.24); }
    fit(c, "invest in SAFE and", w / 2, h * 0.6, Math.round(h * 0.075), w * 0.86, INK); fit(c, "PRODUCTIVE stock", w / 2, h * 0.72, Math.round(h * 0.075), w * 0.86, INK);
    fit(c, "— J. McLean", w * 0.68, h * 0.9, Math.round(h * 0.055), w * 0.5, "#5a2a1a"); };
  // the judge's page: n words written so far
  const pagePaint = (c, w, h, q) => { c.fillStyle = PAPER; c.fillRect(0, 0, w, h); fit(c, "A TRUSTEE SHALL WATCH", w / 2, h * 0.14, Math.round(h * 0.075), w * 0.86, "#5a2a1a");
    fit(c, "how men of", w / 2, h * 0.27, Math.round(h * 0.07), w * 0.8, "#5a4a3a");
    ["PRUDENCE,", "DISCRETION", "& INTELLIGENCE"].forEach((t, i) => { if ((q.n ?? 0) > i) fit(c, t, w / 2, h * (0.42 + i * 0.15), Math.round(h * 0.11), w * 0.86, [CRIMSON, "#2a4a8a", "#2a6a3a"][i]); });
    if ((q.n ?? 0) > 3) fit(c, "manage their own affairs.", w / 2, h * 0.88, Math.round(h * 0.065), w * 0.86, "#5a4a3a"); };
  // a share certificate texture
  const cert = (B, name) => tt(B, name + "\nSHARE", PAPER, "#2a4a6a", 0.62, 0.42);

  return {
    cast: {
      amory: { jacket: "#2f5a4a", pants: "#c8b89a", boots: "#2a1a14", hat: "tophat", skin: "#f2c8a0", buttons: "#e8d8a8" },
      mclean: { jacket: "#6a2a34", pants: "#3a3030", boots: "#1a1414", hat: "tricorn", skin: "#efc4a0", moustache: "#d8d8d8", build: "stout", buttons: GOLD },
      ann: { jacket: "#2a2a3a", pants: "#2a2a3a", boots: "#1a1a1a", hat: "bonnet", dress: "#2a2a3a", skin: "#f5d6bc", buttons: "#c9c9d8" },
      lawyer: { jacket: CRIMSON, pants: "#2a2a2a", boots: "#1a1a1a", hat: "hair", hair: "#4a3020", skin: "#e8c0a0", buttons: GOLD },
      doctor: { jacket: "#f2f2ee", pants: "#3a3a4a", boots: "#2a2020", hat: "hair", hair: "#2a1a14", skin: "#c99067", buttons: "#9aa3ad" },
      putnam: { jacket: "#16161c", pants: "#16161c", boots: "#111111", hat: "hair", hair: "#ececec", skin: "#f0c8a8", buttons: "#16161c" },
      ned: { jacket: "#e2453c", pants: "#3a4a6a", boots: "#2a2a30", hat: "cap", cap: "#2a5a9a", skin: "#d9a47a" },
    },
    sets: {
      // 1830 courtroom: panelled walls, tall windows, a high bench on a platform, the dock rail, a banner that drops
      court: (B) => {
        B.set.room({ style: "office", wall: "panel:#6a4630", floor: "floor:#7a5232", w: 10, d: 8, h: 4.4, windows: [-3.6, 3.6], door: false });
        B.box(4.0, 0.35, 1.8, "planks:#4a2e1c", 0, 0, -3.1);
        B.box(3.4, 1.0, 0.25, "panel:#5a3a24", 0, 0, -2.25); B.box(3.6, 0.08, 0.6, "#3a2418", 0, 1.0, -2.4);
        B.plate(3.6, 0.5, tt(B, "SUPREME JUDICIAL COURT", "#3a2418", GOLD, 3.6, 0.5), 0, 3.5, -3.84, { d: 0.04, edge: GOLD });
        B.plate(0.9, 0.9, tt(B, "MASS.\n1830", "#2a3a6a", GOLD, 0.9, 0.9), 0, 2.55, -3.84, { d: 0.04, edge: GOLD });
        B.box(1.4, 0.85, 0.08, "planks:#5a3a24", -1.55, 0, 0.75); B.box(1.4, 0.85, 0.08, "planks:#5a3a24", 1.55, 0, 0.75);
        for (const x of [-3.2, 3.2]) B.prop.bench({ x, z: 1.8, ry: 0 });
        H.scroll = B.dyn(B.grp(1.5, 1.2, 0.4, 0, 1)); B.cyl(0.07, 0.07, 0.6, PAPER, 0, -0.3, 0, { in: H.scroll, rz: Math.PI / 2 });
        B.plate(0.55, 0.22, tt(B, "HARVARD v. AMORY", PAPER, CRIMSON, 0.55, 0.22), 0, -0.05, 0.08, { in: H.scroll, d: 0.01, edge: CRIMSON });
        H.page = live(B, 0.62, 0.8, 0.6, 1.12, -2.3, pagePaint, { frame: "#c9a44a", init: { n: 0 }, rx: -1.2 });
        H.banner = B.dyn(B.plate(4.4, 0.72, tt(B, "THE PRUDENT MAN RULE", GOLD, INK, 4.4, 0.72), 0, 3.0, -2.9, { d: 0.05, edge: "#5a3a24" })); H.banner.visible = false; H.banner.userData.base.v = false;
        B.prop.lamp({ kind: "hang", x: 0, y: 4.3, z: -1.0, cord: 0.8, intensity: 4, dist: 10 });
        B.lamp(0, 3.6, 2.5, "#fff0d8", 1.8, 12);
      },
      // snowy 1820s Boston street: Victorian shopfronts, three company signs on posts, a lamp post, a money bag, three certificates
      boston: (B) => {
        B.set.street({ style: ["victorian", "shop"], signs: ["COUNTING HOUSE", "TAILOR", "HARVARD BOOKS", "HATTER", "BANK", "TEA"], ground: "snow", length: 36, seed: 11 });
        H.signs = [["BOSTON MFG. CO.", -1.7], ["MERRIMACK MFG.", 0], ["INSURANCE CO.", 1.7]].map(([t, x]) => B.prop.sign({ text: t, x, z: -3.2, w: 1.55, h: 0.42, post: true, bg: PAPER, fg: "#2a3a5a", edge: "#3a2418" }));
        H.bag = B.prop.moneyBag({ x: 0, y: 0, z: 0, size: 0.55 });
        H.certs = ["BOSTON MFG.", "MERRIMACK", "INSURANCE"].map((n) => B.dyn(B.plate(0.42, 0.28, cert(B, n), 0, -5, 0, { d: 0.01, edge: "#2a4a6a" })));
        H.post = B.prop.lampPost({ x: -1.3, z: -0.6, light: true, intensity: 6 });
        B.lamp(0, 5, 3, "#eef4ff", 1.8, 14);
      },
      // the widow's violet parlour: fireplace, armchair, side table with a coin jar, the will on the table, a door at the back
      parlour: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#6a4a7a", floor: "floor:#8a5a3a", w: 8, d: 7, h: 3.6, windows: [-2.6], door: false });
        H.door = B.prop.door({ x: 2.2, z: -3.44, col: "planks:#5a3a24" });
        B.box(1.6, 1.3, 0.5, "brick:#8a4a3a", -0.4, 0, -3.2); B.box(0.9, 0.6, 0.1, "#2a1a14", -0.4, 0.1, -2.94); B.box(0.6, 0.25, 0.08, "#ffb040", -0.4, 0.15, -2.9);
        B.lamp(-0.4, 0.6, -2.6, "#ffb060", 3.0, 6);
        B.prop.chair({ x: -0.9, z: -1.45, col: "#7a2a4a" }); B.prop.rug({ x: 0, z: -0.6, w: 3.6, d: 2.4, col: "#4a3a6a" });
        B.prop.table({ x: 0.5, z: -1.4, w: 0.9, d: 0.6, h: 0.72, col: "floor:#6a4630" });
        B.cyl(0.13, 0.13, 0.26, "#cfe8f4", 0.3, 0.72, -1.35, { seg: 16 }); H.jar = B.prop.coinStack({ x: 0.3, y: 0.73, z: -1.35, r: 0.09, n: 8 });
        H.will = live(B, 0.5, 0.66, 0.65, 0.76, -1.35, willPaint, { frame: "#c9a44a", init: {}, rx: -Math.PI / 2 });
        H.clock = B.prop.clock({ x: 1.0, y: 2.3, z: -3.42, r: 0.35 });
        B.prop.plant({ x: 3.2, z: -2.8 }); B.lamp(0, 3.2, 1.0, "#fff0e0", 1.6, 10);
      },
      // pale-blue stage (metaphor): a snowy slope labelled SHARE PRICES; three certificate sleds
      slope: (B) => {
        B.set.stage({ floor: "#e8eef6", back: "#7aa6d8" });
        const g = B.grp(0, 1.5, -1.2, 0, 1); B.box(10, 0.4, 3.2, "snow", 0, -0.4, -1.6, { in: g }); g.rotation.z = -0.3;
        B.prop.sign({ text: "SHARE PRICES", x: -0.4, y: 2.9, z: -3.9, w: 2.4, h: 0.55, bg: "#2a3a5a", fg: "#ffffff", edge: "#1a2232" });
        H.sleds = ["BOSTON MFG.", "MERRIMACK", "INSURANCE"].map((n, i) => { const s = B.dyn(B.grp(0, 0, 0, 0, 1.7)); B.box(0.62, 0.08, 0.36, "#8a3a2a", 0, 0, 0, { in: s });
          B.plate(0.62, 0.42, cert(B, n), 0, 0.3, 0, { in: s, d: 0.01, edge: "#2a4a6a" }); return s; });
        B.prop.tree({ x: 4.2, z: -4.5, kind: "pine" }); B.prop.tree({ x: -4.6, z: -4.2, kind: "pine" });
        B.lamp(0, 6, 4, "#ffffff", 3, 18);
      },
      // a farm road in a hailstorm (analogy): the careful driver's car, hailstones
      road: (B) => {
        B.set.landscape({ kind: "farm", road: 5, hills: true, count: 14, clear: 22, seed: 27 });
        H.car = B.prop.car({ x: 0, z: -2, ry: -Math.PI / 2, col: "#3f8fe0" });
        H.hail = []; for (let i = 0; i < 34; i++) H.hail.push(B.dyn(B.ball(0.06, "#f4f8ff", 0, -5, 0, { seg: 8 })));
        B.prop.sign({ text: "DRIVE SLOW", x: 3.3, z: -3.5, w: 1.5, h: 0.45, post: true, bg: "#f2c14e", fg: INK });
        B.lamp(0, 6, 3, "#e8eef8", 1.6, 16);
      },
      // a steel bank vault (metaphor): a round door under a SAFE STOCK sign, a pedestal with the CAPITAL bag, a storm cloud inside
      vault: (B) => {
        B.set.room({ style: "vault", w: 8, d: 7, h: 4.2, door: false });
        B.box(3.4, 3.4, 0.2, "#2a2a30", 0, 0, -3.42);
        H.cloud = B.dyn(B.grp(0, 1.7, -4.3, 0, 1)); for (const [x, y, r] of [[0, 0, 0.6], [-0.55, -0.1, 0.45], [0.55, -0.05, 0.5], [0.2, 0.35, 0.45]]) B.ball(r, "#4a4e5e", x, y, 0, { in: H.cloud });
        H.vd = B.prop.vaultDoor({ x: 0, z: -3.2, r: 1.45 });
        B.plate(2.6, 0.55, tt(B, "SAFE STOCK", GOLD, INK, 2.6, 0.55), 0, 3.6, -3.35, { d: 0.05, edge: "#5a3a24" });
        B.prop.pedestal({ x: 0.9, z: -0.6, r: 0.45, h: 0.8, col: "#3a3a44", trim: GOLD });
        H.cbag = B.prop.moneyBag({ x: 0.9, y: 0.8, z: -0.6, size: 0.7 });
        B.plate(0.9, 0.24, tt(B, "CAPITAL", INK, GOLD, 0.9, 0.24), 0.9, 0.5, -0.14, { d: 0.02, edge: GOLD });
        B.lamp(0, 3.8, 0.5, "#fff0d8", 2.2, 10);
      },
    },
    shots: (() => {
      const tEight = W(0, "eighteen"), tSued = W(0, "sued"), tStock0 = W(0, "stock"), tPicks = W(0, "picks.");
      const tFran = W(1, "Francis");
      const tMerch = W(2, "merchant"), tLeaves = W(2, "leaves"), tFifty = W(2, "fifty"), tInvest = W(2, "invest.");
      const tIncome = W(3, "income;"), tHarv3 = W(3, "Harvard"), tHosp = W(3, "hospital"), tRest = W(3, "rest.");
      const tSafe4 = W(4, "safe"), tProd = W(4, "productive"), tStock4 = W(4, "stock.");
      const tTwo = W(5, "two"), tComp = W(5, "companies"), tIns = W(5, "insurer.");
      const tPrices = W(6, "prices"), tSlide = W(6, "slide.");
      const tSpec = W(7, "speculation"), tCover = W(7, "cover"), tLoss = W(7, "losses.");
      const tWhich = W(8, "which"), tSafe8 = W(8, "safe?");
      const tCareful = W(9, "careful"), tHail = W(9, "hailstorm.");
      const tJust = W(10, "Justice"), tAsks = W(10, "asks"), tDrove = W(10, "drove.");
      const tPru = W(11, "prudence,"), tDisc = W(11, "discretion"), tIntel = W(11, "intelligence"), tManage = W(11, "manage"), tAff = W(11, "affairs.");
      const tPrud12 = W(12, "prudent"), tRule = W(12, "rule.");
      const tWin = W(13, "win."), tNot = W(13, "Not"), tSafe13 = W(13, "safe.");
      const tDo = W(14, "do"), tCap = W(14, "capital"), tHaz = W(14, "hazard.");
      const snowy = (S) => S.snow(0.5);
      const flyScroll = (f) => { const k = E.clamp((f + 8) / (tSued + 8)); H.scroll.position.set(E.lerp(1.5, 0.2, k), E.lerp(1.2, 1.1, k) + 1.3 * Math.sin(Math.PI * k), E.lerp(0.4, -2.35, k)); H.scroll.rotation.z = (1 - k) * f * 0.35; return k; };
      const hail = (f, rate = 1) => H.hail.forEach((b, i) => { const ph = ((f * 0.09 * rate + E.hash(i) * 5) % 1); b.position.set(-2.6 + E.hash(i + 3) * 5.2, 4.5 * (1 - ph), -4 + E.hash(i + 7) * 5.5); });
      const sled = (s, k, i) => { const x = E.lerp(-3.6 + i * 0.55, 3.8 + i * 0.3, k), y = 1.5 - x * Math.tan(0.3) + 0.02; s.position.set(x, y, -1.9 + i * 0.55); s.rotation.z = -0.3; };
      const swing = (a) => { const r = 1.45; H.vd.door.rotation.y = -a; H.vd.door.position.x = -r + r * Math.cos(a); H.vd.door.position.z = r * Math.sin(a); };
      return [
        // 0 · frame 0: the HARVARD v. AMORY scroll flies across the courtroom, the camera follows it onto the bench — SUED!
        { set: "court", f: 0, light: "interior", cam: CAM.follow((u) => { const f = u * (tStock0 - 2); const k = E.clamp((f + 8) / (tSued + 8)); return [E.lerp(1.5, 0.2, k), E.lerp(1.2, 1.1, k) + 1.3 * Math.sin(Math.PI * k) * 0.8, E.lerp(0.4, -2.35, k)]; }, [0.9, 0.6, 3.4], [0, 0.2, -0.6], 46),
          act: (S, u, f) => { flyScroll(f); S.actor("lawyer", { x: 1.6, z: 0.35, expr: "stern", prop: "point", look: -0.4 }); S.actor("putnam", { x: 0, y: 0.35, z: -3.0, expr: f < tSued ? "neutral" : "shock" });
            S.kick(tSued, 0.12); S.pop("impact", tSued, 22, { x: 0.3, y: 2.2, z: -2.1, w: 1.2, h: 0.5, text: "SUED!" });
            S.pop("label", tEight - 2, 44, { x: 0.6, y: 3.0, z: -1.2, w: 1.3, h: 0.45, text: "1830", bg: GOLD, col: INK }); } },
        // 1 · over his stock picks: close on Amory behind the dock rail — shocked; HIS STOCK PICKS card
        { set: "court", word: [0, "man"], lead: 3, light: "interior", cam: CAM.fit([-1.55, 1.45, 0.3], { w: 1.7, a0: 12, a1: 4, elev: 2, push: 0.12 }),
          act: (S, u, f) => { H.scroll.position.set(0.2, 1.1, -2.35); S.actor("amory", { x: -1.55, z: 0.3, expr: f >= tStock0 ? "shock" : "nervous", look: 0.4 });
            S.pop("label", tStock0 - 2, 34, { x: -1.5, y: 2.45, z: 0.5, w: 1.4, h: 0.32, text: "HIS STOCK PICKS", bg: CRIMSON, col: "#ffffff", hold: true }); S.pop("sweat", tPicks, 20, { x: -1.3, y: AH + 0.25, z: 0.45, w: 0.2, h: 0.2, pop: false }); } },
        // 2 · Imagine you're that man: whip to snowy Boston — Amory strolls toward us, FRANCIS AMORY card
        { set: "boston", beat: 1, trans: "whip", dir: 1, light: "cold", cam: CAM.fit([0, 1.7, -0.8], { w: 4.6, a0: -8, a1: 2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { snowy(S); H.bag.visible = false; S.actor("amory", { x: 0.2, z: E.lerp(-2.0, -0.3, u), mode: "stroll", phase: f * 0.05, expr: "smile" });
            S.pop("label", tFran - 2, 50, { x: 0.2, y: 2.6, z: 0.2, w: 2.0, h: 0.42, text: "FRANCIS AMORY", bg: GOLD, col: INK, hold: true }); } },
        // 3 · A rich Boston merchant: dissolve — McLean in his tricorn walks up with a money bag
        { set: "boston", beat: 2, trans: "dissolve", light: "cold", cam: CAM.fit([0.3, 1.6, -0.3], { w: 3.4, a0: 10, a1: 2, elev: 4, push: 0.06 }),
          act: (S, u, f) => { snowy(S); H.bag.position.set(E.lerp(1.6, 0.85, u), 0.95, 0.05); S.actor("mclean", { x: E.lerp(1.9, 1.1, u), z: -0.1, mode: "stroll", phase: f * 0.05, expr: "grin", prop: "hold", look: -0.4 });
            S.actor("amory", { x: -0.6, z: -0.3, expr: "smile", look: 0.4 }); S.pop("label", tMerch - 2, 40, { x: 1.2, y: 2.55, z: 0.1, w: 1.8, h: 0.38, text: "BOSTON MERCHANT", bg: "#f4efe2", col: "#5a2a1a", hold: true }); } },
        // 4 · leaves you fifty thousand dollars: two-shot, the bag swings into Amory's arms — $50,000
        { set: "boston", word: [2, "leaves"], lead: 3, light: "cold", cam: CAM.fit([0.15, 1.35, 0.0], { w: 2.3, a0: -8, a1: 0, elev: 3, push: 0.1 }),
          act: (S, u, f) => { snowy(S); const k = E.ss(E.prog(f, tLeaves, tFifty + 4)); H.bag.position.set(E.lerp(0.75, -0.25, k), 0.95 + 0.3 * Math.sin(Math.PI * k), 0.15);
            S.actor("mclean", { x: 0.85, z: -0.1, expr: "smile", prop: "hold", look: -0.5 }); S.actor("amory", { x: -0.45, z: -0.1, expr: f >= tFifty ? "shock" : "smile", prop: "hold", look: 0.5 });
            S.pop("word", tFifty - 2, 46, { x: 0.2, y: 2.35, z: 0.3, w: 1.5, h: 0.5, text: "$50,000", col: GOLD, hold: true }); S.pop("coin", tInvest, 16, { x: -0.25, y: 1.6, z: 0.3, w: 0.6, h: 0.6 }); } },
        // 5 · His widow lives on the income: whip into the violet parlour — Ann by the fire, coins hop into her jar
        { set: "parlour", beat: 3, trans: "whip", dir: -1, light: "interior", cam: CAM.fit([-0.6, 1.1, -1.2], { w: 2.6, a0: -12, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.will.p.visible = false; H.jar.coins.forEach((c, i) => (c.visible = i < 3 + Math.floor(E.prog(f, S.a, tIncome + 10) * 5)));
            S.actor("ann", { x: -0.9, z: -1.3, mode: "sit", expr: f >= tIncome ? "smile" : "neutral", look: 0.4 });
            S.pop("coin", tIncome - 2, 16, { x: 0.3, y: 1.25, z: -1.2, w: 0.4, h: 0.4 }); S.pop("label", tIncome - 3, 30, { x: -0.2, y: 2.25, z: -1.0, w: 1.5, h: 0.34, text: "THE INCOME", bg: GOLD, col: INK }); } },
        // 6 · then Harvard and a hospital get the rest: wide parlour — the door opens, the Harvard lawyer and the doctor peek in
        { set: "parlour", word: [3, "then"], lead: 3, light: "interior", cam: CAM.fit([0.6, 1.4, -2.0], { w: 4.4, a0: 8, a1: 2, elev: 5, push: 0.06 }),
          act: (S, u, f) => { H.will.p.visible = false; H.door.leaf.rotation.y = 1.3 * E.ss(E.prog(f, S.a, S.a + 12));
            S.actor("ann", { x: -0.9, z: -1.3, mode: "sit", expr: "smile", look: 0.6 });
            S.actor("lawyer", { x: 1.7, z: -2.5, expr: f >= tRest ? "grin" : "smile", look: -0.4 }); S.actor("doctor", { x: 2.6, z: -2.6, expr: f >= tRest ? "grin" : "smile", look: -0.4 });
            S.pop("label", tHarv3 - 2, 60, { x: 1.6, y: 2.4, z: -2.2, w: 1.1, h: 0.3, text: "HARVARD", bg: CRIMSON, col: "#ffffff", hold: true });
            S.pop("label", tHosp - 2, 46, { x: 2.65, y: 2.4, z: -2.2, w: 1.1, h: 0.3, text: "HOSPITAL", bg: "#2a6a9a", col: "#ffffff", hold: true }); S.pop("stars", tRest, 16, { x: 2.1, y: 2.0, z: -2.2, w: 1.2, h: 0.6 }); } },
        // 7 · His will says one thing: dissolve to an insert of the will on the table
        { set: "parlour", beat: 4, trans: "dissolve", light: "lamp", steady: true, coc: 10, cam: CAM.fit([0.65, 0.78, -1.35], { w: 0.8, a0: 4, a1: -2, elev: 55, push: 0.08 }),
          act: (S, u, f) => { H.will.draw({ k: Math.round(10 * E.ss(E.prog(f, tSafe4 - 10, tSafe4 + 4))) / 10 }); } },
        // 8 · buy safe and productive stock: close on Amory with the will — SAFE / PRODUCTIVE cards
        { set: "parlour", word: [4, "safe"], lead: 2, light: "interior", cam: CAM.fit([0.4, 1.45, -0.6], { w: 1.6, a0: 10, a1: 2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.will.p.visible = false; S.actor("amory", { x: 0.4, z: -0.6, expr: "neutral", prop: "chin", look: 0.1 });
            S.pop("label", tSafe4 - 2, 50, { x: 0.1, y: 2.45, z: -0.4, w: 0.7, h: 0.28, text: "SAFE", bg: GREEN, col: "#ffffff", hold: true });
            S.pop("label", tProd - 2, 36, { x: 0.5, y: 2.12, z: -0.4, w: 1.15, h: 0.28, text: "PRODUCTIVE", bg: GOLD, col: INK, hold: true }); } },
        // 9 · So you buy two factory companies and an insurer: whip to Boston — the three company signs, Amory points
        { set: "boston", beat: 5, trans: "whip", dir: 1, light: "day", cam: CAM.fit([0, 2.0, -2.2], { w: 5.0, a0: -6, a1: 3, elev: 5, push: 0.05 }),
          act: (S, u, f) => { snowy(S); H.bag.visible = false; S.actor("amory", { x: -0.4, z: -1.2, expr: "grin", prop: "point", look: 0.3 });
            [tTwo, tComp, tIns].forEach((t, i) => { S.pop("sparks", t, 14, { x: -1.7 + i * 1.7, y: 2.6, z: -3.0, w: 1.0, h: 0.6 }); H.signs[i].position.y = 0.12 * E.bounce(E.prog(f, t - 4, t + 6)); }); } },
        // 10 · ...and an insurer: close — Amory fans three share certificates, pleased
        { set: "boston", word: [5, "an"], lead: 2, light: "day", cam: CAM.fit([0, 1.45, 0.1], { w: 1.5, a0: -6, a1: 2, elev: 3, push: 0.12 }),
          act: (S, u, f) => { snowy(S); H.bag.visible = false; H.certs.forEach((c, i) => { c.position.set(-0.22 + i * 0.22, 0.92 + (i === 1 ? 0.05 : 0), 0.35); c.rotation.z = (1 - i) * 0.25; });
            S.actor("amory", { x: 0, z: 0.1, expr: "laugh", prop: "hold" }); S.pop("stars", tIns, 16, { x: 0, y: 1.55, z: 0.45, w: 0.9, h: 0.4 }); } },
        // 11 · Then the prices slide: whip to the pale-blue stage — the three certificate sleds whoosh down SHARE PRICES slope
        { set: "slope", beat: 6, trans: "whip", dir: -1, light: SKY, cam: CAM.fit([1.0, 1.3, -1.0], { w: 4.0, a0: 6, a1: -2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { H.sleds.forEach((s, i) => sled(s, E.easeIn(E.prog(f, tPrices - 6 - i * 3, tSlide + 14 - i * 3)), i));
            S.actor("amory", { x: 2.3, z: 0.3, expr: f >= tSlide ? "shock" : "nervous", look: -0.5 });
            S.pop("arrow", tSlide - 2, 26, { x: 1.4, y: 2.8, z: -0.4, w: 0.5, h: 0.9, dir: "down" }); S.pop("speed", tPrices, 20, { x: 1.0, y: 1.6, z: -0.8, w: 2.0, h: 0.6 }); } },
        // 12 · Harvard calls it speculation: smash to court — the crimson lawyer points: "You speculated!"
        { set: "court", beat: 7, trans: "smash", light: "interior", cam: CAM.fit([0, 1.5, 0.3], { w: 3.8, a0: -6, a1: 2, elev: 3, push: 0.08 }),
          act: (S, u, f) => { H.scroll.position.set(0.2, 1.42, -2.35); S.actor("lawyer", { x: 1.5, z: 0.35, expr: "stern", prop: "point", look: -0.6 }); S.actor("amory", { x: -1.55, z: 0.3, expr: "nervous", look: 0.5 });
            S.say("You speculated!", tSpec - 4, 46, { x: 1.2, y: AH + 0.8, z: 0.5, w: 1.4, h: 0.45, tail: "right" }); } },
        // 13 · and wants you to cover the losses: close on Amory, sweating; PAY IT BACK card
        { set: "court", word: [7, "cover"], lead: 4, light: (u) => K.mixLight(K.light("interior"), K.light("danger"), E.ss(u) * 0.5), cam: CAM.fit([-1.55, 1.5, 0.3], { w: 1.3, a0: -4, a1: 4, elev: 1, push: 0.14 }), coc: 9,
          act: (S, u, f) => { S.actor("amory", { x: -1.55, z: 0.3, expr: "pained", look: 0.3 }); S.pop("sweat", tCover, 24, { x: -1.35, y: AH + 0.25, z: 0.45, w: 0.2, h: 0.2, pop: false });
            S.pop("label", tLoss - 3, 30, { x: -1.55, y: 2.3, z: 0.5, w: 1.1, h: 0.3, text: "PAY IT BACK", bg: RED, col: "#ffffff", hold: true }); } },
        // 14 · So which stock would've been safe?: dissolve to Boston at night — Amory alone under the lamp, chin in hand, ?
        { set: "boston", beat: 8, trans: "dissolve", light: "night", cam: CAM.fit([-0.9, 1.6, -0.3], { w: 2.4, a0: -12, a1: -4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { snowy(S); H.bag.visible = false; S.actor("amory", { x: -0.7, z: -0.3, expr: "neutral", prop: "chin", look: 0.2 });
            S.pop("question", tWhich - 2, 50, { x: -0.25, y: AH + 0.6, z: -0.1, w: 0.4, h: 0.55, hold: true }); S.pop("question", tSafe8 - 2, 20, { x: -1.15, y: AH + 0.75, z: -0.1, w: 0.3, h: 0.4 }); } },
        // 15 · You see, nobody blames a careful driver: whip to a farm road in a storm — the car creeps toward us, hail starts
        { set: "road", beat: 9, trans: "whip", dir: 1, light: "storm", cam: CAM.fit([0, 1.2, -1.0], { w: 5.4, a0: -10, a1: -2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { hail(f, 0.7); H.car.position.z = E.lerp(-6, -2.2, E.ss(u)); H.car.wheels.forEach((w) => (w.rotation.y = f * 0.2));
            S.pop("label", tCareful - 2, 40, { x: 0, y: 2.6, z: -1.6, w: 2.1, h: 0.42, text: "CAREFUL DRIVER", bg: GREEN, col: "#ffffff", hold: true }); } },
        // 16 · for a hailstorm: Ned beside his dented car shrugs as hail pings — DINK! DINK!
        { set: "road", word: [9, "a", 1], lead: 2, light: "storm", cam: CAM.fit([0.6, 1.25, -1.0], { w: 2.8, a0: 14, a1: 6, elev: 4, push: 0.08 }),
          act: (S, u, f) => { hail(f, 1.2); H.car.position.z = -2.2; S.actor("ned", { x: 1.6, z: -1.2, expr: f >= tHail ? "dazed" : "nervous", prop: "shrug", look: -0.3 });
            for (let q = 0; q < 3; q++) S.pop("impact", tHail - 4 + q * 9, 10, { x: -0.4 + q * 0.45, y: 1.7, z: -1.2, w: 0.55, h: 0.3, text: "DINK!", sfx: q ? false : undefined }); } },
        // 17 · Justice Samuel Putnam asks how you drove: whip to the bench — Putnam leans down: "How did you drive?"
        { set: "court", beat: 10, trans: "whip", dir: -1, light: "interior", cam: CAM.fit([0, 2.05, -2.6], { w: 2.2, a0: -6, a1: 2, elev: -4, push: 0.08 }),
          act: (S, u, f) => { H.scroll.position.set(0.2, 1.42, -2.35); S.actor("putnam", { x: 0, y: 0.35, z: -3.0, expr: "smile", look: 0.1, headTilt: 6 });
            S.pop("label", tJust - 2, 36, { x: 0, y: 3.05, z: -2.3, w: 1.9, h: 0.34, text: "JUSTICE PUTNAM", bg: "#2a3a6a", col: GOLD });
            S.say("How did you drive?", tAsks - 3, 36, { x: 0.5, y: 2.55, z: -2.4, w: 1.35, h: 0.45, tail: "left" }); } },
        // 18 · Watch, he writes: dissolve — Putnam writing at the bench, low angle from the floor of the court
        { set: "court", beat: 11, trans: "dissolve", light: "lamp", cam: CAM.fit([0.2, 1.85, -2.6], { w: 3.0, a0: 18, a1: 10, elev: -8, push: 0.06 }),
          act: (S, u, f) => { H.scroll.visible = false; H.page.draw({ n: 0 }); S.actor("putnam", { x: 0, y: 0.35, z: -3.0, expr: "stern", prop: "hold", look: 0.3 }); } },
        // 19 · prudence, discretion and intelligence: insert on the page — the three words appear in ink, one per word
        { set: "court", word: [11, "prudence,"], lead: 4, light: "lamp", steady: true, coc: 11, cam: CAM.fit([0.6, 1.15, -2.3], { w: 0.85, a0: -4, a1: 2, elev: 48, push: 0.1 }),
          act: (S, u, f) => { H.scroll.visible = false; H.page.draw({ n: (f >= tPru ? 1 : 0) + (f >= tDisc ? 1 : 0) + (f >= tIntel ? 1 : 0) }); } },
        // 20 · manage their own affairs: Putnam raises the finished page; Amory and the lawyer listen below
        { set: "court", word: [11, "manage"], lead: 3, light: "interior", cam: CAM.fit([0, 1.7, -1.2], { w: 4.6, a0: -10, a1: -2, elev: 4, push: 0.06 }),
          act: (S, u, f) => { H.scroll.visible = false; H.page.draw({ n: 4 }); S.actor("putnam", { x: 0, y: 0.35, z: -3.0, expr: "smile", prop: "up" });
            S.actor("amory", { x: -1.55, z: 0.3, expr: "nervous", look: 0.4 }); S.actor("lawyer", { x: 1.55, z: 0.35, expr: "neutral", look: -0.4 }); } },
        // 21 · That line becomes the prudent man rule: the gold banner drops over the bench on "rule." — confetti
        { set: "court", beat: 12, light: "golden", cam: CAM.fit([0, 2.4, -2.4], { w: 5.2, a0: 6, a1: -2, elev: 4, push: 0.06 }),
          act: (S, u, f) => { H.scroll.visible = false; H.page.draw({ n: 4 }); const kb = E.bounce(E.prog(f, tRule - 8, tRule + 6)); H.banner.visible = f >= tPrud12 - 4; H.banner.position.y = E.lerp(6.0, 3.0, f < tRule - 8 ? 0 : kb);
            S.actor("putnam", { x: 0, y: 0.35, z: -3.0, expr: f >= tRule ? "grin" : "smile", prop: f >= tRule ? "point" : "hold" });
            S.kick(tRule, 0.08); S.pop("confetti", tRule, 28, { x: 0, y: 3.0, z: -2.2, w: 4.0, h: 1.6, pop: false }); } },
        // 22 · You win.: close on Amory, relief — NOT LIABLE (music stops)
        { set: "court", beat: 13, light: "golden", cam: CAM.fit([-1.55, 1.5, 0.3], { w: 1.4, a0: 8, a1: 2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { S.actor("amory", { x: -1.55, z: 0.3, expr: f >= tWin ? "relief_open" : "nervous", look: 0.2 });
            S.pop("label", tWin - 2, 24, { x: -1.55, y: 2.25, z: 0.5, w: 1.1, h: 0.3, text: "NOT LIABLE", bg: GREEN, col: "#ffffff", hold: true }); } },
        // 23 · Not because your stocks were safe: push THROUGH into the vault — SAFE STOCK door, Amory unsure
        { set: "vault", word: [13, "Not"], lead: 2, trans: "zoom", light: "vault", cam: CAM.fit([0, 2.0, -2.2], { w: 4.2, a0: -6, a1: 2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { swing(0); S.actor("amory", { x: -1.4, z: -0.9, expr: f >= tSafe13 ? "nervous" : "neutral", look: 0.5 });
            S.pop("question", tSafe13 - 2, 24, { x: -0.95, y: AH + 0.6, z: -0.7, w: 0.35, h: 0.5 }); } },
        // 24 · Because, the judge wrote, do what you will: the vault door rattles, the wheel spins, Amory clutches the CAPITAL bag pedestal
        { set: "vault", beat: 14, trans: "dissolve", light: "vault", cam: CAM.fit([0.1, 1.6, -1.6], { w: 3.4, a0: 10, a1: 4, elev: 3, push: 0.08 }),
          act: (S, u, f) => { const sh = f >= tDo ? 0.05 * Math.sin(f * 1.7) : 0; swing(Math.max(0, sh)); H.vd.wheel.rotation.z = f >= tDo ? (f - tDo) * 0.25 : 0;
            S.actor("amory", { x: -0.4, z: -0.4, expr: f >= tDo ? "nervous" : "neutral", look: 0.6 }); if (f >= tDo) S.kick(tDo, 0.03); } },
        // 25 · the capital is at hazard.: close on the CAPITAL bag — the vault door BANGS open, the storm cloud zaps the bag — HAZARD!
        { set: "vault", word: [14, "the", 1], lead: 2, trans: "smash", light: (u, lf, f) => (f >= tHaz ? K.light("danger") : K.light("vault")), cam: CAM.fit([0.5, 1.4, -1.3], { w: 2.9, a0: -8, a1: 2, elev: 4, push: 0.08 }),
          act: (S, u, f) => { const o = E.back(E.prog(f, tHaz - 3, tHaz + 6)); swing(1.4 * o); H.cloud.position.z = -4.3 + 2.2 * E.ss(E.prog(f, tHaz, tHaz + 14)); H.cloud.scale.setScalar(1 + 0.4 * E.ss(E.prog(f, tHaz, tHaz + 14)));
            const b = E.prog(f, tHaz, tHaz + 16); H.cbag.position.y = 0.8 + 0.5 * Math.sin(Math.PI * b); H.cbag.rotation.z = 0.5 * Math.sin(Math.PI * b);
            S.actor("amory", { x: -0.35, z: -0.5, expr: f >= tHaz ? "shock" : "nervous", look: 0.6 });
            S.kick(tHaz, 0.26); S.pop("zap", tHaz, 18, { x: 0.8, y: 1.9, z: -0.8, w: 0.8, h: 1.2 }); S.pop("impact", tHaz, 30, { x: 0.4, y: 2.7, z: -0.8, w: 1.5, h: 0.55, text: "HAZARD!" }); S.pop("smoke", tHaz + 2, 20, { x: 0.2, y: 1.5, z: -1.8, w: 2.2, h: 1.0 }); } },
        // 26 · Follow…: calm golden Boston street — Amory faces us, pleased, pointing up at the follow card, framed low
        { set: "boston", word: [15, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0, 2.1, 0.4], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.bag.visible = false; S.actor("amory", { x: -0.1, z: 0.55, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
