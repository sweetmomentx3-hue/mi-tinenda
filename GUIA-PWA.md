# 📱 GUÍA COMPLETA: CONVERTIR TU TIENDA EN PWA

## 🎯 ¿QUÉ ES UNA PWA?
Una Progressive Web App (PWA) es tu aplicación web que funciona como app nativa:
- Se instala en el teléfono
- Funciona sin conexión
- Envía notificaciones push
- Pantalla completa (sin barra del navegador)

---

## 📂 ARCHIVOS CREADOS

### 1. **manifest.json**
**¿Qué hace?**
- Define cómo se ve tu app cuando se instala
- Nombre de la app, ícono, colores
- Configuración de pantalla completa

**NO TOCAR:**
- Los nombres de los archivos en `start_url`
- La estructura JSON

**PUEDES CAMBIAR:**
- `name`: Nombre completo de tu tienda
- `short_name`: Nombre corto (máx 12 caracteres)
- `theme_color` y `background_color`: Colores de tu tienda

---

### 2. **service-worker.js**
**¿Qué hace?**
- Permite que la app funcione sin internet
- Guarda archivos en caché
- Maneja notificaciones push
- Se actualiza automáticamente

**NO TOCAR:**
- Toda la lógica del service worker
- Los event listeners

**PUEDES CAMBIAR:**
- `CACHE_NAME`: Cambia el número de versión cuando actualices (ej: `yapisanti-v2`)
- La lista de archivos en `urlsToCache` si cambias nombres de archivos

---

### 3. **firebase-messaging-sw.js**
**¿Qué hace?**
- Maneja notificaciones de Firebase en segundo plano
- Funciona incluso con la pantalla apagada (Android)

**NO TOCAR:**
- ¡NADA! Este archivo debe quedar exactamente así

---

## 🔧 PASO 1: PREPARAR LOS ARCHIVOS HTML

Necesitas agregar estas líneas al `<head>` de tu **tienda-admin-firebase-v2.html**:

```html
<!-- PWA Meta Tags -->
<meta name="theme-color" content="#667eea">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Yapisanti">

<!-- Manifest -->
<link rel="manifest" href="/manifest.json">

<!-- Iconos para iOS -->
<link rel="apple-touch-icon" href="/icon-192.png">
<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">
<link rel="icon" type="image/png" sizes="512x512" href="/icon-512.png">
```

Y antes de cerrar `</body>`, agrega:

```html
<!-- PWA Registration -->
<script>
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/service-worker.js')
        .then((registration) => {
          console.log('✅ Service Worker registrado');
        })
        .catch((error) => {
          console.log('❌ Error al registrar SW:', error);
        });
    });
  }
</script>
```

---

## 🎨 PASO 2: CREAR LOS ÍCONOS

Necesitas crear 2 íconos en formato PNG:

1. **icon-192.png** (192x192 píxeles)
2. **icon-512.png** (512x512 píxeles)

