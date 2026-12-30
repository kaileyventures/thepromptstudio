// ui/preview.js - live preview frame: wall 64%, floor 36%, dummy jar
// with brand label, badges and scene caption, same read as the Space.

import { state } from '../core/state.js';
import { esc } from './dom.js';
import { thumbStyle } from './thumb.js';
import { backgrounds } from '../data/scene.js';

const KNOWN_TONES = {
  'Plain studio backdrop': ['#f4f1ec', '#ddd3c4'],
  'Golden Temple sarovar edge': ['#f3e2b3', '#d9b45c'],
  'White marble courtyard': ['#f7f4ee', '#e2d9c8'],
  'Night market string lights': ['#2c3550', '#55628c'],
  'Festive silk drape': ['#5b1f2e', '#9c4258'],
};

export function renderPreview(el) {
  const flat = state.angle === 'Top-down flat lay';
  const tone = thumbStyle(state.background).replace('background:', '');
  const [wall, floor] = KNOWN_TONES[state.background]
    || tone.match(/#[0-9a-f]{6}/gi)
    || ['#eef1f4', '#d7dee6'];

  const bg = backgrounds.find((b) => b.name === state.background);
  el.innerHTML = `
    ${bg && bg.img ? `<img class="pv-bg" src="${bg.img}" alt="" onerror="this.remove()">` : ''}
    <div class="pv-wall ${bg && bg.img ? 'pv-wall-photo' : ''}" style="background:linear-gradient(180deg,${wall},${wall}dd)"></div>
    <div class="pv-floor ${bg && bg.img ? 'pv-wall-photo' : ''}" style="background:${floor}"></div>
    ${state.photoUrl
      ? `<img class="pv-photo" src="${state.photoUrl}" alt="Product reference">`
      : `<div class="pv-jar ${flat ? 'pv-flat' : ''}"><span class="pv-lid"></span>
           <span class="pv-label">${esc(state.product || 'Your product')}</span>
           <span class="pv-sub">The Disposable Depot</span></div>`}
    <span class="pv-badge">Preview</span>
    <span class="pv-size">${esc(state.size.split(' ').slice(0, 2).join(' '))}</span>
    <div class="pv-caption"><b>${esc(state.background)}</b>
      <span>${esc(state.surface)} - ${esc(state.lighting)} - ${esc(state.angle)}</span></div>`;
}
