// Spanish → Cyrillic pronunciation guide (Castilian Spanish, yeísmo). z and c before e/i are written с
// for lack of a Cyrillic θ; in Spain they sound like English th (see the lesson "sounds").
// The stressed vowel is followed by U+0301 (combining acute), as in Slavic dictionaries.

const VOWELS = 'aeiouáéíóúü';
const STRONG = 'aeoáéóíú'; // accented í/ú break a diphthong (hiatus)
const ACCENTED = 'áéíóú';
const PLAIN = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u' };
const FRONT = 'eéií';
export const STRESS = '́';

const isV = (c) => !!c && VOWELS.includes(c);
const isFront = (c) => !!c && FRONT.includes(c);

// Marks which letters behave as vowels: silent u in que/qui/gue/gui is not a vowel,
// final y after a vowel (hoy, muy) is.
function vowelMask(w) {
  const m = [...w].map(isV);
  for (let i = 0; i < w.length; i++) {
    if (w[i] === 'u' && (w[i - 1] === 'q' || w[i - 1] === 'g') && isFront(w[i + 1])) m[i] = false;
    if (w[i] === 'y' && (w.length === 1 || (i === w.length - 1 && m[i - 1]))) m[i] = true;
  }
  return m;
}

// Vowel nuclei (syllable cores) as arrays of letter indexes.
export function nuclei(word) {
  const w = word.toLowerCase();
  const m = vowelMask(w);
  const out = [];
  for (let i = 0; i < w.length; i++) {
    if (!m[i]) continue;
    const prev = out[out.length - 1];
    const last = prev && prev[prev.length - 1];
    if (last === i - 1 && !(STRONG.includes(w[last]) && STRONG.includes(w[i]))) prev.push(i);
    else out.push([i]);
  }
  return out;
}

// Index of the stressed vowel letter, or -1 for words without vowels.
export function stressIndex(word) {
  const w = word.toLowerCase();
  const ns = nuclei(w);
  if (!ns.length) return -1;
  let n = ns.find((g) => g.some((i) => ACCENTED.includes(w[i])));
  if (!n) {
    const end = w[w.length - 1];
    const penult = 'aeiouns'.includes(end) && end !== 'y';
    n = penult && ns.length > 1 ? ns[ns.length - 2] : ns[ns.length - 1];
  }
  const acc = n.find((i) => ACCENTED.includes(w[i]));
  if (acc !== undefined) return acc;
  const strong = n.find((i) => STRONG.includes(w[i]));
  return strong !== undefined ? strong : n[n.length - 1];
}

const SOFTABLE = 'нлтдсзц';
const IOT = {
  uk: { а: 'я', е: 'є', о: 'о', у: 'ю', і: 'ї' },
  ru: { а: 'я', е: 'е', о: 'о', у: 'ю', и: 'и' },
};
const IOT_START = {
  uk: { а: 'я', е: 'є', о: 'йо', у: 'ю', і: 'ї' },
  ru: { а: 'я', е: 'е', о: 'йо', у: 'ю', и: 'йи' },
};

