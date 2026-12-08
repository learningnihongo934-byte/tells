# Tells

A Claude Code plugin that keeps the websites, app UI, game UI, copy and pixel art Claude makes from looking AI-made.

Work reads as machine-made when nobody chose anything: the indigo-to-pink gradient, the glass cards, the sparkle emoji, Inter, "Unleash your productivity", the three feature cards, the pixel art with a thousand colours. Tells makes Claude choose.

- **Directions.** Before designing, `tells_brief` picks a concrete real-world reference for what you are building (railway timetable, field guide, thermal receipt, 1970s technical manual, SNES menu, Roblox simulator standard and 15 more), each with a palette, type, detail moves, layout and copy voice.
- **Scanner.** 31 checks for web, copy, HTML-game and Roblox (Luau) tells (neon gradients, gradient text, glass, glows, blobs, emoji icons and sprites, default fonts, framework-default accents, stock hero layouts, generator vocabulary, invented social proof, blurry scaled pixel art and more), each with why it gives the game away and what to do instead.
- **Pixel-art checks.** Reads PNGs and finds off-grid mixed pixel sizes, pixels that are not flat, too many or near-duplicate colours, soft alpha edges and speckle.
- **Write hook.** After Claude writes or edits a file, the hook reports any tells in it so they get fixed straight away.
- **Skill.** The rules, loaded whenever Claude designs a page, screen, menu or sprite.

Site and live scanner: https://tells.rennko.tech

## Install

Needs Claude Code and Node 18+.

```bash
git clone https://github.com/learningnihongo934-byte/tells ~/tells
cd ~/tells && ./build.sh install
```

## Use

- `/tells` scans the project and fixes what it finds. `/tells brief a daily trivia game` picks a direction.
- Tools: `tells_brief`, `tells_scan`, `tells_pixel`, `tells_directions`, `tells_rules`.
- Terminal: `tells scan [path] [--strict] [--json]`, `tells pixel sprite.png`, `tells brief "..."`, `tells rules`. `--strict` exits 1 when a project reads machine-made, for build scripts.
- Silence a line with a `tells-ignore` comment, a rule in one file with `tells-disable <rule-id>`, or project-wide with `tells.json`: `{"ignore": ["em-dash"], "ignorePaths": ["vendor/"], "hook": true}`.

For shading, lighting and 3D looks in game art, pair it with [Gesso](https://gesso.rennko.tech).

## Build

`./build.sh` validates the plugin, runs the tests and copies the shared rules into `site/lib`. `./build.sh deploy` publishes the site to Cloudflare Workers.

MIT licence.

Made by **Virat Reddy Kaukuntla** ([@learningnihongo934-byte](https://github.com/learningnihongo934-byte))
