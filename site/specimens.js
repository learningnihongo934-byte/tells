// Before/after specimens for the site. Each renders as a 1280x800 page in an iframe.
// (Excluded from Tells scans in tells.json: the "before" pages are meant to be full of tells.)

const range = (n) => Array.from({ length: n }, (_, i) => i);

// ---------- shared bits ----------
function stationClock(h = 14, m = 32, s = 41) {
  const ticks = range(60).map((i) => {
    const big = i % 5 === 0, w = big ? 4 : 1.6, len = big ? 13 : 4.5;
    return `<rect x="${60 - w / 2}" y="5" width="${w}" height="${len}" fill="#151515" transform="rotate(${i * 6} 60 60)"/>`;
  }).join('');
  return `<svg class="clock" viewBox="0 0 120 120"><circle cx="60" cy="60" r="58" fill="#fff" stroke="#2b2b2b" stroke-width="3"/>${ticks}
<rect x="56.5" y="27" width="7" height="42" fill="#151515" transform="rotate(${(h % 12) * 30 + m / 2} 60 60)"/>
<rect x="57.5" y="10" width="5" height="58" fill="#151515" transform="rotate(${m * 6} 60 60)"/>
<g transform="rotate(${s * 6} 60 60)"><rect x="59.1" y="20" width="1.8" height="56" fill="#d40000"/><circle cx="60" cy="22" r="6.5" fill="#d40000"/></g><circle cx="60" cy="60" r="2" fill="#d40000"/></svg>`;
}
const flap = (str) => `<span class="f">${[...str].map((c) => `<i>${c === ' ' ? '&nbsp;' : c}</i>`).join('')}</span>`;

// ---------- website: before ----------
const webBefore = {
  name: 'Before: the default', kind: 'before',
  css: `body{font-family:Inter,system-ui,sans-serif;background:#0f172a;color:#e2e8f0;text-align:center;position:relative}
.orb{position:absolute;width:520px;height:520px;border-radius:50%;background:#8b5cf6;filter:blur(140px);opacity:.45;top:-200px;left:-120px}
.orb2{position:absolute;width:460px;height:460px;border-radius:50%;background:#ec4899;filter:blur(140px);opacity:.25;top:200px;right:-160px}
.nav{display:flex;justify-content:space-between;align-items:center;padding:22px 64px;position:relative}.nav b{font-size:20px}.nav span{color:#94a3b8;font-size:15px;margin-left:28px}
.hero{position:relative;padding:60px 0 0}
.pill{display:inline-block;border:1px solid #6366f1;border-radius:999px;padding:6px 16px;font-size:14px;color:#c7d2fe;background:rgba(99,102,241,.15)}
h1{font-size:68px;line-height:1.05;margin:22px auto 18px;max-width:900px;background:linear-gradient(90deg,#6366f1,#a855f7,#ec4899);-webkit-background-clip:text;background-clip:text;color:transparent}
p{color:#94a3b8;max-width:620px;margin:0 auto 30px;font-size:19px;line-height:1.55}
.b{display:inline-block;padding:14px 26px;border-radius:14px;font-size:16px;margin:0 6px;font-weight:600}
.b1{background:linear-gradient(90deg,#6366f1,#8b5cf6);color:#fff;box-shadow:0 0 40px #8b5cf6}.b2{border:1px solid #334155;color:#e2e8f0}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin:56px auto 0;max-width:1040px;text-align:left}
.c{background:rgba(255,255,255,.06);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:22px;font-size:15px;color:#94a3b8}
.c h3{margin:0 0 6px;font-size:18px;color:#fff}.t{margin-top:34px;font-size:14px;color:#64748b}`,
  html: `<div class="orb"></div><div class="orb2"></div>
<div class="nav"><b>Ledger</b><div><span>Features</span><span>Pricing</span><span>About</span></div></div>
<div class="hero"><span class="pill">✨ New: AI-powered insights</span>
<h1>Unleash your financial freedom</h1>
<p>Ledger isn't just a budget app. It's a seamless, all-in-one platform that empowers you to take your finances to the next level.</p>
<a class="b b1">Get Started</a><a class="b b2">Learn More</a>
<div class="g"><div class="c"><h3>🚀 Lightning fast</h3>Effortlessly sync every account in seconds.</div><div class="c"><h3>🧠 Smart AI</h3>Insights that supercharge your savings.</div><div class="c"><h3>🔒 Secure</h3>Bank-grade, cutting-edge security.</div></div>
<div class="t">Trusted by 50,000+ users worldwide ★★★★★</div></div>`,
};

