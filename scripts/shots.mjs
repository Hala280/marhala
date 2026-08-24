/**
 * Capture a preview screenshot of every project listed in src/content.ts.
 *
 *   npm run shots            capture everything
 *   npm run shots studywise  capture one project by slug
 *
 * Reads `url` and `image` straight off each work item, so the only thing you
 * ever edit is content.ts. Existing images are overwritten.
 *
 * Requires Playwright once:  npm i -D playwright && npx playwright install chromium
 */
import { chromium } from 'playwright';
import { readFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = path.join(ROOT, 'src', 'content.ts');
const PUBLIC = path.join(ROOT, 'public');

// the card is 440x360 with chrome and a blurb eating the top and bottom,
// so the image area is roughly 440x235 — capture at 2x for retina
const VIEWPORT = { width: 1280, height: 800 };
const OUT = { width: 1100, height: 640 };

/**
 * Pull { url, image } pairs out of content.ts without importing TypeScript.
 * Deliberately regex rather than a parser: this script should never need a
 * build step to run.
 */
async function readItems() {
  const src = await readFile(CONTENT, 'utf8');
  const items = [];

  const slugRe = /slug:\s*'([^']+)'/g;
  let match;
  while ((match = slugRe.exec(src))) {
    const rest = src.slice(match.index, match.index + 1200);
    const image = rest.match(/image:\s*'([^']+)'/)?.[1];
    const url = rest.match(/url:\s*'([^']+)'/)?.[1];
    if (image && url) items.push({ slug: match[1], url, image });
  }

  return items;
}

async function main() {
  const only = process.argv[2];
  let items = await readItems();

  if (only) {
    items = items.filter((i) => i.slug === only);
    if (!items.length) {
      console.error(`No project with slug "${only}" in content.ts.`);
      process.exit(1);
    }
  }

  const skipped = items.filter((i) => i.url.includes('example.com'));
  items = items.filter((i) => !i.url.includes('example.com'));

  for (const item of skipped) {
    console.log(`- ${item.slug}: skipped, url is still a placeholder`);
  }

  if (!items.length) {
    console.log('\nNothing to capture. Put real URLs in content.ts first.');
    return;
  }

  // CHROMIUM_PATH lets CI point at a preinstalled binary instead of downloading one
  const browser = await chromium.launch(
    process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
  );
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 2,
  });

  for (const item of items) {
    const out = path.join(PUBLIC, item.image.replace(/^\//, ''));
    await mkdir(path.dirname(out), { recursive: true });

    const page = await context.newPage();
    try {
      await page.goto(item.url, { waitUntil: 'networkidle', timeout: 45_000 });

      // give lazy images, web fonts and entrance animations a moment to settle
      await page.waitForTimeout(2500);

      // dismiss the most common cookie banners so they don't own the preview
      for (const label of [/accept/i, /agree/i, /got it/i, /allow all/i]) {
        const button = page.getByRole('button', { name: label }).first();
        if (await button.isVisible().catch(() => false)) {
          await button.click().catch(() => {});
          await page.waitForTimeout(600);
          break;
        }
      }

      // A proxy error page, a captive portal or a blank SPA shell all return
      // HTTP 200 and screenshot happily. Check there is actually a page here
      // before overwriting a good image with a bad one.
      const health = await page.evaluate(() => ({
        text: (document.body?.innerText || '').trim(),
        nodes: document.body?.querySelectorAll('*').length ?? 0,
      }));

      const looksBroken =
        health.nodes < 15 ||
        health.text.length < 60 ||
        /not in allowlist|ERR_|DEPLOYMENT_NOT_FOUND|404: NOT_FOUND|this site can’t be reached/i.test(
          health.text,
        );

      if (looksBroken) {
        console.error(`✗ ${item.slug.padEnd(16)} page loaded but looks empty or blocked — not saving`);
        console.error(`  first line: ${health.text.split('\n')[0].slice(0, 90) || '(no text)'}`);
        continue;
      }

      await page.screenshot({
        path: out,
        clip: { x: 0, y: 0, width: OUT.width, height: OUT.height },
        scale: 'css',
      });

      console.log(`✓ ${item.slug.padEnd(16)} ${item.url}`);
    } catch (err) {
      console.error(`✗ ${item.slug.padEnd(16)} ${err.message.split('\n')[0]}`);
      if (!existsSync(out)) {
        console.error(`  no image at ${item.image} — the hover card will be blank`);
      }
    } finally {
      await page.close();
    }
  }

  await browser.close();
  console.log('\nDone. Images are in public/images/.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
