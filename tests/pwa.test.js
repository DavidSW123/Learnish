import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const src = new URL('../src/', import.meta.url);

test('the service worker precaches files that exist, including every module and data file', () => {
  const sw = readFileSync(new URL('sw.js', src), 'utf8');
  const files = [...sw.match(/const FILES = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]).filter((f) => f !== './');
  for (const f of files) assert.ok(existsSync(new URL(f, src)), `missing ${f}`);
  for (const dir of ['lib', 'data']) {
    const app = readFileSync(new URL('app.js', src), 'utf8');
    for (const m of app.matchAll(new RegExp(`'\\./(${dir}/[^']+)'`, 'g'))) assert.ok(files.includes(m[1]), `${m[1]} not cached`);
  }
});

test('the manifest points at icons that exist', () => {
  const m = JSON.parse(readFileSync(new URL('manifest.webmanifest', src), 'utf8'));
  assert.equal(m.display, 'standalone');
  for (const i of m.icons) assert.ok(existsSync(new URL(i.src, src)), i.src);
});
