import { state, set } from './state.js';
import * as c from './data/catalog.js';
import { byId } from './festival.js';

// Shuffle deck: every option is dealt once before any repeat.
const decks = new Map();
function draw(key, items) {
  if (!decks.has(key) || decks.get(key).length === 0) {
    decks.set(key, [...items].sort(() => Math.random() - 0.5));
  }
  return decks.get(key).pop();
}
const pick = (field, items) => {
  if (!state.locked.has(field)) set(field, draw(field, items), false);
};

export function autoPick() {
  const f = byId(state.festival);
  pick('design', c.designs.map(d => d.id));
  if (f) {
    // Festival scope: look, background and surface stay inside the preset.
    set('look', f.look, false);
    set('background', f.background, false);
    set('surface', f.surface, false);
  } else {
    pick('look', c.looks.map(l => l.id));
    pick('background', c.backgrounds.map(b => b.name));
    pick('surface', c.surfaces.map(s => s.name));
  }
  pick('lighting', c.lighting); pick('angle', c.angles);
  pick('lens', c.lenses); pick('aperture', c.apertures);
  pick('iso', c.isos); pick('colour', c.colours);
  pick('composition', c.compositions); pick('shadow', c.shadows);
}
export const shuffle = autoPick;
