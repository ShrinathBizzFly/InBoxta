const { chromium } = require(process.argv[3]);
const out = process.argv[2];
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const [name, w, h] of [['desktop', 1440, 900], ['tablet', 820, 1100], ['mobile', 390, 844]]) {
    for (const theme of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width: w, height: h } });
      await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
      await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), theme);
      const sec = page.locator('section.cta-section');
      await sec.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      const info = await page.evaluate(() => {
        const s = document.querySelector('section.cta-section');
        const img = getComputedStyle(s.querySelector('.cta-bg-image')).backgroundImage;
        return { h: Math.round(s.getBoundingClientRect().height), img: img.includes('inboxta-monitor.webp'), pageX: document.documentElement.scrollWidth - window.innerWidth };
      });
      const loaded = await page.evaluate(() => new Promise((r) => { const i = new Image(); i.onload = () => r(i.naturalWidth + 'x' + i.naturalHeight); i.onerror = () => r('ERR'); i.src = '/assets/inboxta-monitor.webp'; }));
      console.log(name.padEnd(8), theme.padEnd(5), JSON.stringify(info), loaded);
      await sec.screenshot({ path: `${out}/cta-${name}-${theme}.png` });
      await page.close();
    }
  }
  await browser.close();
})();
