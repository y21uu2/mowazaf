/* موظف — service worker: أوفلاين كامل */
var VERSION = 'mowazaf-v1';
var CORE = [
  './', './index.html', './manifest.json',
  './icon-192.png', './icon-512.png', './icon-180.png'
];
var AUDIO = ['./audio/c1.mp3', './audio/c2.mp3', './audio/c3.mp3', './audio/c4.mp3', './audio/c5.mp3', './audio/c6.mp3', './audio/c7.mp3', './audio/c8.mp3', './audio/c9.mp3', './audio/c10.mp3', './audio/c11.mp3', './audio/c12.mp3', './audio/c13.mp3', './audio/c14.mp3', './audio/c15.mp3', './audio/c16.mp3', './audio/c17.mp3', './audio/c18.mp3', './audio/c19.mp3', './audio/c20.mp3', './audio/c21.mp3', './audio/c22.mp3', './audio/c23.mp3', './audio/c24.mp3', './audio/c25.mp3', './audio/c26.mp3', './audio/c27.mp3', './audio/c28.mp3', './audio/c29.mp3', './audio/c30.mp3', './audio/c31.mp3', './audio/c32.mp3', './audio/b1.mp3', './audio/b2.mp3', './audio/b3.mp3', './audio/b4.mp3', './audio/b5.mp3', './audio/b6.mp3', './audio/b7.mp3', './audio/b8.mp3', './audio/b9.mp3', './audio/b10.mp3', './audio/b11.mp3', './audio/b12.mp3', './audio/b13.mp3', './audio/b14.mp3', './audio/b15.mp3', './audio/b16.mp3', './audio/e1.mp3', './audio/e2.mp3', './audio/e3.mp3', './audio/e4.mp3', './audio/e5.mp3'];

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
