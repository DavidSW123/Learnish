// Spaced repetition (a compact SM-2 variant) and local-date helpers.
// A card is { e: ease, iv: interval in days, due: 'YYYY-MM-DD', r: successful reps, l: lapses }.

export const AGAIN = 0;
export const HARD = 1;
export const GOOD = 2;
export const EASY = 3;

export function dayStr(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function addDays(day, n) {
  const [y, m, d] = day.split('-').map(Number);
  return dayStr(new Date(y, m - 1, d + n));
}

export function newCard(today) {
  return { e: 2.5, iv: 0, due: today, r: 0, l: 0 };
}

// Interval in days the card would get for a grade (0 = see again today).
export function nextInterval(card, grade) {
  const c = card || newCard('');
  if (grade === AGAIN) return 0;
  if (grade === HARD) return Math.max(1, Math.round(c.iv * 1.2));
  if (grade === GOOD) {
    if (c.r === 0) return 1;
    if (c.r === 1) return 3;
    return Math.max(c.iv + 1, Math.round(c.iv * c.e));
  }
  if (c.r === 0) return 3;
  return Math.max(c.iv + 2, Math.round(c.iv * c.e * 1.3));
}

export function review(card, grade, today) {
  const c = { ...(card || newCard(today)) };
  const iv = nextInterval(c, grade);
  if (grade === AGAIN) {
    c.r = 0;
    c.l += 1;
    c.e = Math.max(1.3, c.e - 0.2);
  } else {
    c.r += 1;
    if (grade === HARD) c.e = Math.max(1.3, c.e - 0.15);
    if (grade === EASY) c.e = Math.min(3.2, c.e + 0.15);
  }
  c.e = Math.round(c.e * 100) / 100;
  c.iv = iv;
  c.due = addDays(today, iv);
  return c;
}

export function isDue(card, today) {
  return !!card && card.due <= today;
}

// Builds a study queue: due cards first, with one new card slipped in after every two reviews.
export function buildQueue(dueIds, newIds) {
  const q = [];
  let n = 0;
  dueIds.forEach((id, i) => {
    q.push(id);
    if (i % 2 === 1 && n < newIds.length) q.push(newIds[n++]);
  });
  while (n < newIds.length) q.push(newIds[n++]);
  return q;
}

// Consecutive study days ending today (or yesterday, if nothing was studied yet today).
export function streak(log, today) {
  let day = (log[today] || 0) > 0 ? today : addDays(today, -1);
  let s = 0;
  while ((log[day] || 0) > 0) {
    s += 1;
    day = addDays(day, -1);
  }
  return s;
}
