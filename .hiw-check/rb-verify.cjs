// After the nudge: text→circle gap, min distance from text ink to the gold line (2D), and overlaps with any icon.
const { chromium } = require(process.argv[2]);
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const w of [1024, 1280, 1440, 1920, 768, 900, 1023]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 1000 }, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    await p.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
    await p.locator('.features-ribbon-section').first().scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
    const rows = await p.evaluate(() => {
      const svg = [...document.querySelectorAll('.features-ribbon-section svg.features-ribbon-svg')].find((s) => getComputedStyle(s).display !== 'none' && s.getBoundingClientRect().width > 100);
      const path = svg.querySelector('.features-ribbon-stroke'); const m = path.getScreenCTM(); const L = path.getTotalLength(); const pts = [];
      for (let i = 0; i <= 4000; i++) { const q = path.getPointAtLength((L * i) / 4000); pts.push([m.a * q.x + m.c * q.y + m.e, m.b * q.x + m.d * q.y + m.f]); }
      const icons = [...document.querySelectorAll('.feature-ribbon-icon-surface')].map((e) => e.getBoundingClientRect());
      return [...document.querySelectorAll('.feature-ribbon-item')].map((it, idx) => {
        const info = it.querySelector('.feature-ribbon-info'); const ic = icons[idx];
        const rg = document.createRange(); const boxes = [];
        info.querySelectorAll('span,h3,p').forEach((el) => { rg.selectNodeContents(el); for (const q of rg.getClientRects()) boxes.push(q); });
        const bt = Math.max(...boxes.map((q) => q.bottom));
        let dLine = 1e9;
        for (const q of boxes) for (const [x, y] of pts) { const dx = Math.max(q.left - x, 0, x - q.right), dy = Math.max(q.top - y, 0, y - q.bottom); dLine = Math.min(dLine, Math.hypot(dx, dy)); }
        let dIcon = 1e9;
        for (const q of boxes) for (const c of icons) { const dx = Math.max(q.left - c.right, 0, c.left - q.right), dy = Math.max(q.top - c.bottom, 0, c.top - q.bottom); dIcon = Math.min(dIcon, Math.hypot(dx, dy)); }
        return `${it.querySelector('.feature-ribbon-number').textContent}[gap ${Math.round(ic.top - bt)} line ${Math.round(dLine)} icon ${Math.round(dIcon)}]`;
      });
    });
    console.log(String(w).padStart(4), rows.join(' '));
    await ctx.close();
  }
  await b.close();
})();
