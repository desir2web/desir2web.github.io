# nikipelov.com

Static personal website. Plain HTML, CSS, JavaScript and SVG; no build or runtime dependencies.

## Raster image optimization

Active illustrations, screenshots and spray masks are WebP. The portrait is
`assets/portrait-v6.webp`; artwork has not been traced to SVG. Content images use
`srcset` and `sizes` with smaller WebP variants, retaining full-resolution files
for dense displays. Main artwork and screenshots use quality 90; hover echoes
use quality 55 and smaller dimensions. Spray masks retain alpha in a smaller
lossless WebP with quantized opacity; their color still comes from CSS.

Homepage and VocaWord hover artwork is only created for a fine pointer with hover
support. Section accent colors remain available on touch screens. Connecting a
mouse later enables the decorations without duplicating them.

The optional `scripts/optimize_raster.py` requires Pillow. Local original images,
original HTML/JS, compression results and browser comparisons are saved under
`tmp/raster-optimization/` (ignored by Git and excluded from deployment). Reruns
read those saved originals; the script rewrites image markup from the saved HTML,
so preserve any subsequent content edits before running it again. Older artwork
notes below describe the design history.

## Local preview

Run `python3 -m http.server 8000` from this folder, then open http://localhost:8000. Root-relative links assume the site is hosted at the domain root.

## GitHub Pages

Repository: https://github.com/desir2web/desir2web.github.io

The default branch is `main`. GitHub Pages uses **GitHub Actions** and
`.github/workflows/pages.yml` publishes the public files on every push to `main`.
The custom domain is `nikipelov.com` (also recorded in `CNAME`).

To publish future changes from this checkout:

```sh
git status --short
git add <changed-files>
git commit -m "Describe the site update"
git push origin main
```

Check the deployment in the repository's Actions tab. GitHub authentication is
handled by GitHub CLI and the system credential store; never commit tokens.
You can ask Codex to make changes and publish them from this project.

DNS at the domain provider:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | desir2web.github.io |

Replace conflicting web-hosting records for `@` and `www`; preserve mail (MX,
SPF, DKIM, DMARC) records. Remove old apex AAAA records unless they use GitHub
Pages IPv6 addresses. Enable Enforce HTTPS in Pages settings once GitHub has
issued the domain certificate.

## Structure and editing

- `index.html`: homepage, with Russian content as the no-JavaScript fallback.
- `vocaword/index.html`: VocaWord feature page with bilingual copy and labelled screenshot placeholders.
- `assets/styles.css`: shared layout, components, responsive rules and light/dark design tokens.
- `assets/app.js`: English translations, shared project copy, language and theme controls. Preferences are stored locally in the browser.
- `assets/*-metal.webp`, `assets/skull-engine.webp`, `assets/serpent-exhaust.webp`, `assets/wing-wheel.webp`, `assets/gauntlet.webp`: generated illustrations with transparency; source prompts are in `assets/ILLUSTRATIONS.md`.
- The initial `design-machine.svg` is retained as an unused previous illustration.

For a new project, create `project-slug/index.html` based on VocaWord, retain the shared header/footer and asset links, add its translation keys to `app.js`, and add the folder to the workflow's public-file copy step. Link it from the homepage. Do not duplicate shared CSS.

## Visual system

1440px outer maximum width with responsive gutters. Arial/Helvetica system fonts support both Latin and Cyrillic without external requests. Oversized, tightly spaced headings, a quarter/three-quarter section grid, square components, thin rules, and one action accent. Theme tokens are declared at the start of the stylesheet. The #FF3572 accent marks primary actions . The opaque fixed navigation stays visible while scrolling. Body copy starts at 16px; compact metadata is smaller.

Section content and illustrations have scroll parallax (content: up to 36px, artwork: up to 110px on desktop and 58px on mobile), with independently moving artwork. Section illustrations are anchored at the bottom and clipped by the lower divider; the fixed header divider aligns with the content gutters. Numeric metrics count up once when entering the viewport; language switches preserve completed counters. OS reduced-motion preferences disable parallax, counting. Dates remain dates.

The homepage is an editorial adaptation of the supplied CV. VocaWord presents the supplied app features without an App Store availability claim. Update employment dates and project content as needed.

The active simplified ink artwork uses the `*-v3.webp` files; edit prompts are in `assets/ILLUSTRATIONS-V3.md`. Older artwork is retained as source history.


## Current motion and texture rules

The portrait uses `portrait-v5.webp`, with scale-compensated fine linework and dots. The expertise section uses its own `expertise-v5.webp`; generation prompts are in `assets/ILLUSTRATIONS-V4.md`.

Section artwork begins 80px below the main section heading. On desktop/tablet it stays at its original document position until it reaches a line 80px below the fixed header, then follows scrolling until its lower 20% (capped at 100px) reaches the section clipping boundary. Scrolling backwards reverses the motion. Geometry is recalculated after image loads, language changes, resizing and expanding content. On phones, artwork occupies its own row after the heading, with at most 48px of travel to protect the text.

