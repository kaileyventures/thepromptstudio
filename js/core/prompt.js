// core/prompt.js - image prompt and negative prompt text building.

import { state } from './state.js';
import { formats } from '../data/formats.js';
import { looks } from '../data/designs.js';
import { festivalScene } from './festival.js';

export function buildPrompt() {
  const product = state.product.trim() || 'the product in the reference photo';
  const format = formats.find((f) => f.id === state.format);
  const look = looks.find((l) => l.id === state.look);

  const parts = [
    `Photorealistic product photo of ${product}, ${state.pack.toLowerCase()}, ${state.shotType.toLowerCase()}.`,
    format ? `Shot format: ${format.prompt}.` : '',
    festivalScene(),
    `Scene: ${state.background}, on ${state.surface.toLowerCase()}.`,
    `Look: ${look ? look.mood : state.look}. ${state.lighting}, ${state.shadow.toLowerCase()}.`,
    `Serving: ${state.serving.toLowerCase()}. Vegetarian Indian food only.`,
    state.props.length ? `Props: ${state.props.join(', ').toLowerCase()}.` : '',
    `Camera: ${state.angle.toLowerCase()}, ${state.lens}, ${state.aperture}, ${state.iso}.`,
    `Colour: ${state.colour.toLowerCase()}. Composition: ${state.composition.toLowerCase()}. Size: ${state.size}.`,
    'Keep the product exactly as in the reference photo: same shape, same colour, same label and print, do not redesign, do not change the logo, do not add or remove parts.',
    state.keepOut.length ? `Keep out: ${state.keepOut.join(', ').toLowerCase()}.` : '',
  ];

  return parts.filter(Boolean).join(' ');
}

export function buildNegative() {
  return 'blurry, distorted product, changed label, wrong logo, extra fingers, '
    + 'deformed hands, meat, egg, alcohol, watermark, low resolution, cartoon, illustration';
}
