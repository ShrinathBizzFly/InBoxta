// Usage: node measure.cjs <outJson> <playwright-core path>
const { chromium } = require(process.argv[3]);
const fs = require('fs');
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const result = {};
  for (const [name, w, h] of [['desktop', 1440, 900], ['tablet', 820, 1100], ['mobile', 390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    result[name] = await page.evaluate(() => {
      const sections = [...document.querySelectorAll('main > section, section, footer')]
        .filter((el, i, arr) => arr.indexOf(el) === i);
      const hero = document.querySelector('section'); // first section is the hero
      const props = ['fontSize', 'lineHeight', 'fontWeight', 'paddingTop', 'paddingBottom', 'marginTop', 'marginBottom', 'color', 'backgroundColor'];
      const heroFingerprint = [hero, ...hero.querySelectorAll('*')].map((el) => {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return [el.tagName, Math.round(r.x), Math.round(r.y + window.scrollY), Math.round(r.width), Math.round(r.height), ...props.map((p) => cs[p])].join('|');
      });
      return {
        heroHTML: hero.outerHTML.length,
        heroFingerprint,
        sections: sections.map((s) => ({ id: s.id || s.tagName.toLowerCase(), h: Math.round(s.getBoundingClientRect().height) })),
        pageHeight: document.body.scrollHeight,
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
      };
    });
    await page.close();
  }
  fs.writeFileSync(process.argv[2], JSON.stringify(result));
  for (const k of Object.keys(result)) {
    console.log(k, 'page', result[k].pageHeight, 'overflowX', result[k].overflowX, '|', result[k].sections.map((s) => `${s.id}:${s.h}`).join(' '));
  }
  await browser.close();
})();
