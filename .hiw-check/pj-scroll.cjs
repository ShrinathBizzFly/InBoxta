const { chromium } = require(process.argv[3]);
const out = process.argv[2];
const zonesState = () =>
  [...document.querySelectorAll('#product [data-pj-reveal]')].map((z) => (z.classList.contains('is-in') ? 1 : 0)).join('');
const freeze = ([t, sel]) =>
  document.getAnimations().forEach((a) => {
    const el = a.effect?.target;
    if (el?.closest?.(sel)) { a.pause(); a.currentTime = t; }
  });
const resume = (sel) =>
  document.getAnimations().forEach((a) => { const el = a.effect?.target; if (el?.closest?.(sel)) a.play(); });
const scrollToEl = async (page, sel, offset = 120) => {
  await page.evaluate(([sel, offset]) => {
    const el = document.querySelector(sel);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'instant' });
  }, [sel, offset]);
};
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });

  for (const [name, w, h] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: 'header { visibility: hidden !important; }' });
    const log = [`load:${await page.evaluate(zonesState)}`];

    // Layout must not move while animating: record rects before reveal.
    const rects = () => page.evaluate(() =>
      [...document.querySelectorAll('#product h2, #product .pj-list, #product .pj-benefits, #product')].map((e) => {
        const r = e.getBoundingClientRect(); return `${Math.round(r.top + window.scrollY)}:${Math.round(r.height)}`;
      }).join(' '));
    const before = await rects();

    await scrollToEl(page, '#product', 0);
    await page.waitForTimeout(120);
    log.push(`header:${await page.evaluate(zonesState)}`);
    if (name === 'desktop') {
      await page.evaluate(freeze, [450, '#product .pj-zone:first-child']);
      await page.locator('#product .pj-zone').first().screenshot({ path: `${out}/ps-header-450.png` });
      await page.evaluate(freeze, [1250, '#product .pj-zone:first-child']);
      await page.locator('#product .pj-zone').first().screenshot({ path: `${out}/ps-header-1250.png` });
      await page.evaluate(resume, '#product .pj-zone:first-child');
    }

    await scrollToEl(page, '#product .pj-list', name === 'desktop' ? 140 : 100);
    await page.waitForTimeout(150);
    log.push(`list:${await page.evaluate(zonesState)}`);
    if (name === 'desktop') {
      for (const t of [700, 1700, 2150, 2900, 3400]) {
        await page.evaluate(freeze, [t, '#product .pj-list']);
        await page.locator('#product .pj-list').screenshot({ path: `${out}/ps-list-${t}.png` });
      }
      await page.evaluate(resume, '#product .pj-list');
    }
    await page.waitForTimeout(3800);

    await scrollToEl(page, '#product .pj-benefits', 420);
    await page.waitForTimeout(150);
    log.push(`bottom:${await page.evaluate(zonesState)}`);
    if (name === 'desktop') {
      const bottom = page.locator('#product .pj-zone').last();
      for (const t of [350, 800]) {
        await page.evaluate(freeze, [t, '#product .pj-zone:last-child']);
        await bottom.screenshot({ path: `${out}/ps-bottom-${t}.png` });
      }
      await page.evaluate(resume, '#product .pj-zone:last-child');
    }
    await page.waitForTimeout(2000);
    const after = await rects();

    // Scroll away and back: nothing should replay.
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(300);
    await scrollToEl(page, '#product .pj-list', 140);
    await page.waitForTimeout(300);
    const replaying = await page.evaluate(() =>
      document.getAnimations().filter((a) => {
        const el = a.effect?.target;
        return el?.closest?.('#product') && !el.closest('.pj-float') && !el.classList?.contains('pj-twinkle') && !el.classList?.contains('pj-ping')
          && a.playState === 'running' && a.effect.getComputedTiming().iterations !== Infinity;
      }).length);
    const ambient = await page.evaluate(() => document.querySelector('#product').classList.contains('is-playing'));
    console.log(name.padEnd(8), log.join(' '), '| layoutStable:', before === after, '| replaying after return:', replaying, '| ambient on:', ambient,
      '| pageX:', await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth));
    if (before !== after) console.log('  before', before, '\n  after ', after);
    if (name === 'mobile') await page.locator('#product').screenshot({ path: `${out}/ps-mobile-final.png` });
    await page.close();
  }

  // Reduced motion: everything visible immediately, nothing animates.
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
  const rm = await page.evaluate(() => ({
    zones: [...document.querySelectorAll('#product [data-pj-reveal]')].every((z) => z.classList.contains('is-in')),
    running: document.getAnimations().filter((a) => a.effect?.target?.closest?.('#product')).length,
    sheenColor: getComputedStyle(document.querySelector('#product .pj-sheen')).backgroundPositionX,
  }));
  console.log('reduced ', JSON.stringify(rm));
  await page.close();
  await browser.close();
})();
