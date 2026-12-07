const { chromium } = require(process.argv[3]);
const out = process.argv[2];
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const [name, w, h] of [['desktop', 1440, 900], ['laptop', 1024, 768], ['tablet', 820, 1100], ['mobile', 390, 844]]) {
    for (const theme of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
      await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
      await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), theme);
      await page.addStyleTag({ content: 'header { visibility: hidden !important; }' });
      const sec = page.locator('#security');
      await sec.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      const info = await page.evaluate(() => {
        const cards = [...document.querySelectorAll('#security .security-card')];
        const hs = cards.map((c) => Math.round(c.getBoundingClientRect().height));
        const sec = document.querySelector('#security').getBoundingClientRect();
        return { cardHeights: [...new Set(hs)].join('/'), section: Math.round(sec.height), pageX: document.documentElement.scrollWidth - window.innerWidth };
      });
      console.log(name.padEnd(8), theme.padEnd(5), JSON.stringify(info));
      if (theme === 'light' || name === 'desktop') await sec.screenshot({ path: `${out}/s-${name}-${theme}.png` });
      await page.close();
    }
  }
  await browser.close();
})();
