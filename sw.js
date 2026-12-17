const CACHE_NAME = 'passo-livre-v3';
const PRECACHE_ASSETS = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './foto.webp',
    './qrcode.svg',
    './manifest.json'
];

// 1. Instalação: guarda os arquivos principais no aparelho
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(PRECACHE_ASSETS))
            .then(() => self.skipWaiting())
    );
});

// 2. Ativação: limpa caches antigos e assume o controle das abas abertas
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(
                keys
                    .filter((key) => key !== CACHE_NAME)
                    .map((key) => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

// 3. Interceptação: abre do cache imediatamente e atualiza em segundo plano
self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;

    const requestUrl = new URL(event.request.url);
    if (requestUrl.origin !== self.location.origin) return;

    // Exige conexão: impede que regulamento.html seja salvo no cache dinâmico
    if (requestUrl.pathname.endsWith('/regulamento.html')) return;    

    event.respondWith(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.match(event.request).then((cachedResponse) => {
                const networkFetch = fetch(event.request)
                    .then((networkResponse) => {
                        if (networkResponse && networkResponse.ok) {
                            cache.put(event.request, networkResponse.clone());
                        }
                        return networkResponse;
                    })
                    .catch(() => cachedResponse);

                return cachedResponse || networkFetch;
            });
        })
    );
});