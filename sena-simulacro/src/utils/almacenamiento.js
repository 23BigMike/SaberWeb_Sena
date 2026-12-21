// almacenamiento.js — Acceso seguro a localStorage para toda la aplicación.
//
// - Nunca lanza errores: si el navegador no permite guardar (modo privado,
//   sin espacio, datos dañados), devuelve el valor por defecto o false.
// - Valida lo que lee: si un dato no tiene la forma esperada, se descarta.
// - Avisa a la interfaz cuando algo cambia (evento "saberweb:datos"), para que
//   todas las pantallas que muestran ese dato se actualicen solas.

export const EVENTO_DATOS = 'saberweb:datos'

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

function avisar(clave) {
  try {
    window.dispatchEvent(new CustomEvent(EVENTO_DATOS, { detail: { clave } }))
  } catch {
    // sin ventana (por ejemplo, en scripts de Node)
  }
}

export function escribir(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor))
    avisar(clave)
    return true
  } catch {
    return false
  }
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