// ---------- website: after, railway timetable ----------
const bills = [['08 DEC', 'Rent', 'Checking', '1,250.00'], ['09 DEC', 'Phone', 'Card ··41', '45.00'], ['11 DEC', 'Electric', 'Checking', '88.20', 'late'], ['15 DEC', 'Gym', 'Card ··41', '29.99'], ['18 DEC', 'Car insurance', 'Checking', '142.60'], ['22 DEC', 'Streaming', 'Card ··41', '15.49']];
const railway = {
  name: 'After: departures board', kind: 'after',
  css: `*{box-sizing:border-box}
body{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;color:#111;background:#f4f4f1;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}
.nav{height:68px;display:flex;align-items:center;padding:0 56px;background:#fff;border-bottom:1px solid #dcdcd6}
.logo{display:flex;align-items:center;gap:11px;font-weight:700;font-size:21px;letter-spacing:-.015em}
.mark{width:30px;height:30px;background:#d40000;color:#fff;display:grid;place-items:center;font-size:18px}
.links{margin-left:auto;display:flex;gap:34px;font-size:15px;color:#3d3d3d}
.dl{margin-left:40px;background:#111;color:#fff;padding:11px 18px;font-size:14px;font-weight:700}
.hero{display:grid;grid-template-columns:450px 1fr;gap:64px;padding:62px 56px 0}
.kick{color:#d40000;font-weight:700;font-size:14px;margin:6px 0 18px;display:flex;align-items:center;gap:8px}
.kick:before{content:"";width:10px;height:10px;background:#d40000}
h1{font-size:60px;line-height:1.02;letter-spacing:-.035em;margin:0 0 22px}
.lead{font-size:19px;line-height:1.45;color:#4a4a4a;margin:0 0 30px}
.ctas{display:flex;gap:24px;align-items:center}
.btn{background:#d40000;color:#fff;font-weight:700;font-size:16px;padding:16px 22px}
.ghost{font-size:16px;font-weight:700;border-bottom:2px solid #111;padding-bottom:2px}
.next{margin-top:44px;border-top:3px solid #111;display:flex;gap:44px;padding-top:12px}
.next small{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.09em;color:#777;margin-bottom:5px;font-weight:700}
.next b{font-size:23px;letter-spacing:-.01em}.next .r{color:#d40000}
.board{position:relative;align-self:start;background:#161616;padding:24px 26px 18px;color:#f1f1f1;box-shadow:0 2px 3px rgba(0,0,0,.2),0 34px 60px -24px rgba(0,0,0,.55);margin-top:30px}
.board:before{content:"";position:absolute;inset:6px;border:1px solid #2b2b2b;pointer-events:none}
.bh{display:flex;align-items:baseline;gap:12px;padding-left:72px;font-weight:700;font-size:15px;margin-bottom:14px}
.bh .y{color:#ffd200}.bh .g{color:#8a8a8a;font-weight:400}.bh .tot{margin-left:auto;color:#f1f1f1}
.cols{display:grid;grid-template-columns:168px 1fr 108px 104px;gap:14px;font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:#8a8a8a;padding-bottom:6px}
.row{display:grid;grid-template-columns:168px 1fr 108px 104px;align-items:center;gap:14px;padding:8px 0;border-top:1px solid #2a2a2a;font-size:19px;font-weight:500}
.f{display:inline-flex;gap:2px}
.f i{font-style:normal;width:23px;height:33px;background:linear-gradient(#2a2a2a 50%,#222 50%);border-radius:3px;display:grid;place-items:center;font-weight:700;font-size:21px;position:relative;color:#f6f6f6;box-shadow:inset 0 -1px 0 #0b0b0b}
.f i:after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:#070707}
.acct{color:#9a9a9a;font-size:15px}.amt{text-align:right;font-weight:700}
.late{display:inline-block;background:#ffd200;color:#111;font-size:11px;font-weight:700;padding:3px 6px;margin-left:10px;vertical-align:3px;letter-spacing:.04em}
.clock{position:absolute;top:-62px;left:-44px;width:118px;height:118px;filter:drop-shadow(0 8px 10px rgba(0,0,0,.3))}
.route{margin:54px 56px 0;border-top:1px solid #d6d6cf;padding-top:22px;display:grid;grid-template-columns:200px 1fr}
.route h2{font-size:15px;margin:2px 0 0;font-weight:700}
.stops{display:grid;grid-template-columns:repeat(4,1fr);position:relative}
.stops:before{content:"";position:absolute;top:8px;left:8px;right:40px;height:5px;background:#d40000}
.stop{position:relative;padding:34px 22px 0 0;font-size:14px;color:#555;line-height:1.4}
.stop:before{content:"";position:absolute;top:0;left:0;width:21px;height:21px;border-radius:50%;background:#fff;border:5px solid #d40000;box-sizing:border-box}
.stop b{display:block;color:#111;font-size:16px;margin-bottom:3px}`,
  html: `<div class="nav"><div class="logo"><span class="mark">L</span>Ledger</div><div class="links"><span>How it works</span><span>Pricing</span><span>Changelog</span></div><a class="dl">Download</a></div>
<div class="hero"><div>
<p class="kick">Bills and budgets, on time</p>
<h1>Know what leaves your account before it leaves.</h1>
<p class="lead">Ledger lists every bill like a departures board: what is due, which account it comes from, and whether it is running late.</p>
<div class="ctas"><a class="btn">Download for iPhone</a><a class="ghost">See it on Mac</a></div>
<div class="next"><div><small>Next out</small><b>Rent, 18 h</b></div><div><small>This month</small><b>1,571.28</b></div><div><small>Running late</small><b class="r">1 bill</b></div></div>
</div>
<div class="board">${stationClock()}
<div class="bh"><span class="y">Leaving your account</span><span class="g">next 30 days</span><span class="tot">1,571.28</span></div>
<div class="cols"><span>Due</span><span>Payee</span><span>From</span><span style="text-align:right">Amount</span></div>
${bills.map(([d, p, a, v, l]) => `<div class="row">${flap(d)}<span>${p}${l ? '<span class="late">3 DAYS LATE</span>' : ''}</span><span class="acct">${a}</span><span class="amt">${v}</span></div>`).join('')}
</div></div>
<div class="route"><h2>How it runs</h2><div class="stops">
<div class="stop"><b>Add a bill</b>Type it once, or forward the email.</div>
<div class="stop"><b>Ledger tracks it</b>Due dates move with weekends and holidays.</div>
<div class="stop"><b>A day's notice</b>One reminder, the evening before.</div>
<div class="stop"><b>Marked paid</b>Tap it, or let your bank feed do it.</div>
</div></div>`,
};

