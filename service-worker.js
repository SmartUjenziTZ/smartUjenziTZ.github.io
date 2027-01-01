const CACHE_NAME = 'smart-ujenzi-2027-v2';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './kokotoa.html',
    './dashboard.html',
    './analytics.html',
    './auth.html',
    './profile.html',
    './bei.html',
    './mwongozo.html',
    './faq.html',
    './wasiliana.html',
    './style.css',
    './script.js',
    './appwrite.js',
    './manifest.json'
];

// Cache only same-origin files. A third-party CDN outage must not block installation.
self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);
        await Promise.all(ASSETS_TO_CACHE.map(async asset => {
            try { await cache.add(asset); } catch (error) {
                console.warn('Smart Ujenzi: cache skip', asset, error);
            }
        }));
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(keys.filter(key => key.startsWith('smart-ujenzi-') && key !== CACHE_NAME)
            .map(key => caches.delete(key)));
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', event => {
    const request = event.request;
    const url = new URL(request.url);
    if (request.method !== 'GET' || url.origin !== self.location.origin) return;

    if (request.mode === 'navigate') {
        event.respondWith((async () => {
            try {
                const fresh = await fetch(request);
                const cache = await caches.open(CACHE_NAME);
                cache.put(request, fresh.clone());
                return fresh;
            } catch (error) {
                return (await caches.match(request)) ||
                    (await caches.match('./index.html')) ||
                    new Response('Hauko mtandaoni. Tafadhali jaribu tena ukiwa na intaneti.', {
                        status: 503,
                        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
                    });
            }
        })());
        return;
    }

    event.respondWith((async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        try { return await fetch(request); }
        catch (error) { return new Response('', { status: 504 }); }
    })());
});
