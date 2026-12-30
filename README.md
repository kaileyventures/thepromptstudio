![Prompt Studio](assets/banner.svg)

# Prompt Studio

Product photo prompts for The Disposable Depot, built as a plain web page.
No framework, no build step. Live preview sits at the top. Open it, pick a scene, copy the prompt.

Vanilla HTML, CSS and JavaScript. The whole thing is about 84 KB plus stock photo thumbnails.

Live: https://thepromptstudio.pages.dev/

## What it does

- **01 Your product** - name, photo, your idea, shot type, pack shot,
  serving state, and 11 shot formats (bulk lot, catalogue sheet,
  multi-angle, in-hand, occasion, godown, size comparison, dhaba,
  eco story, water hero)
- **02 Design** - 20 designs, 16 looks, 40 backgrounds and 24 surfaces,
  each with its own matching photo card (100 unique photos, no repeats),
  23 festival presets, lighting, angle, lens, aperture, ISO, colour,
  composition, shadow and image size. The live preview uses the chosen
  background photo. If a photo fails to load, a CSS scene shows instead.
- **03 Finish** - category, brand-strip safe space, human touch,
  props, keep-out list and negative prompt
- **Library** - saved prompts in the browser, favourite, reuse, delete

Auto-pick suggests a full scene. Shuffle deals a fresh combination
without repeating designs. Editing one field locks only that field.

Festival presets are strict. A Sikh festival gets gurdwara scenes and
langar props, never diya or dhoop. Hindu ritual props stay on Hindu
festivals. Holi is bold gulal, Lohri is a bonfire. Food in serving
shots is vegetarian Indian only.

The caption builder writes the shop format with exactly 5 hashtags,
including #B2B and #Jalandhar.

Generate preview calls `/generate`, a Pages Function backed by the
`studio-ai` Worker handler (`worker/handler.js`) with a Workers AI
binding (`@cf/black-forest-labs/flux-1-schnell`, free tier) and a PIN
secret. The PIN is asked once and kept in localStorage on that device.
No API key sits in the page.

## Run it

Any static server works, ES modules need http:

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Structure

```text
prompt-studio/
├── index.html              page shell, preview on top, three steps + library
├── css/
│   ├── tokens.css          colours, spacing, type, base rules
│   ├── layout.css          page column, header, sections, cards
│   ├── controls.css        buttons, chips, upload, output, library
│   ├── picker.css          photo picker, option cards, scene thumbs
│   └── preview.css         live preview frame and dummy jar
├── js/
│   ├── main.js             entry point, wiring only
│   ├── core/               logic, no DOM
│   │   ├── state.js        settings, defaults, field locks
│   │   ├── festival.js     festival presets and scoping rules
│   │   ├── autopick.js     scene draws, shuffle, no-repeat deck
│   │   ├── prompt.js       prompt and negative prompt
│   │   ├── caption.js      fixed caption, 5 hashtags
│   │   └── library-store.js saved prompts in localStorage
│   ├── data/               option lists only
│   │   ├── designs.js      designs and looks
│   │   ├── scene.js        background, surface, lighting, colour
│   │   ├── camera.js       angle, lens, aperture, ISO, size
│   │   ├── product.js      shot type, pack, serving, ideas
│   │   ├── props.js        props and keep-out lists
│   │   ├── festivals.js    23 festival presets
│   │   └── formats.js      11 shot formats
│   └── ui/                 screen pieces
│       ├── dom.js          shared DOM helpers
│       ├── thumb.js        CSS scene thumbnails
│       ├── photo-picker.js photo-card picker with search
│       ├── controls.js     chips, toggles, selects
│       ├── preview.js      live preview frame
│       └── library-view.js saved prompt list
├── worker/               studio-ai handler + wrangler config
├── functions/generate.js Pages Function, same handler
├── .planning/              GSD project docs and codebase map
├── ROADMAP.md
└── CHANGELOG.md
```

One module, one job. `data/` holds lists, `core/` holds rules with no
DOM, `ui/` holds screen pieces, `main.js` only wires them together.

## How a prompt is built

```mermaid
flowchart TD
    A[Your product<br/>name, photo, idea] --> D[Settings state]
    B[Design pickers<br/>look, background, surface] --> D
    C[Festival preset<br/>strict scoping] --> D
    D --> E[Auto-pick and shuffle<br/>no-repeat deck]
    E --> F[Prompt builder]
    F --> G[Copy prompt]
    F --> H[Caption builder<br/>5 hashtags]
    D --> I[Live preview]
    F --> J[Save to library]
```

## Notes

- Default scene: Catalogue Hero, Clean White Studio, 4:5 at
  2160x2700, 50mm, f/8, ISO 100, auto-pick on
- Reel cover safe zones and a bottom 12% brand strip are built in
- Library lives in localStorage, so it is per device

---

<p align="center">Developed by <a href="https://yallahhabibi.is-a.dev">Yallah Habibi</a></p>