// ---------- website: after, receipt ----------
const items = [['GROCERIES', 'x14', '312.40'], ['RENT', '', '1,250.00'], ['EATING OUT', 'x9', '186.75'], ['TRANSIT', 'x22', '64.00'], ['SUBSCRIPTIONS', 'x6', '71.94'], ['GIFTS', 'x3', '89.00']];
const receipt = {
  name: 'After: receipt on a desk', kind: 'after',
  css: `*{box-sizing:border-box}
body{background:#24443a radial-gradient(rgba(255,255,255,.035) 1px,transparent 1.2px) 0 0/5px 5px;color:#efe8d6;font-family:ui-monospace,"SF Mono",Menlo,monospace}
.nav{display:flex;align-items:center;padding:28px 72px;font-size:13px;letter-spacing:.14em}
.nav b{font-size:16px;letter-spacing:.24em}.nav nav{margin-left:auto;display:flex;gap:34px;color:#c9c1ab}
.wrap{display:grid;grid-template-columns:1fr 430px;gap:30px;padding:46px 72px 0}
.tag{font-size:12px;letter-spacing:.2em;color:#a8c3a0;margin:18px 0 0}
h1{font-size:82px;line-height:.95;letter-spacing:-.05em;margin:18px 0 28px;font-weight:700;text-transform:uppercase}
.lead{font-family:"Iowan Old Style",Palatino,Georgia,serif;font-size:22px;line-height:1.45;max-width:520px;color:#ddd5c0;margin:0 0 36px}
.btn{background:#efe8d6;color:#1d342c;padding:16px 24px;font-weight:700;font-size:14px;letter-spacing:.1em;display:inline-block}
.alt{margin-left:26px;font-size:14px;letter-spacing:.1em;border-bottom:1px solid currentColor;padding-bottom:2px}
.notes{margin-top:64px;font-size:13px;line-height:2.1;color:#bdb5a0;border-top:1px dashed rgba(239,232,214,.35);padding-top:16px;max-width:560px}
.notes span{color:#efe8d6}
.r{position:relative;width:350px;justify-self:center;transform:rotate(2.2deg);filter:drop-shadow(0 2px 1px rgba(0,0,0,.18)) drop-shadow(0 26px 22px rgba(0,0,0,.45));margin-top:-10px}
.paper{background:#fbfaf4;color:#272727;padding:28px 26px 16px;font-size:13px;line-height:1.7}
.edge{height:12px;background:linear-gradient(135deg,#fbfaf4 33%,transparent 33%) 0 0/12px 12px,linear-gradient(225deg,#fbfaf4 33%,transparent 33%) 0 0/12px 12px}
.c{text-align:center}.h{font-size:19px;font-weight:700;letter-spacing:.32em}.m{color:#8b8b85;font-size:11px;letter-spacing:.06em}
hr{border:0;border-top:1px dashed #a9a9a3;margin:10px 0}
.l{display:flex;align-items:baseline}.l .d{flex:1;border-bottom:1px dotted #b9b9b3;margin:0 6px}.q{color:#8b8b85;margin-left:6px}
.big{font-size:17px;font-weight:700}
.bar{height:38px;margin:12px 8px 4px;background:linear-gradient(90deg,#272727 0 2px,transparent 2px 4px,#272727 4px 7px,transparent 7px 8px,#272727 8px 9px,transparent 9px 12px,#272727 12px 13px,transparent 13px 15px,#272727 15px 18px,transparent 18px 19px) 0 0/19px 100%}
.stamp{position:absolute;right:-30px;top:232px;transform:rotate(-13deg);border:3px solid #c3352b;color:#c3352b;padding:6px 12px 5px;font-weight:800;font-size:21px;letter-spacing:.12em;outline:1.5px solid #c3352b;outline-offset:3px;opacity:.86;mix-blend-mode:multiply;font-family:"Arial Black",Impact,sans-serif}`,
  html: `<div class="nav"><b>LEDGER</b><nav><span>HOW IT WORKS</span><span>PRICE: FREE</span><span>MAC + IPHONE</span></nav></div>
<div class="wrap"><div>
<p class="tag">A BUDGET APP THAT PRINTS YOUR MONTH</p>
<h1>Your month,<br>itemised.</h1>
<p class="lead">At the end of each month Ledger hands you a receipt for it: every category, every count, what you spent and what was left.</p>
<a class="btn">DOWNLOAD FOR IPHONE</a><a class="alt">MAC VERSION</a>
<div class="notes"><span>*</span> Works offline. Nothing leaves your phone.<br><span>*</span> No bank login. Add spending in two taps, or import a CSV.<br><span>*</span> Every receipt kept, so you can compare any two months.</div>
</div>
<div class="r"><div class="paper">
<div class="c h">LEDGER</div><div class="c m">STATEMENT OF SPENDING · NOVEMBER 2026</div><div class="c m">TILL 01 · YOUR PHONE · 30/11 23:59</div><hr>
${items.map(([n, q, v]) => `<div class="l"><span>${n}</span><span class="q">${q}</span><span class="d"></span><span>${v}</span></div>`).join('')}
<hr><div class="l"><span>SPENT</span><span class="d"></span><span>1,974.09</span></div><div class="l"><span>BUDGET</span><span class="d"></span><span>2,000.00</span></div>
<div class="l big"><span>LEFT OVER</span><span class="d"></span><span>25.91</span></div><hr>
<div class="c m">BEST WEEK: 9-15 NOV · 241.30<br>THANK YOU FOR SPENDING CAREFULLY</div>
<div class="bar"></div><div class="c m">0041 2026 1130 2359</div></div><div class="edge"></div>
<div class="stamp">UNDER BUDGET</div></div></div>`,
};

// ---------- website: after, Swiss poster ----------
const swiss = {
  name: 'After: Swiss poster', kind: 'after',
  css: `*{box-sizing:border-box}
body{background:#efede6;color:#0d0d0d;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;position:relative;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums}
.circ{position:absolute;width:760px;height:760px;border-radius:50%;background:#e2231a;right:-150px;top:-210px}
.bar{position:absolute;left:0;right:0;top:486px;height:16px;background:#0d0d0d}
.top{position:absolute;top:34px;left:56px;display:grid;grid-template-columns:repeat(4,170px);font-size:13px;font-weight:700}
.top span{border-top:2px solid #0d0d0d;padding-top:6px}
h1{position:absolute;left:40px;top:96px;font-size:236px;line-height:.8;letter-spacing:-.07em;margin:0}
.claim{position:absolute;left:56px;top:318px;font-size:36px;line-height:1.06;font-weight:700;letter-spacing:-.025em;width:540px;margin:0}
.info{position:absolute;left:56px;top:540px;display:grid;grid-template-columns:repeat(4,168px);gap:22px}
.info small{display:block;color:#e2231a;font-weight:700;font-size:13px;margin-bottom:6px}
.info b{display:block;font-size:17px;margin-bottom:4px}.info p{margin:0;font-size:14px;line-height:1.35;color:#3b3b3b}
.cta{position:absolute;left:56px;top:706px;font-size:20px;font-weight:700;border-bottom:3px solid #0d0d0d;padding-bottom:3px}
.phone{position:absolute;right:178px;top:118px;width:286px;height:590px;background:#0d0d0d;border-radius:46px;padding:11px;transform:rotate(-7deg);box-shadow:0 3px 4px rgba(0,0,0,.25),0 40px 60px -26px rgba(0,0,0,.6)}
.scr{background:#fff;height:100%;border-radius:36px;padding:52px 22px 20px;overflow:hidden;position:relative}
.isl{position:absolute;top:13px;left:50%;width:84px;height:24px;margin-left:-42px;background:#0d0d0d;border-radius:12px}
.scr small{font-size:12px;font-weight:700;color:#8c8c8c;text-transform:uppercase;letter-spacing:.06em}
.num{font-size:58px;font-weight:700;letter-spacing:-.05em;line-height:1;margin:6px 0 2px}.num span{font-size:26px;color:#8c8c8c}
.sub{font-size:13px;color:#555;margin-bottom:16px}
.seg{display:flex;height:12px;gap:2px;margin-bottom:18px}.seg i{display:block;height:100%}
.li{display:flex;justify-content:space-between;font-size:14px;padding:9px 0;border-top:1px solid #e6e6e6}.li span:last-child{font-weight:700}
.add{position:absolute;left:22px;right:22px;bottom:22px;background:#0d0d0d;color:#fff;text-align:center;padding:13px;border-radius:14px;font-weight:700;font-size:15px}`,
  html: `<div class="circ"></div><div class="bar"></div>
<div class="top"><span>Ledger</span><span>Budget app</span><span>iPhone and Mac</span><span>Free, 2026</span></div>
<h1>Ledger</h1>
<p class="claim">Money in, money out, what is left. One screen, nothing else.</p>
<div class="phone"><div class="scr"><div class="isl"></div>
<small>December</small><div class="num">1,234<span>.91</span></div><div class="sub">left to spend · 24 days to go</div>
<div class="seg"><i style="width:44%;background:#0d0d0d"></i><i style="width:14%;background:#e2231a"></i><i style="width:9%;background:#8c8c8c"></i><i style="width:33%;background:#e6e4dc"></i></div>
<div class="li"><span>Rent</span><span>1,250.00</span></div><div class="li"><span>Groceries</span><span>312.40</span></div><div class="li"><span>Flights</span><span>288.00</span></div><div class="li"><span>Eating out</span><span>186.75</span></div><div class="li"><span>Transit</span><span>64.00</span></div>
<div class="add">Add spending</div></div></div>
<div class="info"><div><small>01</small><b>Two taps</b><p>Amount, category, done. No forms.</p></div><div><small>02</small><b>Offline</b><p>No account, no bank login, no server.</p></div><div><small>03</small><b>Monthly</b><p>A new month starts clean on the 1st.</p></div><div><small>04</small><b>Yours</b><p>Export everything to CSV, any time.</p></div></div>
<a class="cta">Download on the App Store</a>`,
};

