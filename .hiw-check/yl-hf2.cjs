const { chromium } = require(process.argv[2]);
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await p.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
  console.log(await p.evaluate(() => document.getAnimations().filter((a) => a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('.hf-overlay')).map((a) => a.animationName + ':' + a.effect.target.getAttribute('class')).slice(0, 40).join('\n')));
  const box = await (await p.$('.hf')).boundingBox();
  for (const t of [0.6, 1.25, 1.6, 2.35]) {
    await p.evaluate((t) => document.getAnimations().filter((a) => !(a.timeline instanceof ViewTimeline)).forEach((a) => { a.pause(); a.currentTime = t * 1000; }), t);
    await p.waitForTimeout(150);
    await p.screenshot({ path: `.hiw-check/yl/hf2-${String(t).replace('.', '_')}.png`, clip: box });
  }
  await b.close();
})();
