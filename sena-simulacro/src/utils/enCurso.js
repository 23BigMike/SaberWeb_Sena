// enCurso.js — Guarda el simulacro que el estudiante no ha terminado, para
// continuarlo después (si sale, recarga la página o cierra el navegador).
// Igual que el historial, se queda solo en este navegador.

const CLAVE = 'saber11.enCurso.v1'

// Después de este tiempo un simulacro sin terminar se descarta
const VIGENCIA_MS = 7 * 24 * 60 * 60 * 1000

function esValido(d) {
  return d &&
    Array.isArray(d.preguntas) && d.preguntas.length > 0 &&
    Array.isArray(d.respuestas) &&
    Number.isInteger(d.indice) && d.indice >= 0 && d.indice < d.preguntas.length &&
    d.respuestas.length === d.indice &&
    typeof d.config === 'object' &&
    Date.now() - new Date(d.fecha).getTime() < VIGENCIA_MS
}

export function obtenerEnCurso() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE))
    if (esValido(datos)) return datos
    if (datos) localStorage.removeItem(CLAVE)
  } catch {
    // datos dañados o almacenamiento no disponible
  }
  return null
}

// estado: { config, esRepaso, preguntas, indice, respuestas, seleccion }
export function guardarEnCurso(estado) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify({ ...estado, fecha: new Date().toISOString() }))
  } catch {
    // Si el navegador no permite guardar, el simulacro sigue funcionando igual.
  }
}

export function borrarEnCurso() {
  try {
    localStorage.removeItem(CLAVE)
  } catch {
    // ignorar
  }
}