// ---------- website: after, quiet product ----------
const days = [62, 18, 44, 9, 120, 31, 26, 54, 12, 8, 77, 40, 22, 35, 15, 96, 28, 19, 47, 11, 64, 23, 38, 16, 52, 29, 8, 70, 33, 41];
const cats = [['Housing', '#1f7a4d', 1250], ['Groceries', '#c9a227', 312], ['Eating out', '#b5552c', 187], ['Transit', '#4a6fa5', 64], ['Other', '#9b9a93', 161]];
const tx = [['Dec 7', 'Corner Market', 1, 'Card ··41', '23.18'], ['Dec 6', 'Metro card', 3, 'Checking', '32.00'], ['Dec 6', 'Noodle bar', 2, 'Card ··41', '18.40'], ['Dec 5', 'Corner Market', 1, 'Card ··41', '41.92'], ['Dec 3', 'Hardware store', 4, 'Checking', '12.75'], ['Dec 1', 'Rent', 0, 'Checking', '1,250.00']];
const quiet = {
  name: 'After: quiet product', kind: 'after',
  css: `*{box-sizing:border-box}
body{background:#f6f5f1;color:#1b1b1a;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums}
.nav{display:flex;align-items:center;padding:22px 64px;font-size:15px}
.logo{display:flex;gap:9px;align-items:center;font-weight:600;font-size:17px}
.links{margin-left:48px;display:flex;gap:28px;color:#62615b}
.dl{margin-left:auto;border:1px solid #c9c7bf;padding:7px 14px;border-radius:7px;font-weight:500;background:#fff}
.hero{padding:54px 64px 0;display:grid;grid-template-columns:1fr 400px;gap:72px;align-items:end}
h1{font-family:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;font-weight:400;font-size:70px;line-height:1;letter-spacing:-.025em;margin:0}
h1 em{color:#1f7a4d}
.side p{margin:0 0 20px;color:#55544e;font-size:17px;line-height:1.5}
.btn{background:#1b1b1a;color:#fff;padding:12px 18px;border-radius:7px;font-weight:500;font-size:15px}
.meta{margin-left:16px;color:#76756e;font-size:14px}
.win{margin:46px 64px 0;background:#fff;border:1px solid #d9d7cf;border-radius:11px 11px 0 0;box-shadow:0 1px 2px rgba(0,0,0,.05),0 30px 70px -30px rgba(40,35,20,.35);height:520px;overflow:hidden;display:grid;grid-template-columns:224px 1fr;grid-template-rows:40px 1fr}
.tb{grid-column:1/3;border-bottom:1px solid #ebe9e2;display:flex;align-items:center;padding:0 15px;gap:8px;background:#fbfaf7}
.tb i{width:12px;height:12px;border-radius:50%;display:block}.tb span{margin:0 auto;font-size:13px;color:#77766f;font-weight:500;padding-right:52px}
.sb{background:#f7f6f2;border-right:1px solid #ebe9e2;padding:12px 10px;font-size:13px}
.sb h6{font-size:11px;color:#8d8c85;font-weight:600;margin:14px 8px 5px;text-transform:uppercase;letter-spacing:.05em}
.it{display:flex;justify-content:space-between;align-items:center;padding:5px 8px;border-radius:6px;color:#2a2a28}
.it.on{background:#e7e5dd;font-weight:500}.it em{font-style:normal;color:#7a7972}.neg{color:#a33a26!important}
.sq{display:inline-block;width:9px;height:9px;border-radius:2px;margin-right:8px}
.main{padding:20px 28px;display:grid;grid-template-columns:1fr 300px;gap:6px 30px;align-content:start}
.mh{grid-column:1/3;display:flex;align-items:baseline;justify-content:space-between;margin-bottom:6px}
.mh h2{margin:0;font-size:21px;font-weight:600}.mh span{font-size:13px;color:#7a7972}
.big{font-size:42px;font-weight:600;letter-spacing:-.025em;line-height:1.1}.big small{font-size:15px;color:#7a7972;font-weight:400;margin-left:8px;letter-spacing:0}
.seg{display:flex;height:9px;border-radius:3px;overflow:hidden;margin:12px 0 9px;background:#eceae3}
.lg{display:flex;flex-wrap:wrap;gap:4px 15px;font-size:12px;color:#5f5e58}
.chart small{display:block;font-size:12px;color:#7a7972;margin-bottom:6px}
table{grid-column:1/3;width:100%;border-collapse:collapse;font-size:13px;margin-top:16px}
th{text-align:left;font-weight:500;color:#8d8c85;font-size:12px;padding:6px 0;border-bottom:1px solid #ebe9e2}
td{padding:8px 0;border-bottom:1px solid #f0eee8}td.n,th.n{text-align:right}`,
  html: `<div class="nav"><div class="logo"><svg width="22" height="22" viewBox="0 0 22 22"><rect x="3" y="2" width="16" height="18" rx="2.5" fill="#1f7a4d"/><path d="M7 7.5h8M7 11h8M7 14.5h5" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>Ledger</div>
<div class="links"><span>Features</span><span>Pricing</span><span>Journal</span></div><a class="dl">Download</a></div>
<div class="hero"><h1>A budget you will <em>actually</em> keep.</h1>
<div class="side"><p>Ledger is a calm budgeting app for Mac and iPhone. Add spending in two taps; at month end it shows where the money went. No bank login, nothing leaves your devices.</p><a class="btn">Download for Mac</a><span class="meta">Free · macOS 14 or later</span></div></div>
<div class="win"><div class="tb"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span>Ledger: December</span></div>
<div class="sb"><h6>Accounts</h6><div class="it"><span>Checking</span><em>2,431.20</em></div><div class="it"><span>Savings</span><em>8,900.00</em></div><div class="it"><span>Card ··41</span><em class="neg">−312.40</em></div>
<h6>Months</h6><div class="it on"><span>December</span><em>1,234.91 left</em></div><div class="it"><span>November</span><em>25.91 left</em></div><div class="it"><span>October</span><em>140.06 left</em></div>
<h6>Categories</h6>${cats.map(([n, c]) => `<div class="it"><span><span class="sq" style="background:${c}"></span>${n}</span></div>`).join('')}</div>
<div class="main"><div class="mh"><h2>December</h2><span>Day 7 of 31</span></div>
<div><div class="big">1,234.91<small>left of 2,000.00</small></div>
<div class="seg">${cats.map(([, c, v]) => `<i style="display:block;width:${(v / 2000) * 38}%;background:${c}"></i>`).join('')}</div>
<div class="lg">${cats.map(([n, c, v]) => `<span><span class="sq" style="background:${c}"></span>${n} ${v}</span>`).join('')}</div></div>
<div class="chart"><small>Daily spending</small><svg width="300" height="78" viewBox="0 0 300 78">${days.map((v, i) => `<rect x="${i * 10}" y="${76 - v * 0.6}" width="7" height="${v * 0.6}" rx="1" fill="${i === 6 ? '#1f7a4d' : i > 6 ? '#efeee8' : '#cfcdc4'}"/>`).join('')}<line x1="0" y1="76.5" x2="300" y2="76.5" stroke="#d9d7cf"/></svg></div>
<table><tr><th>Date</th><th>Payee</th><th>Category</th><th>Account</th><th class="n">Amount</th></tr>
${tx.map(([d, p, ci, a, v]) => `<tr><td>${d}</td><td>${p}</td><td><span class="sq" style="background:${cats[ci][1]}"></span>${cats[ci][0]}</td><td>${a}</td><td class="n">${v}</td></tr>`).join('')}</table></div></div>`,
};

