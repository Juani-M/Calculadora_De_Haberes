/* CROCANTIA: service worker. Deja la app disponible sin internet y siempre intenta traer la versión más nueva primero. */
var V = 'crocantia-v1';
var SHELL = ['/', '/index.html', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.clients.claim(); })
  );
});

/* Páginas: primero la red (así llegan las actualizaciones); si no hay conexión o tarda más de 4 s, la copia guardada. */
function pagina(req) {
  return new Promise(function (resolve) {
    var listo = false;
    var usarCopia = function () { return caches.match('/index.html').then(function (h) { if (h && !listo) { listo = true; resolve(h); return true; } return false; }); };
    var t = setTimeout(usarCopia, 4000);
    fetch(req).then(function (res) {
      clearTimeout(t);
      if (res && res.ok) { var cp = res.clone(); caches.open(V).then(function (c) { c.put('/index.html', cp); }); }
      if (!listo) { listo = true; resolve(res); }
    }).catch(function () {
      clearTimeout(t);
      usarCopia().then(function (ok) { if (!ok && !listo) { listo = true; resolve(Response.error()); } });
    });
  });
}

self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  var u = new URL(r.url);
  if (u.origin !== self.location.origin) return; /* cotización del dólar, fuentes, etc.: van directo a la red */
  if (r.mode === 'navigate') { e.respondWith(pagina(r)); return; }
  e.respondWith(caches.match(r).then(function (h) {
    return h || fetch(r).then(function (res) { if (res && res.ok) { var cp = res.clone(); caches.open(V).then(function (c) { c.put(r, cp); }); } return res; });
  }));
});
