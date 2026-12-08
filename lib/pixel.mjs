// Tells: pixel-art checks. Takes {width, height, data: RGBA Uint8 array}; runs in Node and the browser.
// Looks for the marks of generated or carelessly scaled "pixel art": pixels that are not on a grid,
// pixels that are not flat, too many near-identical colours, soft alpha edges and speckle noise.

const close = (d, i, j, tol) => Math.abs(d[i] - d[j]) <= tol && Math.abs(d[i + 1] - d[j + 1]) <= tol && Math.abs(d[i + 2] - d[j + 2]) <= tol && Math.abs(d[i + 3] - d[j + 3]) <= tol;

// The pixel scale: the block size that the most colour edges line up with. Sheets pack frames at
// any offset, so each 64px-ish window picks its own grid offset.
function collectEdges(img) {
  const { width: w, height: h, data: d } = img;
  const edges = []; // [pos along axis, window id]
  const step = Math.max(1, Math.floor(h / 200)), stepX = Math.max(1, Math.floor(w / 200));
  for (let y = 0; y < h; y += step) for (let x = 1; x < w; x++) {
    const i = (y * w + x) * 4;
    if (d[i + 3] < 8 && d[i - 1] < 8) continue;
    if (!close(d, i, i - 4, 24)) edges.push([x, 0, x, y]);
  }
  for (let x = 0; x < w; x += stepX) for (let y = 1; y < h; y++) {
    const i = (y * w + x) * 4, j = ((y - 1) * w + x) * 4;
    if (d[i + 3] < 8 && d[j + 3] < 8) continue;
    if (!close(d, i, j, 24)) edges.push([y, 1, x, y]);
  }
  return edges;
}

function alignment(edges, k) {
  const win = Math.max(64, k * 12), hists = new Map();
  for (const [pos, axis, x, y] of edges) {
    const key = `${axis}:${Math.floor(x / win)}:${Math.floor(y / win)}`;
    let hst = hists.get(key);
    if (!hst) hists.set(key, (hst = new Array(k).fill(0)));
    hst[pos % k]++;
  }
  let on = 0;
  const offsets = new Map();
  for (const [key, hst] of hists) { const m = Math.max(...hst); on += m; offsets.set(key, hst.indexOf(m)); }
  return { aligned: on / edges.length, offsets, win };
}

function detectScale(img) {
  const edges = collectEdges(img);
  let best = { scale: 1, aligned: 1, offsets: null, win: 64 };
  if (edges.length < 20) return best;
  for (let k = 2; k <= 32; k++) {
    if (k * 8 > Math.min(img.width, img.height)) break;
    const a = alignment(edges, k);
    // random edges hit one residue ~1/k of the time (more with few edges per window); real grids hit ~all
    const chance = Math.min(0.9, 1 / k + 0.35);
    if (a.aligned >= Math.max(0.6, chance) && (best.scale === 1 || (k % best.scale === 0 && a.aligned >= best.aligned * 0.85))) best = { scale: k, ...a };
  }
  return best;
}

const key = (d, i) => (d[i] << 24 >>> 0) + (d[i + 1] << 16) + (d[i + 2] << 8) + d[i + 3];

