// Gap between each Capabilities circle and its text (mobile: horizontal; desktop/tablet: vertical + horizontal centre offset).
const { chromium } = require(process.argv[2]);
const tag0 = process.argv[3] || 'gap0';
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const theme of ['light', 'dark']) {
    for (const [w, h, tag] of [[1440, 900, 'desktop'], [820, 1180, 'tablet'], [390, 844, 'mobile']]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
      await ctx.addInitScript((t) => localStorage.setItem('inboxta-theme', t), theme);
      const p = await ctx.newPage();
      await p.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
      const sec = p.locator('.features-ribbon-section').first();
      await sec.scrollIntoViewIfNeeded(); await p.waitForTimeout(700);
      const rows = await p.evaluate(() => {
        const R = (e) => e.getBoundingClientRect();
        const mob = [...document.querySelectorAll('.features-ribbon-mobile-item')].filter((e) => e.offsetParent);
        if (mob.length) return mob.map((it) => { const c = R(it.querySelector('.features-ribbon-mobile-icon')); const t = R(it.querySelector('.features-ribbon-mobile-title')); return `circle ${Math.round(c.left)}..${Math.round(c.right)}  text starts ${Math.round(t.left)}  gap=${Math.round(t.left - c.right)}px overlap=${t.left < c.right}`; });
        return [...document.querySelectorAll('.feature-ribbon-item')].filter((e) => getComputedStyle(e).display !== 'none').map((it) => {
          const c = R(it.querySelector('.feature-ribbon-icon-surface')); const t = R(it.querySelector('.feature-ribbon-info'));
          const n = it.querySelector('.feature-ribbon-number').textContent;
          const vgap = c.top > t.bottom ? c.top - t.bottom : t.top - c.bottom;
          return `${n} vgap=${Math.round(vgap)}px  centreOffsetX=${Math.round((c.left + c.right) / 2 - (t.left + t.right) / 2)}px`;
        });
      });
      console.log(`=== ${theme} ${tag}`); rows.forEach((r) => console.log('  ', r));
      await sec.screenshot({ path: `.hiw-check/ty/${tag0}-${theme}-${tag}.png` });
      await ctx.close();
    }
  }
  await b.close();
})();