Counters wait at zero until their own logical block enters the viewport. The fact row runs in sync; subsequent notes and paragraphs have independent triggers. Completed blocks retain final values through language switches. Reduced motion shows final values and disables motion.

Secondary rules use dotted borders. Project card greys are made with a small repeated monochrome dot pattern rather than a solid grey fill. Secondary text keeps a solid readable color.


## Clean artwork revision

Active illustrations use `*-v5.webp`: black-and-white artwork with a modest increase in structural detail and no paint drips, splashes or pink stains. The generated SVG drip overlay has also been removed. Prompts and source filenames are recorded in `assets/ILLUSTRATIONS-V5.md`.

The hero artwork is 20% larger than the preceding version, and the hero's text row starts 20px closer to the name. Desktop section heights were trimmed by 50px for About and Projects, and 170px for Approach and skills, including minimum-height spacing. Narrow layouts keep a safe 24px bottom padding.


## Section hover state

Desktop pointer hover fades a section's detailed background echo and its unique aerosol trace in/out over 0.3s ease-in-out. Colors: hero #FF3572; about #00ED69; experience #FF8A28; projects #7B63FF; expertise #00CFEA; contact #FFE447. Spray PNG generations are encoded as transparent WebP and used as CSS alpha masks, so the palette is exact and the texture has no white halos. Decoration ignores pointer input and is hidden from assistive technology. Hover effects are disabled on touch/coarse-pointer devices; reduced-motion preferences remove the transition. Background echo images load lazily.

Desktop section art begins 80px below the short section label; mobile keeps 80px below the main heading to avoid overlapping text. The raised contact composition is preserved. The hero is now 20px above the preceding version. Asset prompts are in assets/HOVER-ARTWORK.md.

## VocaWord screenshots

Replace each `.voca-shot .shot-stage` with an image, retaining the figure and caption. The page includes six slots: Home Screen hero, multiple dictionaries and Lock Screen widgets, dictionary and word card, practice before/after revealing a translation, import and resulting dictionary, Apple Watch Smart Stack. Use matching aspect ratios within each pair. Captions currently describe the requested assets; update them to visitor-facing captions when inserting the screenshots. No App Store URL has been supplied, so the primary action links to the features.

## Simple Tuner and Metronome

`simple-tuner/index.html` uses the shared VocaWord layout with Russian and English copy based on the SimpleTuner project. The App Store link is https://apps.apple.com/app/id6846722420. Screenshots currently reuse VocaWord assets and should be replaced later. Its separate privacy policy is at `/simple-tuner/privacy/`, dated December 13, 2026; the supplied VocaWord policy text is retained with the app name replaced.

Simple Tuner hover decorations use three circular grainy audio textures: balanced, sparse and dense (`assets/waves/circular-{name}-{600,1200}.webp`). CSS image-set selects 1x/2x density. Textures cycle across the seven sections with distinct rotations and one unique CSS accent per section. Each section has one large centered decoration at its top edge, with the upper half clipped. Transparent masks use lossless WebP with 16 alpha levels. Fine-pointer hover and reduced-motion behavior are preserved. Earlier graphic experiments are no longer referenced.

The first three Simple Tuner sections use circular waveforms. Subsequent sections use horizontal grainy waveforms (`horizontal-{swell,bursts,rhythm}-{600,1200}.webp`) fading from silence into signal and back into silence. Horizontal forms stay level and fully within the section; the final reuse is mirrored.

Simple Tuner now alternates circular and horizontal waveforms, starting with the unchanged balanced circle in the hero. Both forms are centered on each section’s top edge with their upper halves clipped. The three horizontal textures appear once each; the final circle reuses the balanced texture with a different rotation.

Simple Tuner screenshots are shown only in the hero; feature sections contain text and waveform decorations without screenshot galleries. The hero still temporarily uses VocaWord screenshots.

## Simple Tuner hero screenshots

The hero uses actual Simple Tuner screenshots in `assets/screenshots/simple-tuner/`. iPhone Main and Settings switch between light and dark with the site theme. Apple Watch uses the supplied dark interface in both themes. Two overlapping watches sit left of the overlapping phones. All four layers have individual parallax speeds; reduced motion disables movement. Phone WebP variants are 320/640/887 pixels wide; Watch variants are 264/526. Quality 90, original transparent alpha retained, responsive srcset/sizes; source PNGs remain untouched. Optimization report: `tmp/tuner-screenshot-optimization.json` (not deployed).

On desktop (over 1000px), the Simple Tuner hero gives the device composition 62.5% of the available grid space, making all devices about 25% larger. The note below the download badge shares VocaWord’s free-use and optional-support copy in both languages.
