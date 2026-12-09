// Removes the static decorative gold rings (top-right) of the hero replacement video.
// Camera is static, so the ring layer is fixed: ring = median(frames) - clean background. We build that difference as two
// RGB images (positive / negative part) and subtract it from every frame, so all animated light (panel glow, sparkles)
// still plays on top. Clean background = normalized-convolution fill from nearby clean pixels + the faint grid redrawn.
// Also handles the rings seen *through* the semi-transparent "AI Draft Ready" panel (panel background pixels only).
// usage: node vm-patch.cjs <ffmpeg> <video> <outDir>
const { execFileSync } = require('child_process');
const fs = require('fs');
const [FF, SRC, OUT] = process.argv.slice(2);
const W = 1280, H = 720, N = W * H;

const frameAt = (t) => execFileSync(FF, ['-v', 'error', '-ss', String(t), '-i', SRC, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: N * 4 });
const times = [0.2, 0.9, 1.6, 2.3, 3.0, 3.7, 4.4, 5.1, 5.8, 6.5, 7.2, 7.9, 8.6, 9.3, 9.9];
const frames = times.map(frameAt);
const med = Buffer.alloc(N * 3);
{ const tmp = new Array(frames.length);
  for (let i = 0; i < N * 3; i++) { for (let k = 0; k < frames.length; k++) tmp[k] = frames[k][i]; tmp.sort((a, b) => a - b); med[i] = tmp[frames.length >> 1]; } }
const px = (i) => [med[i * 3], med[i * 3 + 1], med[i * 3 + 2]];
const luma = (i) => 0.299 * med[i * 3] + 0.587 * med[i * 3 + 1] + 0.114 * med[i * 3 + 2];
const warm = (i) => { const [r, g, b] = px(i); return r - b >= 3 && r >= 8 && g >= b; };

const inRect = (x, y, x0, y0, x1, y1) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
const PANEL = [877, 153, 1251, 257];                       // AI Draft Ready panel incl. border
const inPanel = (x, y) => inRect(x, y, ...PANEL);
const inPanelInner = (x, y) => inRect(x, y, PANEL[0] + 3, PANEL[1] + 3, PANEL[2] - 3, PANEL[3] - 3);
const protectedArea = (x, y) =>
  inRect(x, y, 796, 182, 878, 314) ||                      // connector line + arrow into the panel
  inRect(x, y, 868, 318, 1280, 720) ||                     // task panels and below
  (x < 822 && y > 135 && !(x >= 770 && y <= 200));                                    // processor, its glow and sparkles
const inZone = (x, y) => ((x >= 690 && y <= 135) || (x >= 822 && y <= 316)) && !protectedArea(x, y) && !inPanel(x, y);
// panel background (not text / avatar / buttons): dark, low luma
const panelBg = (x, y, i) => inPanelInner(x, y) && !inCorner(x, y) && luma(i) < 62 && !inRect(x, y, 889, 166, 941, 219); // avatar protected
const inCorner = (x, y) => (x <= PANEL[0] + 14 || x >= PANEL[2] - 14) && (y <= PANEL[1] + 14 || y >= PANEL[3] - 14);
const panelEdge = (x, y) => inPanel(x, y) && (!inPanelInner(x, y) || inCorner(x, y));

// ring masks
const hard = new Uint8Array(N);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const i = y * W + x;
  if (inZone(x, y) && warm(i)) hard[i] = 1;
  else if (panelBg(x, y, i) && warm(i)) hard[i] = 2;
  else if (panelEdge(x, y) && warm(i)) hard[i] = 3;
}
const mask = new Uint8Array(N);                            // 1 = outside ring, 2 = through-panel ring
const dilate = (r, kind, allow) => {
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x; if (mask[i] || !allow(x, y, i)) continue;
    let on = false;
    for (let dy = -r; dy <= r && !on; dy++) for (let dx = -r; dx <= r; dx++) {
      const xx = x + dx, yy = y + dy;
      if (xx >= 0 && yy >= 0 && xx < W && yy < H && hard[yy * W + xx] === kind && dx * dx + dy * dy <= r * r) { on = true; break; }
    }
    if (on) mask[i] = kind;
  }
};
dilate(3, 1, (x, y) => inZone(x, y));
dilate(1, 2, (x, y, i) => panelBg(x, y, i));
dilate(1, 3, (x, y) => panelEdge(x, y));

const boxBlur = (src, r) => {
  const a = Float32Array.from(src), b = new Float32Array(N);
  for (let pass = 0; pass < 3; pass++) {
    for (let y = 0; y < H; y++) { let s = 0; const row = y * W;
      for (let x = -r; x <= r; x++) s += a[row + Math.min(W - 1, Math.max(0, x))];
      for (let x = 0; x < W; x++) { b[row + x] = s / (2 * r + 1); s += a[row + Math.min(W - 1, x + r + 1)] - a[row + Math.max(0, x - r)]; } }
    for (let x = 0; x < W; x++) { let s = 0;
      for (let y = -r; y <= r; y++) s += b[Math.min(H - 1, Math.max(0, y)) * W + x];
      for (let y = 0; y < H; y++) { a[y * W + x] = s / (2 * r + 1); s += b[Math.min(H - 1, y + r + 1) * W + x] - b[Math.max(0, y - r) * W + x]; } }
  }
  return a;
};
const gridX = [643, 730, 815, 899, 983, 1068, 1151, 1235];
const gridY = [71, 154, 237, 321];
const nearGrid = (x, y) => gridX.some((g) => Math.abs(x - g) <= 1) || gridY.some((g) => Math.abs(y - g) <= 1);

