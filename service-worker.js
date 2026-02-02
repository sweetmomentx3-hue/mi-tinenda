// Service Worker para Tienda Yapisanti
// Versión: 1.0.0

const CACHE_NAME = 'yapisanti-v1';
const urlsToCache = [
  '/tienda-admin-firebase-v2.html',
  '/tienda-cliente-firebase-v3.html'
];

// Instalación del Service Worker
self.addEventListener('install', (event) => {
  console.log('Service Worker instalado');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Archivos en caché');
        return cache.addAll(urlsToCache);
      })
  );
  self.skipWaiting(); // Activa inmediatamente el nuevo SW
});

// Activación del Service Worker
self.addEventListener('activate', (event) => {
  console.log('Service Worker activado');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Eliminando caché antigua:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  return self.clients.claim(); // Toma control inmediatamente
});

// Estrategia: Network First, luego Cache
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Si la respuesta es válida, la guardamos en caché
        if (response && response.status === 200) {
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return response;
      })
      .catch(() => {
        // Si falla la red, intentamos obtener desde caché
        return caches.match(event.request);
      })
  );
});

// Manejo de notificaciones push
self.addEventListener('push', (event) => {
  console.log('Notificación push recibida');
  
  let data = {
    title: 'Tienda Yapisanti',
    body: 'Nueva notificación',
    icon: '/icon-192.png'
  };

  if (event.data) {
    try {
      data = event.data.json();
    } catch (e) {
      data.body = event.data.text();
    }
  }

  const options = {
    body: data.body,
    icon: data.icon || '/icon-192.png',
    badge: '/icon-192.png',
    vibrate: [200, 100, 200],
    data: data,
    actions: data.actions || []
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// Manejo de clicks en notificaciones
self.addEventListener('notificationclick', (event) => {
  console.log('Click en notificación');
  event.notification.close();

  event.waitUntil(
    clients.openWindow('/tienda-admin-firebase-v2.html')
  );
});
