// core/library-store.js - saved prompts in localStorage, this device only.

const KEY = 'pps-library-v1';

export function loadLibrary() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

function save(rows) {
  localStorage.setItem(KEY, JSON.stringify(rows));
}

export function addToLibrary(entry) {
  const rows = loadLibrary();
  rows.unshift({ id: Date.now(), favourite: false, ...entry });
  save(rows);
  return rows;
}

export function toggleFavourite(id) {
  const rows = loadLibrary().map(
    (r) => (r.id === id ? { ...r, favourite: !r.favourite } : r),
  );
  save(rows);
  return rows;
}

export function removeFromLibrary(id) {
  const rows = loadLibrary().filter((r) => r.id !== id);
  save(rows);
  return rows;
}
