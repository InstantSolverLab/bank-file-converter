/* Bank file converter: keeps a copy of the page in this browser so it opens without internet.
   It only ever fetches the tool's own page and manifest. It never sees or handles bank files.
   Online, the newest version is used and saved. Offline, or if the network is slow, the saved copy is used. */
'use strict';
const PREFIX = 'bank-file-converter-', CACHE = PREFIX + 'v1';
const PAGE = new URL('./', self.registration.scope).href, MANIFEST = new URL('bank-file-converter.webmanifest', PAGE).href;
const WAIT = 4000; // ms to wait for the network before using the saved copy

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.add(new Request(PAGE, { cache: 'reload' }));
    await c.add(new Request(MANIFEST, { cache: 'reload' })).catch(() => { }); // the page works without it
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  // Other tools can share this web address, so only this tool's old copies are removed
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); u.search = u.hash = '';
  if (r.method !== 'GET') return;
  const key = u.href === PAGE || u.href === PAGE + 'index.html' ? PAGE : u.href === MANIFEST ? MANIFEST : null;
  if (!key) return;
  const fresh = (async () => {
    const res = await fetch(key, { cache: 'no-cache' });
    if (!res.ok || res.redirected) throw Error('Not the page');
    const copy = res.clone(); await (await caches.open(CACHE)).put(key, copy).catch(() => { });
    return res;
  })();
  e.waitUntil(fresh.catch(() => { }));
  e.respondWith((async () => {
    const saved = await (await caches.open(CACHE)).match(key);
    if (!saved) return fresh.catch(() => fetch(r));
    return Promise.race([fresh, new Promise(ok => setTimeout(ok, WAIT, saved.clone()))]).catch(() => saved);
  })());
});
