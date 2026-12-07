const { chromium } = require(process.argv[2]);
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const [w, h] of [[1440, 900], [1280, 800], [1024, 768], [820, 1100], [390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
    const r = await page.evaluate(() => [...document.querySelectorAll('#product .pj-stage')].map((s) => {
      const t = s.querySelector('.pj-text').getBoundingClientRect();
      const f = s.querySelector('.pj-float').getBoundingClientRect();
      return `gapAbove=${Math.round(f.top - t.bottom)} float=${Math.round(f.width)}x${Math.round(f.height)} textW=${Math.round(t.width)} side=${Math.round(f.left - t.right)}`;
    }));
    console.log(w, r.join(' | '));
    await page.close();
  }
  await browser.close();
})();
