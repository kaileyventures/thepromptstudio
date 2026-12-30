// Saved prompts live in localStorage on this device only.
const KEY = 'pps-library-v1';
export const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; }
  catch { return []; }
};
const save = rows => localStorage.setItem(KEY, JSON.stringify(rows));
export function add(entry) {
  const rows = load();
  rows.unshift({ id: Date.now(), favourite: false, ...entry });
  save(rows); return rows;
}
export function toggleFavourite(id) {
  const rows = load().map(r => r.id === id ? { ...r, favourite: !r.favourite } : r);
  save(rows); return rows;
}
export function remove(id) {
  const rows = load().filter(r => r.id !== id);
  save(rows); return rows;
}
