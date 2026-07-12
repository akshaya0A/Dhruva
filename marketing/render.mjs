// Renders every marketing HTML design to a ready-to-post PNG.
// Usage: node marketing/render.mjs
import puppeteer from "puppeteer-core";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

// width/height are CSS pixels; scale multiplies output resolution.
const ASSETS = [
  { file: "post-1-launch.html", w: 1080, h: 1080, scale: 1, out: "post-1-launch.png" },
  { file: "post-2-transparency.html", w: 1080, h: 1080, scale: 1, out: "post-2-transparency.png" },
  { file: "post-3-spotlight.html", w: 1080, h: 1080, scale: 1, out: "post-3-spotlight.png" },
  { file: "post-4-sources.html", w: 1080, h: 1080, scale: 1, out: "post-4-sources.png" },
  { file: "story-1-launch.html", w: 1080, h: 1920, scale: 1, out: "story-1-launch.png" },
  { file: "story-2-transparency.html", w: 1080, h: 1920, scale: 1, out: "story-2-transparency.png" },
  { file: "story-3-poll.html", w: 1080, h: 1920, scale: 1, out: "story-3-poll.png" },
  // US Letter at 300 dpi: 850×1100 CSS px × 3 = 2550×3300
  { file: "flyer-letter.html", w: 850, h: 1100, scale: 3, out: "flyer-letter-300dpi.png" },
];

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();

for (const a of ASSETS) {
  await page.setViewport({ width: a.w, height: a.h, deviceScaleFactor: a.scale });
  await page.goto("file://" + path.join(here, "src", a.file), { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 250));
  await page.screenshot({ path: path.join(here, "assets", a.out) });
  console.log("rendered", a.out);
}

await browser.close();
