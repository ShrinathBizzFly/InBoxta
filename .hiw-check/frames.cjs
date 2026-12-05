const { chromium } = require(process.argv[3]);
const out = process.argv[2];
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const [name, w, h] of [['desktop', 1440, 1000], ['mobile', 390, 900]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: 'nav, header { visibility: hidden !important; }' });
    await page.evaluate(() => {
      const s = document.querySelector('.hiw-stack');
      window.scrollTo({ top: s.getBoundingClientRect().top + window.scrollY - 120, behavior: 'instant' });
    });
    await page.waitForTimeout(1500);
    const shot = async (file) => {
      const b = await page.locator('.hiw-stack').boundingBox();
      const x = Math.max(0, b.x - 80), y = Math.max(0, b.y - 30);
      await page.screenshot({ path: file, clip: { x, y, width: Math.min(w - x, b.width + 160), height: Math.min(h - y, b.height + 60) } });
    };
    await shot(`${out}/f-${name}-rest.png`);
    await page.getByRole('tab').nth(1).click();
    for (const pct of [0.25, 0.5, 0.75]) {
      await page.evaluate((pct) => {
        document.getAnimations().forEach((a) => {
          const card = a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('.hiw-card');
          if (!card || a.effect.target !== card) return;
          a.pause();
          a.currentTime = pct * 720;
        });
      }, pct);
      await page.waitForTimeout(100);
      await shot(`${out}/f-${name}-${Math.round(pct * 100)}.png`);
    }
    await page.close();
  }
  await browser.close();
})();
