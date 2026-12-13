// "Right About the Price" — Royal Dutch / Shell, the twin shares that traded at two prices.
// Documented (Lamont & Thaler, JEP 2003; RBA RDP 2003-06; de Jong, Rosenthal & van Dijk, Review of Finance 2009;
// Froot & Dabora, JFE 1999; Wikipedia "Shell plc"; Grace's Guide "Shell"): in 1907 Royal Dutch Petroleum and Shell
// Transport and Trading combined but kept two listed companies, profits split 60/40, so Royal Dutch should be worth 1.5x
// Shell; Royal Dutch traded mainly in Amsterdam, Shell in London; about 30% below parity in 1981, more than 15% above in 1996;
// each price tracked its own home market; Long-Term Capital Management held a $2.3 billion pairs position that lost when the
// gap widened in 1998, the year the fund failed. Shell's founder family's London business had sold seashells.
// Invented for illustration: Cal the clerk, the shop interior, the price boards, the airport shops, the fund office and its
// trader, every face and sign; the chart line on Cal's screen is schematic.
// Worlds: a teal oil-field stage with two identical derricks (frame 0: a gusher), price towers, crowds and a widening crack;
// a 1907 London seashell shop where the deal is struck over a gold PROFITS bar; Cal's 1980s ratio office with a green CRT;
// the brick Amsterdam exchange hall; the grey stone London exchange; an airport concourse with two sneaker shops; a night
// hedge-fund office with a chip pile and a giant wall clock.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a32", GREEN = "#2f9a52", ORANGE = "#e8772a",
    SHELLY = "#f2c230", TEAL = "#1f5a63", NAVY = "#24304a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;

  // schematic deviation from the 1.5 line (illustrative shape: ~-30% in 1981, ~+15% by 1996)
  const DEV = [[1980, -0.22], [1981, -0.3], [1983, -0.2], [1985, -0.12], [1987, -0.06], [1989, 0.0], [1991, 0.06], [1993, 0.1], [1995, 0.14], [1996, 0.17]];
  const devAt = (y) => { for (let i = 1; i < DEV.length; i++) if (y <= DEV[i][0]) { const [a, va] = DEV[i - 1], [b, vb] = DEV[i]; return va + (vb - va) * ((y - a) / (b - a)); } return DEV[DEV.length - 1][1]; };
  const ratioPaint = (c, w, h, q) => { c.fillStyle = "#0e2a1c"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#9ff0b0"; c.font = font(h, 0.085); c.fillText("ROYAL DUTCH ÷ SHELL", w / 2, h * 0.1);
    const y0 = h * 0.5, sc = h * 1.05, X = (yr) => w * (0.08 + 0.84 * ((yr - 1980) / 16));
    c.setLineDash([22, 16]); c.strokeStyle = GOLD; c.lineWidth = 8; c.beginPath(); c.moveTo(w * 0.06, y0); c.lineTo(w * 0.94, y0); c.stroke(); c.setLineDash([]);
    c.fillStyle = GOLD; c.font = font(h, 0.07); c.textAlign = "right"; c.fillText("1.5 = FAIR", w * 0.94, y0 - h * 0.06); c.textAlign = "center";
    const end = q.yr ?? 1980; if (end > 1980) { c.lineWidth = 12; c.lineJoin = "round"; c.strokeStyle = devAt(end) < 0 ? "#ff6a5a" : "#6ce08f"; c.beginPath();
      for (let yr = 1980; yr <= end + 1e-6; yr += 0.25) { const yy = y0 - devAt(yr) * sc; yr === 1980 ? c.moveTo(X(yr), yy) : c.lineTo(X(yr), yy); } c.stroke();
      c.fillStyle = "#e8f2e8"; c.beginPath(); c.arc(X(end), y0 - devAt(end) * sc, 16, 0, 7); c.fill(); }
    c.fillStyle = "#e8f2e8"; c.font = font(h, 0.09); c.fillText(String(Math.floor(end)), w * 0.18, h * 0.9); };
  const boardPaint = (name, bg, fg) => (c, w, h, q) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = fg; c.font = font(h, 0.2, true); c.fillText(name, w / 2, h * 0.24);
    c.fillStyle = "#101418"; c.fillRect(w * 0.1, h * 0.44, w * 0.8, h * 0.42); c.fillStyle = q.up ? "#6ce08f" : "#ffd24a"; c.font = font(h, 0.26); c.fillText(q.p ?? "···", w / 2, h * 0.66); };
  const depPaint = (c, w, h) => { c.fillStyle = "#111820"; c.fillRect(0, 0, w, h); c.fillStyle = "#ffcf3a"; c.font = font(h, 0.14); c.textAlign = "left"; c.textBaseline = "middle"; c.fillText("DEPARTURES", w * 0.05, h * 0.14);
    [["AMSTERDAM", "08:30"], ["LONDON", "09:15"], ["NEW YORK", "10:40"], ["TOKYO", "12:05"]].forEach(([a, b], i) => { c.fillStyle = "#e8eef4"; c.font = font(h, 0.11); c.fillText(a, w * 0.05, h * (0.36 + i * 0.17)); c.textAlign = "right"; c.fillText(b, w * 0.95, h * (0.36 + i * 0.17)); c.textAlign = "left"; }); };

  // simple builders
  const derrick = (B, x, z, col) => { const g = B.grp(x, 0, z, 0, 1);
    B.cyl(0.08, 0.5, 2.6, col, 0, 0, 0, { in: g, seg: 4 }); for (const y of [0.6, 1.2, 1.8]) B.box(1.0 - y * 0.32, 0.06, 1.0 - y * 0.32, "#2a2d36", 0, y, 0, { in: g });
    B.box(0.5, 0.45, 0.5, "#6a4a32", 0.55, 0, 0.3, { in: g }); B.box(0.9, 0.08, 0.9, "#3a3e46", 0, 0, 0, { in: g }); return g; };
  const sneaker = (B, g, col) => { B.box(0.36, 0.05, 0.14, "#f4f4f0", 0, 0, 0, { in: g }); B.box(0.24, 0.12, 0.13, col, -0.05, 0.05, 0, { in: g }); B.ball(0.07, col, 0.1, 0.08, 0, { in: g, sy: 0.7 }); B.box(0.2, 0.02, 0.135, CREAM, -0.04, 0.12, 0, { in: g }); };

  return {
    cast: {
      you: { jacket: "#3a7aa8", pants: "#34343c", boots: "#2a1a10", hat: "hair", hair: "#2a1e16", skin: "#f0c6a0", buttons: CREAM },
      cal: { jacket: "#d8cfb0", pants: "#4a4a52", boots: "#3a2418", hat: "cap", cap: "#2f8a4a", capColor: "#2f8a4a", hair: "#6a4a2a", skin: "#f2c8a2", moustache: "#6a4a2a", build: "stout", buttons: "#5a4a3a" },
      dut: { jacket: ORANGE, pants: "#2a2d38", boots: "#1a1a20", hat: "tophat", skin: "#f2c6a4", moustache: "#c8a060", buttons: GOLD },
      lon: { jacket: "#2a2d38", pants: "#3a3a44", boots: "#1a1a20", hat: "bowler", skin: "#efc4a0", moustache: "#3a2418", buttons: "#c8c8d0" },
      nl: { jacket: "#c8642a", pants: "#3a3030", boots: "#1a1a20", hat: "bowler", skin: "#f2c6a4", buttons: GOLD },
      uk: { jacket: "#5a5e68", pants: "#2a2d38", boots: "#1a1a20", hat: "bowler", skin: "#e8bc98", moustache: "#4a3424", buttons: "#c8c8d0" },
      tr: { jacket: "#2a3448", pants: "#22262e", boots: "#101014", hat: "hair", hair: "#3a2a1a", skin: "#efc4a0", buttons: "#c8c8d0" },
      tv: { jacket: "#8a3a6a", pants: "#3a3a44", boots: "#2a1a10", hat: "cap", cap: "#e8c84a", capColor: "#e8c84a", skin: "#c99067", buttons: CREAM },
      tw: { jacket: "#3a8a7a", pants: "#4a4034", boots: "#2a1a10", hat: "hair", hair: "#b8642a", skin: "#f2c6a4", dress: "#3a8a7a", buttons: CREAM },
    },
    sets: {
      // teal oil-field stage: two identical derricks, price towers, a crack between them
      twin: (B) => {
        B.set.stage({ floor: "#2f6a5a", back: TEAL });
        derrick(B, -1.15, -1.3, "metal:#4a4e58"); derrick(B, 1.15, -1.3, "metal:#4a4e58");
        H.oil = []; for (let i = 0; i < 14; i++) { const g = B.dyn(B.grp(-1.15, 2.6, -1.3, 0, 1)); B.ball(0.07 + 0.03 * (i % 3), "#15151a", 0, 0, 0, { in: g }); H.oil.push(g); }
        H.tagL = B.dyn(B.grp(-1.15, 2.95, -1.0, 0, 1)); B.plate(0.85, 0.42, B.textTex("PRICE 1", ORANGE, CREAM, 512, 253), 0, 0, 0, { in: H.tagL, d: 0.03 });
        H.tagR = B.dyn(B.grp(1.15, 2.95, -1.0, 0, 1)); B.plate(0.85, 0.42, B.textTex("PRICE 2", SHELLY, INK, 512, 253), 0, 0, 0, { in: H.tagR, d: 0.03 });
        // price towers (1.5 vs 1)
        H.towL = B.dyn(B.grp(-0.5, 0, -0.3, 0, 1)); B.box(0.82, 1.5, 0.6, ORANGE, 0, 0, 0, { in: H.towL }); B.plate(0.78, 0.24, B.textTex("ROYAL DUTCH", CREAM, INK, 1024, 315), 0, 0.35, 0.31, { in: H.towL, d: 0.01 });
        B.plate(0.4, 0.24, B.textTex("1.5", CREAM, INK, 400, 240), 0, 1.25, 0.31, { in: H.towL, d: 0.01 });
        H.towR = B.dyn(B.grp(0.45, 0, -0.3, 0, 1)); B.box(0.6, 1.0, 0.6, SHELLY, 0, 0, 0, { in: H.towR }); B.plate(0.5, 0.24, B.textTex("SHELL", CREAM, INK, 512, 245), 0, 0.35, 0.31, { in: H.towR, d: 0.01 });
        B.plate(0.4, 0.24, B.textTex("1", CREAM, INK, 400, 240), 0, 0.78, 0.31, { in: H.towR, d: 0.01 });
        H.crack = B.dyn(B.box(0.06, 0.02, 2.4, "#050507", 0, 0, -0.3)); H.plank = B.dyn(B.grp(0, 0.02, 0.15, 0, 1)); B.box(0.9, 0.06, 0.5, "planks:#8a5a34", 0, 0, 0, { in: H.plank });
        for (let i = 0; i < 4; i++) B.prop.chips({ x: -0.25 + 0.17 * i, y: 0.06, z: (i % 2) * 0.1, s: 1.6, in: H.plank });
        B.lamp(0, 5, 3, "#e8fff4", 1.2, 16);
      },
      // 1907 London seashell shop
      shop: (B) => {
        B.set.room({ style: "studio", wall: "wallpaper:#3f6a5a", floor: "floor:#8a5a34", w: 8, d: 6, h: 4, windows: [2.8], door: false });
        const SH = ["#f4d8c8", "#f2b8a0", "#e8e0c8", "#f8c8d8", "#d8c0a0"];
        for (let r = 0; r < 3; r++) { B.box(3.2, 0.06, 0.4, "#5a3b2a", -0.6, 1.2 + r * 0.6, -2.8); for (let i = 0; i < 9; i++) { const x = -2.0 + i * 0.35, y = 1.32 + r * 0.6, c = SH[(i + r) % 5];
          if ((i + r) % 3) B.ball(0.12, c, x, y, -2.75, { sy: 0.6 }); else B.cone(0.1, 0.24, c, x, y - 0.1, -2.75, { seg: 7 }); } }
        H.shells = []; for (let i = 0; i < 3; i++) H.shells.push(B.dyn(B.ball(0.14, SH[i], -0.9 + i * 0.45, 2.45, -2.55, { sy: 0.6 })));
        B.prop.sign({ x: -0.6, y: 3.15, z: -2.95, text: "M. SAMUEL & CO · SHELLS", bg: "#2a3a30", fg: GOLD, w: 3.4, h: 0.42, edge: "#c8a050" });
        B.prop.counter({ x: 0.2, z: -1.2, w: 2.6, h: 0.9, col: "westwood:#7a4a2c" });
        H.b60 = B.dyn(B.grp(-0.05, 0.9, -1.15, 0, 1)); B.box(0.6, 0.16, 0.26, GOLD, 0, 0, 0, { in: H.b60 }); B.plate(0.4, 0.13, B.textTex("60%", GOLD, INK, 400, 130), 0, 0.08, 0.135, { in: H.b60, d: 0.005 });
        H.b40 = B.dyn(B.grp(0.36, 0.9, -1.15, 0, 1)); B.box(0.4, 0.16, 0.26, GOLD, 0, 0, 0, { in: H.b40 }); B.plate(0.3, 0.13, B.textTex("40%", GOLD, INK, 300, 130), 0, 0.08, 0.135, { in: H.b40, d: 0.005 });
        H.prof = B.dyn(B.plate(0.7, 0.2, B.textTex("PROFITS", INK, GOLD, 512, 146), 0.1, 1.35, -1.1, { d: 0.02 }));
        B.prop.lamp({ kind: "hang", x: 0.2, y: 4, z: -1.2, col: "#e8d8a8" }); B.lamp(0, 3, 1.2, "#ffe8c0", 1.0, 12);
      },
      // Cal's ratio office (1980s)
      cal: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#7a8a6a", floor: "carpet:#6a5a4a", w: 7.5, d: 5.5, h: 3.6, windows: [-2.6], door: false });
        B.prop.desk({ x: 0, z: -1.45, w: 2.0, col: "floor:#8a6a48" }); B.prop.chair({ x: -0.25, z: -2.15, col: "#5a3a2a" });
        B.box(0.62, 0.5, 0.5, "#d8d0b8", 0.7, 0.81, -1.55); H.crt = live(B, 0.5, 0.36, 0.7, 1.08, -1.29, ratioPaint, { frame: "#c8c0a8" });
        H.jar = B.dyn(B.grp(-0.7, 0.81, -1.3, 0, 1)); B.cyl(0.09, 0.08, 0.18, "#c84a3a", 0, 0, 0, { in: H.jar, seg: 14 }); for (let i = 0; i < 6; i++) B.box(0.02, 0.06 + 0.02 * (i % 3), 0.02, "#f2c14e", -0.04 + 0.016 * i, 0.16, 0, { in: H.jar });
        H.pencil = B.dyn(B.grp(-0.35, 0.83, -1.15, 0, 1)); B.box(0.34, 0.025, 0.025, SHELLY, 0, 0, 0, { in: H.pencil }); B.cone(0.014, 0.05, "#2a2a30", 0.19, 0.0, 0, { in: H.pencil });
        B.box(0.42, 0.01, 0.3, "#f6f2e4", -0.4, 0.81, -1.3);
        B.prop.sign({ x: -2.75, y: 3.0, z: -2.7, text: "RD ÷ SHELL = 1.5", bg: CREAM, fg: INK, w: 2.0, h: 0.4, edge: "#5a4a3a" });
        H.clk = B.prop.clock({ x: 1.6, y: 2.6, z: -2.7, r: 0.28 }); B.prop.plant({ x: 2.8, z: -2.3 });
        B.prop.lamp({ kind: "desk", x: -0.9, y: 0.81, z: -1.65 }); B.lamp(0, 3, 1.2, "#fff2dc", 1.0, 12);
      },
      // brick Amsterdam exchange hall
      ams: (B) => {
        B.set.room({ style: "bank", wall: "brick:#a5503a", floor: "floor:#9a6b42", w: 10, d: 7, h: 5.5, windows: [-3.6, 3.6], door: false });
        H.bA = live(B, 2.4, 1.3, 0, 2.6, -3.42, boardPaint("ROYAL DUTCH", ORANGE, CREAM), { frame: "#4a2a18" });
        B.prop.sign({ x: 0, y: 4.1, z: -3.44, text: "AMSTERDAM BEURS", bg: "#3a2a1e", fg: GOLD, w: 3.0, h: 0.46, edge: "#c8a050" });
        for (const x of [-3, 3]) B.cyl(0.25, 0.25, 5.5, "brick:#8a3a2a", x, 0, -2.9);
        B.prop.lamp({ kind: "hang", x: 0, y: 5.5, z: -1.6, col: "#e8c87a" }); B.lamp(0, 3.5, 1, "#ffe0b0", 1.1, 14);
      },
      // grey stone London exchange
      lon: (B) => {
        B.set.room({ style: "bank", wall: "plaster:#c8c4b8", floor: "marble", w: 10, d: 7, h: 5.5, windows: [-3.6, 3.6], door: false });
        H.bL = live(B, 2.4, 1.3, 0, 2.6, -3.42, boardPaint("SHELL", SHELLY, INK), { frame: "#3a3a40" });
        B.prop.sign({ x: 0, y: 4.1, z: -3.44, text: "LONDON STOCK EXCHANGE", bg: "#2a2d38", fg: CREAM, w: 3.4, h: 0.46, edge: "#8a8a94" });
        for (const x of [-3, -1.6, 1.6, 3]) B.cyl(0.2, 0.22, 5.5, "#e2ded2", x, 0, -3.1);
        B.prop.lamp({ kind: "hang", x: 0, y: 5.5, z: -1.6, col: "#d8dce4" }); B.lamp(0, 3.5, 1, "#eef2ff", 1.0, 14);
      },
      // airport concourse, two sneaker shops
      air: (B) => {
        B.set.room({ style: "modern", wall: "glass:#9ac8e8:lit", floor: "tiles:#e8e8ec:#c8ccd4", w: 10, d: 7, h: 4.2, windows: [], door: false });
        live(B, 2.2, 1.0, 0, 3.0, -3.42, depPaint, { frame: "#2a2d36" });
        for (const [x, t, bg] of [[-1.5, "DOWNTOWN", "#5a6a7a"], [1.5, "AIRPORT", "#d23a6a"]]) {
          B.prop.sign({ x, y: 2.2, z: -2.4, text: t, bg, fg: CREAM, w: 1.6, h: 0.38, edge: "#2a2d36" });
          B.prop.pedestal({ x, z: -1.6, r: 0.35, h: 0.9, col: "#f4f4f0", trim: bg }); const g = B.grp(x, 0.92, -1.6, 0.4, 1.4); sneaker(B, g, "#e8423a"); }
        H.p60 = B.plate(0.6, 0.28, B.textTex("$60", CREAM, INK, 512, 239), -1.5, 1.6, -1.25, { d: 0.02 }); H.p120 = B.plate(0.7, 0.3, B.textTex("$120", GOLD, INK, 512, 219), 1.5, 1.62, -1.25, { d: 0.02 });
        H.bags = []; for (let i = 0; i < 3; i++) { const g = B.dyn(B.grp(0, 0, 0, 0, 1)); B.box(0.35, 0.5, 0.2, ["#3a4a8a", "#8a2a3a", "#2a6a4a"][i], 0, 0, 0, { in: g }); B.box(0.2, 0.04, 0.04, "#1a1a20", 0, 0.52, 0, { in: g }); H.bags.push(g); }
        B.prop.plant({ x: -3.8, z: -2.8 }); B.prop.plant({ x: 3.8, z: -2.8 }); B.lamp(0, 3.5, 1, "#f4f8ff", 1.2, 14);
      },
      // night hedge-fund office
      fund: (B) => {
        B.set.room({ style: "modern", wall: "concrete:#3a4050", floor: "carpet:#2a2e3a", w: 9, d: 6.5, h: 3.8, windows: [-2.8, 2.8], door: false });
        H.fsign = B.dyn(B.grp(-0.9, 2.75, -3.18, 0, 1)); B.plate(2.6, 0.46, B.textTex("LONG-TERM CAPITAL", NAVY, CREAM, 1024, 181), 0, 0, 0, { in: H.fsign, d: 0.05, edge: "#8a96a8" });
        B.prop.table({ x: 0, z: -1.2, w: 2.2, d: 1.0, h: 0.78, col: "#2a2d36" });
        B.plate(1.0, 0.6, B.textTex("GAP WILL CLOSE", "#1f6a4a", CREAM, 512, 307), 0.15, 0.795, -1.15, { d: 0.005, rx: -Math.PI / 2 });
        H.pile = B.dyn(B.grp(-0.75, 0.79, -1.15, 0, 1)); for (let i = 0; i < 6; i++) B.prop.chips({ x: -0.16 + 0.16 * (i % 3), z: -0.1 + 0.2 * Math.floor(i / 3), s: 1.8, in: H.pile, cols: [GOLD, "#2f5fb5", RED] });
        H.scr = []; for (const x of [-2.2, 2.2]) H.scr.push(B.prop.screen({ x, y: 0.9, z: -2.9, w: 1.4, h: 0.9, stand: true }));
        H.fclk = B.dyn(B.grp(1.55, 2.7, -3.1, 0, 1)); H.fc = B.prop.clock({ x: 0, y: 0, z: 0, r: 0.55, in: H.fclk });
        B.lamp(0, 3, 1.2, "#c8d8ff", 0.9, 12);
      },
    },
    shots: (() => {
      const tTwo0 = W(0, "two"), tPrices = W(0, "prices."),
        t1907 = W(1, "1907,"), tDutch1 = W(1, "Dutch"), tLondon1 = W(1, "London"), tSell = W(1, "selling"), tShells = W(1, "seashells."),
        tSixty = W(2, "sixty"), tShell2 = W(2, "Shell"), tForty = W(2, "forty."),
        tHalf = W(3, "half"), tShells3 = W(3, "Shells."),
        tCal = W(4, "Cal"), tOften = W(4, "often,"), tPencil = W(4, "pencil"), tPension = W(4, "pension."),
        tAms = W(5, "Amsterdam."), tLon = W(5, "London."),
        t1981 = W(6, "1981,"), tThirty = W(6, "thirty"), tMath = W(6, "math."),
        tFifteen = W(7, "Fifteen"), tAbove = W(7, "above"),
        tSame8 = W(8, "Same"), tTwo8 = W(8, "Two"), tHow = W(8, "How?"),
        tSneak = W(9, "sneakers"), tAirport = W(9, "airport."), tSame9 = W(9, "Same"), tDiff = W(9, "different"),
        tEach = W(10, "Each"), tOwn = W(10, "own"),
        tHedge = W(11, "hedge"), tBets = W(11, "bets"), tBillion = W(11, "billion"), tGap11 = W(11, "gap"), tClose = W(11, "close."),
        t1998 = W(12, "1998,"), tWidens = W(12, "widens"), tFund12 = W(12, "fund"), tUnder = W(12, "under."),
        tRight = W(13, "right"), tPrice13 = W(13, "price."), tWrong = W(13, "wrong"), tTime = W(13, "time.");

      // ---- helpers ----
      const twin = (f, o = {}) => { const gk = o.gush ?? -1; H.oil.forEach((g, i) => { g.visible = gk >= 0; if (gk >= 0) { const d = ((gk * 1.6 + i / 14) % 1);
            g.position.set(-1.15 + 0.35 * Math.sin(i * 2.1) * d, 2.6 + 2.2 * d - 1.6 * d * d, -1.3 + 0.3 * Math.cos(i * 1.3) * d); } });
        H.tagL.visible = H.tagR.visible = !!o.tags; if (o.tags) { const sw = o.swing ? 0.25 * Math.sin(f * 0.18) : 0; H.tagL.rotation.z = sw; H.tagR.rotation.z = -sw;
          const k = o.tk ?? 1; H.tagL.scale.setScalar(Math.max(0.01, E.back(E.clamp(k * 2)))); H.tagR.scale.setScalar(Math.max(0.01, E.back(E.clamp(k * 2 - 0.6)))); }
        const tw = o.tow ?? -1; H.towL.visible = H.towR.visible = tw >= 0; if (tw >= 0) { const g = o.gap ?? 0; H.towL.position.x = -0.5 - g; H.towR.position.x = 0.45 + g;
          H.towL.scale.y = Math.max(0.01, E.back(E.clamp(tw * 1.5))); H.towR.scale.y = Math.max(0.01, E.back(E.clamp(tw * 1.5 - 0.3))); }
        H.crack.visible = H.plank.visible = !!o.crack; if (o.crack) { const g = o.gap ?? 0; H.crack.scale.x = 1 + g * 40; const fall = o.fall ?? 0;
          H.plank.position.y = 0.02 - 2.2 * fall * fall; H.plank.rotation.z = 0.9 * fall; } };
      const shop = (o = {}) => { const k = o.split ?? 0; H.b60.position.x = -0.05 - 0.75 * (o.s60 ?? 0); H.b40.position.x = 0.36 + 0.25 * k + 0.4 * (o.s40 ?? 0); H.prof.visible = k < 0.05; };
      const calRoom = (f, o = {}) => { H.crt.draw({ yr: o.yr ?? 1980 }); H.clk.time(o.h ?? 9.2); H.pencil.scale.x = o.stub ?? 1; H.pencil.rotation.y = o.wig ? 0.25 * Math.sin(f * 1.2) : 0; };
      const air = (f, o = {}) => { H.bags.forEach((g, i) => { g.visible = !!o.bags; if (o.bags) { const k = E.clamp((f - (o.t0 ?? 0)) / 50 - i * 0.15); g.position.set(E.lerp(-3.6, 1.0 + 0.3 * i, E.ss(k)), 0, -0.2 + 0.35 * i); } }); };
      const fund = (f, o = {}) => { const p = o.push ?? 1; H.pile.position.x = E.lerp(-0.75, 0.15, E.ss(p)); H.pile.visible = !o.noPile;
        H.scr.forEach((s) => s.draw({ curve: o.red ? (x) => 0.75 - 0.6 * x + 0.05 * Math.sin(x * 30) : (x) => 0.3 + 0.4 * x + 0.04 * Math.sin(x * 25), label: o.red ? "GAP ↑" : "GAP", ck: o.red ? "r" : "g", line: o.red ? "#ff5a5a" : "#4fd18b" }));
        H.fc.time(o.h ?? (11.0 + (o.spin ?? 0)));
        if (o.tilt) H.fsign.rotation.z = o.tilt; };
      const lightFund = (k) => K.mixLight(K.light("night"), K.light("danger"), k);

      return [
        // 0 · frame 0: a gusher erupts from the left derrick on the teal oil stage, camera rises; you stand between the twin derricks
        { set: "twin", f: 0, light: K.backdrop(TEAL), steady: true, cam: CAM.fit([-0.4, 2.0, -0.8], { w: 3.6, a0: -26, a1: -8, e0: 2, e1: 12, push: 0.12 }),
          act: (S, u, f) => { twin(f, { gush: f / 70 }); S.actor("you", { x: 0, z: -0.2, expr: f > 30 ? "grin" : "shock", prop: "hold", look: -0.4 });
            S.pop("burst", 2, 18, { x: -1.15, y: 2.7, z: -1.1, w: 0.9, h: 0.9 }); S.kick(3, 0.08); } },
        // 1 · at two prices: wide, two identical derricks, price tags pop over each
        { set: "twin", word: [0, "two"], lead: 4, light: K.backdrop(TEAL), cam: CAM.fit([0, 1.8, -0.8], { w: 4.2, a0: 4, a1: -2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { twin(f, { gush: f / 70, tags: true, tk: E.prog(f, tTwo0 - 2, tPrices + 10) }); S.actor("you", { x: 0, z: -0.2, expr: "shock", prop: "shrug", look: 0 }); S.pop("question", tPrices + 4, 24, { x: 0.4, y: 2.2, z: 0, w: 0.3, h: 0.4 }); } },
        // 2 · In 1907: whip into the London seashell shop, wide
        { set: "shop", word: [1, "In"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([-0.3, 1.8, -1.6], { w: 4.2, a0: -14, a1: -6, elev: 6, push: 0.08 }),
          act: (S, u, f) => { shop(); S.actor("lon", { x: 0.6, z: -1.9, expr: "smile", look: 0.2 });
            S.pop("label", t1907 + 2, 60, { x: -0.3, y: 3.0, z: -1.2, w: 1.6, h: 0.38, text: "1907 · LONDON", bg: GOLD, col: INK, hold: true }); } },
        // 3 · a Dutch oil company joins: the Dutchman strolls in, ROYAL DUTCH name card
        { set: "shop", word: [1, "Dutch"], lead: 4, light: "interior", cam: CAM.fit([-0.6, 1.4, -0.9], { w: 2.6, a0: -18, a1: -10, elev: 5, push: 0.1 }),
          act: (S, u, f) => { shop(); const k = E.ss(E.prog(f, S.a, S.a + 40)); S.actor("dut", { x: E.lerp(-2.2, -0.9, k), z: -0.6, mode: k < 1 ? "stroll" : "stand", phase: f * 0.05, expr: "grin", look: 0.4 });
            S.actor("lon", { x: 0.6, z: -1.9, expr: "smile", look: -0.4 }); S.pop("label", tDutch1 + 4, 50, { x: -0.9, y: 2.35, z: -0.4, w: 1.4, h: 0.34, text: "ROYAL DUTCH", bg: ORANGE, col: CREAM, hold: true }); } },
        // 4 · a London firm: the Londoner behind the counter, SHELL card, "Seashells, sir?"
        { set: "shop", word: [1, "London"], lead: 3, light: "interior", cam: CAM.fit([0.5, 1.55, -1.6], { w: 2.2, a0: 12, a1: 6, elev: 5, push: 0.1 }),
          act: (S, u, f) => { shop(); S.actor("lon", { x: 0.6, z: -1.9, expr: "grin", prop: "hold", look: -0.2 });
            S.pop("label", tLondon1 + 6, 40, { x: 0.6, y: 2.45, z: -1.5, w: 1.0, h: 0.34, text: "SHELL", bg: SHELLY, col: INK, hold: true });
            S.say("Seashells, sir?", tLondon1 + 12, 50, { x: -0.25, y: 2.25, z: -1.3, w: 1.2, h: 0.42, tail: "right" }); } },
        // 5 · that began by selling seashells: insert on the shell shelves, three shells hop
        { set: "shop", word: [1, "selling"], lead: 3, light: "interior", steady: true, coc: 11, cam: CAM.fit([-0.45, 2.1, -1.7], { w: 1.8, a0: 6, a1: 0, elev: 3, push: 0.1 }),
          act: (S, u, f) => { shop(); H.shells.forEach((s, i) => { const k = E.prog(f, tShells + i * 4, tShells + i * 4 + 12); s.position.y = 2.45 + 0.25 * Math.sin(Math.PI * k); });
            S.pop("sparks", tShells, 18, { x: -0.45, y: 2.55, z: -2.3, w: 1.2, h: 0.6 }); } },
        // 6 · Royal Dutch gets sixty percent of the profits: the gold PROFITS bar splits, 60% slides to the Dutchman
        { set: "shop", word: [2, "Royal"], trans: "dissolve", light: "interior", cam: CAM.fit([-0.1, 1.45, -0.8], { w: 2.9, a0: -6, a1: 0, elev: 9, push: 0.08 }),
          act: (S, u, f) => { const sp = E.ss(E.prog(f, S.a + 4, tSixty)); shop({ split: sp, s60: E.back(E.prog(f, tSixty, tSixty + 14)) });
            S.actor("dut", { x: -0.95, z: -0.55, expr: f > tSixty ? "laugh" : "grin", look: 0.3, prop: f > tSixty ? "fists" : undefined }); S.actor("lon", { x: 0.6, z: -1.9, expr: "smile", look: -0.3 });
            S.pop("coin", tSixty + 6, 20, { x: -0.6, y: 1.6, z: -0.8, w: 0.25, h: 0.25, rise: 0.4 }); } },
        // 7 · Shell gets forty: the 40% bar slides to the Londoner, he grins
        { set: "shop", word: [2, "Shell"], lead: 2, light: "interior", cam: CAM.fit([0.45, 1.45, -1.3], { w: 2.2, a0: 10, a1: 5, elev: 9, push: 0.1 }),
          act: (S, u, f) => { shop({ split: 1, s60: 1, s40: E.back(E.prog(f, tForty - 4, tForty + 10)) }); S.actor("lon", { x: 0.6, z: -1.9, expr: f > tForty ? "laugh" : "smile", look: 0, prop: "up" });
            S.pop("label", tForty, 30, { x: 0.75, y: 2.4, z: -1.3, w: 0.7, h: 0.32, text: "40%", bg: SHELLY, col: INK, hold: true }); } },
        // 8 · So Royal Dutch should always cost one and a half Shells: dissolve to the oil stage, the 1.5 and 1 towers rise
        { set: "twin", word: [3, "So"], trans: "dissolve", light: K.backdrop(TEAL), cam: CAM.fit([0, 1.1, -0.3], { w: 2.8, a0: -6, a1: 2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { twin(f, { tow: E.prog(f, S.a, tHalf + 4) }); S.pop("label", tHalf, 40, { x: 0, y: 2.25, z: 0, w: 0.8, h: 0.36, text: "× 1.5", bg: GOLD, col: INK, hold: true }); } },
        // 9 · Cal the clerk checks it: whip to Cal's office, Cal at the desk with the ratio screen
        { set: "cal", word: [4, "Cal"], trans: "whip", dir: -1, light: "interior", cam: CAM.fit([0.05, 1.35, -1.6], { w: 2.6, a0: -10, a1: -4, elev: 7, push: 0.08 }),
          act: (S, u, f) => { calRoom(f, { wig: true }); S.actor("cal", { x: -0.25, z: -2.05, mode: "sit", expr: "smile", look: 0.3 });
            S.pop("label", tCal + 2, 40, { x: -0.25, y: 2.15, z: -1.4, w: 1.4, h: 0.34, text: "CAL THE CLERK", bg: "#2f8a4a", col: CREAM, hold: true }); } },
        // 10 · so often: insert, the pencil scribbling, ticks pop one after another
        { set: "cal", word: [4, "so"], lead: 2, light: "interior", steady: true, coc: 11, cam: CAM.fit([-0.4, 0.95, -1.2], { w: 1.1, a0: -4, a1: 2, elev: 30, push: 0.08 }),
          act: (S, u, f) => { calRoom(f, { wig: true, stub: E.lerp(1, 0.45, E.prog(f, S.a, tPension)) }); H.pencil.position.x = -0.35 + 0.06 * Math.sin(f * 1.4);
            for (let i = 0; i < 4; i++) S.pop("word", S.a + 2 + i * 6, 8, { x: -0.55 + 0.12 * i, y: 1.05, z: -1.1, w: 0.25, h: 0.15, text: "1.5 ✓", col: GREEN }); } },
        // 11 · his pencil needs a pension: the stub retires into the jar, PENSION label, Cal laughs
        { set: "cal", word: [4, "needs"], lead: 3, light: "interior", cam: CAM.fit([-0.35, 1.2, -1.5], { w: 2.0, a0: -12, a1: -6, elev: 8, push: 0.1 }),
          act: (S, u, f) => { calRoom(f, { stub: 0.35 }); S.actor("cal", { x: -0.25, z: -2.05, mode: "sit", expr: f > tPension ? "laugh" : "grin", look: -0.3 });
            S.pop("label", tPension - 2, 40, { x: -0.85, y: 0.9, z: -0.95, w: 0.6, h: 0.2, text: "PENSION", bg: GOLD, col: INK, hold: true }); S.pop("heart", tPension + 6, 20, { x: -0.7, y: 1.0, z: -1.0, w: 0.2, h: 0.2 }); } },
        // 12 · Royal Dutch trades in Amsterdam: whip to the brick exchange, traders under the orange board
        { set: "ams", word: [5, "Royal"], trans: "whip", dir: 1, light: "interior", cam: CAM.fit([0, 2.1, -1.8], { w: 4.2, a0: -10, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.bA.draw({ p: "ƒ 150", up: true }); [-1.2, 0, 1.2].forEach((x, i) => S.actor("nl", { key: "n" + i, x, z: -1.2 + 0.3 * (i % 2), expr: i === 1 ? "grin" : "smile", prop: i === 1 ? "point" : "up", look: 0.2 * (1 - i) }));
            S.pop("label", tAms - 2, 30, { x: 0, y: 3.85, z: -1.6, w: 1.5, h: 0.34, text: "AMSTERDAM", bg: ORANGE, col: CREAM, hold: true }); } },
        // 13 · Shell, in London: whip to the grey stone exchange, bowler-hatted traders under the yellow board
        { set: "lon", word: [5, "Shell,"], trans: "whip", dir: -1, light: "cold", cam: CAM.fit([0, 2.1, -1.8], { w: 4.2, a0: 10, a1: 4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.bL.draw({ p: "£ 100" }); [-1.2, 0, 1.2].forEach((x, i) => S.actor("uk", { key: "u" + i, x, z: -1.2 + 0.3 * (i % 2), expr: i === 1 ? "stern" : "neutral", prop: i === 1 ? "paper" : undefined, look: 0.2 * (1 - i) }));
            S.pop("label", tLon - 2, 30, { x: 0, y: 3.85, z: -1.6, w: 1.3, h: 0.34, text: "LONDON", bg: SHELLY, col: INK, hold: true }); } },
        // 14 · In 1981: flash (time jump) to Cal's office, the screen line sags under the 1.5 line
        { set: "cal", word: [6, "In"], trans: "flash", light: "office", cam: CAM.fit([0.15, 1.3, -1.6], { w: 2.4, a0: 8, a1: 2, elev: 6, push: 0.08 }),
          act: (S, u, f) => { calRoom(f, { yr: E.lerp(1980, 1981, E.prog(f, S.a, tThirty)), h: 14.5 }); S.actor("cal", { x: -0.25, z: -2.05, mode: "sit", expr: "nervous", look: 0.5 });
            S.pop("label", t1981, 40, { x: -0.4, y: 2.1, z: -1.4, w: 0.8, h: 0.34, text: "1981", bg: GOLD, col: INK, hold: true }); } },
        // 15 · thirty percent below the math: push into the CRT, −30% stamps on, a thump
        { set: "cal", word: [6, "thirty"], lead: 3, light: "office", steady: true, coc: 11, cam: CAM.fit([0.7, 1.08, -1.25], { w: 0.75, a0: 4, a1: 0, elev: 2, push: 0.12 }),
          act: (S, u, f) => { calRoom(f, { yr: 1981 }); S.kick(tThirty + 3, 0.07);
            S.pop("label", tThirty + 2, 50, { x: 0.7, y: 1.0, z: -1.15, w: 0.38, h: 0.13, text: "−30%", bg: RED, col: CREAM, hold: true }); S.pop("arrow", tMath, 20, { x: 0.93, y: 1.12, z: -1.12, w: 0.1, h: 0.14, dir: "down" }); } },
        // 16 · Fifteen years later, it's above it: the line climbs past the gold line to 1996, Cal dazed — "Now it's above?!"
        { set: "cal", word: [7, "Fifteen"], lead: 2, light: "office", cam: CAM.fit([0.2, 1.35, -1.6], { w: 2.0, a0: -6, a1: 2, elev: 7, push: 0.1 }),
          act: (S, u, f) => { calRoom(f, { yr: E.lerp(1981, 1996, E.ss(E.prog(f, S.a, tAbove + 6))), h: 16.8 }); S.actor("cal", { x: -0.25, z: -2.05, mode: "sit", expr: f > tAbove ? "dazed" : "shock", look: 0.5 });
            S.say("Now it's above?!", tAbove - 2, 34, { x: -0.85, y: 1.95, z: -1.6, w: 1.1, h: 0.4, tail: "right" }); } },
        // 17 · Same profits. Two price tags. How?: dissolve to the oil stage under storm light, tags swing, you shrug
        { set: "twin", word: [8, "Same"], trans: "dissolve", light: K.light("storm", { sat: 0.9 }), cam: CAM.fit([0, 1.75, -0.6], { w: 3.8, a0: -4, a1: 4, elev: 5, push: 0.08 }),
          act: (S, u, f) => { twin(f, { tags: true, swing: true }); S.actor("you", { x: 0, z: -0.1, expr: "nervous", prop: "shrug", look: 0 });
            S.pop("question", tHow - 2, 30, { x: -0.45, y: 2.35, z: 0, w: 0.35, h: 0.45 }); S.pop("question", tHow + 3, 26, { x: 0.45, y: 2.45, z: 0, w: 0.4, h: 0.5 }); } },
        // 18 · You see, sneakers cost more at the airport: whip to the concourse, you gape at the $120 tag
        { set: "air", word: [9, "You"], trans: "whip", dir: 1, light: "day", cam: CAM.fit([0.1, 1.45, -1.0], { w: 3.6, a0: -8, a1: -2, elev: 5, push: 0.1 }),
          act: (S, u, f) => { air(f); S.actor("you", { x: 0.8, z: -0.5, expr: f > tAirport ? "shock" : "neutral", look: 0.5 });
            S.pop("exclaim", tAirport + 2, 20, { x: 1.1, y: 2.0, z: -0.4, w: 0.25, h: 0.4 }); S.pop("ring", tAirport, 14, { x: 1.5, y: 1.62, z: -1.1, w: 0.6, h: 0.6 }); } },
        // 19 · Same shoes, different crowd: wide, travellers with suitcases pour toward the airport shop
        { set: "air", word: [9, "Same"], lead: 2, light: "day", cam: CAM.fit([0.2, 1.5, -0.8], { w: 4.4, a0: 10, a1: 4, elev: 8, push: 0.06 }),
          act: (S, u, f) => { air(f, { bags: true, t0: S.a });
            ["tv", "tw", "tv"].forEach((c, i) => { const k = E.clamp((f - S.a) / 50 - i * 0.15); S.actor(c, { key: "t" + i, x: E.lerp(-3.4, 0.7 + 0.3 * i, E.ss(k)) - 0.3, z: -0.2 + 0.35 * i, mode: k < 1 ? "stroll" : "stand", phase: f * 0.06, expr: "grin", look: 0.4 }); });
            S.pop("label", tDiff, 30, { x: 0.2, y: 2.75, z: -0.6, w: 1.8, h: 0.36, text: "DIFFERENT CROWD", bg: "#d23a6a", col: CREAM, hold: true }); } },
        // 20 · Each share is priced by its own crowd: push through into the oil stage, an orange crowd and a bowler crowd shout two prices
        { set: "twin", word: [10, "Each"], trans: "zoom", light: K.backdrop(TEAL), cam: CAM.fit([0, 1.6, -0.4], { w: 4.0, a0: 6, a1: 0, elev: 6, push: 0.08 }),
          act: (S, u, f) => { twin(f, { tags: true });
            [-1.6, -0.8].forEach((x, i) => S.actor("nl", { key: "a" + i, x, z: -0.2 + 0.2 * i, expr: "laugh", prop: "up", look: 0.3 })); [0.8, 1.6].forEach((x, i) => S.actor("uk", { key: "b" + i, x, z: -0.2 + 0.2 * i, expr: "stern", prop: "fists", look: -0.3 }));
            S.pop("bubble", tEach + 6, 40, { x: -1.2, y: 2.4, z: 0, w: 0.8, h: 0.5, text: "ƒ 150!" }); S.pop("bubble", tOwn - 2, 30, { x: 1.2, y: 2.4, z: 0, w: 0.8, h: 0.5, text: "£ 100!" }); } },
        // 21 · Then the hedge fund Long-Term Capital: whip to the night fund office, sign and trader
        { set: "fund", word: [11, "Then"], trans: "whip", dir: -1, light: "night", cam: CAM.fit([-0.5, 1.75, -1.8], { w: 3.6, a0: -12, a1: -6, elev: 6, push: 0.08 }),
          act: (S, u, f) => { fund(f, { push: 0 }); S.actor("tr", { x: -0.3, z: -2.0, expr: "grin", look: 0.2 }); S.pop("label", tHedge, 40, { x: 0.6, y: 2.25, z: -1.6, w: 1.2, h: 0.32, text: "HEDGE FUND", bg: GOLD, col: INK, hold: true }); } },
        // 22 · bets two point three billion dollars: insert, the chip pile shoves onto GAP WILL CLOSE, $2.3 BILLION
        { set: "fund", word: [11, "bets"], lead: 3, light: "night", steady: true, coc: 10, cam: CAM.fit([-0.2, 1.0, -0.9], { w: 1.8, a0: -6, a1: 2, elev: 22, push: 0.1 }),
          act: (S, u, f) => { fund(f, { push: E.ss(E.prog(f, tBets, tBillion + 6)) }); S.kick(tBillion + 6, 0.06);
            S.pop("label", tBillion - 2, 50, { x: 0.15, y: 1.5, z: -0.9, w: 1.3, h: 0.34, text: "$2.3 BILLION", bg: GREEN, col: CREAM, hold: true }); S.pop("coin", tBillion + 4, 18, { x: 0.3, y: 1.2, z: -0.9, w: 0.2, h: 0.2, rise: 0.4 }); } },
        // 23 · the gap will close: the trader grins and points — "It has to close!"
        { set: "fund", word: [11, "gap"], lead: 3, light: "night", cam: CAM.fit([-0.1, 1.5, -1.7], { w: 2.2, a0: 8, a1: 3, elev: 6, push: 0.1 }),
          act: (S, u, f) => { fund(f); S.actor("tr", { x: -0.3, z: -2.0, expr: "laugh", prop: "point", look: 0.4 }); S.say("It has to close!", tGap11 - 4, 40, { x: 0.5, y: 2.35, z: -1.8, w: 1.2, h: 0.42, tail: "left" }); } },
        // 24 · In 1998, the gap widens instead: dissolve to the oil stage in danger light, the towers drift apart, the crack opens, the chip plank drops
        { set: "twin", word: [12, "In"], trans: "dissolve", light: "danger", cam: CAM.fit([0, 0.9, 0.0], { w: 3.0, a0: -8, a1: 0, elev: 20, push: 0.08 }),
          act: (S, u, f) => { const g = 0.55 * E.ss(E.prog(f, S.a + 6, tWidens + 18)); twin(f, { tow: 1, gap: g, crack: true, fall: E.easeIn(E.prog(f, tWidens + 6, tWidens + 26)) });
            S.pop("label", t1998, 36, { x: 0, y: 2.25, z: 0.2, w: 0.8, h: 0.34, text: "1998", bg: RED, col: CREAM, hold: true }); S.kick(tWidens + 8, 0.08); S.pop("arrow", tWidens + 2, 26, { x: 0, y: 1.6, z: 0.3, w: 0.25, h: 0.3, dir: "up" }); } },
        // 25 · The fund goes under: smash back to the office, red screens, the sign drops crooked, the trader falls
        { set: "fund", word: [12, "The"], lead: 2, trans: "smash", light: (u) => lightFund(Math.min(1, u * 2)), cam: CAM.fit([-0.4, 1.4, -1.6], { w: 3.0, a0: 6, a1: 0, elev: 8, push: 0.08 }),
          act: (S, u, f) => { fund(f, { red: true, noPile: true, tilt: -0.35 * E.back(E.prog(f, tFund12, tFund12 + 12)) });
            S.actor("tr", { x: -0.3, z: -1.9, mode: f > tUnder - 4 ? "fall" : "stand", expr: "shock", look: 0 }); S.pop("impact", tUnder, 22, { x: -0.3, y: 1.0, z: -1.4, w: 1.1, h: 0.6, text: "THUD!" }); S.kick(tUnder + 2, 0.12); } },
        // 26 · It was right about the price: dim office, the trader sits up, a green PRICE ✓ over the 1.5
        { set: "fund", word: [13, "It"], lead: 2, light: K.light("night", { sat: 0.8 }), cam: CAM.fit([-0.4, 1.3, -1.6], { w: 2.0, a0: -8, a1: -3, elev: 6, push: 0.1 }),
          act: (S, u, f) => { fund(f, { red: true, noPile: true, tilt: -0.35 }); S.actor("tr", { x: -0.3, z: -1.9, expr: "dazed", prop: "up", look: 0.2 });
            S.pop("label", tRight, 40, { x: 0.35, y: 2.2, z: -1.6, w: 1.1, h: 0.34, text: "PRICE ✓", bg: GREEN, col: CREAM, hold: true }); } },
        // 27 · Just wrong about the time: the giant wall clock spins, TIME ✗, and on "time." it crashes onto the table
        { set: "fund", word: [13, "Just"], lead: 2, light: K.light("night", { sat: 0.8 }), cam: CAM.fit([0.7, 1.6, -1.8], { w: 2.6, a0: 10, a1: 4, elev: 5, push: 0.08 }),
          act: (S, u, f) => { const k = E.easeIn(E.prog(f, tTime - 6, tTime + 2)); fund(f, { red: true, noPile: true, tilt: -0.35, spin: (f - S.a) * 0.4 });
            H.fclk.position.set(E.lerp(1.55, 0.5, k), E.lerp(2.7, 0.9, k), E.lerp(-3.1, -1.4, k)); H.fclk.rotation.x = -1.3 * k;
            S.actor("tr", { x: -0.3, z: -1.9, expr: f >= tTime ? "shock" : "nervous", look: 0.6 });
            S.pop("label", tWrong, 30, { x: 1.1, y: 2.4, z: -1.9, w: 0.9, h: 0.32, text: "TIME ✗", bg: RED, col: CREAM, hold: true });
            S.kick(tTime + 2, 0.18); S.pop("impact", tTime + 2, 26, { x: 0.5, y: 1.3, z: -1.2, w: 1.2, h: 0.7, text: "BONG!" }); S.pop("stars", tTime + 4, 20, { x: 0.5, y: 1.1, z: -1.2, w: 1.0, h: 0.6 }); } },
        // 28 · Follow…: calm, Cal's office, Cal stands by the desk smiling and points up at the card, framed low
        { set: "cal", word: [14, "Follow"], lead: 2, steady: true, light: "interior", cam: CAM.fit([0.0, 1.65, -0.6], { w: 2.6, a0: 6, a1: 4, elev: 2, push: 0.03 }),
          act: (S, u, f) => { calRoom(f, { yr: 1996, h: 17.5 }); S.actor("cal", { x: -0.1, z: -0.3, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
