const { chromium } = require(process.argv[3]);
const out = process.argv[2];
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const [name, w, h] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    const ids = ['hero', '#product', '#how-it-works', '#features', '#security', '#pricing', 'cta'];
    for (const id of ids) {
      await page.evaluate((id) => {
        const el = id === 'hero' ? document.querySelector('main > section') : id === 'cta' ? document.querySelector('section.cta-section') : document.querySelector(id);
        window.scrollTo({ top: id === 'hero' ? 0 : el.getBoundingClientRect().top + scrollY - 64, behavior: 'instant' });
      }, id);
      await page.waitForTimeout(500);
      await page.screenshot({ path: `${out}/tbt-${name}-${id.replace('#', '')}.png` });
    }
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${out}/tbt-${name}-footer.png` });
    console.log(name, 'pageX', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
    await page.close();
  }
  await browser.close();
})();
