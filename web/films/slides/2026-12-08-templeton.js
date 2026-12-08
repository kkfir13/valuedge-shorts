// Slideshow "1939: he borrowed $10,000 to buy stocks under $1" (John Templeton) — one shot per slide,
// one set (a 1939 study at night: globe, radio-era desk, phone, a stack of share certificates), one young investor.
export default (K, T) => {
  const { CAM } = K; const H = {};
  return {
    cast: {
      john: { jacket: "#4d5566", pants: "#2f3440", boots: "#2a1c14", hat: "hair", hair: "#2b1d14", skin: "#f1c9a3", buttons: true },
    },
    sets: {
      study: (B) => {
        B.set.room({ style: "library", wall: "wallpaper:#3a4a6a", floor: "planks:#7a5236", w: 8, d: 6, h: 3.4, windows: [2.7], door: false });
        B.prop.rug({ x: 0, z: -0.4, w: 3.4, d: 2.4, col: "#7a2f2f" });
        H.desk = B.prop.desk({ x: 0, z: -1.55, col: "#5a3a26" });
        H.phone = B.prop.phone({ x: -0.55, y: 0.78, z: -1.5 });
        B.prop.table({ x: -1.9, z: -2.2, w: 0.8, d: 0.6, h: 0.7, col: "#5a3a26" }); H.globe = B.prop.globe({ x: -1.9, y: 0.7, z: -2.2, s: 1.1 });
        H.clock = B.prop.clock({ x: 1.9, y: 2.3, z: -2.95 });
        B.prop.lamp({ x: 0.6, y: 0.78, z: -1.65, kind: "desk", intensity: 3 });
        B.prop.shelf({ x: 2.6, z: -2.6, w: 1.2, h: 1.8 });
        H.paper = B.prop.newspaper({ x: -0.15, y: 0.79, z: -1.4, flat: true, text: "WAR!" });
        // the share certificates: a pile that grows on the desk corner
        H.pile = B.prop.coinStack({ x: 0.75, y: 0.78, z: -1.35, n: 12 });
        H.chair = B.prop.chair({ x: 0, z: -0.85, ry: 0, col: "#6a3b2a" });
      },
    },
    shots: [0, 1, 2, 3, 4, 5].map((i) => {
      const spec = [
        { expr: "stern", prop: "paper", mode: "stand", fx: "exclaim" },     // war news, he decides
        { expr: "grin", prop: "point", mode: "stand", fx: "bubble" },        // the order
        { expr: "nervous", prop: "hold", mode: "stand", fx: "sweat" },       // 34 bankrupt
        { expr: "neutral", prop: "chin", mode: "sit", fx: "zz" },            // he waits a few years
        { expr: "laugh", prop: "up", mode: "stand", fx: "coin" },            // 100 of 104 paid off
        { expr: "smile", prop: "shrug", mode: "stand", fx: "question" },     // the question
      ][i];
      const sit = spec.mode === "sit";
      return {
        set: "study", beat: i, light: i === 3 ? "lamp" : "interior", steady: true,
        cam: CAM.fit([0.05, 1.45, -1.0], { w: 3.1, a0: -8 + i * 3, a1: -8 + i * 3, elev: 8, dy: 0.75 }),
        act: (S, u, f) => {
          H.clock.time(9 + i * 1.5);
          if (H.globe.sph) H.globe.sph.rotation.y = i * 0.6;
          S.actor("john", { x: 0, z: sit ? -0.85 : -0.55, mode: spec.mode, expr: spec.expr, prop: spec.prop, look: 0.1 });
          if (spec.fx === "bubble") S.fx("label", { x: 0.75, y: 1.95, z: -0.5, w: 0.75, h: 0.3, text: "BUY $1", bg: "#fff6d8", col: "#2a2a2a" });
          else if (spec.fx === "coin") { S.fx("coin", { x: 0.85, y: 1.7, z: -0.5, w: 0.35, h: 0.35 }); S.fx("coin", { x: -0.75, y: 1.55, z: -0.5, w: 0.3, h: 0.3 }); }
          else S.fx(spec.fx, { x: 0.55, y: sit ? 1.45 : 1.85, z: -0.4, w: 0.38, h: 0.42 });
        },
      };
    }),
  };
};
