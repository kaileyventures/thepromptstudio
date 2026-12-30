// ui/controls.js - chip groups, toggle groups and select fields.

import { state, set } from '../core/state.js';
import { normalise } from './dom.js';

export function chipGroup(el, field, options, onChange) {
  el.innerHTML = '';
  for (const option of options) {
    const { value, label } = normalise(option);
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip' + (state[field] === value ? ' chip-on' : '');
    chip.textContent = label;
    chip.setAttribute('aria-pressed', String(state[field] === value));
    chip.onclick = () => { set(field, value); onChange(); };
    el.append(chip);
  }
}

export function toggleGroup(el, field, options, onChange) {
  el.innerHTML = '';
  for (const option of options) {
    const on = state[field].includes(option);
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip' + (on ? ' chip-on' : '');
    chip.textContent = option;
    chip.setAttribute('aria-pressed', String(on));
    chip.onclick = () => {
      state[field] = on
        ? state[field].filter((x) => x !== option)
        : [...state[field], option];
      onChange();
    };
    el.append(chip);
  }
}

export function selectField(el, field, options, onChange) {
  el.innerHTML = '';
  for (const option of options) {
    const { value, label } = normalise(option);
    const opt = document.createElement('option');
    opt.value = value;
    opt.textContent = label;
    el.append(opt);
  }
  el.value = state[field];
  el.onchange = () => { set(field, el.value); onChange(); };
}
