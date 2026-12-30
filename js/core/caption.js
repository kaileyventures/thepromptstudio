// core/caption.js - fixed shop caption format, exactly 5 hashtags.

import { state } from './state.js';

export function buildCaption() {
  const product = state.product.trim() || 'Premium Disposables';
  const tags = ['#DisposableDepot', '#Wholesale', '#Packaging', '#B2B', '#Jalandhar'];

  return [
    `thedisposabledepot ${product} for Every Serving!`,
    '',
    `Best wholesale prices in Jalandhar for ${product.toLowerCase()}, disposables and packaged water. Bulk orders for cafes, caterers, dhabas and events.`,
    '',
    'Bulk Orders Available',
    'WhatsApp: 98148-12623',
    'www.thedisposabledepot.in',
    '',
    'The Disposable Depot - Packaging Made Smarter!',
    '',
    tags.join(' '),
  ].join('\n');
}
