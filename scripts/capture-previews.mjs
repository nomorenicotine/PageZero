import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const repoRoot = 'E:/Antigravity/小红书虚拟电商工作台/github-repo';
const docsDir = path.join(repoRoot, 'docs');
const manifest = JSON.parse(fs.readFileSync(path.join(docsDir, 'templates.json'), 'utf8'));
const previewsDir = path.join(docsDir, 'previews');
fs.mkdirSync(previewsDir, { recursive: true });

const waitMap = {
  '01-editorial-magazine': 2200,
  '02-smoke-multiview-folio': 2400,
  '04-bold-kinetic-folio': 2400,
  '06-paparazza-film': 3600,
  '07-viki-square-studio': 3400,
  '09-fourstripes-interactive': 3400,
  '10-gavril-swiss-screensaver': 3200,
  '11-luna-noir-gallery': 3400,
  '12-jose-prism-archive': 3400,
  '13-red-thread-story': 3800,
};

const task = await createTaskSpace('foliocraft-capture-previews');
const page = task.page('p1');
await page.cdp('Emulation.setDeviceMetricsOverride', {
  width: 1440,
  height: 900,
  deviceScaleFactor: 1,
  mobile: false,
});

const results = [];
for (const item of manifest) {
  const demoAbs = path.join(docsDir, 'templates', item.slug, 'demo.html');
  const fileUrl = pathToFileURL(demoAbs).href;
  const outPath = path.join(previewsDir, `${item.slug}.jpg`);

  await page.goto(fileUrl);
  await new Promise((r) => setTimeout(r, waitMap[item.slug] || 3000));

  if (item.slug === '13-red-thread-story') {
    await page.evaluate(() => window.scrollTo(0, 620));
    await new Promise((r) => setTimeout(r, 800));
  }

  const shot = await page.cdp('Page.captureScreenshot', {
    format: 'jpeg',
    quality: 86,
  });
  fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
  const kb = Math.round(fs.statSync(outPath).size / 1024);
  results.push({ slug: item.slug, kb });
  console.log(`[SHOT] ${item.slug}.jpg (${kb} KB)`);
}

await task.finish({ keep: [] });
console.log('CAPTURE_DONE', JSON.stringify(results));
