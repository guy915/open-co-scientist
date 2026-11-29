// Captures the real product UI the film shows, from production.
// Usage: node scripts/capture_ui.mjs  → public/ui/light-<name>.png
import {chromium} from 'playwright';
import {mkdirSync} from 'node:fs';

const BASE = 'https://open-coscientist.com';
const RUN = '285b7684-7a8d-4473-9838-3316421713fe';
const SHOTS = [
  {name: 'home', path: '/'},
  {name: 'details', path: `/runs/${RUN}/details`},
  {name: 'learning', path: `/runs/${RUN}/learning`},
  {name: 'overview', path: `/runs/${RUN}/overview`},
  {name: 'ideas', path: `/runs/${RUN}/ideas`},
];

mkdirSync('public/ui', {recursive: true});
const browser = await chromium.launch({executablePath: process.env.CHROME_PATH});
// The film shows the light theme only.
const ctx = await browser.newContext({viewport: {width: 1600, height: 1000}, deviceScaleFactor: 2, colorScheme: 'light'});
await ctx.addInitScript(() => localStorage.setItem('cosci-theme', 'light'));
const page = await ctx.newPage();
for (const s of SHOTS) {
  await page.goto(BASE + s.path, {waitUntil: 'networkidle'});
  await page.waitForTimeout(2500);
  await page.screenshot({path: `public/ui/light-${s.name}.png`});
}
await browser.close();
