// main.js - entry point. Wiring only: render everything, bind events.
// Logic lives in core/, option lists in data/, screen pieces in ui/.

import { state } from './core/state.js';
import { applyFestival } from './core/festival.js';
import { autoPick, shuffle } from './core/autopick.js';
import { buildPrompt, buildNegative } from './core/prompt.js';
import { buildCaption } from './core/caption.js';
import { addToLibrary } from './core/library-store.js';
import { generatePreview } from './core/generate-client.js';

import { designs, looks } from './data/designs.js';
import { backgrounds, surfaces, lighting, colours, compositions, shadows } from './data/scene.js';
import { angles, lenses, apertures, isos, sizes } from './data/camera.js';
import { shotTypes, packOptions, servingOptions, ideas } from './data/product.js';
import { propsList, keepOutList } from './data/props.js';
import { formats } from './data/formats.js';
import { festivals } from './data/festivals.js';

import { byId } from './ui/dom.js';
import { chipGroup, toggleGroup, selectField } from './ui/controls.js';
import { photoPicker } from './ui/photo-picker.js';
import { renderPreview } from './ui/preview.js';
import { renderLibrary } from './ui/library-view.js';

function render() {
  chipGroup(byId('idea'), 'idea', ideas, render);
  selectField(byId('shotType'), 'shotType', shotTypes, render);
  selectField(byId('pack'), 'pack', packOptions, render);
  chipGroup(byId('serving'), 'serving', servingOptions, render);
  chipGroup(byId('format'), 'format', formats, render);

  photoPicker(byId('design'), 'design', designs, render, 'Design');
  photoPicker(byId('look'), 'look', looks, render, 'Look');
  photoPicker(byId('background'), 'background', backgrounds, render, 'Background');
  photoPicker(byId('surface'), 'surface', surfaces, render, 'Surface');
  photoPicker(byId('lighting'), 'lighting', lighting, render, 'Light');
  photoPicker(byId('angle'), 'angle', angles, render, 'Angle');
  photoPicker(byId('lens'), 'lens', lenses, render, 'Lens');
  selectField(byId('aperture'), 'aperture', apertures, render);
  selectField(byId('iso'), 'iso', isos, render);
  photoPicker(byId('colour'), 'colour', colours, render, 'Colour');
  photoPicker(byId('composition'), 'composition', compositions, render, 'Frame');
  photoPicker(byId('shadow'), 'shadow', shadows, render, 'Shadow');
  photoPicker(byId('size'), 'size', sizes, render, 'Size');

  toggleGroup(byId('props'), 'props', propsList, render);
  toggleGroup(byId('keepOut'), 'keepOut', keepOutList, render);

  renderPreview(byId('preview'));
  byId('promptOut').textContent = buildPrompt();
  byId('negativeOut').textContent = buildNegative();
  byId('captionOut').textContent = buildCaption();
  renderLibrary(render);
}

// Festival select, Punjab first, then All India.
for (const group of ['Punjab', 'All India']) {
  const optgroup = document.createElement('optgroup');
  optgroup.label = group;
  for (const festival of festivals.filter((f) => f.group === group)) {
    const option = document.createElement('option');
    option.value = festival.id;
    option.textContent = festival.name;
    optgroup.append(option);
  }
  byId('festival').append(optgroup);
}

byId('festival').onchange = (e) => { applyFestival(e.target.value); render(); };
byId('product').oninput = (e) => { state.product = e.target.value; render(); };
byId('photo').onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  state.photoUrl = URL.createObjectURL(file);
  byId('uploadThumb').innerHTML = `<img src="${state.photoUrl}" alt="">`;
  byId('uploadTitle').textContent = 'Change product photo';
  render();
};
byId('autoPick').onclick = () => { autoPick(); render(); };
byId('shuffle').onclick = byId('shuffleTop').onclick = () => { shuffle(); render(); };

function copy(text, button) {
  navigator.clipboard.writeText(text).then(() => {
    const old = button.textContent;
    button.textContent = 'Copied';
    setTimeout(() => { button.textContent = old; }, 1200);
  });
}
byId('copyPrompt').onclick = (e) => copy(buildPrompt(), e.target);
byId('copyNegative').onclick = (e) => copy(buildNegative(), e.target);
byId('copyCaption').onclick = (e) => copy(buildCaption(), e.target);
byId('saveLib').onclick = () => {
  const { locked, photoUrl, ...snapshot } = state;
  addToLibrary({ product: state.product, prompt: buildPrompt(), snapshot });
  render();
};

byId('generatePreview').onclick = async (e) => {
  const btn = e.target, note = byId('generateNote');
  btn.disabled = true; btn.textContent = 'Generating...';
  try {
    const url = await generatePreview(buildPrompt());
    const img = byId('generatedImg');
    img.src = url; img.hidden = false;
    note.textContent = 'AI preview ready. Blank placeholder product, your real product stays exact in the copied prompt.';
  } catch (err) {
    note.textContent = err.message;
  } finally {
    btn.disabled = false; btn.textContent = 'Generate preview';
  }
};

render();