function word(w0, lang) {
  const w = w0.toLowerCase();
  const m = vowelMask(w);
  const ns = nuclei(w);
  const sIdx = stressIndex(w);
  const stress = ns.length > 1 ? sIdx : -1;
  const inNucleusWithNext = new Set();
  for (const g of ns) for (let k = 0; k < g.length - 1; k++) inNucleusWithNext.add(g[k]);
  const I = lang === 'uk' ? 'і' : 'и';
  const t = []; // tokens {s, v (vowel), g (glide), p (from ñ), i}
  const push = (s, extra = {}) => t.push({ s, i: -1, ...extra });

  for (let i = 0; i < w.length; i++) {
    const c = w[i];
    const n = w[i + 1] || '';
    if (c === 'u' && !m[i] && (w[i - 1] === 'q' || w[i - 1] === 'g')) continue;
    if (m[i]) {
      const base = PLAIN[c] || (c === 'y' ? 'i' : c);
      const weakI = base === 'i' && !ACCENTED.includes(c) && (c === 'y' || (i !== sIdx && w[i - 1] !== 'u')) && ns.some((g) => g.length > 1 && g.includes(i));
      if (weakI && inNucleusWithNext.has(i)) { t.push({ s: 'й', g: true, i }); continue; }
      if (weakI) { t.push({ s: 'й', i }); continue; }
      const map = { a: 'а', e: 'е', i: I, o: 'о', u: 'у' };
      t.push({ s: map[base], v: true, i });
      continue;
    }
    switch (c) {
      case 'c':
        if (n === 'h') { push('ч'); i++; } else push(isFront(n) ? 'с' : 'к');
        break;
      case 'q': case 'k': push('к'); break;
      case 'g': push(isFront(n) ? 'х' : lang === 'uk' ? 'ґ' : 'г'); break;
      case 'j': push('х'); break;
      case 'h': break;
      case 'l':
        if (n === 'l') { push('й', { g: true }); i++; } else push(isV(n) ? 'л' : 'ль');
        break;
      case 'y': push('й', { g: true }); break;
      case 'ñ': push('н'); push('й', { g: true, p: true }); break;
      case 'r': if (n === 'r') { push('рр'); i++; } else push(i === 0 || 'nls'.includes(w[i - 1]) ? 'рр' : 'р'); break;
      case 'b': case 'v': push('б'); break;
      case 'z': case 's': push('с'); break;
      case 'x': push('кс'); break;
      case 'w': push('у'); break;
      default: push({ d: 'д', t: 'т', p: 'п', f: 'ф', m: 'м', n: 'н' }[c] || c);
    }
  }

  // Merge glide + vowel into iotated letters; Russian e → э after a vowel or at the start.
  const out = [];
  for (let k = 0; k < t.length; k++) {
    const tok = t[k];
    const nx = t[k + 1];
    if (tok.g && nx && nx.v) {
      const before = out[out.length - 1];
      const afterCons = before && !before.v && before.s !== 'й';
      let s;
      if (afterCons) {
        const last = before.s[before.s.length - 1];
        const soft = tok.p ? (lang === 'uk' ? '' : 'ь') : SOFTABLE.includes(last) ? 'ь' : lang === 'uk' ? 'ʼ' : 'ь';
        s = soft + (soft === 'ʼ' && nx.s === 'о' ? 'йо' : (soft === '' && nx.s === 'о' ? 'ьо' : IOT[lang][nx.s]));
      } else if (lang === 'ru' && before && nx.s === 'е') {
        s = 'йе';
      } else {
        s = IOT_START[lang][nx.s];
      }
      out.push({ s, v: true, i: nx.i });
      k++;
      continue;
    }
    if (lang === 'ru' && tok.v && tok.s === 'е') {
      const before = out[out.length - 1];
      if (!before || before.v) { out.push({ ...tok, s: 'э' }); continue; }
    }
    if (lang === 'uk' && tok.v && w[tok.i] === 'í' && out[out.length - 1]?.v) { out.push({ ...tok, s: 'ї' }); continue; }
    out.push(tok);
  }
  return out.map((x) => (x.i === stress && x.v ? x.s + STRESS : x.s)).join('');
}

// Transliterates a word or a whole phrase; punctuation is kept, ¿ and ¡ are dropped.
export function translit(text, lang = 'uk') {
  const L = lang === 'ru' ? 'ru' : 'uk';
  return text.replace(/[¿¡]/g, '').replace(/[a-záéíóúüñ]+/gi, (w) => word(w, L));
}

// Splits one Spanish word into syllables: ma-ña-na, gra-cias, ins-ti-tu-to, gui-ta-rra.
const INSEPARABLE = new Set(['pr', 'br', 'tr', 'dr', 'cr', 'gr', 'fr', 'pl', 'bl', 'cl', 'gl', 'fl']);
export function syllables(word) {
  const w = word.toLowerCase();
  const ns = nuclei(w);
  if (ns.length < 2) return [word];
  const cuts = [];
  for (let k = 0; k < ns.length - 1; k++) {
    const from = ns[k][ns[k].length - 1] + 1;
    const to = ns[k + 1][0];
    // consonant units between the two nuclei; ch, ll, rr count as one, as does qu/gu with a silent u
    const units = [];
    for (let i = from; i < to; i++) {
      const two = w.slice(i, i + 2);
      if ((two === 'ch' || two === 'll' || two === 'rr' || two === 'qu' || two === 'gu') && i + 1 < to) { units.push({ at: i, s: two }); i++; }
      else units.push({ at: i, s: w[i] });
    }
    const n = units.length;
    const pair = n >= 2 ? units[n - 2].s + units[n - 1].s : '';
    let keepNext; // how many units start the next syllable
    if (n === 0) keepNext = 0;
    else if (n === 1) keepNext = 1;
    else if (n === 2) keepNext = INSEPARABLE.has(pair) ? 2 : 1;
    else keepNext = INSEPARABLE.has(pair) ? 2 : 1;
    cuts.push(n === 0 ? to : units[n - keepNext].at);
  }
  const out = [];
  let start = 0;
  for (const c of cuts) { out.push(word.slice(start, c)); start = c; }
  out.push(word.slice(start));
  return out;
}
