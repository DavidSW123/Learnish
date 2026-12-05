// AI conversation partner: prompt building and answer checking.
// The model gets the whole conversation each turn (the host's sample call is memoryless).

const LANG_NAME = { uk: 'Ukrainian', ru: 'Russian', en: 'English' };
const LEVELS = {
  A1: 'A1 beginner: present tense only, the 500 most common words, sentences of at most 8 words.',
  A2: 'A2 elementary: present, pretérito perfecto and ir a + infinitive, common everyday vocabulary, sentences of at most 12 words.',
  B1: 'B1 intermediate: any common tense, natural everyday Spanish, sentences of at most 20 words.',
};

export function instructions({ scene, lang, level, formal }) {
  const L = LANG_NAME[lang] || 'Ukrainian';
  return [
    'You are a Spanish conversation partner inside a language-learning app for Ukrainians who recently moved to Spain.',
    `The learner reads ${L}. Their Spanish level: ${LEVELS[level] || LEVELS.A1}`,
    `Role-play scene: ${scene}`,
    `Speak European Spanish from Spain. Address the learner with ${formal ? '"usted"' : '"tú"'}.`,
    'Stay in character and keep each reply to one or two short sentences that move the scene forward, usually ending with a question.',
    'After each learner message, check their Spanish:',
    '- If it has a grammar or vocabulary mistake that a Spaniard would notice, give the natural correct version and a short explanation.',
    '- Ignore missing accent marks, missing ¿ or ¡, capital letters and final punctuation: learners often type on phones.',
    `- If the learner wrote in ${L}, Russian, Ukrainian or English instead of Spanish, give the Spanish way to say it as the correction and still answer in character.`,
    '- If the Spanish is fine, the correction is null. Do not nitpick.',
    'Answer with JSON only, no markdown, exactly this shape:',
    `{"reply": "your line in Spanish", "translation": "your line translated into ${L}", "correction": null or {"better": "correct Spanish version of what the learner meant", "note": "at most 20 words in ${L} explaining the mistake"}, "suggestions": [{"es": "a short reply the learner could give next, at their level", "tr": "its ${L} translation"}, {"es": "...", "tr": "..."}], "done": false}`,
    'Give exactly two suggestions that are different and both fit. Set "done" to true only when the scene has naturally ended; then say goodbye in "reply".',
  ].join('\n');
}

// history: [{ who: 'ai', data }, { who: 'me', text }] in order.
export function buildInput({ scene, lang, level, formal, history }) {
  const msgs = [{ role: 'user', content: `${instructions({ scene, lang, level, formal })}\n\nStart the conversation with your first line.` }];
  for (const h of history) {
    if (h.who === 'ai') msgs.push({ role: 'assistant', content: JSON.stringify(h.data) });
    else msgs.push({ role: 'user', content: `Learner: ${h.text}` });
  }
  if (msgs[msgs.length - 1].role !== 'user') throw new Error('Conversation must end with the learner');
  return msgs;
}

const str = (v, max = 400) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export function parseAnswer(text) {
  const a = text.indexOf('{');
  const b = text.lastIndexOf('}');
  if (a < 0 || b <= a) throw new Error('No JSON in answer');
  const o = JSON.parse(text.slice(a, b + 1));
  const reply = str(o.reply);
  if (!reply) throw new Error('Empty reply');
  let correction = null;
  if (o.correction && typeof o.correction === 'object' && str(o.correction.better)) {
    correction = { better: str(o.correction.better), note: str(o.correction.note) };
  }
  const suggestions = Array.isArray(o.suggestions)
    ? o.suggestions.map((s) => ({ es: str(s?.es, 200), tr: str(s?.tr, 200) })).filter((s) => s.es).slice(0, 3)
    : [];
  return { reply, translation: str(o.translation), correction, suggestions, done: o.done === true };
}
