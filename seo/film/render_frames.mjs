// node seo/film/render_frames.mjs <film.html> <outdir> <fps> <from> <to>   — renders frames [from, to) as JPEGs.
// Run one process per worker with disjoint ranges; frames are pure functions of t so workers can start anywhere.
import fs from "node:fs";
import { browser } from "../../tools/serve.mjs";
const [html, out, fps, from, to] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const br = await browser();
const pg = await br.newPage({ viewport: { width: 1920, height: 1080 } });
pg.on("pageerror", (e) => console.log("[err]", e.message));
await pg.goto("file://" + html);
await pg.waitForFunction(() => window.ready, null, { timeout: 60000 });
await pg.evaluate(() => document.fonts.ready);
const t0 = Date.now(); let n = 0;
for (let f = +from; f < +to; f++) {
  const file = `${out}/f${String(f).padStart(5, "0")}.jpg`;
  if (fs.existsSync(file)) continue;
  await pg.evaluate((t) => window.renderAt(t), f / +fps);
  for (let a = 0; a < 3; a++) { try { await pg.screenshot({ path: file, type: "jpeg", quality: 92, timeout: 20000 }); break; } catch (e) { if (a === 2) throw e; } }
  if (++n % 300 === 0) console.log(`${from}-${to}: ${n} frames, ${((Date.now() - t0) / n).toFixed(0)} ms/frame`);
}
console.log("done", from, to, n);
await br.close();
