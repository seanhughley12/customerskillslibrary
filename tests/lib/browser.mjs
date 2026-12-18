// Tiny Chrome DevTools Protocol client (Node 22+ global WebSocket) — no Playwright needed.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CANDIDATES = [process.env.CHROME_PATH, '/opt/docgen-browsers/chromium-1208/chrome-linux64/chrome', '/usr/bin/chromium', '/usr/bin/google-chrome'];

async function freePort() {
  const net = await import('node:net');
  return new Promise((resolve) => {
    const s = net.createServer();
    s.listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => resolve(port)); });
  });
}

// Chrome manages its own throwaway profile (no --user-data-dir), so nothing is written to the repo.
export async function launch({ extraArgs = [] } = {}) {
  const bin = CANDIDATES.find((c) => c && fs.existsSync(c));
  if (!bin) throw new Error('Chromium not found; set CHROME_PATH');
  const port = await freePort();
  const proc = spawn(bin, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
    `--remote-debugging-port=${port}`, '--allow-file-access-from-files', '--force-color-profile=srgb', ...extraArgs, 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'ignore'] });
  let targets = null;
  for (let i = 0; i < 100 && !targets; i++) {
    try { targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch { await new Promise((r) => setTimeout(r, 100)); }
  }
  if (!targets) throw new Error('Chromium did not start');
  const page = targets.find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let id = 0;
  const pending = new Map();
  const listeners = new Map();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
    } else if (msg.method) {
      for (const fn of listeners.get(msg.method) ?? []) fn(msg.params);
    }
  };
  const send = (method, params = {}, timeout = 30000) => new Promise((resolve, reject) => {
    const i = ++id;
    const t = setTimeout(() => { pending.delete(i); reject(new Error(`CDP timeout: ${method}`)); }, timeout);
    pending.set(i, { resolve: (v) => { clearTimeout(t); resolve(v); }, reject: (e) => { clearTimeout(t); reject(e); } });
    ws.send(JSON.stringify({ id: i, method, params }));
  });
  const on = (method, fn) => { listeners.set(method, [...(listeners.get(method) ?? []), fn]); };
  const once = (method, timeout = 15000) => new Promise((resolve) => { const t = setTimeout(() => resolve(null), timeout); on(method, (p) => { clearTimeout(t); resolve(p); }); });
  await send('Page.enable');
  await send('Runtime.enable');
  const browser = {
    send, on,
    async eval(expr) {
      const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    },
    async goto(url, settle = 600) {
      const loaded = once('Page.loadEventFired', 10000);
      await send('Page.navigate', { url });
      await loaded;
      await new Promise((r) => setTimeout(r, settle));
      await browser.waitFor(`document.readyState === 'complete' && document.querySelector('#root > *')`, 10000);
    },
    async viewport(width, height = 900, mobile = width < 768) {
      browser._vp = { width, height, mobile };
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
    },
    async waitFor(expr, timeout = 8000) {
      const end = Date.now() + timeout;
      while (Date.now() < end) {
        try {
          if (await browser.eval(`!!(${expr})`)) return true;
        } catch {
          /* page may be mid-navigation */
        }
        await new Promise((r) => setTimeout(r, 100));
      }
      return false;
    },
    // Headless Chromium refuses very tall captures, so full pages are captured in tiles and
    // stitched with Pillow (python3). Sticky elements are made static while capturing.
    async screenshot(file, { fullPage = true } = {}) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      const vp = browser._vp ?? { width: 1440, height: 900, mobile: false };
      if (!fullPage) {
        const r = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(file, Buffer.from(r.data, 'base64'));
        return;
      }
      const tile = 1500;
      await browser.eval(`(() => { const s = document.createElement('style'); s.id = '__shot'; s.textContent = '*{scroll-behavior:auto!important} header.sticky, .sticky{position:static!important}'; document.head.appendChild(s); })()`);
      await send('Emulation.setDeviceMetricsOverride', { width: vp.width, height: tile, deviceScaleFactor: 1, mobile: vp.mobile });
      await new Promise((r) => setTimeout(r, 300));
      const total = Math.min(await browser.eval('document.documentElement.scrollHeight'), 20000);
      const tiles = [];
      for (let y = 0; y < total; y += tile) {
        await browser.eval(`window.scrollTo(0, ${y})`);
        await new Promise((r) => setTimeout(r, 250));
        const actualY = await browser.eval('window.scrollY');
        let r;
        for (let attempt = 0; ; attempt++) {
          try { r = await send('Page.captureScreenshot', { format: 'png' }); break; } catch (e) {
            // Headless Chromium occasionally fails a capture while a large image decodes; retry briefly.
            if (attempt >= 4) throw e;
            await new Promise((res) => setTimeout(res, 500));
          }
        }
        tiles.push({ y: actualY, data: r.data });
      }
      await browser.eval(`document.getElementById('__shot')?.remove(); window.scrollTo(0, 0)`);
      await send('Emulation.setDeviceMetricsOverride', { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
      const py = `
import sys, json, base64, io
from PIL import Image
d = json.load(sys.stdin)
out = Image.new('RGB', (d['w'], d['h']), 'white')
for t in d['tiles']:
    im = Image.open(io.BytesIO(base64.b64decode(t['data']))).convert('RGB')
    out.paste(im, (0, t['y']))
out.save(d['file'], optimize=True)
`;
      const r = spawnSync('python3', ['-c', py], { input: JSON.stringify({ w: vp.width, h: total, tiles, file }), maxBuffer: 1 << 28 });
      if (r.status !== 0) throw new Error('stitch failed: ' + r.stderr);
    },
    async close() { try { ws.close(); } catch {} proc.kill(); },
  };
  return browser;
}
