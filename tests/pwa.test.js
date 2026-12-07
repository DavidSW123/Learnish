import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const srcDir = fileURLToPath(new URL('../src/', import.meta.url));
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });

test('the service worker precaches every script and icon the app ships', () => {
  const sw = readFileSync(join(srcDir, 'sw.js'), 'utf8');
  const files = [...sw.match(/const FILES = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]).filter((f) => f !== './');
  for (const f of files) assert.ok(existsSync(join(srcDir, f)), `missing ${f}`);
  const shipped = walk(srcDir).map((p) => relative(srcDir, p)).filter((f) => /\.(js|png|css)$/.test(f) && f !== 'sw.js' && !f.startsWith('data/more'));
  for (const f of shipped) assert.ok(files.includes(f), `${f} is not cached for offline use`);
});

test('the manifest points at icons that exist', () => {
  const m = JSON.parse(readFileSync(join(srcDir, 'manifest.webmanifest'), 'utf8'));
  assert.equal(m.display, 'standalone');
  for (const i of m.icons) assert.ok(existsSync(join(srcDir, i.src)), i.src);
});
