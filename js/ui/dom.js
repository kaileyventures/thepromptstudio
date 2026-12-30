// ui/dom.js - tiny DOM helpers shared by UI modules.

export const byId = (id) => document.getElementById(id);

export const esc = (value) => String(value).replace(
  /[&<>"]/g,
  (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]),
);

// Options arrive as strings or {id, name, note/mood/detail} objects.
export function normalise(option) {
  return typeof option === 'string'
    ? { value: option, label: option, detail: '' }
    : {
        value: option.value ?? option.id ?? option.name,
        label: option.name,
        detail: option.note || option.mood || option.detail || '',
        img: option.img || '',
      };
}
