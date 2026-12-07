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

test('syllables follow Spanish rules', async () => {
  const { syllables } = await import('../src/lib/translit.js');
  const cases = {
    mañana: 'ma-ña-na', gracias: 'gra-cias', España: 'Es-pa-ña', perro: 'pe-rro', hablar: 'ha-blar',
    ciudad: 'ciu-dad', guitarra: 'gui-ta-rra', ayuntamiento: 'a-yun-ta-mien-to', instituto: 'ins-ti-tu-to',
    construir: 'cons-truir', leer: 'le-er', 'día': 'dí-a', coche: 'co-che', calle: 'ca-lle', examen: 'e-xa-men',
    hospital: 'hos-pi-tal', doctor: 'doc-tor', 'pequeño': 'pe-que-ño', 'aquí': 'a-quí', sol: 'sol', ahora: 'a-ho-ra',
    'miércoles': 'miér-co-les', comprar: 'com-prar', 'Alyona': 'Al-yo-na',
  };
  for (const [w, exp] of Object.entries(cases)) assert.equal(syllables(w).join('-'), exp, w);
});

test('pronunciation tips name the tricky letters of a word', async () => {
  const { soundTips } = await import('../src/lib/sounds.js');
  assert.deepEqual(soundTips('la llave').filter((x) => x === 'lly'), ['lly']);
  assert.ok(soundTips('jamón').includes('j') && soundTips('jamón').includes('acc'));
  assert.ok(soundTips('guitarra').includes('gue') && !soundTips('guitarra').includes('g'));
  assert.ok(soundTips('el perro').includes('rr') && soundTips('rojo').includes('rr'));
  assert.ok(!soundTips('pero').includes('rr'));
  assert.ok(soundTips('hola').includes('h') && !soundTips('coche').includes('h'));
  assert.ok(soundTips('cinco').includes('z') && soundTips('casa').length >= 0 && !soundTips('casa').includes('z'));
  assert.ok(soundTips('todo').includes('o'));
});

test('a one-syllable word has no unstressed o', async () => {
  const { soundTips } = await import('../src/lib/sounds.js');
  assert.ok(!soundTips('yo').includes('o'));
  assert.ok(!soundTips('sol').includes('o'));
});
