#!/usr/bin/env node
// Tells MCP server (stdio JSON-RPC, no dependencies).
import readline from 'node:readline';
import fs from 'node:fs';
import path from 'node:path';
import { scanPath, scanPNG, formatReport } from '../lib/scan.mjs';
import { RULES, scanText, scoreOf, verdict } from '../lib/rules.mjs';
import { DIRECTIONS, suggest, formatDirection } from '../lib/directions.mjs';

const VERSION = JSON.parse(fs.readFileSync(new URL('../.claude-plugin/plugin.json', import.meta.url))).version;

const INSTRUCTIONS = `Tells keeps what you build from looking AI-made (websites, app UI, game UI, copy, pixel art).
1. Before designing anything visual, call tells_brief with what you are building and commit to ONE direction: its palette, type, moves and voice, on every surface. If the user gave references or the genre has a standard look (Roblox sims, Playnite-style launchers), match that instead.
2. After writing UI, copy or art, call tells_scan on the project (or the file) and fix every finding before you call it done. A PostToolUse hook also flags tells as you write.
3. Pixel art: tells_pixel checks grid, flat pixels, palette size, soft edges and speckle. Use Gesso for shading and lighting when it is installed.
Removing tells is half the job: replace every removed effect with craft from the direction (its signature piece, a detailed product mockup, real type scale). A clean scan that looks bare is a failure; screenshot and judge it against professional work. Covers websites, HTML games and Roblox (Luau UI). Never invent social proof, never use emoji as icons, and write copy with the product's own nouns.`;

const txt = (text) => ({ type: 'text', text });
const P = (d) => ({ type: 'string', description: d });

const TOOLS = {
  tells_brief: {
    description: 'Pick a concrete design direction for what you are building (palette, type, detail moves, layout, copy voice). Call before designing any UI, page or game screen.',
    input: { building: P('What you are building, e.g. "daily anime trivia game" or "Mac audio visualizer"'), count: { type: 'number', description: 'How many directions to suggest (default 3)' } },
    required: ['building'],
    run: (a) => suggest(a.building, a.count || 3).map(formatDirection).join('\n\n') + '\n\nPick one and carry it through every surface. tells_directions lists all of them.',
  },
  tells_directions: {
    description: 'List every direction, or show one in full by id.',
    input: { id: P('Optional direction id') },
    run: (a) => {
      if (a.id) { const d = DIRECTIONS.find((x) => x.id === a.id); if (!d) throw new Error(`no direction "${a.id}"`); return formatDirection(d); }
      return DIRECTIONS.map((d) => `${d.id}: ${d.name}. ${d.reference}`).join('\n');
    },
  },
  tells_scan: {
    description: 'Scan a folder or file for AI tells: neon gradients, glass, glows, emoji icons, default fonts, stock layouts, generator vocabulary, invented social proof, emoji sprites, blurry pixel art, and pixel-art PNG problems.',
    input: { path: P('Folder or file (default: the session folder)'), text: P('Or scan this text directly'), filename: P('Filename to treat `text` as (decides which rules apply), default page.html') },
    run: (a) => {
      if (a.text) {
        const f = scanText(a.text, a.filename || 'page.html');
        const s = scoreOf(f);
        return f.length ? `${s} pts, ${verdict(s)}\n` + f.map((x) => `- ${x.rule.title} (${x.rule.id}): ${x.hits.slice(0, 2).map((h) => `L${h.line} ${h.text}`).join(' | ')}\n  Instead: ${x.rule.instead}`).join('\n') : 'No tells found.';
      }
      return formatReport(scanPath(path.resolve(a.path || process.cwd())));
    },
  },
  tells_pixel: {
    description: 'Check a PNG as pixel art: pixel grid, flat pixels, palette size, near-duplicate colours, anti-aliased edges, speckle.',
    input: { path: P('PNG file') },
    required: ['path'],
    run: (a) => {
      const r = scanPNG(path.resolve(a.path), { force: true });
      if (r.error) throw new Error(r.error);
      return `${r.width}x${r.height}, pixel scale ${r.scale}x (${r.logical.join('x')} logical), ${r.colours} colours, ${r.score} pts\n` + (r.findings.length ? r.findings.map((f) => `- ${f.title}: ${f.detail}\n  Instead: ${f.instead}`).join('\n') : 'No pixel-art tells.');
    },
  },
  tells_rules: {
    description: 'Every rule Tells checks, with why it reads machine-made and what to do instead.',
    input: {},
    run: () => RULES.map((r) => `${r.id} (+${r.weight}) ${r.title}\n  Marks: ${r.marks}\n  Why: ${r.why}\n  Instead: ${r.instead}`).join('\n'),
  },
};

const send = (m) => process.stdout.write(JSON.stringify(m) + '\n');
const rl = readline.createInterface({ input: process.stdin });
rl.on('line', async (line) => {
  let msg;
  try { msg = JSON.parse(line); } catch { return; }
  const { id, method, params } = msg;
  if (id === undefined) return;
  try {
    if (method === 'initialize') return send({ jsonrpc: '2.0', id, result: { protocolVersion: params?.protocolVersion || '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'tells', version: VERSION }, instructions: INSTRUCTIONS } });
    if (method === 'ping') return send({ jsonrpc: '2.0', id, result: {} });
    if (method === 'tools/list') return send({ jsonrpc: '2.0', id, result: { tools: Object.entries(TOOLS).map(([name, t]) => ({ name, description: t.description, inputSchema: { type: 'object', properties: t.input, required: t.required || [] } })) } });
    if (method === 'tools/call') {
      const t = TOOLS[params.name];
      if (!t) throw new Error(`unknown tool ${params.name}`);
      try { return send({ jsonrpc: '2.0', id, result: { content: [txt(await t.run(params.arguments || {}))] } }); }
      catch (e) { return send({ jsonrpc: '2.0', id, result: { content: [txt(String(e.message || e))], isError: true } }); }
    }
    send({ jsonrpc: '2.0', id, error: { code: -32601, message: `no method ${method}` } });
  } catch (e) { send({ jsonrpc: '2.0', id, error: { code: -32603, message: String(e.message || e) } }); }
});
