import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { uploadHelp, afterDownloadLine } from '../src/utilities/install.ts';

const site = JSON.parse(fs.readFileSync(new URL('../catalog/site.json', import.meta.url), 'utf8'));

test('upload wording comes from the install guide', () => {
  const help = uploadHelp(site.install.steps);
  assert.equal(help.path, 'Plugins → Add → Upload');
  assert.match(help.sentence, /\*\*Plugins\*\*/);
  assert.match(help.homeLayout ?? '', /More agents/);
  assert.equal(afterDownloadLine(help), 'Then in Copilot: Plugins → Add → Upload, and choose this file.');
});

test('falls back to the documented wording when the guide is missing', () => {
  assert.equal(uploadHelp([]).path, 'Plugins → Add → Upload');
});
