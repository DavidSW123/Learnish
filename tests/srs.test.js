import { test } from 'node:test';
import assert from 'node:assert/strict';
import { review, nextInterval, addDays, buildQueue, streak, AGAIN, HARD, GOOD, EASY } from '../src/lib/srs.js';

const D = '2026-03-01';

test('addDays crosses month ends in local time', () => {
  assert.equal(addDays('2026-02-28', 1), '2026-03-01');
  assert.equal(addDays('2026-03-01', -1), '2026-02-28');
});

test('a new card graded Good comes back tomorrow, then in 3 days', () => {
  const c1 = review(undefined, GOOD, D);
  assert.equal(c1.due, '2026-03-02');
  const c2 = review(c1, GOOD, c1.due);
  assert.equal(c2.iv, 3);
  const c3 = review(c2, GOOD, c2.due);
  assert.equal(c3.iv, Math.round(3 * c2.e));
});

test('Again resets the card and lowers ease, never below 1.3', () => {
  let c = review(undefined, GOOD, D);
  for (let i = 0; i < 10; i++) c = review(c, AGAIN, D);
  assert.equal(c.iv, 0);
  assert.equal(c.r, 0);
  assert.equal(c.e, 1.3);
  assert.equal(c.due, D);
});

test('intervals grow with the grade', () => {
  const c = { e: 2.5, iv: 10, due: D, r: 4, l: 0 };
  const ivs = [AGAIN, HARD, GOOD, EASY].map((g) => nextInterval(c, g));
  assert.deepEqual(ivs, [0, 12, 25, 33]);
});

test('queue mixes one new card after every two reviews', () => {
  assert.deepEqual(buildQueue(['a', 'b', 'c', 'd'], ['N1', 'N2', 'N3']), ['a', 'b', 'N1', 'c', 'd', 'N2', 'N3']);
});

test('streak counts back from today or yesterday', () => {
  const log = { '2026-02-27': 5, '2026-02-28': 3 };
  assert.equal(streak(log, D), 2);
  assert.equal(streak({ ...log, [D]: 1 }, D), 3);
  assert.equal(streak({}, D), 0);
});
