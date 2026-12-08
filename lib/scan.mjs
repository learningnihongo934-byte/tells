// Tells: scan files and folders (Node).
import fs from 'node:fs';
import path from 'node:path';
import { RULES, RULE_BY_ID, scanText, scoreOf, verdict } from './rules.mjs';
import { analyzePixels } from './pixel.mjs';
import { decodePNG } from './png.mjs';

const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', 'out', '.next', '.nuxt', '.svelte-kit', '.wrangler', '.vercel', 'coverage', 'vendor', '.cache', '.turbo', 'Pods', 'DerivedData', '__pycache__', '.venv', 'venv', 'release', 'build.noindex', 'dist.noindex']);
const TEXT_EXT = /\.(html?|css|scss|sass|less|styl|m?js|cjs|ts|jsx|tsx|vue|svelte|astro|md|mdx|erb|hbs|njk|liquid|php|lua|luau|gd)$/i;
const PIXEL_HINT = /(sprite|tile|pixel|char|enemy|enemies|item|icon|hero|npc|monster|mob|portrait|font|ui)/i;

export function loadConfig(dir) {
  let d = path.resolve(dir);
  for (let i = 0; i < 12; i++) {
    const f = path.join(d, 'tells.json');
    if (fs.existsSync(f)) {
      try { return { root: d, ...JSON.parse(fs.readFileSync(f, 'utf8')) }; } catch { return { root: d }; }
    }
    const up = path.dirname(d);
    if (up === d) break;
    d = up;
  }
  return { root: null };
}

const ignoredPath = (file, cfg) => {
  if (!cfg.root || !cfg.ignorePaths) return false;
  const rel = path.relative(cfg.root, file).split(path.sep).join('/');
  return cfg.ignorePaths.some((p) => rel === p || rel.startsWith(p.replace(/\/?$/, '/')) || (p.includes('*') && new RegExp('^' + p.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '.*').replace(/(?<!\.)\*/g, '[^/]*') + '$').test(rel)));
};

function walk(dir, out = [], depth = 0) {
  if (depth > 12 || out.length > 4000) return out;
  let ents = [];
  try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of ents) {
    if (e.name.startsWith('.') && e.name !== '.') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(p, out, depth + 1); }
    else if (TEXT_EXT.test(e.name) || /\.png$/i.test(e.name)) out.push(p);
  }
  return out;
}

export function looksLikePixelArt(file, img) {
  return img.width <= 256 && img.height <= 256 ? true : PIXEL_HINT.test(path.basename(file)) || /\/(sprites?|tiles?|pixel|art)\//i.test(file);
}

export function scanPNG(file, { force = false } = {}) {
  const st = fs.statSync(file);
  if (st.size > 8e6) return null;
  let img;
  try { img = decodePNG(file); } catch (e) { return { file, error: e.message }; }
  const r = analyzePixels(img);
  if (!force) {
    if (/(^|[-_./])(og|favicon|icon|apple-touch|screenshot|cover|banner|social|share|thumb|photo|logo)([-_.]|\d|$)/i.test(path.basename(file)) && !PIXEL_HINT.test(path.dirname(file))) return null;
    const hinted = PIXEL_HINT.test(path.basename(file)) || /\/(sprites?|tiles?|pixel|art)\//i.test(file);
    if (!hinted && r.scale === 1 && r.colours > 256) return null; // smooth artwork, not pixel art
    if (!looksLikePixelArt(file, img) && r.scale === 1) return null;
  }
  return { file, kind: 'pixel', ...r };
}

export function scanFile(file, cfg = loadConfig(path.dirname(file))) {
  if (ignoredPath(file, cfg)) return null;
  if (/\.png$/i.test(file)) return scanPNG(file);
  if (/\.min\.|\.bundle\.|\.map$/.test(file)) return null;
  let text;
  try { if (fs.statSync(file).size > 500e3) return null; text = fs.readFileSync(file, 'utf8'); } catch { return null; }
  const findings = scanText(text, file, { ignore: cfg.ignore });
  return { file, kind: 'text', findings, score: scoreOf(findings) };
}

