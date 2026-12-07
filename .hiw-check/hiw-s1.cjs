const { chromium } = require(process.argv[3]);
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
  await page.locator('#how-it-works').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: 'Replay animation' }).click();
  for (const t of [1100, 1800]) {
    await page.evaluate((t) => document.getAnimations().forEach((a) => { const el = a.effect?.target; if (el?.closest?.('#hiw-panel')) { a.pause(); a.currentTime = t; } }), t);
    await page.locator('#hiw-panel .hiw-media').screenshot({ path: `${process.argv[2]}/c-s1-${t}.png` });
  }
  await browser.close();
})();
