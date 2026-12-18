/* Tarjeta de golf: deja la app guardada en el teléfono para que abra sin señal.
   Al cambiar la app, subir el número de VERSION para que los teléfonos tomen la nueva. */
const VERSION = 'golf-tarjeta-6';
const BASE = ['index.html', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const propio = u.origin === self.location.origin;
  const fuente = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!propio && !fuente) return;

  /* La página: se muestra enseguida la copia guardada y, si hay señal, se actualiza por detrás para la próxima vez. */
  if (propio && r.mode === 'navigate') {
    e.respondWith(caches.open(VERSION).then(async c => {
      const guardada = await c.match('index.html');
      const red = fetch(r).then(resp => { if (resp.ok) c.put('index.html', resp.clone()); return resp; }).catch(() => null);
      if (guardada) { e.waitUntil(red); return guardada; }
      return (await red) || new Response('Sin conexión. Abra la app una vez con señal para que quede guardada.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }));
    return;
  }

  /* El resto (íconos, tipografías): copia guardada si existe; si no, se baja y se guarda. */
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(resp => {
    if (resp.ok || resp.type === 'opaque') { const copia = resp.clone(); caches.open(VERSION).then(c => c.put(r, copia)); }
    return resp;
  })));
});