const SMOOTH_OFF = /imageSmoothingEnabled\s*=\s*false|image-rendering:\s*(pixelated|crisp-edges)|imageRendering\s*[:=]\s*['"](pixelated|crisp-edges)|pixelArt:\s*true|SCALE_MODES\.NEAREST|scaleMode\s*=\s*['"]?nearest|NearestFilter|roundPixels:\s*true|ResampleMode\.Pixelated/;

export function scanPath(target) {
  const abs = path.resolve(target);
  const cfg = loadConfig(fs.statSync(abs).isDirectory() ? abs : path.dirname(abs));
  const files = fs.statSync(abs).isDirectory() ? walk(abs) : [abs];
  const results = [];
  let drawsSprites = null, smoothingOff = false;
  for (const f of files) {
    const r = scanFile(f, cfg);
    if (r && (r.findings?.length || r.findings?.length === undefined)) {
      if (r.kind === 'pixel' && !r.findings.length) continue;
      results.push(r);
    }
    if (/\.(m?js|ts|jsx|tsx|html?|css|vue|svelte)$/i.test(f) && !ignoredPath(f, cfg)) {
      let t = '';
      try { t = fs.readFileSync(f, 'utf8'); } catch {}
      if (SMOOTH_OFF.test(t)) smoothingOff = true;
      if (!drawsSprites && /drawImage\s*\(/.test(t) && /sprite|tileset|tilemap|pixel[-_ ]?art/i.test(t)) drawsSprites = f;
    }
  }
  if (drawsSprites && !smoothingOff && !(cfg.ignore || []).includes('blurry-pixels'))
    results.push({ file: drawsSprites, kind: 'text', findings: [{ rule: RULE_BY_ID['blurry-pixels'], hits: [{ line: 0, text: 'drawImage() of sprites, and nothing in the project turns smoothing off', match: 'drawImage' }] }], score: 3 });
  const total = results.reduce((s, r) => s + (r.score || 0), 0);
  return { target: abs, files: files.length, results, total, verdict: verdict(total) };
}

export function formatReport(rep, { verbose = false } = {}) {
  const lines = [];
  const rel = (f) => path.relative(rep.target && fs.statSync(rep.target).isDirectory() ? rep.target : path.dirname(rep.target), f) || path.basename(f);
  const shown = rep.results.filter((r) => r.error || r.score);
  if (!shown.length) return `Tells: scanned ${rep.files} file(s): no tells found.`;
  lines.push(`Tells: ${rep.total} point(s) across ${shown.length} file(s): ${rep.verdict}.`);
  for (const r of shown.sort((a, b) => (b.score || 0) - (a.score || 0))) {
    if (r.error) { lines.push(`\n${rel(r.file)}: could not read (${r.error})`); continue; }
    if (r.kind === 'pixel') {
      lines.push(`\n${rel(r.file)}  [pixel art ${r.width}x${r.height}, ${r.scale}x scale, ${r.colours} colours, ${r.score} pts]`);
      for (const f of r.findings) lines.push(`  - ${f.title} (${f.id}, +${f.weight}): ${f.detail}\n    Instead: ${f.instead}`);
      continue;
    }
    lines.push(`\n${rel(r.file)}  [${r.score} pts]`);
    for (const f of r.findings) {
      lines.push(`  - ${f.rule.title} (${f.rule.id}, +${f.rule.weight})`);
      for (const h of f.hits.slice(0, verbose ? 6 : 2)) lines.push(`      ${h.line ? `L${h.line}: ` : ''}${h.text}`);
      lines.push(`    Instead: ${f.rule.instead}`);
    }
  }
  lines.push('\nSilence a line with a `tells-ignore` comment, a rule per file with `tells-disable <id>`, or project-wide in tells.json {"ignore": [...], "ignorePaths": [...]}.');
  return lines.join('\n');
}

export { RULES };
