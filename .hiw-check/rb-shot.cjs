// Screenshot the InBoxta Capabilities section + geometry of its heading and ribbon SVGs.
const { chromium } = require(process.argv[2]);
const tag0 = process.argv[3] || 'rb0';
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const theme of ['light', 'dark']) {
    for (const [w, h, tag] of [[1440, 900, 'desktop'], [1024, 800, 'laptop'], [820, 1180, 'tablet'], [390, 844, 'mobile']]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
      await ctx.addInitScript((t) => localStorage.setItem('inboxta-theme', t), theme);
      const p = await ctx.newPage();
      await p.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
      const sec = p.locator('.features-ribbon-section').first();
      await sec.scrollIntoViewIfNeeded(); await p.waitForTimeout(700);
      const geo = await p.evaluate(() => {
        const s = document.querySelector('.features-ribbon-section');
        const top = s.getBoundingClientRect().top;
        const r = (el) => { const b = el.getBoundingClientRect(); return `${el.getAttribute('class')} y=${Math.round(b.top - top)}..${Math.round(b.bottom - top)} x=${Math.round(b.left)}..${Math.round(b.right)} disp=${getComputedStyle(el).display}`; };
        const out = [r(s.querySelector('.features-ribbon-intro'))];
        s.querySelectorAll('svg[class*="features-ribbon"], .features-ribbon-canvas > *').forEach((e) => out.push(r(e)));
        return out;
      });
      console.log(`=== ${theme} ${tag}`); geo.forEach((g) => console.log('  ', g));
      await sec.screenshot({ path: `.hiw-check/ty/${tag0}-${theme}-${tag}.png` });
      await ctx.close();
    }
  }
  await b.close();
})();
