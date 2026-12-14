// Injected from the completed static export. Install is all-or-nothing. A new
// worker waits for the previous version's tabs to close before replacing it.
const pack = {"revision":"0624a927bb0153ba55db","entries":[["/offline-start.bin","sha256-w8yXa3ZWwVLscYN9KEDN97B65iSoRcVuAtIknjDOFUA="]],"shell":null,"startup":"/offline-start.bin"};
const prefix = pack.shell ? 'cork7-offline-solo-' : 'cork7-offline-start-';
const cacheName = prefix + pack.revision;
const paths = new Set(pack.entries.map(([path]) => path));
const offline = url => url.pathname === '/' && url.searchParams.get('offline') === '1';

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    // Limit concurrent downloads on phones and drain outstanding writes before cleanup.
    const work = pack.entries.values();
    let error;
    async function download() {
      for (const [url, integrity] of work) {
        if (error) break;
        try {
          const response = await fetch(new Request(url, { integrity, cache: 'no-store', credentials: 'omit' }));
          if (!response.ok || new URL(response.url).origin !== self.location.origin) throw new Error('Missing offline asset');
          await cache.put(url, response);
        } catch (reason) { error = reason; break; }
      }
    }
    await Promise.all(Array.from({ length: 4 }, download));
    if (error) { await caches.delete(cacheName); throw error; }
    // The startup-only worker has no running offline game to protect. Make a newly prepared pack available now.
    if (pack.shell && self.registration.active && new URL(self.registration.active.scriptURL).pathname === '/offline-start-worker.js') await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if ((key.startsWith(prefix) && key !== cacheName) || (pack.shell && key.startsWith('cork7-offline-start-'))) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

async function offlinePage(path) {
  const response = await (await caches.open(cacheName)).match(path);
  if (!response) return new Response('Reconnect to load Cork7 on this device.', { status: 503 });
  // Keep the site's security headers when presenting the cached export as HTML.
  // Fetch has already decoded the body, and the download's attachment metadata no longer applies.
  const headers = new Headers(response.headers);
  for (const key of ['Content-Encoding', 'Content-Length', 'Content-Disposition']) headers.delete(key);
  headers.set('Content-Type', 'text/html; charset=utf-8');
  headers.set('Cache-Control', 'no-store');
  headers.append('Content-Security-Policy', "connect-src 'self' blob: data:; form-action 'none'; frame-ancestors 'self'");
  return new Response(response.body, { headers });
}

self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate' && url.pathname === '/') {
    if (offline(url)) { event.respondWith(offlinePage(pack.shell || pack.startup)); return; }
    // Offer offline play at startup. The player chooses whether to ride or retry the original address.
    if ([...url.searchParams.keys()].some(key => !['park', 'mode'].includes(key)) ||
        (url.searchParams.has('mode') && url.searchParams.get('mode') !== 'solo')) return;
    event.respondWith(fetch(request).catch(() => offlinePage(pack.startup)));
    return;
  }
  if (!paths.has(url.pathname) || url.pathname === pack.shell || url.pathname === pack.startup) return;
  event.respondWith((async () => {
    const client = event.clientId && await self.clients.get(event.clientId);
    const fromOffline = (client && offline(new URL(client.url))) || (request.referrer && offline(new URL(request.referrer)));
    const cached = () => caches.match(url.pathname, { cacheName });
    if (fromOffline) {
      const hit = await cached();
      if (hit) return hit;
    }
    try { return await fetch(request); }
    catch (err) { const hit = await cached(); if (hit) return hit; throw err; }
  })());
});
