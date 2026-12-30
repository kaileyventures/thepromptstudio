# Codebase Map
```mermaid
flowchart TD
    index[index.html] --> app[js/app.js wiring]
    app --> state[js/state.js]
    app --> pickers[js/pickers.js]
    app --> preview[js/preview.js]
    app --> library[js/library.js]
    state --> autopick[js/autopick.js]
    autopick --> festival[js/festival.js]
    festival --> fdata[js/data/festivals.js]
    pickers --> catalog[js/data/catalog.js]
    pickers --> formats[js/data/formats.js]
    app --> prompt[js/prompt.js]
    prompt --> caption[Caption builder]
```
| Module | Job |
|---|---|
| js/data/catalog.js | looks, backgrounds, surfaces, lenses |
| js/data/festivals.js | 23 festival presets |
| js/data/formats.js | 11 shot formats |
| js/state.js | settings, defaults, locks |
| js/festival.js | scoping rules |
| js/autopick.js | draws, shuffle deck |
| js/prompt.js | prompt, caption, negative |
| js/preview.js | live preview frame |
| js/pickers.js | photo-card pickers |
| js/library.js | localStorage library |
| js/app.js | wiring only |
