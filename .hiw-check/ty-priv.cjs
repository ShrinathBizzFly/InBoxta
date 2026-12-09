// Computed typography: reference h2 ("Your inbox creates work…") vs privacy h2 ("Your inbox. Your data…"), incl. highlighted word.
const { chromium } = require(process.argv[2]);
const tag0 = process.argv[3] || 'before';
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const theme of ['light', 'dark']) {
    for (const [w, h, tag] of [[1440, 900, 'desktop'], [820, 1180, 'tablet'], [390, 844, 'mobile']]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
      await ctx.addInitScript((t) => localStorage.setItem('inboxta-theme', t), theme);
      const p = await ctx.newPage();
      await p.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
      await p.waitForTimeout(600);
      const rows = await p.evaluate(() => {
        const hs = [...document.querySelectorAll('h2')];
        const els = {
          ref: hs.find((x) => x.textContent.includes('Your inbox creates work')),
          priv: document.querySelector('.privacy-orbit-heading'),
        };
        els.refHL = els.ref.querySelector('.pj-sheen');
        els.privHL = els.priv.querySelector('.hl-mark');
        const props = ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'lineHeight', 'letterSpacing', 'textTransform', 'color', 'backgroundColor', 'backgroundImage', 'padding', 'borderRadius'];
        const out = {};
        for (const [k, el] of Object.entries(els)) {
          const cs = getComputedStyle(el); const o = {};
          for (const pr of props) { const v = cs[pr]; if (v && v !== 'none' && v !== '0px' && v !== 'rgba(0, 0, 0, 0)') o[pr] = v.length > 80 ? v.slice(0, 80) + '…' : v; }
          const r = el.getBoundingClientRect(); o.box = `${Math.round(r.width)}x${Math.round(r.height)}`; o.align = cs.textAlign;
          out[k] = o;
        }
        return out;
      });
      console.log(`=== ${theme} ${tag}`);
      for (const [k, v] of Object.entries(rows)) console.log(k.padEnd(7), JSON.stringify(v));
      for (const [k, loc] of [['ref', p.locator('h2', { hasText: 'Your inbox creates work' })], ['priv', p.locator('.privacy-orbit-header')]]) {
        await loc.scrollIntoViewIfNeeded(); await p.waitForTimeout(250);
        await loc.screenshot({ path: `.hiw-check/ty/${tag0}-${theme}-${tag}-${k}.png` });
      }
      await ctx.close();
    }
  }
  await b.close();
})();
