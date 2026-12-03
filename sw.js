const CACHE_VERSION = 'fun-world-pwa-v1';
const SHELL_CACHE = `${CACHE_VERSION}-shell`;
const ASSET_CACHE = `${CACHE_VERSION}-assets`;
const OFFLINE_URL = '/offline.html';
const APP_SHELL = [
  '/', '/index.html', '/games.html', '/manifest.json', '/offline.html',
  '/style.css', '/script.js', '/account.js', '/api.js', '/pwa.js',
  '/assets/icons/fun-world-192.png', '/assets/icons/fun-world-512.png',
  '/assets/icons/fun-world-maskable-512.png', '/fun-world-landing.svg'
];
const NEVER_CACHE = new Set([
  '/account.html', '/dashboard.html', '/profile.html', '/forgot-password.html'
]);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(SHELL_CACHE)
    .then(cache => cache.addAll(APP_SHELL))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith('fun-world-pwa-') && ![SHELL_CACHE, ASSET_CACHE].includes(key)).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  // Authenticated and public API calls always go to the server and are never stored here.
  if (url.pathname === '/api' || url.pathname.startsWith('/api/') || request.headers.has('authorization')) return;

  if (request.mode === 'navigate') {
    const page = url.pathname.replace(/\/$/, '/index.html');
    if (NEVER_CACHE.has(page) || page.startsWith('/play-')) {
      event.respondWith(fetch(request).catch(() => caches.match(OFFLINE_URL)));
      return;
    }
    event.respondWith(fetch(request).then(response => {
      if (response.ok && (page === '/' || page === '/index.html' || page === '/games.html')) {
        const copy = response.clone();
        caches.open(SHELL_CACHE).then(cache => cache.put(request, copy));
      }
      return response;
    }).catch(async () => (await caches.match(request)) || (await caches.match(page)) || caches.match(OFFLINE_URL)));
    return;
  }

  // Cache only successful same-origin static files. Do not cache non-static data endpoints.
  if (/\.(?:html|css|js|svg|png|jpe?g|webp|ico|json)$/i.test(url.pathname)) {
    event.respondWith(caches.match(request).then(cached => {
      const fresh = fetch(request).then(response => {
        if (response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(ASSET_CACHE).then(cache => cache.put(request, copy));
        }
        return response;
      });
      return cached || fresh.catch(() => new Response('', { status: 504, statusText: 'Offline' }));
    }));
  }
});
