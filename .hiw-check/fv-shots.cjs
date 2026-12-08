// Screenshots of the hero with the new frameless video: desktop/laptop/tablet/mobile, light and dark site theme.
const { chromium } = require(process.argv[2]);
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const sizes = [[1440, 900, 'desktop'], [1280, 800, 'laptop'], [820, 1180, 'tablet'], [390, 844, 'mobile']];
  for (const theme of ['dark', 'light']) {
    for (const [w, h, tag] of sizes) {
      if (theme === 'light' && tag === 'laptop') continue;
      const ctx = await b.newContext({ viewport: { width: w, height: h } });
      await ctx.addInitScript((t) => localStorage.setItem('inboxta-theme', t), theme);
      const p = await ctx.newPage();
      const errs = []; p.on('pageerror', (e) => errs.push(e.message));
      await p.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
      await p.waitForTimeout(2500);
      const info = await p.evaluate(() => {
        const v = document.querySelector('.tb-hero video');
        if (!v) return 'no <video> (fallback shown)';
        const r = v.getBoundingClientRect();
        const docW = document.documentElement.scrollWidth;
        return `video ${Math.round(r.width)}x${Math.round(r.height)} left=${Math.round(r.left)} right=${Math.round(r.right)} ` +
          `vw=${innerWidth} docW=${docW} t=${v.currentTime.toFixed(1)} paused=${v.paused} err=${v.error ? v.error.message : 'none'}`;
      });
      if (tag === 'tablet' || tag === 'mobile') {
        await p.evaluate(() => scrollTo({ top: document.querySelector('.tb-hero video, .hf').getBoundingClientRect().top + scrollY - 120, behavior: 'instant' }));
      }
      await p.screenshot({ path: `.hiw-check/f48/s-${theme}-${tag}.png` });
      console.log(theme, tag, info, errs.join('|'));
      await ctx.close();
    }
  }
  await b.close();
})();
