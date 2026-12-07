const { chromium } = require(process.argv[3]);
const out = process.argv[2];
const spillOf = () => {
  const scene = document.querySelector('#hiw-panel .hiw-scene');
  const mb = scene.parentElement.getBoundingClientRect();
  let worst = 0;
  scene.querySelectorAll('*').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (!r.width || getComputedStyle(el).opacity === '0') return;
    worst = Math.max(worst, mb.top - r.top, r.bottom - (mb.bottom - 22), mb.left - r.left, r.right - mb.right);
  });
  return { spill: Math.round(worst), pageX: document.documentElement.scrollWidth - window.innerWidth };
};
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const sizes = [['desktop', 1440, 900], ['short', 1388, 725], ['laptop', 1024, 768], ['tablet', 820, 1100], ['mobile', 390, 844], ['tiny', 340, 700]];
  for (const [name, w, h] of sizes) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: 'header { visibility: hidden !important; }' });
    await page.locator('#how-it-works').scrollIntoViewIfNeeded();
    const tabs = page.getByRole('tab');
    const notes = [];
    for (let i = 0; i < 4; i++) {
      await tabs.nth(i).click();
      await page.waitForTimeout(250);
      const info = await page.evaluate(spillOf);
      notes.push(`s${i + 1}[spill=${info.spill} pageX=${info.pageX}]`);
      if (name === 'mobile' || name === 'short') await page.locator('#hiw-panel').screenshot({ path: `${out}/c-${name}-s${i + 1}.png` });
    }
    console.log(name.padEnd(8), notes.join(' '));
    await page.close();
  }

  // Motion on: mid and final frames per step, then the interactive approval.
  for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
    await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), theme);
    await page.addStyleTag({ content: 'header { visibility: hidden !important; }' });
    await page.locator('#how-it-works').scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
    const tabs = page.getByRole('tab');
    for (let i = 0; i < 4; i++) {
      await tabs.nth(i).click();
      if (theme === 'light') {
        if (i === 1) {
          await page.waitForTimeout(330);
          await page.locator('.hiw-stack').screenshot({ path: `${out}/c-switch-mid.png` });
          await page.waitForTimeout(1250);
        } else await page.waitForTimeout(1600);
        await page.locator('#hiw-panel .hiw-media').screenshot({ path: `${out}/c-mid-s${i + 1}.png` });
      }
      await page.waitForTimeout(theme === 'light' ? 2900 : 4200);
      if (theme === 'light') await page.locator('#hiw-panel .hiw-media').screenshot({ path: `${out}/c-end-s${i + 1}.png` });
    }
    const section = page.locator('#how-it-works');
    await section.screenshot({ path: `${out}/c-section-${theme}-pending.png` });
    await page.getByRole('button', { name: /Approve \(demo/ }).click();
    await page.waitForTimeout(260);
    if (theme === 'light') await page.locator('#hiw-panel .hiw-media').screenshot({ path: `${out}/c-approve-burst.png` });
    await page.waitForTimeout(900);
    await page.locator('#hiw-panel .hiw-media').screenshot({ path: `${out}/c-approve-${theme}.png` });
    const state = await page.evaluate(() => ({
      approved: !!document.querySelector('#hiw-panel .hiw-approve.is-approved'),
      live: document.querySelector('#hiw-panel [aria-live]')?.textContent,
      cardTheme: document.querySelector('#hiw-panel').className.match(/hiw-t\d/)[0],
      hc: getComputedStyle(document.querySelector('#hiw-panel')).getPropertyValue('--hc'),
      green: getComputedStyle(document.querySelector('#hiw-panel .hiw-approve')).backgroundColor,
    }));
    console.log(theme, JSON.stringify(state));
    // Switching away and back resets the demo.
    await tabs.nth(0).click();
    await page.waitForTimeout(900);
    await tabs.nth(3).click();
    await page.waitForTimeout(900);
    console.log(theme, 'reset after switching:', !(await page.evaluate(() => !!document.querySelector('#hiw-panel .hiw-approve.is-approved'))));
    await page.close();
  }
  await browser.close();
})();
