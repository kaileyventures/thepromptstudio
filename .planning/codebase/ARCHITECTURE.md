# Architecture
Single page, three steps + Library. State in js/state.js, data in js/data/,
rules in festival/autopick/prompt, UI in pickers/preview, wiring in app.js.
```mermaid
flowchart LR
  data[js/data] --> logic[festival autopick prompt]
  logic --> state[state]
  state --> ui[pickers preview library]
  ui --> app[app wiring]
```
