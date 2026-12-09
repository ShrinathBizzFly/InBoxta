// For each Capabilities item: gap text→circle and clearance text→gold line (sampled along the visible stroke path,
// under the text's actual ink span). Prints the max safe downward shift for a target gap.
const { chromium } = require(process.argv[2]);
const GAP = Number(process.argv[3] || 12), LINE_CLEAR = Number(process.argv[4] || 12);
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const widths = [[1024, 'desktop'], [1280, 'desktop'], [1440, 'desktop'], [1920, 'desktop'], [768, 'tablet'], [900, 'tablet'], [1023, 'tablet']];
  const agg = {};
  for (const [w, layout] of widths) {
    const ctx = await b.newContext({ viewport: { width: w, height: 1000 }, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    await p.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
    await p.locator('.features-ribbon-section').first().scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
    const rows = await p.evaluate(({ GAP, LINE_CLEAR }) => {
      const svg = [...document.querySelectorAll('.features-ribbon-section svg.features-ribbon-svg')].find((s) => getComputedStyle(s).display !== 'none' && s.getBoundingClientRect().width > 100);
      const path = svg.querySelector('.features-ribbon-stroke');
      const m = path.getScreenCTM(); const L = path.getTotalLength(); const pts = [];
      for (let i = 0; i <= 3000; i++) { const q = path.getPointAtLength((L * i) / 3000); pts.push([m.a * q.x + m.c * q.y + m.e, m.b * q.x + m.d * q.y + m.f]); }
      return [...document.querySelectorAll('.feature-ribbon-item')].map((it) => {
        const info = it.querySelector('.feature-ribbon-info'); const ic = it.querySelector('.feature-ribbon-icon-surface').getBoundingClientRect();
        const rg = document.createRange(); let l = 1e9, r = -1e9, t = 1e9, bt = -1e9;
        info.querySelectorAll('span,h3,p').forEach((el) => { rg.selectNodeContents(el); for (const q of rg.getClientRects()) { l = Math.min(l, q.left); r = Math.max(r, q.right); t = Math.min(t, q.top); bt = Math.max(bt, q.bottom); } });
        const under = pts.filter(([x, y]) => x >= l - 6 && x <= r + 6 && y > t);
        const lineY = Math.min(...under.map(([, y]) => y));
        const gapIcon = ic.top - bt;
        const clearLine = lineY - bt;
        return { n: it.querySelector('.feature-ribbon-number').textContent, gapIcon: +gapIcon.toFixed(1), clearLine: +clearLine.toFixed(1),
          shift: Math.floor(Math.min(gapIcon - GAP, clearLine - LINE_CLEAR)) };
      });
    }, { GAP, LINE_CLEAR });
    console.log(`${layout} ${w}: ` + rows.map((x) => `${x.n}[icon ${x.gapIcon} line ${x.clearLine} → ${x.shift}]`).join(' '));
    for (const x of rows) { const k = `${layout}-${x.n}`; agg[k] = Math.min(agg[k] ?? 1e9, x.shift); }
    await ctx.close();
  }
  console.log('SAFE SHIFTS', JSON.stringify(agg));
  await b.close();
})();
