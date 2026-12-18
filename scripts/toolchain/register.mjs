// Local-only: lets Node resolve packages from an external node_modules folder
// (SX_NODE_MODULES) when this checkout cannot hold its own node_modules.
// Not used when dependencies are installed normally with `npm ci`.
import { register } from 'node:module';

if (process.env.SX_NODE_MODULES) {
  register('./resolve-hook.mjs', import.meta.url, { data: { root: process.env.SX_NODE_MODULES } });
}
