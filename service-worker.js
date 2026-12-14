/*
 * Reclamos · Postventa — Service Worker
 *
 * Qué SÍ se guarda en caché: la interfaz estática propia (index.html,
 * manifest.json e iconos), para que la App abra sin red.
 *
 * Qué NUNCA se intercepta ni se guarda:
 *   - Solicitudes que no sean GET (altas, cambios, notas).
 *   - Google Apps Script y cualquier otro dominio externo (salvo el SDK versionado
 *     de Firebase Messaging y pdf.js 3.11.174, cache primero): el transporte hacia el servidor es
 *     una navegación de otro origen y no pasa por acá.
 *   - Rutas fuera del alcance de la App.
 *
 * Este archivo no reenvía solicitudes ni escribe en el backend.
 */

const VERSION = "2026.12.14-1";
const CACHE_PREFIX = "reclamos-";
const SHELL_CACHE = CACHE_PREFIX + "shell-" + VERSION;
const LIB_CACHE = CACHE_PREFIX + "firebase-13.4.0"; // SDK versionado e inmutable: sobrevive a las versiones de la App
const PDFJS_CACHE = CACHE_PREFIX + "pdfjs-3.11.174"; // pdf.js (lector de boletas en PDF), mismo criterio: versionado, cache primero

// pdf.js 3.11.174 desde cdnjs: la App lo carga bajo demanda; acá solo se guarda para poder leer PDF sin señal.
const PDFJS_PREFIX = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
const PDFJS_ASSETS = [PDFJS_PREFIX + "pdf.min.js", PDFJS_PREFIX + "pdf.worker.min.js"];

// Firebase Messaging (config pública). Las notificaciones push llegan con webpush.notification:
// el SDK las muestra solo en segundo plano; acá no se vuelve a mostrar nada.
const FIREBASE_LIB_PREFIX = "https://www.gstatic.com/firebasejs/13.4.0/";
const FIREBASE_COMPAT = [FIREBASE_LIB_PREFIX + "firebase-app-compat.js", FIREBASE_LIB_PREFIX + "firebase-messaging-compat.js"]; // los usa este SW
const FIREBASE_LIB_ASSETS = FIREBASE_COMPAT.concat([FIREBASE_LIB_PREFIX + "firebase-app.js", FIREBASE_LIB_PREFIX + "firebase-messaging.js"]); // + módulos que importa la App
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAE3JoxEzDvb-ULn5y8YMEUkJg6FwlrFpo",
  authDomain: "reclamos-postventa-37a63.firebaseapp.com",
  projectId: "reclamos-postventa-37a63",
  storageBucket: "reclamos-postventa-37a63.firebasestorage.app",
  messagingSenderId: "124411792898",
  appId: "1:124411792898:web:b77b5c13671c91dbcde11b",
};

const SCOPE_URL = new URL("./", self.location).href;
const INDEX_URL = new URL("./index.html", self.location).href;

const SHELL_ASSETS = [
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
].map((path) => new URL(path, self.location).href);

const SHELL_PATHS = new Set(SHELL_ASSETS.map((url) => new URL(url).pathname));
const NAVIGATION_TIMEOUT_MS = 5000;

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const shell = await caches.open(SHELL_CACHE);
      // cache: "reload" evita copiar una versión vieja desde la caché HTTP.
      await shell.addAll(SHELL_ASSETS.map((url) => new Request(url, { cache: "reload" })));
      // SDK de Firebase en caché (mejor esfuerzo; si falla, la instalación sigue).
      try {
        const lib = await caches.open(LIB_CACHE);
        await Promise.all(FIREBASE_LIB_ASSETS.map(async (url) => {
          if (await lib.match(url)) return;
          const response = await fetch(new Request(url, { mode: "cors", credentials: "omit" }));
          if (response.ok) await lib.put(url, response);
        }));
      } catch (error) { /* no crítico */ }
      // pdf.js en caché (mejor esfuerzo, igual que el SDK de Firebase).
      try {
        const pdf = await caches.open(PDFJS_CACHE);
        await Promise.all(PDFJS_ASSETS.map(async (url) => {
          if (await pdf.match(url)) return;
          const response = await fetch(new Request(url, { mode: "cors", credentials: "omit" }));
          if (response.ok) await pdf.put(url, response);
        }));
      } catch (error) { /* no crítico */ }
      // No se llama a skipWaiting(): la App avisa y el usuario aplica la versión nueva.
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== SHELL_CACHE && key !== LIB_CACHE && key !== PDFJS_CACHE)
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type === "SKIP_WAITING") self.skipWaiting();
  else if (data.type === "GET_VERSION" && event.source) {
    event.source.postMessage({ type: "VERSION", version: VERSION });
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  let url;
  try {
    url = new URL(request.url);
  } catch (error) {
    return;
  }

  // Externo: únicamente el SDK versionado de Firebase y pdf.js (cache primero).
  const libreria = url.href.startsWith(FIREBASE_LIB_PREFIX) ? LIB_CACHE : url.href.startsWith(PDFJS_PREFIX) ? PDFJS_CACHE : "";
  if (libreria) {
    event.respondWith(cacheFirstLibrary(request, libreria));
    return;
  }

  // Solo el mismo origen y dentro del alcance; el resto va directo a la red.
  if (url.origin !== self.location.origin) return;
  if (!url.href.startsWith(SCOPE_URL)) return;
  if (url.pathname.endsWith("/service-worker.js")) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirstNavigation(request, url));
    return;
  }
  if (SHELL_PATHS.has(url.pathname)) {
    event.respondWith(staleWhileRevalidate(request));
  }
});

