// Shared helpers for the content scripts. Node 20+ (no third-party deps except fflate).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

export const APP_ROOT = path.resolve(here, '..', '..');
export const CONTENT_ROOT = path.resolve(
  process.env.SX_CONTENT_ROOT ?? path.join(APP_ROOT, '..', 'skills-exchange'),
);
export const PUBLIC_DIR = path.join(APP_ROOT, 'public');
export const CATALOG_DIR = path.join(APP_ROOT, 'catalog');
export const CONTENT_DIR = path.join(APP_ROOT, 'content');

// Internal material that must never be read by, or copied into, the public app.
const FORBIDDEN = [
  /(^|\/)00-project(\/|$)/,
  /(^|\/)01-internal-research(\/|$)/,
  /(^|\/)answer-key\.json$/,
  /(^|\/)generator\.py$/,
  /\.internal\./,
];

export function assertPublic(absPath) {
  const rel = path.relative(CONTENT_ROOT, absPath).split(path.sep).join('/');
  if (FORBIDDEN.some((re) => re.test(rel))) {
    throw new Error(`Refusing to read internal content: ${rel}`);
  }
  return absPath;
}

export function contentPath(...parts) {
  return assertPublic(path.join(CONTENT_ROOT, ...parts));
}

export const exists = (p) => fs.existsSync(p);
export const readText = (p) => fs.readFileSync(assertIfContent(p), 'utf8');
export const readJson = (p) => JSON.parse(readText(p));
export const readBytes = (p) => fs.readFileSync(assertIfContent(p));

function assertIfContent(p) {
  const abs = path.resolve(p);
  if (abs.startsWith(CONTENT_ROOT + path.sep)) assertPublic(abs);
  return abs;
}

export function writeFile(p, data) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, data);
}

export function writeJson(p, data) {
  writeFile(p, JSON.stringify(data, null, 2) + '\n');
}

export function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(assertIfContent(src), dest);
}

// Deletes files one by one: some synced/network file systems fail on recursive directory removal.
export function emptyDir(p) {
  if (fs.existsSync(p)) {
    for (const e of fs.readdirSync(p, { withFileTypes: true })) {
      const q = path.join(p, e.name);
      if (e.isDirectory()) {
        emptyDir(q);
        try { fs.rmdirSync(q); } catch { /* left empty; harmless */ }
      } else {
        fs.rmSync(q, { force: true });
      }
    }
  }
  fs.mkdirSync(p, { recursive: true });
}

export function listFiles(dir) {
  if (!exists(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isFile() && !d.name.startsWith('.'))
    .map((d) => d.name)
    .sort();
}

export function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

export function fileInfo(p) {
  const buf = fs.readFileSync(p);
  return { bytes: buf.length, sha256: sha256(buf) };
}

export function rel(p, root = APP_ROOT) {
  return path.relative(root, p).split(path.sep).join('/');
}

/** Removes absolute or workspace-relative internal paths from public text. */
export function scrubText(s) {
  if (typeof s !== 'string') return s;
  return s
    .replace(/,?\s*see\s+\d\d-[a-z0-9-]+\/[^\s,;)]*/gi, '')
    .replace(/\s*\(\s*\d\d-[a-z0-9-]+\/[^)]*\)/gi, '')
    .trim();
}

export const log = (...a) => console.log('·', ...a);
export const warn = (...a) => console.warn('⚠', ...a);
