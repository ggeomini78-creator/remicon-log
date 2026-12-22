var CACHE = 'remicon-log-v25';
var FILES = [
  './',
  './index.html',
  './css/style.css',
  './js/kcal.js',
  './js/rules.js',
  './js/app.js'
];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE).then(function(cache) { return cache.addAll(FILES); })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k.indexOf('remicon-log-') === 0 && k !== CACHE; })
            .map(function(k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function(e) {
  e.respondWith(
    caches.match(e.request).then(function(cached) {
      var fetched = fetch(e.request).then(function(res) {
        caches.open(CACHE).then(function(cache) { cache.put(e.request, res.clone()); });
        return res;
      });
      return cached || fetched;
    })
  );
});
