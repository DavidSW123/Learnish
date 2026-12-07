import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compare, bestOption, tokens, words } from '../src/lib/match.js';
import { buildInput, parseAnswer } from '../src/lib/tutor.js';
import { mergeState } from '../src/lib/sync.js';
import { DIALOGUES, FREE_CHAT } from '../src/data/dialogues.js';

test('speech matching ignores case, accents and punctuation', () => {
  assert.deepEqual(tokens('¿Cómo estás?'), ['como', 'estas']);
  assert.deepEqual(words('¿Dónde está la parada?'), ['Dónde', 'está', 'la', 'parada']);
  assert.equal(compare('¿Cómo estás?', 'como estas').score, 1);
});

test('speech matching marks missed words and tolerates small recognition slips', () => {
  const r = compare('Quiero pedir cita con el médico', 'quiero pedir cita con medico');
  assert.deepEqual(r.ok, [true, true, true, true, false, true]);
  assert.ok(r.score > 0.8);
  assert.equal(compare('Necesito un médico', 'nesesito un médico').score, 1);
});

test('the spoken reply picks the closest dialogue option', () => {
  const opts = ['Sí, por favor. Gracias.', 'Tengo dos hijas.', 'Es urgente, llame a la policía.'];
  assert.equal(bestOption(opts, 'tengo dos hijas'), 1);
  assert.equal(bestOption(opts, 'buenas noches'), -1);
});

test('the tutor prompt carries the scene, the language and the whole conversation', () => {
  const msgs = buildInput({ scene: 'A pharmacy', lang: 'ru', level: 'A1', formal: true, history: [
    { who: 'ai', data: { reply: 'Hola', translation: 'Привет', correction: null, suggestions: [], done: false } },
    { who: 'me', text: 'Hola, necesito algo' },
  ] });
  assert.equal(msgs.length, 3);
  assert.match(msgs[0].content, /Russian/);
  assert.match(msgs[0].content, /usted/);
  assert.equal(msgs[1].role, 'assistant');
  assert.equal(msgs[2].content, 'Learner: Hola, necesito algo');
  assert.throws(() => buildInput({ scene: 'x', lang: 'uk', level: 'A1', history: [{ who: 'ai', data: {} }] }));
});

test('tutor answers are parsed defensively', () => {
  const a = parseAnswer('Here: {"reply":"¿Qué necesita?","translation":"Що Вам потрібно?","correction":{"better":"Necesito pan","note":"дієслово"},"suggestions":[{"es":"Pan","tr":"Хліб"},{"x":1}],"done":false}');
  assert.equal(a.reply, '¿Qué necesita?');
  assert.equal(a.correction.better, 'Necesito pan');
  assert.equal(a.suggestions.length, 1);
  assert.throws(() => parseAnswer('no json here'));
  assert.equal(parseAnswer('{"reply":"Vale","correction":{"better":""}}').correction, null);
});

test('merging progress keeps the more advanced card and the higher daily counts', () => {
  const local = { cards: { a: { due: '2026-03-10', r: 3 }, b: { due: '2026-03-01', r: 1 } }, log: { d1: 5 }, done: ['x'], settings: { rate: 1 }, updated: 2 };
  const remote = { cards: { a: { due: '2026-03-05', r: 2 }, c: { due: '2026-03-02', r: 1 } }, log: { d1: 9, d2: 1 }, done: ['y'], settings: { rate: 0.7 }, updated: 1 };
  const m = mergeState(local, remote);
  assert.deepEqual(Object.keys(m.cards).sort(), ['a', 'b', 'c']);
  assert.equal(m.cards.a.r, 3);
  assert.deepEqual(m.log, { d1: 9, d2: 1 });
  assert.deepEqual(m.done.sort(), ['x', 'y']);
  assert.equal(m.settings.rate, 1);
});

test('every dialogue alternates speaker lines and learner turns with a valid answer', () => {
  for (const d of [...DIALOGUES, FREE_CHAT]) {
    for (const k of ['uk', 'ru', 'en']) assert.ok(d.t[k] && d.d[k], `${d.id} ${k}`);
    assert.ok(d.ai.length > 40);
  }
  for (const d of DIALOGUES) {
    assert.ok(Array.isArray(d.lines[0]), `${d.id} starts with the other person`);
    assert.ok(Array.isArray(d.lines[d.lines.length - 1]), `${d.id} ends with the other person`);
    d.lines.forEach((l, i) => {
      if (Array.isArray(l)) {
        assert.equal(l.length, 4, `${d.id} line ${i}`);
        if (i > 0) assert.ok(!Array.isArray(d.lines[i - 1]), `${d.id}: two speaker lines in a row at ${i}`);
      } else {
        assert.equal(l.opts.length, 3);
        assert.ok(l.a >= 0 && l.a < 3);
        for (const o of l.opts) assert.equal(o.length, 4, `${d.id}: ${o[0]}`);
      }
    });
  }
});

test('every reading has translated lines and two answerable questions', async () => {
  const { READINGS } = await import('../src/data/readings.js');
  assert.ok(READINGS.length >= 12);
  assert.equal(new Set(READINGS.map((r) => r.id)).size, READINGS.length);
  for (const r of READINGS) {
    assert.match(r.level, /^A[12]/);
    for (const k of ['uk', 'ru', 'en']) assert.ok(r.t[k], `${r.id} title ${k}`);
    for (const l of r.lines) assert.ok(l.length === 4 && l.every((x) => x.trim()), `${r.id}: ${l[0]}`);
    assert.equal(r.q.length, 2);
    for (const q of r.q) {
      for (const k of ['es', 'uk', 'ru', 'en']) assert.ok(q[k], `${r.id} question ${k}`);
      assert.equal(q.o.length, 3);
      assert.ok(q.a >= 0 && q.a < 3);
    }
  }
});

test('every lesson table uses a known tense', async () => {
  const { LESSONS } = await import('../src/data/lessons.js');
  const { TENSES } = await import('../src/lib/conjugate.js');
  assert.ok(LESSONS.length >= 23);
  for (const l of LESSONS) if (l.tense) assert.ok(TENSES.includes(l.tense), l.id);
});
