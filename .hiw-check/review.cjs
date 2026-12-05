const { chromium } = require(process.argv[3]);
const out = process.argv[2];
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  for (const [name, w, h] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
    // trigger reveal-on-scroll sections
    const total = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < total; y += 500) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y);
      await page.waitForTimeout(120);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(800);
    // section map
    const sections = await page.evaluate(() =>
      [...document.querySelectorAll('section, footer, nav')].map((s) => {
        const r = s.getBoundingClientRect();
        return `${s.tagName.toLowerCase()}#${s.id || '-'} y=${Math.round(r.top + window.scrollY)} h=${Math.round(r.height)}`;
      })
    );
    console.log(name, 'pageHeight', total, '\n ', sections.join('\n  '));
    // slice full page into viewport-ish chunks for reading
    const H = await page.evaluate(() => document.body.scrollHeight);
    const chunk = name === 'desktop' ? 1100 : 1400;
    let i = 0;
    for (let y = 0; y < H; y += chunk, i++) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y);
      await page.waitForTimeout(250);
      await page.screenshot({ path: `${out}/r-${name}-${String(i).padStart(2, '0')}.png`, fullPage: true, clip: { x: 0, y, width: w, height: Math.min(chunk, H - y) } });
    }
    if (name === 'desktop') {
      const text = await page.evaluate(() => document.body.innerText);
      require('fs').writeFileSync(`${out}/r-text.txt`, text);
      const a11y = await page.evaluate(() => ({
        imgsNoAlt: [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length,
        buttonsNoName: [...document.querySelectorAll('button')].filter((b) => !(b.innerText.trim() || b.getAttribute('aria-label'))).length,
        deadLinks: [...document.querySelectorAll('a')].filter((a) => !a.getAttribute('href') || a.getAttribute('href') === '#').map((a) => a.innerText.trim().slice(0, 30)),
        h1: [...document.querySelectorAll('h1')].map((h) => h.innerText),
        title: document.title,
        metaDesc: document.querySelector('meta[name=description]')?.content || null,
        lowContrastSmall: null,
      }));
      console.log(JSON.stringify(a11y, null, 1));
    }
    await page.close();
  }
  await browser.close();
})();
