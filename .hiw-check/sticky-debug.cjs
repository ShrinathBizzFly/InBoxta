const { chromium } = require(process.argv[2]);
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:4317/', { waitUntil: 'networkidle' });
  const info = await page.evaluate(() => {
    const track = document.querySelector('#how-it-works .mt-8');
    const sticky = track.firstElementChild;
    const anc = [];
    for (let e = sticky.parentElement; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.overflow !== 'visible' || cs.overflowX !== 'visible' || cs.overflowY !== 'visible') anc.push(`${e.tagName}.${e.className.slice(0,40)} ${cs.overflowX}/${cs.overflowY}`);
    }
    return { styleTop: sticky.style.top, anc };
  });
  console.log(JSON.stringify(info));
  const top = await page.evaluate(() => document.querySelector('#how-it-works .mt-8').getBoundingClientRect().top + scrollY);
  for (const dy of [-300, 0, 300, 900, 1500, 2000]) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), top + dy - 200);
    await page.waitForTimeout(50);
    console.log(dy, await page.evaluate(() => Math.round(document.querySelector('#how-it-works .mt-8').firstElementChild.getBoundingClientRect().top)));
  }
  await browser.close();
})();
