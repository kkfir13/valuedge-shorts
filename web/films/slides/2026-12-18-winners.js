// Slideshow "be honest: you sell the wrong stock first" — the disposition effect, measured on 10,000 brokerage
// accounts, 1987–1993 (Odean, Journal of Finance 1998). Format: be honest.
// One set, new for the series: a backyard vegetable-and-flower garden in spring. Left raised bed = the winners
// (tall flowers in bloom, green "+" stake), right raised bed = the losers (wilted brown weeds, red "-" stake).
// One character, Nell the gardener (green jacket, denim, mustard cap), who cuts the flowers into a basket and leaves
// the weeds — until December (snow), when she finally pulls weeds. One shot per slide (beat i).
export default (K, T) => {
  const { CAM, E } = K; const H = {};
  const BLOOM = ["#e8505b", "#f2c14e", "#f08ac0", "#ffffff", "#e8505b", "#b07ae8", "#f2c14e", "#f08ac0"];
  return {
    cast: {
      nell: { jacket: "#3f8a5a", pants: "#3b5a8a", boots: "#5a3a24", hat: "cap", cap: "#e0a83a", capColor: "#e0a83a", skin: "#f1c7a0", hair: "#7a4a2a", buttons: "#f4efe2" },
    },
    sets: {
      garden: (B) => {
        B.set.landscape({ kind: "meadow", count: 22, clear: 24, seed: 8, hills: true });
        B.prop.fence({ x: 0, z: -2.6, len: 7, col: "#f0e8d8" });
        B.prop.tree({ x: -3.2, z: -3.6, kind: "oak" }); B.prop.bush({ x: 2.9, z: -2.9, col: "#4f8a3a" });
        B.box(5.5, 0.02, 0.7, "dirt", 0, 0, 0.45, { cast: false });                       // the path
        // raised beds
        const bed = (x) => { B.box(1.25, 0.28, 0.78, "planks:#8a5a34", x, 0, -0.85); B.box(1.15, 0.03, 0.68, "dirt", x, 0.28, -0.85, { cast: false }); };
        bed(-1.0); bed(0.95);
        // winners: 8 flowers (stem + leaf + bloom), each its own handle so slides can "cut" some
        H.flowers = [];
        for (let k = 0; k < 8; k++) {
          const x = -1.42 + (k % 4) * 0.28, z = -1.02 + Math.floor(k / 4) * 0.32, h = 0.55 + ((k * 37) % 5) * 0.06;
          const g = B.grp(x, 0.29, z, 0, 1);
          B.cyl(0.018, 0.022, h, "#3f8a3a", 0, 0, 0, { in: g });
          B.ball(0.06, "#4f9a4a", 0.05, h * 0.45, 0, { in: g, sy: 0.5 });
          B.ball(0.1, BLOOM[k], 0, h + 0.04, 0, { in: g });
          B.ball(0.045, "#f2c14e", 0, h + 0.05, 0.08, { in: g });
          H.flowers.push(B.dyn(g));
        }
        // losers: 8 wilted weeds (bent brown stems, grey drooping heads)
        H.weeds = [];
        for (let k = 0; k < 8; k++) {
          const x = 0.53 + (k % 4) * 0.28, z = -1.02 + Math.floor(k / 4) * 0.32, h = 0.32 + ((k * 23) % 4) * 0.05;
          const g = B.grp(x, 0.29, z, k * 0.7, 1);
          const st = B.cyl(0.016, 0.02, h, "#7a6a3a", 0, 0, 0, { in: g }); st.rotation.z = 0.35;
          B.ball(0.07, "#8a7a5a", 0.14, h * 0.85, 0, { in: g, sy: 0.6 });
          B.ball(0.05, "#6a5a3a", -0.05, h * 0.4, 0.04, { in: g, sy: 0.4 });
          H.weeds.push(B.dyn(g));
        }
        // stakes with small signs (low, so the upper third stays calm)
        B.cyl(0.02, 0.02, 0.55, "#6a4630", -1.0, 0.28, -0.42); B.prop.sign({ x: -1.0, y: 0.72, z: -0.4, text: "+", bg: "#4fd18b", fg: "#123", w: 0.3, h: 0.22 });
        B.cyl(0.02, 0.02, 0.55, "#6a4630", 0.95, 0.28, -0.42); B.prop.sign({ x: 0.95, y: 0.72, z: -0.4, text: "-", bg: "#e2453c", fg: "#fff", w: 0.3, h: 0.22 });
        // the harvest basket by the path, with cut flowers that appear as Nell cuts them
        B.box(0.55, 0.3, 0.38, "planks:#c8944a", -0.75, 0, 0.55); B.box(0.5, 0.02, 0.33, "#6a4a2a", -0.75, 0.29, 0.55, { cast: false });
        H.cut = [];
        for (let k = 0; k < 6; k++) {
          const g = B.grp(-0.92 + (k % 3) * 0.16, 0.3, 0.48 + Math.floor(k / 3) * 0.14, 0, 1);
          B.cyl(0.015, 0.015, 0.28, "#3f8a3a", 0, 0, 0, { in: g });
          H.cutBloom = H.cutBloom || [];
          H.cutBloom.push(B.dyn(B.ball(0.08, BLOOM[k + 1], 0, 0.3, 0, { in: g })));
          H.cut.push(B.dyn(g));
        }
        // the weed pile (December) and a watering can
        H.pile = B.dyn(B.ball(0.22, "#8a7a5a", 1.15, 0.08, 0.55, { sy: 0.45 }));
        B.cyl(0.12, 0.14, 0.28, "#5a8ab0", 1.45, 0, 0.2); B.box(0.25, 0.03, 0.03, "#5a8ab0", 1.6, 0.22, 0.2, { ry: 0 });
      },
    },
    shots: [0, 1, 2, 3, 4, 5, 6].map((i) => {
      // nCut = flowers cut from the winners bed; basket = cut flowers shown; weeds = weeds left; grow = cut-bloom scale
      const spec = [
        { nCut: 4, basket: 4, weeds: 8, expr: "nervous", prop: "hold", look: 0.5, light: "spring", fx: "question", x: 0.0 },
        { nCut: 0, basket: 0, weeds: 8, expr: "neutral", prop: "paper", look: 0.2, light: "spring", fx: "page", x: 0.0 },
        { nCut: 3, basket: 3, weeds: 8, expr: "grin", prop: "hold", look: -0.6, light: "spring", fx: "coin", x: -0.15 },
        { nCut: 3, basket: 3, weeds: 8, expr: "whistle", prop: "shrug", look: 0.6, light: "spring", fx: "", x: 0.2 },
        { nCut: 3, basket: 3, weeds: 3, expr: "smile", prop: ["shovel", 0.5], look: 0.7, light: "cold", fx: "", x: 0.35, snow: 0.6, pile: true },
        { nCut: 5, basket: 5, weeds: 8, expr: "shock", prop: "fists", look: -0.6, light: "golden", fx: "exclaim", x: 0.05, grow: 1.6 },
        { nCut: 5, basket: 5, weeds: 8, expr: "smile_closed", prop: "chin", look: 0.1, light: "golden", fx: "question", x: 0.1 },
      ][i];
      return {
        set: "garden", beat: i, steady: true, light: spec.light,
        cam: CAM.fit([0.0, 0.95, -0.35], { w: 3.3, a0: -6 + i * 2, a1: -6 + i * 2, elev: 8, dy: 0.9 }),
        act: (S, u, f) => {
          H.flowers.forEach((g, k) => { g.visible = k >= spec.nCut; });
          H.cut.forEach((g, k) => { g.visible = k < spec.basket; });
          H.cutBloom.forEach((b) => { const s = spec.grow ?? 1; b.scale.set(s, s, s); });
          H.weeds.forEach((g, k) => { g.visible = k < spec.weeds; });
          H.pile.visible = !!spec.pile;
          if (spec.snow) S.snow(spec.snow);
          S.actor("nell", { x: spec.x, z: 0.3, expr: spec.expr, prop: spec.prop, look: spec.look });
          if (spec.fx === "coin") S.fx("coin", { x: -0.75, y: 1.15, z: 0.55, w: 0.3, h: 0.3 });
          else if (spec.fx === "exclaim") S.fx("exclaim", { x: -0.75, y: 1.2, z: 0.55, w: 0.35, h: 0.4 });
          else if (spec.fx) S.fx(spec.fx, { x: spec.x + 0.45, y: 1.95, z: 0.35, w: 0.38, h: 0.42 });
        },
      };
    }),
  };
};
