import {createCompletedRun, expect, test} from '../support/fixtures';

// A report scrolls inside its own panes. Even when something overflows the
// shell, a wheel must never move the page itself.
test('run report pages never scroll the whole page', async ({page, api}) => {
  await page.setViewportSize({width: 1440, height: 900});
  const id = await createCompletedRun(api, {
    research_goal: 'Offline audit of a public enzyme-stability hypothesis',
    tier: 'express',
  });
  for (const tab of ['details', 'learning', 'overview', 'ideas']) {
    await page.goto(`/runs/${id}/${tab}`);
    await expect(page.locator('.cosci-report-page')).toBeVisible();
    await page.evaluate(() => {
      const spill = document.createElement('div');
      spill.style.height = '3000px';
      spill.dataset.testSpill = '';
      document.body.append(spill);
    });
    await page.mouse.move(900, 700);
    for (let i = 0; i < 10; i++) await page.mouse.wheel(0, 600);
    await page.keyboard.press('End');
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  }
});
