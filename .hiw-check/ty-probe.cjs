// Computed typography of the three section headings + which CSS rules set font props on them.
const { chromium } = require(process.argv[2]);
const shots = process.argv[3] === 'shots';
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const theme of ['light', 'dark']) {
    for (const [w, h, tag] of [[1440, 900, 'desktop'], [820, 1180, 'tablet'], [390, 844, 'mobile']]) {
      if (theme === 'dark' && tag === 'tablet') continue;
      const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
      await ctx.addInitScript((t) => localStorage.setItem('inboxta-theme', t), theme);
      const p = await ctx.newPage();
      await p.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
      await p.waitForTimeout(600);
      const rows = await p.evaluate(() => {
        const pick = (sel) => document.querySelector(sel);
        const ref = [...document.querySelectorAll('h2')].find((h) => h.textContent.includes('Your inbox creates work'));
        const els = { problem: ref, hiw: pick('.hiw-isometric-title'), caps: pick('.features-ribbon-title') };
        const props = ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'fontStyle', 'textTransform', 'color'];
        const out = {};
        for (const [k, el] of Object.entries(els)) {
          if (!el) { out[k] = 'MISSING'; continue; }
          const cs = getComputedStyle(el);
          const o = {};
          for (const pr of props) o[pr] = cs[pr];
          // rules that touch font props on this element
          const hits = [];
          for (const sheet of document.styleSheets) {
            let rules; try { rules = sheet.cssRules; } catch { continue; }
            const walk = (list, media) => {
              for (const r of list) {
                if (r.cssRules && !r.selectorText) { walk(r.cssRules, r.conditionText || media); continue; }
                if (!r.selectorText || !r.style) continue;
                let m = false; try { m = el.matches(r.selectorText); } catch {}
                if (!m) continue;
                const decl = ['font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing', 'font', 'font-style']
                  .filter((d) => r.style.getPropertyValue(d)).map((d) => `${d}:${r.style.getPropertyValue(d)}${r.style.getPropertyPriority(d) ? '!' : ''}`);
                if (decl.length) hits.push(`${media ? '@' + media + ' ' : ''}${r.selectorText} { ${decl.join('; ')} }`);
              }
            };
            walk(rules, '');
          }
          o.rules = hits;
          o.h = Math.round(el.getBoundingClientRect().height);
          out[k] = o;
        }
        return out;
      });
      console.log(`\n=== ${theme} ${tag} (${w}px)`);
      for (const [k, v] of Object.entries(rows)) {
        if (typeof v === 'string') { console.log(k, v); continue; }
        const { rules, ...rest } = v;
        console.log(k.padEnd(8), JSON.stringify(rest));
        if (tag === 'desktop' && theme === 'light') rules.forEach((r) => console.log('    ', r));
      }
      if (shots) {
        for (const [k, sel] of [['problem', 'h2'], ['hiw', '.hiw-isometric-header'], ['caps', '.features-ribbon-heading']]) {
          let loc = k === 'problem' ? p.locator('h2', { hasText: 'Your inbox creates work' }).locator('..') : p.locator(sel).first();
          await loc.scrollIntoViewIfNeeded();
          await p.waitForTimeout(300);
          await loc.screenshot({ path: `.hiw-check/ty/${theme}-${tag}-${k}.png` });
        }
      }
      await ctx.close();
    }
  }
  await b.close();
})();
