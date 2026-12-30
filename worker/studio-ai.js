// worker/studio-ai.js - standalone Worker entry (generic name: studio-ai).
import { handleGenerate } from './handler.js';
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/generate') return handleGenerate(request, env);
    return new Response('studio-ai', { headers: { 'content-type': 'text/plain' } });
  },
};
