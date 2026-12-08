#!/usr/bin/env node
// tells: find what makes a page, a game UI, its copy or its pixel art look machine-made.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { scanPath, scanFile, scanPNG, formatReport, loadConfig } from '../lib/scan.mjs';
import { RULES } from '../lib/rules.mjs';
import { DIRECTIONS, suggest, formatDirection } from '../lib/directions.mjs';

const HELP = `tells: spot the things that make your work look AI-made.

  tells scan [path] [--strict] [--json] [-v]   scan a folder or file (HTML, CSS, JS/TS, JSX, Vue, Svelte, Markdown, Lua, PNG)
  tells pixel <file.png>                       check one image as pixel art
  tells brief "<what you're building>"         pick a concrete direction (palette, type, moves, voice)
  tells directions                             list every direction
  tells rules                                  list every rule

--strict exits 1 when the result reads machine-made (use it in build scripts).`;

const [cmd = 'help', ...rest] = process.argv.slice(2);
const flags = new Set(rest.filter((a) => a.startsWith('-')));
const args = rest.filter((a) => !a.startsWith('-'));

function hook() {
  if (process.env.TELLS_OFF) return 0;
  let input = {};
  try { input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); } catch { return 0; }
  const file = input.tool_input?.file_path || input.tool_input?.path;
  if (!file || !fs.existsSync(file)) return 0;
  const root = process.env.CLAUDE_PLUGIN_ROOT && path.resolve(process.env.CLAUDE_PLUGIN_ROOT);
  if (root && path.resolve(file).startsWith(root + path.sep)) return 0;
  const cfg = loadConfig(path.dirname(file));
  if (cfg.hook === false) return 0;
  const r = scanFile(file, cfg);
  if (!r || !r.score || r.score < 2) return 0;
  // say each set of findings once per file, so fixing other things does not repeat the nag
  const sig = crypto.createHash('sha1').update(file + JSON.stringify((r.findings || []).map((f) => f.id || f.rule.id))).digest('hex').slice(0, 16);
  const state = path.join(os.tmpdir(), 'tells-hook-seen');
  let seen = '';
  try { seen = fs.readFileSync(state, 'utf8'); } catch {}
  if (seen.includes(sig)) return 0;
  fs.appendFileSync(state, sig + '\n');
  const rep = { target: file, files: 1, results: [r], total: r.score, verdict: '' };
  process.stderr.write(formatReport(rep).replace(/^Tells: [^\n]*\n/, `Tells found AI tells in what you just wrote (${r.score} pts). Fix them now unless the user asked for this look:\n`) + '\n');
  return 2;
}

let code = 0;
switch (cmd) {
  case 'scan': {
    const rep = scanPath(args[0] || '.');
    if (flags.has('--json')) console.log(JSON.stringify(rep, (k, v) => (k === 'rule' ? v.id : k === 'find' || k === 'applies' ? undefined : v), 2));
    else console.log(formatReport(rep, { verbose: flags.has('-v') }));
    if (flags.has('--strict') && rep.total > 8) code = 1;
    break;
  }
  case 'pixel': {
    if (!args[0]) { console.error('usage: tells pixel <file.png>'); code = 2; break; }
    const r = scanPNG(path.resolve(args[0]), { force: true });
    if (r.error) { console.error(r.error); code = 2; break; }
    console.log(`${args[0]}: ${r.width}x${r.height}, pixel scale ${r.scale}x (${r.logical.join('x')} logical), ${r.colours} colours`);
    console.log(r.findings.length ? r.findings.map((f) => `- ${f.title} (+${f.weight}): ${f.detail}\n  Instead: ${f.instead}`).join('\n') : 'No pixel-art tells.');
    break;
  }
  case 'brief': console.log(suggest(args.join(' ')).map(formatDirection).join('\n\n')); break;
  case 'directions': console.log(DIRECTIONS.map((d) => `${d.id.padEnd(22)} ${d.name}: ${d.reference}`).join('\n')); break;
  case 'rules': console.log(RULES.map((r) => `${r.id.padEnd(18)} +${r.weight}  ${r.title}: ${r.marks}`).join('\n')); break;
  case 'hook': code = hook(); break;
  default: console.log(HELP);
}
process.exitCode = code;
