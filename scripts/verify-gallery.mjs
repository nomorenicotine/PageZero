import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const repoRoot = 'E:/Antigravity/小红书虚拟电商工作台/github-repo';
const indexAbs = path.join(repoRoot, 'docs', 'index.html');
const qaDir = path.join(repoRoot, 'qa-shots');
fs.mkdirSync(qaDir, { recursive: true });

const task = await createTaskSpace('foliocraft-verify-gallery');
const page = task.page('p1');
await page.cdp('Emulation.setDeviceMetricsOverride', {
  width: 1440,
  height: 900,
  deviceScaleFactor: 1,
  mobile: false,
});

await page.goto(pathToFileURL(indexAbs).href);
await new Promise((r) => setTimeout(r, 1200));

const desktopCheck = await page.evaluate(() => {
  const imgs = Array.from(document.querySelectorAll('#galleryGrid img'));
  const broken = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src);
  const cards = document.querySelectorAll('#galleryGrid .card').length;
  const overflowX = document.documentElement.scrollWidth > window.innerWidth;
  return { cards, imgCount: imgs.length, broken, overflowX };
});

const heroShot = await page.cdp('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(path.join(qaDir, 'gallery-hero.png'), Buffer.from(heroShot.data, 'base64'));

await page.evaluate(() => window.scrollTo(0, 760));
await new Promise((r) => setTimeout(r, 500));
const cardsShot = await page.cdp('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(path.join(qaDir, 'gallery-cards.png'), Buffer.from(cardsShot.data, 'base64'));

// Test EN toggle + category filter + restore
await page.click('#langToggle');
await new Promise((r) => setTimeout(r, 250));
const enHeadline = await page.evaluate(() => document.querySelector('.hero h1').textContent.trim());
await page.click('#langToggle');
await new Promise((r) => setTimeout(r, 250));

// Open sandbox modal on 3D flagship card
await page.click('[data-preview-slug="13-red-thread-story"]');
await new Promise((r) => setTimeout(r, 2600));
const modalShot = await page.cdp('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(path.join(qaDir, 'gallery-modal.png'), Buffer.from(modalShot.data, 'base64'));
await page.click('#modalClose');
await new Promise((r) => setTimeout(r, 300));

// Mobile 390x844 check
await page.cdp('Emulation.setDeviceMetricsOverride', {
  width: 390,
  height: 844,
  deviceScaleFactor: 2,
  mobile: true,
});
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 400));
const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
const mobileShot = await page.cdp('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(path.join(qaDir, 'gallery-mobile.png'), Buffer.from(mobileShot.data, 'base64'));

await task.finish({ keep: [] });
console.log('GALLERY_QA', JSON.stringify({ desktopCheck, enHeadline, mobileOverflow }));
