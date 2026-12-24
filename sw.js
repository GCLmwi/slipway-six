// sw.js: keeps the whole game on the phone, so it opens without a connection. The build writes the version.
const NAME = 'slipway-six-e71d85d19688', FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-mask-512.png', 'apple-touch-icon.png'];
addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('slipway-six-') && k !== NAME).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return;
  e.respondWith(caches.open(NAME).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
