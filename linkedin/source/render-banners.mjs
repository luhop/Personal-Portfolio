// Rendert LinkedIn-Banner (1584x396) und das OG-Bild (1200x630) aus HTML.
// Aufruf (braucht playwright-core): node render-banners.mjs <ordner-mit-bg-webp> <ausgabeordner> <og.png>
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const [, , genDir, outDir, ogOut] = process.argv;
fs.mkdirSync(outDir, { recursive: true });

// Hintergründe liegen als WebP in linkedin/source (Endung wird ersetzt)
const dataUrl = (f) => 'data:image/webp;base64,' + fs.readFileSync(path.join(genDir, f.replace('.png', '.webp'))).toString('base64');

const fonts = `<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500&family=JetBrains+Mono:wght@500&display=block" rel="stylesheet">`;

const base = (w, h, bg, pos, body, extraCss = '') => `<!doctype html><html><head><meta charset="utf-8">${fonts}<style>
  *{margin:0;box-sizing:border-box}
  html,body{width:${w}px;height:${h}px;overflow:hidden}
  body{position:relative;background:url(${bg}) ${pos}/cover no-repeat;font-family:'Space Grotesk',sans-serif}
  .label{font-family:'JetBrains Mono',monospace;font-size:15px;letter-spacing:.1em;text-transform:uppercase}
  ${extraCss}
</style></head><body>${body}</body></html>`;

// Profilfoto liegt unten links (~ x 0–380): Text startet rechts davon und sitzt oben.
const banners = [
  {
    file: 'banner-01-blau.png',
    bg: 'bg-blau.png',
    pos: 'right 30%',
    body: `<div style="position:absolute;left:430px;top:96px;color:#fff;width:820px">
      <p class="label" style="opacity:.82;margin-bottom:22px">Design · Agentic Coding · Projektleitung</p>
      <h1 style="font-size:54px;line-height:1.02;letter-spacing:-.03em;font-weight:500">Halb Designer, halb Entwickler.<br>Ganz pragmatisch.</h1>
    </div>`,
  },
  {
    file: 'banner-02-dunkel.png',
    bg: 'bg-dunkel.png',
    pos: 'right 40%',
    body: `<div style="position:absolute;left:430px;top:82px;color:#EEF0FF;width:760px">
      <p class="label" style="color:#7C8BFF;margin-bottom:22px">Agentic Coding · Design · Finanzen</p>
      <h1 style="font-size:54px;line-height:1.02;letter-spacing:-.03em;font-weight:500">Ich baue mit Agenten,<br>was gestern Handarbeit war.</h1>
    </div>`,
  },
  {
    file: 'banner-03-papier.png',
    bg: 'bg-papier.png',
    pos: 'right 45%',
    body: `<div style="position:absolute;left:430px;top:82px;color:#1C1D2B;width:600px;text-shadow:0 0 12px #F6F5F0,0 0 4px #F6F5F0">
      <p class="label" style="color:#2B2EFF;margin-bottom:22px">Design · Finanzen · Projektleitung</p>
      <h1 style="font-size:54px;line-height:1.02;letter-spacing:-.03em;font-weight:500">Erst verstehen.<br>Dann besser machen.</h1>
    </div>`,
  },
];

const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });

async function render(html, w, h, out) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.screenshot({ path: out, type: 'png' });
  await page.close();
  console.log(out);
}

for (const b of banners) {
  await render(base(1584, 396, dataUrl(b.bg), b.pos, b.body), 1584, 396, path.join(outDir, b.file));
}

// Social-Vorschau der Website
await render(
  base(1200, 630, dataUrl('bg-blau.png'), 'right center', `<div style="position:absolute;left:72px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;color:#fff;width:720px">
    <p class="label" style="opacity:.82;margin-bottom:28px">Lukas Hoppenberg</p>
    <h1 style="font-size:72px;line-height:1;letter-spacing:-.035em;font-weight:500">Ich baue die Werkzeuge, die Teams wirklich benutzen.</h1>
    <p class="label" style="opacity:.82;margin-top:36px">Sales Operations · Internal Tooling · KI</p>
  </div>`),
  1200,
  630,
  ogOut,
);

await browser.close();
