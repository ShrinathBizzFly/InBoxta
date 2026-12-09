// Computed typography of the three section eyebrow labels, the rules that set it, and crops of each header.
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
      const rows = await p.evaluate((verbose) => {
        const ref = [...document.querySelectorAll('span')].find((s) => s.textContent.trim() === 'THE PROBLEM WITH EMAIL');
        const els = { problem: ref, hiw: document.querySelector('.hiw-isometric-kicker'), caps: document.querySelector('.features-ribbon-eyebrow') };
        const props = ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'textTransform', 'color'];
        const out = {};
        for (const [k, el] of Object.entries(els)) {
          const cs = getComputedStyle(el);
          const o = {}; for (const pr of props) o[pr] = cs[pr];
          const r = el.getBoundingClientRect(); o.box = `${Math.round(r.width)}x${Math.round(r.height)}`;
          const hits = [];
          if (verbose) for (const sheet of document.styleSheets) {
            let rules; try { rules = sheet.cssRules; } catch { continue; }
            const walk = (list, media) => { for (const r of list) {
              if (r.cssRules && !r.selectorText) { walk(r.cssRules, r.conditionText || media); continue; }
              if (!r.selectorText || !r.style) continue;
              let m = false; try { m = el.matches(r.selectorText); } catch {}
              if (!m) continue;
              const d = ['font-family','font-size','font-weight','line-height','letter-spacing','text-transform','font'].filter((x) => r.style.getPropertyValue(x))
                .map((x) => `${x}:${r.style.getPropertyValue(x)}${r.style.getPropertyPriority(x) ? ' !important' : ''}`);
              if (d.length) hits.push(`${media ? '@' + media + ' ' : ''}${r.selectorText} { ${d.join('; ')} }`);
            } };
            walk(rules, '');
          }
          o.rules = hits; out[k] = o;
        }
        return out;
      }, theme === 'light' && tag !== 'tablet');
      console.log(`\n=== ${theme} ${tag}`);
      for (const [k, v] of Object.entries(rows)) { const { rules, ...rest } = v; console.log(k.padEnd(8), JSON.stringify(rest)); rules.forEach((r) => console.log('     ', r)); }
      for (const [k, sel] of [['problem', 'h2:has-text("Your inbox creates work")'], ['hiw', '.hiw-isometric-header'], ['caps', '.features-ribbon-heading']]) {
        let loc = k === 'problem' ? p.locator(sel).locator('..') : p.locator(sel).first();
        await loc.scrollIntoViewIfNeeded(); await p.waitForTimeout(250);
        await loc.screenshot({ path: `.hiw-check/ty/${tag0}-${theme}-${tag}-${k}.png` });
      }
      await ctx.close();
    }
  }
  await b.close();
})();
