const { chromium } = require(process.argv[2]);
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  const anims = await p.evaluate(() => ['.hero-gold', '.btn-pulse', '.hero-rings', '.hl-mark'].map((s) => {
    const e = document.querySelector(s); const c = getComputedStyle(e);
    return `${s}: ${c.animationName} timeline=${c.animationTimeline}`;
  }));
  console.log(anims.join('\n'));
  // highlight sweep: size of a marker as its heading scrolls through the viewport
  for (const off of [880, 700, 450]) {
    const v = await p.evaluate((off) => {
      const e = document.querySelector('#how-it-works .hl-mark');
      window.scrollTo({ top: e.getBoundingClientRect().top + scrollY - off, behavior: 'instant' });
      return new Promise((r) => setTimeout(() => r(getComputedStyle(e).backgroundSize + ' color=' + getComputedStyle(e).color), 400));
    }, off);
    console.log('marker at', off, 'px from top ->', v);
  }
  await p.screenshot({ path: '.hiw-check/yl/anim-hl.png' });
  await b.close();
})();
