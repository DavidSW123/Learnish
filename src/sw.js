// Offline support for the installed app. Bump VERSION when files change.
const VERSION = 'v7';
const CACHE = `espanol-rapido-${VERSION}`;
const FILES = [
  './', 'index.html', 'styles.css', 'app.js', 'config.js', 'manifest.webmanifest',
  'lib/translit.js', 'lib/srs.js', 'lib/conjugate.js', 'lib/match.js', 'lib/speech.js', 'lib/tutor.js', 'lib/sync.js', 'lib/sounds.js',
  'data/words.js', 'data/phrases.js', 'data/lessons.js', 'data/dialogues.js', 'data/i18n.js', 'data/readings.js', 'data/dialogues_more.js', 'data/lessons_more.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('espanol-rapido-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Own files: answer from the cache at once and refresh it in the background.
// Google Fonts: cache on first use so the app keeps its lettering offline.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const own = url.origin === self.location.origin;
  const font = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!own && !font) return;
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const hit = await cache.match(req, { ignoreSearch: own });
    const net = fetch(req).then((res) => {
      if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
      return res;
    }).catch(() => hit || (req.mode === 'navigate' ? cache.match('index.html') : undefined));
    return hit || net;
  }));
});
