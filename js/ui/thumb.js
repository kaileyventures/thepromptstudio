// ui/thumb.js - deterministic CSS scene thumbnail per option name.
// Wall and floor tones come from the name, so every card reads as a
// scene, not a text row. Real photos can drop in later per option.

const PALETTES = [
  ['#f3e2b3', '#d9b45c'], ['#dfeccf', '#9fbf7e'], ['#f6dfe8', '#d9a7bd'],
  ['#d7e6f5', '#93b4d4'], ['#f5ddc8', '#d29a6b'], ['#e6ddf2', '#a78fc4'],
  ['#fdeec9', '#e8b34b'], ['#d9efe9', '#7fb8a6'], ['#f2d7d5', '#c47b74'],
  ['#e8e2d5', '#b3a284'], ['#2c3550', '#55628c'], ['#5b1f2e', '#9c4258'],
];

function hash(text) {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

export function thumbStyle(name) {
  const [wall, floor] = PALETTES[hash(name) % PALETTES.length];
  return `background:linear-gradient(180deg,${wall} 0 64%,${floor} 64% 100%)`;
}

// Real photo over the CSS scene. If the photo fails to load it removes
// itself and the CSS scene underneath stays visible.
export function photoImg(url, label) {
  if (!url) return '';
  return `<img class="opt-photo" src="${url}" alt="${label}" onerror="this.remove()">`;
}
