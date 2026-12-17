/* موظف — service worker: أوفلاين كامل */
var VERSION = 'mowazaf-v1';
var CORE = [
  './', './index.html', './manifest.json',
  './icon-192.png', './icon-512.png', './icon-180.png'
];
var AUDIO = ['./audio/c1.mp3', './audio/c2.mp3', './audio/c3.mp3', './audio/c4.mp3', './audio/c5.mp3', './audio/c6.mp3', './audio/c7.mp3', './audio/c8.mp3', './audio/c9.mp3', './audio/c10.mp3', './audio/c11.mp3', './audio/c12.mp3', './audio/c13.mp3', './audio/c14.mp3', './audio/c15.mp3', './audio/c16.mp3', './audio/c17.mp3', './audio/c18.mp3', './audio/c19.mp3', './audio/c20.mp3', './audio/c21.mp3', './audio/c22.mp3', './audio/c23.mp3', './audio/c24.mp3', './audio/c25.mp3', './audio/c26.mp3', './audio/c27.mp3', './audio/c28.mp3', './audio/c29.mp3', './audio/c30.mp3', './audio/c31.mp3', './audio/c32.mp3', './audio/c33.mp3', './audio/c34.mp3', './audio/c35.mp3', './audio/c36.mp3', './audio/c37.mp3', './audio/c38.mp3', './audio/c39.mp3', './audio/c40.mp3', './audio/c41.mp3', './audio/c42.mp3', './audio/c43.mp3', './audio/c44.mp3', './audio/c45.mp3', './audio/c46.mp3', './audio/c47.mp3', './audio/c48.mp3', './audio/c49.mp3', './audio/c50.mp3', './audio/c51.mp3', './audio/c52.mp3', './audio/c53.mp3', './audio/c54.mp3', './audio/c55.mp3', './audio/c56.mp3', './audio/c57.mp3', './audio/c58.mp3', './audio/c59.mp3', './audio/c60.mp3', './audio/c61.mp3', './audio/c62.mp3', './audio/c63.mp3', './audio/c64.mp3', './audio/c65.mp3', './audio/c66.mp3', './audio/c67.mp3', './audio/c68.mp3', './audio/c69.mp3', './audio/c70.mp3', './audio/c71.mp3', './audio/c72.mp3', './audio/c73.mp3', './audio/c74.mp3', './audio/c75.mp3', './audio/c76.mp3', './audio/c77.mp3', './audio/c78.mp3', './audio/c79.mp3', './audio/b1.mp3', './audio/b2.mp3', './audio/b3.mp3', './audio/b4.mp3', './audio/b5.mp3', './audio/b6.mp3', './audio/b7.mp3', './audio/b8.mp3', './audio/b9.mp3', './audio/b10.mp3', './audio/b11.mp3', './audio/b12.mp3', './audio/b13.mp3', './audio/b14.mp3', './audio/b15.mp3', './audio/b16.mp3', './audio/e1.mp3', './audio/e2.mp3', './audio/e3.mp3', './audio/e4.mp3', './audio/e5.mp3', './audio/r-c1-1.mp3', './audio/r-c1-2.mp3', './audio/r-c1-3.mp3', './audio/r-c1-4.mp3', './audio/r-c2-1.mp3', './audio/r-c2-2.mp3', './audio/r-c2-3.mp3', './audio/r-c2-4.mp3', './audio/r-c3-1.mp3', './audio/r-c3-2.mp3', './audio/r-c3-3.mp3', './audio/r-c3-4.mp3', './audio/r-c4-1.mp3', './audio/r-c4-2.mp3', './audio/r-c4-3.mp3', './audio/r-c4-4.mp3', './audio/r-c5-1.mp3', './audio/r-c5-2.mp3', './audio/r-c5-3.mp3', './audio/r-c5-4.mp3', './audio/r-c6-1.mp3', './audio/r-c6-2.mp3', './audio/r-c6-3.mp3', './audio/r-c6-4.mp3', './audio/r-c7-1.mp3', './audio/r-c7-2.mp3', './audio/r-c7-3.mp3', './audio/r-c7-4.mp3', './audio/r-c8-1.mp3', './audio/r-c8-2.mp3', './audio/r-c8-3.mp3', './audio/r-c8-4.mp3', './audio/r-c9-1.mp3', './audio/r-c9-2.mp3', './audio/r-c9-3.mp3', './audio/r-c9-4.mp3', './audio/r-c10-1.mp3', './audio/r-c10-2.mp3', './audio/r-c10-3.mp3', './audio/r-c10-4.mp3', './audio/r-c11-1.mp3', './audio/r-c11-2.mp3', './audio/r-c11-3.mp3', './audio/r-c11-4.mp3', './audio/r-c12-1.mp3', './audio/r-c12-2.mp3', './audio/r-c12-3.mp3', './audio/r-c12-4.mp3', './audio/r-c13-1.mp3', './audio/r-c13-2.mp3', './audio/r-c13-3.mp3', './audio/r-c13-4.mp3', './audio/r-c14-1.mp3', './audio/r-c14-2.mp3', './audio/r-c14-3.mp3', './audio/r-c14-4.mp3', './audio/r-c15-1.mp3', './audio/r-c15-2.mp3', './audio/r-c15-3.mp3', './audio/r-c15-4.mp3', './audio/r-c16-1.mp3', './audio/r-c16-2.mp3', './audio/r-c16-3.mp3', './audio/r-c16-4.mp3', './audio/r-c17-1.mp3', './audio/r-c17-2.mp3', './audio/r-c17-3.mp3', './audio/r-c17-4.mp3', './audio/r-c18-1.mp3', './audio/r-c18-2.mp3', './audio/r-c18-3.mp3', './audio/r-c18-4.mp3', './audio/r-c19-1.mp3', './audio/r-c19-2.mp3', './audio/r-c19-3.mp3', './audio/r-c19-4.mp3', './audio/r-c20-1.mp3', './audio/r-c20-2.mp3', './audio/r-c20-3.mp3', './audio/r-c20-4.mp3', './audio/r-c21-1.mp3', './audio/r-c21-2.mp3', './audio/r-c21-3.mp3', './audio/r-c21-4.mp3', './audio/r-c22-1.mp3', './audio/r-c22-2.mp3', './audio/r-c22-3.mp3', './audio/r-c22-4.mp3', './audio/r-c23-1.mp3', './audio/r-c23-2.mp3', './audio/r-c23-3.mp3', './audio/r-c23-4.mp3', './audio/r-c24-1.mp3', './audio/r-c24-2.mp3', './audio/r-c24-3.mp3', './audio/r-c24-4.mp3', './audio/r-c25-1.mp3', './audio/r-c25-2.mp3', './audio/r-c25-3.mp3', './audio/r-c25-4.mp3', './audio/r-c26-1.mp3', './audio/r-c26-2.mp3', './audio/r-c26-3.mp3', './audio/r-c26-4.mp3', './audio/r-c27-1.mp3', './audio/r-c27-2.mp3', './audio/r-c27-3.mp3', './audio/r-c27-4.mp3', './audio/r-c28-1.mp3', './audio/r-c28-2.mp3', './audio/r-c28-3.mp3', './audio/r-c28-4.mp3', './audio/r-c29-1.mp3', './audio/r-c29-2.mp3', './audio/r-c29-3.mp3', './audio/r-c29-4.mp3', './audio/r-c30-1.mp3', './audio/r-c30-2.mp3', './audio/r-c30-3.mp3', './audio/r-c30-4.mp3'];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(VERSION).then(function (c) {
      return c.addAll(CORE.concat(AUDIO)).catch(function () {
        return Promise.all(CORE.concat(AUDIO).map(function (u) {
          return c.add(u).catch(function () {});
        }));
      });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(VERSION).then(function (c) { c.put('./index.html', copy); });
        return res;
      }).catch(function () {
        return caches.match('./index.html').then(function (r) { return r || caches.match('./'); });
      })
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type !== 'opaque') {
          var copy = res.clone();
          caches.open(VERSION).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
