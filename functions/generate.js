// functions/generate.js - Pages Function, same handler as the Worker.
// Live at /generate on thepromptstudio.pages.dev, AI + PIN from bindings.
import { handleGenerate } from '../worker/handler.js';
export const onRequest = (context) => handleGenerate(context.request, context.env);
