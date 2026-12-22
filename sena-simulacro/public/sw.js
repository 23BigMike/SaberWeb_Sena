// sw.js — Permite usar la app sin internet.
// SaberWeb SENA · Autor: MIGUEL ANGEL NARVAEZ MONTUFAR
// - Páginas: primero la red (para recibir actualizaciones); si no hay conexión, la copia guardada.
// - Archivos (código, estilos, imágenes, fuentes): la copia guardada, actualizándola en segundo plano.

const VERSION = 'saber11-v6.1'
const INICIALES = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png']

self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches.open(VERSION).then(cache => cache.addAll(INICIALES)).then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches.keys()
      .then(claves => Promise.all(claves.filter(c => c !== VERSION).map(c => caches.delete(c))))
      .then(() => self.clients.claim())
  )
})

const esFuente = (url) => url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com'

self.addEventListener('fetch', (evento) => {
  const { request } = evento
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin && !esFuente(url)) return

  // Navegación: red primero
  if (request.mode === 'navigate') {
    evento.respondWith(
      fetch(request)
        .then(respuesta => {
          const copia = respuesta.clone()
          caches.open(VERSION).then(cache => cache.put('./index.html', copia))
          return respuesta
        })
        .catch(() => caches.match('./index.html'))
    )
    return
  }

  // Demás archivos: copia guardada y actualización en segundo plano
  evento.respondWith(
    caches.open(VERSION).then(async cache => {
      const guardada = await cache.match(request)
      const deRed = fetch(request)
        .then(respuesta => {
          if (respuesta.ok || respuesta.type === 'opaque') cache.put(request, respuesta.clone())
          return respuesta
        })
        .catch(() => guardada)
      return guardada || deRed
    })
  )
})
