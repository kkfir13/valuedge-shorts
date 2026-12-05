// node seo/shoot.mjs <jobs.json>   jobs = [{html, png, w, h}]  — screenshots standalone HTML slides with Chromium.
import fs from "node:fs";
import { browser } from "../tools/serve.mjs";
const jobs = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const br = await browser();
const pages = {};
for (const j of jobs) {
  const key = `${j.w}x${j.h}`;
  const pg = pages[key] || (pages[key] = await br.newPage({ viewport: { width: j.w, height: j.h } }));
  await pg.goto("file://" + j.html);
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: j.png, type: "png" });
}
console.log("shot", jobs.length);
await br.close();
