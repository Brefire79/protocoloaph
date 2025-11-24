// Service Worker for PROTOCOLO APH PWA
const CACHE_NAME = 'protocolo-aph-v1.0.0';
const STATIC_CACHE = 'protocolo-aph-static-v1.0.0';
const DYNAMIC_CACHE = 'protocolo-aph-dynamic-v1.0.0';

// Files to cache for offline functionality
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/app.js',
  '/manifest.json',
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css'
];

// Install event - cache static assets
self.addEventListener('install', event => {
  console.log('Service Worker: Installing...');
  
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(cache => {
        console.log('Service Worker: Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        console.log('Service Worker: Static assets cached');
        return self.skipWaiting();
      })
      .catch(error => {
        console.error('Service Worker: Error caching static assets', error);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  console.log('Service Worker: Activating...');
  
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames.map(cacheName => {
            if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
              console.log('Service Worker: Deleting old cache', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('Service Worker: Activated');
        return self.clients.claim();
      })
  );
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }
  
  // Handle different types of requests
  if (url.origin === location.origin) {
    // Same origin requests - use cache first strategy
    event.respondWith(cacheFirst(request));
  } else {
    // External resources - network first strategy
    event.respondWith(networkFirst(request));
  }
});

// Cache first strategy - for static assets
async function cacheFirst(request) {
  try {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    
    const networkResponse = await fetch(request);
    
    // Cache successful responses
    if (networkResponse.status === 200) {
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    console.error('Cache first strategy failed:', error);
    
    // Return offline fallback
    if (request.destination === 'document') {
      return caches.match('/index.html');
    }
    
    return new Response('Offline', {
      status: 503,
      statusText: 'Service Unavailable'
    });
  }
}

// Network first strategy - for external resources
async function networkFirst(request) {
  try {
    const networkResponse = await fetch(request);
    
    // Cache successful responses
    if (networkResponse.status === 200) {
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    console.log('Network failed, trying cache:', error);
    
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    
    return new Response('Offline', {
      status: 503,
      statusText: 'Service Unavailable'
    });
  }
}

// Background sync for data synchronization
self.addEventListener('sync', event => {
  console.log('Service Worker: Background sync triggered', event.tag);
  
  if (event.tag === 'sync-occurrences') {
    event.waitUntil(syncOccurrences());
  }
});

// Sync occurrences when online
async function syncOccurrences() {
  try {
    console.log('Service Worker: Syncing occurrences...');
    
    // Open IndexedDB and get pending occurrences
    const db = await openDB('ProtocoloAPH', 1);
    const transaction = db.transaction(['occurrences'], 'readonly');
    const store = transaction.objectStore('occurrences');
    const occurrences = await store.getAll();
    
    // Here you would typically send data to your backend API
    // For now, we'll just log it
    console.log('Service Worker: Occurrences to sync:', occurrences);
    
    // Mark as synced (in a real app, you'd update the database)
    // This is a placeholder for the sync logic
    
  } catch (error) {
    console.error('Service Worker: Sync failed', error);
  }
}

// Helper function to open IndexedDB
function openDB(name, version) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(name, version);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
}

// Push notifications for critical alerts
self.addEventListener('push', event => {
  console.log('Service Worker: Push notification received');
  
  const options = {
    body: event.data ? event.data.text() : 'Nova atualização do PROTOCOLO APH',
    icon: '/icon-192.png',
    badge: '/badge-72.png',
    vibrate: [200, 100, 200],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'Abrir Aplicativo',
        icon: '/checkmark.png'
      },
      {
        action: 'close',
        title: 'Fechar',
        icon: '/xmark.png'
      }
    ]
  };
  
  event.waitUntil(
    self.registration.showNotification('PROTOCOLO APH', options)
  );
});

// Handle notification clicks
self.addEventListener('notificationclick', event => {
  console.log('Service Worker: Notification clicked', event);
  
  event.notification.close();
  
  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// Periodic background sync for updates
self.addEventListener('periodicsync', event => {
  if (event.tag === 'update-protocols') {
    event.waitUntil(updateProtocols());
  }
});

// Update medical protocols
async function updateProtocols() {
  try {
    console.log('Service Worker: Updating protocols...');
    
    // In a real application, this would fetch the latest protocols
    // from a medical authority server
    const response = await fetch('/api/protocols/latest', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (response.ok) {
      const protocols = await response.json();
      
      // Cache the updated protocols
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put('/api/protocols/latest', new Response(JSON.stringify(protocols)));
      
      console.log('Service Worker: Protocols updated successfully');
    }
  } catch (error) {
    console.error('Service Worker: Protocol update failed', error);
  }
}

// Message handling for client communication
self.addEventListener('message', event => {
  console.log('Service Worker: Message received', event.data);
  
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'GET_VERSION') {
    event.ports[0].postMessage({ version: CACHE_NAME });
  }
});

// Handle app installation
self.addEventListener('beforeinstallprompt', event => {
  console.log('Service Worker: Install prompt triggered');
  // Prevent the default prompt
  event.preventDefault();
  // Store the event for later use
  self.installPrompt = event;
});

// Handle app shortcuts (for Android)
self.addEventListener('appinstalled', event => {
  console.log('Service Worker: App installed successfully');
  // Track app installation
});

// Error handling
self.addEventListener('error', event => {
  console.error('Service Worker: Error occurred', event.error);
});

self.addEventListener('unhandledrejection', event => {
  console.error('Service Worker: Unhandled promise rejection', event.reason);
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    STATIC_CACHE,
    DYNAMIC_CACHE,
    cacheFirst,
    networkFirst
  };
}