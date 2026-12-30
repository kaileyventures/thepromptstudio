// core/generate-client.js - call /generate, PIN kept on this device only.

const PIN_KEY = 'tps-pin';

export async function generatePreview(prompt) {
  let pin = localStorage.getItem(PIN_KEY) || '';
  if (!pin) {
    pin = window.prompt('Studio PIN') || '';
    if (!pin) throw new Error('PIN needed');
    localStorage.setItem(PIN_KEY, pin);
  }
  const res = await fetch('/generate', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ prompt, pin }),
  });
  if (res.status === 401) {
    localStorage.removeItem(PIN_KEY);
    throw new Error('Wrong PIN, try again');
  }
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || ('Generate failed ' + res.status));
  }
  return URL.createObjectURL(await res.blob());
}
