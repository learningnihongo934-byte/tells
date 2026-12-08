---
name: tells
description: Rules for making websites, app UI, game UI, copy and pixel art that do not look AI-made. Use before designing or restyling any page, screen, landing page, game menu or HUD, before writing marketing or UI copy, and before drawing pixel art.
---

# Tells: make it look like someone made it

Work reads as AI-made when nobody made a choice: every value is the default, every effect is added "for polish", and the copy could describe any product. Tells fixes this in four steps. Do all four.

**Removing tells is only half the job.** Strip the glow and gradient and put nothing in their place, and you get a bare wireframe that looks worse than the AI version. Every effect you remove has to be replaced with craft from the direction. A page that passes the scanner but looks empty or unfinished has failed.

## 1. Choose a direction before writing any code

Call `tells_brief` with what you are building (or run `tells brief "..."`). It returns concrete directions: a real-world reference to study, a palette with jobs for each colour, type, detail moves, layout, copy voice and what to avoid. Pick one and write it down in a comment or the README in two lines. Then:

- **Carry it through every surface**: loading screen, empty states, errors, 404, end screens, favicon, the share card. A direction that stops at the hero is a costume.
- **References beat taste.** If the user gives screenshots or names a game or app, match that. For tools in an established genre, copy the genre leader's layout first (Playnite for launchers, Lightroom for photo tools, the top Roblox sims for Roblox UI), then refine. Players and users read genre-standard UI as finished, and "tasteful" UI that ignores the genre as unfinished.
- **When unsure, be quiet**: the `plain-document` direction. System type, sentence case, hairline borders, one accent colour, no background effects. Piling on effects reads as AI even with a concept.
- **Neon is allowed when asked**, but tie it to a real reference (night-street tube signs, an oscilloscope) rather than glass and glow.

## 2. Hard rules (the scanner checks these)

Look
- No indigo/violet/pink/cyan gradients, no gradient text, no frosted glass, no coloured glows, no blurred colour blobs.
- No emoji as icons, bullets, buttons or game sprites. Use SVG icons in one stroke weight, sprites from the game's own sheet, or words.
- Choose the font. Inter, Poppins, Space Grotesk, Manrope and friends only when the direction calls for them.
- Choose the accent. Framework defaults (Tailwind indigo-600) mean nobody chose.
- One corner radius, picked on purpose. Print and signage: 0. Tools: 2-4px.
- No navy-black `#0f172a` void with neon on top. Dark only when the reference is dark.

Layout
- No announcement pill above the headline, no "Get Started" + "Learn More" pair, no three identical icon/title/blurb cards, no fake logo wall.
- Show the actual product: a real screenshot, a real game frame, the real sprite, a real example output.
- Hover effects only on clickable things, and plain. Animate state changes, not idle decoration.

Copy
- Use the product's own nouns and numbers. "Guess the anime from 4 seconds of its opening" beats "Unleash your anime knowledge".
- Banned: unleash, supercharge, elevate, seamless, effortless, revolutionize, next-gen, cutting-edge, game-changer, all-in-one, empower, unlock, harness, delve, tapestry, embark, realm, streamline, robust, leverage, "to the next level", "look no further", "it's not just X, it's Y", "Fast. Simple. Powerful.".
- No invented social proof (user counts, testimonials, star rows, "Trusted by"). A small project says so honestly.
- Few em dashes, few exclamation marks, sentence case for headings, buttons that say what happens ("Download for Mac").

HTML games (canvas, DOM, Phaser, three.js)
- Pixel art: `imageSmoothingEnabled = false`, `image-rendering: pixelated`, integer scaling, one pixel grid shared by sprites, UI and fonts.
- No emoji sprites, no `fillStyle = "red"` programmer colours, no Arial on the canvas, no `alert()` for game over, no CSS gradients or glass on pixel UI.
- Game UI follows the genre (SNES windows for an RPG, arcade marquee type for an arcade game), drawn in the game's palette and on its grid.
- 3D: use Gesso's look stack (gesso_three) when installed; never ship default grey MeshStandardMaterial under one ambient light.

