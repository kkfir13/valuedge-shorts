// ValuEdge SEO explainer engine. Every frame is a pure function of t (seconds): window.renderAt(t).
// Input: window.FILM (written by seo/make_explainer.py). No Date.now(), no randomness, no state between frames.
(function () {
  const F = window.FILM, W = F.w, H = F.h;
  const LEDGER = F.look === "ledger";  // "ledger" look: navy stage, white data sheet, one highlighter mark per scene
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
  const easeInOut = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (h) => { const d = document.createElement("div"); d.innerHTML = h.trim(); return d.firstChild; };
  const stage = document.getElementById("stage");
  if (F.look) { document.documentElement.classList.add(F.look); document.body.classList.add(F.look); }
  const fmt = (v, d, p) => p >= 0.999 ? d : (d.startsWith("$") ? "$" : "") + v.toFixed((d.split(".")[1] || "").replace(/[^0-9]/g, "").length) + (d.endsWith("%") ? "%" : d.endsWith("×") ? "×" : "");

  // ---------- scene builders: return {el, update(t, local, ev)} ; ev[i] = absolute time of the scene's i-th beat ----------
  const B = {};
  const at = (ev, i) => (i && typeof i === "object") ? i.t : ev[Math.min(i || 0, ev.length - 1)];
  const reveal = (el, t, t0, dy = 26) => { const p = easeOut((t - t0) / (LEDGER ? 0.3 : 0.5)); el.style.opacity = p; el.style.transform = `translateY(${(1 - p) * (LEDGER ? Math.min(dy, 6) : dy)}px)`; };
  const head = (d) => `<div class="kicker">${esc(d.kicker || "")}</div>` + (d.title ? `<h2>${esc(d.title)}</h2>` : "");

  B.hook = (d) => {
    const el = $(`<div class="scene hook"><div class="cam">
      <div class="hookline">${esc(d.title)}</div>
      <div class="vs">
        <div class="card dim"><div class="lab">${esc(d.left.label)}</div><div class="bigq">${esc(d.left.value)}</div>${d.left.lines.map((l) => `<div class="ln bad">${esc(l)}</div>`).join("")}</div>
        <div class="arrow">→</div>
        <div class="card good${d.right.cls ? " " + d.right.cls : ""}"><div class="lab">${esc(d.right.label)}</div><div class="bigv">${esc(d.right.value)}</div>${d.right.lines.map((l) => `<div class="ln">${esc(l)}</div>`).join("")}</div>
      </div></div></div>`);
    const [line, l, a, r] = [el.querySelector(".hookline"), el.querySelector(".card.dim"), el.querySelector(".arrow"), el.querySelector(".card.good")];
    return { el, update(t, ev) { reveal(line, t, ev[0] - 0.25, 18); reveal(l, t, ev[0] - 0.1); reveal(a, t, ev[0] + 0.15, 0); reveal(r, t, ev[0] + 0.3); } };
  };

  B.answer = (d) => {
    const el = $(`<div class="scene"><div class="cam">${head(d)}<div class="big">${esc(d.text)}</div>
      <ol class="steps">${d.items.map((x, i) => `<li><span class="n">${i + 1}</span>${esc(x.text)}</li>`).join("")}</ol></div></div>`);
    const big = el.querySelector(".big"), lis = [...el.querySelectorAll("li")];
    return { el, update(t, ev) {
      reveal(big, t, ev[0]);
      let act = -1; d.items.forEach((x, i) => { const t0 = at(ev, x.at) + (x.delay || 0); reveal(lis[i], t, t0, 18); if (t >= t0) act = i; });
      lis.forEach((li, i) => li.classList.toggle("act", i === act && t < at(ev, d.items[i].at) + 1.6 + (d.items[i].delay || 0)));
    } };
  };

  B.compare = (d) => {
    const col = (c, cls) => `<div class="col ${cls}"><h3>${esc(c.title)}</h3>${c.items.map((x) => `<p>${esc(x.text)}</p>`).join("")}</div>`;
    const el = $(`<div class="scene"><div class="cam">${head(d)}<div class="cols">${col(d.left, "bad")}${col(d.right, "good")}</div></div>${d.source ? `<div class="src">${esc(d.source)}</div>` : ""}</div>`);
    const cols = [...el.querySelectorAll(".col")], ps = [...el.querySelectorAll(".col p")];
    const items = [...d.left.items, ...d.right.items];
    return { el, update(t, ev) {
      cols.forEach((c, i) => reveal(c, t, ev[0] + i * 0.15));
      items.forEach((x, i) => { const t0 = at(ev, x.at) + (x.delay || 0); const p = easeOut((t - t0) / 0.45); ps[i].style.opacity = 0.12 + 0.88 * p; ps[i].style.transform = `translateX(${(1 - p) * -14}px)`; });
    } };
  };

  B.list = (d) => {
    const el = $(`<div class="scene"><div class="cam">${head(d)}<ol class="steps">${d.items.map((x, i) =>
      `<li><span class="n">${i + 1}</span><div>${esc(x.text)}${x.small ? `<small>${esc(x.small)}</small>` : ""}</div></li>`).join("")}</ol></div></div>`);
    const lis = [...el.querySelectorAll("li")];
    return { el, update(t, ev) {
      let act = -1; d.items.forEach((x, i) => { const t0 = at(ev, x.at); const p = easeOut((t - t0) / 0.5); lis[i].style.opacity = 0.18 + 0.82 * p; lis[i].style.transform = `translateY(${(1 - p) * 14}px)`; if (t >= t0) act = i; });
      lis.forEach((li, i) => li.classList.toggle("act", i === act));
    } };
  };

  B.mcp = (d) => {
    const el = $(`<div class="scene"><div class="cam">${head(d)}
      <div class="flow"><div class="node" id="n0"><b>${esc(d.nodes[0][0])}</b><span>${esc(d.nodes[0][1])}</span></div>
      <div class="pipe"><i></i><i></i></div>
      <div class="node hl" id="n1"><b>${esc(d.nodes[1][0])}</b><span>${esc(d.nodes[1][1])}</span></div>
      <div class="pipe"><i></i><i></i></div>
      <div class="node" id="n2"><b>${esc(d.nodes[2][0])}</b><span>${esc(d.nodes[2][1])}</span></div></div>
      <div class="note">${esc(d.note || "")}</div></div></div>`);
    const nodes = [...el.querySelectorAll(".node")], pipes = [...el.querySelectorAll(".pipe")], note = el.querySelector(".note");
    return { el, update(t, ev) {
      nodes.forEach((n, i) => reveal(n, t, ev[0] + i * 0.35, 20));
      pipes.forEach((p, i) => {
        const t0 = ev[0] + 0.9 + i * 0.3, k = clamp((t - t0) / 0.6); p.style.setProperty("--w", k);
        const dots = p.querySelectorAll("i"); dots.forEach((dt, j) => { const ph = ((t - t0) * 0.55 + j * 0.5) % 1; dt.style.left = `${(j ? 1 - ph : ph) * 100}%`; dt.style.opacity = k * (j ? 0.55 : 1); });
      });
      reveal(note, t, at(ev, d.note_at || 1));
    } };
  };

  B.prompt = (d) => {
    const rows = (d.rows || []).map((r) => `<tr class="${r.cls || ""}"><td>${esc(r.label)}</td><td class="v">${esc(r.value)}</td><td class="nt">${esc(r.note || "")}</td></tr>`).join("");
    const el = $(`<div class="scene ${rows ? "withres" : "solo"}"><div class="cam">${head(d)}<div class="chat"><div class="you">You</div><div class="typed"><span class="tx"></span><span class="caret"></span></div></div>
      ${rows ? `<div class="result"><div class="rlab">${esc(d.result_label || "Connector returned")}</div><table>${rows}</table></div>` : ""}</div>${d.source ? `<div class="src">${esc(d.source)}</div>` : ""}</div>`);
    const tx = el.querySelector(".tx"), caret = el.querySelector(".caret"), chat = el.querySelector(".chat"), res = el.querySelector(".result"), trs = [...el.querySelectorAll("tr")];
    const full = d.prompt, typeDur = d.type_s || Math.min(3.2, 0.028 * full.length + 0.6);
    return { el, update(t, ev) {
      reveal(chat, t, ev[0] - 0.1, 14);
      const k = clamp((t - ev[0] - 0.15) / typeDur); tx.textContent = full.slice(0, Math.round(full.length * k));
      caret.style.opacity = k < 1 ? 1 : (Math.floor(t * 2.2) % 2 ? 0 : 1);
      if (res) { const r0 = at(ev, d.rows[0].at); reveal(res, t, r0 - 0.2, 16);
        let act = -1; d.rows.forEach((r, i) => { const t0 = at(ev, r.at) + (r.delay || 0); const p = easeOut((t - t0) / 0.45); trs[i].style.opacity = p; trs[i].style.transform = `translateX(${(1 - p) * 20}px)`; if (t >= t0) act = i; });
        trs.forEach((tr, i) => tr.classList.toggle("act", i === act)); }
    } };
  };

  B.chart = (d) => {
    const xs = d.closes, n = xs.length, x2 = d.closes2 || [], pad = d.pad ?? 4, zs = d.zones || [], zv = zs.flatMap((z) => [z.lo, z.hi]), fvv = d.fv == null ? [] : [d.fv], lo = Math.min(...xs, ...x2, ...fvv, ...zv) - pad, hi = Math.max(...xs, ...x2, ...fvv, ...zv) + (d.pad_hi ?? pad);
    const cw = 1500, ch = d.ch || 430, X = (i) => (i / (n - 1)) * cw, Y = (v) => ch - ((v - lo) / (hi - lo)) * ch;
    let path = ""; xs.forEach((v, i) => path += (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1));
    let path2 = ""; const X2 = (i) => (i / Math.max(1, x2.length - 1)) * cw; x2.forEach((v, i) => path2 += (i ? "L" : "M") + X2(i).toFixed(1) + " " + Y(v).toFixed(1));
    const below = d.label_below ? !x2.length || x2[x2.length - 1] <= xs[n - 1] : x2.length && x2[x2.length - 1] > xs[n - 1];
    const tstep = (d.unit !== undefined ? [1, 2, 5] : []).concat([10, 20, 25, 50, 100, 200, 250, 500, 1000]).find((k) => (hi - lo) / k <= 8) || 1000;
    const ticks = []; for (let v = Math.ceil(lo / tstep) * tstep; v <= hi; v += tstep) ticks.push(v);
    const el = $(`<div class="scene"><div class="cam">${head(d)}<div class="chartbox"><svg width="${cw + 120}" height="${ch + 50}" viewBox="-80 -10 ${cw + 120} ${ch + 50}">
      ${ticks.map((v) => `<line x1="0" x2="${cw}" y1="${Y(v)}" y2="${Y(v)}" class="grid"/><text x="-16" y="${Y(v) + 8}" class="tick" text-anchor="end">${v < 0 ? "−" : ""}${d.unit ?? "$"}${Math.abs(v).toLocaleString("en-US")}</text>`).join("")}
      <text x="0" y="${ch + 40}" class="tick">${esc(d.from_label)}</text><text x="${cw}" y="${ch + 40}" class="tick" text-anchor="end">${esc(d.to_label)}</text>
      ${x2.length ? `<path d="${path2}" class="price2" pathLength="1000"/><g class="pt2"><circle cx="${X2(x2.length - 1)}" cy="${Y(x2[x2.length - 1])}" r="10" class="dot2"/><text x="${X2(x2.length - 1) - 22}" y="${Y(x2[x2.length - 1]) + (below ? -24 : 50)}" class="ptxt2" text-anchor="end">${x2.length && d.legend ? "" : esc(d.label2 || "")}</text>${d.legend ? `<line x1="30" x2="80" y1="64" y2="64" class="lg2"/><text x="96" y="75" class="ptxt2">${esc(d.label2 || "")}</text>` : ""}</g>` : ""}
      ${zs.map((z) => `<g class="zone ${z.cls || ""}"><rect x="0" width="${cw}" y="${Y(z.hi)}" height="${Y(z.lo) - Y(z.hi)}" class="zrect"/><text x="${z.right ? cw - 14 : 14}" y="${z.inside ? Y(z.hi) + 40 : z.below ? Y(z.lo) + 38 : Y(z.hi) - 14}" class="ztxt"${z.right ? ' text-anchor="end"' : ""}>${esc(z.label)}</text></g>`).join("")}
      <path d="${path}" class="price" pathLength="1000"/>
      <g class="fv">${d.fv == null ? "" : `<line x1="0" x2="${cw}" y1="${Y(d.fv)}" y2="${Y(d.fv)}" class="fvline"/><text x="${d.fv_label_right ? cw - 14 : 14}" y="${Y(d.fv) - 18}" class="fvtxt"${d.fv_label_right ? ' text-anchor="end"' : ""}>${esc(d.fv_label)}</text>`}</g>
      <g class="pt"><circle cx="${X(n - 1)}" cy="${Y(xs[n - 1])}" r="11" class="dot"/><text x="${X(n - 1) - 22}" y="${Y(xs[n - 1]) + (below ? 50 : -24)}" class="ptxt" text-anchor="end">${x2.length && d.legend ? "" : esc(d.price_label)}</text>${x2.length && d.legend ? `<line x1="30" x2="80" y1="16" y2="16" class="lg1"/><text x="96" y="27" class="ptxt" style="fill:#e8f3f0">${esc(d.price_label)}</text>` : ""}</g>
    </svg></div></div>${d.source ? `<div class="src">${esc(d.source)}</div>` : ""}</div>`);
    const p = el.querySelector(".price"), fv = el.querySelector(".fv"), pt = el.querySelector(".pt"), box = el.querySelector(".chartbox");
    const p2 = el.querySelector(".price2"), pt2 = el.querySelector(".pt2"), zg = [...el.querySelectorAll(".zone")];
    return { el, update(t, ev) {
      reveal(box, t, ev[0] - 0.2, 12);
      const k = easeInOut((t - ev[0]) / (d.draw_s || 2.6)); p.style.strokeDashoffset = 1000 * (1 - k);
      zg.forEach((g, i) => g.style.opacity = easeOut((t - at(ev, zs[i].at)) / 0.6));
      fv.style.opacity = d.fv === undefined || d.fv === null ? 0 : easeOut((t - at(ev, d.fv_at)) / 0.5); pt.style.opacity = easeOut((t - at(ev, d.price_at)) / 0.5);
      if (p2) { const t2 = d.s2_at ? at(ev, d.s2_at) : ev[0]; const k2 = easeInOut((t - t2) / (d.draw_s || 2.6)); p2.style.strokeDashoffset = 1000 * (1 - k2); pt2.style.opacity = easeOut((t - (d.label2_at ? at(ev, d.label2_at) : t2 + (d.draw_s || 2.6))) / 0.5); }
    } };
  };

  B.bars = (d) => {
    const mx = Math.max(...d.bars.map((b) => Math.abs(b.value))) * 1.08;
    const el = $(`<div class="scene"><div class="cam">${head(d)}<div class="bars${d.compact ? " compact" : ""}">${d.bars.map((b) =>
      `<div class="bar ${b.cls || ""}"><div class="l">${esc(b.label)}</div><div class="t"><div class="f"></div></div><div class="val"></div></div>`).join("")}</div>
      ${d.formula ? `<div class="formula">${esc(d.formula)}</div>` : ""}</div>${d.source ? `<div class="src">${esc(d.source)}</div>` : ""}</div>`);
    const bs = [...el.querySelectorAll(".bar")], fm = el.querySelector(".formula");
    return { el, update(t, ev) {
      let act = -1;
      d.bars.forEach((b, i) => { const t0 = at(ev, b.at) + (b.delay || 0); const p = easeOut((t - t0) / 0.9);
        bs[i].style.opacity = 0.15 + 0.85 * easeOut((t - t0) / 0.3); bs[i].querySelector(".f").style.width = `${(100 * Math.abs(b.value) / mx) * p}%`;
        (bs[i].querySelector(".val .hlt") || bs[i].querySelector(".val")).textContent = t >= t0 ? fmt(b.value * p, b.display, p) : ""; if (t >= t0) act = i; });
      bs.forEach((b, i) => b.classList.toggle("act", i === act));
      if (fm) reveal(fm, t, at(ev, d.formula_at), 10);
    } };
  };

  B.range = (d) => {
    const lo = d.axis[0], hi = d.axis[1], P = (v) => ((v - lo) / (hi - lo)) * 100;
    const el = $(`<div class="scene"><div class="cam">${head(d)}<div class="range">
      <div class="axis"></div><div class="band" style="left:${P(d.low)}%;width:${P(d.high) - P(d.low)}%"></div>
      <div class="mk lowk" style="left:${P(d.low)}%"><b>$${d.low.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</b><span>${esc(d.low_label)}</span></div>
      <div class="mk highk" style="left:${P(d.high)}%"><b>$${d.high.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</b><span>${esc(d.high_label)}</span></div>
      <div class="pin fvk" style="left:${P(d.fv)}%"><i></i><b>$${d.fv.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</b><span>${esc(d.fv_label)}</span></div>
      <div class="pin pxk" style="left:${P(d.price)}%"><i></i><b>$${d.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</b><span>${esc(d.price_label)}</span></div>
      </div><table class="facts">${d.rows.map((r) => `<tr><td>${esc(r.label)}</td><td class="v">${esc(r.value)}</td><td class="nt">${esc(r.note || "")}</td></tr>`).join("")}</table></div>
      ${d.source ? `<div class="src">${esc(d.source)}</div>` : ""}</div>`);
    const band = el.querySelector(".band"), mks = [...el.querySelectorAll(".mk")], fv = el.querySelector(".fvk"), px = el.querySelector(".pxk"), trs = [...el.querySelectorAll(".facts tr")], box = el.querySelector(".range");
    return { el, update(t, ev) {
      reveal(box, t, ev[0] - 0.2, 10);
      const b0 = at(ev, d.band_at); band.style.transform = `scaleX(${easeOut((t - b0) / 0.8)})`; mks.forEach((m) => m.style.opacity = easeOut((t - b0 - 0.4) / 0.4));
      reveal(fv, t, at(ev, d.fv_at), -16); reveal(px, t, at(ev, d.price_at), -16);
      d.rows.forEach((r, i) => reveal(trs[i], t, at(ev, r.at) + (r.delay || 0), 10));
    } };
  };

  B.end = (d) => {
    const el = $(`<div class="scene end"><div class="cam"><div class="lock"><img src="${d.logo}"/><span>ValuEdge</span></div>
      <div class="endline">${esc(d.line)}</div><div class="endurl">${esc(d.url)}</div><div class="endfine">${esc(d.fine || "")}</div></div></div>`);
    const parts = [...el.querySelectorAll(".lock,.endline,.endurl,.endfine")];
    return { el, update(t, ev) { parts.forEach((p, i) => reveal(p, t, ev[0] + i * 0.3, 14)); } };
  };

  B.cta = (d) => {
    const el = $(`<div class="scene cta"><div class="cam">
      <div class="kicker">${esc(d.kicker || "Try it on your own list")}</div><h2>${esc(d.title)}</h2>
      <div class="ctagrid"><ol class="ctasteps">${d.steps.map((x, i) => `<li><span class="n">${i + 1}</span><div>${esc(x.text)}${x.small ? `<small>${esc(x.small)}</small>` : ""}</div></li>`).join("")}</ol>
      <div class="ctabox"><div class="ctalab">${esc(d.url_label || "Start free")}</div><div class="ctaurl">${esc(d.url)}</div><div class="ctanote">${esc(d.note || "")}</div></div></div></div></div>`);
    const h = el.querySelector("h2"), lis = [...el.querySelectorAll(".ctasteps li")], box = el.querySelector(".ctabox");
    return { el, update(t, ev) {
      reveal(h, t, ev[0] - 0.1, 14);
      d.steps.forEach((x, i) => reveal(lis[i], t, at(ev, x.at) + (x.delay || 0), 16));
      const b0 = at(ev, d.box_at || 0); reveal(box, t, b0, 0); box.style.transform = `scale(${0.94 + 0.06 * easeOut((t - b0) / 0.5)})`;
      box.classList.toggle("pulse", t > b0 + 0.6);
    } };
  };

  if (LEDGER) B.hook = (d) => {
    const rows = d.rows.map((r) => `<div class="hrow ${r.head ? "head" : ""}"><span>${esc(r.label)}</span><span class="v ${r.cls || ""}">${esc(r.value)}</span></div>`).join("");
    const el = $(`<div class="scene hook"><div class="cam"><div class="hookline">${esc(d.title)}</div>
      <div class="hooksheet">${rows}${d.note ? `<div class="hnote">${esc(d.note)}</div>` : ""}</div></div></div>`);
    const line = el.querySelector(".hookline"), sh = el.querySelector(".hooksheet"), rs = [...el.querySelectorAll(".hrow")];
    return { el, update(t, ev) { reveal(line, t, ev[0] - 0.25); reveal(sh, t, ev[0] - 0.1); rs.forEach((r, i) => reveal(r, t, ev[0] + i * 0.12)); } };
  };

  // ledger layout: heading in a left rail, everything else on a white data sheet; marks = highlighter sweeps on cue
  const sheetify = (b, d) => {
    const marks = [];
    if (d.rows) { const vs = b.el.querySelectorAll("tr td.v, .hrow .v"); d.rows.forEach((r, i) => { if (r.mark_at && vs[i]) marks.push({ el: vs[i], t: r.mark_at.t }); }); }
    if (d.bars) { const vs = b.el.querySelectorAll(".bar .val"); d.bars.forEach((r, i) => { if (r.mark_at && vs[i]) marks.push({ el: vs[i], t: r.mark_at.t }); }); }
    marks.forEach((m) => { const sp = document.createElement("span"); sp.className = "hlt"; while (m.el.firstChild) sp.appendChild(m.el.firstChild); m.el.appendChild(sp); m.el = sp; });
    const cam = b.el.querySelector(".cam");
    if (["hook", "end", "cta"].indexOf(d.type) < 0) {
      const sheet = $(`<div class="sheet"></div>`);
      [...cam.children].filter((c) => !c.matches(".kicker,h2")).forEach((c) => sheet.appendChild(c));
      cam.appendChild(sheet);
      if (d.rail_title && !cam.querySelector("h2")) { const h = $(`<h2>${esc(d.rail_title)}</h2>`); const k = cam.querySelector(".kicker"); k ? k.after(h) : cam.prepend(h); }
      if (d.aside) { const a = $(`<div class="aside"><b>${esc(d.aside.value)}</b><span>${esc(d.aside.label)}</span></div>`); cam.appendChild(a); b.aside = { el: a, t: d.aside.at ? d.aside.at.t : null }; }
      const src = b.el.querySelector(":scope > .src"); if (src) sheet.appendChild(src);
    }
    b.marks = marks;
  };
  // ---------- build ----------
  const scenes = F.scenes.map((s) => { const b = B[s.type](s.data); if (LEDGER) sheetify(b, Object.assign({ type: s.type }, s.data)); b.el.style.zIndex = 10; stage.appendChild(b.el); return Object.assign(b, s); });
  const top = $(`<div class="top"><span class="brand"><img src="${F.logo}"/>ValuEdge</span><span class="chap"></span><span class="pills">${
    Array.from({ length: F.steps }, (_, i) => `<i>${i + 1}</i>`).join("")}</span></div>`);
  stage.appendChild(top);
  const chap = top.querySelector(".chap"), pills = [...top.querySelectorAll(".pills i")];
  const cap = $(`<div class="cap"><div class="capbox"></div></div>`); stage.appendChild(cap);
  const capbox = cap.querySelector(".capbox");
  let thumb = null;
  if (F.thumb) {
    const T = F.thumb, spark = T.spark || [];
    let sp = ""; if (spark.length > 1) { const lo = Math.min(...spark), hi = Math.max(...spark), X = (i) => (i / (spark.length - 1)) * 760, Y = (v) => 300 - ((v - lo) / ((hi - lo) || 1)) * 300;
      sp = `<svg class="tspark" width="760" height="300" viewBox="0 0 760 300"><path d="${spark.map((v, i) => (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1)).join("")}"/></svg>`; }
    thumb = $(`<div class="thumbcard ${T.tone || ""}"><div class="tleft"><div class="twords">${T.words.split(" ").map((w) => `<span>${esc(w)}</span>`).join("")}</div>
      ${T.tag ? `<div class="ttag">${esc(T.tag)}</div>` : ""}</div>
      <div class="tright"><div class="tfig">${esc(T.figure)}</div><div class="tfignote">${esc(T.figure_note || "")}</div>${sp}</div>
      <div class="tbrand"><img src="${F.logo}"/>ValuEdge</div></div>`);
    stage.appendChild(thumb);
  }
  const TR = 0.32;

  window.renderAt = function (t) {
    if (thumb) { const k = clamp((t - (F.thumb_until - 0.3)) / 0.4); thumb.style.display = k >= 1 ? "none" : "flex"; thumb.style.opacity = 1 - easeOut(k); thumb.style.transform = `scale(${1 + 0.04 * easeOut(k)})`; }
    scenes.forEach((s, i) => {
      const vis = t >= s.start && t < s.end;
      s.el.style.display = vis ? "block" : "none"; if (!vis) return;
      const pin = clamp((t - s.start) / (LEDGER ? 0.18 : TR)), first = i === 0;
      s.el.style.opacity = first ? 1 : easeOut(pin);
      s.el.style.zIndex = 10 + i;
      if (!LEDGER) {  // dark look: blur-through + slow push-in. Ledger look: plain cut with a short dissolve, no camera move
        s.el.style.filter = first || pin >= 1 ? "none" : `blur(${(1 - easeOut(pin)) * 10}px)`;
        const prog = clamp((t - s.start) / Math.max(1, s.end - s.start));
        s.el.querySelector(".cam").style.transform = `scale(${1 + 0.035 * prog + (first ? 0 : (1 - easeOut(pin)) * 0.02)})`;
      }
      s.update(t, s.ev);
      (s.marks || []).forEach((m) => m.el.style.setProperty("--m", easeInOut((t - m.t) / 0.45).toFixed(3)));
      if (s.aside) reveal(s.aside.el, t, s.aside.t == null ? s.start + 0.4 : s.aside.t, 0);
    });
    // previous scene stays under the incoming one during its blur-through
    scenes.forEach((s, i) => { if (i + 1 < scenes.length && t >= s.end && t < s.end + TR) { s.el.style.display = "block"; s.el.style.zIndex = 9; s.update(t, s.ev); } });
    // top bar
    let c = null; F.chapters.forEach((x) => { if (t >= x.t) c = x; });
    chap.textContent = c ? c.title : ""; top.style.opacity = easeOut((t - 0.4) / 0.6) * (t > F.end_card_at ? clamp(1 - (t - F.end_card_at) / 0.4) : 1);
    pills.forEach((p, i) => { p.className = c && c.step ? (i + 1 < c.step ? "done" : i + 1 === c.step ? "on" : "") : ""; });
    // captions: one phrase at a time, the spoken word highlighted
    let ph = null; for (const p of F.phrases) { if (t >= p.s - 0.05 && t < p.e + 0.25) { ph = p; } }
    if (!ph || t > F.end_card_at + 0.2) { cap.style.opacity = 0; } else {
      cap.style.opacity = 1;
      if (capbox.dataset.k !== String(ph.s)) { capbox.dataset.k = String(ph.s); capbox.innerHTML = ph.words.map((w) => `<span>${esc(F.words[w].w)}</span>`).join(" "); }
      [...capbox.children].forEach((sp, j) => { const w = F.words[ph.words[j]]; sp.className = t >= w.s ? (t < w.e + 0.05 ? "now" : "said") : ""; });
    }
  };
  window.ready = true;
})();
