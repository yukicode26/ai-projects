// Captures each live site into public/projects. Pass slugs to capture only those.
import { chromium, type Page } from 'playwright';
import { projects } from '../src/data/projects.ts';

/** Sites whose opening view does not show the work. Everything runs in a throwaway browser. */
const prepare: Record<string, (page: Page) => Promise<void>> = {
  'before-form': async (page) => {
    await page.getByRole('button', { name: /AFTER HOURS sample/i }).click();
    const heading = page.getByRole('heading', { name: 'Keep what feels right.' });
    const box = await heading.boundingBox();
    await page.mouse.wheel(0, (box?.y ?? 0) - 60);
  },
};

const only = process.argv.slice(2);
const browser = await chromium.launch();
for (const { slug, title, url, image } of projects) {
  if (!image || (only.length > 0 && !only.includes(slug))) continue;
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const response = await page.goto(url, { waitUntil: 'load' });
  if (!response?.ok()) throw new Error(`${title}: HTTP ${response?.status()}`);
  await prepare[slug]?.(page);
  await page.waitForTimeout(5000); // Let fonts and opening animations settle.
  await page.screenshot({ path: `public${image}`, type: 'jpeg', quality: 85 });
  await page.close();
  console.log(`${title}: public${image}`);
}
await browser.close();
