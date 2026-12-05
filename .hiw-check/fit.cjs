// Reports, per viewport, how tall each section's main content block is vs. the visible area under the navbar.
const { chromium } = require(process.argv[2]);
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const sizes = [[1388, 725], [1280, 720], [1366, 768], [1440, 900], [1920, 1080], [1024, 768], [820, 1180], [390, 844], [375, 667]];
  for (const [w, h] of sizes) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
    const r = await page.evaluate(() => {
      const nav = document.querySelector('header')?.getBoundingClientRect().height || 0;
      const visible = window.innerHeight - nav;
      const q = (sel) => document.querySelector(sel);
      const blocks = {
        problemCards: q('#product .grid'),
        hiwStack: q('.hiw-stack'),
        hiwCard: q('.hiw-card.is-active'),
        showcaseWindow: [...document.querySelectorAll('section')][3]?.querySelector('.rounded-2xl.border.overflow-hidden'),
        featureGrid: q('#features .grid'),
        securityBanner: q('#security > div > div'),
        pricingCards: q('#pricing .grid'),
        finalCta: [...document.querySelectorAll('section')].at(-1)?.querySelector('.rounded-3xl'),
      };
      const out = { visible: Math.round(visible) };
      for (const [k, el] of Object.entries(blocks)) out[k] = el ? Math.round(el.getBoundingClientRect().height) : null;
      return out;
    });
    const flags = Object.entries(r).filter(([k]) => k !== 'visible').map(([k, v]) => `${k}=${v}${v > r.visible ? '!' : ''}`);
    console.log(`${w}x${h} visible=${r.visible} | ${flags.join(' ')}`);
    await page.close();
  }
  await browser.close();
})();
