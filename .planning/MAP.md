# Codebase Map
```mermaid
flowchart TD
    index[index.html] --> main[js/main.js wiring]
    main --> core[js/core logic]
    main --> ui[js/ui screen]
    core --> data[js/data lists]
    ui --> core
    core --> state[state.js]
    core --> festival[festival.js]
    core --> autopick[autopick.js]
    core --> prompt[prompt.js + caption.js]
    core --> store[library-store.js]
    ui --> picker[photo-picker.js]
    ui --> preview[preview.js]
    ui --> controls[controls.js]
    ui --> libview[library-view.js]
```
| Layer | Job |
|---|---|
| js/data/ | option lists only: designs, scene, camera, product, props, festivals, formats |
| js/core/ | logic, no DOM: state, festival, autopick, prompt, caption, library-store |
| js/ui/ | screen pieces: dom, thumb, photo-picker, controls, preview, library-view |
| js/main.js | entry point, wiring only |
| css/ | tokens, layout, controls, picker, preview |
