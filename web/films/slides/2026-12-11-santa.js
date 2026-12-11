// Slideshow "santa skipped wall street 3 years running. so is it a myth?" — myth vs. data (Santa Claus rally).
// One set: a snowy Victorian street at night (outdoors for the first time in the series): lamp posts, a decorated
// pine, a bench, and a street-corner quote board on a stand. One investor in a red scarf-coat and beanie.
// One shot per slide (beat i); the board shows each slide's data, the character reacts.
export default (K, T) => {
  const { CAM, E } = K; const H = {};
  // board curves (x 0..1 -> y 0..1)
  const flatUp = (x) => 0.45 + 0.04 * Math.sin(x * 30) + (x > 0.6 ? (x - 0.6) * 0.6 : 0);
  const rally = (x) => 0.3 + 0.45 * E.ss(x) + 0.03 * Math.sin(x * 26);
  const bear = (x) => 0.82 - 0.6 * E.ss(Math.min(1, x * 1.25)) + 0.03 * Math.sin(x * 30);
  const dip = (x) => 0.55 - 0.08 * E.ss(Math.min(1, x * 2)) + 0.03 * Math.sin(x * 34);
  const climb = (x) => 0.2 + 0.68 * x + 0.04 * Math.sin(x * 22);
  return {
    cast: {
      ivy: { jacket: "#b8323a", pants: "#2f3448", boots: "#3a2418", hat: "beanie", cap: "#2f6b4a", pom: "#f4f0e6", hair: "#5a3a24", skin: "#f1c7a0" },
    },
    sets: {
      street: (B) => {
        B.set.street({ style: "victorian", ground: "snow", lit: true, seed: 12, length: 60, road: 8 });
        // the street-corner quote board (lower half of the frame)
        H.board = B.prop.screen({ x: -0.72, z: -1.9, w: 1.15, h: 0.8, y0: 0.62, label: "", stand: true, frame: "#3a2a1e" });
        // decorated pine behind, lamp posts, bench
        B.prop.tree({ x: -2.6, z: -4.2, kind: "pine" });
        for (const [x, y, z, c] of [[-2.9, 1.4, -3.4, "#ffd36a"], [-2.2, 1.9, -3.7, "#e8504a"], [-2.7, 2.5, -3.9, "#6ac2ff"], [-2.35, 1.2, -3.3, "#e8504a"], [-2.5, 3.1, -4.1, "#ffd36a"]])
          B.ball(0.11, c, x, y, z);
        B.cone(0.22, 0.3, "#ffd36a", -2.6, 3.8, -4.2);
        B.prop.lampPost({ x: 2.1, z: -2.6 });
        B.prop.lampPost({ x: -3.6, z: 1.0 });
        B.prop.bench({ x: 1.7, z: -3.4 });
        B.lamp(0.8, 2.6, 0.6, "#ffe2b0", 3.2);
      },
    },
    shots: [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const spec = [
        { expr: "shock", prop: "fists", curve: dip, label: "DEC", down: true, fx: "question", light: "night" },
        { expr: "grin", prop: "point", curve: flatUp, label: "7 DAYS", down: false, fx: "stars", light: "night" },
        { expr: "smile", prop: "up", curve: rally, label: "+1.3%", down: false, fx: "arrow", light: "night" },
        { expr: "nervous", prop: "chin", curve: bear, label: "2000 · 2008", down: true, fx: "sweat", light: "night" },
        { expr: "dazed", prop: "shrug", curve: dip, label: "2024 · 2025", down: true, fx: "question", light: "night" },
        { expr: "laugh", prop: "fists", curve: climb, label: "+23% · +16%", down: false, fx: "confetti", light: "night" },
        { expr: "grin", prop: "shrug", curve: climb, label: "?", down: false, fx: "question", light: "night" },
      ][i];
      return {
        set: "street", beat: i, steady: true, light: spec.light,
        cam: CAM.fit([-0.1, 0.95, -1.3], { w: 2.6, a0: -5 + i * 1.6, a1: -5 + i * 1.6, elev: 6, dy: 1.0 }),
        act: (S, u, f) => {
          S.snow(0.6);
          H.board.draw({ curve: spec.curve, t: 1, label: spec.label, down: spec.down, ck: i });
          S.actor("ivy", { x: 0.36, z: -0.9, expr: spec.expr, prop: spec.prop, look: -0.55 });
          if (spec.fx === "arrow") S.fx("arrow", { x: -0.3, y: 1.85, z: -1.6, w: 0.45, h: 0.45, dir: "up" });
          else if (spec.fx === "confetti") S.fx("confetti", { x: 0.1, y: 1.8, z: -1.0, w: 1.6, h: 0.8 });
          else S.fx(spec.fx, { x: 0.6, y: 1.82, z: -0.8, w: 0.4, h: 0.45 });
        },
      };
    }),
  };
};
