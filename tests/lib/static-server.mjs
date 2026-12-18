// Minimal static server that behaves like GitHub Pages: serves files under a base path and
// answers anything else with 404.html and HTTP 404 (no SPA fallback).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2',
  '.zip': 'application/zip', '.md': 'text/markdown; charset=utf-8', '.csv': 'text/csv', '.txt': 'text/plain; charset=utf-8',
};

export function startPagesServer(root, base = '/', port = 0) {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://x');
    let p = decodeURIComponent(url.pathname);
    const send404 = () => {
      const f = path.join(root, '404.html');
      res.writeHead(404, { 'content-type': TYPES['.html'] });
      res.end(fs.existsSync(f) ? fs.readFileSync(f) : 'Not found');
    };
    if (!p.startsWith(base)) return send404();
    p = p.slice(base.length);
    let file = path.join(root, p);
    if (!file.startsWith(root)) return send404();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) return send404();
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
    res.end(fs.readFileSync(file));
  });
  return new Promise((resolve) => server.listen(port, '127.0.0.1', () => resolve({ server, port: server.address().port, close: () => new Promise((r) => server.close(r)) })));
}
