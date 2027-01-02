const CACHE_NAME = 'samutkarsh-digital-v38';
const SHELL_ASSETS = [
  './',
  './index.html',
  './owner.html',
  './manifest.json',
  './owner-manifest.json',
  './assets/splash.png',
  './assets/icon-192%20(1).png',
  './assets/icon-512%20(1).png',
  './assets/samutkarsh_app_icon.png',
  './assets/static_upi_qr.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request, { cache: 'no-cache' }).catch(() => caches.match(event.request))
  );
});
