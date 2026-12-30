// worker/handler.js - studio-ai generate endpoint.
// POST /generate { prompt, pin } -> image/png. PIN + AI binding from env.

const MODEL = '@cf/black-forest-labs/flux-1-schnell';

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status, headers: { 'content-type': 'application/json' },
  });
}

export async function handleGenerate(request, env) {
  if (request.method !== 'POST') return json({ error: 'POST only' }, 405);
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Bad JSON' }, 400); }
  const prompt = String(body.prompt || '').trim().slice(0, 2000);
  if (!prompt) return json({ error: 'Prompt missing' }, 400);
  if (!env.STUDIO_PIN || String(body.pin || '') !== env.STUDIO_PIN) {
    return json({ error: 'Wrong PIN' }, 401);
  }
  if (!env.AI) return json({ error: 'AI binding missing' }, 500);
  try {
    const out = await env.AI.run(MODEL, { prompt, steps: 4 });
    // flux-1-schnell returns { image: base64 }
    if (out && out.image) {
      const bytes = Uint8Array.from(atob(out.image), (c) => c.charCodeAt(0));
      return new Response(bytes, { headers: { 'content-type': 'image/png', 'cache-control': 'no-store' } });
    }
    return new Response(out, { headers: { 'content-type': 'image/png', 'cache-control': 'no-store' } });
  } catch (e) {
    return json({ error: 'AI failed: ' + (e && e.message ? e.message : 'unknown') }, 502);
  }
}
