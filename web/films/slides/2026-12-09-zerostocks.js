// Slideshow "4 giant stocks, shareholders got $0" (GM, WorldCom, Lehman, Enron) — one shot per slide,
// one set (a 2000s trading office: a wall screen drawing each stock's rise and fall, a desk, an hourglass
// running out as the collapses get faster), one shareholder in a suit.
export default (K, T) => {
  const { CAM, E } = K; const H = {};
  // price path: climbs to a record high at xp, then slides to almost nothing by the right edge
  const rise = (xp, fast) => (x) => { if (x < xp) return 0.25 + 0.6 * E.ss(x / xp) + 0.02 * Math.sin(x * 50);
    const k = Math.min(1, (x - xp) / (fast * (1 - xp))); return E.lerp(0.85, 0.04, E.ss(k)); };
  return {
    cast: {
      dana: { jacket: "#2f4f7a", pants: "#2b2f3a", boots: "#1e1a18", hat: "hair", hair: "#5a3a22", skin: "#e9bf98", buttons: true },
    },
    sets: {
      office: (B) => {
        B.set.room({ style: "office", wall: "panel:#3d4654", floor: "carpet:#5b6470", w: 8, d: 6, h: 3.4, windows: [2.7], door: false });
        H.tv = B.prop.screen({ x: -0.4, z: -2.9, w: 1.9, h: 1.15, y0: 0.6, label: "", stand: false, frame: "#15171c", bg: "#101a24", line: "#e8574a" });
        H.desk = B.prop.desk({ x: 0.15, z: -1.6, col: "#4a3a2e" });
        H.glass = B.prop.hourglass({ x: 1.05, y: 0.78, z: -1.55, size: 0.32 });
        B.prop.plant({ x: -3.0, z: -2.3 }); B.prop.lamp({ x: 2.4, z: -2.3, kind: "floor", intensity: 3 });
        B.prop.rug({ x: 0.2, z: -0.5, w: 3.2, d: 2.2, col: "#3e5a4c" });
      },
    },
    shots: [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const spec = [
        { expr: "shock", prop: "fists", xp: 0.55, fast: 0.35, label: "$0", sand: 0.5, fx: "exclaim" },   // hook
        { expr: "nervous", prop: "chin", xp: 0.3, fast: 1.0, label: "GM", sand: 0.95, fx: "sweat" },    // 9 years
        { expr: "pained", prop: "hold", xp: 0.4, fast: 0.75, label: "WCOM", sand: 0.7, fx: "sweat" },   // 3 years
        { expr: "shock", prop: "shrug", xp: 0.5, fast: 0.45, label: "LEH", sand: 0.4, fx: "exclaim" },  // 19 months
        { expr: "dazed", prop: "chin", xp: 0.55, fast: 0.3, label: "ENE", sand: 0.12, fx: "zz" },       // 15 months
        { expr: "dazed", prop: "paper", xp: 0.5, fast: 0.4, label: "$0", sand: 0.0, fx: "paper" },      // all got nothing
        { expr: "smile", prop: "shrug", xp: 0.5, fast: 0.4, label: "?", sand: 0.5, fx: "question" },    // question
      ][i];
      return {
        set: "office", beat: i, light: i >= 4 && i <= 5 ? "lamp" : "interior", steady: true,
        cam: CAM.fit([0.2, 0.95, -1.5], { w: 2.9, a0: -5 + i * 0.6, a1: -5 + i * 0.6, elev: 7, dy: 0.7 }),
        act: (S, u, f) => {
          H.tv.draw({ curve: rise(spec.xp, spec.fast), t: 1, label: spec.label, down: true, ck: i });
          H.glass.level(spec.sand);
          S.actor("dana", { x: 0.62, z: -0.95, mode: "stand", expr: spec.expr, prop: spec.prop, look: -0.5 });
          if (spec.fx === "paper") { S.fx("paper", { x: 1.05, y: 1.2, z: -0.8, w: 0.3, h: 0.3 }); S.fx("paper", { x: 0.2, y: 1.05, z: -0.8, w: 0.28, h: 0.28 }); }
          else S.fx(spec.fx, { x: 0.95, y: 1.9, z: -0.8, w: 0.4, h: 0.45 });
        },
      };
    }),
  };
};
