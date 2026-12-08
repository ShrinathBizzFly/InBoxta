// Reads the video's metadata and writes its first frame as a JPEG poster.
const { chromium } = require(process.argv[2]);
const fs = require('fs');
const [, , , video, posterOut] = process.argv;
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const p = await b.newPage();
  await p.goto('http://localhost:4317/');
  const r = await p.evaluate((src) => new Promise((res) => {
    const v = document.createElement('video');
    v.muted = true; v.preload = 'auto'; v.src = src;
    v.onloadedmetadata = () => { v.currentTime = 0.05; };
    v.onseeked = () => {
      const c = document.createElement('canvas');
      c.width = v.videoWidth; c.height = v.videoHeight;
      c.getContext('2d').drawImage(v, 0, 0);
      res({ w: v.videoWidth, h: v.videoHeight, d: v.duration, jpg: c.toDataURL('image/jpeg', 0.82) });
    };
    v.onerror = () => res({ error: String(v.error && v.error.message) });
  }), video);
  if (r.error) { console.log('error', r.error); process.exit(1); }
  fs.writeFileSync(posterOut, Buffer.from(r.jpg.split(',')[1], 'base64'));
  console.log(`${r.w}x${r.h}, ${r.d.toFixed(2)}s, poster ${fs.statSync(posterOut).size} bytes`);
  await b.close();
})();
