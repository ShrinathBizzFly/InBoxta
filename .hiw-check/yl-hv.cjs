const { chromium } = require(process.argv[2]);
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const [w, h, tag] of [[1440, 900, 'd'], [820, 1180, 't'], [390, 844, 'm']]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
    await p.waitForTimeout(800);
    const info = await p.evaluate(() => {
      const v = document.querySelector('.tb-hero video');
      if (!v) return 'no <video> (fallback shown)';
      const r = v.getBoundingClientRect();
      return `video ${Math.round(r.width)}x${Math.round(r.height)} error=${v.error ? v.error.message : 'none'} poster=${v.poster.split('/').pop()}`;
    });
    if (tag !== 'd') await p.evaluate(() => scrollTo({ top: document.querySelector('.tb-hero video, .hf').getBoundingClientRect().top + scrollY - 140, behavior: 'instant' }));
    await p.screenshot({ path: `.hiw-check/yl/hv-${tag}.png` });
    console.log(tag, info, errs.join('|'));
    await p.close();
  }
  await b.close();
})();