// Toque en una notificación: enfoca una ventana de la App llevándola al link, o abre una nueva.
self.addEventListener("notificationclick", (event) => {
  event.stopImmediatePropagation(); // este manejador reemplaza al del SDK (se registra antes que firebase.messaging())
  event.notification.close();
  const data = event.notification.data || {};
  const link = (data.FCM_MSG && data.FCM_MSG.notification && data.FCM_MSG.notification.click_action) ||
    (data.FCM_MSG && data.FCM_MSG.fcmOptions && data.FCM_MSG.fcmOptions.link) ||
    (data.fcmOptions && data.fcmOptions.link) || data.link || SCOPE_URL;
  let destino = SCOPE_URL;
  try {
    const u = new URL(link, SCOPE_URL);
    if (u.href.startsWith(SCOPE_URL)) destino = u.href; // nunca fuera del alcance de la App
  } catch (error) { /* usa el alcance */ }
  event.waitUntil(
    (async () => {
      const ventanas = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      const propia = ventanas.find((c) => c.url.startsWith(SCOPE_URL));
      if (propia) {
        try { await propia.focus(); } catch (error) { /* sigue */ }
        try { if (propia.navigate) await propia.navigate(destino); } catch (error) { /* queda enfocada */ }
        return;
      }
      await self.clients.openWindow(destino);
    })(),
  );
});

async function cacheFirstLibrary(request, nombreCache) {
  const cache = await caches.open(nombreCache);
  const cached = await cache.match(request.url);
  if (cached) return cached;
  const response = await fetch(request);
  if (response && response.ok && response.type === "cors") await cache.put(request.url, response.clone());
  return response;
}

function isAppShellPath(url) {
  const scopePath = new URL(SCOPE_URL).pathname;
  return url.pathname === scopePath || url.pathname === scopePath + "index.html";
}

/** Navegaciones: red primero (5 s) y, si falla o tarda, la copia en caché. */
async function networkFirstNavigation(request, url) {
  const cache = await caches.open(SHELL_CACHE);

  const network = fetch(request.url, { cache: "no-cache", credentials: "same-origin", redirect: "follow" }).then(async (fetched) => {
    // Una respuesta "redirected" no puede responder a una navegación.
    const response = fetched && fetched.redirected
      ? new Response(await fetched.blob(), { status: fetched.status, statusText: fetched.statusText, headers: fetched.headers })
      : fetched;
    if (response && response.ok && fetched.type === "basic" && isAppShellPath(url)) {
      await cache.put(INDEX_URL, response.clone());
    }
    return response;
  });

  try {
    const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), NAVIGATION_TIMEOUT_MS));
    return await Promise.race([network, timeout]);
  } catch (error) {
    network.catch(() => {}); // si la red responde tarde, igual actualiza la caché
    const cached = (await cache.match(INDEX_URL)) || (await caches.match(INDEX_URL, { ignoreSearch: true }));
    return cached || offlineFallback();
  }
}

/** Interfaz estática propia: respuesta inmediata desde caché y actualización en segundo plano. */
async function staleWhileRevalidate(request) {
  const cache = await caches.open(SHELL_CACHE);
  const cached = await cache.match(request, { ignoreSearch: true });
  const update = fetch(request)
    .then(async (response) => {
      if (response && response.ok && response.type === "basic") await cache.put(request, response.clone());
      return response;
    })
    .catch(() => null);
  if (cached) return cached;
  const fresh = await update;
  return fresh || new Response("", { status: 504, statusText: "Sin conexión" });
}

function offlineFallback() {
  const html =
    '<!doctype html><html lang="es"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>Reclamos sin conexión</title>" +
    "<style>body{margin:0;min-height:100vh;display:grid;place-items:center;" +
    "font-family:system-ui,sans-serif;background:#f4f5f7;color:#0f172a;padding:24px}" +
    "@media (prefers-color-scheme:dark){body{background:#0f1115;color:#eef1f5}}" +
    "main{max-width:420px;text-align:center}button{margin-top:14px;padding:12px 18px;" +
    "border:0;border-radius:14px;background:#0e6f7a;color:#fff;font-weight:700}</style>" +
    "</head><body><main><h1>Reclamos</h1><p>No hay conexión y la App todavía " +
    "no se guardó en este dispositivo. Conectate a internet y volvé a intentar.</p>" +
    '<button onclick="location.reload()">Reintentar</button></main></body></html>';
  return new Response(html, { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

// Al final a propósito: el notificationclick de arriba debe registrarse antes que el del SDK.
// Si importScripts falla (sin conexión), el SW sigue funcionando sin push de fondo.
try {
  importScripts(...FIREBASE_COMPAT);
  firebase.initializeApp(FIREBASE_CONFIG);
  firebase.messaging();
} catch (error) {
  // Sin conexión al instalar: el SW se instala igual y las push quedan para la próxima versión del SW.
}
