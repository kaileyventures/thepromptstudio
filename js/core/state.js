// core/state.js - single settings object and field locking.
// A manual pick locks that field against auto-pick and shuffle.

export const state = {
  product: '',
  idea: 'Bulk order push',
  shotType: 'Single product',
  pack: 'Pack of 50',
  serving: 'Vegetarian Indian food served',
  format: 'standard',
  festival: '',
  design: 'clean-studio',
  look: 'bright-daylight',
  background: 'Plain studio backdrop',
  surface: 'White matte surface',
  lighting: 'Soft window light',
  angle: '45 degree',
  lens: '50mm standard',
  aperture: 'f/5.6',
  iso: 'ISO 100',
  colour: 'True colour',
  composition: 'Centre hero',
  shadow: 'Soft natural shadow',
  size: '4:5 post 1408x1760',
  props: [],
  keepOut: ['No meat or egg'],
  locked: new Set(),
  photoUrl: '',
};

export function set(field, value, lock = true) {
  state[field] = value;
  if (lock) state.locked.add(field);
}
