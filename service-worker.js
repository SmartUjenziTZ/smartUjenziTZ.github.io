const CACHE_NAME = 'smart-ujenzi-2027-v1';
const ASSETS_TO_CACHE = [
    '/',
    '/index.html',
    '/kokotoa.html',
    '/style.css',
    '/script.js',
    '/appwrite.js',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

// 1. Hifadhi faili muhimu wakati wa kufungua tovuti mara ya kwanza
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
});

// 2. Tumia cache kama hakuna mtandao (internet)
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request).catch(() => {
                if (event.request.mode === 'navigate') {
                    return caches.match('/kokotoa.html');
                }
            });
        })
    );
});
