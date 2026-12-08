const { chromium } = require(process.argv[3]);
const out = process.argv[2];
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
    await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), theme);
    await page.waitForTimeout(400);
    const shots = theme === 'light' ? ['hero', '#product', '#features', '#security', '#pricing', 'cta'] : ['hero', '#product', 'cta'];
    for (const id of shots) {
      await page.evaluate((id) => {
        const el = id === 'hero' ? null : id === 'cta' ? document.querySelector('section.cta-section') : document.querySelector(id);
        window.scrollTo({ top: el ? el.getBoundingClientRect().top + scrollY - 64 : 0, behavior: 'instant' });
      }, id);
      await page.waitForTimeout(400);
      await page.screenshot({ path: `${out}/teal-${theme}-${id.replace('#', '')}.png` });
    }
    // Problem hover popup.
    await page.locator('#product .pj-stage').nth(1).scrollIntoViewIfNeeded();
    await page.locator('#product .pj-stage').nth(1).locator('.pj-window').hover({ force: true });
    await page.waitForTimeout(200);
    await page.locator('#product .pj-list').screenshot({ path: `${out}/teal-${theme}-hover.png` });
    // How It Works diagrams, final frames.
    for (let i = 0; i < 4; i++) {
      await page.getByRole('tab').nth(i).click();
      await page.waitForTimeout(500);
      await page.locator('#hiw-panel').screenshot({ path: `${out}/teal-${theme}-hiw${i + 1}.png` });
    }
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${out}/teal-${theme}-footer.png` });
    console.log(theme, 'pageX', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
    await page.close();
  }
  await browser.close();
})();
