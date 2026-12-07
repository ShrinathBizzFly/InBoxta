const { chromium } = require(process.argv[3]);
const out = process.argv[2];
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const sizes = [['desktop', 1440, 900], ['laptop', 1024, 768], ['tablet', 820, 1100], ['mobile', 390, 844]];
  for (const [name, w, h] of sizes) {
    for (const theme of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
      await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
      await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), theme);
      await page.addStyleTag({ content: 'header { visibility: hidden !important; }' });
      const sec = page.locator('#product');
      await sec.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      const info = await page.evaluate(() => {
        const s = document.querySelector('#product');
        const r = (el) => el.getBoundingClientRect();
        const floats = [...s.querySelectorAll('.pj-float')].map(r);
        const arrows = [...s.querySelectorAll('.pj-connector-h')].map(r).filter((x) => x.width > 0);
        const arrowFit = arrows.map((a, i) => `${Math.round(a.left - floats[i].right)}|${Math.round(floats[i + 1].left - a.right)}`).join(' ');
        const sw = document.documentElement.clientWidth;
        const offscreen = [...s.querySelectorAll('.pj-window, .pj-text, .pj-benefit')].filter((e) => { const x = r(e); return x.left < 0 || x.right > sw; }).length;
        const clipped = [...s.querySelectorAll('.pj-window *')].filter((e) => e.scrollWidth > e.clientWidth + 1 && !e.classList.contains('truncate') && e.clientWidth > 0).length;
        const truncated = [...s.querySelectorAll('.pj-window .truncate')].filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent).join(',');
        return {
          section: Math.round(r(s).height),
          floatTops: floats.map((f) => Math.round(f.top)).join('/'),
          floatW: floats.map((f) => Math.round(f.width)).join('/'),
          arrowFit,
          benefitTops: [...s.querySelectorAll('.pj-benefit')].map((e) => Math.round(r(e).top)).join('/'),
          offscreen, clipped, truncated,
          pageX: document.documentElement.scrollWidth - window.innerWidth,
        };
      });
      console.log(name.padEnd(8), theme.padEnd(5), JSON.stringify(info));
      if (theme === 'light' || name === 'desktop') await sec.screenshot({ path: `${out}/p-${name}-${theme}.png` });
      await page.close();
    }
  }
  // Mid-animation frames (motion on), desktop
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: 'header { visibility: hidden !important; }' });
  const sec = page.locator('#product');
  await sec.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const playing = await page.evaluate(() => document.querySelector('#product').className);
  console.log('classes:', playing);
  for (const t of [300, 900, 1600]) {
    await page.evaluate((t) => {
      document.getAnimations().forEach((a) => { const el = a.effect?.target; if (el && el.closest && el.closest('#product')) { a.pause(); a.currentTime = t; } });
    }, t);
    await page.waitForTimeout(100);
    await page.locator('#product').screenshot({ path: `${out}/p-anim-${t}.png` });
  }
  await browser.close();
})();
