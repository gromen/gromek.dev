import { chromium } from "@playwright/test";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const outputPath = path.join(projectRoot, "public", "og-image-2026.png");

const WIDTH = 1200;
const HEIGHT = 630;

const buildHtml = (logoDataUri: string): string => `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: ${WIDTH}px; height: ${HEIGHT}px; }
  body {
    background: oklch(13.38% 0.032 269.08);
    color: oklch(96% 0.01 269);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .glow {
    position: absolute; inset: 0;
    background:
      radial-gradient(ellipse 60% 70% at 85% 10%, oklch(68.99% 0.123 273.38 / 0.28), transparent 70%),
      radial-gradient(ellipse 50% 60% at 10% 100%, oklch(68% 0.16 195 / 0.18), transparent 70%);
  }
  .content {
    position: relative;
    width: 580px;
    text-align: center;
    display: flex; flex-direction: column; align-items: center; gap: 24px;
  }
  .logo { width: 96px; height: auto; }
  h1 { font-size: 80px; line-height: 1; font-weight: 800; letter-spacing: -0.02em; }
  .tagline {
    font-size: 42px; line-height: 1.2; font-weight: 600;
    color: oklch(68.99% 0.123 273.38);
  }
  .place { font-size: 28px; color: oklch(80% 0.02 269); letter-spacing: 0.02em; }
  .bar {
    position: absolute; left: 0; right: 0; bottom: 0; height: 10px;
    background: linear-gradient(90deg, oklch(68.99% 0.123 273.38), oklch(68% 0.16 195), oklch(72% 0.18 55));
  }
</style>
</head>
<body>
  <div class="glow"></div>
  <div class="content">
    <img class="logo" src="${logoDataUri}" alt="" />
    <h1>Marcin Gromek</h1>
    <p class="tagline">Strony, sklepy i<br />automatyzacje dla firm</p>
    <p class="place">Ostrów Mazowiecka · gromek.dev</p>
  </div>
  <div class="bar"></div>
</body>
</html>`;

const main = async (): Promise<void> => {
  const svg = await fs.readFile(path.join(projectRoot, "public", "mg_logo_trans.svg"));
  const logoDataUri = `data:image/svg+xml;base64,${svg.toString("base64")}`;

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1 });
    await page.setContent(buildHtml(logoDataUri), { waitUntil: "load" });
    await page.screenshot({ path: outputPath, type: "png", clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT } });
    console.log(`OG image saved: ${outputPath}`);
  } finally {
    await browser.close();
  }
};

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
