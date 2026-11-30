// "The Shout That Held for an Afternoon" — Black Thursday, October 24, 1929. The ticker ran about four hours late;
// the big bankers met at J.P. Morgan & Co. (23 Wall Street) and formed a buying pool; at about 1:30 p.m. Richard
// Whitney, the exchange's acting president, walked to Post No. 2 and bid 205 for 10,000 shares of U.S. Steel (which had
// slid to about 190). Prices bounced back that afternoon. Monday Oct 28 the Dow fell about 13 %, Tuesday about 12 %;
// by July 8, 1932 it closed at 41.22, about 89 % below its 381.17 peak.
// Worlds: the 1929 trading floor (tall green hall, plank floor littered with order slips, the octagonal POST 2 · U.S.
// STEEL booth with a flip price board, a big wall board; day and an empty night in 1932), a brokerage customers' room
// (wallpaper, rows of chairs, a crawling ticker-tape band, a big clock, a chalkboard), the J.P. Morgan partners' room
// (dark panels, rug, long table, money bags dropped into a brass POOL pot), Lou's 1929 kitchen (a sagging shelf of
// STOCKS jars, an EARNINGS bracket hammered in), and a sky-blue balloon stage (a BID pump inflating a PRICE balloon
// tied to a PROFITS crate).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const PI = Math.PI;
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#d23a3a", GREEN = "#2f9a5a", CREAM = "#f4ecd8";
  const SKY = K.backdrop("#4fa3d8");
  const SKYDUSK = K.backdrop("#e0875a");

  const tt = (B, s, bg, fg, pw, ph, font = "Georgia") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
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
  const center = (c, txt, x, y, fs, col, font = "Georgia") => { c.fillStyle = col; c.font = `bold ${fs}px ${font}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, x, y); };

  // painters
  const postPaint = (c, w, h, q) => { c.fillStyle = "#1e2a24"; c.fillRect(0, 0, w, h); c.strokeStyle = GOLD; c.lineWidth = 12; c.strokeRect(10, 10, w - 20, h - 20);
    center(c, "U.S. STEEL", w / 2, h * 0.2, Math.round(h * 0.15), GOLD); c.fillStyle = CREAM; c.fillRect(w * 0.1, h * 0.34, w * 0.8, h * 0.56);
    center(c, q.v ?? "205", w / 2, h * 0.63, Math.round(h * 0.46), q.col ?? INK); };
  const wallPaint = (c, w, h, q) => { c.fillStyle = "#24302a"; c.fillRect(0, 0, w, h); c.strokeStyle = GOLD; c.lineWidth = 14; c.strokeRect(12, 12, w - 24, h - 24);
    if (!q.dow) { center(c, "NEW YORK", w / 2, h * 0.36, Math.round(h * 0.2), CREAM); center(c, "STOCK EXCHANGE", w / 2, h * 0.64, Math.round(h * 0.17), CREAM); return; }
    center(c, "DOW JONES", w / 2, h * 0.2, Math.round(h * 0.14), GOLD); center(c, "381", w * 0.26, h * 0.6, Math.round(h * 0.34), "#9ab8a8");
    center(c, "→", w * 0.5, h * 0.6, Math.round(h * 0.3), CREAM); center(c, "41", w * 0.75, h * 0.6, Math.round(h * 0.4), q.red ? "#ff6a5a" : CREAM);
    if (q.pct) center(c, "−89%", w * 0.5, h * 0.88, Math.round(h * 0.15), "#ff6a5a"); };
  const tapePaint = (c, w, h, q) => { c.fillStyle = "#f6efd8"; c.fillRect(0, 0, w, h); c.fillStyle = INK; c.font = `bold ${Math.round(h * 0.5)}px Courier New`; c.textBaseline = "middle";
    const s = "STEEL 205 ... GE 315 ... US STL 204 ... RCA 68 ... STEEL 203 ... ", sw = c.measureText(s).width, o = (q.o ?? 0) % sw;
    for (let x = -o; x < w; x += sw) c.fillText(s, x, h * 0.55); };
  const chalkPaint = (c, w, h, q) => { c.fillStyle = "#2c4a3a"; c.fillRect(0, 0, w, h); c.strokeStyle = "#8a6a3a"; c.lineWidth = 18; c.strokeRect(9, 9, w - 18, h - 18);
    center(c, "DOW JONES AVERAGE", w / 2, h * 0.16, Math.round(h * 0.1), "#e8efe4", "Courier New");
    if ((q.n ?? 0) >= 1) { center(c, "MON OCT 28", w * 0.32, h * 0.44, Math.round(h * 0.1), "#e8efe4", "Courier New"); center(c, "−13%", w * 0.76, h * 0.44, Math.round(h * 0.17), "#ff8a7a", "Courier New"); }
    if ((q.n ?? 0) >= 2) { center(c, "TUE OCT 29", w * 0.32, h * 0.74, Math.round(h * 0.1), "#e8efe4", "Courier New"); center(c, "−12%", w * 0.76, h * 0.74, Math.round(h * 0.17), "#ff8a7a", "Courier New"); } };

  return {
    cast: {
      lou: { jacket: "#4a7ab8", pants: "#3b3f52", boots: "#2a1a14", hat: "cap", cap: "#d9a441", skin: "#f5c9a0", buttons: "#e8e0c8" },
      whitney: { jacket: "#1f2130", pants: "#1f2130", boots: "#121216", hat: "hair", hair: "#2a2018", skin: "#f2d0b0", buttons: GOLD, pins: "#ffffff" },
      t1: { jacket: "#8a5a3a", pants: "#3a3030", boots: "#2a1a14", hat: "bowler", skin: "#f0c8a0", moustache: "#5a3a24" },
      t2: { jacket: "#5a6a7a", pants: "#2a2d36", boots: "#141418", hat: "bowler", skin: "#e8b890" },
      t3: { jacket: "#6a4a6a", pants: "#2a2d36", boots: "#141418", hat: "hair", hair: "#3a2a1a", skin: "#c89068" },
      t4: { jacket: "#3a5a4a", pants: "#3a3030", boots: "#2a1a14", hat: "cap", cap: "#5a5a62", skin: "#ffe2c2" },
      b1: { jacket: "#2a2a34", pants: "#2a2a34", boots: "#121216", hat: "tophat", skin: "#f8d8c0", moustache: "#d8d0c0", buttons: GOLD, build: "stout" },
      b2: { jacket: "#3a2a2a", pants: "#2a2a34", boots: "#121216", hat: "tophat", skin: "#f0c8a8", moustache: "#5a3a24", buttons: GOLD },
      b3: { jacket: "#26343a", pants: "#2a2a34", boots: "#121216", hat: "bowler", skin: "#f5c9a0", buttons: GOLD, build: "stout" },
      inv1: { jacket: "#c25a3a", pants: "#3b3f52", boots: "#3a2418", hat: "bowler", skin: "#ffe2c2" },
      inv2: { jacket: "#3a7a5a", pants: "#3b3f52", boots: "#3a2418", hat: "hair", hair: "#7a4a2a", skin: "#e8b890", dress: "#3a7a5a" },
    },
    sets: {
      // the trading floor: tall green hall, plank floor with slips, POST 2 booth with the U.S. Steel board, a big wall board
      floor: (B) => {
        B.set.room({ style: "office", w: 18, d: 14, h: 8, door: false, wall: "plaster:#a8b89a", floor: "planks:#b8885a", windows: [-6, -2, 2, 6], ceil: "plaster:#e8e2d0" });
        // the octagonal trading post
        B.cyl(1.3, 1.3, 1.1, "westwood:#7a4a2c", 0, 0, -3, { seg: 8 }); B.cyl(1.38, 1.38, 0.08, "#3a2418", 0, 1.1, -3, { seg: 8 });
        for (let i = 0; i < 4; i++) { const a = PI / 4 + (i * PI) / 2; B.cyl(0.06, 0.06, 1.6, "metal:#c9a44a", Math.cos(a) * 1.15, 1.15, -3 + Math.sin(a) * 1.15, { seg: 8 }); }
        B.cyl(1.55, 1.55, 0.6, "westwood:#6a3a20", 0, 2.75, -3, { seg: 8 });
        B.plate(2.1, 0.42, tt(B, "POST 2 · U.S. STEEL", CREAM, "#3a2418", 2.1, 0.42), 0, 3.05, -1.36, { d: 0.04, edge: GOLD });
        H.post = live(B, 1.6, 0.95, 0, 3.85, -2.9, postPaint, { frame: GOLD, init: { v: "205" } });
        H.wall = live(B, 5.2, 2.4, 0, 6.1, -6.8, wallPaint, { frame: GOLD, init: {} });
        // slips all over the floor
        const rr = B.R(17); for (let i = 0; i < 70; i++) { const x = (rr() - 0.5) * 14, z = -5 + rr() * 9; B.plate(0.22, 0.14, "#fbf8ee", x, 0.012, z, { d: 0.004, rx: -PI / 2, edge: "#fbf8ee", cast: false }); }
        for (const sx of [-6.5, 6.5]) B.cyl(0.35, 0.35, 8, "plaster:#e8e2d0", sx, 0, -5.5, { seg: 16 });
        B.prop.lamp({ kind: "hang", x: -3.5, y: 8, z: -2, col: "#c9a44a", cord: 2.2 }); B.prop.lamp({ kind: "hang", x: 3.5, y: 8, z: -2, col: "#c9a44a", cord: 2.2 });
        B.lamp(0, 6, 2, "#fff0d8", 5, 18);
        H.broom = 0;
      },
      // a brokerage customers' room: rows of chairs, a crawling tape band, a big clock, a chalkboard
      tape: (B) => {
        B.set.room({ style: "office", w: 9, d: 7, h: 4, door: false, wall: "wallpaper:#7a5a3a", floor: "carpet:#5a3a3a" });
        H.band = live(B, 6.4, 0.5, 0, 3.0, -3.42, tapePaint, { frame: "#3a2418", init: { o: 0 } });
        H.clock = B.prop.clock({ x: 3.2, y: 1.9, z: -3.38, r: 0.42 });
        H.chalk = live(B, 3.0, 1.6, -1.2, 1.75, -3.4, chalkPaint, { frame: "#8a6a3a", init: { n: 0 } });
        for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) B.prop.chair({ x: -1.8 + i * 1.2, z: -0.6 + r * 1.3, ry: PI });
        B.prop.lamp({ kind: "hang", x: 0, y: 4, z: -1, col: "#c9a44a", cord: 1.0 }); B.lamp(0, 3.4, 1.5, "#fff0d8", 4, 10);
      },
      // the J.P. Morgan partners' room: dark panels, rug, long table, money bags and the brass POOL pot
      morgan: (B) => {
        B.set.room({ style: "library", w: 8, d: 6.5, h: 3.8, door: false, wall: "panel:#4a2e1c", floor: "floor:#6a4630", windows: [2.2] });
        B.prop.rug({ x: 0, z: -1.0, w: 4.4, d: 3.0, col: "#7a2a2a" });
        B.prop.table({ x: -0.4, z: -1.4, w: 3.0, d: 1.1, col: "floor:#5a3420" });
        H.pot = B.dyn(B.grp(0.6, 0.78, -1.4, 0, 1)); B.cyl(0.35, 0.28, 0.4, "metal:#c9a44a", 0, 0, 0, { in: H.pot, seg: 20 });
        B.plate(0.5, 0.18, tt(B, "POOL", GOLD, INK, 0.5, 0.18), 0, 0.2, 0.33, { in: H.pot, d: 0.01, edge: GOLD });
        H.bags = []; for (let i = 0; i < 4; i++) H.bags.push(B.dyn(B.prop.moneyBag({ x: -1.6 + i * 0.45, y: 0.78, z: -1.5, size: 0.5 })));
        B.plate(1.8, 0.4, tt(B, "23 WALL ST.", "#2a1a10", GOLD, 1.8, 0.4), -1.2, 2.9, -3.2, { d: 0.03, edge: GOLD });
        B.prop.lamp({ kind: "hang", x: -0.4, y: 3.8, z: -1.4, col: "#3a6a3a", cord: 1.4 }); B.lamp(0, 3.0, 1.5, "#ffe8c8", 3.5, 10);
      },
      // Lou's 1929 kitchen: tiles, a sagging shelf of STOCKS jars, the EARNINGS bracket and a mallet
      kitchen: (B) => {
        B.set.room({ style: "kitchen", w: 7, d: 6, h: 3.4, door: false, windows: [-2.2] });
        H.shelf = B.dyn(B.grp(-1.3, 1.95, -2.75, 0, 1)); B.box(2.6, 0.08, 0.45, "planks:#8a5a34", 1.3, 0, 0, { in: H.shelf });
        const jc = ["#e0443a", "#3f8fe0", GOLD, GREEN, "#e88ab0"]; for (let i = 0; i < 5; i++) { B.cyl(0.13, 0.13, 0.34, "glass:#cfe8f0", 0.35 + i * 0.48, 0.08, 0, { in: H.shelf, seg: 14 }); B.cyl(0.14, 0.14, 0.06, jc[i], 0.35 + i * 0.48, 0.42, 0, { in: H.shelf, seg: 14 }); }
        B.plate(1.1, 0.22, tt(B, "STOCKS", CREAM, INK, 1.1, 0.22), 1.3, -0.06, 0.24, { in: H.shelf, d: 0.01, edge: "#5a3a24" });
        B.box(0.12, 0.3, 0.3, "metal:#5a5e66", -1.3 + 0.06, 1.65, -2.75); // left bracket (old, fixed)
        H.brk = B.dyn(B.grp(0.9, 1.4, -2.8, 0, 1)); B.box(0.1, 0.5, 0.36, "metal:#3a3e46", 0, 0, 0, { in: H.brk }); B.box(0.1, 0.06, 0.42, "metal:#3a3e46", 0, 0.48, 0.03, { in: H.brk });
        B.plate(0.9, 0.2, tt(B, "EARNINGS", GOLD, INK, 0.9, 0.2), 0, 0.22, 0.2, { in: H.brk, d: 0.01, edge: GOLD }); hide(H.brk);
        H.mallet = B.dyn(B.grp(1.7, 1.3, -2.3, 0, 1)); B.cyl(0.035, 0.035, 0.6, "#7a4a2c", 0, 0, 0, { in: H.mallet, seg: 8 }); B.box(0.34, 0.16, 0.16, "metal:#4a4e56", 0, 0.6, 0, { in: H.mallet }); hide(H.mallet);
        B.prop.counter({ x: 2.2, z: -2.6, w: 1.8, h: 0.95, col: "#f4f0e6", top: "#3a6a8a" }); B.prop.plant({ x: -3.0, z: -2.5 });
        B.prop.lamp({ kind: "hang", x: 0, y: 3.4, z: -1.2, col: "#e0443a", cord: 0.8 }); B.lamp(0, 3.0, 1.5, "#fff2dc", 4, 10);
      },
      // sky-blue balloon stage: a BID pump inflates a red PRICE balloon tied to a PROFITS crate
      balloon: (B) => {
        B.set.stage({ floor: "#f4ead8", back: "#4fa3d8" });
        H.crate = B.prop.crate({ x: 0.8, z: -0.6, size: 0.7, label: "PROFITS" });
        H.bal = B.dyn(B.grp(0.8, 2.0, -0.6, 0, 1)); B.ball(0.75, "#e0443a", 0, 0, 0, { in: H.bal, sy: 1.15 }); B.cone(0.12, 0.18, "#b8302a", 0, -0.92, 0, { in: H.bal });
        B.plate(0.9, 0.32, tt(B, "PRICE", "#ffffff", RED, 0.9, 0.32), 0, 0.05, 0.74, { in: H.bal, d: 0.01, edge: "#ffffff" });
        H.str = B.dyn(B.grp(0.8, 0.7, -0.6, 0, 1)); B.cyl(0.012, 0.012, 1, "#3a3030", 0, 0.5, 0, { in: H.str, seg: 6 });
        B.box(0.7, 0.15, 0.4, "metal:#5a5e66", -1.3, 0, -0.2); B.cyl(0.13, 0.13, 1.0, "#3f8fe0", -1.3, 0.15, -0.2, { seg: 16 });
        B.plate(0.36, 0.18, tt(B, "BID", GOLD, INK, 0.36, 0.18), -1.3, 0.75, -0.06, { d: 0.01, edge: GOLD });
        H.plunger = B.dyn(B.grp(-1.3, 1.15, -0.2, 0, 1)); B.cyl(0.025, 0.025, 0.5, "metal:#8a8f96", 0, 0, 0, { in: H.plunger, seg: 8 }); B.box(0.6, 0.07, 0.07, "#3a2418", 0, 0.5, 0, { in: H.plunger });
        B.lamp(0, 7, 5, "#f0fbff", 7, 22);
      },
    },
    shots: (() => {
      const tShout = W(0, "shout."), tFive = W(5, "five,"), tBack = W(6, "back."), tPush = W(10, "push."), tAft = W(13, "afternoon."), tYears = W(13, "years.");
      const crowd = (S, f, cheer = false, z0 = -0.6) => { [["t1", -1.7, z0], ["t2", 1.6, z0 + 0.2], ["t3", -0.8, z0 + 1.2], ["t4", 0.9, z0 + 1.4]].forEach(([id, x, z], i) =>
        S.actor(id, { x, z, expr: cheer ? (i % 2 ? "laugh" : "grin") : (i % 2 ? "shock" : "nervous"), prop: cheer ? "up" : (i % 2 ? "point" : "paper"), look: -x * 0.3, y: cheer ? 0.12 * Math.abs(Math.sin(f * 0.3 + i)) : 0 })); };
      const slips = (S, f0, n, x0, y, z, spread = 3) => { for (let i = 0; i < n; i++) S.pop("paper", f0 + i * 5, 34, { x: x0 + ((i * 37) % 10 / 10 - 0.5) * spread, y, z: z + (i % 3) * 0.4, w: 0.3, h: 0.22, rise: -2.2, spin: 2, pop: false }); };
      const pumpK = (f) => Math.max(0, Math.sin(f * 0.25)) ** 2;
      const balloonAt = (h) => { H.bal.position.y = 1.7 + 2.6 * h; H.bal.scale.setScalar(0.75 + 0.35 * h); H.str.scale.y = Math.max(0.01, 1.7 + 2.6 * h - 0.75 - 0.7 - 0.6 * (0.75 + 0.35 * h)); };
      const shelfAt = (sag) => { H.shelf.rotation.z = -sag; };
      return [
        // 0 · frame 0: order slips rain through the hall; the camera cranes down onto POST 2 as the Steel board drops
        { set: "floor", f: 0, light: "interior", steady: true, cam: CAM.move({ p: [0.8, 6.8, 4.5], t: [0, 5.2, -3], fov: 46 }, { p: [0.6, 3.2, 1.6], t: [0, 3.5, -3], fov: 44 }, "ss"),
          act: (S, u, f) => { H.post.draw({ v: f < 30 ? "205" : f < 60 ? "198" : "190", col: f < 30 ? INK : RED }); H.wall.draw({}); slips(S, 0, 12, 0, 6.5, -1.5, 5);
            crowd(S, f, false, -0.4); S.pop("arrow", 58, 30, { x: 1.2, y: 3.8, z: -2.6, w: 0.4, h: 0.6, dir: "down" }); } },
        // 1 · with one shout.: low angle on a man in black raising his hand — "205!" bursts on "shout."
        { set: "floor", word: [0, "with"], lead: 3, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.4, 1.9, -0.6], { w: 2.4, a0: -16, a1: -8, e0: -14, e1: -10, push: 0.1 }),
          act: (S, u, f) => { H.post.draw({ v: "190", col: RED }); S.actor("whitney", { x: 0.4, z: -0.6, expr: f >= tShout - 4 ? "stern" : "neutral", prop: f >= tShout - 8 ? "up" : "fists", look: 0.2 });
            S.pop("impact", tShout, 30, { x: 0.4, y: 2.75, z: -0.4, w: 1.6, h: 0.7, text: "205!" }); S.kick(tShout, 0.15); } },
        // 2 · October twenty-fourth.: whip back to the wide floor — traders swarm, slips fall; OCT 24 · 1929
        { set: "floor", word: [1, "October"], lead: 3, trans: "whip", dir: -1, light: "interior", cam: CAM.move({ p: [3.0, 2.6, 5.5], t: [0, 2.0, -3], fov: 44 }, { p: [1.6, 2.3, 4.2], t: [0, 2.0, -3], fov: 44 }, "ss"),
          act: (S, u, f) => { H.post.draw({ v: "190", col: RED }); H.wall.draw({}); crowd(S, f, false, -0.4); slips(S, S.a, 6, 0, 4.5, -1, 4);
            S.pop("label", W(1, "twenty-fourth.") - 4, 42, { x: 0, y: 4.2, z: -1.0, w: 2.4, h: 0.6, text: "OCT 24 · 1929", bg: "#ffffff", col: INK, hold: true }); } },
        // 3 · You're on the exchange floor.: close on Lou the clerk with his order pad — YOU
        { set: "floor", word: [1, "You're"], lead: 3, light: "interior", cam: CAM.fit([-0.4, 1.5, 1.6], { w: 2.4, a0: 14, a1: 8, elev: 4, push: 0.12 }),
          act: (S, u, f) => { S.actor("lou", { x: -0.4, z: 1.6, expr: "nervous", prop: "paper", look: 0.3 }); S.actor("t2", { x: 0.7, z: 0.6, expr: "shock", prop: "point", look: -0.4 });
            S.pop("label", W(1, "You're") - 2, 40, { x: -0.4, y: AH + 0.85, z: 1.7, w: 0.8, h: 0.36, text: "YOU", bg: GOLD, col: INK }); slips(S, S.a, 4, -0.4, 3.2, 1.2, 2); } },
        // 4 · The ticker runs: whip to the customers' room — investors stare up at the crawling tape band
        { set: "tape", word: [2, "The"], lead: 3, trans: "whip", dir: 1, light: "office", cam: CAM.fit([0, 2.1, -1.8], { w: 3.8, a0: 10, a1: 4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.band.draw({ o: Math.round(f * 3) }); H.chalk.draw({ n: 0 }); H.clock.time(1.5 + 0.02 * (f - S.a));
            S.actor("inv1", { x: -1.0, z: -1.6, expr: "nervous", look: 0.2, headTilt: -0.2 }); S.actor("inv2", { x: 1.1, z: -1.8, expr: "shock", prop: "point", look: -0.2 }); } },
        // 5 · four hours late.: insert on the big clock — the hands spin; 4 HOURS LATE
        { set: "tape", word: [2, "four"], lead: 3, steady: true, coc: 10, light: "office", cam: CAM.fit([2.6, 2.1, -3.0], { w: 2.3, a0: -12, a1: -6, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.band.draw({ o: Math.round(f * 3) }); H.clock.time(11 + 4 * E.ss(u));
            S.pop("label", W(2, "late.") - 4, 34, { x: 2.6, y: 1.25, z: -2.9, w: 1.6, h: 0.42, text: "4 HOURS LATE", bg: RED, col: "#ffffff" }); } },
        // 6 · The big bankers huddle: whip to the Morgan partners' room — top hats around the table
        { set: "morgan", word: [3, "The"], lead: 3, trans: "whip", dir: -1, light: "lamp", cam: CAM.fit([-0.4, 1.5, -1.7], { w: 3.6, a0: 12, a1: 4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { S.actor("b1", { x: -1.6, z: -2.3, expr: "stern", prop: "chin", look: 0.4 }); S.actor("b2", { x: 0.6, z: -2.4, expr: "nervous", look: -0.3 }); S.actor("b3", { x: 1.6, z: -0.6, expr: "stern", prop: "point", look: -0.6 }); } },
        // 7 · at J.P. Morgan.: the money bags drop into the POOL pot — 23 WALL ST.
        { set: "morgan", word: [3, "J.P."], lead: 3, light: "lamp", cam: CAM.fit([0.1, 1.2, -1.4], { w: 2.6, a0: -10, a1: -4, elev: 12, push: 0.12 }),
          act: (S, u, f) => { H.bags.forEach((b, i) => { const t0 = S.a + 2 + i * 6, k = E.ss(E.prog(f, t0, t0 + 8)); b.position.x = E.lerp(-1.6 + i * 0.45, 0.6, k); b.position.y = 0.78 + 0.5 * Math.sin(k * PI) + 0.25 * k; b.visible = k < 0.98; });
            for (let i = 0; i < 4; i++) S.pop("coin", S.a + 10 + i * 6, 14, { x: 0.6, y: 1.4, z: -1.3, w: 0.2, h: 0.2, rise: 0.4 });
            S.actor("b2", { x: 1.4, z: -2.2, expr: "grin", prop: "point", look: -0.5 });
            S.pop("label", W(3, "Morgan.") - 4, 30, { x: 0.2, y: 2.05, z: -1.2, w: 1.5, h: 0.4, text: "BUYING POOL", bg: GOLD, col: INK }); } },
        // 8 · Their man Richard Whitney marches: dissolve to the floor — Whitney strides across, traders part
        { set: "floor", word: [4, "Their"], lead: 3, trans: "dissolve", light: "interior", cam: CAM.follow((u) => [0, 1.5, E.lerp(2.4, -1.0, u)], [4.6, 0.35, 0.9], [0, 0.15, -0.3], 42),
          act: (S, u, f) => { H.post.draw({ v: "190", col: RED }); const z = E.lerp(2.4, -1.0, u); S.actor("whitney", { x: 0, z, side: true, mode: "march", phase: f * 0.06, expr: "stern" });
            S.actor("t1", { x: -1.2, z: -2.8, expr: "shock", look: 0.4 }); S.actor("t4", { x: -2.6, z: -2.4, expr: "nervous", look: 0.4 });
            S.pop("label", W(4, "Richard") - 3, 44, { x: 0, y: AH + 0.85, z: z - 0.2, w: 1.6, h: 0.34, text: "RICHARD WHITNEY", bg: "#ffffff", col: INK }); } },
        // 9 · to the U.S. Steel post.: Whitney arrives under the POST 2 sign
        { set: "floor", word: [4, "U.S."], lead: 4, light: "interior", cam: CAM.fit([0.3, 2.3, -1.1], { w: 3.2, a0: -8, a1: -2, e0: 2, e1: 8, push: 0.1 }),
          act: (S, u, f) => { H.post.draw({ v: "190", col: RED }); S.actor("whitney", { x: 0.6, z: -0.9, expr: "stern", prop: "chin", look: -0.3 }); S.actor("t3", { x: -0.8, z: -0.7, expr: "nervous", look: 0.4 }); } },
        // 10 · Steel's under two hundred.: insert on the flip board — 190 in red, an arrow down
        { set: "floor", word: [5, "Steel's"], lead: 3, steady: true, coc: 10, light: "interior", cam: CAM.fit([0, 3.85, -2.9], { w: 2.2, a0: 6, a1: 2, elev: 0, push: 0.1 }),
          act: (S, u, f) => { H.post.draw({ v: "190", col: RED }); S.pop("arrow", W(5, "under") - 2, 26, { x: 0.95, y: 3.85, z: -2.7, w: 0.35, h: 0.5, dir: "down" }); } },
        // 11 · He bids two hundred five, ten thousand shares!: smash to Whitney, arm up, bellowing — "205 for 10,000!"
        { set: "floor", word: [5, "He"], lead: 2, trans: "smash", light: "interior", cam: CAM.fit([0.6, 1.8, -0.9], { w: 2.4, a0: 10, a1: 4, e0: -8, e1: -4, push: 0.12 }),
          act: (S, u, f) => { H.post.draw({ v: "190", col: RED }); S.actor("whitney", { x: 0.6, z: -0.9, expr: "laugh", prop: "up", look: 0.1 });
            S.say("205 for 10,000!", W(5, "bids") - 6, 62, { x: 0.55, y: AH + 1.15, z: -0.6, w: 1.5, h: 0.48, tail: "left" });
            S.pop("impact", tFive, 26, { x: -0.3, y: 2.6, z: -0.6, w: 1.2, h: 0.5, text: "205!" }); S.kick(tFive, 0.14); } },
        // 12 · The crowd roars.: whip wide — the traders throw their hats up, confetti of slips
        { set: "floor", word: [6, "The"], lead: 3, trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0, 1.9, -0.2], { w: 5.0, a0: -6, a1: 2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.post.draw({ v: "190", col: RED }); crowd(S, f, true, -0.3); S.actor("whitney", { x: 0, z: -1.6, expr: "grin", prop: "up" });
            S.pop("confetti", W(6, "roars.") - 4, 40, { x: 0, y: 3.4, z: -0.6, w: 5, h: 2 }); S.pop("word", W(6, "roars.") - 2, 28, { x: -1.6, y: 3.0, z: -0.4, w: 1.4, h: 0.5, text: "HOORAY!", col: GOLD }); } },
        // 13 · Prices bounce back.: the board flips 190 → 205 in green, the arrow springs up
        { set: "floor", word: [6, "Prices"], lead: 3, light: "golden", cam: CAM.fit([0, 3.6, -2.9], { w: 2.8, a0: -6, a1: -2, e0: -6, e1: -2, push: 0.1 }),
          act: (S, u, f) => { const t = W(6, "bounce"); H.post.draw(f >= t ? { v: "205", col: GREEN } : { v: "190", col: RED }); S.kick(t, 0.1);
            S.pop("arrow", t, 34, { x: 1.05, y: 3.9, z: -2.6, w: 0.4, h: 0.6, dir: "up" }); S.pop("sparks", tBack - 2, 18, { x: 0, y: 3.9, z: -2.6, w: 1.8, h: 1.0, col: GOLD }); } },
        // 14 · Did one shout save the market?: dissolve to Lou in late light, puzzled — a question mark
        { set: "floor", word: [7, "Did"], lead: 3, trans: "dissolve", light: "sunset", cam: CAM.fit([-0.3, 1.55, 1.4], { w: 2.0, a0: -10, a1: -5, elev: 2, push: 0.14 }),
          act: (S, u, f) => { S.actor("lou", { x: -0.3, z: 1.4, expr: "nervous", prop: "chin", look: 0.4, headTilt: 0.15 }); S.pop("question", W(7, "save") - 4, 30, { x: 0.3, y: AH + 0.6, z: 1.4, w: 0.45, h: 0.65 }); } },
        // 15 · Four days later, the Dow drops thirteen percent.: flash (time jump) to the customers' room — chalkboard −13%
        { set: "tape", word: [8, "Four"], lead: 2, trans: "flash", light: "storm", cam: CAM.fit([-0.9, 1.9, -2.2], { w: 4.6, a0: 8, a1: 2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const t = W(8, "thirteen"); H.chalk.draw({ n: f >= t ? 1 : 0 }); H.band.draw({ o: Math.round(f * 3) }); S.kick(t, 0.12);
            S.actor("inv1", { x: 0.6, z: -1.0, expr: f >= t ? "shock" : "nervous", look: -0.5 }); S.actor("inv2", { x: -2.6, z: -1.2, expr: f >= t ? "shock" : "neutral", look: 0.4 });
            S.pop("label", W(8, "later,") - 4, 34, { x: -2.2, y: 2.9, z: -2.6, w: 1.6, h: 0.4, text: "4 DAYS LATER", bg: "#ffffff", col: INK }); } },
        // 16 · Next day, twelve more.: the second row chalks on −12%; Lou dazed and sweating
        { set: "tape", word: [8, "Next"], lead: 3, light: "storm", cam: CAM.fit([-0.6, 1.6, -2.2], { w: 3.4, a0: -8, a1: -3, elev: 4, push: 0.12 }),
          act: (S, u, f) => { const t = W(8, "twelve"); H.chalk.draw({ n: f >= t ? 2 : 1 }); S.kick(t, 0.14);
            S.actor("lou", { x: 0.5, z: -1.0, expr: f >= t ? "dazed" : "shock", look: -0.5 }); S.pop("sweat", t, 28, { x: 0.3, y: AH + 0.4, z: -0.9, w: 0.25, h: 0.3 }); S.pop("stars", t + 4, 26, { x: 0.5, y: AH + 0.55, z: -1.0, w: 0.6, h: 0.3 }); } },
        // 17 · You see, it's like propping up a sagging shelf.: push through into Lou's kitchen — he holds up the sagging STOCKS shelf
        { set: "kitchen", word: [9, "You"], lead: 3, trans: "zoom", light: "interior", cam: CAM.fit([0.4, 1.6, -2.4], { w: 3.0, a0: -10, a1: -4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { shelfAt(0.12 - 0.08 * E.ss(E.prog(f, W(9, "propping"), W(9, "shelf.")))); S.actor("lou", { x: 1.1, z: -2.4, expr: "pained", prop: "up", look: -0.3 });
            S.pop("label", W(9, "sagging") - 3, 34, { x: -0.5, y: 2.6, z: -2.4, w: 1.2, h: 0.36, text: "SAGGING", bg: RED, col: "#ffffff" }); } },
        // 18 · It stays up only while you push.: close — Lou's arm trembles, sweat; the shelf wobbles
        { set: "kitchen", word: [10, "It"], lead: 3, light: "interior", cam: CAM.fit([0.9, 1.7, -2.3], { w: 2.2, a0: 10, a1: 6, e0: 2, e1: 6, push: 0.12 }),
          act: (S, u, f) => { shelfAt(0.04 + 0.03 * Math.sin(f * 0.6) * E.prog(f, W(10, "while"), tPush)); S.actor("lou", { x: 1.1, z: -2.4, expr: f >= tPush - 6 ? "pained" : "nervous", prop: "up", look: -0.2, tilt: 0.04 * Math.sin(f * 0.7) });
            S.pop("sweat", W(10, "only"), 34, { x: 0.8, y: AH + 0.45, z: -2.1, w: 0.25, h: 0.3 }); S.pop("word", tPush - 3, 22, { x: 0.2, y: 2.45, z: -2.3, w: 0.9, h: 0.36, text: "PUSH!", col: GOLD }); } },
        // 19 · A bid moves the price.: whip to the sky-blue stage — a banker pumps BID, the PRICE balloon rises
        { set: "balloon", word: [11, "A"], lead: 3, trans: "whip", dir: 1, light: SKY, cam: CAM.fit([-0.4, 2.1, -0.3], { w: 4.4, a0: -12, a1: -5, e0: 6, e1: 10, push: 0.06 }),
          act: (S, u, f) => { const h = E.ss(E.prog(f, S.a, W(11, "price.") + 6)); balloonAt(h); H.plunger.position.y = 1.15 - 0.45 * pumpK(f);
            S.actor("b1", { x: -1.8, z: 0.3, expr: "grin", prop: "hold", look: 0.3, y: 0 }); S.pop("arrow", W(11, "moves") - 2, 28, { x: 1.9, y: 3.0, z: -0.4, w: 0.45, h: 0.7, dir: "up" }); } },
        // 20 · Not the profits.: insert on the PROFITS crate — it doesn't budge; SAME
        { set: "balloon", word: [11, "Not"], lead: 3, steady: true, coc: 10, light: SKY, cam: CAM.fit([0.8, 0.5, -0.6], { w: 2.0, a0: 8, a1: 4, elev: 8, push: 0.1 }),
          act: (S, u, f) => { balloonAt(1); S.pop("label", W(11, "profits.") - 4, 30, { x: 0.8, y: 1.15, z: -0.2, w: 0.9, h: 0.36, text: "SAME", bg: "#ffffff", col: INK }); } },
        // 21 · By July nineteen thirty-two, the Dow was down: dip to the empty floor at night, 1932 — Lou sweeps; the wall board 381 → 41
        { set: "floor", word: [12, "By"], lead: 3, trans: "dip", light: "night", cam: CAM.move({ p: [0.6, 2.2, 6.5], t: [0, 2.6, -2], fov: 46 }, { p: [0.4, 2.3, 5.2], t: [0, 2.9, -3], fov: 44 }, "ss"),
          act: (S, u, f) => { H.wall.draw({ dow: true }); H.post.p.visible = false; S.actor("lou", { x: 0.0, z: 1.2, expr: "dazed", prop: ["broom", 0.5 + 0.5 * Math.sin(f * 0.15)], look: 0.3 });
            S.pop("label", W(12, "July") - 3, 46, { x: 0.2, y: 2.55, z: 1.4, w: 1.3, h: 0.4, text: "JULY 1932", bg: "#ffffff", col: INK }); } },
        // 22 · eighty-nine percent.: insert on the board — −89% in red, thump
        { set: "floor", word: [12, "eighty-nine"], lead: 3, steady: true, light: "night", cam: CAM.fit([0, 6.1, -6.8], { w: 4.6, a0: 4, a1: 0, elev: 0, push: 0.08 }),
          act: (S, u, f) => { H.post.p.visible = false; const t = W(12, "eighty-nine"); H.wall.draw({ dow: true, red: true, pct: f >= t }); S.kick(t, 0.12); } },
        // 23 · A shout holds a price for an afternoon.: whip to the stage at dusk — Whitney pumps; on "afternoon." the balloon sags back onto the crate
        { set: "balloon", word: [13, "A"], lead: 3, trans: "whip", dir: -1, light: SKYDUSK, cam: CAM.fit([-0.5, 2.0, -0.3], { w: 4.0, a0: 10, a1: 4, e0: 6, e1: 10, push: 0.06 }),
          act: (S, u, f) => { const up = E.ss(E.prog(f, S.a, W(13, "price") + 4)), dn = E.ss(E.prog(f, tAft, tAft + 18)); balloonAt(up * (1 - dn)); H.plunger.position.y = 1.15 - 0.45 * (f < tAft ? pumpK(f) : 0);
            S.actor("whitney", { x: -1.8, z: 0.3, expr: f >= tAft + 4 ? "shock" : "laugh", prop: f >= tAft ? "shrug" : "hold", look: 0.3 }); S.pop("puff", tAft + 14, 18, { x: 0.8, y: 1.0, z: -0.4, w: 1.6, h: 0.5 }); } },
        // 24 · Earnings hold it for years.: whip to the kitchen — Lou slips the EARNINGS bracket in and the mallet hits on "years." BANG!
        { set: "kitchen", word: [13, "Earnings"], lead: 3, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.7, 1.7, -2.5], { w: 2.8, a0: -8, a1: -3, e0: 4, e1: 8, push: 0.12 }),
          act: (S, u, f) => { const tB = W(13, "Earnings"), k = E.back(E.prog(f, tB, tB + 10)); H.brk.visible = f >= tB; H.brk.scale.setScalar(Math.max(0.01, k));
            shelfAt(f >= tYears ? 0 : 0.1); H.mallet.visible = true; const sw = f < tYears ? -0.2 - 0.9 * E.ss(E.prog(f, tYears - 14, tYears - 3)) : -0.2 + 0.2 * Math.exp(-(f - tYears) * 0.3); H.mallet.rotation.z = -sw;
            S.actor("lou", { x: 1.6, z: -1.8, expr: f >= tYears ? "laugh" : "stern", prop: "fists", look: -0.4 });
            S.kick(tYears, 0.4); S.pop("impact", tYears, 32, { x: 0.2, y: 2.5, z: -2.3, w: 1.3, h: 0.55, text: "BANG!" }); S.pop("sparks", tYears + 1, 18, { x: 1.0, y: 1.7, z: -2.6, w: 1.0, h: 0.6, col: GOLD }); } },
        // 25 · Follow. Tomorrow's story is even stranger.: calm in the kitchen — Lou faces camera, pointing up at the card
        { set: "kitchen", word: [14, "Follow."], lead: 2, steady: true, light: "interior", cam: CAM.fit([0.2, 2.25, -0.2], { w: 2.4, a0: 4, a1: 2, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.brk.visible = true; shelfAt(0); S.actor("lou", { x: 0.2, z: -0.2, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
