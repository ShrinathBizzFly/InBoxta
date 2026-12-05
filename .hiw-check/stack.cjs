const { chromium } = require(process.argv[3]);
const out = process.argv[2];
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const sizes = [['desktop', 1440, 900], ['laptop', 1024, 768], ['tablet', 820, 1100], ['mobile', 390, 844], ['tiny', 340, 700]];
  const order = [1, 2, 3, 0, 2, 0]; // includes non-adjacent jumps
  for (const [name, w, h] of sizes) {
    for (const motion of ['no-preference', 'reduce']) {
      const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: motion });
      await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
      const stack = page.locator('.hiw-stack');
      await stack.scrollIntoViewIfNeeded();
      await page.waitForTimeout(1200);
      const shotBox = async (file) => { await stack.screenshot({ path: file }); };
      if (motion === 'no-preference') await shotBox(`${out}/k-${name}-initial.png`);
      const tabs = page.getByRole('tab');
      const notes = [];
      for (const [k, i] of order.entries()) {
        await tabs.nth(i).click();
        if (motion === 'no-preference' && k === 0) {
          await page.waitForTimeout(330);
          await shotBox(`${out}/k-${name}-mid.png`);
        }
        await page.waitForTimeout(motion === 'reduce' ? 200 : 900);
        const r = await page.evaluate((i) => {
          const cards = [...document.querySelectorAll('.hiw-card')];
          const active = cards[i];
          active.scrollIntoView({ block: 'center', behavior: 'instant' });
          const box = active.getBoundingClientRect();
          const hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
          const cs = getComputedStyle(active);
          return {
            onTop: active.contains(hit),
            isActiveClass: active.classList.contains('is-active'),
            filter: cs.filter,
            playing: document.querySelectorAll('.hiw-scene:not(.hiw-static)').length,
            panelId: document.getElementById('hiw-panel') === active,
            pageX: document.documentElement.scrollWidth - window.innerWidth,
            peek: Math.round(cards.reduce((m, c) => Math.min(m, c.getBoundingClientRect().top), Infinity) - box.top),
          };
        }, i);
        notes.push(`${i + 1}:${r.onTop && r.isActiveClass && r.panelId ? 'ok' : 'BAD'} f=${r.filter} play=${r.playing} pX=${r.pageX} peek=${r.peek}`);
      }
      if (motion === 'no-preference') await shotBox(`${out}/k-${name}-end.png`);
      else await shotBox(`${out}/k-${name}-rm.png`);
      console.log(name, motion, '\n  ' + notes.join('\n  '));
      await page.close();
    }
  }
  await browser.close();
})();
