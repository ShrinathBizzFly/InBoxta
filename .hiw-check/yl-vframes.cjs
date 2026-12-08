const { chromium } = require(process.argv[2]);
const files = process.argv.slice(3);
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const p = await b.newPage({ viewport: { width: 1200, height: 700 } });
  for (const f of files) {
    await p.setContent(`<body style="margin:0;background:#222"><video id=v muted src="file:///C:/Users/ADMIN/Downloads/${f}" style="width:1200px"></video></body>`);
    const meta = await p.evaluate(() => new Promise((res) => {
      const v = document.getElementById('v');
      v.onloadedmetadata = () => { v.currentTime = Math.min(2.5, v.duration / 2); };
      v.onseeked = () => res(`${v.videoWidth}x${v.videoHeight} ${v.duration.toFixed(1)}s`);
      v.onerror = () => res('error');
    }));
    const el = await p.$('#v');
    await el.screenshot({ path: `.hiw-check/yl/vf-${f.replace('.mp4', '')}.png` });
    console.log(f, meta);
  }
  await b.close();
})();
