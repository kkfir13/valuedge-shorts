// Slideshow "1987: down 34%. 2020: down 34%. how did those years end?" — S&P 500 intra-year declines vs. calendar-year
// returns (J.P. Morgan Guide to the Markets, price index, 1980–2025). Format: myth vs. data.
// One set, new for the series: a pine-forest campsite at the foot of the mountains — a hiker's year on the trail.
// A trail board on two posts shows the year's path (the dip, then where the year ended), a small tent, a campfire,
// a backpack. One character, a hiker in a red jacket and mustard beanie. Storm light on the drop slides, golden on
// the recoveries, dusk for the closing question. One shot per slide (beat i).
export default (K, T) => {
  const { CAM, E } = K; const H = {};
  // the year's path: v = index level (1 = Jan 1), y = board height 0..1
  const Y = (v) => 0.12 + (v - 0.6) * 1.05;
  const year = (pre, d, xt, end) => (x) => {
    const xp = Math.max(0.05, xt - 0.18);
    let v;
    if (x < xp) v = E.lerp(1, 1 + pre, E.ss(x / xp));
    else if (x < xt) v = E.lerp(1 + pre, (1 + pre) * (1 - d), E.ss((x - xp) / (xt - xp)));
    else v = E.lerp((1 + pre) * (1 - d), 1 + end, E.ss((x - xt) / (1 - xt)));
    return Y(v + 0.012 * Math.sin(x * 47));
  };
  const y1987 = year(0.36, 0.34, 0.9, 0.02);   // up into August, -34% by early December, ends +2%
  const y2020 = year(0.05, 0.34, 0.22, 0.16);   // -34% by March 23, ends +16%
  const y2025 = year(0.04, 0.19, 0.27, 0.16);   // -19% in spring, ends +16%
  const avg = year(0.03, 0.14, 0.45, 0.1);      // a typical year: a ~14% dip somewhere
  const hook = year(0.05, 0.34, 0.5, 0.0);      // slide 1: drawn only down to the trough
  return {
    cast: {
      rae: { jacket: "#c8402e", pants: "#3a4a3a", boots: "#4a3020", hat: "beanie", cap: "#e0a83a", pom: "#f4efe2", skin: "#e9b98f", buttons: "#f4efe2" },
    },
    sets: {
      camp: (B) => {
        B.set.landscape({ kind: "forest", count: 40, clear: 20, seed: 21 });
        B.box(6.5, 0.03, 0.9, "dirt", 0.4, 0, -0.2, { cast: false });                 // the trail
        // trail board on two posts (the year's chart), low so the upper third stays calm
        for (const x of [-1.5, -0.2]) B.cyl(0.06, 0.06, 1.05, "#6a4630", x, 0, -1.4);
        H.board = B.prop.screen({ x: -0.85, z: -1.35, y0: 0.6, w: 1.25, h: 0.85, label: "", stand: false, frame: "#6a4630" });
        // tent: two leaning panels and a door flap
        const tent = B.grp(1.95, 0, -1.9, -0.35, 1);
        B.box(1.5, 0.05, 1.25, "#e08a2e", 0, 0.42, -0.33, { in: tent }).rotation.x = 0.95;
        B.box(1.5, 0.05, 1.25, "#d07a24", 0, 0.42, 0.33, { in: tent }).rotation.x = -0.95;
        B.box(0.05, 0.8, 0.5, "#6a3e18", 0.76, 0.4, 0, { in: tent });
        // campfire: stone ring, logs, flame
        for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; B.ball(0.09, "#8a8a8a", 1.25 + Math.cos(a) * 0.32, 0.06, 0.55 + Math.sin(a) * 0.32); }
        B.box(0.5, 0.08, 0.08, "#5a3a20", 1.25, 0.08, 0.55, { ry: 0.6 }); B.box(0.5, 0.08, 0.08, "#5a3a20", 1.25, 0.1, 0.55, { ry: -0.6 });
        H.flame = B.dyn(B.cone(0.16, 0.38, "#ffb030", 1.25, 0.3, 0.55));
        H.fireLight = B.lamp(1.25, 0.6, 0.55, "#ffb060", 0);
        B.prop.rock({ x: 0.55, z: 0.95, r: 0.32, seed: 3, col: "#9a8a78" });          // a seat for the last slide
        // backpack by the board
        B.box(0.36, 0.48, 0.22, "#2f6a8a", -0.05, 0.24, -0.15); B.box(0.3, 0.12, 0.24, "#24546e", -0.05, 0.42, -0.03);
      },
    },
    shots: [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const spec = [
        { curve: hook, t: 0.5, label: "", down: true, expr: "shock", prop: "fists", look: -0.8, light: "storm", fx: "question" },
        { curve: y1987, t: 1, label: "1987", expr: "relief", prop: "point", look: -0.8, light: "storm", fx: "arrow" },
        { curve: y2020, t: 1, label: "2020", expr: "grin", prop: "up", look: -0.4, light: "day", fx: "arrow" },
        { curve: y2025, t: 1, label: "2025", expr: "smile", prop: "point", look: -0.8, light: "day", fx: "arrow" },
        { curve: avg, t: 1, label: "AVG YEAR", expr: "nervous", prop: "shrug", look: 0.2, light: "spring", fx: "sweat" },
        { curve: y2020, t: 1, label: "35 OF 46", expr: "laugh", prop: "fists", look: 0.1, light: "golden", fx: "stars" },
        { curve: avg, t: 1, label: "", expr: "smile_closed", prop: "chin", look: 0.2, light: "dusk", fx: "question", sit: true },
      ][i];
      return {
        set: "camp", beat: i, steady: true, light: spec.light,
        cam: CAM.fit([0.0, 1.0, -0.5], { w: 3.5, a0: -8 + i * 2, a1: -8 + i * 2, elev: 6, dy: 0.95 }),
        act: (S, u, f) => {
          H.board.draw({ curve: spec.curve, t: spec.t, label: spec.label, down: !!spec.down, ck: i, line: spec.down ? "#e0443e" : "#4fd18b" });
          const fire = i === 6 ? 1 : 0.35;
          H.flame.scale.set(fire, fire * (1 + 0.1 * Math.sin(f * 0.5)), fire);
          H.fireLight.intensity = i === 6 ? 3 : 0.6;
          if (spec.sit) S.actor("rae", { x: 0.55, y: 0.3, z: 0.95, mode: "sit", expr: spec.expr, prop: spec.prop, look: spec.look });
          else S.actor("rae", { x: 0.45, z: -0.25, expr: spec.expr, prop: spec.prop, look: spec.look });
          const fx = spec.sit ? [0.95, 1.95, 1.0] : [0.85, 2.0, -0.2];
          if (spec.fx === "arrow") S.fx("arrow", { x: -0.85, y: 1.75, z: -1.2, w: 0.38, h: 0.38, dir: "up" });
          else if (spec.fx) S.fx(spec.fx, { x: fx[0], y: fx[1], z: fx[2], w: 0.4, h: 0.45 });
        },
      };
    }),
  };
};
