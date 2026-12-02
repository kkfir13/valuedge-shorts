// Slideshow "5 crashes: how long until you got your money back" — one shot per slide, one room, one investor who ages.
export default (K, T) => {
  const { CAM, E } = K; const H = {};
  // price path on the TV: flat at the old high, drop by `d`, crawl back over `r` (0..1 of the chart width)
  const crash = (d, r) => (x) => { const top = 0.82, low = top * (1 - d), xd = 0.16, xb = 0.24;
    if (x < xd) return top - 0.02 * Math.sin(x * 40); if (x < xb) return E.lerp(top, low, E.ss((x - xd) / (xb - xd)));
    const k = Math.min(1, (x - xb) / Math.max(0.05, r)); return E.lerp(low, top + 0.05 * (x > xb + r ? (x - xb - r) * 4 : 0), E.ss(k)); };
  return {
    cast: {
      sam: { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#3a2618", skin: "#f1c7a0" },
      samGrey: { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#9a9aa2", moustache: "#9a9aa2", skin: "#ecc29c" },
      samOld: { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#f2f2f2", moustache: "#f2f2f2", skin: "#e8bd98" },
    },
    sets: {
      den: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#2f5a5a", floor: "floor:#9a6b42", w: 8, d: 6, h: 3.4, windows: [2.6], door: false });
        H.tv = B.prop.screen({ x: -0.35, z: -2.9, w: 1.9, h: 1.2, y0: 0.55, label: "", stand: false, frame: "#1c1e24" });
        B.prop.table({ x: -0.55, z: -2.7, w: 2.3, d: 0.5, h: 0.5, col: "#6a4630" });
        B.prop.rug({ x: 0, z: 0, w: 3.6, d: 2.6, col: "#c0573a" });
        B.prop.chair({ x: 0.6, z: -0.75, ry: 0, col: "#b8643a" });
        B.prop.lamp({ x: 2.3, z: -1.2, kind: "floor", intensity: 4 });
        B.prop.plant({ x: -3.2, z: -2.4 }); B.prop.shelf({ x: 3.2, z: -2.6, w: 1.2, h: 1.8 });
        H.glass = B.prop.hourglass({ x: 0.75, y: 0.5, z: -2.6, size: 0.35 });
      },
    },
    shots: [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const spec = [
        { who: "sam", expr: "shock", prop: "fists", d: 0.5, r: 0.7, label: "?", fx: "exclaim" },
        { who: "sam", expr: "relief", prop: "up", d: 0.34, r: 0.12, label: "2020", fx: "arrow" },
        { who: "sam", expr: "nervous", prop: "chin", d: 0.57, r: 0.4, label: "2008", fx: "sweat" },
        { who: "samGrey", expr: "pained", prop: "shrug", d: 0.78, r: 0.62, label: "2000", fx: "question" },
        { who: "samGrey", expr: "dazed", prop: "chin", d: 0.89, r: 0.72, label: "1929", fx: "zz" },
        { who: "samOld", expr: "dazed", prop: "hold", d: 0.82, r: 0.75, label: "1989", fx: "zz" },
        { who: "samOld", expr: "grin", prop: "shrug", d: 0.5, r: 0.5, label: "", fx: "question" },
      ][i];
      return {
        set: "den", beat: i, light: i >= 4 ? "lamp" : "interior", steady: true,
        cam: CAM.fit([0.1, 0.95, -1.6], { w: 2.8, a0: -6 + i * 2, a1: -6 + i * 2, elev: 7, dy: 0.7 }),
        act: (S, u, f) => {
          H.tv.draw({ curve: crash(spec.d, spec.r), t: 1, label: spec.label, down: i === 0 || i >= 3, ck: i });
          H.glass.level(i < 3 ? 0.8 : 0.15);
          S.actor(spec.who, { x: 0.6, z: -0.7, mode: "sit", expr: spec.expr, prop: spec.prop, look: -0.6 });
          if (spec.fx === "arrow") S.fx("arrow", { x: 0.1, y: 1.45, z: -2.4, w: 0.5, h: 0.5, dir: "up" });
          else S.fx(spec.fx, { x: 1.0, y: 1.75, z: -0.5, w: 0.4, h: 0.45 });
        },
      };
    }),
  };
};
