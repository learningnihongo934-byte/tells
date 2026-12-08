import test from 'node:test';
import assert from 'node:assert/strict';
import zlib from 'node:zlib';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { scanText, scoreOf } from '../lib/rules.mjs';
import { analyzePixels } from '../lib/pixel.mjs';
import { decodePNG } from '../lib/png.mjs';
import { scanPath } from '../lib/scan.mjs';

const AI_PAGE = `<html><head><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700" rel="stylesheet"></head>
<body class="bg-slate-950">
<div class="absolute w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
<span class="rounded-full px-3 py-1 text-xs">✨ New: AI workflows</span>
<h1 class="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Unleash your productivity</h1>
<p>It's not just a tool. Seamlessly supercharge your workflow. Fast. Simple. Powerful.</p>
<button class="bg-indigo-600 shadow-purple-500/50">Get Started</button><a>Learn More</a>
<div class="grid grid-cols-3"><div class="backdrop-blur rounded-2xl"><h3>🚀 Fast</h3></div><div><h3>⚡ Easy</h3></div><div><h3>🔒 Safe</h3></div></div>
<p>Trusted by 10,000+ teams</p></body></html>`;

const PLAIN_PAGE = `<html><body style="font-family:-apple-system,sans-serif">
<h1>Ending Credits</h1><p>Guess the anime from four seconds of its opening. One song a day, six tries.</p>
<a href="/play">Play today's song</a></body></html>`;

test('generated-looking page scores high', () => {
  const f = scanText(AI_PAGE, 'index.html');
  const ids = f.map((x) => x.rule.id);
  for (const id of ['neon-gradient', 'gradient-text', 'glass', 'blobs', 'emoji-icons', 'default-font', 'tailwind-indigo', 'pill-badge', 'cta-pair', 'social-proof', 'buzzwords', 'not-just', 'triplet-tagline', 'feature-trio', 'void-dark', 'glow'])
    assert.ok(ids.includes(id), `missing ${id}; got ${ids}`);
  assert.ok(scoreOf(f) > 20);
});

test('plain page has no tells', () => assert.deepEqual(scanText(PLAIN_PAGE, 'index.html').map((x) => x.rule.id), []));

test('css neon gradient and glow by hex', () => {
  const ids = scanText(`.hero{background:linear-gradient(135deg,#6366f1,#ec4899)} .b{box-shadow:0 0 40px #8b5cf6}`, 'a.css').map((x) => x.rule.id);
  assert.ok(ids.includes('neon-gradient') && ids.includes('glow'));
  assert.deepEqual(scanText(`.b{background:linear-gradient(#f2eddf,#e6dcc2)} .c{box-shadow:0 1px 2px rgba(0,0,0,.2)}`, 'a.css'), []);
});

test('ignore comments and config', () => {
  assert.equal(scanText(`<p>Seamless sync</p> <!-- tells-ignore -->`, 'a.html').length, 0);
  assert.equal(scanText(`<!-- tells-disable buzzwords --><p>Seamless sync</p>`, 'a.html').length, 0);
  assert.equal(scanText(`<p>Seamless sync</p>`, 'a.html', { ignore: ['buzzwords'] }).length, 0);
});

test('emoji sprites in game code', () => {
  assert.ok(scanText(`ctx.fillText("🐉", x, y)`, 'game.js').some((x) => x.rule.id === 'emoji-sprites'));
});

// --- pixel art ---
function sprite(k, { noise = 0, offgrid = false, alpha = false } = {}) {
  const n = 16, w = n * k, d = new Uint8Array(w * w * 4);
  const pal = [[34, 32, 52], [69, 40, 60], [102, 57, 49], [143, 86, 59], [223, 113, 38], [217, 160, 102], [238, 195, 154], [251, 242, 54]];
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const c = pal[(Math.floor(x / 3) + Math.floor(y / 4) * 2) % pal.length], inside = (x - 7.5) ** 2 + (y - 7.5) ** 2 < 49;
    for (let yy = 0; yy < k; yy++) for (let xx = 0; xx < k; xx++) {
      const i = ((y * k + yy) * w + x * k + xx) * 4, nz = noise ? Math.round((rnd() - 0.5) * noise) : 0;
      d[i] = c[0] + nz; d[i + 1] = c[1] + nz; d[i + 2] = c[2]; d[i + 3] = inside ? 255 : alpha && (x - 7.5) ** 2 + (y - 7.5) ** 2 < 64 ? 120 : 0;
    }
  }
  if (offgrid) for (let y = 0; y < w; y += 7) for (let x = 0; x < w; x += 5) { const i = (y * w + x) * 4; if (d[i + 3]) { d[i] = 250; d[i + 1] = 10; d[i + 2] = 200; } }
  return { width: w, height: w, data: d };
}

test('clean 4x sprite passes and scale is found', () => {
  const r = analyzePixels(sprite(4));
  assert.equal(r.scale, 4);
  assert.deepEqual(r.findings.map((f) => f.id), []);
});
test('noisy upscale is not flat', () => assert.ok(analyzePixels(sprite(4, { noise: 30 })).findings.some((f) => f.id === 'not-flat')));
test('soft alpha edges are caught', () => assert.ok(analyzePixels(sprite(1, { alpha: true })).findings.some((f) => f.id === 'soft-edges')));

function encodePNG({ width: w, height: h, data }) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) Buffer.from(data.buffer, y * w * 4, w * 4).copy(raw, y * (w * 4 + 1) + 1);
  const crcT = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (b) => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (t, b) => { const l = Buffer.alloc(4); l.writeUInt32BE(b.length); const tb = Buffer.concat([Buffer.from(t), b]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(tb)); return Buffer.concat([l, tb, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

test('png round trip and project scan', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tells-'));
  fs.writeFileSync(path.join(dir, 'hero.png'), encodePNG(sprite(4, { noise: 30 })));
  fs.writeFileSync(path.join(dir, 'index.html'), AI_PAGE);
  fs.writeFileSync(path.join(dir, 'game.js'), `const sprite = new Image(); ctx.drawImage(sprite, 0, 0, 64, 64);`);
  const img = decodePNG(path.join(dir, 'hero.png'));
  assert.equal(img.width, 64);
  const rep = scanPath(dir);
  const files = rep.results.map((r) => path.basename(r.file));
  assert.ok(files.includes('hero.png') && files.includes('index.html'));
  assert.ok(rep.results.some((r) => r.findings.some((f) => (f.rule?.id || f.id) === 'blurry-pixels')));
});

test('html game and roblox tells', () => {
  const g = scanText(`ctx.font = "20px Arial"; ctx.fillStyle = "red"; ctx.fillStyle = "blue"; ctx.fillStyle = "green"; alert("Game over!")`, 'game.js').map((x) => x.rule.id);
  for (const id of ['canvas-default-font', 'named-colours', 'alert-ui']) assert.ok(g.includes(id), id);
  const r = scanText(`local b = Instance.new("TextButton")\nb.Font = Enum.Font.SourceSans\nb.BackgroundColor3 = Color3.fromRGB(163, 162, 165)\nb.Text = "🥚 Buy Egg"`, 'Shop.client.luau').map((x) => x.rule.id);
  for (const id of ['roblox-default-font', 'roblox-bare-buttons', 'roblox-grey', 'emoji-sprites']) assert.ok(r.includes(id), id);
  assert.deepEqual(scanText(`local b = Instance.new("TextButton")\nb.Font = Enum.Font.FredokaOne\nlocal s = Instance.new("UIStroke", b)`, 'Shop.client.luau'), []);
});
