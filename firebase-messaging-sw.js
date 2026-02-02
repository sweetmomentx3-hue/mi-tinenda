// Firebase Cloud Messaging Service Worker
importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-messaging-compat.js');

// Configuración de Firebase
firebase.initializeApp({
  apiKey: "AIzaSyDgMScqlXTqlGmtqgiwz81JoE2cwVQVooo",
  authDomain: "yapisanti.firebaseapp.com",
  projectId: "yapisanti",
  storageBucket: "yapisanti.firebasestorage.app",
  messagingSenderId: "895917044687",
  appId: "1:895917044687:web:da59d489e2255fa763d8ba"
});

const messaging = firebase.messaging();

// Manejo de mensajes en segundo plano
messaging.onBackgroundMessage((payload) => {
  console.log('Mensaje en segundo plano recibido:', payload);
  
  const notificationTitle = payload.notification.title || 'Tienda Yapisanti';
  const notificationOptions = {
    body: payload.notification.body,
    icon: payload.notification.icon || '/icon-192.png',
    badge: '/icon-192.png',
    vibrate: [200, 100, 200],
    data: payload.data
  };

  return self.registration.showNotification(notificationTitle, notificationOptions);
});
