// Minimal PNG decoder (Node): 8-bit grey/RGB/RGBA/grey+alpha, 1-8 bit palette, non-interlaced. Returns RGBA.
import zlib from 'node:zlib';
import fs from 'node:fs';

export function decodePNG(buf) {
  if (typeof buf === 'string') buf = fs.readFileSync(buf);
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('not a PNG');
  let p = 8, w, h, depth, type, interlace, plte, trns;
  const idat = [];
  while (p < buf.length) {
    const len = buf.readUInt32BE(p), t = buf.toString('ascii', p + 4, p + 8), body = buf.subarray(p + 8, p + 8 + len);
    if (t === 'IHDR') { w = body.readUInt32BE(0); h = body.readUInt32BE(4); depth = body[8]; type = body[9]; interlace = body[12]; }
    else if (t === 'PLTE') plte = body;
    else if (t === 'tRNS') trns = body;
    else if (t === 'IDAT') idat.push(body);
    else if (t === 'IEND') break;
    p += 12 + len;
  }
  if (interlace) throw new Error('interlaced PNGs are not supported; re-save without interlacing');
  if (depth === 16) throw new Error('16-bit PNGs are not supported; save as 8-bit');
  const ch = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[type];
  const bpp = Math.max(1, (ch * depth) >> 3), stride = Math.ceil((w * ch * depth) / 8);
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const px = Buffer.alloc(stride * h);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)], src = y * (stride + 1) + 1, row = y * stride, prev = row - stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? px[row + x - bpp] : 0, b = y ? px[prev + x] : 0, c = y && x >= bpp ? px[prev + x - bpp] : 0;
      let v = raw[src + x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      px[row + x] = v & 255;
    }
  }
  const out = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const o = (y * w + x) * 4, r = y * stride;
    if (type === 3) {
      const per = 8 / depth, byte = px[r + Math.floor(x / per)], idx = (byte >> (8 - depth * ((x % per) + 1))) & ((1 << depth) - 1);
      out[o] = plte[idx * 3]; out[o + 1] = plte[idx * 3 + 1]; out[o + 2] = plte[idx * 3 + 2]; out[o + 3] = trns && idx < trns.length ? trns[idx] : 255;
    } else if (depth !== 8) {
      throw new Error(`${depth}-bit ${type === 0 ? 'greyscale' : ''} PNGs are not supported`);
    } else if (type === 0 || type === 4) {
      const g = px[r + x * ch]; out[o] = out[o + 1] = out[o + 2] = g; out[o + 3] = type === 4 ? px[r + x * 2 + 1] : 255;
    } else {
      out[o] = px[r + x * ch]; out[o + 1] = px[r + x * ch + 1]; out[o + 2] = px[r + x * ch + 2]; out[o + 3] = type === 6 ? px[r + x * 4 + 3] : 255;
    }
  }
  return { width: w, height: h, data: out };
}
