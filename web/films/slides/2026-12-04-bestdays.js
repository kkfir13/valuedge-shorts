// Slideshow "i'll sit out the scary days" — one round studio stage, three price bars on plinths, one investor in a
// yellow raincoat, a storm cloud that comes and goes. One shot per slide (beat i).
export default (K, T) => {
  const { CAM } = K; const H = {};
  // bar heights in metres for $71,750 / $32,871 / $4,712 (same scale: 71,750 -> 1.45 m)
  const HM = [1.45, 1.45 * 32871 / 71750, 1.45 * 4712 / 71750];
  return {
    cast: {
      rae: { jacket: "#f2c14e", pants: "#2f3a52", boots: "#3a2a20", hat: "beanie", cap: "#d2453c", pom: "#f4efe2", skin: "#f1c7a0" },
    },
    sets: {
      stage: (B) => {
        B.set.stage({ floor: "#e9e2d2", back: "#9fc6d8" });
        B.prop.rug({ x: 0, z: -0.6, w: 4.2, d: 2.4, col: "#2f6f8a" });
        H.bars = []; H.tags = [];
        const cols = ["#4fd18b", "#f2a33a", "#e2453c"], labels = ["$71,750", "$32,871", "$4,712"];
        for (let k = 0; k < 3; k++) {
          const x = -1.3 + k * 0.56;
          B.prop.pedestal({ x, z: -1.2, r: 0.26, h: 0.12, col: "#f4efe2" });
          H.bars.push(B.prop.bars3d({ x, y: 0.12, z: -1.2, vals: [1], h: HM[k], bw: 0.36, cols: [cols[k]] }));
          H.tags.push(B.prop.sign({ x, y: 0.02, z: -0.88, text: labels[k], bg: "#f4efe2", fg: "#241726", w: 0.56, h: 0.17 }));
        }
        H.cloud = B.prop.cloud3d({ x: -0.8, y: 1.95, z: -2.2, s: 0.45, col: "#5a6270", seed: 3 });
        H.bag = B.prop.moneyBag({ x: 0.75, z: -0.85, size: 0.45 });
        B.prop.bench({ x: 0.45, z: -1.6, col: "planks:#8a5a34" });
      },
    },
    shots: [0, 1, 2, 3, 4, 5].map((i) => {
      const spec = [
        { n: 0, expr: "nervous", prop: "chin", cloud: true, fx: "sweat", light: "storm" },
        { n: 1, expr: "grin", prop: "up", cloud: false, fx: "arrow", light: "studio" },
        { n: 2, expr: "shock", prop: "fists", cloud: false, fx: "exclaim", light: "studio" },
        { n: 3, expr: "pained", prop: "shrug", cloud: false, fx: "sweat", light: "studio" },
        { n: 3, expr: "dazed", prop: "chin", cloud: true, fx: "zap", light: "storm" },
        { n: 3, expr: "grin", prop: "shrug", cloud: false, fx: "question", light: "studio" },
      ][i];
      return {
        set: "stage", beat: i, steady: true,
        light: spec.light === "storm" ? K.light("storm") : K.backdrop("#9fc6d8"),
        cam: CAM.fit([-0.5, 0.85, -1.0], { w: 3.3, a0: -5 + i * 1.6, a1: -5 + i * 1.6, elev: 6, dy: 1.15 }),
        act: (S, u, f) => {
          H.bars.forEach((b, k) => { b.visible = k < spec.n; });
          H.tags.forEach((t, k) => { t.visible = k < spec.n; });
          H.cloud.visible = spec.cloud;
          H.bag.visible = i === 0;
          S.actor("rae", { x: 0.22, z: -0.55, expr: spec.expr, prop: spec.prop, look: -0.6 });
          if (spec.fx === "arrow") S.fx("arrow", { x: -1.3, y: 1.85, z: -1.2, w: 0.4, h: 0.4, dir: "up" });
          else if (spec.fx === "zap") S.fx("zap", { x: -0.75, y: 1.5, z: -2.1, w: 0.5, h: 0.5 });
          else S.fx(spec.fx, { x: 0.6, y: 1.6, z: -0.4, w: 0.38, h: 0.42 });
        },
      };
    }),
  };
};
