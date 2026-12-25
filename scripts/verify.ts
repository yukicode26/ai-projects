// Browser checks for a served build: npm run verify -- http://127.0.0.1:8787
// Add --live to also request every project's live site.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { chromium, firefox, webkit, type Page } from 'playwright';
import { projects } from '../src/data/projects.ts';

const args = process.argv.slice(2);
const origin = args.find((arg) => arg.startsWith('http')) ?? 'http://127.0.0.1:8787';
const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const paths = ['/', ...projects.map(({ slug }) => `/works/${slug}`), '/not-a-page'];
const columns: Record<number, number> = { 320: 1, 390: 1, 820: 2, 1024: 3, 1440: 3 };

function watch(page: Page) {
  const problems: string[] = [];
  page.on('console', (m) => {
    // WebKit reports that SharedArrayBuffer is off. The site does not use it.
    if (m.text().includes('not cross-origin isolated')) return;
    if (['error', 'warning'].includes(m.type())) problems.push(m.text());
  });
  page.on('pageerror', (error) => problems.push(String(error)));
  page.on('requestfailed', (r) => problems.push(`failed: ${r.url()}`));
  page.on('request', (r) => {
    if (new URL(r.url()).origin !== new URL(origin).origin) problems.push(`external: ${r.url()}`);
  });
  return problems;
}

async function loadImages(page: Page) {
  await page.evaluate(async () => {
    const images = [...document.images];
    images.forEach((image) => (image.loading = 'eager'));
    await Promise.all(images.map((image) => image.decode()));
  });
}

for (const engine of [chromium, firefox, webkit]) {
  const browser = await engine.launch();
  for (const width of Object.keys(columns).map(Number)) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const problems = watch(page);
    for (const path of paths) {
      const at = `${engine.name()} ${width}px ${path}`;
      const response = await page.goto(origin + path);
      assert.equal(response?.status(), 200, at);
      await loadImages(page);
      assert.equal(await page.locator('h1').count(), 1, `${at}: one h1`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${at}: overflow`);
      if (path === '/') {
        const tiles = await page.locator('main li').evaluateAll((items) =>
          items.map((item) => {
            const { width, height } = item.querySelector('article > div')!.getBoundingClientRect();
            return { left: (item as HTMLElement).offsetLeft, size: `${Math.round(width)}x${Math.round(height)}` };
          }),
        );
        assert.equal(tiles.length, projects.length, at);
        assert.equal(new Set(tiles.map(({ left }) => left)).size, columns[width], `${at}: columns`);
        assert.equal(new Set(tiles.map(({ size }) => size)).size, 1, `${at}: equal tiles`);
      }
      if (engine === chromium) {
        // page.evaluate runs outside the page's CSP, so axe works without weakening it.
        await page.evaluate(axeSource);
        const violations = await page.evaluate(async () => {
          const { axe } = window as unknown as { axe: { run(): Promise<{ violations: { id: string }[] }> } };
          return (await axe.run()).violations.map(({ id }) => id);
        });
        assert.deepEqual(violations, [], `${at}: axe`);
      }
    }
    assert.deepEqual(problems, [], `${engine.name()} ${width}px: console and network`);
    await page.close();
  }

  // Keyboard: open a project from the gallery, then go back to the same place.
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await page.goto(origin);
  await loadImages(page);
  // On macOS, Safari skips links on plain Tab by default.
  const tab = engine === webkit && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
  await page.keyboard.press(tab);
  await page.keyboard.press(tab);
  assert.match(await page.evaluate(() => document.activeElement!.textContent!), /UNWRITTEN project details/);
  await page.locator('article img').first().hover({ force: true });
  assert.equal(await page.locator('article img').first().evaluate((el) => getComputedStyle(el).scale), 'none');
  await page.evaluate(() => scrollTo(0, 600));
  const before = await page.evaluate(() => scrollY);
  await page.locator('a[href="/works/meridian"]').focus();
  await page.keyboard.press('Enter');
  await page.waitForURL('**/works/meridian');
  await page.waitForFunction(() => scrollY === 0 && document.activeElement?.tagName === 'H1');
  await page.goBack();
  await page.waitForFunction((y) => Math.abs(scrollY - y) < 2, before);
  await browser.close();
  console.log(`${engine.name()}: passed ${paths.length} pages at ${Object.keys(columns).length} widths, keyboard and history`);
}

if (args.includes('--live')) {
  for (const { title, url } of projects) assert.equal((await fetch(url)).status, 200, title);
  console.log(`live sites: ${projects.length} responded`);
}
