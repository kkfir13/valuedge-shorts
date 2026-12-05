// Slideshow "he pumped gas and mopped floors. he died with almost $8 million" — Ronald Read (1921–2014), step story.
// One set: a plank-walled Vermont woodshed kitchen (wood stove, firewood pile, coat on a peg, window), one man in a red
// flannel shirt and blue cap who ages across the slides. One shot per slide (beat i).
export default (K, T) => {
  const { CAM } = K; const H = {};
  const base = { jacket: "#b8433a", pants: "#3b4a6a", boots: "#4a3426", hat: "cap", cap: "#2f5a8a" };
  return {
    cast: {
      ron: { ...base, skin: "#f1c7a0", hair: "#3a2618" },
      ronGrey: { ...base, skin: "#ecc29c", hair: "#9a9aa2", moustache: "#9a9aa2" },
      ronOld: { ...base, skin: "#e8bd98", hair: "#f2f2f2", moustache: "#f2f2f2" },
    },
    sets: {
      shed: (B) => {
        B.set.room({ style: "cabin", w: 8, d: 6, h: 3.4, windows: [1.9], door: false });
        // wood stove + pipe
        B.box(0.8, 0.75, 0.6, "#2a2a2e", -2.3, 0, -2.5);
        B.cyl(0.09, 0.09, 2.6, "#2a2a2e", -2.3, 0.75, -2.6);
        B.box(0.36, 0.26, 0.02, "#e8742a", -2.3, 0.22, -2.19);
        // firewood pile
        for (let r = 0; r < 3; r++) for (let c = 0; c < 4 - r; c++)
          B.cyl(0.12, 0.12, 0.7, "#8a5a34", -3.3 + c * 0.25 + r * 0.12, 0.12 + r * 0.22 - 0.35, -1.6, { rx: Math.PI / 2 });
        // coat on a peg
        B.box(0.06, 0.06, 0.2, "#5a3a24", 2.9, 2.0, -2.88);
        B.box(0.55, 0.9, 0.12, "#5a5a4a", 2.9, 1.15, -2.85);
        B.prop.rug({ x: 0, z: -0.6, w: 3.2, d: 2.2, col: "#4a6a8a" });
        B.prop.table({ x: -0.7, z: -1.5, w: 1.3, d: 0.75, h: 0.75, col: "planks:#9a6b42" });
        H.paper = B.prop.newspaper({ x: -0.95, y: 0.76, z: -1.5, flat: true, text: "STOCKS" });
        H.safe = B.prop.safe({ x: -0.35, y: 0.75, z: -1.65, size: 0.38 });
        H.stack = B.dyn(B.grp(-0.85, 0.76, -1.45)); B.box(0.42, 0.3, 0.3, "#f2ede0", 0, 0, 0, { in: H.stack });
        H.coins = B.prop.coinStack({ x: -1.15, y: 0.76, z: -1.3, r: 0.09, n: 12 });
        H.bag = B.prop.moneyBag({ x: -0.15, z: -0.75, size: 0.5 });
        B.prop.chair({ x: 0.15, z: -1.2, col: "#7a4a2c" });
        B.prop.lamp({ x: 2.4, z: -1.6, kind: "floor", intensity: 3 });
      },
    },
    shots: [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const spec = [
        { who: "ronOld", expr: "smile", prop: ["broom", 0.3], bag: true, stack: 0.3, coins: 12, fx: "dollar" },
        { who: "ron", expr: "whistle", prop: ["broom", 0.5], bag: false, stack: 0, coins: 0, fx: "sparks" },
        { who: "ronGrey", expr: "grin", prop: "shrug", bag: false, stack: 0.05, coins: 3, fx: "sparks" },
        { who: "ronGrey", expr: "smile_closed", prop: "paper", bag: false, stack: 0.12, coins: 8, fx: "coin" },
        { who: "ronOld", expr: "smile", prop: "hold", bag: false, stack: 0.3, coins: 12, fx: "stars" },
        { who: "ronOld", expr: "relief", prop: "hold", bag: true, stack: 0.3, coins: 12, fx: "heart" },
        { who: "ronOld", expr: "grin", prop: "shrug", bag: false, stack: 0.3, coins: 12, fx: "question" },
      ][i];
      return {
        set: "shed", beat: i, steady: true, light: i >= 4 ? "lamp" : "interior",
        cam: CAM.fit([0.1, 0.95, -1.2], { w: 3.0, a0: -6 + i * 2, a1: -6 + i * 2, elev: 7, dy: 1.05 }),
        act: (S, u, f) => {
          H.bag.visible = spec.bag;
          H.stack.visible = spec.stack > 0;
          H.stack.scale.y = Math.max(0.01, spec.stack / 0.3);
          H.coins.coins.forEach((c, k) => { c.visible = k < spec.coins; });
          S.actor(spec.who, { x: 0.45, z: -0.6, expr: spec.expr, prop: spec.prop, look: -0.5 });
          S.fx(spec.fx, { x: 0.95, y: 1.75, z: -0.45, w: 0.4, h: 0.45 });
        },
      };
    }),
  };
};
