// The same budget-tracker landing page, once in the default generated look and five times in a direction.
// (This file is excluded from Tells scans in tells.json: specimen A is meant to be full of tells.)
export const SPECIMENS = {
  default: {
    name: 'The default',
    css: `.s{font-family:Inter,system-ui,sans-serif;background:#0f172a;color:#e2e8f0;min-height:100%;padding:28px 24px;position:relative;overflow:hidden;text-align:center}
.orb{position:absolute;width:260px;height:260px;border-radius:50%;background:#8b5cf6;filter:blur(90px);opacity:.45;top:-80px;left:-60px}
.pill{display:inline-block;border:1px solid #6366f1;border-radius:999px;padding:3px 12px;font-size:12px;color:#c7d2fe;background:rgba(99,102,241,.15)}
h1{font-size:34px;line-height:1.1;margin:14px 0 8px;background:linear-gradient(90deg,#6366f1,#a855f7,#ec4899);-webkit-background-clip:text;background-clip:text;color:transparent}
p{color:#94a3b8;max-width:440px;margin:0 auto 16px;font-size:14px}
.b{display:inline-block;padding:9px 18px;border-radius:12px;font-size:13px;margin:0 4px}
.b1{background:linear-gradient(90deg,#6366f1,#8b5cf6);color:#fff;box-shadow:0 0 30px #8b5cf6}.b2{border:1px solid #334155;color:#e2e8f0}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:22px;text-align:left}
.c{background:rgba(255,255,255,.06);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:12px;font-size:12px;color:#94a3b8}
.c h3{margin:0 0 4px;font-size:14px;color:#fff}.t{margin-top:16px;font-size:11px;color:#64748b}`,
    html: `<div class="s"><div class="orb"></div>
<span class="pill">✨ New: AI-powered insights</span>
<h1>Unleash your financial freedom</h1>
<p>Ledger isn't just a budget app. It's a seamless, all-in-one platform that empowers you to take your finances to the next level.</p>
<a class="b b1">Get Started</a><a class="b b2">Learn More</a>
<div class="g"><div class="c"><h3>🚀 Lightning fast</h3>Effortlessly sync every account.</div><div class="c"><h3>🧠 Smart AI</h3>Insights that supercharge your savings.</div><div class="c"><h3>🔒 Secure</h3>Bank-grade, cutting-edge security.</div></div>
<div class="t">Trusted by 50,000+ users worldwide ★★★★★</div></div>`,
  },
  'railway-timetable': {
    name: 'Railway timetable',
    css: `.s{font-family:"Helvetica Neue",Arial,sans-serif;background:#f7f7f5;color:#111;min-height:100%;padding:22px 24px;font-variant-numeric:tabular-nums}
.top{display:flex;justify-content:space-between;align-items:baseline;border-bottom:3px solid #111;padding-bottom:6px}
.top b{font-size:24px;letter-spacing:-.01em}.top span{font-size:12px;color:#6e6e6e}
h1{font-size:15px;font-weight:400;margin:12px 0 14px;max-width:460px}
table{width:100%;border-collapse:collapse;font-size:13px}th{text-align:left;font-size:10px;text-transform:uppercase;letter-spacing:.06em;color:#6e6e6e;border-bottom:1px solid #cfcfcf;padding:4px 0}
td{border-bottom:1px solid #e2e2e2;padding:6px 0}td.n{text-align:right}.late{color:#d40000;font-weight:700}
.d{font-weight:700;font-size:15px}.cta{display:inline-block;margin-top:16px;background:#d40000;color:#fff;padding:7px 14px;font-size:13px;font-weight:700}`,
    html: `<div class="s"><div class="top"><b>Ledger</b><span>Mon 7 Dec · 14:32</span></div>
<h1>Every bill you owe, listed like departures. Know what leaves your account before it leaves.</h1>
<table><tr><th>Due</th><th>Payee</th><th>From</th><th class="n">Amount</th></tr>
<tr><td class="d">Dec 08</td><td>Rent</td><td>Checking</td><td class="n">1,250.00</td></tr>
<tr><td class="d">Dec 09</td><td>Phone</td><td>Card ··41</td><td class="n">45.00</td></tr>
<tr><td class="d">Dec 11</td><td>Electric <span class="late">+3 days late</span></td><td>Checking</td><td class="n">88.20</td></tr>
<tr><td class="d">Dec 15</td><td>Gym</td><td>Card ··41</td><td class="n">29.99</td></tr></table>
<a class="cta">Download for iPhone</a></div>`,
  },
  'thermal-receipt': {
    name: 'Thermal receipt',
    css: `.s{background:#e9e6df;min-height:100%;padding:18px 0;display:flex;justify-content:center}
.r{width:300px;background:#fbfaf7;color:#232323;font:12px/1.5 ui-monospace,"SF Mono",Menlo,monospace;padding:16px 18px 22px}
.c{text-align:center}.h{font-size:15px;font-weight:700;letter-spacing:.08em}hr{border:0;border-top:1px dashed #8a8a8a;margin:8px 0}
.l{display:flex;justify-content:space-between}.f{color:#8a8a8a}.tot{font-weight:700;font-size:14px}.bar{height:26px;margin-top:10px;background:repeating-linear-gradient(90deg,#232323 0 2px,transparent 2px 4px,#232323 4px 5px,transparent 5px 8px)}`,
    html: `<div class="s"><div class="r"><div class="c h">LEDGER</div><div class="c f">YOUR NOVEMBER, ITEMISED</div><hr>
<div class="l"><span>GROCERIES x14</span><span>312.40</span></div><div class="l"><span>RENT</span><span>1250.00</span></div>
<div class="l"><span>EATING OUT x9</span><span>186.75</span></div><div class="l"><span>TRANSIT</span><span>64.00</span></div>
<div class="l"><span>SUBSCRIPTIONS x6</span><span>71.94</span></div><hr><div class="l tot"><span>SPENT</span><span>1885.09</span></div>
<div class="l"><span>BUDGET</span><span>2000.00</span></div><div class="l"><span>LEFT OVER</span><span>114.91</span></div><hr>
<div class="c f">A receipt for your whole month, every month.<br>Free on iPhone.</div><div class="bar"></div></div></div>`,
  },
  'swiss-poster': {
    name: 'Swiss poster',
    css: `.s{background:#f2f0eb;color:#0f0f0f;min-height:100%;padding:22px 24px;font-family:"Helvetica Neue",Arial,sans-serif;display:grid;grid-template-columns:1fr 1fr;gap:0 24px;position:relative}
.big{grid-column:1/3;font-size:84px;font-weight:700;letter-spacing:-.045em;line-height:.85;margin:0 0 16px}
.sq{position:absolute;right:24px;top:22px;width:92px;height:92px;background:#e2231a}
p{margin:0;font-size:13px;line-height:1.35}.k{font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:#8c8c8c;margin-bottom:3px}
.cell{border-top:2px solid #0f0f0f;padding-top:6px;margin-bottom:14px}`,
    html: `<div class="s"><div class="sq"></div><h1 class="big">Ledger</h1>
<div class="cell"><div class="k">What</div><p>A budget app with one screen: money in, money out, what is left.</p></div>
<div class="cell"><div class="k">For</div><p>People who stopped using the last three budget apps.</p></div>
<div class="cell"><div class="k">Price</div><p>Free. No account, no bank login.</p></div>
<div class="cell"><div class="k">Where</div><p>iPhone and Mac. Download from the App Store.</p></div></div>`,
  },
  'plain-document': {
    name: 'Plain document',
    css: `.s{background:#fff;color:#1a1a1a;min-height:100%;padding:24px 28px;font:14px/1.55 -apple-system,"Segoe UI",sans-serif;max-width:560px}
h1{font-size:20px;margin:0 0 4px}.m{color:#6b6b6b;margin:0 0 14px}a{color:#0b57d0}
ul{padding-left:18px;margin:8px 0 14px}li{margin:3px 0}.box{border:1px solid #e3e3e3;padding:10px 12px;font-size:13px}code{font:12px ui-monospace,Menlo,monospace;background:#f4f4f4;padding:1px 4px}`,
    html: `<div class="s"><h1>Ledger</h1><p class="m">A budget tracker that keeps everything on your phone.</p>
<p>Add what you spend in two taps. At the end of the month Ledger shows where it went and how much is left.</p>
<ul><li>Works offline; nothing leaves your device</li><li>Import a CSV from your bank if you want history</li><li>Export to a spreadsheet any time</li></ul>
<div class="box">Free on iPhone and Mac. <a>Download from the App Store</a>. Source on GitHub.</div></div>`,
  },
  'terminal-amber': {
    name: 'Amber terminal',
    css: `.s{background:#121008;color:#ffb000;min-height:100%;padding:16px 18px;font:13px/1.5 ui-monospace,"SF Mono",Menlo,monospace}
.t{border:1px solid #a87400;padding:8px 10px;margin-bottom:10px}.h{color:#ffd27a}.d{color:#a87400}.u{color:#45c25a}.x{color:#ff5a4f}
.row{display:flex;justify-content:space-between}.fk{color:#121008;background:#ffb000;padding:0 4px;margin-right:6px}`,
    html: `<div class="s"><div class="t"><div class="h">LEDGER  DEC 2026  ACCT ALL</div>
<div class="row"><span>INCOME</span><span class="u">+4,120.00</span></div><div class="row"><span>SPENT</span><span class="x">-2,885.09</span></div>
<div class="row"><span>LEFT</span><span>1,234.91</span></div><div class="row d"><span>DAILY RATE</span><span>-93.06/D  24 D LEFT</span></div></div>
<div class="t"><div class="h">LARGEST  30D</div><div class="row"><span>RENT</span><span>1,250.00</span></div><div class="row"><span>GROCERIES</span><span>312.40</span></div><div class="row"><span>FLIGHTS</span><span>288.00</span></div></div>
<div><span class="fk">F1</span>ADD  <span class="fk">F2</span>SEARCH  <span class="fk">F3</span>EXPORT CSV  <span class="fk">F9</span>MONTH</div></div>`,
  },
};
