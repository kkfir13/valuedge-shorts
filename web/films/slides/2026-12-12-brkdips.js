// Slideshow "be honest: could you hold a stock through 4 crashes up to -59%?" — Berkshire Hathaway's four big drops
// (2017 letter) and the 1964-2025 gain (2025 letter). Format: be honest.
// One set, new for the series: an open meadow on a hill with one big old oak (the thing that stays put through every
// storm), a wooden bench under it and a quote board on a stand. One investor who ages from 1973 to 2025 and never
// leaves the bench; the weather changes with each crash. One shot per slide (beat i).
export default (K, T) => {
  const { CAM, E } = K; const H = {};
  // board curves (x 0..1 -> y 0..1): a high, a drop of `d`, a partial climb back
  const drop = (d, back) => (x) => { const top = 0.84, low = top * (1 - d), xd = 0.2, xb = 0.62;
    if (x < xd) return top - 0.03 * Math.sin(x * 36); if (x < xb) return E.lerp(top, low, E.ss((x - xd) / (xb - xd))) + 0.02 * Math.sin(x * 50);
    return low + back * E.ss((x - xb) / (1 - xb)); };
  const climb = (x) => 0.08 + 0.82 * Math.pow(x, 2.2) + 0.025 * Math.sin(x * 30) * x;
  const jagged = (x) => 0.1 + 0.78 * Math.pow(x, 1.8) - 0.12 * Math.max(0, Math.sin(x * 12.5)) * x;
  return {
    cast: {
      ray: { jacket: "#5a7a3a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#4a2e1c", skin: "#f1c7a0" },
      rayGrey: { jacket: "#5a7a3a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#9a9aa2", moustache: "#9a9aa2", skin: "#ecc29c" },
      rayOld: { jacket: "#5a7a3a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#f2f2f2", moustache: "#f2f2f2", skin: "#e8bd98" },
    },
    sets: {
      hill: (B) => {
        B.set.landscape({ kind: "meadow", hills: true, seed: 21, clear: 9, count: 22 });
        // the old oak right behind the bench
        B.prop.tree({ x: 1.9, z: -3.6, kind: "oak", s: 1.3 });
        B.prop.bench({ x: 0.55, z: -1.15 });
        H.board = B.prop.screen({ x: -0.75, z: -1.9, w: 1.15, h: 0.8, y0: 0.62, label: "", stand: true, frame: "#4a3222" });
        B.prop.fence({ x: -1.5, z: -4.6, len: 6, col: "#d8cdb8" });
        B.prop.rock({ x: -2.3, z: -2.6, r: 0.45, seed: 4, col: "#9a948a" });
        B.prop.bush({ x: 2.8, z: -1.6 });
      },
    },
    shots: [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const spec = [
        { who: "ray", expr: "nervous", prop: "chin", curve: drop(0.59, 0.05), label: "?", down: true, fx: "question", light: "storm" },
        { who: "ray", expr: "shock", prop: "fists", curve: drop(0.59, 0.05), label: "1973-75", down: true, fx: "exclaim", light: "storm" },
        { who: "ray", expr: "pained", prop: "hold", curve: drop(0.37, 0.12), label: "OCT 1987", down: true, fx: "sweat", light: "danger" },
        { who: "rayGrey", expr: "dazed", prop: "shrug", curve: drop(0.49, 0.1), label: "1998-2000", down: true, fx: "question", light: "cold" },
        { who: "rayGrey", expr: "stern", prop: "fists", curve: drop(0.51, 0.08), label: "2008-09", down: true, fx: "sweat", light: "storm" },
        { who: "rayOld", expr: "laugh", prop: "up", curve: climb, label: "1964-2025", down: false, fx: "confetti", light: "golden" },
        { who: "rayOld", expr: "grin", prop: "shrug", curve: climb, label: "?", down: false, fx: "question", light: "golden" },
      ][i];
      return {
        set: "hill", beat: i, steady: true, light: spec.light,
        cam: CAM.fit([-0.05, 0.85, -1.4], { w: 3.3, a0: -6 + i * 1.8, a1: -6 + i * 1.8, elev: 6, dy: 1.4 }),
        act: (S, u, f) => {
          H.board.draw({ curve: spec.curve, t: 1, label: spec.label, down: spec.down, ck: i });
          S.actor(spec.who, { x: 0.55, y: 0.26, z: -1.02, mode: "sit", expr: spec.expr, prop: spec.prop, look: -0.6 });
          if (spec.fx === "confetti") S.fx("confetti", { x: 0.1, y: 1.8, z: -1.1, w: 1.6, h: 0.8 });
          else S.fx(spec.fx, { x: 0.05, y: 1.55, z: -0.9, w: 0.4, h: 0.45 });
        },
      };
    }),
  };
};
