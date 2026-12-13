// Slideshow "\"pay a pro, they'll beat the market.\" 25 years of data" — SPIVA U.S. Year-End 2025 (S&P Dow Jones
// Indices): active large-cap funds vs. the S&P 500. Format: myth vs. data.
// One set, new for the series: a TV game-show studio ("pros vs. the index"), navy panel walls, a marble floor, a
// stage pedestal. One character, a confident fund manager in a pinstripe-navy suit and bowler, who loses his grin
// slide by slide. Beside him a 3D bar scoreboard: red = funds that lagged, green = funds that beat the index.
// One shot per slide (beat i).
export default (K, T) => {
  const { CAM } = K; const H = {};
  // SPIVA Exhibit 10, all large-cap funds, % underperforming the S&P 500, 2001..2025
  const yrs = [65, 68, 75, 69, 49, 68, 45, 56, 48, 66, 82, 63, 55, 87, 65, 66, 63, 65, 71, 60, 85, 51, 60, 65, 79];
  return {
    cast: {
      pro: { jacket: "#26304a", pants: "#26304a", boots: "#1e1a18", hat: "bowler", skin: "#f1c7a0", moustache: "#5a3a24", buttons: "#c9a44a" },
    },
    sets: {
      studio: (B) => {
        B.set.room({ style: "studio", wall: "panel:#2b3550", floor: "marble", w: 8, d: 6, h: 3.6, windows: [], door: false });
        B.prop.pedestal({ x: 0.62, z: -1.0, r: 0.55, h: 0.22, col: "#f4efe2", trim: "#c9a44a" });
        B.prop.rug({ x: -0.3, z: -1.3, w: 3.4, d: 1.6, col: "#8a2f3a" });
        // scoreboard bars on a low dark plinth (left of the manager)
        B.box(1.7, 0.12, 0.6, "#1c2030", -0.75, 0, -1.6);
        H.pair = B.prop.bars3d({ x: -0.75, y: 0.12, z: -1.6, vals: [1, 1], cols: ["#e0443e", "#3cc47a"], bw: 0.42, gap: 0.22, h: 1.3 });
        H.surv = B.prop.bars3d({ x: -0.75, y: 0.12, z: -1.6, vals: [1, 1], cols: ["#4a8fd0", "#8a8f9a"], bw: 0.42, gap: 0.22, h: 1.3 });
        H.years = B.prop.bars3d({ x: -0.75, y: 0.12, z: -1.6, vals: yrs.map((v) => v / 100), cols: yrs.map((v) => (v > 50 ? "#e0443e" : "#3cc47a")), bw: 0.036, gap: 0.014, h: 1.5 });
        B.prop.lamp({ x: 2.6, z: -1.8, kind: "floor", intensity: 3 });
        B.prop.lamp({ x: -2.7, z: -1.8, kind: "floor", intensity: 3 });
        B.prop.plant({ x: -3.1, z: -2.5 });
      },
    },
    shots: [0, 1, 2, 3, 4, 5].map((i) => {
      // pair = [lagged, beat] as share of 1; surv = [survived, closed]
      const spec = [
        { expr: "grin", prop: "point", show: "pair", v: [0.5, 0.5], fx: "question" },
        { expr: "nervous", prop: "chin", show: "pair", v: [0.79, 0.21], fx: "sweat" },
        { expr: "shock", prop: "fists", show: "pair", v: [0.93, 0.07], fx: "exclaim" },
        { expr: "dazed", prop: "shrug", show: "surv", v: [0.35, 0.65], fx: "puff" },
        { expr: "pained", prop: "hold", show: "years", v: null, fx: "sweat" },
        { expr: "smile_closed", prop: "shrug", show: "years", v: null, fx: "question" },
      ][i];
      return {
        set: "studio", beat: i, steady: true, light: "office",
        cam: CAM.fit([-0.05, 0.85, -1.3], { w: 3.3, a0: -5 + i * 1.6, a1: -5 + i * 1.6, elev: 6, dy: 0.8 }),
        act: (S, u, f) => {
          const off = 0.004;
          if (spec.show === "pair") H.pair.grow(spec.v); else H.pair.grow(off);
          if (spec.show === "surv") H.surv.grow(spec.v); else H.surv.grow(off);
          if (spec.show === "years") H.years.grow(1); else H.years.grow(off);
          S.actor("pro", { x: 0.62, y: 0.22, z: -0.95, expr: spec.expr, prop: spec.prop, look: -0.5 });
          S.fx(spec.fx, { x: 0.95, y: 1.95, z: -0.8, w: 0.4, h: 0.45 });
        },
      };
    }),
  };
};
