import { test } from 'node:test';
import assert from 'node:assert/strict';
import { translit, stressIndex, nuclei } from '../src/lib/translit.js';

const A = '́';

test('stress follows the vowel / n / s rule', () => {
  assert.equal(stressIndex('casa'), 1);
  assert.equal(stressIndex('hablar'), 4);
  assert.equal(stressIndex('estoy'), 3);
  assert.equal(stressIndex('jueves'), 2);
});

test('an accent mark overrides the rule', () => {
  assert.equal(stressIndex('café'), 3);
  assert.equal(stressIndex('día'), 1);
});

test('silent u and diphthongs form one nucleus', () => {
  assert.deepEqual(nuclei('quiero'), [[2, 3], [5]]);
  assert.deepEqual(nuclei('guitarra'), [[2], [4], [7]]);
  assert.deepEqual(nuclei('país'), [[1], [2]]);
});

test('Ukrainian transcription', () => {
  assert.equal(translit('gracias', 'uk'), `ґра${A}сьяс`);
  assert.equal(translit('mañana', 'uk'), `маня${A}на`);
  assert.equal(translit('llamar', 'uk'), `яма${A}р`);
  assert.equal(translit('hijo', 'uk'), `і${A}хо`);
  assert.equal(translit('hoy', 'uk'), 'ой');
  assert.equal(translit('y', 'uk'), 'і');
});

test('Russian transcription', () => {
  assert.equal(translit('España', 'ru'), `эспа${A}нья`);
  assert.equal(translit('bueno', 'ru'), `буэ${A}но`);
  assert.equal(translit('gente', 'ru'), `хе${A}нте`);
  assert.equal(translit('vaso', 'ru'), `ба${A}со`);
});

test('phrases keep punctuation and drop ¿ ¡', () => {
  assert.equal(translit('¿Cómo estás?', 'uk'), `ко${A}мо еста${A}с?`);
});

test('ui diphthong glides on the u, and r trills at the start of a word', () => {
  assert.equal(translit('cuidado', 'uk'), `куіда${A}до`);
  assert.equal(translit('reloj', 'ru'), `ррело${A}х`);
  assert.equal(translit('pero', 'ru'), `пе${A}ро`);
});
