// Screenshots of the How It Works illustration row (+ a 2x close-up of each illustration) in light/dark at several widths.
const { chromium } = require(process.argv[2]);
const tag0 = process.argv[3] || 'hw0';
const sizes = (process.argv[4] || 'desktop').split(',');
const all = { desktop: [1440, 900], tablet: [820, 1180], mobile: [390, 844] };
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const theme of ['light', 'dark']) {
    for (const tag of sizes) {
      const [w, h] = all[tag];
      const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: tag === 'desktop' ? 2 : 1, reducedMotion: 'reduce' });
      await ctx.addInitScript((t) => localStorage.setItem('inboxta-theme', t), theme);
      const p = await ctx.newPage();
      const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
      await p.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
      const canvas = p.locator('.hiw-flow-canvas').first();
      await canvas.scrollIntoViewIfNeeded(); await p.waitForTimeout(600);
      await canvas.screenshot({ path: `.hiw-check/hw/${tag0}-${theme}-${tag}.png`, scale: 'css' });
      if (tag === 'desktop') {
        const arts = p.locator('.hiw-flow-art-wrap');
        for (let i = 0; i < 4; i++) await arts.nth(i).screenshot({ path: `.hiw-check/hw/${tag0}-${theme}-art${i + 1}.png` });
      }
      if (errs.length) console.log(theme, tag, 'ERRORS', errs.join(' | '));
      await ctx.close();
    }
  }
  await b.close();
  console.log('done');
})();
