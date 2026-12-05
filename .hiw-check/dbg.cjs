const { chromium } = require(process.argv[2]);
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
  await page.locator('.hiw-stack').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  for (const i of [1, 2, 3]) {
    await page.getByRole('tab').nth(i).click();
    await page.waitForTimeout(1200);
    const r = await page.evaluate((i) => {
      const cards = [...document.querySelectorAll('.hiw-card')];
      const a = cards[i];
      a.scrollIntoView({ block: 'center' });
      const b = a.getBoundingClientRect();
      const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
      return {
        hit: hit && (hit.className.baseVal ?? hit.className).toString().slice(0, 60),
        hitCard: cards.findIndex((c) => c.contains(hit)),
        cards: cards.map((c) => { const s = getComputedStyle(c); return `${s.zIndex}|${s.animationName}|${s.pointerEvents}`; }),
      };
    }, i);
    console.log(i + 1, JSON.stringify(r));
  }
  await browser.close();
})();
