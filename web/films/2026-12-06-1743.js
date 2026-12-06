// "The Machine He Understood" — Mark Twain the investor. Pudd'nhead Wilson's Calendar (1894): "October. This is one of
// the peculiarly dangerous months to speculate in stocks in. The others are July, January, …" In Hartford in 1877 (Twain:
// "1877 or '78") an agent of Bell's telephone offered him stock — "a whole hatful for five hundred dollars" — and he said
// he didn't want anything more to do with "wildcat speculation" (autobiographical dictation, 24 May 1906). Then he backed
// James W. Paige's typesetting machine (about 18,000 parts, ~4 tons) for more than a decade, about $300,000 in all; the
// simpler Linotype won the market and by 1894 Twain was bankrupt. As a teenager he had set type by hand (1851).
// Sources: Mark Twain Project (dictations 1906-05-24, 1907-03-27; Paige biography), ASME landmark #11, Linda Hall Library,
// Wikipedia (Paige Compositor), TIME, Portside, SHSMO, Britannica, Standard Ebooks (Pudd'nhead Wilson ch. 13).
// Invented for illustration: the agent's look, Gadget Gus the chef (analogy), the mind room (metaphor), all signs/labels.
// Worlds: Twain's lamp-lit Hartford study with a billiard table and a flip calendar; a Victorian Hartford street (autumn,
// then storm); the 1870s newspaper office with a box telephone; Paige's workshop with the giant gear machine; a sleek
// rival on a stage; a 1850s Missouri print shop; Gus's restaurant kitchen; the control room inside Twain's head.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n);
  const H = {};
  const AH = 1.62;
  const INK = "#1d1a26", RED = "#d8402e", GOLD = "#f2c14e", CREAM = "#f4efe2", GREEN = "#2f9a5a", BRASS = "#c9a44a", STEEL = "#8a929a";

  const tt = (B, s, bg, fg, pw, ph, font = "Arial") => { const w = 1024, h = Math.round((1024 * ph) / pw), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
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

  const MONTHS = ["OCTOBER", "JULY", "JANUARY", "SEPTEMBER", "APRIL", "NOVEMBER", "MAY", "MARCH", "JUNE", "DECEMBER", "AUGUST", "FEBRUARY"];
  // a wall flip calendar: q.m month index, q.danger stamp
  const calPaint = (c, w, h, q) => { c.fillStyle = CREAM; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, h * 0.26);
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#fff"; c.font = `bold ${Math.round(h * 0.15)}px Georgia`; c.fillText(MONTHS[q.m ?? 0], w / 2, h * 0.14);
    c.strokeStyle = "#b8b0a0"; c.lineWidth = 4; for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) c.strokeRect(w * (0.06 + j * 0.126), h * (0.32 + i * 0.105), w * 0.12, h * 0.1);
    if (q.danger) { c.save(); c.translate(w / 2, h * 0.62); c.rotate(-0.25); c.strokeStyle = RED; c.lineWidth = 18; c.strokeRect(-w * 0.4, -h * 0.1, w * 0.8, h * 0.2);
      c.fillStyle = RED; c.font = `bold ${Math.round(h * 0.15)}px Arial`; c.fillText("DANGER", 0, 4); c.restore(); } };
  // the two porthole pictures inside the head
  const phonePaint = (c, w, h, q) => { c.fillStyle = q.red ? "#4a1a1a" : "#123a4a"; c.fillRect(0, 0, w, h); c.fillStyle = "#8a5a34"; c.fillRect(w * 0.3, h * 0.25, w * 0.4, h * 0.5);
    c.fillStyle = BRASS; c.beginPath(); c.arc(w * 0.4, h * 0.2, w * 0.07, 0, 7); c.arc(w * 0.6, h * 0.2, w * 0.07, 0, 7); c.fill(); c.fillStyle = "#2a2a2a"; c.fillRect(w * 0.72, h * 0.35, w * 0.08, h * 0.25);
    c.fillStyle = "#fff"; c.font = `bold ${Math.round(h * 0.11)}px Arial`; c.textAlign = "center"; c.fillText(q.label ?? "?", w / 2, h * 0.9); };
  const machPaint = (c, w, h, q) => { c.fillStyle = q.green ? "#123a24" : "#123a4a"; c.fillRect(0, 0, w, h); c.fillStyle = "#6a7078"; c.fillRect(w * 0.18, h * 0.35, w * 0.64, h * 0.38);
    c.fillStyle = BRASS; for (const [x, y, r] of [[0.32, 0.5, 0.1], [0.55, 0.45, 0.07], [0.68, 0.58, 0.08]]) { c.beginPath(); c.arc(w * x, h * y, w * r, 0, 7); c.fill(); }
    c.fillStyle = "#fff"; c.font = `bold ${Math.round(h * 0.11)}px Arial`; c.textAlign = "center"; c.fillText(q.label ?? "", w / 2, h * 0.9); };
  // the printer's type case: little compartments with letters
  const casePaint = (c, w, h) => { c.fillStyle = "#6a4630"; c.fillRect(0, 0, w, h); const L = "ETAOINSHRDLUCMFWYPVBGKQJXZ"; c.textAlign = "center"; c.textBaseline = "middle";
    for (let i = 0; i < 5; i++) for (let j = 0; j < 8; j++) { const x = w * (0.03 + j * 0.12), y = h * (0.05 + i * 0.19); c.fillStyle = "#3a2418"; c.fillRect(x, y, w * 0.11, h * 0.17);
      c.fillStyle = "#c8ccd0"; c.font = `bold ${Math.round(h * 0.09)}px Georgia`; c.fillText(L[(i * 8 + j) % L.length], x + w * 0.055, y + h * 0.085); } };

  // gear factory: a disc facing +z with teeth, in its own group so it can spin about z
  const gear = (B, x, y, z, r, col, parent) => { const g = B.dyn(B.grp(x, y, z, 0, 1, parent)); B.cyl(r, r, 0.08, col, 0, -0.04, 0, { in: g, rx: Math.PI / 2, seg: 24 });
    B.cyl(r * 0.25, r * 0.25, 0.1, "#3a3a40", 0, -0.05, 0.02, { in: g, rx: Math.PI / 2, seg: 12 }); const n = Math.max(8, Math.round(r * 30));
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, t = B.box(r * 0.22, r * 0.22, 0.08, col, Math.cos(a) * r, Math.sin(a) * r - r * 0.11, 0, { in: g }); t.rotation.z = a; }
    for (let i = 0; i < 4; i++) { const s = B.box(r * 1.5, r * 0.12, 0.09, "#3a3a40", 0, -r * 0.06, 0.01, { in: g }); s.rotation.z = (i * Math.PI) / 4; }
    return g; };

  return {
    cast: {
      twain: { jacket: "#f2efe6", pants: "#e8e4d8", boots: "#3a2418", hat: "hair", hair: "#d8d4cc", skin: "#f2c6a0", moustache: "#d0ccc4", buttons: "#c8c0b0" },
      agent: { jacket: "#6a7a3a", pants: "#4a4a3a", boots: "#2a1a12", hat: "bowler", cap: "#2a2228", skin: "#f0c8a8", buttons: BRASS },
      paige: { jacket: "#5a4a3a", pants: "#3a3430", boots: "#1a1a22", hat: "hair", hair: "#2a1a12", skin: "#e8b890", moustache: "#2a1a12", buttons: BRASS },
      teen: { jacket: "#8a5a3a", pants: "#4a4038", boots: "#3a2418", hat: "cap", cap: "#6a3a2a", capColor: "#6a3a2a", skin: "#f2c6a0", build: "kid" },
      gus: { jacket: "#f8f8f4", pants: "#2a2d36", boots: "#1a1a22", hat: "cap", cap: "#f8f8f4", capColor: "#f8f8f4", skin: "#d89a70", moustache: "#3a2418", buttons: "#2a2d36" },
    },
    sets: {
      // Twain's Hartford study: dark-green wallpaper, billiard table, desk with lamp, the flip calendar on the wall
      study: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#2f4a3a", floor: "floor:#6a4630", w: 9, d: 7, h: 3.4, windows: [2.6], door: false });
        H.cal = live(B, 0.9, 1.15, -0.6, 1.55, -3.4, calPaint, { frame: "#5a3a24" });
        H.page = B.dyn(B.grp(-0.6, 2.7, -3.35, 0, 1)); B.plate(0.9, 1.15, tt(B, "SEPTEMBER", CREAM, RED, 0.9, 1.15, "Georgia"), 0, -1.15, 0, { in: H.page, d: 0.01 });
        B.prop.desk({ x: 0.9, z: -1.5, w: 1.6 }); B.prop.lamp({ kind: "desk", x: 1.4, y: 0.78, z: -1.6, intensity: 3, dist: 5 });
        B.plate(0.4, 0.3, tt(B, "STOCKS\n↑ ↓ ↑", CREAM, INK, 0.4, 0.3), 0.7, 0.82, -1.3, { d: 0.004, rx: -Math.PI / 2 });
        // billiard table
        B.box(2.2, 0.12, 1.2, "panel:#5a3a24", -1.9, 0.72, 0.4); B.box(2.0, 0.03, 1.0, "carpet:#2f7a4a", -1.9, 0.84, 0.4);
        for (const [x, z] of [[-2.9, -0.1], [-0.9, -0.1], [-2.9, 0.9], [-0.9, 0.9]]) B.box(0.12, 0.72, 0.12, "#4a2e1c", x, 0, z);
        for (const [x, z, c] of [[-2.2, 0.3, "#f4f4f0"], [-1.6, 0.5, RED], [-1.4, 0.2, GOLD]]) B.ball(0.05, c, x, 0.92, z);
        B.prop.shelf({ x: 3.2, z: -3.2, w: 1.4, h: 1.8 });
        B.lamp(0, 2.9, 1.0, "#ffe6c0", 1.2, 9);
      },
      // Hartford street, Victorian brick, autumn trees
      street: (B) => {
        B.set.street({ style: ["victorian", "brick", "shop"], signs: ["HARTFORD", "BOOKS", "GROCER", "HATS"], ground: "cobble", seed: 7 });
        for (const z of [-4, -12]) for (const sx of [-1, 1]) B.prop.tree({ x: sx * 4.2, z, kind: "oak" });
        B.prop.lampPost({ x: 3.3, z: -2 });
        H.case_ = hide(B.dyn(B.grp(0.5, 0, 0.4, 0.3, 1))); B.box(0.7, 0.45, 0.3, "#7a3a2a", 0, 0, 0, { in: H.case_ }); B.box(0.2, 0.05, 0.05, "#3a2418", 0, 0.47, 0, { in: H.case_ });
      },
      // 1870s newspaper office: desks, stacks of paper, a wooden box telephone on the desk
      paper: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#8a7a5a", floor: "floor:#7a5232", w: 9, d: 7, h: 3.4, windows: [-2.6, 2.6], door: false });
        B.prop.desk({ x: 0, z: -1.2, w: 2.0 });
        H.phone = B.dyn(B.grp(0.1, 0.81, -1.15, -0.2, 1)); B.box(0.28, 0.4, 0.18, "planks:#8a5a34", 0, 0, 0, { in: H.phone });
        for (const sx of [-1, 1]) B.ball(0.05, BRASS, sx * 0.06, 0.42, 0.06, { in: H.phone }); B.cyl(0.035, 0.035, 0.18, "#2a2a2a", 0.18, 0.15, 0.02, { in: H.phone });
        B.cyl(0.05, 0.03, 0.06, "#2a2a2a", 0, 0.25, 0.11, { in: H.phone, rx: Math.PI / 2 });
        for (let i = 0; i < 4; i++) B.box(0.4, 0.04, 0.3, i % 2 ? CREAM : "#e8e0cc", 0.6, 0.81 + i * 0.04, -1.2);
        B.prop.sign({ x: 0, y: 2.2, z: -3.4, w: 2.2, h: 0.45, text: "THE DAILY NEWS", bg: CREAM, fg: INK });
        // the hatful of shares
        H.hat = B.dyn(B.grp(0.55, 0.82, -0.9, 0, 1)); B.cyl(0.24, 0.24, 0.02, "#2a2228", 0, 0, 0, { in: H.hat, seg: 20 }); B.cyl(0.15, 0.16, 0.16, "#2a2228", 0, 0.01, 0, { in: H.hat, seg: 20 });
        for (let i = 0; i < 7; i++) { const s = B.plate(0.16, 0.1, tt(B, "SHARES", CREAM, "#2a5a8a", 0.16, 0.1), -0.06 + (i % 3) * 0.06, 0.18 + Math.floor(i / 3) * 0.04, (i % 2) * 0.03, { in: H.hat, d: 0.003 }); s.rotation.z = (i - 3) * 0.25; }
        B.lamp(0, 2.9, 1.2, "#fff0d8", 1.2, 9);
      },
      // Paige's workshop: brick walls, the giant gear machine, a hopper fed with money bags
      shop: (B) => {
        B.set.room({ style: "factory", w: 11, d: 8, h: 4.2, windows: [-3.5, 3.5], door: false });
        H.mach = B.dyn(B.grp(0, 0, -2.0, 0, 1));
        B.box(2.8, 0.9, 1.2, "metal:#4a4e56", 0, 0, 0, { in: H.mach }); B.box(2.4, 1.2, 0.9, "metal:#5a6066", 0, 0.9, -0.1, { in: H.mach });
        B.box(1.4, 0.08, 0.45, "#2a2a2a", 0, 0.9, 0.75, { in: H.mach }); for (let i = 0; i < 18; i++) B.ball(0.035, i % 3 ? "#f4f0e6" : GOLD, -0.6 + (i % 9) * 0.15, 0.99, 0.65 + Math.floor(i / 9) * 0.14, { in: H.mach });
        H.top = B.dyn(B.grp(0, 2.1, -0.1, 0, 1, H.mach)); B.box(1.6, 0.7, 0.7, "metal:#6a5a3a", 0, 0, 0, { in: H.top }); B.cyl(0.12, 0.12, 0.9, STEEL, -0.6, 0.7, 0, { in: H.top });
        B.cyl(0.12, 0.12, 0.9, STEEL, 0.6, 0.7, 0, { in: H.top }); B.box(1.5, 0.12, 0.2, BRASS, 0, 1.6, 0, { in: H.top });
        B.plate(1.5, 0.3, tt(B, "PAIGE COMPOSITOR", GOLD, INK, 1.5, 0.3), 0, 0.2, 0.36, { in: H.top, d: 0.01 });
        H.gears = [[-0.85, 1.35, 0.36, 0.32, BRASS], [-0.3, 1.6, 0.36, 0.2, STEEL], [0.25, 1.3, 0.36, 0.28, BRASS], [0.8, 1.6, 0.36, 0.22, STEEL], [0.55, 1.05, 0.36, 0.14, BRASS], [-0.55, 1.0, 0.36, 0.12, STEEL]]
          .map(([x, y, z, r, c]) => ({ g: gear(B, x, y, z, r, c, H.mach), x, y, r }));
        H.hopper = B.dyn(B.grp(1.05, 3.0, -0.1, 0, 1, H.mach)); B.cyl(0.42, 0.14, 0.55, "metal:#7a6a4a", 0, 0, 0, { in: H.hopper, seg: 18 });
        H.bags = []; for (let i = 0; i < 5; i++) H.bags.push(hide(B.prop.moneyBag({ x: 2.6 - (i % 3) * 0.35, y: Math.floor(i / 3) * 0.45, z: -0.8, size: 0.7 })));
        H.flyBag = hide(B.prop.moneyBag({ x: 1.05, y: 3.6, z: -2.1, size: 0.55 }));
        H.springs = []; for (let i = 0; i < 14; i++) H.springs.push(hide(B.dyn(B.cyl(0.03, 0.03, 0.22, i % 2 ? STEEL : BRASS, 0, 1.6, -1.6, { seg: 8 }))));
        H.empty = []; for (let i = 0; i < 9; i++) H.empty.push(hide(B.dyn(B.ball(0.22, "#c8a878", -2.8 + (i % 5) * 0.5, 0.15, -0.6 - Math.floor(i / 5) * 0.5, { sy: 0.45 }))));
        B.lamp(0, 3.8, 0.8, "#ffe0b0", 1.5, 12); B.lamp(-2.5, 2.5, -1, "#ffd090", 0.7, 6);
      },
      // a stage: the sleek simpler rival on a pedestal
      rival: (B) => {
        B.set.stage({ floor: "#e8dcc8", back: "#2a4a6a" });
        B.prop.pedestal({ x: 0, z: -1.2, r: 1.0, h: 0.5 });
        H.lino = B.dyn(B.grp(0, 0.5, -1.2, 0, 1)); B.box(0.9, 0.9, 0.6, "metal:#3a5a7a", 0, 0, 0, { in: H.lino }); B.box(0.5, 0.7, 0.4, "metal:#4a6a8a", 0, 0.9, -0.05, { in: H.lino });
        B.box(0.7, 0.06, 0.3, "#2a2a2a", 0, 0.8, 0.4, { in: H.lino }); B.cyl(0.14, 0.14, 0.06, BRASS, 0.3, 1.2, 0.2, { in: H.lino, rx: Math.PI / 2 });
        B.plate(1.5, 0.3, tt(B, "THE LINOTYPE", GOLD, INK, 1.5, 0.3), 0, 2.4, -1.2, { d: 0.02 });
        H.ribbon = B.dyn(B.plate(0.5, 0.5, tt(B, "WINS", RED, "#ffffff", 0.5, 0.5), 0.55, 1.1, -0.85, { d: 0.02, edge: GOLD }));
        B.lamp(0, 4.5, 3, "#fff0d8", 1.6, 12);
      },
      // 1850s print shop in Missouri: type case, composing stick, hand press
      print: (B) => {
        B.set.room({ style: "cabin", w: 8, d: 7, h: 3.2, windows: [2.4], door: false });
        B.box(1.6, 0.95, 0.6, "planks:#6a4630", 0, 0, -2.2); H.case = live(B, 1.5, 0.7, 0, 1.25, -2.0, casePaint, { frame: "#3a2418", rx: -0.5 });
        B.box(1.0, 1.7, 0.8, "#2a2a30", 2.2, 0, -2.4); B.cyl(0.08, 0.08, 0.6, STEEL, 2.2, 1.7, -2.4); B.box(0.8, 0.1, 0.8, "#3a3a40", 2.2, 1.0, -2.4);
        B.prop.sign({ x: -1.6, y: 2.2, z: -3.4, w: 1.6, h: 0.4, text: "PRINTING", bg: CREAM, fg: INK });
        B.lamp(0, 2.6, 0.4, "#ffd49a", 1.3, 8);
      },
      // Gadget Gus's kitchen: counter, carrots, knife; the forty-blade gadget
      kitchen: (B) => {
        B.set.room({ style: "kitchen", w: 8, d: 7, h: 3.2, door: false });
        B.prop.counter({ x: 0, z: -1.0, w: 3.0, h: 0.95, col: "#e8e4dc", top: "#4a4e56" });
        B.box(0.7, 0.04, 0.4, "planks:#c89a5a", -0.4, 0.95, -0.9);
        H.carrots = []; for (let i = 0; i < 5; i++) H.carrots.push(B.dyn(B.cyl(0.035, 0.035, 0.08, "#f08a2c", -0.6 + i * 0.09, 0.99, -0.85, { rz: Math.PI / 2, seg: 8 })));
        H.knife = B.dyn(B.grp(-0.1, 1.05, -0.8, 0, 1)); B.box(0.22, 0.05, 0.02, "#e8eef2", 0.11, 0, 0, { in: H.knife }); B.box(0.1, 0.035, 0.03, "#3a2418", -0.05, 0, 0, { in: H.knife });
        H.gadget = B.dyn(B.grp(0.75, 1.3, -0.9, 0, 1)); hide(H.gadget); B.ball(0.18, RED, 0, 0, 0, { in: H.gadget }); H.blades = B.dyn(B.grp(0, 0, 0, 0, 1, H.gadget));
        for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2, b = B.box(0.18, 0.02, 0.05, "#e8eef2", Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0, { in: H.blades }); b.rotation.z = a; }
        for (const x of [-2.6, -2.0]) B.cyl(0.18, 0.2, 0.3, "metal:#9aa2aa", x, 0.95, -1.0, { seg: 14 });
        B.prop.sign({ x: 0, y: 2.2, z: -3.4, w: 1.8, h: 0.4, text: "KITCHEN", bg: GOLD, fg: INK });
        B.lamp(0, 2.8, 1.0, "#fff4e0", 1.3, 9);
      },
      // inside Twain's head: two portholes — the telephone and the machine
      mind: (B) => {
        H.mind = B.set.mind({ left: "GAMBLE", right: "SAFE", eye: "#9ad8ff" });
        H.lp = live(B, 1.5, 1.5, -1.9, 1.75, -3.25, phonePaint, { frame: BRASS, init: { label: "TELEPHONE" } });
        H.rp = live(B, 1.5, 1.5, 1.9, 1.75, -3.25, machPaint, { frame: BRASS, init: { label: "MACHINE" } });
        B.lamp(0, 3.6, 0.5, "#c8fff4", 1.2, 9);
      },
    },
    shots: (() => {
      const tTwain = W(0, "Twain"), tOct = W(0, "October"), tDanger = W(0, "dangerous"), tSpec = W(0, "speculate"), tStocks = W(0, "stocks."),
        tEleven = W(1, "eleven."), tYoure = W(2, "you're"), tHart = W(2, "Hartford,"), tSev = W(2, "seventies."), tAgent = W(3, "agent"), tPhone = W(3, "telephone"),
        tWhole = W(3, "whole"), tFive = W(3, "five"), tDollars = W(3, "dollars."), tWave = W(4, "wave"), tWild = W(4, "wildcat"), tInv = W(5, "inventor"), tType = W(5, "typesetting"),
        tEight = W(5, "Eighteen"), tParts = W(5, "parts."), tLove = W(6, "love."), tBreak = W(6, "breaking."), tPay = W(6, "paying."), tWhy = W(7, "Why"), tEvery = W(7, "everything"),
        tThree = W(8, "Three"), tDol8 = W(8, "dollars"), tSimpler = W(8, "simpler"), tWins = W(8, "wins."), tBy = W(9, "By"), tBank = W(9, "bankrupt."), tSee = W(10, "see,"),
        tTeen = W(10, "teenager,"), tHand = W(10, "hand."), tMir = W(11, "miracle."), tChef = W(12, "chef"), tChop = W(12, "chopping,"), tFall = W(12, "falling"), tForty = W(12, "forty-blade"),
        tTel13 = W(13, "telephone,"), tUnd13 = W(13, "understand,"), tGam13 = W(13, "gamble."), tMach14 = W(14, "machine"), tSafe = W(14, "safe."), tThat = W(14, "That"), tGamble = W(14, "gamble."),
        tFollow = W(15, "Follow");
      const spin = (f, s = 1) => H.gears.forEach((q, i) => { q.g.rotation.z = (i % 2 ? -1 : 1) * f * 0.06 * s / q.r; });
      return [
        // 0 · hook, frame 0: the September page tears off the wall calendar and flutters at us, OCTOBER underneath; Twain at his desk
        { set: "study", f: 0, light: "lamp", cam: CAM.fit([0, 1.45, -2.2], { w: 2.6, a0: -10, a1: 0, e0: 8, e1: 4, push: 0.2 }),
          act: (S, u, f) => { H.cal.draw({ m: 0 }); const k = E.easeOut(E.prog(f, 0, 22)); H.page.position.set(-0.6 + 0.5 * k, 2.7 - 1.0 * k, -3.35 + 2.6 * k); H.page.rotation.set(-1.2 * k, 0.6 * k, 0.8 * k); H.page.visible = k < 0.98; S.sfx("whoosh", 0);
            S.actor("twain", { x: 0.9, z: -2.0, expr: "grin", prop: "point", look: -0.5 });
            S.pop("label", tTwain - 4, 70, { x: 0.45, y: 2.45, z: -1.8, w: 1.1, h: 0.32, text: "MARK TWAIN", bg: GOLD, col: INK, hold: true }); } },
        // 1 · dangerous: insert on the calendar, DANGER stamp slams on
        { set: "study", word: [0, "dangerous"], trans: "smash", light: "lamp", steady: true, coc: 11, cam: CAM.fit([-0.6, 1.55, -3.4], { w: 1.4, a0: -4, a1: 2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.page.visible = false; H.cal.draw({ m: 0, danger: f >= tDanger + 4 }); S.kick(tDanger + 4, 0.12); } },
        // 2 · to speculate in stocks: Twain at the desk, waggles a finger, a stock arrow pops up and down
        { set: "study", word: [0, "speculate"], light: "lamp", cam: CAM.fit([1.0, 1.35, -1.6], { w: 2.0, a0: 18, a1: 8, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.page.visible = false; H.cal.draw({ m: 0, danger: true }); S.actor("twain", { x: 0.9, z: -2.0, expr: "whistle", prop: "point", look: 0.2, headTilt: 6 * Math.sin(f * 0.3) });
            S.pop("arrow", tSpec, 18, { x: 1.5, y: 1.9, z: -1.6, w: 0.3, h: 0.5, dir: "up" }); S.pop("arrow", tStocks, 18, { x: 0.3, y: 1.9, z: -1.6, w: 0.3, h: 0.5, dir: "down" }); } },
        // 3 · So are the other eleven: the calendar flips through every month, each stamped DANGER
        { set: "study", beat: 1, trans: "whip", dir: 1, light: "lamp", steady: true, coc: 10, cam: CAM.fit([-0.6, 1.55, -3.4], { w: 1.6, a0: 6, a1: -2, elev: 2, push: 0.08 }),
          act: (S, u, f) => { H.page.visible = false; const m = 1 + Math.min(10, Math.floor((f - S.a) / 3.6)); H.cal.draw({ m, danger: true });
            S.pop("label", tEleven - 2, 30, { x: -0.6, y: 2.35, z: -3.2, w: 1.3, h: 0.28, text: "ALL TWELVE", bg: RED, col: "#ffffff", hold: true }); } },
        // 4 · Imagine you're Twain, in Hartford: whip to a Victorian Hartford street in autumn; Twain strolls; YOU, HARTFORD · 1870s
        { set: "street", beat: 2, trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0, 1.4, 0.5], { w: 3.4, a0: -16, a1: -6, e0: 6, e1: 3, push: 0.12 }),
          act: (S, u, f) => { S.actor("twain", { x: 0.2, z: 0.4 - 0.6 * u, mode: "stroll", phase: f * 0.05, expr: "smile", look: 0 });
            S.pop("label", tYoure + 4, 40, { x: 0.2, y: 2.4, z: 0.4, w: 0.6, h: 0.26, text: "YOU", bg: GOLD, col: INK, hold: true });
            S.pop("label", tHart - 2, 60, { x: 0.2, y: 2.85, z: -0.2, w: 2.0, h: 0.36, text: "HARTFORD · 1870s", bg: CREAM, col: INK, hold: true }); } },
        // 5 · An agent offers you telephone shares: newspaper office, the agent bursts in beside the box telephone
        { set: "paper", beat: 3, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0.1, 1.35, -1.1], { w: 2.6, a0: 14, a1: 6, elev: 6, push: 0.12 }),
          act: (S, u, f) => { H.hat.visible = false; S.actor("twain", { x: -0.6, z: -1.85, expr: "neutral", look: 0.5 }); S.actor("agent", { x: 0.75, z: -0.4, expr: "grin", prop: "point", look: -0.5 });
            H.phone.scale.setScalar(1 + 0.15 * Math.max(0, Math.sin(E.prog(f, tPhone - 2, tPhone + 10) * Math.PI)));
            S.pop("label", tPhone - 2, 44, { x: 0.1, y: 1.55, z: -1.0, w: 1.0, h: 0.24, text: "TELEPHONE", bg: CREAM, col: INK, hold: true }); } },
        // 6 · A whole hatful, for five hundred dollars: insert, the bowler overflows with share certificates; bubble; $500
        { set: "paper", word: [3, "whole"], light: "interior", coc: 11, cam: CAM.fit([0.55, 1.1, -0.6], { w: 1.2, a0: -10, a1: -2, elev: 18, push: 0.12 }),
          act: (S, u, f) => { H.hat.visible = true; H.hat.scale.setScalar(Math.max(0.01, E.back(E.prog(f, S.a, S.a + 10))));
            S.say("A whole hatful!", tWhole, 40, { x: 0.45, y: 1.55, z: -0.6, w: 0.9, h: 0.36, tail: "right" });
            S.pop("label", tFive - 2, 40, { x: 0.9, y: 1.25, z: -0.6, w: 0.55, h: 0.24, text: "$500", bg: GOLD, col: INK, hold: true }); } },
        // 7 · You wave him off: Twain waves the agent away; the agent deflates
        { set: "paper", beat: 4, trans: "smash", light: "interior", cam: CAM.fit([-0.1, 1.4, -1.1], { w: 2.4, a0: -16, a1: -8, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.hat.visible = true; S.actor("twain", { x: -0.6, z: -1.85, expr: "stern", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.5), look: 0.5 });
            S.actor("agent", { x: 0.75, z: -0.4, expr: "shock", prop: "shrug", look: -0.5 }); } },
        // 8 · No more wildcat speculation: close on Twain, stern; red label
        { set: "paper", word: [4, "wildcat"], lead: 6, light: "interior", coc: 10, cam: CAM.fit([-0.6, 1.5, -1.85], { w: 1.5, a0: 6, a1: 0, elev: 2, push: 0.12 }),
          act: (S, u, f) => { S.actor("twain", { x: -0.6, z: -1.85, expr: "stern", prop: "fists", look: 0, headTilt: 7 * Math.sin((f - S.a) * 0.5) });
            S.pop("label", tWild - 2, 40, { x: -0.6, y: 2.4, z: -1.6, w: 1.5, h: 0.4, text: "NO WILDCAT\nSPECULATION", bg: RED, col: "#ffffff", hold: true }); } },
        // 9 · Then an inventor shows you a typesetting machine: whip to Paige's workshop, crane up the giant machine, gears turning
        { set: "shop", beat: 5, trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([0, 1.7, -1.8], { h: 3.8, a0: -14, a1: 4, e0: -2, e1: 8, push: 0.1 }),
          act: (S, u, f) => { spin(f); S.actor("paige", { x: -0.45, z: -1.0, expr: "grin", prop: "point", look: 0.5 });
            S.pop("label", tInv, 34, { x: -0.45, y: 2.4, z: -0.9, w: 0.9, h: 0.24, text: "INVENTOR", bg: CREAM, col: INK, hold: true });
            S.pop("label", tType - 2, 40, { x: 0, y: 3.9, z: -1.6, w: 2.4, h: 0.34, text: "TYPESETTING MACHINE", bg: GOLD, col: INK, hold: true }); } },
        // 10 · Eighteen thousand parts: close on the whirling gears, 18,000 PARTS, sparks
        { set: "shop", word: [5, "Eighteen"], trans: "zoom", light: "lamp", steady: true, coc: 11, cam: CAM.fit([0, 1.4, -1.6], { w: 1.8, a0: -6, a1: 4, elev: 4, push: 0.15 }),
          act: (S, u, f) => { spin(f, 2.2); S.pop("label", tEight + 4, 40, { x: 0, y: 2.0, z: -1.4, w: 1.6, h: 0.4, text: "18,000 PARTS", bg: RED, col: "#ffffff", hold: true }); S.pop("sparks", tParts, 16, { x: 0.3, y: 1.5, z: -1.5, w: 1.0, h: 0.6 }); } },
        // 11 · You fall in love: Twain clasps his hands, hearts pop; golden glow
        { set: "shop", beat: 6, light: "golden", cam: CAM.fit([1.3, 1.5, -0.6], { w: 2.4, a0: 22, a1: 14, elev: 4, push: 0.12 }),
          act: (S, u, f) => { spin(f); S.actor("twain", { x: 1.6, z: -0.3, expr: "smile_closed", prop: "chin", look: -0.6 }); S.pop("heart", tLove - 4, 24, { x: 1.4, y: AH + 0.5, z: -0.2, w: 0.4, h: 0.4 });
            S.pop("heart", tLove + 4, 24, { x: 1.85, y: AH + 0.7, z: -0.2, w: 0.3, h: 0.3 }); } },
        // 12 · It keeps breaking: smash, the machine coughs smoke, springs pop, Paige panics
        { set: "shop", word: [6, "It"], trans: "smash", light: "danger", cam: CAM.fit([0, 1.6, -1.4], { w: 3.4, a0: -8, a1: 0, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const st = Math.floor((f - S.a) / 3) % 2; H.mach.position.x = st ? 0.03 : -0.03; spin(f, 0.3);
            H.springs.slice(0, 6).forEach((p, i) => { const t = Math.max(0, f - tBreak) / 25; p.visible = f >= tBreak; const a = i * 1.1; p.position.set(Math.cos(a) * 1.4 * t, 2.2 + 2.6 * t - 4 * t * t, -1.6 + Math.sin(a) * 0.6 * t); p.rotation.z = t * 9 + i; });
            S.actor("paige", { x: -0.9, z: -0.2, expr: "nervous", prop: "shrug", look: 0.4 }); S.pop("smoke", tBreak - 4, 30, { x: 0.2, y: 3.0, z: -1.8, w: 1.4, h: 1.0 }); S.pop("impact", tBreak, 20, { x: 0, y: 3.2, z: -1.4, w: 1.2, h: 0.45, text: "CLUNK!" }); S.kick(tBreak, 0.12); } },
        // 13 · You keep paying: Twain lifts a money bag into the hopper; coins
        { set: "shop", word: [6, "You", 1], light: "lamp", cam: CAM.fit([1.0, 2.0, -1.4], { w: 2.8, a0: 20, a1: 10, elev: 6, push: 0.1 }),
          act: (S, u, f) => { spin(f); const k = E.ss(E.prog(f, S.a, S.a + 14)); H.flyBag.visible = k < 1; H.flyBag.position.set(E.lerp(1.9, 1.05, k), E.lerp(1.8, 3.2, k), E.lerp(-0.5, -2.1, k));
            S.actor("twain", { x: 1.9, z: -0.3, expr: "smile", prop: "up", look: -0.4 }); S.pop("coin", tPay, 20, { x: 1.05, y: 3.7, z: -2.0, w: 0.3, h: 0.3 }); } },
        // 14 · Why would a man who feared gambling bet everything on this?: night blue, Twain alone before the machine; question
        { set: "shop", beat: 7, trans: "dissolve", light: "night", cam: CAM.orbit([0, 1.4, -1.0], 4.2, 1.6, -18, 8, 40),
          act: (S, u, f) => { spin(f, 0.5); S.actor("twain", { x: 0, z: -0.2, expr: "nervous", prop: "chin", look: 0 }); S.pop("question", tWhy + 2, 40, { x: 0.45, y: AH + 0.5, z: -0.1, w: 0.35, h: 0.5, hold: true }); } },
        // 15 · bet everything on this: insert on the hopper swallowing a money bag; EVERYTHING
        { set: "shop", word: [7, "everything"], trans: "whip", dir: 1, light: "night", steady: true, coc: 11, cam: CAM.fit([1.05, 3.2, -2.0], { w: 1.6, a0: -6, a1: 4, elev: 10, push: 0.12 }),
          act: (S, u, f) => { spin(f); const k = E.prog(f, S.a, S.a + 16); H.flyBag.visible = k < 1; H.flyBag.position.set(1.05, E.lerp(3.9, 3.1, k), -2.1); H.flyBag.scale.setScalar(1 - 0.5 * k);
            S.pop("label", tEvery, 36, { x: 1.05, y: 4.0, z: -1.6, w: 1.4, h: 0.3, text: "EVERYTHING", bg: RED, col: "#ffffff", hold: true }); } },
        // 16 · Three hundred thousand dollars later: piles of empty money bags; ~$300,000
        { set: "shop", beat: 8, trans: "cut", light: "lamp", cam: CAM.fit([-1.8, 1.0, -0.4], { w: 2.6, a0: -20, a1: -10, elev: 14, push: 0.1 }),
          act: (S, u, f) => { spin(f, 0.3); H.empty.forEach((b, i) => { b.visible = f >= S.a + i * 2; }); S.actor("twain", { x: -1.4, z: 0.3, expr: "pained", prop: "shrug", look: 0.2 });
            S.pop("label", tThree, 46, { x: -1.8, y: 2.2, z: -0.4, w: 1.4, h: 0.36, text: "~ $300,000", bg: GOLD, col: INK, hold: true }); } },
        // 17 · a simpler rival wins: whip to the stage, the sleek Linotype on its pedestal, ribbon, confetti on "wins"
        { set: "rival", word: [8, "a"], trans: "whip", dir: -1, light: K.backdrop("#2a4a6a"), cam: CAM.fit([0, 1.75, -1.2], { h: 3.6, a0: -10, a1: 6, e0: 0, e1: 4, push: 0.06 }),
          act: (S, u, f) => { H.lino.rotation.y = 0.3 * Math.sin((f - S.a) * 0.05); H.ribbon.scale.setScalar(Math.max(0.01, E.back(E.prog(f, tWins - 4, tWins + 6))));
            S.pop("confetti", tWins, 40, { x: 0, y: 2.6, z: -0.8, w: 3.0, h: 2.0, pop: false }); S.pop("label", tSimpler - 2, 40, { x: -0.3, y: 1.0, z: -0.1, w: 0.8, h: 0.24, text: "SIMPLER", bg: CREAM, col: INK, hold: true }); } },
        // 18 · By 1894, you're bankrupt: smash to the stormy street, Twain sits on a suitcase; BANKRUPT · 1894 slams
        { set: "street", beat: 9, trans: "smash", light: "storm", cam: CAM.fit([0.3, 1.0, 0.4], { w: 2.4, a0: 10, a1: 4, elev: 8, push: 0.1 }),
          act: (S, u, f) => { H.case_.visible = true; S.actor("twain", { x: 0.3, y: 0.35, z: 0.5, mode: "sit", expr: "dazed", prop: "shrug", look: 0 });
            S.pop("impact", tBank - 2, 50, { x: 0.3, y: 2.3, z: 0.6, w: 1.8, h: 0.5, text: "BANKRUPT · 1894" }); S.kick(tBank, 0.2); S.pop("sweat", tBy + 4, 30, { x: 0.55, y: AH + 0.2, z: 0.6, w: 0.2, h: 0.3 }); } },
        // 19 · You see, as a teenager: dissolve back in time to the 1850s print shop; the teen at the type case; 1850s
        { set: "print", beat: 10, trans: "dissolve", light: "lamp", cam: CAM.fit([0, 1.15, -1.0], { w: 2.4, a0: -14, a1: -4, elev: 6, push: 0.12 }),
          act: (S, u, f) => { S.actor("teen", { x: 0, z: -1.45, expr: "smile", prop: "hold", look: 0 });
            S.pop("label", tTeen - 2, 50, { x: 0, y: 2.2, z: -1.2, w: 1.8, h: 0.34, text: "1850s · TEEN TYPESETTER", bg: CREAM, col: INK, hold: true }); } },
        // 20 · you set type by hand: insert on the type case, one letter at a time, sweat
        { set: "print", word: [10, "type"], light: "lamp", steady: true, coc: 12, cam: CAM.fit([0, 1.35, -2.0], { w: 1.3, a0: 6, a1: -2, elev: 30, push: 0.1 }),
          act: (S, u, f) => { S.actor("teen", { x: 0.2, z: -1.45, expr: "nervous", prop: "hold", look: -0.3 }); S.pop("sweat", tHand - 4, 26, { x: 0.45, y: 1.45, z: -1.3, w: 0.18, h: 0.26 });
            S.pop("label", tHand + 2, 30, { x: -0.4, y: 1.7, z: -1.8, w: 0.9, h: 0.22, text: "SO SLOW", bg: RED, col: "#ffffff", hold: true }); } },
        // 21 · So this machine looks like a miracle: push THROUGH into the mind room; the machine porthole glows, Twain dazzled; bubble
        { set: "mind", beat: 11, trans: "zoom", light: "mind", cam: CAM.fit([0.9, 1.6, -1.6], { w: 3.0, a0: 12, a1: 4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.lp.draw({ label: "TELEPHONE" }); H.rp.draw({ label: "MIRACLE", green: true }); S.actor("twain", { x: 0.6, z: -0.6, expr: "laugh", prop: "up", look: 0.6 });
            S.pop("glow", S.a + 2, 60, { x: 1.9, y: 2.5, z: -3.0, w: 2.0, h: 2.0, pop: false }); S.say("A miracle!", tMir - 8, 30, { x: 0.2, y: AH + 0.6, z: -0.4, w: 0.8, h: 0.34, tail: "right" }); } },
        // 22 · Like a chef who knows chopping: whip to Gus's kitchen, lightning-fast knife; GADGET GUS
        { set: "kitchen", beat: 12, trans: "whip", dir: 1, light: "interior", cam: CAM.fit([-0.2, 1.4, -0.9], { w: 2.2, a0: -12, a1: -4, elev: 8, push: 0.12 }),
          act: (S, u, f) => { H.knife.position.y = 1.05 + ((f - S.a) % 4 < 2 ? 0.06 : 0); H.carrots.forEach((c, i) => { c.position.x = -0.6 + i * 0.09 + (f - S.a > i * 4 ? 0.04 * i : 0); });
            S.actor("gus", { x: -0.3, z: -1.5, expr: "grin", prop: "hold", look: 0 }); S.pop("speed", S.a + 2, 30, { x: -0.1, y: 1.15, z: -0.8, w: 0.6, h: 0.3, pop: false });
            S.pop("label", tChef, 40, { x: -0.3, y: 2.3, z: -1.3, w: 1.3, h: 0.3, text: "GADGET GUS", bg: GOLD, col: INK, hold: true }); } },
        // 23 · falling for a forty-blade gadget: the 40-blade gadget spins up, Gus swoons; hearts; bubble
        { set: "kitchen", word: [12, "falling"], trans: "smash", light: "golden", cam: CAM.fit([0.3, 1.45, -1.0], { w: 2.2, a0: 10, a1: 4, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.gadget.visible = true; H.gadget.scale.setScalar(Math.max(0.01, E.back(E.prog(f, S.a, S.a + 10)))); H.blades.rotation.z = (f - S.a) * 0.35;
            S.actor("gus", { x: -0.3, z: -1.5, expr: "smile_closed", prop: "chin", look: 0.6 }); S.pop("heart", tFall + 4, 26, { x: -0.5, y: AH + 0.45, z: -1.3, w: 0.35, h: 0.35 });
            S.say("Forty blades!", tForty, 34, { x: -0.15, y: AH + 0.75, z: -1.2, w: 0.85, h: 0.32, tail: "right" }); } },
        // 24 · The telephone, you didn't understand: whip back into the head, night; the telephone porthole turns red: GAMBLE
        { set: "mind", beat: 13, trans: "whip", dir: -1, light: (u) => K.mixLight(K.light("mind"), K.light("night"), 0.5), cam: CAM.fit([-1.3, 1.6, -1.6], { w: 2.8, a0: -14, a1: -6, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.lp.draw({ label: f >= tGam13 - 6 ? "GAMBLE" : "TELEPHONE", red: f >= tUnd13 }); H.rp.draw({ label: "MACHINE" }); S.actor("twain", { x: -0.6, z: -0.6, expr: "nervous", prop: "shrug", look: -0.6 });
            S.pop("question", tUnd13, 30, { x: -1.9, y: 2.6, z: -3.0, w: 0.4, h: 0.6 }); } },
        // 25 · The machine you understood felt safe: pan to the right porthole, green SAFE; Twain relaxed
        { set: "mind", beat: 14, trans: "dissolve", light: "mind", cam: CAM.fit([1.3, 1.6, -1.6], { w: 2.8, a0: 6, a1: 14, elev: 4, push: 0.12 }),
          act: (S, u, f) => { H.lp.draw({ label: "GAMBLE", red: true }); H.rp.draw({ label: f >= tSafe - 6 ? "SAFE" : "MACHINE", green: f >= tMach14 + 6 }); S.actor("twain", { x: 0.7, z: -0.6, expr: "smile_closed", prop: "point", look: 0.5 }); } },
        // 26 · That was the gamble: smash to the workshop, Twain hugs the machine — on "gamble." it bursts apart: gears and springs fly, CLANG!
        { set: "shop", word: [14, "That"], trans: "smash", light: "danger", cam: CAM.fit([0, 1.8, -1.0], { h: 3.8, a0: 8, a1: 2, e0: 4, e1: 8, push: 0.08 }),
          act: (S, u, f) => { const t = Math.max(0, f - tGamble) / 30; spin(f, 1.5);
            H.gears.forEach((q, i) => { if (f < tGamble) return; const a = i * 1.05 + 0.4; q.g.position.set(q.x + Math.cos(a) * 2.2 * t, q.y + 2.4 * t - 3.2 * t * t, 0.36 + 1.4 * t); });
            H.top.position.y = 2.1 + (f >= tGamble ? 1.6 * t - 2.2 * t * t + 0.4 * Math.min(1, t * 8) : 0); H.top.rotation.z = f >= tGamble ? 0.9 * t : 0;
            H.springs.forEach((p, i) => { const tt2 = Math.max(0, f - tGamble) / 26; p.visible = f >= tGamble; const a = i * 0.45; p.position.set(Math.cos(a) * 2.0 * tt2, 2.0 + 3.0 * tt2 - 4.5 * tt2 * tt2, -1.6 + 1.2 * tt2); p.rotation.z = tt2 * 12 + i; });
            S.actor("twain", { x: 0.75, z: 0.1, expr: f >= tGamble ? "shock" : "smile_closed", prop: f >= tGamble ? "shrug" : "chin", look: -0.5 });
            S.kick(tGamble, 0.3); S.pop("impact", tGamble, 30, { x: 0, y: 3.4, z: -1.2, w: 1.4, h: 0.5, text: "CLANG!" }); S.pop("burst", tGamble, 14, { x: 0, y: 2.0, z: -1.4, w: 2.4, h: 1.6 }); S.pop("smoke", tGamble + 2, 30, { x: 0, y: 2.6, z: -1.6, w: 2.0, h: 1.4 }); } },
        // 27 · Follow…: calm lamp-lit study, Twain faces us, pleased, pointing up at the follow card, framed low
        { set: "study", word: [15, "Follow"], lead: 2, steady: true, light: "golden", cam: CAM.fit([0.4, 2.25, 0.4], { w: 2.6, a0: 2, a1: 0, elev: 2, push: 0.03 }),
          act: (S, u, f) => { H.page.visible = false; H.cal.draw({ m: 0 }); S.actor("twain", { x: 0.4, z: 0.6, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
