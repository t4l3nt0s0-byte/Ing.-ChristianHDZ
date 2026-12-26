// Guarda el curso cifrado para usarlo sin internet. Sin la contraseña no se puede leer.
const CACHE = 'estadistica-c-4bbdfff8049a';
const BASE = ['./', './index.html', './manifest.json', './icon.svg'];
const RESTO = ["./d-00.js","./d-01.js","./d-02.js","./d-03.js","./d-04.js","./d-05.js","./d-06.js","./d-07.js","./d-08.js","./d-09.js","./d-10.js","./d-11.js","./d-12.js","./d-13.js","./d-14.js","./d-15.js","./d-16.js","./d-17.js","./d-18.js","./d-19.js","./d-20.js","./d-21.js","./d-22.js","./d-23.js","./d-24.js"];
const pon = (c, L) => c.addAll(L.map(f => new Request(f, { cache: 'reload' })));
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => pon(c, BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  // borra lo guardado por versiones anteriores, también las que no tenían contraseña
  const v = (await caches.keys()).filter(k => k.startsWith('estadistica-') && k !== CACHE);
  await Promise.all(v.map(k => caches.delete(k)));
  await self.clients.claim();
  if (v.length) for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
})()));
self.addEventListener('message', e => { if (e.data === 'todo') e.waitUntil(caches.open(CACHE).then(async c => { for (const f of RESTO) if (!await c.match(f, { ignoreSearch: true })) await pon(c, [f]).catch(() => {}); })); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  const pag = e.request.mode === 'navigate';
  e.respondWith(caches.open(CACHE).then(c => c.match(pag ? './index.html' : e.request, { ignoreSearch: true }).then(m => m || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()).catch(() => {}); return r; }).catch(() => Response.error()))));
});
