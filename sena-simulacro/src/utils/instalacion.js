// instalacion.js — Botón "Instalar app".
// Chrome (Android y computador) avisa con el evento "beforeinstallprompt" que la app
// se puede instalar. Ese aviso llega apenas carga la página, a veces antes que React,
// por eso se escucha desde aquí (este archivo se importa en main.jsx).

let aviso = null
const suscriptores = new Set()
const notificar = () => suscriptores.forEach(fn => fn())

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault() // se muestra con nuestro botón, no con la barra automática
    aviso = e
    notificar()
  })
  window.addEventListener('appinstalled', () => {
    aviso = null
    notificar()
  })
}

export function suscribirInstalacion(fn) {
  suscriptores.add(fn)
  return () => suscriptores.delete(fn)
}

export const puedeInstalar = () => aviso !== null

// Abre la ventana de instalación de Chrome. Devuelve 'accepted' | 'dismissed' | null
export async function instalar() {
  if (!aviso) return null
  const e = aviso
  aviso = null // cada aviso solo se puede usar una vez
  notificar()
  await e.prompt()
  const { outcome } = await e.userChoice
  return outcome
}

// ¿La app ya está abierta como app instalada?
export function estaInstalada() {
  return window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true
}

export function esIOS() {
  const ua = window.navigator.userAgent
  return /iPad|iPhone|iPod/.test(ua) || (ua.includes('Macintosh') && navigator.maxTouchPoints > 1)
}

export const esAndroid = () => /Android/i.test(window.navigator.userAgent)
