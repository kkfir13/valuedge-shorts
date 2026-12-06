// Slideshow "1929: one seat on the nyse cost $625,000. 13 years later?" — one marble exchange hall, one velvet
// member's chair on a gold plinth with a price tag that changes, one broker who ages from 1929 to 2006.
// One shot per slide (beat i).
export default (K, T) => {
  const { CAM } = K; const H = {};
  const TAGS = ["$625,000", "$17,000", "$2.65 MILLION", "$4 MILLION", "SHARES"];
  return {
    cast: {
      walt: { jacket: "#2b3550", pants: "#262b3a", boots: "#2a1c14", hat: "bowler", hair: "#3a2618", moustache: "#3a2618", skin: "#f1c7a0" },
      waltGrey: { jacket: "#2b3550", pants: "#262b3a", boots: "#2a1c14", hat: "bowler", hair: "#8e8e96", moustache: "#8e8e96", skin: "#ecc29c" },
      waltOld: { jacket: "#2b3550", pants: "#262b3a", boots: "#2a1c14", hat: "hair", hair: "#f2f2f2", moustache: "#f2f2f2", skin: "#e8bd98" },
    },
    sets: {
      hall: (B) => {
        B.set.room({ style: "bank", w: 8, d: 6, h: 3.6, windows: [], door: false });
        B.prop.rug({ x: -0.3, z: -1.1, w: 3.2, d: 2.0, col: "#7a1f2a" });
        // the member's seat: velvet chair on a gold plinth
        B.prop.pedestal({ x: -0.45, z: -1.35, r: 0.42, h: 0.3, col: "#f4efe2", trim: "#c9a44a" });
        H.chair = B.prop.chair({ x: -0.45, y: 0.3, z: -1.35, ry: 0.25, col: "#a3242f" });
        // brass rope posts either side
        for (const x of [-1.3]) { B.cyl(0.035, 0.035, 0.85, "#c9a44a", x, 0, -0.95); B.ball(0.07, "#c9a44a", x, 0.88, -0.95); }
                // price tags, one visible per slide
        H.tags = TAGS.map((t, k) => B.prop.sign({ x: -0.45, y: 0.62, z: -1.05, text: t, bg: k === 1 ? "#e2453c" : k === 4 ? "#4fd18b" : "#f4efe2",
          fg: k === 1 ? "#ffffff" : "#241726", w: k >= 2 && k <= 3 ? 0.98 : 0.74, h: 0.2 }));
        // floor dressing: ticker posts and lamps at the sides
        B.prop.lamp({ x: 2.4, z: -2.2, kind: "floor", intensity: 4 });
        B.prop.lamp({ x: -2.8, z: -2.2, kind: "floor", intensity: 3 });
        B.prop.plant({ x: -3.2, z: -2.5 });
        H.coins = B.prop.coinStack({ x: 0.2, z: -0.7, r: 0.14, n: 10 });
        H.paper = B.prop.newspaper({ x: 0.35, y: 0.02, z: -0.55, text: "NYSE GOES PUBLIC", flat: true });
      },
    },
    shots: [0, 1, 2, 3, 4, 5].map((i) => {
      const spec = [
        { who: "walt", tag: 0, expr: "grin", prop: "point", light: "interior", fx: "question" },
        { who: "waltGrey", tag: 1, expr: "dazed", prop: "shrug", light: "lamp", fx: "arrow-down" },
        { who: "waltOld", tag: 2, expr: "shock", prop: "fists", light: "interior", fx: "arrow" },
        { who: "waltOld", tag: 3, expr: "laugh", prop: "up", light: "interior", fx: "exclaim" },
        { who: "waltOld", tag: 4, expr: "relief", prop: "hold", light: "interior", fx: "paper" },
        { who: "waltGrey", tag: 1, expr: "grin", prop: "shrug", light: "lamp", fx: "question" },
      ][i];
      return {
        set: "hall", beat: i, light: spec.light, steady: true,
        cam: CAM.fit([0.05, 0.85, -1.15], { w: 2.9, a0: -7 + i * 2, a1: -7 + i * 2, elev: 7, dy: 0.75 }),
        act: (S, u, f) => {
          H.tags.forEach((t, k) => { t.visible = k === spec.tag; });
          H.coins.visible = spec.tag === 3;
          H.paper.visible = false;
          S.actor(spec.who, { x: 0.62, z: -0.95, expr: spec.expr, prop: spec.prop, look: -0.7 });
          if (spec.fx === "arrow") S.fx("arrow", { x: -0.45, y: 1.45, z: -1.35, w: 0.42, h: 0.42, dir: "up" });
          else if (spec.fx === "arrow-down") S.fx("arrow", { x: -0.45, y: 1.45, z: -1.35, w: 0.42, h: 0.42, dir: "down" });
          else if (spec.fx === "paper") S.fx("sparks", { x: -0.45, y: 1.5, z: -1.35, w: 0.45, h: 0.45 });
          else S.fx(spec.fx, { x: 0.25, y: 1.7, z: -0.8, w: 0.36, h: 0.42 });
        },
      };
    }),
  };
};
