// Captures the hero animation at several points of its 6.5s cycle.
const { chromium } = require(process.argv[2]);
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const [w, h, tag] of [[1440, 900, 'd'], [390, 844, 'm']]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
    if (tag === 'm') await p.evaluate(() => scrollTo({ top: document.querySelector('.hf').getBoundingClientRect().top + scrollY - 120, behavior: 'instant' }));
    const box = await (await p.$('.hf')).boundingBox();
    for (const t of tag === 'd' ? [0.5, 1.5, 2.4, 3.1, 4.0] : [3.1]) {
      // Pause every animation at time t of its timeline so frames are deterministic.
      await p.evaluate((t) => document.getAnimations().filter((a) => !(a.timeline instanceof ViewTimeline)).forEach((a) => { a.pause(); a.currentTime = t * 1000; }), t);
      await p.waitForTimeout(150);
      await p.screenshot({ path: `.hiw-check/yl/hf-${tag}-${t}.png`, clip: box });
    }
    if (tag === 'd') await p.screenshot({ path: '.hiw-check/yl/hf-d-hero.png' });
    console.log(tag, Math.round(box.width) + 'x' + Math.round(box.height), 'anims', await p.evaluate(() => document.querySelectorAll('.hf-overlay *').length), errs.join('|'));
    await p.close();
  }
  await b.close();
})();
