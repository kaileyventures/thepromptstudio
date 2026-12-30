import { festivals } from './data/festivals.js';
import { state, set } from './state.js';

export const byId = id => festivals.find(f => f.id === id);
const hinduOnlyProps = ['Brass diya', 'Dhoop sticks', 'Ghanti bell'];

// Applying a festival scopes every later draw to that festival alone.
export function applyFestival(id) {
  const f = byId(id);
  state.festival = id;
  if (!f) return;
  set('look', f.look, false);
  set('background', f.background, false);
  set('surface', f.surface, false);
  state.props = f.religion === 'hindu'
    ? [...f.props]
    : f.props.filter(p => !hinduOnlyProps.includes(p));
  state.keepOut = [...new Set(['No meat or egg', ...f.keepOut])];
}
export function festivalScene() {
  const f = byId(state.festival);
  return f ? `${f.name} festival scene: ${f.scene}` : '';
}
