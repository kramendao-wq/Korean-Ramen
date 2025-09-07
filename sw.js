const CACHE_NAME = 'food-stall-tracker-cache-v1';
const URLS_TO_CACHE = [
  '/',
  '/index.html',
  '/index.tsx',
  '/App.tsx',
  '/types.ts',
  '/components/AddTransactionForm.tsx',
  '/components/CategoryManager.tsx',
  '/components/ConfirmationModal.tsx',
  '/components/Dashboard.tsx',
  '/components/TransactionList.tsx',
  '/styles.css',
  '/public/icons/icon.svg'
];

// Install the service worker and cache the app shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(URLS_TO_CACHE);
      })
  );
  self.skipWaiting();
});

// Activate event to clean up old caches
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  return self.clients.claim();
});


// Serve cached content when offline using a cache-first strategy
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // If the request is in the cache, return it.
        if (response) {
          return response;
        }
        // If the request is not in the cache, fetch it from the network.
        return fetch(event.request).catch(() => {
            // If the network fails and it's a navigation request, serve the index.html from cache
            if(event.request.mode === 'navigate') {
                return caches.match('/index.html');
            }
        });
      })
  );
});
