// Slideshow "1935: she paid $180 for 3 shares. she never sold" — Grace Groner (1909–2010), step story.
// One set: her small one-bedroom cottage parlour (rose wallpaper, lace-curtain window, a framed "3 SHARES" certificate on
// the wall, a little desk with a typewriter, a coat on a hook), one woman in a teal dress who ages across the slides.
// One shot per slide (beat i).
export default (K, T) => {
  const { CAM } = K; const H = {};
  const base = { jacket: "#2f7a7a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", dress: "#2f7a7a" };
  return {
    cast: {
      grace: { ...base, skin: "#f3cba6", hair: "#5a3a24" },
      graceGrey: { ...base, skin: "#efc4a0", hair: "#a8a4a0" },
      graceOld: { ...base, skin: "#ebc09c", hair: "#f2f0ec" },
    },
    sets: {
      cottage: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#b8707a", floor: "floor:#8a5e3c", w: 8, d: 6, h: 3.2, windows: [2.3], door: false });
        // framed certificate on the back wall (low enough to sit below the text band)
        B.box(0.84, 0.6, 0.04, "#6a4630", -0.35, 0.95, -2.96);
        H.cert = B.prop.poster({ x: -0.35, y: 1.01, z: -2.93, w: 0.72, h: 0.48, text: "1935", bg: "#f4ead0", fg: "#2f5a3a" });
        // desk with a typewriter
        B.prop.desk({ x: 1.35, z: -2.2, col: "#6a4630" });
        B.box(0.5, 0.16, 0.36, "#2a2a2e", 1.35, 0.78, -2.2);
        B.box(0.44, 0.2, 0.02, "#f2ede0", 1.35, 0.98, -2.33);
        // coat on a hook (patched rummage-sale coat)
        B.box(0.06, 0.06, 0.2, "#5a3a24", -3.1, 1.9, -2.88);
        B.box(0.55, 0.9, 0.12, "#7a6a4a", -3.1, 1.05, -2.85);
        B.box(0.16, 0.16, 0.02, "#b8643a", -3.0, 0.95, -2.78);
        // little round table: certificate, cash, globe appear per slide
        B.prop.roundTable({ x: -0.75, z: -1.2, r: 0.7, col: "#7a4a2c", felt: "#efe4cc" });
        H.paper = B.prop.newspaper({ x: -0.85, y: 0.78, z: -1.2, flat: true, text: "3 SHARES" });
        H.cash = B.prop.cash({ x: -0.55, y: 0.78, z: -1.0, n: 2 });
        H.coins = B.prop.coinStack({ x: -1.0, y: 0.78, z: -1.0, r: 0.09, n: 12 });
        H.globe = B.prop.globe({ x: -0.6, y: 0.78, z: -1.3, s: 0.6 });
        B.prop.rug({ x: 0, z: -0.5, w: 3.4, d: 2.2, col: "#3f6a5a" });
        B.prop.chair({ x: 0.2, z: -1.4, col: "#9a5a3a" });
        B.prop.plant({ x: 3.0, z: -2.5 });
        B.prop.lamp({ x: 2.6, z: -1.4, kind: "floor", intensity: 3 });
      },
    },
    shots: [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const spec = [
        { who: "grace", expr: "grin", prop: "hold", paper: true, coins: 0, cash: false, globe: false, fx: "coin" },
        { who: "grace", expr: "smile", prop: "hold", paper: false, coins: 0, cash: false, globe: false, fx: "sparks" },
        { who: "graceGrey", expr: "smile_closed", prop: "shrug", paper: false, coins: 2, cash: false, globe: false, fx: "puff" },
        { who: "graceGrey", expr: "smile", prop: "point", paper: true, coins: 5, cash: false, globe: false, fx: "stars" },
        { who: "graceOld", expr: "relief_open", prop: "hold", paper: true, coins: 12, cash: true, globe: false, fx: "dollar" },
        { who: "graceOld", expr: "smile", prop: "hold", paper: false, coins: 12, cash: false, globe: true, fx: "heart" },
        { who: "graceOld", expr: "grin", prop: "shrug", paper: true, coins: 12, cash: true, globe: false, fx: "question" },
      ][i];
      return {
        set: "cottage", beat: i, steady: true, light: i >= 4 ? "lamp" : "interior",
        cam: CAM.fit([-0.1, 0.95, -1.1], { w: 3.0, a0: -6 + i * 2, a1: -6 + i * 2, elev: 7, dy: 1.05 }),
        act: (S, u, f) => {
          H.paper.visible = spec.paper;
          H.cash.visible = spec.cash;
          H.globe.visible = spec.globe;
          H.coins.coins.forEach((c, k) => { c.visible = k < spec.coins; });
          S.actor(spec.who, { x: 0.45, z: -0.6, expr: spec.expr, prop: spec.prop, look: -0.5 });
          S.fx(spec.fx, { x: 0.82, y: 1.78, z: -0.45, w: 0.4, h: 0.45 });
        },
      };
    }),
  };
};
