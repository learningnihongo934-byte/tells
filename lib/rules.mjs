// Tells: the rules. Each rule spots one thing that makes a page, a game UI or its copy
// read as machine-made. Runs in Node and in the browser (no imports).

// emoji that draw as colour pictures (not typographic symbols like ▶ or ⚙ without VS16)
const EMOJI = /\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F/u;
const LOUD_EMOJI = /[✨🚀⚡🎯💡🔥🧠🎉💎🌟🤖📈💪👋🙌]/u;

// hue/saturation of a #hex colour
function hsl(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  if (h.length < 6) return null;
  const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  let hue = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: (hue * 60 + 360) % 360, s, l };
}
const neonHex = (hex) => { const c = hsl(hex); return c && c.s > 0.55 && c.l > 0.35 && c.l < 0.75 && c.h >= 185 && c.h <= 335; };
const NEON_TW = '(?:indigo|violet|purple|fuchsia|pink|cyan|sky|blue)';

// helpers that build match lists
function lineHits(text, re, max = 6) {
  const out = [];
  const lines = text.split('\n');
  for (let i = 0; i < lines.length && out.length < max; i++) {
    const L = lines[i];
    if (L.length > 2000 || /tells-ignore/.test(L)) continue;
    re.lastIndex = 0;
    const m = re.exec(L);
    if (m) out.push({ line: i + 1, text: L.trim().slice(0, 140), match: m[0] });
  }
  return out;
}
const count = (text, re) => (text.match(new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g')) || []).length;
const isMarkup = (f) => /\.(html?|jsx|tsx|vue|svelte|astro|md|mdx|erb|hbs|njk|liquid|php)$/i.test(f);
const isStyle = (f) => /\.(css|scss|sass|less|styl)$/i.test(f);
const isScript = (f) => /\.(m?js|cjs|ts|jsx|tsx|vue|svelte|astro|lua|luau|gd)$/i.test(f);
const anyUI = (f) => isMarkup(f) || isStyle(f) || isScript(f);
// visible copy: markup text and string literals, not CSS
const hasCopy = (f) => isMarkup(f) || /\.(m?js|ts|lua|luau|json|txt)$/i.test(f);

export const RULES = [
  // ---------- web / UI ----------
  {
    id: 'neon-gradient', area: 'look', weight: 3, title: 'Indigo-to-pink gradient',
    marks: 'A gradient from blue or indigo through purple to pink or cyan, usually on a hero, a button or a headline.',
    why: 'It is the single most common colour choice in generated landing pages. It means "tech" and nothing else, so it says nothing about this product.',
    instead: 'Flat colour. If the direction needs a gradient, make it one you can name in the real world (sky at dusk over a specific city, a sunbleached poster), in that direction\'s palette, and use it once.',
    applies: anyUI,
    find(t) {
      const tw = lineHits(t, new RegExp(`\\b(?:from|via)-${NEON_TW}-\\d{2,3}\\b[^"'\`]*\\bto-${NEON_TW}-\\d{2,3}`));
      const css = lineHits(t, /(linear|radial|conic)-gradient\(([^;]*)/).filter((h) => (h.text.match(/#[0-9a-f]{3,8}\b/gi) || []).filter(neonHex).length >= 2 || /(purple|violet|indigo|magenta|fuchsia|hotpink)/i.test(h.text));
      return [...tw, ...css];
    },
  },
  {
    id: 'gradient-text', area: 'look', weight: 3, title: 'Gradient-filled text',
    marks: '`background-clip: text` or Tailwind `bg-clip-text text-transparent` on a headline.',
    why: 'Rainbow headline words are a stock move in generated hero sections. Real type is one colour; emphasis comes from size, weight or a word choice.',
    instead: 'Solid ink. Emphasise with weight, italics, an underline in the accent colour, or by cutting words.',
    applies: anyUI,
    find: (t) => lineHits(t, /background-clip:\s*text|bg-clip-text/),
  },
  {
    id: 'glass', area: 'look', weight: 2, title: 'Frosted glass panels',
    marks: '`backdrop-filter: blur()` / `backdrop-blur`, translucent white cards over a busy background.',
    why: 'Glassmorphism is the default "premium" layer generators reach for. It lowers contrast and rarely belongs to the product.',
    instead: 'Opaque surfaces with a hairline border, or a real material from the direction (paper, enamel sign, plastic, CRT bezel).',
    applies: anyUI,
    find: (t) => lineHits(t, /backdrop-filter:\s*blur|backdrop-blur/),
  },
  {
    id: 'glow', area: 'look', weight: 2, title: 'Coloured glows',
    marks: 'Large-blur coloured box-shadows or text-shadows, `shadow-purple-500/50`, `drop-shadow` halos on buttons and cards.',
    why: 'Glow is used to make empty layouts feel expensive. Piled-on effects were the reason past redesigns got called "too AI".',
    instead: 'No shadow, or one small neutral shadow for real elevation (a menu over content). Neon only when the direction is actual neon signage, and then as tube lettering, not on every box.',
    applies: anyUI,
    find(t) {
      const tw = lineHits(t, new RegExp(`\\bshadow-${NEON_TW}-\\d{3}|shadow-\\[0_0_\\d{2}`));
      const css = lineHits(t, /(box|text)-shadow:[^;]*\b0\s+0\s+([2-9]\d|\d{3})px/).filter((h) => /#|rgba?\(|hsla?\(/.test(h.text) && !/rgba?\(\s*0\s*,\s*0\s*,\s*0/.test(h.text));
      return [...tw, ...css];
    },
  },
  {
    id: 'blobs', area: 'look', weight: 2, title: 'Blurred colour blobs',
    marks: 'Big absolutely-positioned circles with `blur-3xl` or `filter: blur(80px)` floating behind the hero.',
    why: 'Decorative orbs fill space without meaning. They are on nearly every generated landing page.',
    instead: 'Let the page be empty, or put the product itself there: a real screenshot, a real game frame, the actual sprite.',
    applies: anyUI,
    find: (t) => lineHits(t, /\bblur-(2xl|3xl)\b|blur-\[\d{2,}px\]|filter:\s*blur\(\s*([3-9]\d|\d{3})px/),
  },
  {
    id: 'emoji-icons', area: 'look', weight: 2, title: 'Emoji as icons',
    marks: 'Emoji in headings, buttons, feature cards, nav or game HUDs (sparkles, rocket, lightning, target, bulb, fire).',
    why: 'Emoji stand-ins for icons are the clearest single tell. They render differently on every OS and look like a chat message.',
    instead: 'Real SVG icons drawn in one stroke weight, a pixel icon from the game\'s own sheet, or just the word.',
    applies: (f) => isMarkup(f) || isScript(f),
    find(t) {
      const hits = lineHits(t, EMOJI, 8).filter((h) => !/^\s*(\/\/|#|--|\*)/.test(h.text));
      return hits.length >= 2 || hits.some((h) => LOUD_EMOJI.test(h.text)) ? hits : [];
    },
  },
  {
    id: 'default-font', area: 'look', weight: 1, title: 'The default typeface',
    marks: 'Inter, Poppins, Space Grotesk, Plus Jakarta Sans, Manrope, Outfit, Sora or DM Sans as the only face.',
    why: 'These are what generators pick when nobody chose. Alone they are fine; with the other tells they finish the look.',
    instead: 'Pick type from the direction: the system stack for a quiet tool, a grotesk like the one on the real reference, a serif for anything editorial. Pair at most two.',
    applies: (f) => isStyle(f) || isMarkup(f) || /tailwind\.config/.test(f),
    find: (t) => lineHits(t, /font-family:[^;]*\b(Inter|Poppins|Space Grotesk|Plus Jakarta Sans|Manrope|Outfit|Sora|DM Sans)\b|fonts\.googleapis\.com\/css2?\?family=(Inter|Poppins|Space\+Grotesk|Plus\+Jakarta|Manrope|Outfit|Sora|DM\+Sans)\b/, 2),
  },
  {
    id: 'tailwind-indigo', area: 'look', weight: 2, title: 'Tailwind indigo as the accent',
    marks: '`bg-indigo-600`, `text-violet-500`, `ring-indigo-500` on primary buttons and links.',
    why: 'Untouched framework defaults mean nobody chose a colour.',
    instead: 'Define your own accent from the direction (a railway red, an enamel green, an ink blue) and use it for one job only.',
    applies: anyUI,
    find: (t) => lineHits(t, /\b(bg|text|ring|border|from)-(indigo|violet)-(400|500|600|700)\b/, 4),
  },
  {
    id: 'void-dark', area: 'look', weight: 1, title: 'Navy-black "dark mode" void',
    marks: 'A page background of #0f172a, #020617, #0a0a0f, slate-950 or zinc-950 with bright accents on top.',
    why: 'Dark navy plus neon is the house style of generated apps. Dark can be right, but this exact dark is the default.',
    instead: 'Start light unless the direction is dark for a reason (a terminal, night signage, a cockpit). If dark, take the colour from the reference, not the framework.',
    applies: anyUI,
    find: (t) => lineHits(t, /#0f172a|#020617|#0b1120|#0a0a0f|#0d1117\b|bg-(slate|zinc|gray|neutral)-950/i, 2),
  },
  {
    id: 'pill-badge', area: 'layout', weight: 2, title: 'Announcement pill above the headline',
    marks: 'A small rounded-full chip over the hero saying "New", "Introducing", "Now in beta" or a sparkle.',
    why: 'Generated hero sections almost always open with one.',
    instead: 'Start with the headline. If something is genuinely new, say what it is in the body copy.',
    applies: (f) => isMarkup(f) || isScript(f),
    find: (t) => lineHits(t, /(rounded-full|class="[^"]*\b(pill|badge|chip|eyebrow)\b)[^>]{0,200}>\s*(?:<[^>]+>\s*)*(New\b|Introducing|Now (in|available)|Beta\b|Announcing|✨)/),
  },
  {
    id: 'hover-lift', area: 'motion', weight: 1, title: 'Everything lifts on hover',
    marks: 'Cards that translateY(-4px) or scale(1.05) on hover, many times over.',
    why: 'Motion with no meaning, applied to every card, is a generator habit.',
    instead: 'Hover states only on things you can click, and keep them plain: an underline, a border colour, a cursor.',
    applies: anyUI,
    find(t) {
      const re = /hover:-translate-y|hover:scale-1[01]\d|:hover[^{]*\{[^}]*(translateY\(-|scale\(1\.0[2-9])/;
      return count(t, new RegExp(re.source, 'g')) >= 3 ? lineHits(t, re, 3) : [];
    },
  },
  {
    id: 'round-everything', area: 'look', weight: 1, title: 'Every corner rounded the same',
    marks: 'rounded-2xl / rounded-3xl / border-radius 16px+ on every card, input, image and button.',
    why: 'Uniform soft corners are what a default component kit looks like.',
    instead: 'Choose one radius from the reference (0 for print and signage, 2 to 4px for tools) and use it on purpose.',
    applies: anyUI,
    find(t) {
      const re = /\brounded-(2xl|3xl)\b|border-radius:\s*(1[6-9]|[2-9]\d)px/;
      return count(t, new RegExp(re.source, 'g')) >= 8 ? lineHits(t, re, 3) : [];
    },
  },
  {
    id: 'animated-sheen', area: 'motion', weight: 2, title: 'Shimmer, float and pulse loops',
    marks: '@keyframes named gradient/shimmer/glow/float/blob, background-size: 200% sweeps, animate-pulse on decoration.',
    why: 'Idle looping animation is filler.',
    instead: 'Animate only what changes state (a score ticking up, a card being dealt). Respect prefers-reduced-motion.',
    applies: anyUI,
    find: (t) => lineHits(t, /@keyframes\s+[\w-]*(gradient|shimmer|glow|float|blob|aurora)|background-size:\s*[2-4]00%|animate-(pulse|bounce)\b|particles\.js|tsparticles/),
  },
  {
    id: 'feature-trio', area: 'layout', weight: 1, title: 'The three feature cards',
    marks: 'A 3-column grid of identical cards: icon, short title, one-line blurb.',
    why: 'Icon-title-blurb in threes is the skeleton of every generated landing page.',
    instead: 'Show the product doing the thing. A list with real specifics, a screenshot with callouts, or one feature told properly.',
    applies: (f) => isMarkup(f) || isScript(f),
    find(t) {
      if (!/grid-cols-3|repeat\(\s*3\s*,\s*(1fr|minmax)/.test(t) || count(t, /<h3\b/g) < 3) return [];
      return lineHits(t, /grid-cols-3|repeat\(\s*3\s*,/, 1);
    },
  },
  {
    id: 'cta-pair', area: 'layout', weight: 2, title: '"Get Started" + "Learn More"',
    marks: 'The two-button hero: a filled "Get Started" next to an outlined "Learn More".',
    why: 'Nobody writes these words on purpose. The buttons should say what happens.',
    instead: 'Label buttons with the action and the object: "Play today\'s puzzle", "Download for Mac", "Open the editor".',
    applies: (f) => isMarkup(f) || isScript(f),
    find: (t) => (/get started/i.test(t) && /learn more/i.test(t) ? lineHits(t, /get started|learn more/i, 2) : []),
  },
  {
    id: 'social-proof', area: 'copy', weight: 2, title: 'Invented social proof',
    marks: '"Trusted by thousands", "Join 10,000+ creators", "99.9% uptime", five-star rows, "Most Popular" plans.',
    why: 'Made-up numbers and testimonials are filler that a reader spots instantly.',
    instead: 'Only real numbers. A small project can say so: "Made by one person. Free."',
    applies: hasCopy,
    find: (t) => lineHits(t, /trusted by|loved by|join (thousands|over|\d)|\b\d{1,3}(,\d{3})*\+ (users|creators|teams|developers|customers)|99\.9+%|★★★★★|⭐⭐⭐|most popular/i, 4),
  },
  {
    id: 'stock-names', area: 'copy', weight: 1, title: 'Placeholder people and companies',
    marks: 'John Doe, Jane Smith, Acme Inc., Lorem ipsum, "Sarah, Product Designer".',
    why: 'Placeholders left in a shipped page say nobody read it.',
    instead: 'Real content, or nothing.',
    applies: hasCopy,
    find: (t) => lineHits(t, /\b(John|Jane) (Doe|Smith)\b|\bAcme\b|lorem ipsum/i, 3),
  },

  // ---------- copy ----------
  {
    id: 'buzzwords', area: 'copy', weight: 2, title: 'Generator vocabulary',
    marks: 'Unleash, supercharge, elevate, seamless, effortless, revolutionize, next-gen, cutting-edge, game-changer, all-in-one, empower, unlock, harness, delve, tapestry, embark, realm, streamline, robust, leverage, "take it to the next level", "look no further".',
    why: 'These words appear in generated copy far more than in anything people write. One is enough for a reader to stop trusting the page.',
    instead: 'Say the concrete thing: what it does, to what, how fast, for whom. Use the nouns of the product.',
    applies: hasCopy,
    find: (t) => lineHits(t, /\b(unleash\w*|supercharg\w+|elevat(e|es|ing) your|seamless(ly)?|effortless(ly)?|revolutioni[sz]\w+|next-gen(eration)?|cutting-edge|game[- ]chang\w+|all-in-one|empower\w*|unlock (your|the|new)|harness(ing)? the power|delve|tapestry|embark|realm of|streamlin\w+|robust|leverag\w+|synerg\w+|world-class|state-of-the-art|unparalleled|to the next level|look no further|in today's fast-paced|reimagin\w+|transform(s)? (the way|your))\b/i, 6),
  },
  {
    id: 'not-just', area: 'copy', weight: 2, title: '"It\'s not just X, it\'s Y"',
    marks: '"More than just a tool", "Not just a game. An experience."',
    why: 'The contrast frame is a signature rhythm of generated prose.',
    instead: 'State what it is, plainly, once.',
    applies: hasCopy,
    find: (t) => lineHits(t, /\b(isn['’]t|is not|not) just (a|an|another)\b|more than just\b/i, 3),
  },
  {
    id: 'triplet-tagline', area: 'copy', weight: 2, title: 'Three-word-sentence taglines',
    marks: '"Fast. Simple. Powerful." / "Build. Ship. Repeat."',
    why: 'The rule-of-three fragment tagline is a generator reflex.',
    instead: 'One plain sentence that only this product could say.',
    applies: hasCopy,
    find: (t) => lineHits(t, /(^|[>"'`\s])[A-Z][a-z]{2,11}\. [A-Z][a-z]{2,11}\. [A-Z][a-z]{2,11}\.(?=\s|<|["'`]|$)/, 3),
  },
  {
    id: 'em-dash', area: 'copy', weight: 1, title: 'Em dashes everywhere',
    marks: 'Several — em dashes — in short interface copy.',
    why: 'Heavy em-dash use is one of the best-known tells of machine-written text.',
    instead: 'Full stops, commas, colons or brackets.',
    applies: (f) => isMarkup(f) || /\.(json|txt)$/i.test(f),
    find: (t) => (count(t, /\S ?— ?\S/g) >= 3 ? lineHits(t, /—/, 3) : []),
  },
  {
    id: 'exclaim', area: 'copy', weight: 1, title: 'Exclamation marks in UI',
    marks: 'Headings, buttons and toasts ending in "!".',
    why: 'Forced cheer is a generated-copy habit and gets tiring in a UI you see every day.',
    instead: 'Calm full stops. Save excitement for real events (a rare drop, a win).',
    applies: (f) => isMarkup(f) || isScript(f),
    find(t) {
      const re = /<(h[1-6]|button|a)\b[^>]*>[^<]{2,80}!\s*</;
      return count(t, new RegExp(re.source, 'g')) >= 3 ? lineHits(t, re, 3) : [];
    },
  },

  // ---------- games ----------
  {
    id: 'emoji-sprites', area: 'game', weight: 3, title: 'Emoji as game sprites',
    marks: '`fillText("🐉")`, emoji in tile maps, emoji for items, enemies or currency.',
    why: 'An emoji game looks like a prototype, and every OS draws it differently.',
    instead: 'Draw the sprite (Pixeter, Gesso\'s ramps), even a 12px one. A rough sprite in a consistent palette beats any emoji.',
    applies: isScript,
    find: (t) => lineHits(t, /(fillText|strokeText|textContent|innerText|Text\s*=)\s*[(=]?\s*["'`][^"'`]*(\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F)/u, 4),
  },
  {
    id: 'canvas-default-font', area: 'game', weight: 2, title: 'Arial on the game canvas',
    marks: '`ctx.font = "20px Arial"` or sans-serif for the score, HUD and game-over text.',
    why: 'Browser default type drawn over a game is the prototype look. It never matches the art.',
    instead: 'A bitmap or pixel font on the same pixel grid as the sprites (integer sizes only), or a display face chosen with the direction, with a dark outline or drop shadow in the palette.',
    applies: isScript,
    find: (t) => lineHits(t, /\.font\s*=\s*["'`][^"'`]*\b(Arial|Helvetica|sans-serif|Verdana|serif|monospace|Comic Sans)\b/i, 3),
  },
  {
    id: 'named-colours', area: 'game', weight: 2, title: 'Primary named colours',
    marks: '`fillStyle = "red"`, "blue", "green", "yellow", "purple" for players, enemies and pickups.',
    why: 'Pure CSS named colours are programmer art: no palette, no light, nothing belongs together.',
    instead: 'Pick a palette first (8-24 colours, Lospec or a Gesso bible) and draw every shape with ramps from it.',
    applies: isScript,
    find(t) {
      const re = /(fillStyle|strokeStyle|color|background)\s*[=:]\s*["'`](red|blue|green|yellow|purple|orange|cyan|magenta|lime|white|black)["'`]/;
      return count(t, new RegExp(re.source, 'g')) >= 3 ? lineHits(t, re, 3) : [];
    },
  },
  {
    id: 'alert-ui', area: 'game', weight: 2, title: 'alert() as game UI',
    marks: '`alert("Game over!")`, `confirm("Play again?")`, `prompt("Your name")`.',
    why: 'A browser dialog breaks the game\'s world and looks unfinished on every browser.',
    instead: 'A game-over and name-entry screen drawn in the game\'s own style, with keyboard and touch input.',
    applies: isScript,
    find: (t) => lineHits(t, /\b(window\.)?(alert|confirm|prompt)\s*\(\s*["'`]/, 3),
  },
  {
    id: 'roblox-default-font', area: 'roblox', weight: 2, title: 'Default Roblox fonts',
    marks: 'Enum.Font.SourceSans, Legacy, Arial or SciFi on TextLabels and buttons.',
    why: 'Untouched default type is how an unfinished Roblox game looks; players read it as a free model.',
    instead: 'FredokaOne or GothamBlack (or Builder Sans Bold), with a 2-3px dark UIStroke, as the genre leaders do.',
    applies: (f) => /\.(lua|luau)$/i.test(f),
    find: (t) => lineHits(t, /Enum\.Font\.(SourceSans\w*|Legacy|Arial\w*|SciFi)\b|Font\.fromEnum\(Enum\.Font\.(SourceSans|Legacy|Arial)/, 3),
  },
  {
    id: 'roblox-bare-buttons', area: 'roblox', weight: 2, title: 'Bare default buttons',
    marks: 'TextButtons and frames built in code with no UIStroke, UICorner or UIGradient anywhere in the script.',
    why: 'Flat grey rectangles with black text are the default Roblox GUI; they look like a test place.',
    instead: 'Genre-standard buttons: a vertical UIGradient within one hue, a thick dark UIStroke (ApplyStrokeMode Border), UICorner 8-12, a press tween, a click sound.',
    applies: (f) => /\.(lua|luau)$/i.test(f),
    find: (t) => (/Instance\.new\(\s*["']TextButton["']/.test(t) && !/UIStroke|UICorner|UIGradient/.test(t) ? lineHits(t, /Instance\.new\(\s*["']TextButton["']/, 2) : []),
  },
  {
    id: 'roblox-grey', area: 'roblox', weight: 2, title: 'Default grey parts and UI',
    marks: 'Color3.fromRGB(163, 162, 165), BrickColor "Medium stone grey", or the default grey button colour set in code.',
    why: 'The default grey says nobody chose a colour. A world or GUI full of it looks like an empty baseplate.',
    instead: 'Colours from the game\'s palette (Gesso roblox recolor), real materials, and Creator Store models for scenery.',
    applies: (f) => /\.(lua|luau)$/i.test(f),
    find: (t) => lineHits(t, /fromRGB\(\s*163\s*,\s*162\s*,\s*165\s*\)|Medium stone grey|fromRGB\(\s*239\s*,\s*239\s*,\s*239\s*\)/, 3),
  },
  {
    id: 'roblox-neon', area: 'roblox', weight: 1, title: 'Neon material everywhere',
    marks: 'Enum.Material.Neon on many parts.',
    why: 'Neon on everything is the Roblox version of the AI glow.',
    instead: 'Neon only for real light sources (a lamp, a portal), lit by the Lighting preset.',
    applies: (f) => /\.(lua|luau)$/i.test(f),
    find: (t) => (count(t, /Material\.Neon/g) >= 4 ? lineHits(t, /Material\.Neon/, 3) : []),
  },
  {
    id: 'blurry-pixels', area: 'game', weight: 3, project: true, title: 'Blurry scaled pixel art',
    marks: 'Sprites drawn to a scaled canvas without turning off smoothing.',
    why: 'Smeared pixel art reads as an asset dropped in by a tool that never looked at it.',
    instead: '`ctx.imageSmoothingEnabled = false` and `image-rendering: pixelated` on the canvas, integer scale only.',
    // project-level: decided in scan.mjs from all files together
  },
];

export const RULE_BY_ID = Object.fromEntries(RULES.map((r) => [r.id, r]));

// Blank out comments (keeping line numbers) so notes in code never count as tells.
function stripComments(text, file) {
  const blank = (m) => m.replace(/[^\n]/g, ' ');
  if (isStyle(file) || isScript(file)) text = text.replace(/\/\*[\s\S]*?\*\//g, blank);
  if (isScript(file) && !/\.(lua|luau)$/i.test(file)) text = text.replace(/(^|[^:"'`\\])\/\/[^\n]*/g, (m, p) => p + blank(m.slice(p.length)));
  if (/\.(lua|luau)$/i.test(file)) text = text.replace(/--[^\n]*/g, blank);
  if (/\.gd$/i.test(file)) text = text.replace(/#[^\n]*/g, blank);
  if (isMarkup(file)) text = text.replace(/<!--[\s\S]*?-->/g, blank);
  return text;
}

// Scan one file's text. Returns [{rule, hits}]
export function scanText(text, file = 'index.html', opts = {}) {
  const ignore = new Set(opts.ignore || []);
  const off = [...text.matchAll(/tells-disable\s+([\w-]+(?:[ ,]+[\w-]+)*)/g)].flatMap((m) => m[1].split(/[ ,]+/));
  off.forEach((id) => ignore.add(id));
  if (/tells-disable-file/.test(text)) return [];
  const quiet = new Set(text.split('\n').flatMap((l, i) => (/tells-ignore/.test(l) ? [i + 1] : [])));
  const body = stripComments(text, file);
  const out = [];
  for (const r of RULES) {
    if (!r.find || ignore.has(r.id) || !r.applies(file)) continue;
    const hits = r.find(body).filter((h) => !quiet.has(h.line));
    if (hits.length) out.push({ rule: r, hits });
  }
  return out;
}

export const scoreOf = (findings) => findings.reduce((s, f) => s + f.rule.weight, 0);
export function verdict(score) {
  if (score === 0) return 'no tells found';
  if (score <= 3) return 'a few tells';
  if (score <= 8) return 'reads partly machine-made';
  return 'reads machine-made';
}
export { EMOJI };
