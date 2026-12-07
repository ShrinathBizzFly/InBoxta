const { chromium } = require(process.argv[3]);
const out = process.argv[2];
const state = () => {
  const track = document.querySelector('#how-it-works .mt-8');
  const sticky = track.firstElementChild;
  const active = [...document.querySelectorAll('#how-it-works [role=tab]')].findIndex((t) => t.getAttribute('aria-selected') === 'true');
  return {
    active,
    stickyTop: Math.round(sticky.getBoundingClientRect().top),
    pos: getComputedStyle(sticky).position,
    pad: track.children[1] ? track.children[1].style.height : "",
    panel: document.querySelector('#hiw-panel')?.className.match(/hiw-t\d/)?.[0],
    pageX: document.documentElement.scrollWidth - window.innerWidth,
  };
};
const sizes = [['desktop', 1440, 900], ['short', 1388, 725], ['laptop', 1024, 768], ['tablet', 820, 1100], ['mobile', 390, 844], ['tiny', 340, 700]];
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const [name, w, h] of sizes) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
    const sectionTop = await page.evaluate(() => document.querySelector('#how-it-works').getBoundingClientRect().top + scrollY);
    const sectionH = await page.evaluate(() => document.querySelector('#how-it-works').offsetHeight);
    const s0 = await page.evaluate(state);
    const seq = [];
    const tops = new Set();
    let renders = 0;
    // Scroll down in steps, then back up.
    const positions = [];
    for (let y = sectionTop - 200; y <= sectionTop + sectionH; y += 60) positions.push(y);
    for (const dir of ['down', 'up']) {
      const list = dir === 'down' ? positions : [...positions].reverse();
      const actives = [];
      for (const y of list) {
        await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y);
        await page.waitForTimeout(40);
        const s = await page.evaluate(state);
        if (actives[actives.length - 1] !== s.active) actives.push(s.active);
        if (s.pos === 'sticky' && s.stickyTop > 0 && s.stickyTop < h / 2) tops.add(s.stickyTop);
      }
      seq.push(`${dir}:${actives.join('')}`);
    }
    // After scrolling past the section, the page continues normally (not trapped).
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), sectionTop + sectionH + 400);
    await page.waitForTimeout(60);
    const nextVisible = await page.evaluate(() => document.querySelector('#how-it-works').getBoundingClientRect().bottom < window.innerHeight);

    // Click sync: from the top of the track, click step 3 then step 1.
    let click = '';
    if (s0.pad) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), sectionTop + 150);
      await page.waitForTimeout(200);
      await page.getByRole('tab').nth(2).click();
      await page.waitForTimeout(1600);
      const a = await page.evaluate(state);
      await page.getByRole('tab').nth(0).click();
      await page.waitForTimeout(1600);
      const b = await page.evaluate(state);
      await page.getByRole('tab').nth(3).click();
      await page.waitForTimeout(1600);
      const c = await page.evaluate(state);
      if (name === 'desktop' || name === 'mobile') await page.screenshot({ path: `${out}/sc-${name}-s4.png` });
      // Small scroll nudge must not drift off the clicked step.
      await page.mouse.wheel(0, 40);
      await page.waitForTimeout(200);
      const d = await page.evaluate(state);
      click = `click3->${a.active} click1->${b.active} click4->${c.active} nudge->${d.active}`;
    }
    console.log(name.padEnd(8), `pad=${s0.pad || 'none'}`, seq.join(' '), `stickyTops=${[...tops].join(',')}`, `pastSection=${nextVisible}`, click, `pageX=${s0.pageX}`);
    await page.close();
  }

  // Reduced motion: same mapping, instant jumps.
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
  const top = await page.evaluate(() => document.querySelector('#how-it-works').getBoundingClientRect().top + scrollY);
  await page.evaluate((y) => window.scrollTo({ top: y + 200, behavior: 'instant' }), top);
  await page.waitForTimeout(100);
  await page.getByRole('tab').nth(2).click();
  await page.waitForTimeout(100);
  const rm = await page.evaluate(state);
  console.log('reduced ', `click3->${rm.active}`, `anims=${await page.evaluate(() => document.getAnimations().filter((a) => a.effect?.target?.closest?.('#how-it-works')).length)}`);
  await page.screenshot({ path: `${out}/sc-reduced.png` });
  await page.close();
  await browser.close();
})();