// ---------- HTML game: before ----------
const gameBefore = {
  name: 'Before: the default', kind: 'before',
  css: `body{background:radial-gradient(circle at 50% 30%,#312e81,#0f172a 70%);font-family:Arial,sans-serif;color:#fff;position:relative}
.hud{position:absolute;top:20px;left:24px;font-size:26px;font-weight:bold;text-shadow:0 0 20px #22d3ee}.hud div{margin-bottom:6px}
.e{position:absolute;font-size:64px}
.ground{position:absolute;left:0;right:0;top:600px;height:4px;background:#22d3ee;box-shadow:0 0 30px #22d3ee}
.modal{position:absolute;left:390px;top:190px;width:500px;padding:40px;border-radius:24px;background:rgba(255,255,255,.08);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.2);text-align:center}
.modal h1{font-size:64px;margin:0 0 10px;background:linear-gradient(90deg,#22d3ee,#a855f7,#ec4899);-webkit-background-clip:text;background-clip:text;color:transparent}
.modal p{font-size:22px;color:#cbd5e1;margin:0 0 26px}
.btn{display:inline-block;padding:16px 34px;border-radius:999px;background:linear-gradient(90deg,#6366f1,#ec4899);font-size:22px;font-weight:bold;box-shadow:0 0 40px #a855f7}`,
  html: `<div class="hud"><div>Score: 1200</div><div>❤️❤️🤍</div><div>🪙 x 42</div></div>
<div class="e" style="left:180px;top:520px">🧙‍♂️</div><div class="e" style="left:820px;top:520px">👾</div><div class="e" style="left:960px;top:520px">👾</div><div class="e" style="left:560px;top:460px;font-size:44px">🪙</div><div class="e" style="left:640px;top:440px;font-size:44px">⭐</div>
<div class="ground"></div>
<div class="modal"><h1>Game Over!</h1><p>You scored 1200 points! 🎉</p><span class="btn">🔄 Play Again</span></div>`,
};

