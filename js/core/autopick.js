// core/autopick.js - suggested scene draws and the no-repeat shuffle deck.
// Every option is dealt once before any repeat. Locked fields never move.

import { state, set } from './state.js';
import { festivalById } from './festival.js';
import { designs, looks } from '../data/designs.js';
import { backgrounds, surfaces, lighting, colours, compositions, shadows } from '../data/scene.js';
import { angles, lenses, apertures, isos } from '../data/camera.js';

const decks = new Map();

function draw(key, items) {
  if (!decks.has(key) || decks.get(key).length === 0) {
    decks.set(key, [...items].sort(() => Math.random() - 0.5));
  }
  return decks.get(key).pop();
}

function pick(field, items) {
  if (!state.locked.has(field)) set(field, draw(field, items), false);
}

export function autoPick() {
  const festival = festivalById(state.festival);
  pick('design', designs.map((d) => d.id));

  if (festival) {
    // Festival scope: look, background and surface stay inside the preset.
    set('look', festival.look, false);
    set('background', festival.background, false);
    set('surface', festival.surface, false);
  } else {
    pick('look', looks.map((l) => l.id));
    pick('background', backgrounds.map((b) => b.name));
    pick('surface', surfaces.map((s) => s.name));
  }

  pick('lighting', lighting);
  pick('angle', angles);
  pick('lens', lenses);
  pick('aperture', apertures);
  pick('iso', isos);
  pick('colour', colours);
  pick('composition', compositions);
  pick('shadow', shadows);
}

export const shuffle = autoPick;
