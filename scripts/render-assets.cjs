// Render the PWA icons, the install-dialog screenshots and the link preview with Playwright and Chromium:
//   node scripts/render-assets.cjs
// Icons come from the brand SVGs; the screenshots and the link preview's phone come from the app itself,
// with a demo state.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const PUBLIC = path.join(__dirname, '..', 'public');
const ICONS = path.join(PUBLIC, 'icons');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain' };

function serve() {
  const server = http.createServer((request, response) => {
    const file = path.join(PUBLIC, decodeURIComponent(new URL(request.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
    if (!file.startsWith(PUBLIC) || !fs.existsSync(file)) { response.writeHead(404); response.end(); return; }
    response.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(response);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

const svg = (name) => fs.readFileSync(path.join(PUBLIC, 'brand', name), 'utf8');

// A full-bleed square with the emblem inside the central safe zone, for platforms that mask icons.
const bleed = (size) => `<html><body style="margin:0;background:#0B0B0B;width:${size}px;height:${size}px;display:grid;place-items:center">
  <div style="width:${Math.round(size * 0.66)}px">${svg('dragon-connector-emblem.svg').replace('<svg ', '<svg width="100%" ')}</div></body></html>`;

const preview = (phone) => `<!doctype html><html lang="en"><head><link rel="stylesheet" href="/styles/app.css"><style>
  body { position: relative; width: 1200px; height: 630px; overflow: hidden; }
  .grid { position: absolute; inset: 0; background: linear-gradient(var(--line) 1px, transparent 1px) 0 0 / 64px 64px, linear-gradient(90deg, var(--line) 1px, transparent 1px) 0 0 / 64px 64px; opacity: 0.35; }
  .copy { position: absolute; left: 64px; top: 62px; width: 710px; }
  .copy > svg { width: 340px; height: auto; }
  .eyebrow { margin-top: 44px; font-size: 19px; }
  h1 { margin-top: 14px; font: 700 60px/1.06 var(--body); letter-spacing: -0.02em; text-transform: none; }
  .lede { max-width: 650px; margin-top: 20px; color: var(--muted); font: 400 25px/1.42 var(--body); }
  .url { position: absolute; left: 64px; bottom: 44px; font: 600 17px/1 var(--mono); letter-spacing: 0.12em; color: var(--gold); }
  .phone { position: absolute; right: 64px; top: 58px; width: 330px; height: 508px; border: 1px solid var(--line-strong); border-radius: 30px; overflow: hidden; background: var(--obsidian); box-shadow: 0 30px 80px #000; }
  .phone img { width: 100%; }
</style></head><body><div class="grid"></div>
  <div class="copy">${svg('dragon-connector-logo-horizontal.svg')}<p class="eyebrow">Da Nang / 001 · Canceled</p>
    <h1>The event was canceled.<br>The app stays open.</h1>
    <p class="lede">Find teammates, read the guides and earn XP. Installs on any phone and works offline.</p></div>
  <p class="url">DRAGONCONNECTOR.COM/APP</p>
  <div class="phone"><img src="data:image/png;base64,${phone}" alt=""></div></body></html>`;

async function demoState() {
  const { initialState } = await import(pathToFileURL(path.join(PUBLIC, 'src/lib/store.js')));
  const { applyProgress } = await import(pathToFileURL(path.join(PUBLIC, 'src/lib/game.js')));
  const { seedThreads } = await import(pathToFileURL(path.join(PUBLIC, 'src/data/threads.js')));
  const { SAMPLE_PROFILES } = await import(pathToFileURL(path.join(PUBLIC, 'src/data/people.js')));
  const at = Date.parse('2026-12-20T10:00:00+07:00');
  const state = initialState(at);
  Object.assign(state, {
    welcomed: true,
    tourDone: true,
    passCode: 'DC-7KQ4-M2XP',
    profile: { ...state.profile, name: 'Alex Tran', email: 'alex@example.com', role: 'mobile', skills: ['Kotlin', 'React Native', 'Mobile Wallet Adapter'], tracks: ['mobile'], lookingFor: 'team', languages: ['Vietnamese', 'English'], formats: ['A'] },
    guidesRead: ['first-steps'],
    bookmarks: ['A1-0830', 'A1-1745', 'A2-1645'],
    visited: { home: true, team: true, map: true, prizes: true, sponsors: true, 'docs/rules': true },
  });
  for (const thread of seedThreads()) state.threads[thread.id] = { ...thread, unread: 0, readAt: at };
  const [mate] = SAMPLE_PROFILES;
  state.threads[`dm-${mate.id}`] = { id: `dm-${mate.id}`, kind: 'dm', with: mate.id, title: mate.name, unread: 0, messages: [{ id: 'm1', from: 'me', at, text: 'Hi! Want to build together?' }] };
  applyProgress(state, at);
  return state;
}

(async () => {
  fs.mkdirSync(ICONS, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const icon = async (file, size, markup, transparent) => {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(markup);
    await page.screenshot({ path: path.join(ICONS, file), omitBackground: transparent });
    console.log(`wrote public/icons/${file}`);
  };
  const tile = (size) => `<html><body style="margin:0">${svg('dragon-connector-icon.svg').replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`;
  await icon('icon-192.png', 192, tile(192), true);
  await icon('icon-512.png', 512, tile(512), true);
  await icon('icon-maskable-512.png', 512, bleed(512), false);
  await icon('apple-touch-icon.png', 180, bleed(180), false);

  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}/`;
  const state = JSON.stringify(await demoState());
  const shots = [
    { file: 'screenshot-narrow.png', viewport: { width: 390, height: 844 }, scale: 2, hash: '#/' },
    { file: 'screenshot-wide.png', viewport: { width: 1440, height: 900 }, scale: 1, hash: '#/team', from: 'Sample profiles' },
  ];
  const photograph = async (shot) => {
    const context = await browser.newContext({ viewport: shot.viewport, deviceScaleFactor: shot.scale, serviceWorkers: 'block' });
    await context.route((url) => !url.href.startsWith(base), (route) => route.abort()); // the live services stay out of it
    await context.addInitScript((saved) => { localStorage.setItem('dragonconnector:v1', saved); }, state);
    const view = await context.newPage();
    await view.goto(base + shot.hash);
    await view.waitForSelector('#view h1');
    await view.evaluate(() => document.fonts.ready);
    if (shot.from) await view.getByRole('heading', { name: shot.from }).evaluate((heading) => { scrollBy({ top: heading.getBoundingClientRect().top - 90, behavior: 'instant' }); });
    await view.waitForTimeout(400);
    const image = await view.screenshot();
    await context.close();
    return image;
  };
  for (const shot of shots) {
    fs.writeFileSync(path.join(ICONS, shot.file), await photograph(shot));
    console.log(`wrote public/icons/${shot.file}`);
  }

  // The link preview: what became of the event, what the app is still for, and the app's own Home.
  const phone = await photograph({ viewport: { width: 390, height: 600 }, scale: 2, hash: '#/' });
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.goto(`${base}fonts/OFL-Oxanium.txt`); // a page on the app's own address, so its fonts load
  await page.setContent(preview(phone.toString('base64')));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(PUBLIC, 'og.png') });
  console.log('wrote public/og.png');
  server.close();
  await browser.close();
})();
