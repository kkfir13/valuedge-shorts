// Slideshow "be honest: the funds made 9.9% a year. did you?" — Morningstar, Mind the Gap 2026 (US funds and ETFs,
// 10 years to Dec 31, 2025): total return 9.9%/yr, average dollar invested 8.7%/yr. Format: be honest.
// One set, new for the series: a small country railway platform at golden hour, a green train car standing at it
// (the fund, which keeps going), a departures board on a post, a bench, a lamp post. One character, a commuter in an
// orange coat and teal beanie, who hops on and off. One shot per slide (beat i).
export default (K, T) => {
  const { CAM } = K; const H = {};
  const flat = (x) => 0.45 + 0.06 * x;
  const rise = (x) => 0.18 + 0.62 * x + 0.03 * Math.sin(x * 18);
  const wild = (x) => 0.5 + 0.32 * Math.sin(x * 21) * Math.cos(x * 7) + 0.18 * x;
  return {
    cast: {
      ava: { jacket: "#e07a2f", pants: "#2f3a4f", boots: "#3a2418", hat: "beanie", cap: "#2a8a8a", pom: "#f4f1ea", skin: "#f1c7a0", buttons: "#f4efe2" },
    },
    sets: {
      station: (B) => {
        B.set.landscape({ kind: "meadow", count: 30, clear: 9, seed: 11 });
        // platform slab + yellow edge line
        B.box(9, 0.45, 2.6, "concrete:#c9c2b4", 0, 0, 0.1);
        B.box(9, 0.012, 0.18, "#f2c14e", 0, 0.45, -1.05, { cast: false });
        // track behind the platform
        for (let i = 0; i < 24; i++) B.box(0.22, 0.08, 1.9, "planks:#5a3b2a", -6 + i * 0.52, 0, -2.25);
        for (const z of [-1.75, -2.75]) B.box(12.5, 0.12, 0.08, "metal:#8a8f9a", 0, 0.08, z);
        // the train car (the fund): body, roof, windows, door, wheels
        const tr = B.grp(0, 0, -2.25, 0, 1);
        B.box(7.2, 1.9, 1.9, "#2f7a5a", 0, 0.5, 0, { in: tr });
        B.box(7.4, 0.16, 2.0, "#e8e0c4", 0, 2.4, 0, { in: tr });
        B.box(7.22, 0.14, 1.92, "#f2c14e", 0, 1.0, 0, { in: tr, cast: false });
        for (const x of [-2.9, -2.1, 1.5, 2.3, 3.1]) B.plate(0.6, 0.55, "glass:#bfe3f0:lit", x, 1.75, 0.97, { d: 0.03, in: tr });
        B.plate(0.85, 1.55, "#24543f", -0.7, 1.27, 0.96, { d: 0.03, edge: "#e8e0c4", in: tr }); B.plate(0.5, 0.45, "glass:#bfe3f0:lit", -0.7, 1.75, 0.98, { d: 0.02, in: tr });
        for (const x of [-2.8, -2.0, 2.0, 2.8]) B.cyl(0.32, 0.32, 0.18, "#2a2d36", x, 0.15, 0.95, { rx: Math.PI / 2, in: tr });
        // the fund's return sign on the car side, low so it stays clear of the text
        H.sign99 = B.prop.sign({ x: 0.6, y: 1.3, z: -1.27, w: 1.0, h: 0.42, text: "9.9%", bg: "#f4efe2", fg: "#1f5a3f" });
        // departures board on a post (left), bench and lamp (right)
        B.cyl(0.05, 0.05, 1.35, "#2a2d36", -1.2, 0.45, -0.5);
        H.board = B.prop.screen({ x: -1.2, z: -0.5, y0: 1.8, w: 0.9, h: 0.55, label: "", stand: false, frame: "#1c1e24" });
        H.bench = B.prop.bench({ x: 1.3, y: 0.45, z: -0.35 });
        B.prop.lampPost({ x: 3.1, y: 0.45, z: -0.6 });
        H.bag = B.prop.moneyBag({ x: 0.2, y: 0.45, z: 0.35, size: 0.6 });
        B.prop.plant({ x: -3.6, y: 0.45, z: -0.5 });
      },
    },
    shots: [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const spec = [
        { expr: "grin", prop: "point", look: -0.7, board: rise, fx: "question" },
        { expr: "nervous", prop: "hold", look: 0.2, board: rise, label: "ME: 8.7%" },
        { expr: "pained", prop: "shrug", look: 0.2, board: rise, label: "-1.2 A YEAR" },
        { expr: "laugh", prop: null, look: 0, board: rise, run: true },
        { expr: "dazed", prop: "chin", look: -0.8, board: wild, fx: "sweat" },
        { expr: "shock", prop: "fists", look: 0.3, board: wild, bills: true },
        { expr: "smile_closed", prop: "shrug", look: 0.1, board: flat, sit: true, fx: "question" },
      ][i];
      return {
        set: "station", beat: i, steady: true, light: "golden",
        cam: CAM.fit([0.35, 1.2, -0.9], { w: 4.2, a0: -6 + i * 1.5, a1: -6 + i * 1.5, elev: 6, dy: 1.0 }),
        act: (S, u, f) => {
          H.board.draw({ curve: spec.board, t: 1, label: "", down: spec.board === wild, ck: i, line: spec.board === wild ? "#e0443e" : "#4fd18b" });
          H.bag.visible = !!spec.bills;
          if (spec.run) {
            // hopping on and off: one copy heading for the door, one stepping away from it
            S.actor("ava", { x: -0.75, y: 0.45, z: -0.6, mode: "march", side: true, flip: true, phase: 0.6, expr: "grin" });
            S.actor("ava", { x: 0.55, y: 0.45, z: 0.1, mode: "march", side: true, phase: 2.2, expr: "nervous", key: "b" });
            S.fx("label", { x: -0.75, y: 2.15, z: -0.45, w: 0.55, h: 0.24, text: "IN", bg: "#4fd18b", col: "#123" });
            S.fx("label", { x: 0.55, y: 2.15, z: 0.25, w: 0.55, h: 0.24, text: "OUT", bg: "#e0443e", col: "#fff" });
            return;
          }
          if (spec.sit) S.actor("ava", { x: 1.3, y: 0.45, z: -0.2, mode: "sit", expr: spec.expr, prop: spec.prop, look: spec.look });
          else S.actor("ava", { x: -0.55, y: 0.45, z: -0.2, expr: spec.expr, prop: spec.prop, look: spec.look });
          const fx = spec.sit ? 1.65 : -0.15;
          if (spec.label) S.fx("label", { x: -0.55, y: 1.15, z: 0.25, w: 0.8, h: 0.26, text: spec.label, bg: spec.label[0] === "-" ? "#e0443e" : "#fff6d8", col: spec.label[0] === "-" ? "#fff" : "#2a2a2a" });
          if (spec.fx) S.fx(spec.fx, { x: fx, y: 2.45, z: 0, w: 0.4, h: 0.45 });
          if (spec.bills) for (let k = 0; k < 5; k++) S.fx(k % 2 ? "bill" : "dollar", { x: -0.2 + k * 0.4, y: 1.85 + (k % 3) * 0.22, z: -1.0, w: 0.35, h: 0.3 });
        },
      };
    }),
  };
};
