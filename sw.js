/* Comprehensive English Review — service worker. Cache prefix er- (scoped; never touch other apps' caches). */
const CACHE = 'er-v11';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './voice.js',
  './content/ch1.js',
  './content/ch2.js',
  './content/ch3.js',
  './content/ch4.js',
  './content/ch5.js',
  './content/ch6.js',
  './content/ch7.js',
  './content/ch8.js',
  './content/ch9.js',
  './content/ch10.js',
  './content/ch11.js',
  './content/ch12.js',
  './content/ch13.js',
  './content/ch14.js',
  './content/ch15.js',
  './content/ch16.js',
  './content/ch17.js',
  './content/ch18.js',
  './content/ch19.js',
  './content/ch20.js',
  './content/ch21.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('er-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // switch.json is always network-first (owner kill switch must be fresh)
  if (url.pathname.endsWith('/switch.json')) {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }))
  );
});
