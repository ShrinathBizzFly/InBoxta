const { chromium } = require(process.argv[3]);
const out = process.argv[2];
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const sizes = [['desktop', 1440, 900], ['tablet', 820, 1100], ['mobile', 390, 844], ['small', 700, 900], ['laptop', 1024, 768], ['tiny', 340, 700]];
  for (const [name, w, h] of sizes) {
    for (const motion of ['no-preference', 'reduce']) {
      const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: motion });
      await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
      await page.locator('#how-it-works').scrollIntoViewIfNeeded();
      await page.waitForTimeout(800);
      const tabs = page.getByRole('tab');
      const notes = [];
      for (let i = 0; i < 4; i++) {
        await tabs.nth(i).click();
        const media = page.locator('#hiw-panel .hiw-scene').locator('..');
        if (motion === 'no-preference' && name === 'desktop') {
          await page.waitForTimeout(1300);
          await media.screenshot({ path: `${out}/a-${name}-s${i + 1}-mid.png` });
        }
        await page.waitForTimeout(motion === 'reduce' ? 300 : 3600);
        const info = await page.evaluate(() => {
          const scenes = document.querySelectorAll('.hiw-scene');
          const scene = scenes[0];
          const mb = scene.parentElement.getBoundingClientRect();
          const cb = scene.firstElementChild.getBoundingClientRect();
          const overflow = Math.max(0, mb.top - cb.top, cb.bottom - (mb.bottom - 24), mb.left - cb.left, cb.right - mb.right);
          return { count: scenes.length, overflow: Math.round(overflow), pageX: document.documentElement.scrollWidth - window.innerWidth };
        });
        notes.push(`s${i + 1}[scenes=${info.count} spill=${info.overflow} pageX=${info.pageX}]`);
        await media.screenshot({ path: `${out}/a-${name}-${motion === 'reduce' ? 'rm-' : ''}s${i + 1}.png` });
      }
      console.log(name, motion, notes.join(' '));
      await page.close();
    }
  }
  await browser.close();
})();
