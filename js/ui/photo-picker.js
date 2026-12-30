// ui/photo-picker.js - Space picker pattern: label + Suggested badge,
// thumbnail button, expanding panel with count, search, 2-column cards.

import { state, set } from '../core/state.js';
import { esc, normalise } from './dom.js';
import { thumbStyle, photoImg } from './thumb.js';

export function photoPicker(el, field, options, onChange, tag = '') {
  const opts = options.map(normalise);
  const current = opts.find((o) => o.value === state[field]) || opts[0];
  const suggested = !state.locked.has(field);

  el.innerHTML = `
    <div class="picker-label">${esc(el.dataset.label || field)}
      ${suggested ? '<span class="badge">Suggested</span>' : ''}</div>
    <button type="button" class="picker-btn" aria-expanded="false">
      <span class="picker-thumb"><span class="scene" style="${thumbStyle(current.label)}"></span>${photoImg(current.img, current.label)}</span>
      <span class="picker-main"><b>${esc(current.label)}</b><span>${esc(current.detail || tag)}</span></span>
      <span class="chev">&#8964;</span>
    </button>
    <div class="picker-panel" hidden>
      <div class="picker-tools"><span class="count">${opts.length} options</span>
      <input type="text" placeholder="Search" aria-label="Search options"></div>
      <div class="picker-grid"></div>
    </div>`;

  const button = el.querySelector('.picker-btn');
  const panel = el.querySelector('.picker-panel');
  const grid = el.querySelector('.picker-grid');
  const search = el.querySelector('input');

  function draw(query) {
    grid.innerHTML = '';
    for (const option of opts.filter((o) => o.label.toLowerCase().includes(query))) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'opt-card' + (option.value === state[field] ? ' on' : '');
      card.innerHTML = `
        <div class="opt-img"><span class="scene" style="${thumbStyle(option.label)}"></span>${photoImg(option.img, option.label)}
          ${tag ? `<span class="opt-tag">${esc(tag)}</span>` : ''}
          <span class="opt-check">&#10003;</span></div>
        <div class="opt-name">${esc(option.label)}</div>
        ${option.detail ? `<div class="opt-detail">${esc(option.detail)}</div>` : ''}`;
      card.onclick = () => { set(field, option.value); onChange(); };
      grid.append(card);
    }
    if (!grid.children.length) grid.innerHTML = '<p class="note">No match.</p>';
  }

  draw('');
  button.onclick = () => {
    panel.hidden = !panel.hidden;
    button.setAttribute('aria-expanded', String(!panel.hidden));
  };
  search.oninput = () => draw(search.value.trim().toLowerCase());
}
