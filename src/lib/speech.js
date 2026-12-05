// Spanish voice output and speech input, with whatever the browser or host offers.
// Output: a Spanish system voice (Web Speech API), else the host's tts, else any system voice.
// Input: the host's dictation, else the Web Speech API recogniser (Chromium, Safari).

export function createSpeech({ rate = () => 0.9, onChange = () => {} } = {}) {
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

  function speak(text) {
    const clean = text.replace(/\.\.\./g, ' ').replace(/[«»]/g, '');
    if (synth && (esVoice || !tts)) {
      try {
        synth.cancel();
        const u = new SpeechSynthesisUtterance(clean);
        u.lang = 'es-ES';
        if (esVoice) u.voice = esVoice;
        u.rate = rate();
        synth.speak(u);
      } catch { /* blocked */ }
      return;
    }
    if (tts) tts.speak(clean, { language: 'es', rate: Math.max(0.7, rate()) }).catch(() => {});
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
    canListen: () => !!dict || (!!SR && !srBlocked),
    listening: () => !!session,
  };
}