// ---------- HTML game: after (drawn on a 320x200 canvas at 4x) ----------
const gameAfter = {
  name: 'After: 16-bit RPG', kind: 'after',
  css: `body{background:#1a1c2c}canvas{width:1280px;height:800px;image-rendering:pixelated;display:block}`,
  html: `<canvas id="c" width="320" height="200"></canvas>`,
  js: `
const C=document.getElementById('c'),x=C.getContext('2d');x.imageSmoothingEnabled=false;
const P={k:'#1a1c2c',p:'#5d275d',r:'#b13e53',o:'#ef7d57',y:'#ffcd75',l:'#a7f070',g:'#38b764',t:'#257179',n:'#29366f',b:'#3b5dc9',s:'#41a6f6',c:'#73eff7',w:'#f4f4f4',e:'#94b0c2',d:'#566c86',v:'#333c57'};
const px=(X,Y,c,w=1,h=1)=>{x.fillStyle=P[c];x.fillRect(X,Y,w,h)};
const spr=(m,X,Y)=>m.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch!=='.')px(X+i,Y+j,ch)}));
const blob=(cx,cy,r,c,cut)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+r*.8&&(cut===undefined||cy+j<=cut))px(cx+i,cy+j,c)};
const bands=[[0,'n'],[46,'b'],[84,'s'],[112,'c']];
for(let k=0;k<bands.length;k++){const y0=bands[k][0],c=bands[k][1],y1=k+1<bands.length?bands[k+1][0]:128;px(0,y0,c,320,y1-y0);
 if(k+1<bands.length)for(let y=y1-3;y<y1;y++)for(let X=(y%2);X<320;X+=2)px(X,y,bands[k+1][1]);}
blob(258,34,9,'y');blob(258,34,6,'w');
[[52,40,8],[66,35,11],[80,41,8],[94,43,7]].forEach(([a,b,r])=>blob(a,b,r,'e',b+5));[[52,38,7],[66,33,10],[80,39,7],[94,41,6]].forEach(([a,b,r])=>blob(a,b,r,'w',b+2));
[[196,64,5],[206,60,7],[217,65,5]].forEach(([a,b,r])=>blob(a,b,r,'e',b+4));[[196,62,4],[206,58,6],[217,63,4]].forEach(([a,b,r])=>blob(a,b,r,'w',b+2));
for(let X=0;X<320;X++){const h=Math.round(92+14*Math.sin(X*.031)+8*Math.sin(X*.077+1)+3*Math.sin(X*.21));px(X,h,'e');px(X,h+1,'d',1,128-h-1);if(h<88)px(X,h+1,'e',1,2);}
for(let X=0;X<320;X++){const h=Math.round(113+6*Math.sin(X*.043+2)+3*Math.sin(X*.13));px(X,h,'g');px(X,h+1,'t',1,128-h-1);if((X*7)%11<2)px(X,h+3,'g');}
px(0,126,'l',320,2);px(0,128,'g',320,3);for(let X=0;X<320;X+=5)px(X+(X%3),125,'l');
for(let row=0;row<4;row++){const Y=131+row*6;px(0,Y,'v',320,6);for(let X=-(row%2)*8;X<320;X+=16){px(X+1,Y+1,'d',14,4);px(X+1,Y+1,'e',13,1);px(X+1,Y+1,'e',1,3);}}
px(26,98,'k',6,28);px(27,98,'p',4,28);px(27,98,'r',1,28);
const crowns=[[29,80,14],[18,90,10],[40,90,10]];
crowns.forEach(([a,b,r])=>blob(a,b,r+1,'k'));crowns.forEach(([a,b,r])=>blob(a,b,r,'t'));
[[27,78,11],[17,88,7],[38,87,7]].forEach(([a,b,r])=>blob(a,b,r,'g'));[[23,73,3],[14,86,2],[35,83,2],[30,79,2]].forEach(([a,b,r])=>blob(a,b,r,'l'));
const KN=['.....rr.........','....rrrr........','...kkkrkkk......','..kwwssssdk.....','..kwssssssdk....','..kskkkkkkdk....','..kskyyyykdk....','..kssssssddk....','...kkkkkkkk.....','..kwesssedk..k..','.krkssssssdk.kwk','krrksssssddkkwk.','krrkkkkkkkkkwk..','.kk.kdk.kdkkk...','...kkdk.kddk....','...kkkk.kkkk....'];
const SL=['......kkkk......','....kkllllkk....','...kllwwlllgk...','..klwwllllllgk..','..kllllllllllgk.','.kllkkllllkklgk.','.klllkllllklllgk','.kllllllllllllgk','.kgllllllllllggk','.kggggggggggggk.','..kkkkkkkkkkkk..'];
const COIN=['.kkkk.','kywyyk','kwyyok','kyyyok','kyyook','.kkkk.'];
const HEART=['.kk.kk.','kwrkrrk','krrrrrk','.krrrk.','..krk..','...k...'],HE=HEART.map(r=>r.replace(/[wr]/g,'v'));
px(112,127,'t',12,1);spr(KN,110,111);
px(181,127,'t',13,1);spr(SL,178,117);
[[146,104],[156,100],[166,104]].forEach(([a,b])=>spr(COIN,a,b));
const F={A:'010101111101101',B:'110101110101110',C:'011100100100011',D:'110101101101110',E:'111100110100111',F:'111100110100100',G:'011100101101011',H:'101101111101101',I:'111010010010111',J:'001001001101010',K:'101101110101101',L:'100100100100111',M:'101111111101101',N:'110101101101101',O:'010101101101010',P:'110101110100100',Q:'010101101110011',R:'110101110101101',S:'011100010001110',T:'111010010010010',U:'101101101101111',V:'101101101101010',W:'101101111111101',X:'101101010101101',Y:'101101010010010',Z:'111001010100111','0':'111101101101111','1':'010110010010111','2':'110001010100111','3':'110001010001110','4':'101101111001001','5':'111100110001110','6':'011100111101111','7':'111001010010010','8':'111101111101111','9':'111101111001110','.':'000000000000010','!':'010010010000010',':':'000010000010000','-':'000000111000000','/':'001001010100100','x':'000101010101000',' ':'000000000000000'};
const txt=(s,X,Y,c='w')=>[...s].forEach((ch,i)=>{const g=F[ch]||F[' '];for(let j=0;j<15;j++)if(g[j]==='1'){px(X+i*4+j%3+1,Y+(j/3|0)+1,'k');px(X+i*4+j%3,Y+(j/3|0),c)}});
const win=(X,Y,W,H)=>{px(X+1,Y,'k',W-2,H);px(X,Y+1,'k',W,H-2);px(X+1,Y+1,'w',W-2,H-2);px(X+2,Y+2,'e',W-4,H-4);
 const s=Math.round((H-6)*.45);for(let j=0;j<H-6;j++){px(X+3,Y+3+j,j<s?'b':'n',W-6,1);if(j===s-1)for(let i=(j%2);i<W-6;i+=2)px(X+3+i,Y+3+j,'n')}};
win(6,148,308,48);
txt('A SLIME BLOCKS THE PATH.',16,156);
spr(['y...','yy..','yyy.','yy..','y...'],15,172);txt('FIGHT',22,172);txt('ITEM',50,172,'e');txt('RUN',74,172,'e');
txt('HP',204,160);px(214,160,'k',64,7);px(215,161,'v',62,5);px(215,161,'l',50,5);px(215,161,'w',50,1);txt('24/30',282,160);
txt('MP',204,172);px(214,172,'k',64,7);px(215,173,'v',62,5);px(215,173,'c',41,5);px(215,173,'w',41,1);txt('08/12',282,172);
txt('LV 7',204,184,'y');txt('KNIGHT',16,184,'e');
[HEART,HEART,HEART,HE].forEach((h,i)=>spr(h,8+i*9,7));spr(COIN,8,17);txt('x 042',17,18,'y');
win(244,4,70,15);txt('STAGE 1-2',251,9);
win(180,98,13,13);txt('!',185,102,'y');
`,
};

// ---------- Roblox: before ----------
const robloxBefore = {
  name: 'Before: the default', kind: 'before',
  luau: `local shop = Instance.new("Frame")
shop.BackgroundColor3 = Color3.fromRGB(239, 239, 239)
local buy = Instance.new("TextButton", shop)
buy.Font = Enum.Font.SourceSans
buy.BackgroundColor3 = Color3.fromRGB(163, 162, 165)
buy.Text = "🥚 Buy (100)"`,
  css: `body{background:linear-gradient(#5ba3e0,#9fd0f5 60%);font-family:Arial,sans-serif;position:relative}
.base{position:absolute;left:0;right:0;top:470px;bottom:0;background:linear-gradient(90deg,rgba(0,0,0,.08) 1px,transparent 1px) 0 0/40px 40px,linear-gradient(rgba(0,0,0,.08) 1px,transparent 1px) 0 0/40px 40px,#a3a2a5}
.part{position:absolute;background:#a3a2a5;border:1px solid #8a898c}
.av{position:absolute;left:600px;top:330px}.av i{position:absolute;display:block}
.coins{position:absolute;top:14px;left:14px;background:#fff;border:1px solid #888;padding:6px 12px;font-size:18px}
.side{position:absolute;left:14px;top:300px}.side div{width:110px;background:#a3a2a5;border:1px solid #444;padding:10px;margin-bottom:8px;font-size:18px;text-align:center}
.shop{position:absolute;left:360px;top:140px;width:560px;background:#fff;border:1px solid #888;padding:16px}
.shop h2{margin:0 0 14px;font-size:24px;font-weight:normal}.x{position:absolute;right:10px;top:10px;background:#a3a2a5;border:1px solid #444;width:30px;height:30px;text-align:center;line-height:30px}
.eggs{display:flex;gap:14px}.egg{flex:1;border:1px solid #bbb;padding:12px;text-align:center;font-size:16px}.egg div{font-size:54px}
.buy{margin-top:8px;background:#a3a2a5;border:1px solid #444;padding:6px;font-size:16px!important}`,
  html: `<div class="base"></div><div class="part" style="left:120px;top:400px;width:160px;height:100px"></div><div class="part" style="left:960px;top:380px;width:200px;height:130px"></div>
<div class="av"><i style="left:22px;top:0;width:36px;height:36px;background:#f5cd30"></i><i style="left:10px;top:38px;width:60px;height:60px;background:#0d69ac"></i><i style="left:-14px;top:38px;width:22px;height:60px;background:#f5cd30"></i><i style="left:72px;top:38px;width:22px;height:60px;background:#f5cd30"></i><i style="left:10px;top:100px;width:28px;height:62px;background:#a4bd47"></i><i style="left:42px;top:100px;width:28px;height:62px;background:#a4bd47"></i></div>
<div class="coins">Coins: 152400</div>
<div class="side"><div>Shop</div><div>Pets</div><div>Rebirth</div></div>
<div class="shop"><div class="x">X</div><h2>🥚 Egg Shop</h2><div class="eggs">
<div class="egg"><div>🥚</div>Basic Egg<div class="buy">Buy (100)</div></div><div class="egg"><div>🥚</div>Forest Egg<div class="buy">Buy (2500)</div></div><div class="egg"><div>🥚</div>Lava Egg<div class="buy">Buy (50000)</div></div></div></div>`,
};

