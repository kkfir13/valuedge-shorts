// "The Company Never Crashed" — Amazon stock in the dot-com crash, 1999-2009.
// Sources: Motley Fool 2016 ($106.69 -> $5.97, -94%), Kiplinger (split-adjusted $0.30 low, Sept 2001), CNN Money 23 Oct 2009
// (record close $118.49 beats $106.68 of Dec 1999), Crossing Wall Street 30 Nov 2009 (first close above the 1999 high on
// 23 Oct 2009), Amazon's 2000 shareholder letter (sales $1.64B -> $2.76B; 14M -> 20M customers), SEC 8-K Jan 2002 ($3.12B in 2001).
// Invented for illustration: Kevin the 1999 investor (young and in 2009), Rosa the warehouse packer, the giant scale.
// Worlds: a 2000 fulfilment warehouse (racks, conveyor, cardboard boxes, the cash tower on a box); Kevin's 1999 dial-up den
// (beige PC, CRT chart, Y2K calendar, lava lamp); a violet stage with a giant brass scale: VOTES ballot box vs BUSINESS boxes.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const PI = Math.PI;
  const AH = 1.55;
  const GOLD = "#f2c14e", INK = "#1d1a26", RED = "#e0403a", GREEN = "#2fae5a", CARD = "#c8955a", CARDD = "#a8743e";
  const VIOLET = K.backdrop("#4a3570");

  const tt = (B, s, bg, fg, pw, ph, font = "Arial Black") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
    g.fillStyle = bg; g.fillRect(0, 0, w, h); const lines = s.split("\n"); let fs = Math.round((h * 0.62) / lines.length); g.font = `bold ${fs}px ${font}`;
    const mw = Math.max(...lines.map((l) => g.measureText(l).width)); if (mw > w * 0.86) fs = Math.floor((fs * w * 0.86) / mw);
    g.font = `bold ${fs}px ${font}`; g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12 + 4));
    const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.03, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const fit = (c, txt, x, y, fs, maxw, col, font = "Arial Black") => { c.font = `bold ${fs}px ${font}`; const m = c.measureText(txt).width; if (m > maxw) fs = Math.floor((fs * maxw) / m);
    c.fillStyle = col; c.font = `bold ${fs}px ${font}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, x, y); };

  // stylised price path (pre-2022-split dollars), [year, price]; only 106.69, 5.97 and 118.49 are ever shown as numbers
  const PATH = [[1998.6, 18], [1999.3, 60], [1999.95, 106.69], [2000.3, 70], [2000.9, 18], [2001.4, 11], [2001.72, 5.97], [2002.4, 16], [2003.5, 48], [2004.4, 42],
    [2005.4, 38], [2006.5, 30], [2007.8, 92], [2008.85, 44], [2009.4, 80], [2009.81, 118.49]];
  const priceAt = (t) => { for (let i = 1; i < PATH.length; i++) if (t <= PATH[i][0]) { const [t0, p0] = PATH[i - 1], [t1, p1] = PATH[i]; return E.lerp(p0, p1, (t - t0) / (t1 - t0)); } return PATH[PATH.length - 1][1]; };
  const money = (v) => (v < 10 ? "$" + v.toFixed(2) : "$" + Math.round(v));
  // Kevin's CRT: q.t = year drawn up to, q.p = price text override, q.even = dashed break-even line, q.top = mark the top, q.c colour
  const crtPaint = (c, w, h, q) => { c.fillStyle = "#0d2a1e"; c.fillRect(0, 0, w, h); c.fillStyle = "#c9c2ae"; c.fillRect(0, 0, w, h * 0.12);
    fit(c, "AMZN  ·  DIAL-UP BROKER", w / 2, h * 0.06, Math.round(h * 0.07), w * 0.9, "#2a2a30", "Arial");
    const t1 = q.t ?? 1999.95, X0 = w * 0.07, X1 = w * 0.93, x = (t) => X0 + ((t - 1998.6) / (2009.85 - 1998.6)) * (X1 - X0), y = (p) => h * 0.86 - (p / 125) * h * 0.6;
    c.strokeStyle = "rgba(120,255,170,0.12)"; c.lineWidth = 3; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(X0, h * 0.14 + i * h * 0.13); c.lineTo(X1, h * 0.14 + i * h * 0.13); c.stroke(); }
    if (q.even) { c.setLineDash([26, 18]); c.strokeStyle = "#ffd25a"; c.lineWidth = 7; c.beginPath(); c.moveTo(X0, y(106.69)); c.lineTo(X1, y(106.69)); c.stroke(); c.setLineDash([]);
      fit(c, "BREAK EVEN $106", w * 0.3, y(106.69) - h * 0.05, Math.round(h * 0.06), w * 0.5, "#ffd25a", "Arial"); }
    const pts = []; for (let t = 1998.6; t <= t1 + 1e-6; t += 0.04) pts.push([x(t), y(priceAt(t))]); pts.push([x(t1), y(priceAt(t1))]);
    const col = q.c ?? (priceAt(t1) < priceAt(Math.max(1998.6, t1 - 0.3)) ? "#ff5a4a" : "#5cf08f"); c.lineJoin = c.lineCap = "round";
    c.strokeStyle = col + "55"; c.lineWidth = 26; c.beginPath(); pts.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.stroke();
    c.strokeStyle = col; c.lineWidth = 10; c.beginPath(); pts.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.stroke();
    if (q.top) { c.fillStyle = GOLD; c.beginPath(); c.arc(x(1999.95), y(106.69), 18, 0, 2 * PI); c.fill(); fit(c, "THE TOP", x(1999.95) + w * 0.17, y(106.69) - h * 0.02, Math.round(h * 0.07), w * 0.3, GOLD); }
    c.fillStyle = "rgba(0,0,0,0.45)"; c.fillRect(w * 0.52, h * 0.66, w * 0.44, h * 0.2);
    fit(c, q.p ?? money(priceAt(t1)), w * 0.74, h * 0.76, Math.round(h * 0.16), w * 0.4, col); };
  const calPaint = (c, w, h, q) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h); c.fillStyle = q.col ?? "#3a6ab8"; c.fillRect(0, 0, w, h * 0.3);
    fit(c, q.m ?? "DEC", w / 2, h * 0.15, Math.round(h * 0.18), w * 0.8, "#ffffff"); fit(c, q.y ?? "1999", w / 2, h * 0.64, Math.round(h * 0.36), w * 0.86, INK); };
  // the big counter on the cardboard box in the opening
  const cntPaint = (c, w, h, q) => { c.fillStyle = "#14161c"; c.fillRect(0, 0, w, h); const v = q.v ?? 1000; const col = v >= 999 ? "#5cf08f" : "#ff5a4a";
    fit(c, "$" + Math.round(v).toLocaleString("en-US"), w / 2, h * 0.52, Math.round(h * 0.7), w * 0.9, col); };

  return {
    cast: {
      kevin: { jacket: "#3a6aa8", pants: "#c8b48a", boots: "#3a2a20", hat: "hair", hair: "#3a2416", skin: "#f2c8a0", buttons: "#e8e0c8" },
      kevin09: { jacket: "#5a4a7a", pants: "#4a4a52", boots: "#2a2020", hat: "hair", hair: "#b8b4ae", skin: "#f2c8a0", buttons: "#e8e0c8", moustache: "#9a968e" },
      rosa: { jacket: "#e8782a", pants: "#2f3e5a", boots: "#2a1a14", hat: "cap", cap: "#2f6ab5", hair: "#2a1a14", skin: "#c08a5e", buttons: "#ffd25a" },
    },
    sets: {
      // 2000 fulfilment warehouse: orange racks of boxes, a conveyor, the hero box with the cash tower and its counter, the PRICE sign
      warehouse: (B) => {
        B.set.room({ style: "factory", w: 14, d: 11, h: 6.5, door: false, wall: "metal:#7d8a96", floor: "concrete:#a4a49c", windows: [-4.5, 4.5] });
        const rack = (x, z, seed) => { for (const sx of [-1.1, 1.1]) B.box(0.1, 4.2, 0.1, "#d8622a", x + sx, 0, z);
          for (let l = 0; l < 4; l++) { B.box(2.4, 0.06, 0.9, "#d8622a", x, 0.25 + l * 1.15, z);
            for (let k = 0; k < 3; k++) { const s = 0.5 + 0.15 * ((seed * 7 + l * 3 + k * 5) % 3) / 2; B.box(s, s * 0.8, 0.6, k % 2 ? CARD : CARDD, x - 0.7 + k * 0.7, 0.31 + l * 1.15, z); } } };
        rack(-4.6, -4.6, 1); rack(-1.9, -4.6, 2); rack(1.9, -4.6, 3); rack(4.6, -4.6, 4); rack(-6.2, -1.4, 5); rack(6.2, -1.4, 6);
        // conveyor across the back
        B.box(8, 0.75, 0.7, "metal:#4a5560", 0, 0, -3.1); B.box(8, 0.04, 0.6, "#1d2026", 0, 0.75, -3.1);
        H.conv = [0, 1, 2, 3, 4, 5].map((i) => B.dyn(B.box(0.5, 0.4, 0.45, i % 2 ? CARD : CARDD, -3.5 + i * 1.4, 0.79, -3.1)));
        // the hero box with the cash tower and the counter
        B.box(1.3, 1.0, 1.0, CARD, 0, 0, 0); B.box(1.32, 1.01, 0.18, "#e8d8a8", 0, 0, 0);
        H.cnt = live(B, 1.1, 0.5, 0, 0.55, 0.52, cntPaint, { frame: "#2a2d36", init: {} });
        H.cash = B.dyn(B.grp(0, 1.0, 0, 0, 1));
        H.slabs = []; for (let i = 0; i < 10; i++) { const s = B.dyn(B.box(1.15, 0.19, 0.62, "#7fb86a", 0.02 * Math.sin(i * 2.1), i * 0.2, 0.02 * Math.cos(i * 1.7), { in: H.cash }));
          B.box(0.14, 0.195, 0.63, "#efe6c8", 0, 0, 0, { in: s }); H.slabs.push(s); }
        // sales columns (1999 vs 2000) on the right
        H.colA = []; H.colB = []; for (let i = 0; i < 9; i++) { if (i < 5) H.colA.push(B.dyn(B.box(0.6, 0.46, 0.6, i % 2 ? CARD : CARDD, 2.2, i * 0.47, -1.6))); H.colB.push(B.dyn(B.box(0.6, 0.46, 0.6, i % 2 ? CARDD : CARD, 3.1, i * 0.47, -1.6))); }
        B.plate(0.6, 0.26, tt(B, "1999", "#ffffff", INK, 0.6, 0.26), 2.2, 0.2, -1.28, { d: 0.01 }); B.plate(0.6, 0.26, tt(B, "2000", "#ffffff", INK, 0.6, 0.26), 3.1, 0.2, -1.28, { d: 0.01 });
        // the PRICE sign hanging over the hero box
        H.psign = B.dyn(B.plate(2.0, 0.62, tt(B, "PRICE", RED, "#ffffff", 2.0, 0.62), 0, 4.1, 0.1, { d: 0.08, edge: GOLD }));
        H.chainsP = [-0.8, 0.8].map((x) => B.dyn(B.box(0.04, 2.1, 0.04, "metal:#9aa2aa", x, 4.4, 0.1)));
        for (const x of [-3, 3]) B.prop.lamp({ kind: "hang", x, y: 6.5, z: -0.5, col: "#5a6470", cord: 1.4, glow: "#fff4d0" });
        B.lamp(0, 5.5, 1.5, "#fff2d8", 3, 16);
      },
      // Kevin's 1999 den: beige PC with the CRT chart, Y2K calendar, lava lamp, posters, a chair
      den: (B) => {
        B.set.room({ style: "home", w: 8, d: 6.5, h: 3.0, door: false, wall: "wallpaper:#6a8a7a", floor: "carpet:#7a5a4a", windows: [2.6] });
        B.prop.desk({ x: 0, z: -2.3, w: 2.4, col: "floor:#8a6a4a" });
        B.box(0.78, 0.66, 0.62, "#ddd4bc", -0.1, 0.78, -2.5); B.box(0.22, 0.05, 0.22, "#d0c6ac", -0.1, 0.78, -2.25);
        H.crt = live(B, 0.64, 0.5, -0.1, 1.12, -2.18, crtPaint, { frame: "#cfc6ae", init: {} });
        B.box(0.22, 0.5, 0.5, "#ddd4bc", 0.75, 0.78, -2.45); B.box(0.5, 0.03, 0.18, "#ddd4bc", -0.1, 0.79, -1.98);
        H.cal = live(B, 0.62, 0.7, -2.1, 1.75, -3.2, calPaint, { frame: "#9a9a9a", init: {} });
        // lava lamp
        B.cyl(0.08, 0.12, 0.08, "#3a3a44", -0.95, 0.78, -2.4); B.cyl(0.07, 0.1, 0.36, "glass:#ff6a8a:lit", -0.95, 0.86, -2.4); B.ball(0.05, "#ffd25a", -0.95, 1.02, -2.4);
        B.prop.chair({ x: -1.5, z: -1.7, col: "#3a3a44" }); B.prop.plant({ x: -3.3, z: -2.8 }); B.prop.rug({ x: 0, z: -0.8, w: 3, d: 2, col: "#8a3a4a" });
        B.prop.lamp({ kind: "floor", x: 2.9, z: -2.6, glow: "#ffe2a0" });
        B.lamp(0, 2.8, 0.5, "#fff0d8", 1.6, 8);
      },
      // violet stage (metaphor): the giant brass scale — VOTES ballot box on the left pan, BUSINESS boxes on the right
      scale: (B) => {
        B.set.stage({ floor: "#35264f", back: "#4a3570" });
        B.cyl(1.0, 1.2, 0.3, "metal:#b8902a", 0, 0, -0.5, { seg: 28 }); B.cyl(0.14, 0.18, 3.6, "metal:#d8b04a", 0, 0.3, -0.5);
        B.ball(0.26, "metal:#d8b04a", 0, 3.85, -0.5);
        H.beam = B.dyn(B.grp(0, 3.85, -0.5, 0, 1)); B.box(4.6, 0.16, 0.16, "metal:#d8b04a", 0, -0.08, 0, { in: H.beam });
        H.pans = [-1, 1].map((sd) => { const p = B.dyn(B.grp(sd * 2.2, 0, 0, 0, 1, H.beam)); B.box(0.03, 1.6, 0.03, "#3a3a44", -0.4, -1.75, 0, { in: p }); B.box(0.03, 1.6, 0.03, "#3a3a44", 0.4, -1.75, 0, { in: p });
          B.cyl(0.75, 0.6, 0.12, "metal:#d8b04a", 0, -1.85, 0, { in: p, seg: 28 }); return p; });
        // VOTES ballot box on the left pan
        B.box(0.8, 0.7, 0.6, "#e8e4da", 0, -1.73, 0, { in: H.pans[0] }); B.box(0.4, 0.03, 0.06, INK, 0, -1.04, 0, { in: H.pans[0] });
        B.plate(0.7, 0.24, tt(B, "VOTES", "#2f6ab5", "#ffffff", 0.7, 0.24), 0, -1.38, 0.31, { in: H.pans[0], d: 0.01 });
        // BUSINESS boxes on the right pan (later ones drop in)
        B.box(0.9, 0.55, 0.6, CARD, 0, -1.73, 0, { in: H.pans[1] }); B.plate(0.85, 0.2, tt(B, "BUSINESS", GREEN, "#ffffff", 0.85, 0.2), 0, -1.45, 0.31, { in: H.pans[1], d: 0.01 });
        H.drops = ["2000", "2001"].map((lab, i) => { const g = B.dyn(B.grp(0, -1.18 + i * 0.5, 0, 0, 1, H.pans[1])); B.box(0.75 - i * 0.1, 0.48, 0.55, i ? CARDD : CARD, 0, 0, 0, { in: g });
          B.plate(0.5, 0.2, tt(B, lab, "#ffffff", INK, 0.5, 0.2), 0, 0.24, 0.28, { in: g, d: 0.01 }); g.visible = false; g.userData.base.v = false; return g; });
        H.price = live(B, 1.5, 0.52, -1.7, 4.75, -0.6, (c, w, h, q) => { c.fillStyle = "#14161c"; c.fillRect(0, 0, w, h); fit(c, q.p ?? "PRICE", w / 2, h / 2, Math.round(h * 0.6), w * 0.9, q.c ?? "#ff5a4a"); }, { frame: GOLD, init: {} });
        for (const x of [-3.6, 3.6]) B.prop.pedestal({ x, z: -2.5, r: 0.5, h: 0.6, col: "#5a4580" });
        B.lamp(0, 6, 4, "#f0e0ff", 4, 18);
      },
    },
    shots: (() => {
      const tA = W(0, "A"), tAmazon = W(0, "Amazon"), tShrank = W(0, "shrank"), t56 = W(0, "fifty-six.");
      const tBought = W(1, "bought"), tTop = W(1, "top,"), tDec = W(1, "December");
      const tLater = W(2, "later,"), tUnder = W(2, "under"), tDollars = W(2, "dollars.");
      const tDying = W(3, "dying,"), tRight = W(3, "right?");
      const tWrong = W(4, "Wrong."), tSales = W(4, "sales"), tThirds = W(4, "thirds.");
      const tSee = W(5, "see,"), tVotes5 = W(5, "votes.");
      const tWeighs = W(6, "weighs.");
      const tKept = W(7, "kept"), tHeavier = W(7, "heavier,"), tVotes7 = W(7, "votes"), tFalling = W(7, "falling.");
      const tEven = W(8, "even"), tOct = W(8, "October"), tNine = W(8, "nine.");
      const tNever = W(9, "never"), tCrashed = W(9, "crashed."), tOnly = W(9, "Only"), tDid = W(9, "did.");
      const convAt = (f) => H.conv.forEach((b, i) => { b.position.x = (((i * 1.4 + f * 0.04) % 8.4) + 8.4) % 8.4 - 4.2; });
      const cashAt = (v) => { const n = Math.max(1, Math.ceil((v / 1000) * 10 - 1e-6)); H.slabs.forEach((s, i) => (s.visible = i < n)); };
      const beamAt = (a) => { H.beam.rotation.z = a; H.pans.forEach((p) => (p.rotation.z = -a)); };
      const calAt = (t) => { const mo = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]; const yr = Math.floor(t + 1e-6), m = Math.min(11, Math.floor((t - yr) * 12 + 1e-6));
        H.cal.draw({ m: mo[m], y: String(yr), col: yr >= 2001 ? RED : "#3a6ab8" }); };
      return [
        // 0 · frame 0: the cash tower on a warehouse box; the counter races $1,000 -> $56 and the bills fly off
        { set: "warehouse", f: 0, light: "office", cam: CAM.fit([0, 1.2, 0.2], { w: 2.5, a0: -8, a1: 6, elev: 1, push: 0.12 }),
          act: (S, u, f) => { convAt(f); const k = E.ss(E.prog(f, tA - 2, t56)); const v = f >= t56 ? 56 : E.lerp(1000, 56, k); H.cnt.draw({ v: f >= t56 ? 56 : Math.min(1000, Math.round(v)) }); cashAt(v);
            H.psign.visible = false; H.chainsP.forEach((c) => (c.visible = false));
            for (let q = 0; q < 9; q++) S.pop("bill", Math.round(E.lerp(tA, t56, q / 9)), 16, { x: (q % 2 ? 0.6 : -0.6) * (0.6 + 0.1 * q), y: 2.0 - q * 0.06, z: 0.4, w: 0.4, h: 0.25, rise: 0.8, spin: 1 });
            S.pop("label", tAmazon - 2, 40, { x: 0, y: 2.75, z: 0.3, w: 1.6, h: 0.34, text: "AMAZON STOCK", bg: GOLD, col: INK, hold: true });
            S.pop("arrow", tShrank, 26, { x: 0.95, y: 1.6, z: 0.4, w: 0.35, h: 0.6, dir: "down" });
            S.kick(t56, 0.16); S.pop("impact", t56, 26, { x: 0, y: 1.6, z: 0.6, w: 1.5, h: 0.5, text: "$56!" }); S.pop("puff", t56, 16, { x: 0, y: 1.2, z: 0.5, w: 1.4, h: 0.5 }); } },
        // 1 · You bought the dot-com top: whip to Kevin's 1999 den — he jabs the mouse, "BUY!"
        { set: "den", beat: 1, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.25, 1.35, -1.8], { w: 2.6, a0: -14, a1: -6, elev: 4, push: 0.06 }),
          act: (S, u, f) => { H.crt.draw({ t: 1999.95 }); calAt(1999.92); S.actor("kevin", { x: 0.75, z: -1.55, expr: "grin", prop: "point", look: -0.5 });
            S.say("BUY!", tBought - 2, 30, { x: 1.15, y: AH + 0.6, z: -1.3, w: 0.6, h: 0.36, tail: "left" }); S.pop("confetti", tBought + 6, 24, { x: 0.4, y: 1.8, z: -1.6, w: 1.6, h: 1.0 }); } },
        // 2 · top, December nineteen ninety-nine: insert on the CRT — the chart peaks, THE TOP, DEC 1999
        { set: "den", word: [1, "top,"], lead: 3, light: "interior", steady: true, coc: 11, cam: CAM.fit([-0.1, 1.37, -2.2], { w: 0.95, a0: 6, a1: -2, elev: 1, push: 0.1 }),
          act: (S, u, f) => { H.crt.draw({ t: 1999.95, top: f >= tTop, p: "$106" }); S.pop("label", tDec - 2, 50, { x: -0.1, y: 1.8, z: -2.1, w: 0.75, h: 0.2, text: "DEC 1999", bg: "#ffffff", col: INK, hold: true });
            S.pop("stars", tTop + 2, 18, { x: -0.05, y: 1.3, z: -2.1, w: 0.5, h: 0.4 }); } },
        // 3 · Twenty-one months later: flash — the den at night, calendar flips to SEP 2001, the line slides to $5.97
        { set: "den", beat: 2, trans: "flash", light: "night", cam: CAM.fit([0.2, 1.45, -2.0], { w: 2.4, a0: 12, a1: 4, elev: 3, push: 0.08 }),
          act: (S, u, f) => { const kc = E.prog(f, S.a, tLater + 4); calAt(E.lerp(1999.92, 2001.72, kc)); const t = E.lerp(1999.95, 2001.72, E.ss(E.prog(f, S.a, tDollars)));
            H.crt.draw({ t: Math.round(t * 50) / 50, p: f >= tDollars ? "$5.97" : undefined }); S.actor("kevin", { x: 0.75, z: -1.45, expr: "nervous", look: -0.6 });
            S.pop("label", tLater - 2, 44, { x: 0.0, y: 2.3, z: -2.0, w: 1.0, h: 0.3, text: "21 MONTHS", bg: GOLD, col: INK, hold: true }); for (let q = 1; q < 7; q++) S.pop("page", Math.round(E.lerp(S.a, tLater + 4, q / 7)), 7, { x: -2.1, y: 1.9, z: -3.0, w: 0.4, h: 0.4, pop: false }); } },
        // 4 · under six dollars.: close on Kevin's shocked face, the red screen beside him — -94% slams on "dollars."
        { set: "den", word: [2, "under"], lead: 3, light: "night", coc: 9, cam: CAM.fit([0.35, 1.38, -1.5], { w: 1.45, a0: -10, a1: -4, elev: 1, push: 0.12 }),
          act: (S, u, f) => { H.crt.draw({ t: 2001.72, p: "$5.97" }); S.actor("kevin", { x: 0.75, z: -1.45, expr: f >= tDollars - 2 ? "shock" : "nervous", look: -0.6, tilt: f >= tDollars ? 3 : 0 });
            S.kick(tDollars, 0.14); S.pop("impact", tDollars, 26, { x: 0.25, y: 2.1, z: -1.3, w: 0.9, h: 0.34, text: "-94%" }); S.pop("sweat", tDollars + 4, 24, { x: 1.0, y: AH + 0.3, z: -1.3, w: 0.2, h: 0.2, pop: false }); } },
        // 5 · The company must be dying, right?: whip to the warehouse in the dark — Kevin creeps in, a big ?
        { set: "warehouse", beat: 3, trans: "whip", dir: -1, light: "night", cam: CAM.fit([-0.6, 1.5, 0.8], { w: 3.4, a0: -16, a1: -8, elev: 4, push: 0.05 }),
          act: (S, u, f) => { H.cnt.draw({ v: 56 }); cashAt(56); S.actor("kevin", { x: E.lerp(-1.7, -1.2, u), z: 1.0, mode: "stroll", phase: f * 0.04, expr: "nervous", look: 0.5 });
            S.pop("question", tDying - 2, 50, { x: -0.75, y: AH + 0.6, z: 1.2, w: 0.42, h: 0.6, hold: true }); S.pop("label", tRight - 4, 26, { x: 0.6, y: 2.4, z: 0.6, w: 1.1, h: 0.3, text: "DYING?", bg: "#ffffff", col: INK }); } },
        // 6 · Wrong.: smash — the lights blaze on, the conveyor runs, Rosa hauls a box, Kevin jumps
        { set: "warehouse", word: [4, "Wrong."], lead: 2, trans: "smash", light: "office", cam: CAM.fit([0.2, 1.5, -1.0], { w: 4.6, a0: 10, a1: 4, elev: 6, push: 0.05 }),
          act: (S, u, f) => { convAt(f * 3); H.cnt.draw({ v: 56 }); cashAt(56); S.actor("rosa", { x: E.lerp(-1.8, -0.9, u), z: -1.8, mode: "stroll", phase: f * 0.06, expr: "grin", prop: "hold" });
            S.actor("kevin", { x: 1.2, z: 0.6, expr: "shock", look: -0.4 }); S.kick(tWrong, 0.12); S.pop("impact", tWrong, 22, { x: 0, y: 3.0, z: -0.8, w: 1.6, h: 0.5, text: "WRONG!" }); S.pop("glow", tWrong, 20, { x: 0, y: 3.5, z: -1.5, w: 3, h: 1.4, pop: false }); } },
        // 7 · sales grew by two thirds.: the 2000 column of boxes climbs past 1999's, +68% — Rosa cheers
        { set: "warehouse", word: [4, "sales"], lead: 3, light: "office", cam: CAM.fit([2.55, 2.1, -1.4], { w: 3.0, a0: -12, a1: -4, elev: 3, push: 0.06 }),
          act: (S, u, f) => { convAt(f * 3); const n = Math.round(E.lerp(3, 8.4, E.ss(E.prog(f, tSales, tThirds + 2)))); H.colB.forEach((b, i) => (b.visible = i < n));
            S.actor("rosa", { x: 1.4, z: -0.9, expr: f >= tThirds ? "laugh" : "grin", prop: f >= tThirds ? "up" : "point", look: 0.4 });
            S.pop("label", tSales - 2, 50, { x: 1.9, y: 4.25, z: -1.2, w: 1.1, h: 0.4, text: "SALES", bg: GREEN, col: "#ffffff", hold: true });
            S.pop("label", tThirds - 2, 40, { x: 3.2, y: 4.25, z: -1.1, w: 0.9, h: 0.4, text: "+68%", bg: GOLD, col: INK, hold: true }); S.pop("burst", tThirds, 16, { x: 3.1, y: 3.6, z: -1.1, w: 1.0, h: 0.8 }); } },
        // 8 · You see, in the short run, the market votes.: push THROUGH into the violet scale stage — the VOTES pan jitters
        { set: "scale", beat: 5, trans: "zoom", light: VIOLET, cam: CAM.fit([0, 2.5, -0.5], { w: 5.8, a0: -8, a1: 2, elev: 4, push: 0.06 }),
          act: (S, u, f) => { beamAt(0.12 * Math.sin(f * 0.35) + 0.06 * Math.sin(f * 0.9)); H.price.draw({ p: "PRICE" });
            S.actor("kevin", { x: 0.9, z: 0.9, expr: "neutral", prop: "chin", look: -0.5 });
            for (let q = 0; q < 5; q++) S.pop("paper", tVotes5 - 8 + q * 4, 16, { x: -2.2 + (q - 2) * 0.25, y: 2.5, z: 0, w: 0.3, h: 0.3, rise: 0.8, spin: 1 });
            S.pop("label", tVotes5 - 2, 40, { x: -2.2, y: 3.9, z: 0, w: 1.4, h: 0.36, text: "SHORT RUN", bg: "#2f6ab5", col: "#ffffff", hold: true }); } },
        // 9 · In the long run, it weighs.: the BUSINESS pan — a crate thumps down and the beam settles, WEIGHT
        { set: "scale", beat: 6, light: VIOLET, cam: CAM.fit([1.6, 2.3, -0.4], { w: 2.9, a0: 10, a1: 4, elev: 3, push: 0.08 }),
          act: (S, u, f) => { const k = E.easeOut(E.prog(f, tWeighs, tWeighs + 12)); beamAt(E.lerp(0.04 * Math.sin(f * 0.35), -0.16, k)); H.drops[0].visible = f >= tWeighs - 6; H.drops[0].position.y += f < tWeighs ? 2.2 * (1 - E.prog(f, tWeighs - 6, tWeighs)) : 0;
            S.kick(tWeighs, 0.16); S.pop("impact", tWeighs, 22, { x: 2.2, y: 3.0, z: 0.3, w: 1.2, h: 0.4, text: "THUD!" }); S.pop("label", tWeighs - 4, 40, { x: 2.2, y: 4.3, z: 0, w: 1.4, h: 0.36, text: "LONG RUN", bg: GREEN, col: "#ffffff", hold: true }); } },
        // 10 · The business kept getting heavier,: wide — the 2001 crate drops in too, the beam leans further
        { set: "scale", beat: 7, trans: "dissolve", light: VIOLET, cam: CAM.fit([0.3, 2.4, -0.5], { w: 5.4, a0: 6, a1: -2, elev: 5, push: 0.05 }),
          act: (S, u, f) => { const k = E.easeOut(E.prog(f, tHeavier, tHeavier + 10)); beamAt(E.lerp(-0.16, -0.26, k)); H.drops[0].visible = true; H.drops[1].visible = f >= tHeavier - 6;
            if (f < tHeavier) H.drops[1].position.y += 2.4 * (1 - E.prog(f, tHeavier - 6, tHeavier)); H.price.draw({ p: "PRICE" });
            S.actor("kevin", { x: 0.2, z: 1.0, expr: "smile", prop: "point", look: 0.5 }); S.kick(tHeavier, 0.1); S.pop("arrow", tKept, 24, { x: 2.7, y: 2.0, z: 0.4, w: 0.35, h: 0.6, dir: "down", col: GREEN }); } },
        // 11 · the votes kept falling.: whip to the PRICE board over the VOTES pan — it drops to $5.97, Kevin yells "Sell!"
        { set: "scale", word: [7, "votes"], lead: 3, trans: "whip", dir: -1, light: (u) => K.mixLight(VIOLET, K.light("danger"), 0.4), cam: CAM.fit([-1.3, 2.6, -0.3], { w: 3.3, a0: -10, a1: -4, elev: 2, push: 0.08 }),
          act: (S, u, f) => { beamAt(-0.26); H.drops.forEach((d) => (d.visible = true)); const v = E.lerp(70, 5.97, E.ss(E.prog(f, tVotes7, tFalling + 6))); H.price.draw({ p: v < 6.2 ? "$5.97" : "$" + Math.round(v), c: "#ff5a4a" });
            S.actor("kevin", { x: -0.8, z: 0.2, expr: "pained", prop: "fists", look: 0.2 }); S.say("Sell!", W(7, "kept", 1) - 2, 30, { x: -0.4, y: AH + 0.55, z: 0.4, w: 0.6, h: 0.34, tail: "left" });
            S.pop("arrow", tFalling - 4, 24, { x: -0.6, y: 4.5, z: -0.4, w: 0.4, h: 0.7, dir: "down" }); for (let q = 0; q < 4; q++) S.pop("paper", tVotes7 + q * 5, 14, { x: -2.2 + (q - 1.5) * 0.3, y: 2.6, z: 0.1, w: 0.28, h: 0.28, rise: -0.6, spin: 1 }); } },
        // 12 · Your shares didn't get back to even: dissolve to the den years later — grey Kevin, the calendar flips 2002…2009, the line creeps up
        { set: "den", beat: 8, trans: "dissolve", light: "lamp", cam: CAM.fit([0.1, 1.45, -1.9], { w: 2.5, a0: -10, a1: -2, elev: 3, push: 0.06 }),
          act: (S, u, f) => { const t = E.lerp(2001.72, 2009.7, E.prog(f, S.a, tOct)); calAt(t); H.crt.draw({ t: Math.round(t * 25) / 25, even: f >= tEven - 6, c: "#5cf08f" });
            S.actor("kevin09", { x: 0.8, z: -1.45, expr: "neutral", prop: "chin", look: -0.6 }); S.pop("label", tEven - 2, 34, { x: -0.1, y: 1.85, z: -2.0, w: 0.85, h: 0.22, text: "EVEN?", bg: GOLD, col: INK });
            for (let q = 1; q < 9; q++) S.pop("page", Math.round(E.lerp(S.a, tOct, q / 9)), 7, { x: -2.1, y: 1.9, z: -3.0, w: 0.4, h: 0.4, pop: false }); } },
        // 13 · October two thousand nine.: insert on the CRT — the line crosses the break-even, $118, EVEN!
        { set: "den", word: [8, "October"], lead: 3, light: "lamp", steady: true, coc: 11, cam: CAM.fit([-0.1, 1.37, -2.2], { w: 0.95, a0: -4, a1: 3, elev: 1, push: 0.1 }),
          act: (S, u, f) => { calAt(2009.8); const t = E.lerp(2009.4, 2009.81, E.ss(E.prog(f, S.a, tNine))); H.crt.draw({ t: Math.round(t * 100) / 100, even: true, c: "#5cf08f", p: f >= tNine ? "$118" : undefined });
            S.pop("label", tOct - 2, 50, { x: -0.1, y: 1.8, z: -2.1, w: 0.75, h: 0.2, text: "OCT 2009", bg: "#ffffff", col: INK, hold: true }); S.kick(tNine, 0.06); S.pop("stars", tNine, 18, { x: -0.1, y: 1.3, z: -2.1, w: 0.5, h: 0.4 }); } },
        // 14 · The company never crashed.: whip to the warehouse in gold — towers of boxes, the conveyor racing, Rosa waves
        { set: "warehouse", beat: 9, trans: "whip", dir: 1, light: "golden", cam: CAM.fit([0, 2.2, -1.0], { w: 5.6, a0: -12, a1: -4, elev: 7, push: 0.05 }),
          act: (S, u, f) => { convAt(f * 4); H.colB.forEach((b) => (b.visible = true)); H.cnt.draw({ v: 56 }); cashAt(56);
            S.actor("rosa", { x: -1.4, z: -1.6, expr: "laugh", prop: "wave", wave: (f * 0.15) % 1 }); S.pop("label", tNever - 2, 40, { x: -1.3, y: 4.9, z: -1.2, w: 2.0, h: 0.4, text: "SALES 2001: $3.1B", bg: GREEN, col: "#ffffff", hold: true }); } },
        // 15 · Only its price did.: under the hanging PRICE sign — the chains snap and it CRASHes to the floor on "did."
        { set: "warehouse", word: [9, "Only"], lead: 3, light: "golden", cam: CAM.fit([0, 2.2, 0.3], { w: 3.4, a0: 8, a1: 2, elev: 2, push: 0.06 }),
          act: (S, u, f) => { convAt(f * 4); H.cnt.draw({ v: 56 }); cashAt(56); const k = E.prog(f, tDid - 7, tDid); H.chainsP.forEach((c) => (c.visible = f < tDid - 7));
            H.psign.position.y = f < tDid - 7 ? 4.1 + 0.04 * Math.sin(f * 0.3) : E.lerp(4.1, 0.35, E.easeIn(k)); H.psign.position.z = f < tDid - 7 ? 0.1 : 1.0; H.psign.rotation.z = f < tDid - 7 ? 0.05 * Math.sin(f * 0.25) : 0.35 * E.easeIn(k);
            S.actor("kevin", { x: 1.3, z: 0.9, expr: f >= tDid ? "shock" : "neutral", look: -0.4 });
            S.kick(tDid, 0.24); S.pop("impact", tDid, 26, { x: 0, y: 1.5, z: 1.2, w: 1.8, h: 0.55, text: "CRASH!" }); S.pop("puff", tDid, 20, { x: 0, y: 0.3, z: 1.1, w: 2.6, h: 0.7 }); } },
        // 16 · Send this to the friend…: calm golden den — Kevin (2009) faces us, pleased, pointing up at the follow card
        { set: "den", word: [10, "Send"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.3, 2.25, -0.9], { w: 2.4, a0: 4, a1: 2, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.crt.draw({ t: 2009.81, even: true, c: "#5cf08f", p: "$118" }); calAt(2009.8); S.actor("kevin09", { x: 0.3, z: -0.9, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