Roblox
- Match the genre leaders, not "tasteful" UI: FredokaOne or GothamBlack with a 2-3px dark UIStroke; buttons with a vertical UIGradient within one hue, a thick dark border stroke and UICorner 8-12; rarity colours players expect (Common grey, Uncommon green, Rare blue, Epic purple, Legendary gold, Mythic red).
- Icons and pets as ImageLabels from real assets, never emoji in Text.
- Scale-based sizing with UIAspectRatioConstraint so it works on phones; UIPadding everywhere; a pop tween (Back easing) and a click sound on every button.
- No default grey parts, no SourceSans, no Neon on everything. The world comes from Creator Store models and a Gesso Roblox lighting look, with the player's character visible behind the UI.

## 3. Craft: what makes it look finished

The generated look is polished in a generic way. Beat it with polish that is specific:
- **A signature piece, drawn with care.** Every direction names one (a split-flap departures board, a receipt on a desk with a torn edge and a rubber stamp, a station clock, a rack-unit front panel). Build it in detail: real proportions, real materials, real shadows. This is what the eye lands on, so spend the most time here.
- **Show the product in detail.** Draw a realistic mockup of the real UI (app window or phone) with believable data: accounts, dates, amounts, names, a small chart. Dense, specific mockups are the single biggest difference between a real product site and a generated one.
- **Design at real size.** Lay out at 1280px wide on a grid, with a type scale that has real contrast: a 56-96px headline with tight leading and negative tracking, a 17-21px lead, 11-14px labels. Wireframes come from timid sizes.
- **Fill the space with content, not effects.** If a region looks empty, put product, real numbers or the signature piece there. Never fill it with blobs, glow or a feature-card grid.
- **Real materials and light.** Paper has a torn edge and a soft shadow, a phone has a bezel, a board has tiles with a split line. Layered neutral shadows that fall in one direction are good; coloured glows are not.
- **Games: juice and screens.** Hit flash, small screen shake, particles in the palette, squash and stretch, a hit-stop frame, sounds. Design the title, pause and game-over screens in the same style; they are seen more than any landing page.
- **Finish every edge.** Nav, footer, focus states, hover states, mobile layout, favicon. Check spacing on an 8px scale and align everything to the grid.

## 4. Check, then fix

- After writing UI, copy or art: `tells_scan` on the project. Fix every finding, rescan until it says "no tells found" or each remaining finding is something the user asked for (then add `tells-ignore` on that line with a short reason, or a rule id to `tells.json` "ignore").
- The plugin's write hook flags tells right after you save a file. Treat that like a failing test: fix it before moving on.
- Pixel art PNGs: `tells_pixel`. It catches off-grid mixed pixel sizes, pixels that are not flat, too many or near-duplicate colours, soft alpha edges and speckle. Fix by redrawing at true resolution with a small palette; Gesso's gesso_fix and Pixeter help.
- Then screenshot it at 1280px and 390px and judge it honestly against a professional site in the same genre. Ask: would someone pay for this? Does it look finished or like a wireframe? Could it belong to a different product if you swapped the name? If it looks bare, go back to step 3. Never stop at "the scanner is clean".

## Pixel art that does not look generated

- Draw at the real resolution (16, 24, 32, 48px). Never downscale a painting or a generated image and call it pixel art.
- Palette first: 8-24 colours for a whole game, ramps of 3-5 steps per material, every step clearly different.
- Hard edges, no partial alpha, no lone noise pixels, no dithering unless it is a deliberate gradient on a large surface.
- Light from one direction across all sprites; shade forms, not edges (no pillow shading). Gesso enforces the details.
- Consistent outline rule and consistent pixel density: a 32px hero next to 16px enemies scaled 2x is a tell.