### Opción A: Crear con Canva (Gratis)
1. Ve a canva.com
2. Crea diseño personalizado de 512x512 px
3. Agrega tu logo o emoji 🍬
4. Fondo de color (#667eea recomendado)
5. Descarga como PNG
6. Usa https://www.iloveimg.com/resize-image para crear la versión de 192x192

### Opción B: Generador automático
1. Ve a https://www.pwabuilder.com/imageGenerator
2. Sube una imagen
3. Descarga los íconos generados
4. Renombra a `icon-192.png` y `icon-512.png`

---

## 📁 PASO 3: ORGANIZAR ARCHIVOS

Tu carpeta debe verse así:

```
📁 tu-tienda/
├── 📄 tienda-admin-firebase-v2.html
├── 📄 tienda-cliente-firebase-v3.html
├── 📄 manifest.json
├── 📄 service-worker.js
├── 📄 firebase-messaging-sw.js
├── 🖼️ icon-192.png
└── 🖼️ icon-512.png
```

---

## 🌐 PASO 4: SUBIR A UN SERVIDOR

**IMPORTANTE:** Las PWA SOLO funcionan con HTTPS (conexión segura).

### Opción 1: GitHub Pages (RECOMENDADO - 100% GRATIS)

1. **Crear cuenta en GitHub**
   - Ve a github.com
   - Crea cuenta gratis

2. **Crear repositorio**
   - Click en "New repository"
   - Nombre: `mi-tienda` (o el que quieras)
   - Marca "Public"
   - Click "Create repository"

3. **Subir archivos**
   - Click en "uploading an existing file"
   - Arrastra TODOS los archivos
   - Click "Commit changes"

4. **Activar GitHub Pages**
   - Ve a Settings → Pages
   - Source: "Deploy from a branch"
   - Branch: "main"
   - Click "Save"

5. **Obtener URL**
   - Espera 2-3 minutos
   - Tu app estará en: `https://TU-USUARIO.github.io/mi-tienda/tienda-admin-firebase-v2.html`

### Opción 2: Netlify (GRATIS)

1. Ve a netlify.com
2. Arrastra tu carpeta completa
3. ¡Listo! Te da una URL automáticamente

### Opción 3: Vercel (GRATIS)

1. Ve a vercel.com
2. Importa tu proyecto
3. Deploy automático

---

## 📲 PASO 5: INSTALAR EN ANDROID

1. **Abre Chrome** en tu Android
2. Ve a la URL de tu app
3. Verás un mensaje "Agregar a pantalla de inicio"
   - O en el menú (⋮) → "Agregar a pantalla de inicio"
4. Click "Agregar"
5. ¡La app aparece en tu pantalla de inicio!

**Características en Android:**
✅ Funciona con pantalla apagada
✅ Notificaciones push
✅ Pantalla completa
✅ Ícono en el drawer de apps

---

## 🍎 PASO 6: INSTALAR EN IPHONE

1. **Abre Safari** (debe ser Safari, no Chrome)
2. Ve a la URL de tu app
3. Click en el botón "Compartir" (cuadro con flecha)
4. Scroll y selecciona "Agregar a pantalla de inicio"
5. Click "Agregar"

**⚠️ Limitaciones en iPhone:**
- ❌ No soporta notificaciones push (limitación de Apple)
- ❌ Service Worker limitado
- ✅ Funciona como app
- ✅ Pantalla completa
- ✅ Ícono personalizado

---

## 🔔 PASO 7: CONFIGURAR NOTIFICACIONES PUSH (SOLO ANDROID)

### 7.1 Obtener VAPID Key de Firebase

1. Ve a Firebase Console → Project Settings
2. Cloud Messaging
3. Web Push certificates
4. Click "Generate key pair"
5. Copia la "Key pair"

### 7.2 Agregar al HTML Admin

En tu `tienda-admin-firebase-v2.html`, después de inicializar Firebase, agrega:

```javascript
import { getMessaging, getToken, onMessage } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-messaging.js';

const messaging = getMessaging(app);

// Solicitar permiso y obtener token
async function requestNotificationPermission() {
    try {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
            const token = await getToken(messaging, {
                vapidKey: 'TU_VAPID_KEY_AQUI'
            });
            console.log('Token FCM:', token);
            // Guarda este token en Firestore para enviar notificaciones
        }
    } catch (error) {
        console.log('Error al obtener permiso:', error);
    }
}

// Escuchar mensajes cuando la app está abierta
onMessage(messaging, (payload) => {
    console.log('Mensaje recibido:', payload);
    new Notification(payload.notification.title, {
        body: payload.notification.body,
        icon: '/icon-192.png'
    });
});

// Llamar al cargar
requestNotificationPermission();
```

### 7.3 Enviar notificación cuando hay nuevo pedido

Modifica la función donde se crea un pedido:

```javascript
// Después de crear el pedido en Firestore
async function sendPushNotification(amount) {
    // Aquí deberías usar Cloud Functions de Firebase
    // O un backend simple para enviar la notificación
    // Ejemplo de cómo sería:
    
    const message = {
        notification: {
            title: '🛒 Nueva compra',
            body: `Total: S/ ${amount.toFixed(2)}`
        },
        token: 'TOKEN_DEL_ADMIN' // El token que guardaste antes
    };
    
    // Enviar usando Firebase Admin SDK (requiere backend)
}
```

**IMPORTANTE:** Para enviar notificaciones desde Firebase necesitas:
- Firebase Cloud Functions (gratuitas hasta 125K invocaciones/mes)
- O un backend simple (Node.js, Python, etc.)

---

## 🔄 PASO 8: ACTUALIZAR LA PWA

Cuando hagas cambios a tu código:

1. **Modifica el service worker:**
   ```javascript
   const CACHE_NAME = 'yapisanti-v2'; // Cambia el número
   ```

2. **Sube los archivos nuevos** a tu servidor (GitHub Pages/Netlify/etc.)

3. **En los teléfonos:**
   - Android: La app se actualiza automáticamente en ~24 horas
   - iPhone: Cierra y abre la app
   - O fuerza actualización: Mantén presionado el ícono → Info → Borrar datos

---

## 🔍 PASO 9: PROBAR QUE TODO FUNCIONA

### Test 1: Service Worker
1. Abre Chrome DevTools (F12)
2. Application → Service Workers
3. Debe aparecer "✅ Activated and running"

### Test 2: Manifest
1. DevTools → Application → Manifest
2. Verifica que aparezcan los íconos

### Test 3: Instalación
1. En Chrome: Verás ícono ➕ en la barra de direcciones
2. Click para instalar

### Test 4: Offline
1. DevTools → Network → Offline
2. Refresca la página
3. Debe seguir funcionando

### Test 5: Notificaciones (Android)
1. DevTools → Application → Push Messaging
2. Click "Send Test Message"
3. Debe aparecer notificación

---

## 📦 EXTRA: CONVERTIR A APK (OPCIONAL)

### Opción 1: PWA Builder (MÁS FÁCIL)

1. Ve a https://www.pwabuilder.com
2. Ingresa tu URL
3. Click "Start"
4. Click "Package For Stores"
5. Selecciona "Android"
6. Download APK
7. Instala en tu Android (habilita "Fuentes desconocidas")

### Opción 2: Bubblewrap

```bash
# Instalar Node.js primero (nodejs.org)

# Instalar Bubblewrap
npm install -g @bubblewrap/cli

# Crear proyecto
bubblewrap init --manifest=https://tu-url.com/manifest.json

# Generar APK
bubblewrap build

# El APK estará en: ./app-release-signed.apk
```

---

## ⚠️ COSAS IMPORTANTES A RECORDAR

### ✅ LO QUE PUEDES CAMBIAR:
- Colores en manifest.json
- Nombre de la tienda
- Íconos
- Versión del caché en service-worker.js
- Tu código HTML/CSS/JS

### ❌ LO QUE NO DEBES TOCAR:
- Estructura del service-worker.js
- firebase-messaging-sw.js
- Estructura del manifest.json
- Nombres de archivos (si los cambias, actualiza manifest y SW)

### 🔄 CUANDO ACTUALICES:
1. Cambia versión del caché: `yapisanti-v2`, `yapisanti-v3`, etc.
2. Sube archivos nuevos
3. Espera que usuarios reciban actualización (automático)

---

## 🆘 PROBLEMAS COMUNES

**❌ "No se puede instalar"**
- Verifica que estés usando HTTPS
- Revisa que manifest.json esté en la raíz
- Asegúrate que los íconos existan

**❌ "Service Worker no se registra"**
- Abre DevTools → Console
- Busca errores en rojo
- Verifica que service-worker.js esté en la raíz

**❌ "Notificaciones no llegan"**
- Solo funcionan en Android
- Verifica que hayas dado permiso
- Revisa que VAPID key esté correcta

**❌ "No funciona offline"**
- Da tiempo al SW para cachear (primera visita)
- Verifica en DevTools → Application → Cache Storage

---

## 📊 COSTOS (TODO GRATIS)

- ✅ GitHub Pages: GRATIS (ilimitado)
- ✅ Firebase Firestore: GRATIS hasta 50K lecturas/día
- ✅ Firebase Storage: GRATIS hasta 5GB
- ✅ Firebase Cloud Messaging: GRATIS (ilimitado)
- ✅ Netlify/Vercel: GRATIS con límites generosos

**Total: S/ 0.00** 💰

---

## 🎓 RESUMEN RÁPIDO

1. ✅ Agrega meta tags al HTML
2. ✅ Crea íconos (192x192 y 512x512)
3. ✅ Sube a GitHub Pages/Netlify
4. ✅ Instala en Android/iPhone
5. ✅ (Opcional) Configura notificaciones push
6. ✅ (Opcional) Genera APK

---

## 📞 SIGUIENTE PASO

1. Crea los íconos
2. Agrega las líneas al HTML
3. Sube a GitHub Pages
4. ¡Prueba en tu teléfono!

¿Necesitas ayuda con algún paso específico? 😊