// clean estimate by normalized convolution, separately for the open background and for the panel background
const fill = (knownFn) => {
  const known = new Float32Array(N);
  for (let i = 0; i < N; i++) known[i] = knownFn(i % W, (i / W) | 0, i) ? 1 : 0;
  const den = [boxBlur(known, 8), boxBlur(known, 22), boxBlur(known, 60)];
  const out = new Float32Array(N * 3);
  for (let c = 0; c < 3; c++) {
    const ch = new Float32Array(N); for (let i = 0; i < N; i++) ch[i] = med[i * 3 + c] * known[i];
    const num = [boxBlur(ch, 8), boxBlur(ch, 22), boxBlur(ch, 60)];
    for (let i = 0; i < N; i++) {
      let v = med[i * 3 + c];
      for (let k = 0; k < 3; k++) if (den[k][i] > 0.12) { v = num[k][i] / den[k][i]; break; }
      out[i * 3 + c] = v;
    }
  }
  return out;
};
const openClean = fill((x, y, i) => !mask[i] && !warm(i) && !nearGrid(x, y) && !inPanel(x, y) && !protectedArea(x, y) && luma(i) < 30);
const panelClean = fill((x, y, i) => !mask[i] && !warm(i) && panelBg(x, y, i));
const edgeClean = fill((x, y, i) => !mask[i] && !warm(i) && panelEdge(x, y));

// clean plate + grid; difference (ring layer) = med - clean, feathered
const dval = new Float32Array(N * 3), has = new Uint8Array(N);
const dpos = Buffer.alloc(N * 3), dneg = Buffer.alloc(N * 3), plate = Buffer.from(med), maskImg = Buffer.alloc(N);
const soft = boxBlur(Float32Array.from(mask, (m) => (m ? 1 : 0)), 1);
let n1 = 0, n2 = 0;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const i = y * W + x;
  const kind = mask[i];
  const area = kind || (soft[i] > 0 && (inZone(x, y) || panelBg(x, y, i) || panelEdge(x, y)) ? (inZone(x, y) ? 1 : panelEdge(x, y) ? 3 : 2) : 0);
  if (!area) continue;
  const a = kind ? 1 : Math.min(1, soft[i] * 1.6);
  if (kind === 1) n1++; else if (kind === 2) n2++;
  let add = 0;
  if (area === 1) {
    for (const g of gridX) { const d = Math.abs(x - g); if (d === 0) add = Math.max(add, 5); else if (d === 1) add = Math.max(add, 2); }
    for (const g of gridY) { const d = Math.abs(y - g); if (d === 0) add = Math.max(add, 5); else if (d === 1) add = Math.max(add, 2); }
  }
  if (area === 3) continue;                                // border band: done below, from its neighbours
  const src = area === 1 ? openClean : panelClean;
  for (let c = 0; c < 3; c++) {
    const clean = Math.max(0, Math.min(255, src[i * 3 + c] + add));
    const d = (med[i * 3 + c] - clean) * a;
    dval[i * 3 + c] = d; has[i] = 1;
    if (d > 0) dpos[i * 3 + c] = Math.min(255, Math.round(d)); else dneg[i * 3 + c] = Math.min(255, Math.round(-d));
    plate[i * 3 + c] = Math.max(0, Math.min(255, Math.round(med[i * 3 + c] - d)));
  }
  maskImg[i] = Math.round(a * 255);
}
// Panel border band: the ring is continuous across the 3px border, so its contribution there is interpolated from the
// already-cleaned pixels just outside/inside the border (vertical neighbours on top/bottom edges, horizontal on sides).
// The border line keeps its own brightness; only the ring's tint is removed.
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const i = y * W + x;
  if (!panelEdge(x, y) || !(mask[i] === 3 || soft[i] > 0)) continue;
  const acc = [0, 0, 0]; let wsum = 0;
  for (const [sx, sy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    for (let k = 1; k <= 7; k++) {
      const xx = x + sx * k, yy = y + sy * k; if (xx < 0 || yy < 0 || xx >= W || yy >= H) break;
      const j = yy * W + xx;
      if (has[j]) { const w = 1 / k; for (let c = 0; c < 3; c++) acc[c] += dval[j * 3 + c] * w; wsum += w; break; }
      if (!panelEdge(xx, yy)) break;
    }
  }
  if (!wsum) continue;
  // border is neutral grey: corrected value = grey at the de-ringed brightness
  const sub = [0, 1, 2].map((c) => med[i * 3 + c] - Math.max(0, acc[c] / wsum));
  const grey = (sub[0] + sub[1] + sub[2]) / 3;
  for (let c = 0; c < 3; c++) {
    const target = Math.max(0, Math.min(255, Math.round(grey + 1.2 * (c - 1))));   // keep the faint cool tint of the border
    const d = med[i * 3 + c] - target;
    if (d > 0) dpos[i * 3 + c] = Math.min(255, Math.round(d)); else dneg[i * 3 + c] = Math.min(255, Math.round(-d));
    plate[i * 3 + c] = target;
  }
  maskImg[i] = 255;
}
const save = (buf, fmt, name) => {
  fs.writeFileSync(`${OUT}/${name}.raw`, buf);
  execFileSync(FF, ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', fmt, '-s', `${W}x${H}`, '-i', `${OUT}/${name}.raw`, '-update', '1', `${OUT}/${name}.png`]);
  fs.unlinkSync(`${OUT}/${name}.raw`);
};
save(dpos, 'rgb24', 'dpos'); save(dneg, 'rgb24', 'dneg'); save(plate, 'rgb24', 'plate'); save(maskImg, 'gray', 'mask'); save(med, 'rgb24', 'median');
console.log('ring px outside', n1, 'through panel', n2);
