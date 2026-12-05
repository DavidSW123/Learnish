import { WORDS } from './data/words.js';
import { PHRASES, SITUATIONS } from './data/phrases.js';
import { LESSONS } from './data/lessons.js';
import { t, pick, LANGS, PLAN } from './data/i18n.js';
import { translit, stressIndex, nuclei } from './lib/translit.js';
import { dayStr, addDays, review, nextInterval, buildQueue, streak, AGAIN, HARD, GOOD, EASY } from './lib/srs.js';
import { conjugate, PERSONS, DRILL_VERBS } from './lib/conjugate.js';

{
  const KEY = 'espanol-rapido-v1';
  const VIEWS = ['today', 'practice', 'grammar', 'phrases', 'plan'];
  const ALL = [...WORDS, ...PHRASES];
  const BY_ID = Object.fromEntries(ALL.map((x) => [x.id, x]));
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[¿?¡!.,;:]/g, '').replace(/\s+/g, ' ').trim();
  const SPEAKER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';

  // ---------- state ----------
  const guessLang = () => { const l = (navigator.language || 'uk').slice(0, 2); return l === 'ru' || l === 'en' ? l : 'uk'; };
  const fresh = () => ({ lang: guessLang(), cards: {}, log: {}, intro: {}, extra: {}, done: [], lesson: LESSONS[0].id, sit: 'basics', mode: 'meaning',
    settings: { newPerDay: 10, deck: 'words', translit: true, autoplay: true, rate: 0.9 } });
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      if (raw && raw.cards) { const f = fresh(); return { ...f, ...raw, settings: { ...f.settings, ...raw.settings } }; }
    } catch { /* storage unavailable */ }
    return fresh();
  }
  let S = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* ignore */ } };
  const L = () => S.lang;
  const tr = (k) => t(k, L());

  // ---------- speech ----------
  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
  let voice = null;
  const pickVoice = () => {
    const vs = synth ? synth.getVoices() : [];
    voice = vs.find((v) => /^es[-_]ES/i.test(v.lang)) || vs.find((v) => /^es/i.test(v.lang)) || null;
  };
  if (synth) { pickVoice(); synth.addEventListener?.('voiceschanged', pickVoice); }
  function say(text) {
    if (!synth) return;
    try {
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/\.\.\./g, ' '));
      u.lang = 'es-ES';
      if (voice) u.voice = voice;
      u.rate = S.settings.rate;
      synth.speak(u);
    } catch { /* blocked */ }
  }
  const sayBtn = (text, icon = false) => synth
    ? `<button type="button" class="say${icon ? ' icon' : ''}" data-say="${esc(text)}" aria-label="${esc(tr('listen'))}">${SPEAKER}${icon ? '' : esc(tr('listen'))}</button>` : '';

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
  const meaning = (it) => it[L()];
  const others = (it) => LANGS.filter((x) => x.id !== L()).map((x) => it[x.id]).join(' · ');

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
        <a class="btn alt" href="#practice" style="text-decoration:none;display:inline-flex;align-items:center">${esc(tr('practice'))}</a></div></div>`;
    } else {
      const it = BY_ID[id];
      const c = S.cards[id];
      const prod = production(id);
      const long = it.es.length > 22 ? ' long' : '';
      const spanish = `<div class="es${long}">${esHTML(it.es)}</div>${trHTML(it.es)}`;
      const front = prod
        ? `<div class="hint">${esc(tr('howSay'))}</div><div class="prompt">${esc(meaning(it))}</div>`
        : `${spanish}<div>${sayBtn(it.es)}</div>`;
      const back = !revealed ? '' : prod
        ? `<div class="back">${spanish}<div>${sayBtn(it.es)}</div></div>`
        : `<div class="back"><div class="main">${esc(meaning(it))}</div><div class="alt">${esc(others(it))}</div></div>`;
      const grades = [AGAIN, HARD, GOOD, EASY].map((g, k) => `<button type="button" class="g${g}" data-grade="${g}">${esc(tr(['again', 'hard', 'good', 'easy'][k]))}<small>${esc(ivLabel(nextInterval(c, g)))}</small></button>`).join('');
      card = `<div class="flash" aria-live="polite">
        ${c ? '' : `<span class="tag">${esc(tr('newCard'))}</span>`}
        <div class="front">${front}${revealed ? '' : `<div class="hint">${esc(tr('sayFirst'))}</div>`}</div>${back}
        ${revealed ? `<div class="grades">${grades}</div>` : `<button type="button" class="reveal" data-act="reveal">${esc(tr('showAnswer'))}</button>`}
      </div><p class="kbd">${revealed ? '1 · 2 · 3 · 4' : 'Space / Enter'}</p>`;
    }
    $('v-today').innerHTML = `<div class="today"><div>
      <div class="counts"><span>${esc(tr('left'))}: <b>${queue.length}</b></span><span>${esc(tr('newCard'))}: <b>${newLeft}</b></span></div>
      ${card}${synth ? '' : `<p class="hint">${esc(tr('noVoice'))}</p>`}</div>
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
    return `<div class="panel ringrow">
        <svg class="ring" viewBox="0 0 112 112" role="img" aria-label="${esc(tr('doneToday'))}: ${done}">
          <circle cx="56" cy="56" r="${R}" fill="none" stroke="var(--line)" stroke-width="12"/>
          <circle cx="56" cy="56" r="${R}" fill="none" stroke="var(--blue)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C * frac} ${C}" transform="rotate(-90 56 56)"/>
          <text x="56" y="64" text-anchor="middle">${done}</text></svg>
        <div class="kv"><span>${esc(tr('doneToday'))}</span><b>${done} / ${total}</b><span>${esc(tr('streak'))}: <strong>${streak(S.log, today)}</strong></span></div>
      </div>
      <div class="panel"><div class="meter"><i style="width:${pct(mastered)};background:var(--green)"></i><i style="width:${pct(learning)};background:var(--blue)"></i></div>
        <div class="legend"><span><i class="dot" style="background:var(--green)"></i>${esc(tr('mastered'))} <b>${mastered}</b></span>
        <span><i class="dot" style="background:var(--blue)"></i>${esc(tr('learning'))} <b>${learning}</b></span>
        <span class="muted">${ALL.length} ${esc(tr('ofWords'))}</span></div></div>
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
  const MODES = [['meaning', 'mMeaning'], ['reverse', 'mReverse'], ['listen', 'mListen'], ['spell', 'mSpell'], ['conj', 'mConj']];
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
      return { mode, verb, p, gloss: w ? meaning(w) : '', answer: conjugate(verb)[p] };
    }
    const it = shuffle(pool())[0];
    const key = mode === 'meaning' ? L() : 'es';
    const opts = mode === 'spell' ? null : shuffle([it[key], ...distractors(it, key)]);
    return { mode, it, opts, answer: it[key] };
  }
  function startRound() { P = { n: 10, i: 0, res: [], q: newQuestion(), picked: null, typed: '' }; }

  function renderPractice() {
    if (!P || P.q.mode !== S.mode && P.picked === null) startRound();
    const modes = MODES.map(([m, k]) => `<button type="button" class="chip" data-mode="${m}" aria-pressed="${S.mode === m}">${esc(tr(k))}</button>`).join('');
    const pips = Array.from({ length: P.n }, (_, i) => `<i class="${i < P.res.length ? (P.res[i] ? 'ok' : 'no') : i === P.i ? 'cur' : ''}"></i>`).join('');
    let body;
    if (P.i >= P.n) {
      const ok = P.res.filter(Boolean).length;
      body = `<div class="qtext"><div class="es">${ok} / ${P.n}</div><h2>${esc(tr('roundDone'))}</h2>
        <button class="btn" type="button" data-act="round">${esc(tr('again10'))}</button></div>`;
    } else {
      const q = P.q;
      const answered = P.picked !== null;
      let prompt; let input;
      if (q.mode === 'meaning') prompt = `<div class="hint">${esc(tr('qMeaning'))}</div><div class="es">${esHTML(q.it.es)}</div>${trHTML(q.it.es)}${sayBtn(q.it.es)}`;
      if (q.mode === 'reverse') prompt = `<div class="hint">${esc(tr('qReverse'))}</div><div class="prompt">${esc(meaning(q.it))}</div>`;
      if (q.mode === 'listen') prompt = `<div class="hint">${esc(tr('qListen'))}</div>${synth ? `<button type="button" class="say" data-say="${esc(q.it.es)}" style="min-height:72px;padding:0 28px;font-size:18px">${SPEAKER}${esc(tr('replay'))}</button>` : `<p>${esc(tr('noVoice'))}</p>`}`;
      if (q.mode === 'spell') prompt = `<div class="hint">${esc(tr('qSpell'))}</div><div class="prompt">${esc(meaning(q.it))}</div>`;
      if (q.mode === 'conj') prompt = `<div class="hint">${esc(tr('qConj'))}</div><div class="prompt">${esc(PERSONS[q.p])} · <span class="es" style="font-size:inherit">${esc(q.verb)}</span></div>${q.gloss ? `<div class="hint">${esc(q.gloss)}</div>` : ''}`;
      if (q.opts) {
        input = `<div class="opts">${q.opts.map((o) => {
          const cls = answered ? (o === q.answer ? ' ok' : o === P.picked ? ' no' : '') : '';
          return `<button type="button" class="opt${cls}" data-opt="${esc(o)}" ${answered ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div>`;
      } else {
        input = `<form class="typed" id="typedForm" autocomplete="off"><input id="typedIn" value="${esc(P.typed)}" ${answered ? 'disabled' : ''} lang="es" spellcheck="false" autocapitalize="off">
          ${answered ? '' : `<button class="btn" type="submit">${esc(tr('check'))}</button>`}</form>
          ${answered ? '' : `<div class="accents">${['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü'].map((c) => `<button type="button" data-acc="${c}">${c}</button>`).join('')}</div><p class="hint">${esc(tr('accentsOptional'))}</p>`}`;
      }
      let fb = '';
      if (answered) {
        const ok = P.res[P.res.length - 1];
        fb = `<div class="feedback ${ok ? 'ok' : 'no'}">${ok ? esc(tr('right')) : `${esc(tr('wrong'))}: ${esc(q.answer)}`}${P.note ? ` · ${esc(P.note)}` : ''}
          ${q.it ? `<div class="small" style="font-weight:500;margin-top:4px">${esc(q.it.es)} — ${esc(meaning(q.it))}</div>` : ''}</div>`;
      }
      body = `<div class="qtext">${prompt}</div>${input}${fb}
        <div class="qfoot"><span class="hint">${esc(tr('score'))}: ${Math.min(P.i + 1, P.n)} / ${P.n}</span>
        ${answered ? `<button class="btn" type="button" data-act="next" id="nextBtn">${esc(tr('next'))}</button>` : ''}</div>`;
    }
    $('v-practice').innerHTML = `<div class="modes" role="group">${modes}</div><div class="quiz"><div class="qcard"><div class="pips">${pips}</div>${body}</div>
      <p class="hint">${esc(tr('poolNote'))}</p></div>`;
  }
  function answer(given) {
    const q = P.q;
    let ok;
    P.note = '';
    if (q.opts) ok = given === q.answer;
    else {
      const g = norm(given), a = norm(q.answer);
      const bare = a.replace(/^(el|la|los|las) /, '');
      ok = g === a || (g === bare && bare !== a);
      if (ok && g !== a) P.note = `${tr('withArticle')}: ${q.answer}`;
    }
    P.picked = given;
    P.res.push(ok);
    renderPractice();
    if (q.it && (q.mode === 'reverse' || q.mode === 'spell')) say(q.it.es);
    $('nextBtn')?.focus();
  }
  function nextQuestion() {
    P.i += 1;
    P.picked = null; P.typed = ''; P.note = '';
    if (P.i < P.n) P.q = newQuestion();
    renderPractice();
    if (P.q.mode === 'listen' && P.i < P.n) say(P.q.it.es);
    $('typedIn')?.focus();
  }

  // ---------- grammar ----------
  function renderGrammar() {
    const les = LESSONS.find((x) => x.id === S.lesson) || LESSONS[0];
    const list = LESSONS.map((x) => `<li><button type="button" data-lesson="${x.id}" aria-current="${x.id === les.id}"><span class="mark${S.done.includes(x.id) ? ' on' : ''}"></span><span>${esc(x.t[L()])}</span></button></li>`).join('');
    const sel = `<select class="lessonsel" id="lessonSel" aria-label="${esc(tr('lessons'))}">${LESSONS.map((x) => `<option value="${x.id}" ${x.id === les.id ? 'selected' : ''}>${S.done.includes(x.id) ? '✓ ' : ''}${esc(x.t[L()])}</option>`).join('')}</select>`;
    const paras = les.b[L()].split('\n').map((p) => `<p>${esc(p)}</p>`).join('');
    const conj = les.conj ? `<div class="scroll"><table class="conj"><thead><tr><th></th>${les.conj.map((v) => `<th>${esc(v)}</th>`).join('')}</tr></thead><tbody>
      ${PERSONS.map((p, i) => `<tr><td>${esc(p)}</td>${les.conj.map((v) => `<td>${esc(conjugate(v)[i])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
    const idx = { uk: 1, ru: 2, en: 3 }[L()];
    const ex = `<h3>${esc(tr('examples'))}</h3><div class="scroll"><table class="ex"><tbody>${les.ex.map((e) => `<tr><td>${sayBtn(e[0], true)}</td><td><div class="esline">${esHTML(e[0])}</div>${trHTML(e[0])}</td><td>${esc(e[idx])}</td></tr>`).join('')}</tbody></table></div>`;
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
  let G = { lesson: null, picked: null };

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
    const here = n < 150 ? 0 : n < WORDS.length ? 1 : 2;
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
      <label class="check"><input type="checkbox" id="sTr" ${s.translit ? 'checked' : ''}>${esc(tr('showTr'))}</label>
      <label class="check"><input type="checkbox" id="sAuto" ${s.autoplay ? 'checked' : ''}>${esc(tr('autoplay'))}</label>
      <div class="field"><span class="lab">${esc(tr('backup'))}</span><p class="hint" style="margin:0">${esc(tr('backupNote'))}</p>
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
    ({ today: renderToday, practice: renderPractice, grammar: renderGrammar, phrases: renderPhrases, plan: renderPlan })[v]();
  }
  window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });

  // ---------- events ----------
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) { if (e.target.id === 'settings') closeSettings(); return; }
    const d = b.dataset;
    if (d.say) say(d.say);
    else if (d.lang) { S.lang = d.lang; save(); if (P && P.q.mode === 'conj') P.q.gloss = ''; render(); }
    else if (d.grade) grade(Number(d.grade));
    else if (d.mode) { S.mode = d.mode; save(); startRound(); renderPractice(); if (S.mode === 'listen') say(P.q.it.es); }
    else if (d.opt !== undefined) answer(d.opt);
    else if (d.acc) { const inp = $('typedIn'); const s = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, s) + d.acc + inp.value.slice(inp.selectionEnd ?? s); P.typed = inp.value; inp.focus(); inp.setSelectionRange(s + 1, s + 1); }
    else if (d.lesson) { S.lesson = d.lesson; save(); renderGrammar(); }
    else if (d.check !== undefined) {
      const les = LESSONS.find((x) => x.id === S.lesson) || LESSONS[0];
      G = { lesson: les.id, picked: Number(d.check) };
      if (G.picked === les.check.a && !S.done.includes(les.id)) { S.done.push(les.id); save(); }
      renderGrammar();
    } else if (d.sit) { S.sit = d.sit; query = ''; save(); renderPhrases(); }
    else if (d.act === 'reveal') reveal();
    else if (d.act === 'more') { const day = dayStr(); S.extra[day] = (S.extra[day] || 0) + 10; save(); queue = null; renderToday(); }
    else if (d.act === 'next') nextQuestion();
    else if (d.act === 'round') { startRound(); renderPractice(); }
    else if (d.act === 'retry') { G = { lesson: null, picked: null }; renderGrammar(); }
    else if (d.act === 'closeSet') closeSettings();
    else if (d.act === 'copy') {
      const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
      $('sCode').value = code;
      navigator.clipboard?.writeText(code).then(() => { $('sStatus').textContent = tr('copied'); }, () => { $('sCode').select(); });
    } else if (d.act === 'restore') {
      try {
        const data = JSON.parse(decodeURIComponent(escape(atob($('sCode').value.trim()))));
        if (!data || typeof data.cards !== 'object') throw new Error('bad');
        const f = fresh();
        S = { ...f, ...data, settings: { ...f.settings, ...data.settings } };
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
    else if (id === 'lessonSel') { S.lesson = e.target.value; save(); renderGrammar(); return; }
    else return;
    save();
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'typedIn') P.typed = e.target.value;
    if (e.target.id === 'pSearch') {
      query = e.target.value;
      const pos = e.target.selectionStart;
      renderPhrases();
      const inp = $('pSearch'); inp.focus(); inp.setSelectionRange(pos, pos);
    }
  });
  document.addEventListener('submit', (e) => {
    if (e.target.id !== 'typedForm') return;
    e.preventDefault();
    const v = $('typedIn').value.trim();
    if (v) answer(v);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('settings').hidden) { closeSettings(); return; }
    if (currentView() !== 'today' || !$('settings').hidden) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (!queue || !queue.length) return;
    if (!revealed && (e.key === ' ' || e.key === 'Enter') && !e.target.closest('button')) { e.preventDefault(); reveal(); }
    else if (revealed && ['1', '2', '3', '4'].includes(e.key)) grade(Number(e.key) - 1);
  });

  render();
}
