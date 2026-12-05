const { chromium } = require(process.argv[3]);
const out = process.argv[2];
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const sizes = [['desktop', 1440, 900], ['tablet', 820, 1100], ['mobile', 390, 844]];
  for (const [name, w, h] of sizes) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
    const sec = page.locator('#how-it-works');
    await sec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const tabs = page.getByRole('tab');
    const results = [];
    for (let i = 0; i < 4; i++) {
      await tabs.nth(i).click();
      await page.waitForTimeout(600);
      const sel = await tabs.nth(i).getAttribute('aria-selected');
      const heading = await page.locator('#hiw-panel h3').innerText();
      const box = await page.locator('#hiw-panel').boundingBox();
      results.push(`${i + 1}:${sel}:${heading}:h=${Math.round(box.height)}`);
      if (name === 'desktop' || i === 1) await sec.screenshot({ path: `${out}/${name}-step${i + 1}.png` });
    }
    await tabs.nth(1).focus();
    await page.keyboard.press('ArrowDown');
    const kb = await page.locator('#hiw-panel h3').innerText();
    console.log(name, 'overflowX=', overflow, results.join(' | '), 'kb->', kb);
    await page.close();
  }
  await browser.close();
})();
