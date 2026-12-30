// core/festival.js - festival preset application and religion scoping.
// Applying a festival scopes every later draw to that festival alone.

import { festivals } from '../data/festivals.js';
import { state, set } from './state.js';

const HINDU_ONLY_PROPS = ['Brass diya', 'Dhoop sticks', 'Ghanti bell'];

export const festivalById = (id) => festivals.find((f) => f.id === id);

export function applyFestival(id) {
  const festival = festivalById(id);
  state.festival = id;
  if (!festival) return;

  set('look', festival.look, false);
  set('background', festival.background, false);
  set('surface', festival.surface, false);
  state.props = festival.religion === 'hindu'
    ? [...festival.props]
    : festival.props.filter((p) => !HINDU_ONLY_PROPS.includes(p));
  state.keepOut = [...new Set(['No meat or egg', ...festival.keepOut])];
}

export function festivalScene() {
  const festival = festivalById(state.festival);
  return festival ? `${festival.name} festival scene: ${festival.scene}` : '';
}
