import { state, set } from './state.js';
import * as c from './data/catalog.js';
import { formats } from './data/formats.js';
import { festivals } from './data/festivals.js';
import { chipGroup, toggleGroup, selectField, photoPicker } from './pickers.js';
import { buildPrompt, buildNegative, buildCaption } from './prompt.js';
import { applyFestival } from './festival.js';
import { autoPick, shuffle } from './autopick.js';
import { renderPreview } from './preview.js';
import * as lib from './library.js';

const $ = id => document.getElementById(id);

function render() {
  chipGroup($('idea'), 'idea', c.ideas, render);
  selectField($('shotType'), 'shotType', c.shotTypes, render);
  selectField($('pack'), 'pack', c.packOptions, render);
  chipGroup($('serving'), 'serving', c.servingOptions, render);
  chipGroup($('format'), 'format', formats, render);
  photoPicker($('design'), 'design', c.designs, render, 'Design');
  photoPicker($('look'), 'look', c.looks, render, 'Look');
  photoPicker($('background'), 'background', c.backgrounds.map(b=>b.name), render, 'Background');
  photoPicker($('surface'), 'surface', c.surfaces.map(x=>x.name), render, 'Surface');
  photoPicker($('lighting'), 'lighting', c.lighting, render, 'Light');
  photoPicker($('angle'), 'angle', c.angles, render, 'Angle');
  photoPicker($('lens'), 'lens', c.lenses, render, 'Lens');
  selectField($('aperture'), 'aperture', c.apertures, render);
  selectField($('iso'), 'iso', c.isos, render);
  photoPicker($('colour'), 'colour', c.colours, render, 'Colour');
  photoPicker($('composition'), 'composition', c.compositions, render, 'Frame');
  photoPicker($('shadow'), 'shadow', c.shadows, render, 'Shadow');
  photoPicker($('size'), 'size', c.sizes, render, 'Size');
  toggleGroup($('props'), 'props', c.propsList, render);
  toggleGroup($('keepOut'), 'keepOut', c.keepOutList, render);
  renderPreview($('preview'));
  $('promptOut').textContent = buildPrompt();
  $('negativeOut').textContent = buildNegative();
  $('captionOut').textContent = buildCaption();
  renderLibrary();
}
function renderLibrary() {
  const rows = lib.load();
  $('libraryList').innerHTML = rows.length ? '' : '<p class="note">Nothing saved yet.</p>';
  for (const r of rows) {
    const div = document.createElement('div');
    div.className = 'lib-item';
    div.innerHTML = `<strong></strong><p></p>`;
    div.querySelector('strong').textContent =
      (r.favourite ? '★ ' : '') + (r.product || 'Untitled');
    div.querySelector('p').textContent = r.prompt;
    const row = document.createElement('div'); row.className = 'row';
    const mk = (label, fn) => {
      const b = document.createElement('button');
      b.className = 'btn btn-plain'; b.type = 'button'; b.textContent = label;
      b.onclick = fn; row.append(b);
    };
    mk('Reuse', () => { Object.assign(state, r.snapshot); state.locked = new Set(); $('product').value = state.product||''; render(); window.scrollTo({top:0,behavior:'smooth'}); });
    mk(r.favourite ? 'Unfavourite' : 'Favourite', () => { lib.toggleFavourite(r.id); render(); });
    mk('Delete', () => { lib.remove(r.id); render(); });
    div.append(row);
    $('libraryList').append(div);
  }
}
// Festival select, Punjab first, then All India.
for (const group of ['Punjab', 'All India']) {
  const og = document.createElement('optgroup'); og.label = group;
  for (const f of festivals.filter(x => x.group === group)) {
    const o = document.createElement('option');
    o.value = f.id; o.textContent = f.name; og.append(o);
  }
  $('festival').append(og);
}
$('festival').onchange = e => { applyFestival(e.target.value); render(); };
$('product').oninput = e => { state.product = e.target.value; render(); };
$('photo').onchange = e => {
  const file = e.target.files[0];
  if (file) { state.photoUrl = URL.createObjectURL(file); $('uploadThumb').innerHTML = `<img src="${state.photoUrl}" alt="">`; $('uploadTitle').textContent = 'Change product photo'; render(); }
};
$('autoPick').onclick = () => { autoPick(); render(); };
$('shuffle').onclick = $('shuffleTop').onclick = () => { shuffle(); render(); };
const copy = (text, btn) => navigator.clipboard.writeText(text).then(() => {
  const old = btn.textContent; btn.textContent = 'Copied';
  setTimeout(() => btn.textContent = old, 1200);
});
$('copyPrompt').onclick = e => copy(buildPrompt(), e.target);
$('copyNegative').onclick = e => copy(buildNegative(), e.target);
$('copyCaption').onclick = e => copy(buildCaption(), e.target);
$('saveLib').onclick = () => {
  const { locked, photoUrl, ...snapshot } = state;
  lib.add({ product: state.product, prompt: buildPrompt(), snapshot });
  render();
};
render();
