// Test-case IDs from the content workspace (08-validation-results/<skill>/test-cases.md), so sync can keep
// them out of published example outputs and the tests can check for them. IDs that also occur in a skill's
// fictional sample files (for example a tracker row "T06") are business data, not test references.
import fs from 'node:fs';
import path from 'node:path';

export function testIdPattern(contentRoot) {
  const val = path.join(contentRoot, '08-validation-results');
  const src = path.join(contentRoot, '02-skill-packages', 'src');
  if (!fs.existsSync(val)) return null;
  const ids = new Set();
  for (const d of fs.readdirSync(val)) {
    const f = path.join(val, d, 'test-cases.md');
    if (!fs.existsSync(f)) continue;
    for (const m of fs.readFileSync(f, 'utf8').matchAll(/^\|\s*([A-Z][A-Z0-9]*-[A-Z0-9-]+|T\d{2})\s*\|/gm)) ids.add(m[1]);
  }
  let samples = '';
  if (fs.existsSync(src)) {
    for (const d of fs.readdirSync(src)) {
      const a = path.join(src, d, 'assets');
      if (!fs.existsSync(a)) continue;
      for (const f of fs.readdirSync(a)) if (/\.(md|txt|csv|json|tsv)$/i.test(f)) samples += fs.readFileSync(path.join(a, f), 'utf8') + '\n';
    }
  }
  const esc = (x) => x.replace(/[-]/g, '\\-');
  const keep = [...ids].filter((id) => !new RegExp(`\\b${esc(id)}\\b`).test(samples));
  return keep.length ? new RegExp(`\\b(?:${keep.map(esc).join('|')})\\b`) : null;
}
