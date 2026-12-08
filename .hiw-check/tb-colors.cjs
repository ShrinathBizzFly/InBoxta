const { chromium } = require(process.argv[2]);
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('https://www.thunderbird.net/en-US/', { waitUntil: 'networkidle', timeout: 60000 });
  const r = await page.evaluate(() => {
    const out = {};
    const st = (e, keys) => { const c = getComputedStyle(e); return keys.map((k) => `${k}=${c[k]}`).join(' ; '); };
    const all = [...document.querySelectorAll('*')];
    const grad = all.filter((e) => getComputedStyle(e).backgroundImage.includes('gradient') && (getComputedStyle(e).webkitBackgroundClip === 'text' || getComputedStyle(e).backgroundClip === 'text')).slice(0, 3);
    out.gradText = grad.map((e) => `${e.textContent.trim().slice(0, 20)} :: ${getComputedStyle(e).backgroundImage}`);
    const btn = all.find((e) => /^\s*Download\s*$/.test(e.textContent) && (e.tagName === 'A' || e.tagName === 'BUTTON'));
    if (btn) out.btn = st(btn, ['backgroundImage', 'backgroundColor', 'color', 'borderRadius', 'borderColor', 'borderWidth', 'boxShadow', 'padding', 'fontWeight', 'fontSize']);
    const sec = document.querySelector('section');
    out.hero = st(sec, ['backgroundColor', 'backgroundImage', 'color']);
    for (const e of all.slice(0, 400)) { const c = getComputedStyle(e); if (c.backgroundImage.includes('radial') || (c.backgroundImage.includes('gradient') && e.getBoundingClientRect().height > 300)) { out.heroBgs = (out.heroBgs || []).concat(`${e.tagName}.${(e.className+'').slice(0,30)} ${c.backgroundImage.slice(0, 260)} | bg=${c.backgroundColor}`); } }
    const nav = document.querySelector('nav, header'); out.nav = st(nav, ['backgroundColor', 'color']);
    const h = [...document.querySelectorAll('h1,h2')].slice(0, 3).map((x) => st(x, ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'color', 'lineHeight']));
    out.headings = h;
    const p = document.querySelector('section p'); out.p = st(p, ['color', 'fontSize', 'fontWeight']);
    const foot = document.querySelector('footer'); out.footer = foot && st(foot, ['backgroundColor', 'backgroundImage', 'color']);
    const cards = all.filter((e) => getComputedStyle(e).borderRadius !== '0px' && e.getBoundingClientRect().width > 250 && getComputedStyle(e).boxShadow !== 'none').slice(0, 3);
    out.cards = cards.map((e) => st(e, ['backgroundColor', 'borderRadius', 'boxShadow', 'border']));
    return out;
  });
  console.log(JSON.stringify(r, null, 1));
  await browser.close();
})();
