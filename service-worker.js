const CACHE_NAME = 'jogo-proporcao-v1';
const FILES_TO_CACHE = [
  '/',
  '/index.html',
  '/style.css',
  '/script.js',
  '/manifest.json',
];

self.addEventListener('install', (evt) => {
  evt.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (evt) => {
  evt.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map(key => {
      if(key !== CACHE_NAME) return caches.delete(key);
    })) )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (evt) => {
  if(evt.request.method !== 'GET') return;
  evt.respondWith(
    caches.match(evt.request).then((res) => res || fetch(evt.request))
  );
});
