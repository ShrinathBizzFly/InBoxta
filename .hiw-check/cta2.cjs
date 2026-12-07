const { chromium } = require(process.argv[3]);
const out = process.argv[2];
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const [name, w, h] of [['wide', 1920, 1080], ['desktop', 1440, 900], ['laptop', 1024, 768], ['tablet', 820, 1100], ['mobile', 390, 844]]) {
    for (const theme of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width: w, height: h } });
      await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
      await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), theme);
      await page.addStyleTag({ content: 'header { visibility: hidden !important; }' });
      await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
      await page.waitForTimeout(400);
      const box = await page.evaluate(() => {
        const s = document.querySelector('section.cta-section').getBoundingClientRect();
        const f = document.querySelector('footer').getBoundingClientRect();
        return { x: 0, y: Math.max(0, s.top), width: window.innerWidth, height: Math.min(window.innerHeight, f.bottom) - Math.max(0, s.top),
          secH: Math.round(s.height), pageX: document.documentElement.scrollWidth - window.innerWidth,
          btnHit: (() => { const b = document.querySelector('.cta-button').getBoundingClientRect(); const el = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2); return !!el.closest('.cta-button'); })(),
          footerLinkHit: (() => { const a = [...document.querySelectorAll('footer a, footer button')].pop().getBoundingClientRect(); const el = document.elementFromPoint(a.x + 3, a.y + a.height / 2); return !!el && !!el.closest('footer'); })() };
      });
      console.log(name.padEnd(8), theme.padEnd(5), `secH=${box.secH} pageX=${box.pageX} btnClickable=${box.btnHit} footerClickable=${box.footerLinkHit}`);
      await page.screenshot({ path: `${out}/cta2-${name}-${theme}.png`, clip: { x: 0, y: box.y, width: box.width, height: box.height } });
      await page.close();
    }
  }
  await browser.close();
})();
