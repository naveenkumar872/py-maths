// Offline cache for Programming in Java (U23ITTCO2)
const CACHE = 'java-all-chapters-v8';

const CORE = [
  './',
  'index.html',
  'java-engine.js',
  'anims.js',
  'unit1.js',
  'unit2.js',
  'unit3.js',
  'unit4.js',
  'unit5.js',
  '../vendor/fonts/fonts.css',
  '../assets/smvec-logo.png',
  '../vendor/codemirror/codemirror.css',
  '../vendor/codemirror/codemirror.js',
  '../vendor/codemirror/matchbrackets.js',
  '../vendor/codemirror/closebrackets.js',
  '../vendor/codemirror/runmode.js'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Network first so updates show up immediately, with cache fallback when offline.
  event.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
