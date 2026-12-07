import { WORDS } from './data/words.js';
import { PHRASES, SITUATIONS } from './data/phrases.js';
import { LESSONS } from './data/lessons.js';
import { DIALOGUES, FREE_CHAT } from './data/dialogues.js';
import { t, pick, LANGS, PLAN } from './data/i18n.js';
import { translit, stressIndex, nuclei, syllables } from './lib/translit.js';
import { soundTips } from './lib/sounds.js';
import { dayStr, addDays, review, nextInterval, buildQueue, streak, AGAIN, HARD, GOOD, EASY } from './lib/srs.js';
import { conjugate, PERSONS, DRILL_VERBS, TENSES } from './lib/conjugate.js';
import { READINGS } from './data/readings.js';
import { compare, bestOption, words as splitWords, tokens } from './lib/match.js';
import { createSpeech } from './lib/speech.js';
import { buildInput, parseAnswer } from './lib/tutor.js';
import { mergeState, sameProgress } from './lib/sync.js';
import { CLAUDE_URL } from './config.js';

{
  const KEY = 'espanol-rapido-v1';
  const inClaude = !!window.claude?.use;
  const VIEWS = ['today', 'pron', 'practice', 'dialogues', 'reading', 'grammar', 'phrases', 'plan'].filter((v) => v !== 'reading' || READINGS.length);
  const ALL = [...WORDS, ...PHRASES];
  const BY_ID = Object.fromEntries(ALL.map((x) => [x.id, x]));
  const IDX = { uk: 1, ru: 2, en: 3 };
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[¿?¡!.,;:]/g, '').replace(/\s+/g, ' ').trim();
  const SPEAKER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
  const MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';

  // Sentences for building and speaking: phrases plus the fitting replies from dialogues.
  const SENTENCES = [
    ...PHRASES,
    ...DIALOGUES.flatMap((d) => d.lines.filter((l) => !Array.isArray(l)).map((l) => {
      const o = l.opts[l.a];
      return { id: 'd:' + o[0], es: o[0], uk: o[1], ru: o[2], en: o[3] };
    })),
  ].filter((s) => { const n = splitWords(s.es).length; return n >= 3 && n <= 9; });

  // ---------- state ----------
  const guessLang = () => { const l = (navigator.language || 'uk').slice(0, 2); return l === 'ru' || l === 'en' ? l : 'uk'; };
  const fresh = () => ({ lang: guessLang(), cards: {}, log: {}, intro: {}, extra: {}, done: [], dlg: {}, lesson: LESSONS[0].id, sit: 'basics', mode: 'meaning', updated: 0,
    settings: { newPerDay: 10, deck: 'words', translit: true, autoplay: true, rate: 0.9, level: 'A1' } });
  const withDefaults = (raw) => { const f = fresh(); return { ...f, ...raw, settings: { ...f.settings, ...raw.settings } }; };
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      if (raw && raw.cards) return withDefaults(raw);
    } catch { /* storage unavailable */ }
    return fresh();
  }
  let S = load();
  const L = () => S.lang;
  const tr = (k) => t(k, L());
  const meaning = (it) => it[L()];

  // ---------- account sync (db capability, when the viewer may write their own data) ----------
  let dbRef = null;
  let dbOn = false;
  let writing = false;
  let again = false;
  let pushTimer = null;
  async function push() {
    if (!dbRef) return;
    if (writing) { again = true; return; }
    writing = true;
    try { await dbRef.set({ state: JSON.parse(JSON.stringify(S)) }); dbOn = true; }
    catch (e) { if (e?.code === 'invalid_argument' || e?.code === 'revoked' || e?.code === 'not_granted') { dbRef = null; dbOn = false; } }
    writing = false;
    if (again) { again = false; push(); }
  }
  function save(sync = true) {
    S.updated = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* ignore */ }
    if (sync && dbRef) { clearTimeout(pushTimer); pushTimer = setTimeout(push, 2500); }
  }
  async function initSync() {
    try {
      const host = window.claude;
      if (!host?.use) return;
      const [db, user] = await Promise.all([host.use('db'), host.use('user')]);
      if (!db || !user) return;
      const id = await user.id();
      if (!id) return;
      const ref = db.collection('data/users/' + id).doc('progress');
      const snap = await ref.get();
      dbRef = ref;
      const remote = snap.exists ? snap.data()?.state : null;
      if (remote && typeof remote.cards === 'object') {
        const merged = withDefaults(mergeState(S, JSON.parse(JSON.stringify(remote))));
        const changedHere = !sameProgress(merged, S);
        S = merged;
        save(false);
        if (!sameProgress(merged, remote)) push(); else dbOn = true;
        if (changedHere) { queue = null; softRender(); }
      } else if (Object.keys(S.cards).length) push();
      else dbOn = true;
    } catch { dbRef = null; }
  }

  // ---------- speech ----------
  let lastIssue = 0;
  const SP = createSpeech({
    rate: () => S.settings.rate,
    onChange: () => softRender(),
    onIssue: () => { if (Date.now() - lastIssue > 30000) { lastIssue = Date.now(); alertNote(tr('noSound'), 12000); } },
  });
  const say = (text, rate) => SP.speak(text, rate ?? null);
  const sayBtn = (text, icon = false) => (SP.canSpeak()
    ? `<button type="button" class="say${icon ? ' icon' : ''}" data-say="${esc(text)}" aria-label="${esc(tr('listen'))}">${SPEAKER}${icon ? '' : esc(tr('listen'))}</button>` : '');
  let mic = null; // { ctx, live }
  const micBtn = (ctx, big = false) => (SP.canListen()
    ? `<button type="button" class="micbtn${big ? ' big' : ''}${mic?.ctx === ctx ? ' on' : ''}" data-mic="${ctx}">${MIC}<span>${esc(mic?.ctx === ctx ? tr('listening') : tr('speak'))}</span></button>` : '');
  const micLive = (ctx) => (mic?.ctx === ctx ? `<div class="miclive" id="micLive" aria-live="polite">${esc(mic.live || '…')}</div>` : '');
  const matchHTML = (target, res) => {
    const ws = splitWords(target);
    return `<span class="said">${ws.map((w, i) => `<span class="${res.ok[i] ? 'hit' : 'miss'}">${esc(w)}</span>`).join(' ')}</span>`;
  };

  // ---------- rendering helpers ----------
  // Spanish text with the stressed vowel underlined and the article coloured by gender.
  function esHTML(es) {
    const out = esc(es).replace(/[a-záéíóúüñ]+/gi, (w) => {
      const k = nuclei(w).length > 1 ? stressIndex(w) : -1;
      return k < 0 ? w : `${w.slice(0, k)}<u>${w[k]}</u>${w.slice(k + 1)}`;
    });
    const m = es.match(/^(el|los|la|las)\s/);
    if (!m) return out;
    const cls = m[1][0] === 'e' || m[1] === 'los' ? 'art-m' : 'art-f';
    return out.replace(/^(\S+)/, `<span class="${cls}">$1</span>`);
  }
  const trHTML = (es) => (L() === 'en' || !S.settings.translit ? '' : `<div class="tr">[${esc(translit(es, L())).replace(/(.)́/g, '<u>$1</u>')}]</div>`);
  const others = (it) => LANGS.filter((x) => x.id !== L()).map((x) => it[x.id]).join(' · ');
  const editing = () => /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '');
  function softRender() { if (!editing() && $('settings').hidden) render(); }

  // ---------- header ----------
  function renderChrome() {
    document.documentElement.lang = L();
    $('tagline').textContent = tr('tagline');
    $('openSettings').textContent = tr('settings');
    $('langs').innerHTML = LANGS.map((x) => `<button type="button" data-lang="${x.id}" aria-pressed="${x.id === L()}">${x.label}</button>`).join('');
    const cur = currentView();
    $('tabs').innerHTML = VIEWS.map((v) => `<a href="#${v}" ${v === cur ? 'aria-current="page"' : ''}>${esc(tr(v))}</a>`).join('');
  }
  const currentView = () => { const h = location.hash.slice(1); return VIEWS.includes(h) ? h : 'today'; };

  // ---------- today: spaced repetition ----------
  let queue = null;
  let revealed = false;
  let cardSaid = null; // { id, text, res }
  function deckItems() {
    const d = S.settings.deck;
    if (d === 'words') return WORDS;
    if (d === 'phrases') return PHRASES;
    const out = []; let p = 0;
    WORDS.forEach((w, i) => { out.push(w); if (i % 3 === 2 && p < PHRASES.length) out.push(PHRASES[p++]); });
    return out.concat(PHRASES.slice(p));
  }
  function buildSession() {
    const today = dayStr();
    const items = deckItems();
    const due = items.filter((it) => S.cards[it.id] && S.cards[it.id].due <= today)
      .sort((a, b) => S.cards[a.id].due.localeCompare(S.cards[b.id].due)).map((it) => it.id);
    const allow = S.settings.newPerDay + (S.extra[today] || 0) - (S.intro[today] || 0);
    const news = items.filter((it) => !S.cards[it.id]).slice(0, Math.max(0, allow)).map((it) => it.id);
    queue = buildQueue(due, news);
    revealed = false;
  }
  const production = (id) => (S.cards[id]?.r || 0) >= 2;
  const ivLabel = (n) => (n === 0 ? tr('now') : `${n} ${tr('d')}`);

  function renderToday() {
    if (!queue) buildSession();
    const id = queue[0];
    const today = dayStr();
    const newLeft = queue.filter((q) => !S.cards[q]).length;
    let card;
    if (!id) {
      card = `<div class="flash done"><div class="big">${S.log[today] || 0}</div><h2>${esc(tr('doneTitle'))}</h2>
        <p class="muted" style="max-width:46ch;margin:0">${esc(tr('doneText'))}</p>
        <div class="row" style="justify-content:center"><button class="btn" type="button" data-act="more">${esc(tr('moreNew'))}</button>
        <a class="btn alt" href="#dialogues">${esc(tr('dialogues'))}</a><a class="btn alt" href="#practice">${esc(tr('practice'))}</a></div></div>`;
    } else {
      const it = BY_ID[id];
      const c = S.cards[id];
      const prod = production(id);
      const long = it.es.length > 22 ? ' long' : '';
      const spanish = `<div class="es${long}">${esHTML(it.es)}</div>${trHTML(it.es)}`;
      const said = cardSaid && cardSaid.id === id ? cardSaid : null;
      const front = prod
        ? `<div class="hint">${esc(tr('howSay'))}</div><div class="prompt">${esc(meaning(it))}</div>`
        : `${spanish}<div>${sayBtn(it.es)}</div>`;
      const back = !revealed ? '' : prod
        ? `<div class="back">${spanish}<div>${sayBtn(it.es)}</div>${said ? `<div class="saidbox">${esc(tr('youSaid'))}: «${esc(said.text)}»<br>${matchHTML(it.es, said.res)} · ${Math.round(said.res.score * 100)}%</div>` : ''}</div>`
        : `<div class="back"><div class="main">${esc(meaning(it))}</div><div class="alt">${esc(others(it))}</div></div>`;
      const grades = [AGAIN, HARD, GOOD, EASY].map((g, k) => `<button type="button" class="g${g}" data-grade="${g}">${esc(tr(['again', 'hard', 'good', 'easy'][k]))}<small>${esc(ivLabel(nextInterval(c, g)))}</small></button>`).join('');
      const actions = revealed ? `<div class="grades">${grades}</div>`
        : `<div class="revealrow"><button type="button" class="reveal" data-act="reveal">${esc(tr('showAnswer'))}</button>${prod ? micBtn('card') : ''}</div>${micLive('card')}`;
      card = `<div class="flash${revealed ? '' : ' anim'}" aria-live="polite">
        ${c ? '' : `<span class="tag">${esc(tr('newCard'))}</span>`}
        <div class="front">${front}${revealed ? '' : `<div class="hint">${esc(tr('sayFirst'))}</div>`}</div>${back}${actions}
      </div><p class="kbd">${revealed ? '1 · 2 · 3 · 4' : 'Space / Enter'}</p>`;
    }
    $('v-today').innerHTML = `<div class="today"><div>
      <div class="counts"><span>${esc(tr('left'))}: <b>${queue.length}</b></span><span>${esc(tr('newCard'))}: <b>${newLeft}</b></span></div>
      ${card}${SP.canSpeak() ? '' : `<p class="hint">${esc(tr('noVoice'))}</p>`}</div>
      <aside class="stats">${statsHTML()}</aside></div>`;
  }

  function statsHTML() {
    const today = dayStr();
    const done = S.log[today] || 0;
    const total = done + (queue ? queue.length : 0);
    const frac = total ? done / total : 1;
    const R = 46, C = 2 * Math.PI * R;
    const ids = Object.keys(S.cards);
    const mastered = ids.filter((id) => S.cards[id].iv >= 21).length;
    const learning = ids.length - mastered;
    const pct = (n) => `${(100 * n / ALL.length).toFixed(1)}%`;
    const days = Array.from({ length: 28 }, (_, i) => addDays(today, i - 27));
    const max = Math.max(10, ...days.map((d) => S.log[d] || 0));
    const cells = days.map((d) => { const n = S.log[d] || 0; const a = n ? 25 + Math.round(75 * n / max) : 0;
      return `<i class="${d === today ? 't' : ''}" title="${d}: ${n}" style="${n ? `background:color-mix(in srgb,var(--blue) ${a}%,var(--line))` : ''}"></i>`; }).join('');
    const dlgDone = DIALOGUES.filter((d) => S.dlg?.[d.id]).length;
    const readDone = READINGS.filter((r) => S.read?.[r.id]).length;
    return `<div class="panel ringrow">
        <svg class="ring" viewBox="0 0 112 112" role="img" aria-label="${esc(tr('doneToday'))}: ${done}">
          <circle cx="56" cy="56" r="${R}" fill="none" stroke="var(--line)" stroke-width="12"/>
          <circle cx="56" cy="56" r="${R}" fill="none" stroke="var(--blue)" stroke-width="12" stroke-linecap="${frac ? 'round' : 'butt'}" stroke-dasharray="${C * frac} ${C}" transform="rotate(-90 56 56)"/>
          <text x="56" y="64" text-anchor="middle">${done}</text></svg>
        <div class="kv"><span>${esc(tr('doneToday'))}</span><b>${done} / ${total}</b><span>${esc(tr('streak'))}: <strong>${streak(S.log, today)}</strong></span></div>
      </div>
      <div class="panel"><div class="meter"><i style="width:${pct(mastered)};background:var(--green)"></i><i style="width:${pct(learning)};background:var(--blue)"></i></div>
        <div class="legend"><span><i class="dot" style="background:var(--green)"></i>${esc(tr('mastered'))} <b>${mastered}</b></span>
        <span><i class="dot" style="background:var(--blue)"></i>${esc(tr('learning'))} <b>${learning}</b></span>
        <span class="muted">${ALL.length} ${esc(tr('ofWords'))}</span></div>
        <div class="legend"><span>${esc(tr('dialogues'))} <b>${dlgDone} / ${DIALOGUES.length}</b></span><span>${esc(tr('lessons'))} <b>${S.done.length} / ${LESSONS.length}</b></span><span>${esc(tr('reading'))} <b>${readDone} / ${READINGS.length}</b></span></div></div>
      <div class="panel"><h3>${esc(tr('last4'))}</h3><div class="cal">${cells}</div></div>`;
  }

  function grade(g) {
    const id = queue.shift();
    const today = dayStr();
    if (!S.cards[id]) S.intro[today] = (S.intro[today] || 0) + 1;
    S.cards[id] = review(S.cards[id], g, today);
    S.log[today] = (S.log[today] || 0) + 1;
    if (g === AGAIN) queue.splice(Math.min(3, queue.length), 0, id);
    save();
    revealed = false;
    cardSaid = null;
    renderToday();
    const nx = queue[0];
    if (nx && S.settings.autoplay && !production(nx)) say(BY_ID[nx].es);
  }
  function reveal() {
    revealed = true;
    renderToday();
    const id = queue[0];
    if (id && S.settings.autoplay && production(id)) say(BY_ID[id].es);
  }

  // ---------- practice ----------
  const MODES = [['meaning', 'mMeaning'], ['reverse', 'mReverse'], ['listen', 'mListen'], ['spell', 'mSpell'], ['build', 'mBuild'], ['speak', 'mSpeak'], ['conj', 'mConj']];
  let P = null;
  function pool() {
    const seen = WORDS.filter((w) => S.cards[w.id]);
    return seen.length >= 8 ? seen : WORDS.slice(0, 40);
  }
  function distractors(it, key) {
    const same = shuffle(WORDS.filter((w) => w.tag === it.tag && w[key] !== it[key]));
    const rest = shuffle(WORDS.filter((w) => w.tag !== it.tag && w[key] !== it[key]));
    const out = [];
    for (const w of [...same, ...rest]) { if (!out.includes(w[key])) out.push(w[key]); if (out.length === 3) break; }
    return out;
  }
  function newQuestion() {
    const mode = S.mode;
    if (mode === 'conj') {
      const verb = DRILL_VERBS[Math.floor(Math.random() * DRILL_VERBS.length)];
      const p = Math.floor(Math.random() * 6);
      const w = WORDS.find((x) => x.es === verb);
      const tense = TENSES.includes(S.tense) ? S.tense : 'pres';
      return { mode, verb, p, tense, gloss: w ? meaning(w) : '', answer: conjugate(verb, tense)[p] };
    }
    if (mode === 'build') {
      const it = shuffle(SENTENCES)[0];
      const own = splitWords(it.es);
      const lower = new Set(own.map((w) => w.toLowerCase()));
      const extra = shuffle(SENTENCES.flatMap((s) => splitWords(s.es)).filter((w) => !lower.has(w.toLowerCase()) && w.length > 2)).slice(0, 2);
      return { mode, it, tiles: shuffle([...own, ...extra]), placed: [], answer: it.es };
    }
    if (mode === 'speak') {
      const it = shuffle(SENTENCES.filter((s) => splitWords(s.es).length <= 7))[0];
      return { mode, it, answer: it.es, said: null };
    }
    const it = shuffle(pool())[0];
    const key = mode === 'meaning' ? L() : 'es';
    const opts = mode === 'spell' ? null : shuffle([it[key], ...distractors(it, key)]);
    return { mode, it, opts, answer: it[key] };
  }
  function startRound() { P = { n: 10, i: 0, res: [], q: newQuestion(), picked: null, typed: '' }; }

  function renderPractice() {
    if (!P || (P.picked === null && (P.q.mode !== S.mode || (P.q.mode === 'conj' && P.q.tense !== (S.tense || 'pres'))))) startRound();
    const tenses = S.mode === 'conj' ? `<div class="chips tenses" role="group" aria-label="${esc(tr('tense'))}">${TENSES.map((tn) => `<button type="button" class="chip small" data-tense="${tn}" aria-pressed="${(S.tense || 'pres') === tn}">${esc(tr('t_' + tn))}</button>`).join('')}</div>` : '';
    const modes = MODES.filter(([m]) => m !== 'speak' || SP.canListen() || S.mode === 'speak')
      .map(([m, k]) => `<button type="button" class="chip" data-mode="${m}" aria-pressed="${S.mode === m}">${esc(tr(k))}</button>`).join('');
    const pips = Array.from({ length: P.n }, (_, i) => `<i class="${i < P.res.length ? (P.res[i] ? 'ok' : 'no') : i === P.i ? 'cur' : ''}"></i>`).join('');
    let body;
    if (P.i >= P.n) {
      const ok = P.res.filter(Boolean).length;
      body = `<div class="qtext"><div class="es">${ok} / ${P.n}</div><h2>${esc(tr('roundDone'))}</h2>
        <button class="btn" type="button" data-act="round">${esc(tr('again10'))}</button></div>`;
    } else {
      const q = P.q;
      const answered = P.picked !== null;
      let prompt = ''; let input = '';
      if (q.mode === 'meaning') prompt = `<div class="hint">${esc(tr('qMeaning'))}</div><div class="es">${esHTML(q.it.es)}</div>${trHTML(q.it.es)}${sayBtn(q.it.es)}`;
      if (q.mode === 'reverse') prompt = `<div class="hint">${esc(tr('qReverse'))}</div><div class="prompt">${esc(meaning(q.it))}</div>`;
      if (q.mode === 'listen') prompt = `<div class="hint">${esc(tr('qListen'))}</div>${SP.canSpeak() ? `<button type="button" class="say" data-say="${esc(q.it.es)}" style="min-height:72px;padding:0 28px;font-size:18px">${SPEAKER}${esc(tr('replay'))}</button>` : `<p>${esc(tr('noVoice'))}</p>`}`;
      if (q.mode === 'spell') prompt = `<div class="hint">${esc(tr('qSpell'))}</div><div class="prompt">${esc(meaning(q.it))}</div>`;
      if (q.mode === 'conj') prompt = `<div class="hint">${esc(tr('qConjT'))}: <b>${esc(tr('t_' + q.tense))}</b></div><div class="prompt">${esc(PERSONS[q.p])} · <span class="es" style="font-size:inherit">${esc(q.verb)}</span></div>${q.gloss ? `<div class="hint">${esc(q.gloss)}</div>` : ''}`;
      if (q.mode === 'build') {
        prompt = `<div class="hint">${esc(tr('qBuild'))}</div><div class="prompt">${esc(meaning(q.it))}</div>`;
        const placedSet = new Set(q.placed);
        input = `<div class="slot" aria-live="polite">${q.placed.map((k) => `<button type="button" class="tile on" data-unplace="${k}" ${answered ? 'disabled' : ''}>${esc(q.tiles[k])}</button>`).join('') || '<span class="hint">…</span>'}</div>
          <div class="bank">${q.tiles.map((w, k) => (placedSet.has(k) ? `<span class="tile ghost">${esc(w)}</span>` : `<button type="button" class="tile" data-place="${k}" ${answered ? 'disabled' : ''}>${esc(w)}</button>`)).join('')}</div>
          ${answered ? '' : `<div class="row" style="margin-top:12px"><button class="btn" type="button" data-act="buildCheck" ${q.placed.length ? '' : 'disabled'}>${esc(tr('check'))}</button><button class="btn alt" type="button" data-act="buildClear">${esc(tr('clear'))}</button></div>`}`;
      }
      if (q.mode === 'speak') {
        prompt = `<div class="hint">${esc(tr('qSpeak'))}</div><div class="es long">${esHTML(q.it.es)}</div>${trHTML(q.it.es)}<div class="hint">${esc(meaning(q.it))}</div>${sayBtn(q.it.es)}`;
        input = SP.canListen() ? `<div class="center">${micBtn('speak', true)}${micLive('speak')}</div>` : `<p class="note">${esc(tr('micDenied'))}</p>`;
        if (q.said) {
          const good = q.said.res.score >= 0.8;
          input += `<div class="feedback ${good ? 'ok' : 'no'}">${esc(tr('youSaid'))}: «${esc(q.said.text)}»<div class="big-said">${matchHTML(q.it.es, q.said.res)}</div>
            ${esc(tr('match'))}: ${Math.round(q.said.res.score * 100)}% · ${esc(good ? tr('speakGood') : tr('speakTry'))}</div>`;
        }
      }
      if (q.opts) {
        input = `<div class="opts">${q.opts.map((o) => {
          const cls = answered ? (o === q.answer ? ' ok' : o === P.picked ? ' no' : '') : '';
          return `<button type="button" class="opt${cls}" data-opt="${esc(o)}" ${answered ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div>`;
      } else if (q.mode === 'spell' || q.mode === 'conj') {
        input = `<form class="typed" id="typedForm" autocomplete="off"><input id="typedIn" value="${esc(P.typed)}" ${answered ? 'disabled' : ''} lang="es" spellcheck="false" autocapitalize="off" aria-label="${esc(tr('qSpell'))}">
          ${answered ? '' : `<button class="btn" type="submit">${esc(tr('check'))}</button>`}</form>
          ${answered ? '' : `<div class="accents">${['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü'].map((c) => `<button type="button" data-acc="${c}">${c}</button>`).join('')}</div><p class="hint">${esc(tr('accentsOptional'))}</p>`}`;
      }
      let fb = '';
      if (answered && q.mode !== 'speak') {
        const ok = P.res[P.res.length - 1];
        fb = `<div class="feedback ${ok ? 'ok' : 'no'}">${ok ? esc(tr('right')) : `${esc(tr('wrong'))}: ${esc(q.answer)}`}${P.note ? ` · ${esc(P.note)}` : ''}
          ${q.it ? `<div class="small" style="font-weight:500;margin-top:4px">${esc(q.it.es)} — ${esc(meaning(q.it))}</div>` : ''}</div>`;
      }
      body = `<div class="qtext">${prompt}</div>${input}${fb}
        <div class="qfoot"><span class="hint">${esc(tr('score'))}: ${Math.min(P.i + 1, P.n)} / ${P.n}</span>
        ${answered ? `<button class="btn" type="button" data-act="next" id="nextBtn">${esc(tr('next'))}</button>` : ''}</div>`;
    }
    $('v-practice').innerHTML = `<div class="modes" role="group">${modes}</div>${tenses}<div class="quiz"><div class="qcard"><div class="pips">${pips}</div>${body}</div>
      ${['meaning', 'reverse', 'listen', 'spell'].includes(S.mode) ? `<p class="hint">${esc(tr('poolNote'))}</p>` : ''}</div>`;
  }
  function answer(given) {
    const q = P.q;
    let ok;
    P.note = '';
    if (q.opts) ok = given === q.answer;
    else if (q.mode === 'build') ok = tokens(given).join(' ') === tokens(q.answer).join(' ');
    else {
      const g = norm(given), a = norm(q.answer);
      const bare = a.replace(/^(el|la|los|las) /, '');
      ok = g === a || (g === bare && bare !== a);
      if (ok && g !== a) P.note = `${tr('withArticle')}: ${q.answer}`;
    }
    P.picked = given;
    P.res.push(ok);
    renderPractice();
    if (q.it && ['reverse', 'spell', 'build'].includes(q.mode)) say(q.it.es);
    $('nextBtn')?.focus();
  }
  function nextQuestion() {
    P.i += 1;
    P.picked = null; P.typed = ''; P.note = '';
    if (P.i < P.n) P.q = newQuestion();
    renderPractice();
    if (P.i < P.n && P.q.mode === 'listen') say(P.q.it.es);
    $('typedIn')?.focus();
  }

  // ---------- dialogues: scripted role-plays and the AI partner ----------
  let D = null; // scripted: { id, pos, picks, wrong, mistakes, tr }
  let A = null; // AI: { scene, formal, history, busy, error, tr, done }
  let sample = null;
  let aiState = 'wait'; // wait | on | off
  const dlgById = (id) => DIALOGUES.find((d) => d.id === id);

  function renderDialogues() {
    if (A) return renderAI();
    if (D) return renderScript();
    const cards = DIALOGUES.map((d) => {
      const best = S.dlg?.[d.id];
      return `<li class="scene"><div><h3>${esc(d.t[L()])}${best ? ` <span class="okmark">✓</span>` : ''}</h3><p>${esc(d.d[L()])}</p></div>
        <div class="row"><button class="btn" type="button" data-dlg="${d.id}">${esc(tr('start'))}</button>
        ${aiState === 'on' ? `<button class="btn alt" type="button" data-ai="${d.id}">${esc(tr('withAI'))}</button>` : ''}</div></li>`;
    }).join('');
    const free = aiState === 'on' ? `<li class="scene ai"><div><h3>${esc(FREE_CHAT.t[L()])}</h3><p>${esc(FREE_CHAT.d[L()])}</p></div>
      <div class="row"><button class="btn" type="button" data-ai="free">${esc(tr('withAI'))}</button></div></li>` : '';
    $('v-dialogues').innerHTML = `<h2>${esc(tr('dialogues'))}</h2><p class="muted lead">${esc(tr('dlgLead'))}${aiState === 'on' ? ' ' + esc(tr('aiLead')) : ''}</p>
      ${aiState === 'off' && inClaude ? `<p class="hint">${esc(tr('aiOff'))}</p>` : ''}
      ${aiState === 'off' && !inClaude && CLAUDE_URL ? `<p class="note aink">${esc(tr('aiElsewhere'))} <a href="${esc(CLAUDE_URL)}" target="_blank" rel="noopener">${esc(tr('openClaude'))}</a></p>` : ''}
      <ul class="scenes">${free}${cards}</ul>`;
  }

  const bubble = (who, es, trText, key, open, extra = '') => `<div class="msg ${who}">
      <div class="bub"><div class="esline">${esHTML(es)}</div>${who === 'npc' ? trHTML(es) : ''}
        ${open ? `<div class="mean">${esc(trText)}</div>` : ''}
        <div class="bubtools">${sayBtn(es, true)}${trText ? `<button type="button" class="linkbtn" data-trkey="${esc(key)}" aria-pressed="${open}">${esc(tr('tapTr'))}</button>` : ''}</div>
      </div>${extra}</div>`;

  function renderScript() {
    const d = dlgById(D.id);
    const n = IDX[L()];
    let log = '';
    for (let i = 0; i < D.pos; i++) {
      const line = d.lines[i];
      if (Array.isArray(line)) log += bubble('npc', line[0], line[n], `s${i}`, D.tr.has(`s${i}`));
      else { const o = line.opts[D.picks[i]]; log += bubble('me', o[0], o[n], `s${i}`, D.tr.has(`s${i}`)); }
    }
    const cur = d.lines[D.pos];
    let turn = '';
    if (cur && !Array.isArray(cur)) {
      const wrong = D.wrong;
      turn = `<div class="turn"><div class="hint">${esc(tr('yourTurn'))}</div><div class="choices">${cur.opts.map((o, k) => wrong.has(k)
        ? `<div class="choice no"><div class="esline">${esc(o[0])}</div><div class="mean">${esc(tr('notFit'))}: ${esc(o[n])}</div></div>`
        : `<button type="button" class="choice" data-pick="${k}"><span class="esline">${esHTML(o[0])}</span></button>`).join('')}</div>
        ${SP.canListen() ? `<div class="row microw">${micBtn('dlg')}<span class="hint">${esc(tr('micHint'))}</span></div>${micLive('dlg')}` : ''}
        ${D.heard ? `<p class="hint">${esc(tr('youSaid'))}: «${esc(D.heard)}» · ${esc(tr('notHeard'))}</p>` : ''}</div>`;
    }
    const done = D.pos >= d.lines.length;
    const end = done ? `<div class="enddlg"><h3>${esc(tr('dlgDone'))}</h3><p>${esc(tr('mistakes'))}: <b>${D.mistakes}</b></p>
      <div class="row"><button class="btn" type="button" data-dlg="${d.id}">${esc(tr('replay'))}</button>
      ${aiState === 'on' ? `<button class="btn alt" type="button" data-ai="${d.id}">${esc(tr('withAI'))}</button>` : ''}
      <button class="btn alt" type="button" data-act="dlgBack">${esc(tr('backToList'))}</button></div></div>` : '';
    $('v-dialogues').innerHTML = `<div class="chathead"><button class="btn alt" type="button" data-act="dlgBack">← ${esc(tr('backToList'))}</button>
      <div><h2>${esc(d.t[L()])}</h2><p class="muted">${esc(d.d[L()])}</p></div></div>
      <div class="chat" id="chatLog">${log}${turn}${end}</div>`;
    $('chatLog').lastElementChild?.scrollIntoView({ block: 'nearest' });
  }
  function startScript(id) {
    A = null;
    D = { id, pos: 1, picks: {}, wrong: new Set(), mistakes: 0, tr: new Set(), heard: '' };
    renderDialogues();
    say(dlgById(id).lines[0][0]);
  }
  function pickOption(k) {
    const d = dlgById(D.id);
    const cur = d.lines[D.pos];
    D.heard = '';
    if (k !== cur.a) {
      if (!D.wrong.has(k)) D.mistakes += 1;
      D.wrong.add(k);
      renderScript();
      return;
    }
    D.picks[D.pos] = k;
    D.wrong = new Set();
    D.pos += 1;
    const npc = d.lines[D.pos];
    if (npc && Array.isArray(npc)) D.pos += 1;
    if (D.pos >= d.lines.length) {
      const prev = S.dlg[d.id];
      S.dlg[d.id] = prev === undefined ? D.mistakes : Math.min(prev, D.mistakes);
      save();
    }
    renderScript();
    say(npc && Array.isArray(npc) ? `${cur.opts[k][0]} ... ${npc[0]}` : cur.opts[k][0]);
  }

  function startAI(id) {
    D = null;
    const d = id === 'free' ? FREE_CHAT : dlgById(id);
    A = { id, scene: d, formal: id !== 'free', history: [], busy: false, error: '', tr: new Set(), done: false, draft: '' };
    renderDialogues();
    askAI();
  }
  async function askAI() {
    if (!sample || !A || A.busy) return;
    const conv = A;
    conv.busy = true;
    conv.error = '';
    renderAI();
    try {
      const input = buildInput({ scene: conv.scene.ai, lang: L(), level: S.settings.level, formal: conv.formal, history: conv.history });
      const r = await sample(input, { modelTier: 'default', cache: false });
      const data = parseAnswer(r.text || '');
      conv.history.push({ who: 'ai', data });
      conv.done = data.done;
      if (S.settings.autoplay) say(data.reply);
    } catch (e) {
      if (e?.code === 'not_granted') { aiState = 'off'; A = null; }
      conv.error = tr('aiError');
    }
    conv.busy = false;
    if (A === conv && currentView() === 'dialogues') renderAI();
    else if (currentView() === 'dialogues') renderDialogues();
  }
  function sendAI(text) {
    const msg = text.trim();
    if (!msg || !A || A.busy) return;
    A.history.push({ who: 'me', text: msg });
    A.draft = '';
    askAI();
  }
  function renderAI() {
    const d = A.scene;
    let log = '';
    A.history.forEach((h, i) => {
      if (h.who === 'ai') {
        log += bubble('npc', h.data.reply, h.data.translation, `a${i}`, A.tr.has(`a${i}`));
      } else {
        const next = A.history[i + 1];
        const c = next?.who === 'ai' ? next.data.correction : null;
        const fix = c ? `<div class="fix"><b>${esc(tr('better'))}:</b> <span class="esline">${esc(c.better)}</span> ${sayBtn(c.better, true)}${c.note ? `<div class="mean">${esc(c.note)}</div>` : ''}</div>` : '';
        log += `<div class="msg me"><div class="bub"><div>${esc(h.text)}</div></div>${fix}</div>`;
      }
    });
    const last = A.history[A.history.length - 1];
    const sugg = !A.busy && last?.who === 'ai' && !A.done && last.data.suggestions.length
      ? `<div class="sugg"><span class="hint">${esc(tr('suggest'))}:</span>${last.data.suggestions.map((s) => `<button type="button" class="chip" data-sugg="${esc(s.es)}" title="${esc(s.tr)}">${esc(s.es)}<small>${esc(s.tr)}</small></button>`).join('')}</div>` : '';
    const lv = ['A1', 'A2', 'B1'].map((v) => `<option value="${v}" ${S.settings.level === v ? 'selected' : ''}>${esc(tr('lv' + v))}</option>`).join('');
    const form = A.done ? `<div class="enddlg"><h3>${esc(tr('dlgDone'))}</h3><div class="row"><button class="btn" type="button" data-ai="${A.id}">${esc(tr('newChat'))}</button>
        <button class="btn alt" type="button" data-act="dlgBack">${esc(tr('backToList'))}</button></div></div>`
      : `<form class="aiform" id="aiForm" autocomplete="off"><textarea id="aiIn" rows="2" lang="es" placeholder="${esc(tr('aiPlaceholder'))}" aria-label="${esc(tr('aiPlaceholder'))}" ${A.busy ? 'disabled' : ''}>${esc(A.draft)}</textarea>
        <div class="row">${micBtn('ai')}<button class="btn" type="submit" ${A.busy ? 'disabled' : ''}>${esc(tr('send'))}</button></div></form>${micLive('ai')}`;
    $('v-dialogues').innerHTML = `<div class="chathead"><button class="btn alt" type="button" data-act="dlgBack">← ${esc(tr('backToList'))}</button>
      <div><h2>${esc(d.t[L()])} · AI</h2><p class="muted">${esc(d.d[L()])}</p></div>
      <label class="lvl">${esc(tr('level'))} <select id="aiLevel">${lv}</select></label></div>
      <div class="chat" id="chatLog">${log}${A.busy ? `<div class="msg npc"><div class="bub typing">${esc(tr('thinking'))}</div></div>` : ''}
      ${A.error ? `<p class="note">${esc(A.error)} <button class="btn alt" type="button" data-act="aiRetry">${esc(tr('again'))}</button></p>` : ''}${sugg}</div>
      ${form}<p class="hint">${esc(tr('aiNote'))}</p>`;
    $('chatLog').lastElementChild?.scrollIntoView({ block: 'nearest' });
  }

  // ---------- microphone ----------
  function startMic(ctx) {
    if (mic) { SP.stop(); return; }
    let target = '';
    if (ctx === 'card') target = BY_ID[queue[0]]?.es || '';
    if (ctx === 'speak') target = P.q.it.es;
    if (ctx === 'pron') target = pronItem()?.es || '';
    mic = { ctx, live: '' };
    SP.listen({
      onPartial: (text) => { if (mic) { mic.live = text; const el = $('micLive'); if (el) el.textContent = text; } },
      onFinal: (text) => {
        if (ctx === 'card') { cardSaid = { id: queue[0], text, res: compare(target, text) }; revealed = true; }
        if (ctx === 'speak' && P.q.mode === 'speak') {
          const first = !P.q.said;
          P.q.said = { text, res: compare(target, text) };
          if (first) { P.picked = text; P.res.push(P.q.said.res.score >= 0.8); }
        }
        if (ctx === 'dlg' && D) {
          const cur = dlgById(D.id).lines[D.pos];
          const k = cur && !Array.isArray(cur) ? bestOption(cur.opts.map((o) => o[0]), text) : -1;
          mic = null;
          if (k >= 0) { pickOption(k); return; }
          D.heard = text;
        }
        if (ctx === 'ai' && A) A.draft = `${A.draft} ${text}`.trim();
        if (ctx === 'pron') {
          const it = pronItem();
          const res = compare(target, text);
          PR.said[it.id] = { text, res };
          if (res.score >= 0.8 && !S.pronOk?.[it.id]) { S.pronOk = { ...(S.pronOk || {}), [it.id]: 1 }; save(); }
        }
      },
      onEnd: (err) => {
        const was = mic;
        mic = null;
        if (err === 'denied' && was) { alertNote(tr('micDenied')); }
        else if (err === 'empty' && was && was.ctx === 'dlg' && D) D.heard = '';
        softRenderForce();
      },
    });
    softRenderForce();
  }
  function softRenderForce() { if ($('settings').hidden) render(); }
  let noteTimer = null;
  function alertNote(text, ms = 4000) {
    let el = $('toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); el.addEventListener('click', () => { el.hidden = true; }); document.body.append(el); }
    el.textContent = text;
    el.hidden = false;
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => { el.hidden = true; }, ms);
  }

  // ---------- pronunciation: a carousel of words to say out loud ----------
  // Only a window of cards is in the page at a time; it moves as the learner swipes.
  const WIN = 24;
  let PR = { list: null, i: 0, start: 0, said: {}, auto: false, timer: null, seed: Math.random() };
  function pronList() {
    const deck = S.pronDeck || 'all';
    if (deck === 'phrases') return PHRASES;
    if (deck === 'mine') { const mine = ALL.filter((it) => S.cards[it.id]); return mine.length ? mine : WORDS; }
    if (deck === 'hard') return WORDS.filter((w) => soundTips(w.es).some((x) => ['j', 'ge', 'lly', 'ñ', 'rr', 'z'].includes(x)));
    if (deck === 'random') { let x = Math.floor(PR.seed * 2147483646) + 1; return WORDS.map((w) => { x = (x * 16807) % 2147483647; return [x, w]; }).sort((a, b) => a[0] - b[0]).map((p) => p[1]); }
    return WORDS;
  }
  const pronItem = () => PR.list?.[PR.i];
  function sylHTML(es) {
    return es.split(/\s+/).map((w) => {
      const core = w.replace(/[^a-záéíóúüñ]/gi, '');
      if (!core) return esc(w);
      const parts = syllables(core);
      const k = nuclei(core).length > 1 ? stressIndex(core) : -1;
      let pos = 0;
      return parts.map((p) => { const on = k >= pos && k < pos + p.length; pos += p.length; return `<span class="${on ? 'syl on' : 'syl'}">${esc(p)}</span>`; }).join('<i>·</i>');
    }).join('<span class="gap"></span>');
  }
  function pronCard(it, k) {
    const said = PR.said[it.id];
    const tips = soundTips(it.es).map((x) => tr('tip_' + x)).filter(Boolean);
    const cur = k === PR.i;
    return `<article class="pcard" aria-roledescription="slide" aria-label="${k + 1} / ${PR.list.length}">
      <div class="pinner">
        ${S.pronOk?.[it.id] ? '<span class="okmark big">✓</span>' : ''}
        <div class="es${it.es.length > 18 ? ' long' : ''}">${esHTML(it.es)}</div>
        ${it.es.split(/\s+/).some((w) => nuclei(w.toLowerCase()).length > 1) ? `<div class="syls" aria-label="${esc(tr('syll'))}">${sylHTML(it.es)}</div>` : ''}
        ${L() === 'en' ? '' : `<div class="ptr">[${esc(translit(it.es, L())).replace(/(.)́/g, '<u>$1</u>')}]</div>`}
        <div class="mean">${esc(meaning(it))}</div>
        ${tips.length ? `<ul class="tips">${tips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        <div class="row pbtns">${sayBtn(it.es)}${SP.canSpeak() ? `<button type="button" class="say" data-slow="${esc(it.es)}">${SPEAKER}${esc(tr('slow'))}</button>` : ''}${cur ? micBtn('pron') : ''}</div>
        ${cur ? micLive('pron') : ''}
        ${said ? `<div class="feedback ${said.res.score >= 0.8 ? 'ok' : 'no'}">${esc(tr('youSaid'))}: «${esc(said.text)}»<div class="big-said">${matchHTML(it.es, said.res)}</div>${esc(tr('match'))}: ${Math.round(said.res.score * 100)}% · ${esc(said.res.score >= 0.8 ? tr('speakGood') : tr('speakTry'))}</div>` : ''}
      </div></article>`;
  }
  function renderPron() {
    if (!PR.list) {
      PR.list = pronList();
      const saved = S.pronI?.[S.pronDeck || 'all'] || 0;
      PR.i = Math.min(saved, PR.list.length - 1);
    }
    const n = PR.list.length;
    PR.start = Math.max(0, Math.min(PR.i - Math.floor(WIN / 3), n - WIN));
    const end = Math.min(n, PR.start + WIN);
    const decks = [['all', 'pdAll'], ['mine', 'pdMine'], ['hard', 'pdHard'], ['phrases', 'pdPhrases'], ['random', 'pdRandom']]
      .map(([v, k]) => `<option value="${v}" ${(S.pronDeck || 'all') === v ? 'selected' : ''}>${esc(tr(k))}</option>`).join('');
    const ok = Object.keys(S.pronOk || {}).length;
    const noMine = (S.pronDeck === 'mine' && !Object.keys(S.cards).length) ? `<p class="hint">${esc(tr('noMine'))}</p>` : '';
    $('v-pron').innerHTML = `<div class="pronhead"><div><h2>${esc(tr('pron'))}</h2><p class="muted lead">${esc(tr('pronLead'))}</p></div>
        <div class="pstats"><b>${ok}</b><span>${esc(tr('pronOk'))}</span></div></div>
      <div class="ptools"><label class="lvl" for="pronDeck">${esc(tr('pronDeck'))}</label><select id="pronDeck">${decks}</select>
        ${SP.canSpeak() ? `<button type="button" class="btn${PR.auto ? ' alt' : ''}" data-act="auto">${PR.auto ? esc(tr('autoStop')) : '▶ ' + esc(tr('autoStart'))}</button>` : ''}</div>
      ${PR.auto ? `<p class="hint">${esc(tr('autoHint'))}</p>` : ''}${noMine}
      <div class="pstage">
        <div class="carousel" id="pronCar" tabindex="0" aria-label="${esc(tr('pron'))}">${PR.list.slice(PR.start, end).map((it, j) => pronCard(it, PR.start + j)).join('')}</div>
        <div class="pnav"><button type="button" class="btn alt" data-pgo="-1" ${PR.i === 0 ? 'disabled' : ''}>← ${esc(tr('prev'))}</button>
          <span class="pcount" id="pronCount">${PR.i + 1} / ${n}</span>
          <button type="button" class="btn" data-pgo="1" ${PR.i >= n - 1 ? 'disabled' : ''}>${esc(tr('next'))} →</button></div>
      </div>`;
    const car = $('pronCar');
    car.scrollLeft = (PR.i - PR.start) * car.clientWidth;
    let t = null;
    car.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => settle(car), 120); }, { passive: true });
    car.addEventListener('pointerdown', () => stopAuto(), { passive: true });
  }
  function landOn(i) {
    PR.i = i;
    S.pronI = { ...(S.pronI || {}), [S.pronDeck || 'all']: i };
    save(false);
  }
  function settle(car) {
    if (!car.isConnected) return;
    const idx = PR.start + Math.round(car.scrollLeft / car.clientWidth);
    if (idx === PR.i) return;
    landOn(idx);
    if (mic) SP.stop();
    renderPron(); // re-centres the window of cards and moves the microphone to the new card
    if (S.settings.autoplay && !PR.auto) say(pronItem().es);
  }
  // Buttons, arrow keys and automatic mode move one card at once (no animation), so fast presses all count;
  // swiping uses the native scroller and settle() picks up where it stops.
  function goPron(delta) {
    const target = Math.max(0, Math.min(PR.list.length - 1, PR.i + delta));
    if (target === PR.i) return;
    if (mic) SP.stop();
    landOn(target);
    renderPron();
    if (S.settings.autoplay && !PR.auto) say(pronItem().es);
  }
  // Hands-free: say the word, leave time to repeat it, move on.
  function startAuto() {
    PR.auto = true;
    renderPron();
    const step = () => {
      if (!PR.auto || currentView() !== 'pron') return;
      const it = pronItem();
      say(it.es);
      const speakMs = (700 + 85 * it.es.length) / S.settings.rate;
      PR.timer = setTimeout(() => {
        if (!PR.auto) return;
        if (PR.i >= PR.list.length - 1) { stopAuto(); return; }
        goPron(1);
        PR.timer = setTimeout(step, 700);
      }, speakMs + 2600);
    };
    step();
  }
  function stopAuto() {
    if (!PR.auto) return;
    PR.auto = false;
    clearTimeout(PR.timer);
    if (currentView() === 'pron') renderPron();
  }
  window.addEventListener('resize', () => { const car = $('pronCar'); if (car && currentView() === 'pron') car.scrollLeft = (PR.i - PR.start) * car.clientWidth; });

  // ---------- reading: graded texts ----------
  let R = null; // { id, open: Set of line indexes showing a translation, picked: { q: option } }
  function renderReading() {
    if (!R) {
      const levels = ['A1', 'A2'].map((lv) => {
        const items = READINGS.filter((r) => r.level.startsWith(lv)).map((r) => `<li class="scene"><div><h3>${esc(r.t[L()])}${S.read?.[r.id] ? ' <span class="okmark">✓</span>' : ''}</h3>
          <p>${esc(r.lines[0][0])}</p></div><div class="row"><span class="badge">${esc(r.level)}</span><button class="btn" type="button" data-read="${esc(r.id)}">${esc(tr('readIt'))}</button></div></li>`).join('');
        return items ? `<h3 class="lvhead">${esc(tr('level'))} ${lv}</h3><ul class="scenes">${items}</ul>` : '';
      }).join('');
      $('v-reading').innerHTML = `<h2>${esc(tr('reading'))}</h2><p class="muted lead">${esc(tr('readLead'))}</p>${levels || `<p class="muted">${esc(tr('nothing'))}</p>`}`;
      return;
    }
    const r = READINGS.find((x) => x.id === R.id);
    const n = IDX[L()];
    const lines = r.lines.map((l, k) => `<p class="rline"><button type="button" class="rtext" data-rline="${k}" aria-expanded="${R.open.has(k)}"><span class="esline">${esHTML(l[0])}</span></button>${sayBtn(l[0], true)}
      ${R.open.has(k) ? `<span class="mean">${esc(l[n])}</span>` : ''}</p>`).join('');
    const qs = r.q.map((q, qi) => {
      const picked = R.picked[qi];
      return `<div class="checkq"><div class="esline" style="font-size:19px">${esHTML(q.es)}</div><div class="mean">${esc(q[L()])}</div>
        <div class="opts">${q.o.map((o, oi) => {
          const cls = picked === undefined ? '' : oi === q.a ? ' ok' : oi === picked ? ' no' : '';
          return `<button type="button" class="opt${cls}" data-rq="${qi}" data-ro="${oi}" ${picked !== undefined && picked === q.a ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div></div>`;
    }).join('');
    $('v-reading').innerHTML = `<div class="chathead"><button class="btn alt" type="button" data-act="readBack">← ${esc(tr('backToList'))}</button>
      <div><h2>${esc(r.t[L()])}</h2><p class="muted">${esc(tr('readHint'))}</p></div><span class="badge">${esc(r.level)}</span></div>
      <div class="row" style="margin-bottom:12px">${SP.canSpeak() ? `<button class="btn" type="button" data-act="readAll">${SPEAKER}${esc(tr('listenAll'))}</button>` : ''}
      <button class="btn alt" type="button" data-act="readTr">${esc(tr('allTr'))}</button></div>
      <article class="reader">${lines}</article><h3>${esc(tr('checkYourself'))}</h3>${qs}`;
  }
  function answerReading(qi, oi) {
    const r = READINGS.find((x) => x.id === R.id);
    R.picked[qi] = oi;
    if (r.q.every((q, k) => R.picked[k] === q.a) && !S.read?.[r.id]) { S.read = { ...(S.read || {}), [r.id]: true }; save(); }
    renderReading();
  }

  // ---------- grammar ----------
  let G = { lesson: null, picked: null };
  function renderGrammar() {
    const les = LESSONS.find((x) => x.id === S.lesson) || LESSONS[0];
    const list = LESSONS.map((x) => `<li><button type="button" data-lesson="${x.id}" aria-current="${x.id === les.id}"><span class="mark${S.done.includes(x.id) ? ' on' : ''}"></span><span>${esc(x.t[L()])}</span></button></li>`).join('');
    const sel = `<select class="lessonsel" id="lessonSel" aria-label="${esc(tr('lessons'))}">${LESSONS.map((x) => `<option value="${x.id}" ${x.id === les.id ? 'selected' : ''}>${S.done.includes(x.id) ? '✓ ' : ''}${esc(x.t[L()])}</option>`).join('')}</select>`;
    const paras = les.b[L()].split('\n').map((p) => `<p>${esc(p)}</p>`).join('');
    const tense = les.tense || 'pres';
    const conj = les.conj ? `<div class="scroll"><table class="conj"><caption>${esc(tr('t_' + tense))}</caption><thead><tr><th></th>${les.conj.map((v) => `<th>${esc(v)}</th>`).join('')}</tr></thead><tbody>
      ${PERSONS.map((p, i) => `<tr><td>${esc(p)}</td>${les.conj.map((v) => `<td>${esc(conjugate(v, tense)[i])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
    const ex = `<h3>${esc(tr('examples'))}</h3><div class="scroll"><table class="ex"><tbody>${les.ex.map((e) => `<tr><td>${sayBtn(e[0], true)}</td><td><div class="esline">${esHTML(e[0])}</div>${trHTML(e[0])}</td><td>${esc(e[IDX[L()]])}</td></tr>`).join('')}</tbody></table></div>`;
    const ck = les.check;
    const st = G.lesson === les.id ? G : { picked: null };
    const opts = ck.o.map((o, i) => {
      const cls = st.picked === null ? '' : i === ck.a ? ' ok' : i === st.picked ? ' no' : '';
      return `<button type="button" class="opt${cls}" data-check="${i}" ${st.picked !== null ? 'disabled' : ''}>${esc(o)}</button>`; }).join('');
    const check = `<div class="checkq"><h3>${esc(tr('checkYourself'))}${S.done.includes(les.id) ? ` · <span style="color:var(--green)">${esc(tr('passed'))}</span>` : ''}</h3>
      <div style="font-size:19px;font-weight:600">${esc(ck.q[L()])}</div><div class="opts">${opts}</div>
      ${st.picked !== null && st.picked !== ck.a ? `<button class="btn alt" type="button" data-act="retry" style="margin-top:12px">${esc(tr('again'))}</button>` : ''}</div>`;
    $('v-grammar').innerHTML = `<div class="gram"><ul class="lessonlist">${list}</ul><article class="lesson">${sel}<h2>${esc(les.t[L()])}</h2>${paras}${conj}${ex}${check}</article></div>`;
  }

  // ---------- phrases ----------
  let query = '';
  function renderPhrases() {
    const chips = SITUATIONS.map((s) => `<button type="button" class="chip" data-sit="${s.id}" aria-pressed="${!query && S.sit === s.id}">${esc(s[L()])}</button>`).join('');
    const q = norm(query);
    const list = q ? PHRASES.filter((p) => norm(`${p.es} ${p.uk} ${p.ru} ${p.en}`).includes(q)) : PHRASES.filter((p) => p.tag === S.sit);
    const items = list.map((p) => `<li>${sayBtn(p.es, true)}<div><div class="esline">${esHTML(p.es)}</div>${trHTML(p.es)}<div class="mean">${esc(meaning(p))}</div></div></li>`).join('');
    $('v-phrases').innerHTML = `<div class="ptools"><input id="pSearch" type="search" placeholder="${esc(tr('search'))}" aria-label="${esc(tr('search'))}" value="${esc(query)}"></div>
      <div class="chips" role="group">${chips}</div>
      ${!q && S.sit === 'emergency' ? `<p class="note">${esc(tr('emergencyNote'))}</p>` : ''}
      ${items ? `<ul class="plist">${items}</ul>` : `<p class="muted">${esc(tr('nothing'))}</p>`}`;
  }

  // ---------- plan ----------
  function renderPlan() {
    const n = Object.keys(S.cards).length;
    const here = n < 150 ? 0 : n < 500 ? 1 : 2;
    const stops = PLAN.steps.map((s, i) => `<div class="stop${i <= here ? ' on' : ''}${i === here ? ' here' : ''}"><span class="pin"></span><div class="line"></div>
      <h3>${esc(pick(s.when, L()))}</h3><p>${esc(pick(s.what, L()))}</p></div>`).join('');
    $('v-plan').innerHTML = `<h2>${esc(tr('planTitle'))}</h2><p class="muted" style="max-width:62ch">${esc(tr('planLead'))}</p>
      <div class="route">${stops}</div><ol class="rules">${PLAN.rules.map((r) => `<li>${esc(pick(r, L()))}</li>`).join('')}</ol>`;
  }

  // ---------- settings ----------
  let resetArmed = false;
  function renderSettings() {
    const s = S.settings;
    const opt = (v, cur, label) => `<option value="${v}" ${String(v) === String(cur) ? 'selected' : ''}>${esc(label)}</option>`;
    $('settingsBody').innerHTML = `<div class="row" style="justify-content:space-between"><h2 id="setTitle" style="margin:0">${esc(tr('settings'))}</h2>
        <button class="btn alt" type="button" data-act="closeSet">${esc(tr('close'))}</button></div>
      <div class="field"><label for="sDeck">${esc(tr('deck'))}</label><select id="sDeck">${opt('words', s.deck, tr('deckWords'))}${opt('phrases', s.deck, tr('deckPhrases'))}${opt('both', s.deck, tr('deckBoth'))}</select></div>
      <div class="field"><label for="sNew">${esc(tr('newPerDay'))}</label><select id="sNew">${[5, 10, 15, 20, 30].map((n) => opt(n, s.newPerDay, String(n))).join('')}</select></div>
      <div class="field"><label for="sRate">${esc(tr('rate'))}</label><select id="sRate">${opt(0.7, s.rate, tr('slow'))}${opt(0.9, s.rate, tr('normal'))}${opt(1, s.rate, '1×')}</select></div>
      <div class="field"><button class="btn alt" type="button" data-say="${esc(tr('testPhrase'))}">${SPEAKER}${esc(tr('testSound'))}</button>
        <p class="hint" style="margin:0">${esc(tr('noSound'))}</p></div>
      <label class="check"><input type="checkbox" id="sTr" ${s.translit ? 'checked' : ''}>${esc(tr('showTr'))}</label>
      <label class="check"><input type="checkbox" id="sAuto" ${s.autoplay ? 'checked' : ''}>${esc(tr('autoplay'))}</label>
      <div class="field"><span class="lab">${esc(tr('backup'))}</span><p class="hint" style="margin:0">${esc(dbOn ? tr('syncOn') : tr('backupNote'))}</p>
        <textarea id="sCode" aria-label="${esc(tr('backup'))}" placeholder="${esc(tr('pasteHere'))}"></textarea>
        <div class="row"><button class="btn" type="button" data-act="copy">${esc(tr('copy'))}</button><button class="btn alt" type="button" data-act="restore">${esc(tr('restore'))}</button><span class="status" id="sStatus" role="status"></span></div></div>
      <div><button class="btn alt" type="button" data-act="reset" style="color:var(--red)">${esc(resetArmed ? tr('resetSure') : tr('reset'))}</button></div>`;
  }
  const openSettings = () => { resetArmed = false; renderSettings(); $('settings').hidden = false; $('sDeck').focus(); };
  const closeSettings = () => { $('settings').hidden = true; queue = null; render(); };

  // ---------- routing ----------
  function render() {
    const v = currentView();
    renderChrome();
    VIEWS.forEach((x) => { $(`v-${x}`).hidden = x !== v; });
    ({ today: renderToday, practice: renderPractice, pron: renderPron, dialogues: renderDialogues, reading: renderReading, grammar: renderGrammar, phrases: renderPhrases, plan: renderPlan })[v]();
  }
  window.addEventListener('hashchange', () => { if (mic) SP.stop(); stopAuto(); render(); window.scrollTo(0, 0); });

  // ---------- events ----------
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) { if (e.target.id === 'settings') closeSettings(); return; }
    const d = b.dataset;
    if (d.say) say(d.say);
    else if (d.mic) startMic(d.mic);
    else if (d.lang) { S.lang = d.lang; save(); if (P && P.q.mode === 'conj') P.q.gloss = ''; render(); }
    else if (d.grade) grade(Number(d.grade));
    else if (d.mode) { S.mode = d.mode; save(); startRound(); renderPractice(); if (S.mode === 'listen') say(P.q.it.es); }
    else if (d.opt !== undefined) answer(d.opt);
    else if (d.place !== undefined) { P.q.placed.push(Number(d.place)); renderPractice(); }
    else if (d.unplace !== undefined) { P.q.placed = P.q.placed.filter((k) => k !== Number(d.unplace)); renderPractice(); }
    else if (d.acc) { const inp = $('typedIn'); const s = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, s) + d.acc + inp.value.slice(inp.selectionEnd ?? s); P.typed = inp.value; inp.focus(); inp.setSelectionRange(s + 1, s + 1); }
    else if (d.lesson) { S.lesson = d.lesson; save(); renderGrammar(); }
    else if (d.check !== undefined) {
      const les = LESSONS.find((x) => x.id === S.lesson) || LESSONS[0];
      G = { lesson: les.id, picked: Number(d.check) };
      if (G.picked === les.check.a && !S.done.includes(les.id)) { S.done.push(les.id); save(); }
      renderGrammar();
    } else if (d.sit) { S.sit = d.sit; query = ''; save(); renderPhrases(); }
    else if (d.pgo) goPron(Number(d.pgo));
    else if (d.slow) say(d.slow, 0.6);
    else if (d.act === 'auto') { PR.auto ? stopAuto() : startAuto(); }
    else if (d.tense) { S.tense = d.tense; save(); startRound(); renderPractice(); }
    else if (d.read) { R = { id: d.read, open: new Set(), picked: {} }; renderReading(); window.scrollTo(0, 0); }
    else if (d.rline !== undefined) { const k = Number(d.rline); R.open.has(k) ? R.open.delete(k) : R.open.add(k); renderReading(); }
    else if (d.rq !== undefined) { answerReading(Number(d.rq), Number(d.ro)); }
    else if (d.act === 'readBack') { R = null; renderReading(); }
    else if (d.act === 'readAll') { const r = READINGS.find((x) => x.id === R.id); say(r.lines.map((l) => l[0]).join(' ')); }
    else if (d.act === 'readTr') { const r = READINGS.find((x) => x.id === R.id); R.open = R.open.size === r.lines.length ? new Set() : new Set(r.lines.map((_, k) => k)); renderReading(); }
    else if (d.dlg) startScript(d.dlg);
    else if (d.ai) startAI(d.ai);
    else if (d.pick !== undefined) pickOption(Number(d.pick));
    else if (d.trkey) { const set = (A || D).tr; set.has(d.trkey) ? set.delete(d.trkey) : set.add(d.trkey); renderDialogues(); }
    else if (d.sugg) { if (A) { A.draft = d.sugg; renderAI(); const inp = $('aiIn'); inp?.focus(); } }
    else if (d.act === 'reveal') reveal();
    else if (d.act === 'more') { const day = dayStr(); S.extra[day] = (S.extra[day] || 0) + 10; save(); queue = null; renderToday(); }
    else if (d.act === 'next') nextQuestion();
    else if (d.act === 'round') { startRound(); renderPractice(); }
    else if (d.act === 'buildCheck') answer(P.q.placed.map((k) => P.q.tiles[k]).join(' '));
    else if (d.act === 'buildClear') { P.q.placed = []; renderPractice(); }
    else if (d.act === 'retry') { G = { lesson: null, picked: null }; renderGrammar(); }
    else if (d.act === 'dlgBack') { D = null; A = null; renderDialogues(); }
    else if (d.act === 'aiRetry') askAI();
    else if (d.act === 'closeSet') closeSettings();
    else if (d.act === 'copy') {
      const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
      $('sCode').value = code;
      navigator.clipboard?.writeText(code).then(() => { $('sStatus').textContent = tr('copied'); }, () => { $('sCode').select(); });
    } else if (d.act === 'restore') {
      try {
        const data = JSON.parse(decodeURIComponent(escape(atob($('sCode').value.trim()))));
        if (!data || typeof data.cards !== 'object') throw new Error('bad');
        S = withDefaults(data);
        save(); queue = null; renderSettings(); renderChrome(); $('sStatus').textContent = tr('restored');
      } catch { $('sStatus').textContent = tr('badCode'); $('sStatus').style.color = 'var(--red)'; }
    } else if (d.act === 'reset') {
      if (!resetArmed) { resetArmed = true; renderSettings(); return; }
      const lang = S.lang; S = fresh(); S.lang = lang; save(); queue = null; resetArmed = false; closeSettings();
    } else if (b.id === 'openSettings') openSettings();
  });
  document.addEventListener('change', (e) => {
    const id = e.target.id;
    const s = S.settings;
    if (id === 'sDeck') s.deck = e.target.value;
    else if (id === 'sNew') s.newPerDay = Number(e.target.value);
    else if (id === 'sRate') s.rate = Number(e.target.value);
    else if (id === 'sTr') s.translit = e.target.checked;
    else if (id === 'sAuto') s.autoplay = e.target.checked;
    else if (id === 'aiLevel') s.level = e.target.value;
    else if (id === 'pronDeck') { stopAuto(); S.pronDeck = e.target.value; PR.list = null; save(); renderPron(); return; }
    else if (id === 'lessonSel') { S.lesson = e.target.value; save(); renderGrammar(); return; }
    else return;
    save();
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'typedIn') P.typed = e.target.value;
    if (e.target.id === 'aiIn' && A) A.draft = e.target.value;
    if (e.target.id === 'pSearch') {
      query = e.target.value;
      const pos = e.target.selectionStart;
      renderPhrases();
      const inp = $('pSearch'); inp.focus(); inp.setSelectionRange(pos, pos);
    }
  });
  document.addEventListener('submit', (e) => {
    e.preventDefault();
    if (e.target.id === 'typedForm') { const v = $('typedIn').value.trim(); if (v) answer(v); }
    if (e.target.id === 'aiForm') sendAI($('aiIn').value);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('settings').hidden) { closeSettings(); return; }
    if (e.target.id === 'aiIn' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendAI(e.target.value); return; }
    if (currentView() === 'pron' && $('settings').hidden && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) {
      if (e.key === 'ArrowRight') { e.preventDefault(); stopAuto(); goPron(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); stopAuto(); goPron(-1); }
      return;
    }
    if (currentView() !== 'today' || !$('settings').hidden) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (!queue || !queue.length) return;
    if (!revealed && (e.key === ' ' || e.key === 'Enter') && !e.target.closest('button')) { e.preventDefault(); reveal(); }
    else if (revealed && ['1', '2', '3', '4'].includes(e.key)) grade(Number(e.key) - 1);
  });

  // ---------- start ----------
  render();
  // Installed app (GitHub Pages and other hosting): work offline. Inside Claude service workers are not allowed.
  if (!inClaude && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  if (window.claude?.use) {
    window.claude.use('sample').then((s) => { sample = s; aiState = s ? 'on' : 'off'; if (currentView() === 'dialogues') softRender(); }, () => { aiState = 'off'; });
    initSync();
  } else aiState = 'off';
}
