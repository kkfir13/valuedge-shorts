// Slideshow "the dow hit 1,000. then waited ten years." — Dow Jones Industrial Average: first close above 1,000
// (Nov 14 1972, 1,003.16), low of 577.60 (Dec 6 1974), no new record close until Nov 3 1982 (1,065.49); CPI-U
// more than doubled (x2.3) over the same decade; first close above 54,000 on Aug 4 2026. Format: then vs. now.
// One set, new for the series: a 1970s brokerage branch customer room — walnut wall panels, burnt-orange carpet,
// a quote board on the back wall, a row of moulded orange waiting chairs, a wall clock, a rubber plant.
// One character, Walt, a 1970s investor in a tan suit and wide brown tie, waiting in the same chair for a decade
// (dark hair -> grey in 1982 -> white for the "today" slide). One shot per slide (beat i).
export default (K, T) => {
  const { CAM, E } = K; const H = {};
  // board height for a Dow level (500..1100 -> 0.15..0.85)
  const Y = (L) => 0.15 + ((L - 500) / 600) * 0.7;
  // stylised path Nov 1972 -> Nov 1982 (x = time 0..1): record, the 1974 low, a decade of round trips, the 1982 record
  const pts = [[0, 1003], [0.02, 1051], [0.08, 900], [0.2, 578], [0.33, 990], [0.4, 1000], [0.52, 800], [0.62, 900],
    [0.75, 1000], [0.86, 780], [0.96, 1000], [1, 1065]];
  const at = (x) => { for (let k = 1; k < pts.length; k++) if (x <= pts[k][0]) {
    const [x0, l0] = pts[k - 1], [x1, l1] = pts[k]; return E.lerp(l0, l1, E.ss((x - x0) / (x1 - x0))); } return 1065; };
  const dow = (x) => Y(at(x)) + 0.01 * Math.sin(x * 61);
  // the same decade after inflation (CPI x2.3 by the end), on the same scale
  const real = (x) => Y(at(x) / (1 + 1.31 * x)) + 0.01 * Math.sin(x * 61);
  // the long run to today: a near-exponential climb
  const today = (x) => 0.12 + 0.76 * (Math.pow(54, x) - 1) / 53 + 0.006 * Math.sin(x * 50);
  return {
    cast: {
      walt: { jacket: "#c8a46e", pants: "#6a4a2e", boots: "#3a2418", hat: "hair", hair: "#3a2414", moustache: "#3a2414", skin: "#efc39a", buttons: "#6a3a1e", build: "adult" },
      waltGrey: { jacket: "#c8a46e", pants: "#6a4a2e", boots: "#3a2418", hat: "hair", hair: "#8e8a86", moustache: "#8e8a86", skin: "#ecbf97", buttons: "#6a3a1e", build: "adult" },
      waltOld: { jacket: "#c8a46e", pants: "#6a4a2e", boots: "#3a2418", hat: "hair", hair: "#f0f0ee", moustache: "#f0f0ee", skin: "#e6b993", buttons: "#6a3a1e", build: "adult" },
    },
    sets: {
      branch: (B) => {
        B.set.room({ style: "modern", wall: "panel:#6e4526", floor: "carpet:#b85a22", w: 8, d: 6, h: 3.4, windows: [], door: false });
        H.board = B.prop.screen({ x: -0.25, z: -2.92, y0: 0.55, w: 1.7, h: 1.2, label: "", stand: false, frame: "#2a1c12", bg: "#101a14", line: "#f2c14e" });
        B.box(2.1, 0.08, 0.35, "#3a2616", -0.25, 0.42, -2.8);                       // shelf under the board
        // Walt's moulded orange waiting chair, and an empty one beside him on the right
        B.prop.chair({ x: 0.6, z: -1.0, ry: 0, col: "#e07a2a" });
        B.prop.chair({ x: 1.75, z: -0.85, ry: -0.25, col: "#e07a2a" });
        H.clock = B.prop.clock({ x: 2.4, y: 1.7, z: -2.95, r: 0.32 });
        B.prop.plant({ x: -3.0, z: -2.4, col: "#3f7a3a" });
        B.prop.lamp({ x: -2.4, z: -1.6, kind: "floor", intensity: 3 });
        B.prop.rug({ x: 0.3, z: 0.2, w: 3.8, d: 2.4, col: "#8a3a1a" });
        // a low side table with a folded newspaper
        B.box(0.6, 0.38, 0.45, "#5a3a22", -1.35, 0, -0.75);
        B.prop.newspaper({ x: -1.35, y: 0.39, z: -0.75, flat: true, text: "DOW" });
      },
    },
    shots: [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const spec = [
        { who: "walt", curve: dow, t: 1, label: "?", expr: "nervous", prop: "chin", look: -0.6, light: "interior", fx: "question", time: 9.0 },
        { who: "walt", curve: dow, t: 0.03, label: "1,000!", expr: "laugh", prop: "up", look: -0.6, light: "interior", fx: "confetti", time: 10.0 },
        { who: "walt", curve: dow, t: 0.2, label: "577", down: true, expr: "shock", prop: "fists", look: -0.6, light: "lamp", fx: "sweat", time: 11.5 },
        { who: "waltGrey", curve: dow, t: 1, label: "1982", expr: "relief_open", prop: "point", look: -0.6, light: "interior", fx: "stars", time: 3.0 },
        { who: "waltGrey", curve: real, t: 1, label: "AFTER INFLATION", down: true, expr: "pained", prop: "shrug", look: 0.1, light: "lamp", fx: "zz", time: 5.0 },
        { who: "waltOld", curve: today, t: 1, label: "54,000", expr: "grin", prop: "point", look: -0.6, light: "interior", fx: "arrow", time: 7.0 },
        { who: "waltOld", curve: dow, t: 1, label: "", expr: "smile_closed", prop: "chin", look: 0.15, light: "lamp", fx: "question", time: 8.5 },
      ][i];
      return {
        set: "branch", beat: i, light: spec.light, steady: true,
        cam: CAM.fit([0.15, 0.95, -1.6], { w: 2.9, a0: -7 + i * 2, a1: -7 + i * 2, elev: 7, dy: 0.7 }),
        act: (S, u, f) => {
          H.board.draw({ curve: spec.curve, t: spec.t, label: spec.label, down: !!spec.down, ck: i, line: spec.down ? "#e0443e" : "#f2c14e" });
          H.clock.time(spec.time);
          S.actor(spec.who, { x: 0.6, z: -0.7, mode: "sit", expr: spec.expr, prop: spec.prop, look: spec.look });
          if (spec.fx === "arrow") S.fx("arrow", { x: 0.0, y: 1.5, z: -2.4, w: 0.5, h: 0.5, dir: "up" });
          else if (spec.fx === "confetti") S.fx("confetti", { x: 0.3, y: 1.6, z: -1.2, w: 1.6, h: 0.8 });
          else S.fx(spec.fx, { x: 0.85, y: 1.75, z: -0.5, w: 0.4, h: 0.45 });
        },
      };
    }),
  };
};
