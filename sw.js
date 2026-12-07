// C50 Reçete — çevrimdışı önbellek
// Uygulamayı güncellediğinde aşağıdaki sürümü bir artır (v2, v3...).
const CACHE = 'c50-recete-v6';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './fonts/barlow-condensed-latin-600-normal.woff2',
  './fonts/barlow-condensed-latin-ext-600-normal.woff2',
  './fonts/barlow-condensed-latin-700-normal.woff2',
  './fonts/barlow-condensed-latin-ext-700-normal.woff2',
  './fonts/barlow-latin-400-normal.woff2',
  './fonts/barlow-latin-ext-400-normal.woff2',
  './fonts/barlow-latin-500-normal.woff2',
  './fonts/barlow-latin-ext-500-normal.woff2',
  './fonts/barlow-latin-600-normal.woff2',
  './fonts/barlow-latin-ext-600-normal.woff2',
  './images/base.webp',
  './images/emlak-dis.webp',
  './images/emlak-ic.webp',
  './images/endustri.webp',
  './images/etkinlik.webp',
  './images/gece.webp',
  './images/kafe-icecek.webp',
  './images/klinik-mekan.webp',
  './images/klinik-roportaj.webp',
  './images/kuyumcu-magaza.webp',
  './images/pastane-vitrin.webp',
  './images/reels.webp',
  './images/rest-mekan.webp',
  './images/rest-tabak.webp',
  './images/slowmo.webp',
  './images/taki-makro.webp',
  './images/urun-eticaret.webp'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data === 'skip') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(caches.match('./index.html').then(r => r || fetch(req)));
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req)));
});
