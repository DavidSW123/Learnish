// Compares what the learner said (or built) with the target sentence, word by word.

export function tokens(s) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zñ0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

// Original-cased words of a sentence without punctuation (for display and tiles).
export function words(s) {
  return s.replace(/[¿¡?!.,;:«»"]/g, ' ').split(/\s+/).filter(Boolean);
}

function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return d[a.length][b.length];
}

// Speech recognisers misspell long words slightly; allow one edit from 4 letters, two from 8.
const close = (a, b) => a === b || (a.length >= 4 && lev(a, b) <= (a.length >= 8 ? 2 : 1));

// Longest common subsequence over words. Returns score 0..1 and which target words were matched.
export function compare(target, said) {
  const T = tokens(target);
  const S = tokens(said);
  const L = Array.from({ length: T.length + 1 }, () => new Array(S.length + 1).fill(0));
  for (let i = T.length - 1; i >= 0; i--) {
    for (let j = S.length - 1; j >= 0; j--) {
      L[i][j] = close(T[i], S[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    }
  }
  const ok = new Array(T.length).fill(false);
  let i = 0, j = 0;
  while (i < T.length && j < S.length) {
    if (close(T[i], S[j])) { ok[i] = true; i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) i++;
    else j++;
  }
  const extra = Math.max(0, S.length - L[0][0]);
  const score = T.length ? Math.max(0, (L[0][0] - extra * 0.5) / T.length) : 0;
  return { score: Math.round(score * 100) / 100, ok };
}

// Picks the option that best matches what was said, or -1 below the threshold.
export function bestOption(options, said, threshold = 0.6) {
  let best = -1, top = 0;
  options.forEach((o, k) => {
    const { score } = compare(o, said);
    if (score > top) { top = score; best = k; }
  });
  return top >= threshold ? best : -1;
}
