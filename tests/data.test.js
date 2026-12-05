import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WORDS } from '../src/data/words.js';
import { PHRASES, SITUATIONS } from '../src/data/phrases.js';
import { LESSONS } from '../src/data/lessons.js';
import { conjugate, DRILL_VERBS } from '../src/lib/conjugate.js';

test('every word and phrase has all three translations and unique ids', () => {
  const all = [...WORDS, ...PHRASES];
  for (const it of all) for (const k of ['es', 'uk', 'ru', 'en', 'tag']) assert.ok(it[k] && it[k].trim(), `${it.id} lacks ${k}`);
  assert.equal(new Set(all.map((x) => x.id)).size, all.length);
});

test('every phrase belongs to a known situation', () => {
  const ids = new Set(SITUATIONS.map((s) => s.id));
  for (const p of PHRASES) assert.ok(ids.has(p.tag));
});

test('lessons are complete in all three languages and checks point at a real option', () => {
  for (const l of LESSONS) {
    for (const lang of ['uk', 'ru', 'en']) {
      assert.ok(l.t[lang] && l.b[lang] && l.check.q[lang], `${l.id}/${lang}`);
    }
    assert.ok(l.check.a >= 0 && l.check.a < l.check.o.length);
    for (const e of l.ex) assert.equal(e.length, 4, `${l.id}: ${e[0]}`);
    for (const v of l.conj || []) assert.equal(conjugate(v).length, 6);
  }
});

test('present tense conjugation', () => {
  assert.deepEqual(conjugate('hablar'), ['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan']);
  assert.equal(conjugate('comer')[4], 'coméis');
  assert.equal(conjugate('vivir')[4], 'vivís');
  assert.equal(conjugate('tener')[0], 'tengo');
  for (const v of DRILL_VERBS) assert.equal(conjugate(v).length, 6, v);
});
