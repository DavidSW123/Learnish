// Merges two copies of the learner's progress (this device and the account copy).
// Nothing studied on either device is lost: per card the more advanced copy wins,
// per day the higher count wins, settings come from the copy saved last.

const maxByKey = (a = {}, b = {}) => {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = Math.max(out[k] || 0, v || 0);
  return out;
};

function newerCard(x, y) {
  if (!x) return y;
  if (!y) return x;
  if (x.due !== y.due) return x.due > y.due ? x : y;
  return (x.r || 0) >= (y.r || 0) ? x : y;
}

export function mergeState(local, remote) {
  if (!remote || typeof remote.cards !== 'object') return local;
  if (!local || typeof local.cards !== 'object') return remote;
  const newer = (remote.updated || 0) > (local.updated || 0) ? remote : local;
  const cards = { ...local.cards };
  for (const [id, c] of Object.entries(remote.cards)) cards[id] = newerCard(cards[id], c);
  return {
    ...local,
    ...newer,
    settings: { ...local.settings, ...newer.settings },
    cards,
    log: maxByKey(local.log, remote.log),
    intro: maxByKey(local.intro, remote.intro),
    extra: maxByKey(local.extra, remote.extra),
    done: [...new Set([...(local.done || []), ...(remote.done || [])])],
    dlg: { ...(remote.dlg || {}), ...(local.dlg || {}) },
    read: { ...(remote.read || {}), ...(local.read || {}) },
    pronOk: { ...(remote.pronOk || {}), ...(local.pronOk || {}) },
    updated: Math.max(local.updated || 0, remote.updated || 0),
  };
}

// True when merging changed nothing that matters for the copy given.
export function sameProgress(a, b) {
  const key = (s) => JSON.stringify([s.cards, s.log, s.done, s.dlg || {}, s.read || {}]);
  return key(a) === key(b);
}
