// ui/library-view.js - saved prompt list rendering and row actions.

import { state } from '../core/state.js';
import { byId } from './dom.js';
import { loadLibrary, toggleFavourite, removeFromLibrary } from '../core/library-store.js';

export function renderLibrary(onChange) {
  const list = byId('libraryList');
  const rows = loadLibrary();
  list.innerHTML = rows.length ? '' : '<p class="note">Nothing saved yet.</p>';

  for (const row of rows) {
    const item = document.createElement('div');
    item.className = 'lib-item';
    item.innerHTML = '<strong></strong><p></p>';
    item.querySelector('strong').textContent =
      (row.favourite ? '★ ' : '') + (row.product || 'Untitled');
    item.querySelector('p').textContent = row.prompt;

    const actions = document.createElement('div');
    actions.className = 'row';
    const addButton = (label, fn) => {
      const button = document.createElement('button');
      button.className = 'btn btn-plain';
      button.type = 'button';
      button.textContent = label;
      button.onclick = fn;
      actions.append(button);
    };

    addButton('Reuse', () => {
      Object.assign(state, row.snapshot);
      state.locked = new Set();
      byId('product').value = state.product || '';
      onChange();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    addButton(row.favourite ? 'Unfavourite' : 'Favourite', () => {
      toggleFavourite(row.id);
      onChange();
    });
    addButton('Delete', () => {
      removeFromLibrary(row.id);
      onChange();
    });

    item.append(actions);
    list.append(item);
  }
}
