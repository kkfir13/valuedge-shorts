// Slideshow "the first dow had 12 companies" — one 1896 clerk's office, one clerk, 12 crates of 1896 goods that vanish.
export default (K, T) => {
  const { CAM, E } = K; const H = { crates: [] };
  const goods = ["SUGAR", "TOBACCO", "LEATHER", "RUBBER", "GAS", "COTTON OIL", "LEAD", "COAL+IRON", "GAS CO.", "CATTLE FEED", "UTILITY", "ELECTRIC"];
  return {
    cast: {
      clerk: { jacket: "#2f3a4a", pants: "#3a3530", boots: "#2a1a12", hat: "bowler", skin: "#f0c49e", moustache: "#4a2e1c", buttons: true },
    },
    sets: {
      office: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#6a3b32", floor: "planks:#8a5e3a", w: 8, d: 6, h: 3.4, windows: [2.7], door: false });
        H.board = B.prop.screen({ x: 0.2, z: -2.9, w: 1.8, h: 1.15, y0: 0.7, label: "", stand: false, frame: "#5a3a22", bg: "#1f3a2c", line: "#f2ede0" });
        B.prop.desk({ x: 1.35, z: -1.5, col: "#5a3b26" });
        B.prop.lamp({ x: 2.5, z: -1.4, kind: "floor", intensity: 4 });
        B.prop.clock({ x: -2.4, y: 2.4, z: -2.9, r: 0.35 });
        B.prop.shelf({ x: 3.2, z: -2.6, w: 1.2, h: 1.8 });
        // 12 crates: 3 rows of 4, stacked left of the clerk
        for (let i = 0; i < 12; i++) {
          const c = i % 4, r = Math.floor(i / 4);
          H.crates.push(B.prop.crate({ x: -1.3 + c * 0.42, y: r * 0.41, z: -1.1, size: 0.4, label: goods[i] }));
        }
      },
    },
    shots: [0, 1, 2, 3, 4, 5].map((i) => {
      const spec = [
        { expr: "nervous", prop: "chin", n: 12, curve: (x) => 0.2, label: "12?", fx: "question" },
        { expr: "grin", prop: "point", n: 12, curve: (x) => 0.25 + 0.03 * Math.sin(x * 20), label: "40.94", fx: "bulb" },
        { expr: "smile", prop: "point", n: 12, curve: (x) => 0.25 + 0.03 * Math.sin(x * 20), label: "1896", fx: "" },
        { expr: "pained", prop: "shrug", n: 1, curve: (x) => 0.25 + 0.1 * x, label: "2018", fx: "sweat" },
        { expr: "laugh", prop: "up", n: 0, curve: (x) => 0.1 + 0.8 * Math.pow(x, 2.4), label: "50,000", fx: "arrow" },
        { expr: "grin", prop: "shrug", n: 0, curve: (x) => 0.1 + 0.8 * Math.pow(x, 2.4), label: "?", fx: "question" },
      ][i];
      return {
        set: "office", beat: i, light: i >= 3 ? "lamp" : "interior", steady: true,
        cam: CAM.fit([-0.08, 0.95, -1.4], { w: 3.2, a0: -4 + i * 1.5, a1: -4 + i * 1.5, elev: 7, dy: 0.88 }),
        act: (S, u, f) => {
          H.board.draw({ curve: spec.curve, t: 1, label: "", down: false, ck: i, bg: "#1f3a2c" });
          H.crates.forEach((c, k) => { c.visible = spec.n === 12 || (spec.n === 1 && k === 11); });
          if (spec.n === 1) { const c = H.crates[11]; c.position.set(-0.35, 0, -1.1); c.rotation.z = 0.18; }
          S.actor("clerk", { x: 0.5, z: -0.6, expr: spec.expr, prop: spec.prop, look: -0.5 });
          if (spec.fx === "arrow") S.fx("arrow", { x: -0.2, y: 1.35, z: -2.4, w: 0.5, h: 0.5, dir: "up" });
          else if (spec.fx) S.fx(spec.fx, { x: 0.82, y: 1.45, z: -0.4, w: 0.4, h: 0.45 });
        },
      };
    }),
  };
};
