import { RULES, scanText, scoreOf, verdict } from './lib/rules.mjs';
import { analyzePixels, PIXEL_CHECKS } from './lib/pixel.mjs';
import { DIRECTIONS } from './lib/directions.mjs';
import { SUBJECTS, pageOf, sourceOf } from './specimens.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const md = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
const pts = (n) => `${n} point${n === 1 ? '' : 's'}`;

// Plate I: before and after, rendered at 1280x800 and scaled to fit
let subject = SUBJECTS[0];
const frame = $('#frame'), stage = $('#stage');
const fit = () => { frame.style.transform = `scale(${stage.clientWidth / 1280})`; };
new ResizeObserver(fit).observe(stage);
function show1(i) {
  const sp = subject.specimens[i];
  frame.srcdoc = pageOf(sp);
  const f = [...scanText(sourceOf(sp), 'page.html'), ...(sp.luau ? scanText(sp.luau, 'Shop.client.luau') : [])], s = scoreOf(f);
  $('#found').innerHTML = `<span class="${s ? 'bad' : 'good'}">Scanner: ${pts(s)}, ${verdict(s)}.</span>` + (sp.luau ? ' (page plus the Luau that builds it)' : '') + (f.length ? ' Found: ' + esc(f.map((x) => x.rule.title.toLowerCase()).join(', ')) + '.' : '');
  [...$('#picks').querySelectorAll('button')].forEach((b, j) => b.setAttribute('aria-pressed', j === i));
}
function pickSubject(id) {
  subject = SUBJECTS.find((x) => x.id === id);
  [...$('#subj').children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === id));
  $('#picks').innerHTML = subject.specimens.map((sp, i) => `<button data-i="${i}">${esc(sp.name)}</button>`).join('');
  show1(subject.specimens.length > 2 ? 1 : 0);
}
$('#subj').innerHTML = SUBJECTS.map((x) => `<button data-id="${x.id}">${esc(x.name)}</button>`).join('');
$('#subj').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) pickSubject(b.dataset.id); });
$('#picks').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show1(+b.dataset.i); });
pickSubject('web');

// Plate II
function show(findings) {
  const s = scoreOf(findings);
  $('#out').innerHTML = `<p><b>${pts(s)}</b>: ${verdict(s)}.</p>` + findings.map((f) => `<div class="res"><span class="w">+${f.rule.weight}</span> <b>${esc(f.rule.title)}</b>
    ${f.hits.slice(0, 3).map((h) => `<code>line ${h.line}: ${esc(h.text)}</code>`).join('')}
    <div class="in">Instead: ${md(f.rule.instead)}</div></div>`).join('');
}
$('#go').onclick = () => show(scanText($('#src').value, $('#ft').value));
const A = SUBJECTS[0].specimens[0];
$('#example').onclick = (e) => { e.preventDefault(); $('#src').value = sourceOf(A); $('#ft').value = 'page.html'; show(scanText(sourceOf(A), 'page.html')); };

const drop = $('#drop');
drop.onclick = () => $('#file').click();
drop.ondragover = (e) => { e.preventDefault(); drop.classList.add('on'); };
drop.ondragleave = () => drop.classList.remove('on');
drop.ondrop = (e) => { e.preventDefault(); drop.classList.remove('on'); if (e.dataTransfer.files[0]) checkImage(e.dataTransfer.files[0]); };
$('#file').onchange = (e) => e.target.files[0] && checkImage(e.target.files[0]);

async function checkImage(file) {
  const bmp = await createImageBitmap(file, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
  if (bmp.width * bmp.height > 4e6) { $('#pix').innerHTML = '<p>That image is too big to be pixel art.</p>'; return; }
  const c = document.createElement('canvas');
  c.width = bmp.width; c.height = bmp.height;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(bmp, 0, 0);
  const r = analyzePixels(ctx.getImageData(0, 0, c.width, c.height));
  c.style.width = Math.min(220, c.width * Math.max(1, Math.floor(220 / c.width))) + 'px';
  $('#pix').innerHTML = '';
  const info = document.createElement('div');
  info.innerHTML = `<p><b>${esc(file.name)}</b>: ${r.width}x${r.height}, pixel scale ${r.scale}x (${r.logical.join('x')} logical), ${r.colours} colours. <b>${pts(r.score)}</b>.</p>` +
    (r.findings.length ? r.findings.map((f) => `<div class="res"><span class="w">+${f.weight}</span> <b>${esc(f.title)}</b><div>${esc(f.detail)}</div><div class="in">Instead: ${esc(f.instead)}</div></div>`).join('') : '<p class="good">No pixel-art tells.</p>');
  $('#pix').append(c, info);
}

// Plate III
const plates = [...RULES.map((r) => ({ ...r, area: r.area })), ...PIXEL_CHECKS.map((p) => ({ ...p, area: 'pixel art' }))];
$('#plateList').innerHTML = plates.map((r, i) => `<article class="plate"><span class="wt">+${r.weight}</span><div class="pn">No. ${i + 1} · ${esc(r.area)}</div><h3>${esc(r.title)}</h3>
  <dl><dt>field marks</dt><dd>${md(r.marks)}</dd><dt>why it gives it away</dt><dd>${md(r.why)}</dd><dt>instead</dt><dd>${md(r.instead)}</dd></dl></article>`).join('');

// Plate IV
$('#dirList').innerHTML = DIRECTIONS.map((d) => `<article class="dir"><div><span class="id">${esc(d.id)}</span></div><div>
  <h3>${esc(d.name)}</h3><div class="sw">${Object.entries(d.palette).map(([k, v]) => `<i style="background:${v}" title="${esc(k)} ${v}"></i>`).join('')}</div>
  <p><span class="k">study</span> ${esc(d.reference)}</p><p><span class="k">type</span> ${esc(d.type)}</p>
  <p><span class="k">moves</span> ${esc(d.moves.join('; '))}.</p><p><span class="k">voice</span> ${esc(d.voice)}</p><p><span class="k">fits</span> ${esc(d.fits)}</p></div></article>`).join('');