export function analyzePixels(img, opts = {}) {
  const { width: w, height: h, data: d } = img;
  const findings = [];
  const add = (id, weight, title, detail, instead) => findings.push({ id, weight, title, detail, instead });
  const sc = detectScale(img);
  const k = sc.scale;
  sc.offset = 0;

  // mixed pixel sizes / off-grid
  if (k > 1 && sc.aligned < 0.8)
    add('off-grid', 3, 'Pixels off the grid', `Looks like ${k}x pixel art, but only ${Math.round(sc.aligned * 100)}% of colour edges sit on the ${k}px grid. Mixed pixel sizes are the clearest mark of generated or rescaled pixel art.`, 'Redraw at the real resolution (1 pixel = 1 pixel) and scale up by a whole number only when displaying.');

  // non-flat blocks: inside each k×k block every pixel should be identical
  let blocks = 0, noisy = 0;
  if (k > 1) {
    const offAt = (x, y, axis) => sc.offsets.get(`${axis}:${Math.floor(x / sc.win)}:${Math.floor(y / sc.win)}`) ?? 0;
    for (let by0 = 0; by0 + k <= h; by0 += k) for (let bx0 = 0; bx0 + k <= w; bx0 += k) {
      const bx = bx0 + offAt(bx0, by0, 0), by = by0 + offAt(bx0, by0, 1);
      if (bx + k > w || by + k > h) continue;
      const c = (by * w + bx) * 4;
      if (d[c + 3] < 8) continue;
      blocks++;
      let bad = false;
      for (let y = by; y < by + k && !bad; y++) for (let x = bx; x < bx + k; x++) if (!close(d, (y * w + x) * 4, c, 6)) { bad = true; break; }
      if (bad) noisy++;
    }
    if (blocks && noisy / blocks > 0.12)
      add('not-flat', 3, 'Pixels are not flat', `${Math.round((noisy / blocks) * 100)}% of the ${k}x${k} blocks contain more than one colour. Hand-made pixel art has perfectly flat pixels; texture and noise inside them come from AI upscalers, JPEG and filters.`, 'Snap every block to one colour (Gesso gesso_fix, or Pixeter), and never save pixel art as JPEG.');
  }

  // logical-pixel samples
  const lw = Math.floor((w - sc.offset) / k), lh = Math.floor((h - sc.offset) / k);
  const L = new Uint8Array(lw * lh * 4);
  for (let y = 0; y < lh; y++) for (let x = 0; x < lw; x++) {
    const s = ((sc.offset + y * k + (k >> 1)) * w + sc.offset + x * k + (k >> 1)) * 4, t = (y * lw + x) * 4;
    L[t] = d[s]; L[t + 1] = d[s + 1]; L[t + 2] = d[s + 2]; L[t + 3] = d[s + 3];
  }

  // colours
  const counts = new Map();
  let opaque = 0, partial = 0;
  for (let i = 0; i < L.length; i += 4) {
    const a = L[i + 3];
    if (a === 0) continue;
    if (a < 250) partial++;
    opaque++;
    const kk = key(L, i);
    counts.set(kk, (counts.get(kk) || 0) + 1);
  }
  const colours = [...counts.keys()].map((c) => [c >>> 24, (c >>> 16) & 255, (c >>> 8) & 255]);
  const n = colours.length;
  const logicalArea = lw * lh;
  const cap = logicalArea <= 64 * 64 ? 32 : logicalArea <= 128 * 128 ? 48 : 64;
  if (n > cap)
    add('too-many-colours', 2, 'Too many colours', `${n} colours in a ${lw}x${lh} image (pixel art at this size usually uses ${Math.min(cap, 24)} or fewer). This is how a downscaled painting or generated image looks, not drawn pixel art.`, 'Pick a small palette first (a Lospec palette or Gesso bible), then draw only with it.');

  // near-duplicate colours
  if (n > 4 && n < 3000) {
    let dup = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const a = colours[i], b = colours[j];
      if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) <= 15) { dup++; break; }
    }
    if (dup / n > 0.25)
      add('near-duplicates', 2, 'Near-identical colours', `${dup} of ${n} colours have a twin within a few RGB steps. Nobody picks those on purpose; they come from blur, compression or a generator.`, 'Merge each cluster into one colour; every shade in a ramp should be a clear step.');
  }

  // soft alpha edges
  if (opaque && partial / opaque > 0.02)
    add('soft-edges', 2, 'Anti-aliased edges', `${partial} logical pixels (${Math.round((partial / opaque) * 100)}%) are partly transparent. Pixel sprites have hard edges: fully opaque or fully clear.`, 'Threshold the alpha to 0 or 255.');

  // speckle: logical pixels unlike all 8 neighbours
  let lone = 0, considered = 0;
  for (let y = 1; y < lh - 1; y++) for (let x = 1; x < lw - 1; x++) {
    const i = (y * lw + x) * 4;
    if (L[i + 3] < 8) continue;
    considered++;
    let same = false;
    for (let dy = -1; dy <= 1 && !same; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      if (close(L, i, ((y + dy) * lw + x + dx) * 4, 20)) { same = true; break; }
    }
    if (!same) lone++;
  }
  if (considered > 50 && lone / considered > (considered < 48 * 48 ? 0.14 : 0.07))
    add('speckle', 2, 'Speckle noise', `${Math.round((lone / considered) * 100)}% of pixels match none of their neighbours. That reads as noise or dithering by an algorithm, not placed pixels.`, 'Remove lone pixels unless each one is a deliberate highlight or detail; use clean clusters.');

  const score = findings.reduce((s, f) => s + f.weight, 0);
  return { width: w, height: h, scale: k, logical: [lw, lh], colours: n, findings, score };
}

// For docs and the site: what the pixel checks look for.
export const PIXEL_CHECKS = [
  { id: 'off-grid', weight: 3, title: 'Pixels off the grid', marks: 'Upscaled art where some "pixels" are 3px, some 4px, some half a pixel out.', why: 'Mixed pixel sizes are the clearest mark of generated or rescaled pixel art.', instead: 'Draw at true resolution, scale only by whole numbers when displaying.' },
  { id: 'not-flat', weight: 3, title: 'Pixels that are not flat', marks: 'Each big pixel holds faint texture, noise or a gradient.', why: 'Hand-placed pixels are flat. Noise inside them comes from AI upscalers, JPEG and filters.', instead: 'Snap each block to one colour; never save pixel art as JPEG.' },
  { id: 'too-many-colours', weight: 2, title: 'Too many colours', marks: 'Hundreds of colours in a 32px sprite.', why: 'That is a downscaled painting, not pixel art.', instead: 'Choose a small palette first and draw only with it.' },
  { id: 'near-duplicates', weight: 2, title: 'Near-identical colours', marks: 'Pairs of colours two or three RGB steps apart.', why: 'Nobody picks those on purpose; blur and compression do.', instead: 'Merge them. Each step in a ramp should be clearly different.' },
  { id: 'soft-edges', weight: 2, title: 'Anti-aliased edges', marks: 'Half-transparent pixels around the outline.', why: 'Pixel sprites are fully opaque or fully clear.', instead: 'Threshold alpha to 0 or 255.' },
  { id: 'speckle', weight: 2, title: 'Speckle noise', marks: 'Lone pixels that match none of their neighbours, all over.', why: 'It reads as an algorithm\'s dither, not placed pixels.', instead: 'Keep lone pixels only as deliberate highlights; build clean clusters.' },
];
