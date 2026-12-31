const CACHE_NAME = 'smart-ujenzi-v2';
const STATIC_ASSETS = [
    '/', '/index.html', '/style.css', '/script.js', '/translations.js',
    '/kokotoa.html', '/dashboard.html', '/profile.html', '/analytics.html'
];

self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS)));
});

self.addEventListener('activate', (event) => {
    event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))));
});

self.addEventListener('fetch', (event) => {
    if (event.request.url.includes('firebase') || event.request.url.includes('appwrite')) return;
    event.respondWith(caches.match(event.request).then(r => r || fetch(event.request)));
});
