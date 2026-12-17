/* موظف — service worker: أوفلاين كامل */
var VERSION = 'mowazaf-v1';
var CORE = [
  './', './index.html', './manifest.json',
  './icon-192.png', './icon-512.png', './icon-180.png'
];
var AUDIO = ['./audio/c1.mp3', './audio/c2.mp3', './audio/c3.mp3', './audio/c4.mp3', './audio/c5.mp3', './audio/c6.mp3', './audio/c7.mp3', './audio/c8.mp3', './audio/c9.mp3', './audio/c10.mp3', './audio/c11.mp3', './audio/c12.mp3', './audio/c13.mp3', './audio/c14.mp3', './audio/c15.mp3', './audio/c16.mp3', './audio/c17.mp3', './audio/c18.mp3', './audio/c19.mp3', './audio/c20.mp3', './audio/c21.mp3', './audio/c22.mp3', './audio/c23.mp3', './audio/c24.mp3', './audio/c25.mp3', './audio/c26.mp3', './audio/c27.mp3', './audio/c28.mp3', './audio/c29.mp3', './audio/c30.mp3', './audio/c31.mp3', './audio/c32.mp3', './audio/c33.mp3', './audio/c34.mp3', './audio/c35.mp3', './audio/c36.mp3', './audio/c37.mp3', './audio/c38.mp3', './audio/c39.mp3', './audio/c40.mp3', './audio/c41.mp3', './audio/c42.mp3', './audio/c43.mp3', './audio/c44.mp3', './audio/c45.mp3', './audio/c46.mp3', './audio/c47.mp3', './audio/c48.mp3', './audio/c49.mp3', './audio/c50.mp3', './audio/c51.mp3', './audio/c52.mp3', './audio/c53.mp3', './audio/c54.mp3', './audio/c55.mp3', './audio/c56.mp3', './audio/c57.mp3', './audio/c58.mp3', './audio/c59.mp3', './audio/c60.mp3', './audio/c61.mp3', './audio/c62.mp3', './audio/c63.mp3', './audio/c64.mp3', './audio/c65.mp3', './audio/c66.mp3', './audio/c67.mp3', './audio/c68.mp3', './audio/c69.mp3', './audio/c70.mp3', './audio/c71.mp3', './audio/c72.mp3', './audio/c73.mp3', './audio/c74.mp3', './audio/c75.mp3', './audio/c76.mp3', './audio/c77.mp3', './audio/c78.mp3', './audio/c79.mp3', './audio/c80.mp3', './audio/c81.mp3', './audio/c82.mp3', './audio/c83.mp3', './audio/c84.mp3', './audio/c85.mp3', './audio/c86.mp3', './audio/c87.mp3', './audio/c88.mp3', './audio/c89.mp3', './audio/c90.mp3', './audio/c91.mp3', './audio/c92.mp3', './audio/c93.mp3', './audio/c94.mp3', './audio/c95.mp3', './audio/c96.mp3', './audio/c97.mp3', './audio/c98.mp3', './audio/c99.mp3', './audio/c100.mp3', './audio/c101.mp3', './audio/c102.mp3', './audio/c103.mp3', './audio/c104.mp3', './audio/c105.mp3', './audio/c106.mp3', './audio/c107.mp3', './audio/c108.mp3', './audio/c109.mp3', './audio/c110.mp3', './audio/c111.mp3', './audio/c112.mp3', './audio/c113.mp3', './audio/c114.mp3', './audio/c115.mp3', './audio/c116.mp3', './audio/c117.mp3', './audio/c118.mp3', './audio/c119.mp3', './audio/c120.mp3', './audio/c121.mp3', './audio/c122.mp3', './audio/c123.mp3', './audio/c124.mp3', './audio/c125.mp3', './audio/c126.mp3', './audio/c127.mp3', './audio/c128.mp3', './audio/c129.mp3', './audio/c130.mp3', './audio/c131.mp3', './audio/c132.mp3', './audio/c133.mp3', './audio/c134.mp3', './audio/c135.mp3', './audio/c136.mp3', './audio/c137.mp3', './audio/c138.mp3', './audio/c139.mp3', './audio/c140.mp3', './audio/c141.mp3', './audio/c142.mp3', './audio/c143.mp3', './audio/c144.mp3', './audio/c145.mp3', './audio/c146.mp3', './audio/c147.mp3', './audio/c148.mp3', './audio/c149.mp3', './audio/c150.mp3', './audio/c151.mp3', './audio/c152.mp3', './audio/c153.mp3', './audio/c154.mp3', './audio/c155.mp3', './audio/c156.mp3', './audio/c157.mp3', './audio/c158.mp3', './audio/b1.mp3', './audio/b2.mp3', './audio/b3.mp3', './audio/b4.mp3', './audio/b5.mp3', './audio/b6.mp3', './audio/b7.mp3', './audio/b8.mp3', './audio/b9.mp3', './audio/b10.mp3', './audio/b11.mp3', './audio/b12.mp3', './audio/b13.mp3', './audio/b14.mp3', './audio/b15.mp3', './audio/b16.mp3', './audio/b17.mp3', './audio/b18.mp3', './audio/b19.mp3', './audio/b20.mp3', './audio/b21.mp3', './audio/b22.mp3', './audio/b23.mp3', './audio/b24.mp3', './audio/b25.mp3', './audio/b26.mp3', './audio/b27.mp3', './audio/b28.mp3', './audio/b29.mp3', './audio/b30.mp3', './audio/b31.mp3', './audio/b32.mp3', './audio/b33.mp3', './audio/b34.mp3', './audio/b35.mp3', './audio/b36.mp3', './audio/b37.mp3', './audio/e1.mp3', './audio/e2.mp3', './audio/e3.mp3', './audio/e4.mp3', './audio/e5.mp3', './audio/r-c1-1.mp3', './audio/r-c1-2.mp3', './audio/r-c1-3.mp3', './audio/r-c1-4.mp3', './audio/r-c2-1.mp3', './audio/r-c2-2.mp3', './audio/r-c2-3.mp3', './audio/r-c2-4.mp3', './audio/r-c3-1.mp3', './audio/r-c3-2.mp3', './audio/r-c3-3.mp3', './audio/r-c3-4.mp3', './audio/r-c4-1.mp3', './audio/r-c4-2.mp3', './audio/r-c4-3.mp3', './audio/r-c4-4.mp3', './audio/r-c5-1.mp3', './audio/r-c5-2.mp3', './audio/r-c5-3.mp3', './audio/r-c5-4.mp3', './audio/r-c6-1.mp3', './audio/r-c6-2.mp3', './audio/r-c6-3.mp3', './audio/r-c6-4.mp3', './audio/r-c7-1.mp3', './audio/r-c7-2.mp3', './audio/r-c7-3.mp3', './audio/r-c7-4.mp3', './audio/r-c8-1.mp3', './audio/r-c8-2.mp3', './audio/r-c8-3.mp3', './audio/r-c8-4.mp3', './audio/r-c9-1.mp3', './audio/r-c9-2.mp3', './audio/r-c9-3.mp3', './audio/r-c9-4.mp3', './audio/r-c10-1.mp3', './audio/r-c10-2.mp3', './audio/r-c10-3.mp3', './audio/r-c10-4.mp3', './audio/r-c11-1.mp3', './audio/r-c11-2.mp3', './audio/r-c11-3.mp3', './audio/r-c11-4.mp3', './audio/r-c12-1.mp3', './audio/r-c12-2.mp3', './audio/r-c12-3.mp3', './audio/r-c12-4.mp3', './audio/r-c13-1.mp3', './audio/r-c13-2.mp3', './audio/r-c13-3.mp3', './audio/r-c13-4.mp3', './audio/r-c14-1.mp3', './audio/r-c14-2.mp3', './audio/r-c14-3.mp3', './audio/r-c14-4.mp3', './audio/r-c15-1.mp3', './audio/r-c15-2.mp3', './audio/r-c15-3.mp3', './audio/r-c15-4.mp3', './audio/r-c16-1.mp3', './audio/r-c16-2.mp3', './audio/r-c16-3.mp3', './audio/r-c16-4.mp3', './audio/r-c17-1.mp3', './audio/r-c17-2.mp3', './audio/r-c17-3.mp3', './audio/r-c17-4.mp3', './audio/r-c18-1.mp3', './audio/r-c18-2.mp3', './audio/r-c18-3.mp3', './audio/r-c18-4.mp3', './audio/r-c19-1.mp3', './audio/r-c19-2.mp3', './audio/r-c19-3.mp3', './audio/r-c19-4.mp3', './audio/r-c20-1.mp3', './audio/r-c20-2.mp3', './audio/r-c20-3.mp3', './audio/r-c20-4.mp3', './audio/r-c21-1.mp3', './audio/r-c21-2.mp3', './audio/r-c21-3.mp3', './audio/r-c21-4.mp3', './audio/r-c22-1.mp3', './audio/r-c22-2.mp3', './audio/r-c22-3.mp3', './audio/r-c22-4.mp3', './audio/r-c23-1.mp3', './audio/r-c23-2.mp3', './audio/r-c23-3.mp3', './audio/r-c23-4.mp3', './audio/r-c24-1.mp3', './audio/r-c24-2.mp3', './audio/r-c24-3.mp3', './audio/r-c24-4.mp3', './audio/r-c25-1.mp3', './audio/r-c25-2.mp3', './audio/r-c25-3.mp3', './audio/r-c25-4.mp3', './audio/r-c26-1.mp3', './audio/r-c26-2.mp3', './audio/r-c26-3.mp3', './audio/r-c26-4.mp3', './audio/r-c27-1.mp3', './audio/r-c27-2.mp3', './audio/r-c27-3.mp3', './audio/r-c27-4.mp3', './audio/r-c28-1.mp3', './audio/r-c28-2.mp3', './audio/r-c28-3.mp3', './audio/r-c28-4.mp3', './audio/r-c29-1.mp3', './audio/r-c29-2.mp3', './audio/r-c29-3.mp3', './audio/r-c29-4.mp3', './audio/r-c30-1.mp3', './audio/r-c30-2.mp3', './audio/r-c30-3.mp3', './audio/r-c30-4.mp3', './audio/r-c31-1.mp3', './audio/r-c31-2.mp3', './audio/r-c31-3.mp3', './audio/r-c31-4.mp3', './audio/r-c32-1.mp3', './audio/r-c32-2.mp3', './audio/r-c32-3.mp3', './audio/r-c32-4.mp3', './audio/r-c33-1.mp3', './audio/r-c33-2.mp3', './audio/r-c33-3.mp3', './audio/r-c33-4.mp3', './audio/r-c34-1.mp3', './audio/r-c34-2.mp3', './audio/r-c34-3.mp3', './audio/r-c34-4.mp3', './audio/r-c35-1.mp3', './audio/r-c35-2.mp3', './audio/r-c35-3.mp3', './audio/r-c35-4.mp3', './audio/r-c36-1.mp3', './audio/r-c36-2.mp3', './audio/r-c36-3.mp3', './audio/r-c36-4.mp3', './audio/r-c37-1.mp3', './audio/r-c37-2.mp3', './audio/r-c37-3.mp3', './audio/r-c37-4.mp3', './audio/r-c38-1.mp3', './audio/r-c38-2.mp3', './audio/r-c38-3.mp3', './audio/r-c38-4.mp3', './audio/r-c39-1.mp3', './audio/r-c39-2.mp3', './audio/r-c39-3.mp3', './audio/r-c39-4.mp3', './audio/r-b1-1.mp3', './audio/r-b1-2.mp3', './audio/r-b1-3.mp3', './audio/r-b1-4.mp3', './audio/r-b2-1.mp3', './audio/r-b2-2.mp3', './audio/r-b2-3.mp3', './audio/r-b2-4.mp3', './audio/r-b3-1.mp3', './audio/r-b3-2.mp3', './audio/r-b3-3.mp3', './audio/r-b3-4.mp3', './audio/r-b4-1.mp3', './audio/r-b4-2.mp3', './audio/r-b4-3.mp3', './audio/r-b4-4.mp3', './audio/r-b5-1.mp3', './audio/r-b5-2.mp3', './audio/r-b5-3.mp3', './audio/r-b5-4.mp3', './audio/r-b6-1.mp3', './audio/r-b6-2.mp3', './audio/r-b6-3.mp3', './audio/r-b6-4.mp3', './audio/r-b7-1.mp3', './audio/r-b7-2.mp3', './audio/r-b7-3.mp3', './audio/r-b7-4.mp3', './audio/r-b8-1.mp3', './audio/r-b8-2.mp3', './audio/r-b8-3.mp3', './audio/r-b8-4.mp3', './audio/r-b9-1.mp3', './audio/r-b9-2.mp3', './audio/r-b9-3.mp3', './audio/r-b9-4.mp3', './audio/r-b10-1.mp3', './audio/r-b10-2.mp3', './audio/r-b10-3.mp3', './audio/r-b10-4.mp3', './audio/r-b11-1.mp3', './audio/r-b11-2.mp3', './audio/r-b11-3.mp3', './audio/r-b11-4.mp3', './audio/r-b12-1.mp3', './audio/r-b12-2.mp3', './audio/r-b12-3.mp3', './audio/r-b12-4.mp3', './audio/r-b13-1.mp3', './audio/r-b13-2.mp3', './audio/r-b13-3.mp3', './audio/r-b13-4.mp3', './audio/r-b14-1.mp3', './audio/r-b14-2.mp3', './audio/r-b14-3.mp3', './audio/r-b14-4.mp3', './audio/r-b15-1.mp3', './audio/r-b15-2.mp3', './audio/r-b15-3.mp3', './audio/r-b15-4.mp3', './audio/r-b16-1.mp3', './audio/r-b16-2.mp3', './audio/r-b16-3.mp3', './audio/r-b16-4.mp3'];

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
