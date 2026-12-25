// Draw public/social.png and public/apple-touch-icon.png from the built site.
// Run after `npm run build`, with Google Chrome installed.
import { readFile } from "node:fs/promises";
import { preview } from "astro";
import { chromium } from "playwright";
import sharp from "sharp";

await sharp(await readFile("public/favicon.svg"), { density: 216 })
  .resize(180)
  .flatten({ background: "#16181d" })
  .png()
  .toFile("public/apple-touch-icon.png");

const server = await preview({ root: ".", server: { port: 4399, host: "127.0.0.1" }, logLevel: "error" });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
  await page.goto(`http://127.0.0.1:${server.port}/`);
  await page.evaluate(() => {
    document.body.innerHTML = `<div><h1>Λlisue</h1><p lang="ja">ありすえ</p></div>`;
  });
  await page.addStyleTag({
    content: `
      body { max-width: none; height: 630px; padding: 0; display: grid; place-content: center; text-align: center }
      h1 { font-size: 190px; line-height: 1.1 }
      p { margin: 12px auto 0; font-size: 44px }`,
  });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "public/social.png" });
} finally {
  await browser.close();
  await server.stop();
}
