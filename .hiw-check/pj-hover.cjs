const { chromium } = require(process.argv[3]);
const out = process.argv[2];
const measure = (i) => {
  const s = document.querySelectorAll('#product .pj-stage')[i];
  const p = s.querySelector('.pj-popup').getBoundingClientRect();
  const w = s.querySelector('.pj-window').getBoundingClientRect();
  // Nearest content above the popup that overlaps it horizontally (own text, or the previous zone/heading).
  const cands = [...document.querySelectorAll('#product .pj-text, #product h2, #product p, #product .pj-connector-v')]
    .map((e) => e.getBoundingClientRect())
    .filter((r) => r.width && r.bottom <= w.top + 1 && r.right > p.left && r.left < p.right);
  const above = Math.max(...cands.map((r) => r.bottom));
  return {
    clearance: Math.round(p.top - above),
    popupAboveWindow: Math.round(w.top - p.top),
    inside: p.left >= w.left - 1 && p.right <= w.right + 1,
    active: [...document.querySelectorAll('#product .pj-stage')].map((x) => (x.hasAttribute('data-active') ? 1 : 0)).join(''),
    opacity: getComputedStyle(s.querySelector('.pj-popup')).opacity,
    clipped: (() => { const t = s.querySelectorAll('.pj-popup .truncate'); return [...t].some((e) => e.scrollWidth > e.clientWidth + 1); })(),
  };
};
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const [name, w, h] of [['desktop', 1440, 900], ['laptop', 1024, 768], ['tablet', 820, 1100], ['mobile', 390, 844], ['tiny', 340, 700]]) {
    for (const theme of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
      await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
      await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), theme);
      await page.addStyleTag({ content: 'header { visibility: hidden !important; }' });
      const before = await page.evaluate(() => document.querySelector('#product').offsetHeight);
      const notes = [];
      for (let i = 0; i < 3; i++) {
        const stage = page.locator('#product .pj-stage').nth(i);
        await stage.scrollIntoViewIfNeeded();
        await stage.locator('.pj-window').first().hover();
        await page.waitForTimeout(100);
        const m = await page.evaluate(measure, i);
        notes.push(`${i + 1}[clr=${m.clearance} out=${m.popupAboveWindow} in=${m.inside} act=${m.active} op=${m.opacity}${m.clipped ? ' CLIPPED' : ''}]`);
        if (theme === 'light' || name === 'desktop') await page.locator('#product .pj-list').screenshot({ path: `${out}/ph-${name}-${theme}-${i + 1}.png` });
      }
      await page.mouse.move(2, 2);
      await page.waitForTimeout(100);
      const after = await page.evaluate(() => ({ h: document.querySelector('#product').offsetHeight, act: document.querySelectorAll('#product .pj-stage[data-active]').length, pageX: document.documentElement.scrollWidth - window.innerWidth }));
      console.log(name.padEnd(8), theme.padEnd(5), notes.join(' '), `| leave->active=${after.act} heightStable=${before === after.h} pageX=${after.pageX}`);
      await page.close();
    }
  }
  // Touch: tap toggles, tapping another switches, tapping outside closes.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
  const act = () => page.evaluate(() => [...document.querySelectorAll('#product .pj-stage')].map((x) => (x.hasAttribute('data-active') ? 1 : 0)).join(''));
  const stages = page.locator('#product .pj-stage');
  const log = [];
  await stages.nth(0).scrollIntoViewIfNeeded(); await stages.nth(0).locator('.pj-window').first().tap({ force: true }); await page.waitForTimeout(700); log.push(`tap1:${await act()}`);
  await page.locator('#product .pj-stage').nth(0).screenshot({ path: `${out}/ph-touch-1.png` });
  await stages.nth(0).locator('.pj-window').first().tap({ force: true }); await page.waitForTimeout(300); log.push(`tap1again:${await act()}`);
  await stages.nth(1).scrollIntoViewIfNeeded(); await stages.nth(1).locator('.pj-window').first().tap({ force: true }); await page.waitForTimeout(300); log.push(`tap2:${await act()}`);
  await stages.nth(2).scrollIntoViewIfNeeded(); await stages.nth(2).locator('.pj-window').first().tap({ force: true }); await page.waitForTimeout(300); log.push(`tap3:${await act()}`);
  await page.locator('#product h2').scrollIntoViewIfNeeded(); await page.locator('#product h2').tap({ force: true }); await page.waitForTimeout(300); log.push(`tapOutside:${await act()}`);
  console.log('touch   ', log.join(' '));
  // Motion on: mid-spring frame on desktop.
  const p2 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await p2.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
  await p2.addStyleTag({ content: 'header { visibility: hidden !important; }' });
  await p2.locator('#product .pj-list').scrollIntoViewIfNeeded();
  await p2.waitForTimeout(4500);
  await p2.locator('#product .pj-stage').nth(1).locator('.pj-window').hover({ force: true });
  await p2.waitForTimeout(200);
  await p2.locator('#product .pj-list').screenshot({ path: `${out}/ph-mid.png` });
  await p2.waitForTimeout(600);
  await p2.locator('#product .pj-stage').nth(2).locator('.pj-window').first().hover({ force: true });
  await p2.waitForTimeout(150);
  const both = await p2.evaluate(() => [...document.querySelectorAll('#product .pj-popup')].map((e) => Number(getComputedStyle(e).opacity).toFixed(2)).join('/'));
  console.log('switch  popup opacities mid-switch (2 fading out, 3 in):', both, '| active:', await p2.evaluate(() => document.querySelectorAll('#product .pj-stage[data-active]').length));
  await browser.close();
})();
