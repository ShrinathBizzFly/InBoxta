// usage: node yl-shots.cjs <playwright-core path> <outDir> <prefix> [themes=light,dark] [widths=1440]
const [pw, out, prefix, themesArg = 'light,dark', widthsArg = '1440'] = process.argv.slice(2);
const { chromium } = require(pw);
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const theme of themesArg.split(',')) {
    for (const w of widthsArg.split(',').map(Number)) {
      const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : 900 }, reducedMotion: 'reduce' });
      await ctx.addInitScript((t) => localStorage.setItem('inboxta-theme', t), theme);
      const page = await ctx.newPage();
      const errs = [];
      page.on('pageerror', (e) => errs.push(e.message));
      await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      const ids = ['hero', 'problem', '#how-it-works', '#product', '#features', '#security', '#pricing', 'cta', 'footer'];
      for (const id of ids) {
        const ok = await page.evaluate((id) => {
          let el;
          if (id === 'hero') el = document.querySelector('main > section');
          else if (id === 'problem') el = document.querySelectorAll('main > section')[1];
          else if (id === 'cta') el = document.querySelector('section.cta-section');
          else if (id === 'footer') el = document.querySelector('footer');
          else el = document.querySelector(id);
          if (!el) return false;
          window.scrollTo({ top: id === 'hero' ? 0 : el.getBoundingClientRect().top + scrollY - 64, behavior: 'instant' });
          return true;
        }, id);
        if (!ok) continue;
        await page.waitForTimeout(600);
        await page.screenshot({ path: `${out}/${prefix}-${theme}-${w}-${id.replace('#', '')}.png` });
      }
      console.log(theme, w, 'overflowX', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), errs.join(' | '));
      await ctx.close();
    }
  }
  await browser.close();
})();
