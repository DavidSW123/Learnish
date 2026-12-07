// Spanish voice output and speech input, with whatever the browser or host offers.
// Output: inside Claude the host's tts, else the browser's Spanish voice (Web Speech API);
// each falls back to the other, and onIssue('silent') reports when no voice works.
// Input: the host's dictation, else the Web Speech API recogniser (Chromium, Safari).

export function createSpeech({ rate = () => 0.9, onChange = () => {}, onIssue = () => {} } = {}) {
  const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
  const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
  let esVoice = null;
  let tts = null;
  let dict = null;
  let srBlocked = false;
  let session = null; // { onPartial, onFinal, onEnd, text }

  const pickVoice = () => {
    const vs = synth ? synth.getVoices() : [];
    esVoice = vs.find((v) => /^es[-_]ES/i.test(v.lang)) || vs.find((v) => /^es/i.test(v.lang)) || null;
  };
  if (synth) {
    pickVoice();
    synth.addEventListener?.('voiceschanged', () => { pickVoice(); onChange(); });
  }

  const host = typeof window !== 'undefined' ? window.claude : null;
  if (host?.use) {
    host.use('tts').then((t) => { tts = t; if (t) onChange(); }, () => {});
    host.use('dictation').then((d) => {
      dict = d;
      if (!d) return;
      d.onPartial(({ text }) => { if (session) { session.partial = text; session.onPartial?.(session.text + ' ' + text); } });
      d.onFinal(({ text }) => {
        if (!session) return;
        session.text = `${session.text} ${text}`.trim();
        session.partial = '';
        session.onPartial?.(session.text);
        d.stop().catch(() => {});
      });
      d.onState(({ state, reason }) => {
        if (state === 'idle' && session) finish(reason === 'not_granted' ? 'denied' : null);
      });
      onChange();
    }, () => {});
  }

  function finish(error) {
    const s = session;
    session = null;
    if (!s) return;
    clearTimeout(s.timer);
    const text = `${s.text} ${s.partial || ''}`.trim();
    if (text) s.onFinal?.(text);
    s.onEnd?.(text ? null : error || 'empty');
  }

  // Keeps the utterance referenced until it ends: Chrome may otherwise drop it mid-sentence.
  let current = null;

  function speakSynth(clean) {
    if (!esVoice) pickVoice(); // Safari fills the voice list late and may never fire voiceschanged
    try {
      // Cancelling an idle engine right before speak() makes Chrome on Android drop the new utterance.
      if (synth.speaking || synth.pending) synth.cancel();
      if (synth.paused) synth.resume();
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = esVoice?.lang?.replace('_', '-') || 'es-ES';
      if (esVoice) u.voice = esVoice;
      u.rate = rateNow();
      u.volume = 1;
      let started = false;
      u.onstart = () => { started = true; };
      u.onend = () => { if (current === u) current = null; };
      u.onerror = (e) => {
        if (current === u) current = null;
        if (e.error !== 'interrupted' && e.error !== 'canceled') fallback(clean);
      };
      current = u;
      synth.speak(u);
      // Nothing started after 2.5 s: the browser has no working voice. Try the host voice, else tell the page.
      setTimeout(() => { if (!started && current === u) { current = null; synth.cancel(); fallback(clean); } }, 2500);
    } catch {
      fallback(clean);
    }
  }

  function speakHost(clean, onFail) {
    tts.speak(clean, { language: 'es', rate: Math.max(0.7, rateNow()) }).catch((e) => {
      if (e?.code === 'not_granted') { tts = null; onChange(); }
      if (e?.code !== 'viewer_stopped' && e?.code !== 'busy') onFail();
    });
  }

  let fellBack = false;
  function fallback(clean) {
    if (tts && !fellBack) { fellBack = true; speakHost(clean, () => onIssue('silent')); return; }
    onIssue('silent');
  }

  // Inside Claude the host voice is the reliable one (mobile app web views often have no system voice);
  // elsewhere the browser's own voice is used.
  // rateOverride: a one-off speed (slow listening); otherwise the learner's setting.
  let override = null;
  const rateNow = () => override ?? rate();
  function speak(text, rateOverride = null) {
    override = rateOverride;
    const clean = text.replace(/\.\.\./g, ' ').replace(/[«»]/g, '');
    fellBack = false;
    if (tts) { fellBack = true; speakHost(clean, () => (synth ? speakSynth(clean) : onIssue('silent'))); return; }
    if (synth) { speakSynth(clean); return; }
    onIssue('silent');
  }

  // Must be called straight from a click. Returns a stop function.
  function listen(handlers) {
    if (session) finish(null);
    session = { ...handlers, text: '', partial: '' };
    const s = session;
    s.timer = setTimeout(() => stop(), 15000);
    if (dict) {
      dict.start().catch((e) => {
        if (session !== s) return;
        if (e?.code === 'not_granted') dict = null;
        finish('denied');
        onChange();
      });
      return stop;
    }
    if (SR && !srBlocked) {
      const r = new SR();
      r.lang = 'es-ES';
      r.interimResults = true;
      r.continuous = false;
      r.maxAlternatives = 1;
      s.rec = r;
      r.onresult = (e) => {
        let fin = '', part = '';
        for (const res of e.results) (res.isFinal ? (fin += res[0].transcript) : (part += res[0].transcript));
        s.text = fin.trim();
        s.partial = part.trim();
        s.onPartial?.(`${s.text} ${s.partial}`.trim());
      };
      r.onerror = (e) => {
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed' || e.error === 'audio-capture') {
          srBlocked = true;
          if (session === s) finish('denied');
          onChange();
        }
      };
      r.onend = () => { if (session === s) finish(null); };
      try { r.start(); } catch { srBlocked = true; finish('denied'); onChange(); }
      return stop;
    }
    finish('denied');
    return stop;
  }

  function stop() {
    const s = session;
    if (!s) return;
    if (dict) dict.stop().catch(() => finish(null));
    else if (s.rec) { try { s.rec.stop(); } catch { finish(null); } }
    else finish(null);
  }

  return {
    speak,
    listen,
    stop,
    canSpeak: () => !!synth || !!tts,
    hasSpanishVoice: () => { if (!esVoice) pickVoice(); return !!esVoice || !!tts; },
    canListen: () => !!dict || (!!SR && !srBlocked),
    listening: () => !!session,
  };
}
