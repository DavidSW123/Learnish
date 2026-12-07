// Which pronunciation points a Spanish word or phrase contains, for the tips shown with it.
import { stressIndex } from './translit.js';

const RULES = [
  ['ch', /ch/],
  ['j', /j/],
  ['ge', /g[eéií]/],
  ['g', /g(?![eéií])/],
  ['h', /(^|[^c])h/],
  ['lly', /ll|y(?=[aeiouáéíóú])/],
  ['ñ', /ñ/],
  ['rr', /rr|(^|[\s¿¡nls])r/],
  ['v', /v/],
  ['z', /z|c[eéií]/],
  ['qu', /qu/],
  ['gue', /gu[eéií]/],
  ['ü', /ü/],
  ['x', /[aeiouáéíóú]x[aeiouáéíóú]/],
  ['acc', /[áéíóú]/],
];

export function soundTips(text) {
  const t = text.toLowerCase();
  const out = RULES.filter(([, re]) => re.test(t)).map(([id]) => id);
  // gue/gui also matches the general g rule; keep the more specific one only.
  if (out.includes('gue') && !/g(?![eéiíu])/.test(t)) out.splice(out.indexOf('g'), 1);
  // Unstressed o and the open e: the two habits Russian speakers carry over.
  const words = t.match(/[a-záéíóúüñ]+/g) || [];
  if (words.some((w) => { const k = stressIndex(w); return [...w].some((c, i) => c === 'o' && i !== k); })) out.push('o');
  if (/[bcdfgklmnprstvz]e/.test(t)) out.push('e');
  return out;
}