// ---------- Roblox: after (genre-standard simulator UI over a lit world) ----------
const st = (c = '#14141e', w = 3) => [`${w}px ${w}px 0 ${c}`, `-${w}px ${w}px 0 ${c}`, `${w}px -${w}px 0 ${c}`, `-${w}px -${w}px 0 ${c}`, `0 ${w}px 0 ${c}`, `${w}px 0 0 ${c}`, `-${w}px 0 0 ${c}`, `0 -${w}px 0 ${c}`, `0 ${w + 3}px 0 ${c}`].join(',');
const egg = (a, b, spot) => `<svg viewBox="0 0 80 96" class="eg"><ellipse cx="40" cy="89" rx="26" ry="6" fill="rgba(0,0,0,.18)"/><path d="M40 6C22 6 10 36 10 56c0 19 13 32 30 32s30-13 30-32C70 36 58 6 40 6z" fill="${a}"/><circle cx="50" cy="40" r="7" fill="${spot}"/><circle cx="29" cy="50" r="5" fill="${spot}"/><path d="M10 60c10 6 20-4 30 2s20-4 30 0v8c-10-4-20 6-30 0s-20 4-30-2z" fill="${b}"/><path d="M40 6C22 6 10 36 10 56c0 19 13 32 30 32s30-13 30-32C70 36 58 6 40 6z" fill="none" stroke="#14141e" stroke-width="4"/><path d="M24 28c4-9 9-14 14-15" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".75"/></svg>`;
const robloxAfter = {
  name: 'After: simulator standard', kind: 'after',
  luau: `local buy = Instance.new("TextButton")
buy.Font = Enum.Font.FredokaOne
buy.Text = "BUY 1"
local stroke = Instance.new("UIStroke", buy)
stroke.Thickness = 4
stroke.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
local grad = Instance.new("UIGradient", buy)
grad.Color = ColorSequence.new(Color3.fromRGB(124, 240, 124), Color3.fromRGB(47, 191, 63))
grad.Rotation = 90
Instance.new("UICorner", buy).CornerRadius = UDim.new(0, 10)`,
  head: '<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&display=swap" rel="stylesheet">',
  css: `*{box-sizing:border-box}
body{background:linear-gradient(#4fb3ff,#a9e0ff 62%);font-family:Fredoka,"Arial Rounded MT Bold",sans-serif;font-weight:700;color:#fff;position:relative}
.hill{position:absolute;border-radius:50%;background:#5cc94a}
.grass{position:absolute;left:0;right:0;top:500px;bottom:0;background:#56c13f}
.grass:before{content:"";position:absolute;left:0;right:0;top:0;height:10px;background:#7bdc5a}
.path{position:absolute;left:520px;width:240px;top:500px;bottom:0;background:#e8c98a;clip-path:polygon(38% 0,62% 0,100% 100%,0 100%)}
.tree{position:absolute}.tree .tr{position:absolute;left:44px;top:100px;width:26px;height:80px;background:#8a5a32;border:4px solid #14141e;border-radius:6px}
.tree .lf{position:absolute;border-radius:50%;background:#2f9e44;border:4px solid #14141e}
.av{position:absolute;left:1028px;top:345px}.av i{position:absolute;display:block;border:3px solid #14141e;border-radius:5px}
.sh{position:absolute;left:1014px;top:505px;width:120px;height:18px;border-radius:50%;background:rgba(0,0,0,.2)}
.ol{text-shadow:${st()}}
.cur{position:absolute;top:16px;left:50%;transform:translateX(-50%);display:flex;gap:14px}
.pill{display:flex;align-items:center;gap:8px;background:#fff;border:4px solid #14141e;border-radius:14px;padding:4px 18px 4px 6px;font-size:28px;color:#14141e;box-shadow:0 5px 0 #14141e}
.coin{width:36px;height:36px;border-radius:50%;background:#ffc83a;border:4px solid #14141e;box-shadow:inset -4px -4px 0 #e09a10;display:grid;place-items:center;font-size:18px;color:#14141e;text-shadow:none}
.gem{width:30px;height:30px;background:#3ad6ff;border:4px solid #14141e;transform:rotate(45deg);border-radius:6px;margin:0 6px;box-shadow:inset -4px -4px 0 #1a9ed1}
.side{position:absolute;left:20px;top:200px;display:flex;flex-direction:column;gap:16px}
.sb{width:96px;height:96px;border:4px solid #14141e;border-radius:14px;box-shadow:0 6px 0 #14141e;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:6px;font-size:19px;position:relative}
.sb svg{position:absolute;top:8px;left:50%;margin-left:-25px}
.popup{position:absolute;left:300px;top:120px;width:680px;background:#fff;border:6px solid #14141e;border-radius:14px;box-shadow:0 10px 0 #14141e;padding:56px 26px 24px}
.banner{position:absolute;left:50%;top:-32px;transform:translateX(-50%) rotate(-2deg);background:#ff8a1f;border:5px solid #14141e;border-radius:12px;padding:4px 40px;font-size:44px;box-shadow:0 6px 0 #14141e;white-space:nowrap}
.close{position:absolute;right:-24px;top:-24px;width:60px;height:60px;border-radius:12px;background:linear-gradient(#ff6b6b,#e03131);border:5px solid #14141e;box-shadow:0 5px 0 #14141e;display:grid;place-items:center;font-size:34px;transform:rotate(6deg)}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.card{border:5px solid #14141e;border-radius:12px;padding:10px 10px 12px;text-align:center;position:relative;box-shadow:0 5px 0 #14141e}
.card .eg{width:104px;height:120px;display:block;margin:4px auto 0}
.nm{font-size:25px;margin-top:2px}.rar{display:inline-block;font-size:14px;color:#14141e;background:#fff;border:3px solid #14141e;border-radius:8px;padding:1px 8px;margin:4px 0 8px}
.price{display:flex;align-items:center;justify-content:center;gap:6px;font-size:24px;margin-bottom:8px}.price .coin{width:28px;height:28px;font-size:13px;border-width:3px}
.buy{display:flex;gap:8px}.buy span{flex:1;border:4px solid #14141e;border-radius:10px;padding:5px 0;font-size:20px;box-shadow:0 4px 0 #14141e}
.g1{background:linear-gradient(#7cf07c,#2fbf3f)}.g2{background:linear-gradient(#ffe07a,#ffb21a)}
.odds{margin-top:18px;display:flex;gap:10px;align-items:center;font-size:17px;color:#14141e}
.odds b{display:flex;align-items:center;gap:6px;background:#f1f3f5;border:3px solid #14141e;border-radius:9px;padding:3px 10px}
.odds i{display:block;width:14px;height:14px;border-radius:4px;border:2px solid #14141e}`,
  html: `<div class="hill" style="left:-200px;top:380px;width:700px;height:300px;background:#4fb83c"></div><div class="hill" style="left:760px;top:360px;width:800px;height:320px"></div>
<div class="grass"></div><div class="path"></div>
<div class="tree" style="left:1150px;top:300px"><div class="tr"></div><div class="lf" style="left:-10px;top:30px;width:130px;height:100px"></div><div class="lf" style="left:14px;top:-6px;width:90px;height:80px;background:#3cb355"></div></div>
<div class="tree" style="left:150px;top:330px;transform:scale(.8)"><div class="tr"></div><div class="lf" style="left:-10px;top:30px;width:130px;height:100px"></div><div class="lf" style="left:14px;top:-6px;width:90px;height:80px;background:#3cb355"></div></div>
<div class="sh"></div>
<div class="av"><i style="left:26px;top:0;width:44px;height:44px;background:#f2c79a;border-radius:10px"></i><i style="left:22px;top:-6px;width:52px;height:20px;background:#2b2b36;border-radius:8px 8px 3px 3px"></i><i style="left:14px;top:46px;width:68px;height:64px;background:#ff6b3d"></i><i style="left:-10px;top:48px;width:24px;height:58px;background:#ff6b3d"></i><i style="left:82px;top:48px;width:24px;height:58px;background:#ff6b3d"></i><i style="left:16px;top:110px;width:30px;height:56px;background:#2b2b36"></i><i style="left:50px;top:110px;width:30px;height:56px;background:#2b2b36"></i></div>
<div class="cur"><div class="pill"><span class="coin">$</span>152.4K</div><div class="pill"><span class="gem"></span>1,280</div></div>
<div class="side">
<div class="sb ol" style="background:linear-gradient(#ffb84d,#ff8a1f)"><svg width="50" height="50" viewBox="0 0 50 50"><path d="M10 18h30l-3 26H13z" fill="#fff" stroke="#14141e" stroke-width="4" stroke-linejoin="round"/><path d="M18 18v-4a7 7 0 0 1 14 0v4" fill="none" stroke="#14141e" stroke-width="4"/></svg>SHOP</div>
<div class="sb ol" style="background:linear-gradient(#ff8fc8,#f0569f)"><svg width="50" height="50" viewBox="0 0 50 50"><g fill="#fff" stroke="#14141e" stroke-width="4"><ellipse cx="25" cy="33" rx="11" ry="9"/><circle cx="12" cy="20" r="5"/><circle cx="21" cy="12" r="5"/><circle cx="31" cy="12" r="5"/><circle cx="39" cy="20" r="5"/></g></svg>PETS</div>
<div class="sb ol" style="background:linear-gradient(#7cf07c,#2fbf3f)"><svg width="50" height="50" viewBox="0 0 50 50"><path d="M38 20A15 15 0 1 0 39 32" fill="none" stroke="#14141e" stroke-width="10" stroke-linecap="round"/><path d="M38 20A15 15 0 1 0 39 32" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M30 18h10V8" fill="none" stroke="#14141e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 18h10V8" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>REBIRTH</div></div>
<div class="popup"><div class="banner ol">EGG SHOP</div><div class="close ol">X</div>
<div class="cards">
<div class="card" style="background:#cfd4da"><div class="nm ol">Basic Egg</div>${egg('#fff7e8', '#e9d8b8', '#f2c48f')}<span class="rar">COMMON</span><div class="price ol"><span class="coin">$</span>100</div><div class="buy ol"><span class="g1">BUY 1</span><span class="g2">BUY 3</span></div></div>
<div class="card" style="background:#4dabf7"><div class="nm ol">Forest Egg</div>${egg('#b8f28a', '#4caf50', '#2f8a3a')}<span class="rar">RARE</span><div class="price ol"><span class="coin">$</span>2,500</div><div class="buy ol"><span class="g1">BUY 1</span><span class="g2">BUY 3</span></div></div>
<div class="card" style="background:#ffa94d"><div class="nm ol">Lava Egg</div>${egg('#ff8a4c', '#d9480f', '#ffd43b')}<span class="rar">LEGENDARY</span><div class="price ol"><span class="coin">$</span>50K</div><div class="buy ol"><span class="g1">BUY 1</span><span class="g2">BUY 3</span></div></div></div>
<div class="odds">Lava Egg odds <b><i style="background:#ced4da"></i>Pup 60%</b><b><i style="background:#4dabf7"></i>Ember Cat 30%</b><b><i style="background:#be4bdb"></i>Magma Drake 9%</b><b><i style="background:#ffd43b"></i>Phoenix 1%</b></div></div>`,
};

export const SUBJECTS = [
  { id: 'web', name: 'Website', specimens: [webBefore, railway, receipt, swiss, quiet] },
  { id: 'game', name: 'HTML game', specimens: [gameBefore, gameAfter] },
  { id: 'roblox', name: 'Roblox UI', specimens: [robloxBefore, robloxAfter] },
];

export function pageOf(sp) {
  return `<!doctype html><html><head><meta charset="utf-8">${sp.head || ''}<style>html,body{margin:0;width:1280px;height:800px;overflow:hidden}${sp.css}</style></head><body>${sp.html}${sp.js ? `<script>${sp.js}<\/script>` : ''}</body></html>`;
}
export const sourceOf = (sp) => `<style>${sp.css}</style>\n${sp.html}${sp.js ? `\n<script>${sp.js}</script>` : ''}`;
