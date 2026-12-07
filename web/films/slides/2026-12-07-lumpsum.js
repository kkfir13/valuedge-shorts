// Slideshow "all at once, or bit by bit? 50 years of data picked a side" — lump sum vs cost averaging (Vanguard data).
// One set: a bright tiled kitchen, a low wooden table with two glass jars of coins (a full one = all at once, a slowly
// filling one = bit by bit), a small market screen on a sideboard behind, one woman in a green cardigan.
// One shot per slide (beat i).
export default (K, T) => {
  const { CAM } = K; const H = {};
  const up = (x) => 0.18 + 0.62 * x + 0.05 * Math.sin(x * 23);
  const fall = (x) => 0.82 - 0.6 * Math.min(1, x * 1.25) + 0.04 * Math.sin(x * 19);
  const flat = (x) => 0.5 + 0.06 * Math.sin(x * 17);
  return {
    cast: {
      mira: { jacket: "#3f8a5a", pants: "#2f3a52", boots: "#4a3426", hat: "hair", hair: "#5a2e1c", skin: "#f1c7a0", buttons: true },
    },
    sets: {
      kitchen: (B) => {
        B.set.room({ style: "kitchen", w: 8, d: 6, h: 3.4, windows: [2.5], door: false });
        // sideboard + market screen behind
        B.box(2.4, 0.55, 0.55, "panel:#e6d6b8", -0.45, 0, -2.65);
        H.tv = B.prop.screen({ x: -0.45, z: -2.75, w: 1.7, h: 1.05, y0: 0.58, label: "", stand: false, frame: "#1c1e24" });
        // low table with the two jars
        B.prop.table({ x: -0.65, z: -1.2, w: 1.5, d: 0.6, h: 0.55, col: "planks:#a8744a" });
        // two trays of coins: one full stack (all at once), one growing stack (bit by bit)
        B.cyl(0.24, 0.24, 0.03, "#3a6aa8", -1.0, 0.555, -1.2); B.cyl(0.24, 0.24, 0.03, "#c84a3a", -0.4, 0.555, -1.2);
        H.big = B.prop.coinStack({ x: -1.0, y: 0.585, z: -1.2, r: 0.15, n: 16 });
        H.small = B.prop.coinStack({ x: -0.4, y: 0.585, z: -1.2, r: 0.15, n: 16 });
        H.piggy = B.prop.piggy({ x: 0.05, y: 0.56, z: -1.15, size: 0.32 });
        H.glass = B.prop.hourglass({ x: 0.05, y: 0.56, z: -1.3, size: 0.3 });
        B.prop.rug({ x: 0, z: -0.4, w: 3.2, d: 2.2, col: "#e0a33a" });
        B.prop.plant({ x: 2.9, z: -2.4 });
        B.prop.shelf({ x: -3.1, z: -2.6, w: 1.1, h: 1.7 });
        B.prop.lamp({ x: 2.3, z: -1.4, kind: "floor", intensity: 3 });
      },
    },
    shots: [0, 1, 2, 3, 4, 5].map((i) => {
      const spec = [
        { expr: "nervous", prop: "chin", big: 16, small: 2, curve: flat, label: "?", down: false, extra: "none", fx: "question" },
        { expr: "grin", prop: "hold", big: 16, small: 6, curve: up, label: "", down: false, extra: "none", fx: "stars" },
        { expr: "smile", prop: "shrug", big: 16, small: 4, curve: up, label: "", down: false, extra: "piggy", fx: "arrow" },
        { expr: "nervous", prop: "chin", big: 16, small: 2, curve: up, label: "", down: false, extra: "glass", fx: "sweat" },
        { expr: "relief", prop: "up", big: 9, small: 10, curve: fall, label: "", down: true, extra: "none", fx: "arrow-down" },
        { expr: "grin", prop: "shrug", big: 16, small: 8, curve: up, label: "", down: false, extra: "none", fx: "question" },
      ][i];
      return {
        set: "kitchen", beat: i, steady: true, light: i === 4 ? "lamp" : "interior",
        cam: CAM.fit([-0.38, 0.9, -1.1], { w: 2.9, a0: -7, a1: -7, elev: 7, dy: 0.8 }),
        act: (S, u, f) => {
          H.tv.draw({ curve: spec.curve, t: 1, label: spec.label, down: spec.down, ck: i });
          H.big.coins.forEach((c, k) => { c.visible = k < spec.big; });
          H.small.coins.forEach((c, k) => { c.visible = k < spec.small; });
          H.piggy.visible = spec.extra === "piggy";
          H.glass.visible = spec.extra === "glass";
          S.actor("mira", { x: 0.22, z: -0.75, expr: spec.expr, prop: spec.prop, look: -0.6 });
          if (spec.fx === "arrow") S.fx("arrow", { x: -1.05, y: 1.5, z: -2.5, w: 0.34, h: 0.34, dir: "up" });
          else if (spec.fx === "arrow-down") S.fx("arrow", { x: -1.05, y: 1.5, z: -2.5, w: 0.34, h: 0.34, dir: "down" });
          else S.fx(spec.fx, { x: 0.0, y: 1.85, z: -0.5, w: 0.38, h: 0.42 });
        },
      };
    }),
  };
};
