/* Titoli di coda: service worker scritto a mano, senza dipendenze.
 * Prima la rete, poi la cache: con connessione arriva sempre l'ultima versione,
 * offline l'app funziona lo stesso.
 * Cambiare VERSION quando si modificano i file del sito.
 */
const VERSION = 'v10';
const CACHE = `titoli-di-coda-${VERSION}`;

const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/favicon-32.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './fonts/big-shoulders-display-latin-700-normal.woff2',
  './fonts/big-shoulders-display-latin-900-normal.woff2',
  './fonts/barlow-latin-400-normal.woff2',
  './fonts/barlow-latin-500-normal.woff2',
  './fonts/barlow-latin-600-normal.woff2',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const fresca = await fetch(req);
      if (fresca && fresca.ok) cache.put(req, fresca.clone());
      return fresca;
    } catch (err) {
      const salvata = (await cache.match(req, { ignoreSearch: true }))
        || (req.mode === 'navigate' && (await cache.match('./index.html')));
      if (salvata) return salvata;
      throw err;
    }
  })());
});
