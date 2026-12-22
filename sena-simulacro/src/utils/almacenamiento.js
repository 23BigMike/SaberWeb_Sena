// almacenamiento.js — Acceso seguro a localStorage para toda la aplicación.
//
// - Nunca lanza errores: si el navegador no permite guardar (modo privado,
//   sin espacio, datos dañados), devuelve el valor por defecto o false.
// - Valida lo que lee: si un dato no tiene la forma esperada, se descarta.
// - Avisa a la interfaz cuando algo cambia (evento "saberweb:datos"), para que
//   todas las pantallas que muestran ese dato se actualicen solas.
// - Avisa si no se pudo guardar (evento "saberweb:almacenamiento-fallo"), para que
//   el estudiante sepa que su progreso no está quedando en el equipo.

export const EVENTO_DATOS = 'saberweb:datos'
export const EVENTO_FALLO = 'saberweb:almacenamiento-fallo'

export function leer(clave, porDefecto, validar = () => true) {
  try {
    const texto = localStorage.getItem(clave)
    if (texto === null) return porDefecto
    const datos = JSON.parse(texto)
    return validar(datos) ? datos : porDefecto
  } catch {
    return porDefecto
  }
}

function emitir(evento, detail) {
  try {
    window.dispatchEvent(new CustomEvent(evento, { detail }))
  } catch {
    // sin ventana (por ejemplo, en scripts de Node)
  }
}
const avisar = (clave) => emitir(EVENTO_DATOS, { clave })

export function escribir(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor))
    avisar(clave)
    return true
  } catch {
    emitir(EVENTO_FALLO, { clave })
    return false
  }
}

// Guarda varios datos como una sola operación: o quedan todos o no cambia ninguno.
// datos: { clave: valor }
export function escribirVarios(datos) {
  const claves = Object.keys(datos)
  let anteriores
  try {
    anteriores = claves.map(c => localStorage.getItem(c))
    for (const c of claves) localStorage.setItem(c, JSON.stringify(datos[c]))
  } catch {
    try {
      // Primero se libera el espacio y luego se devuelve lo que había
      if (anteriores) {
        claves.forEach(c => localStorage.removeItem(c))
        claves.forEach((c, i) => { if (anteriores[i] !== null) localStorage.setItem(c, anteriores[i]) })
      }
    } catch {
      // almacenamiento no disponible
    }
    emitir(EVENTO_FALLO, { clave: claves[0] })
    return false
  }
  claves.forEach(avisar)
  return true
}

export function borrar(clave) {
  try {
    localStorage.removeItem(clave)
    avisar(clave)
  } catch {
    // ignorar
  }
}

// Espacio aproximado que ocupa la aplicación en el navegador (en KB)
export function espacioUsadoKB(prefijo = 'saber11.') {
  try {
    let bytes = 0
    for (let i = 0; i < localStorage.length; i++) {
      const clave = localStorage.key(i)
      if (clave?.startsWith(prefijo)) bytes += (clave.length + (localStorage.getItem(clave)?.length ?? 0)) * 2
    }
    return Math.round(bytes / 102.4) / 10
  } catch {
    return 0
  }
}
