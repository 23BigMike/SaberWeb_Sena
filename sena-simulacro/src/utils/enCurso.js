// enCurso.js — Guarda el simulacro que el estudiante no ha terminado, para
// continuarlo después (si sale, recarga la página o cierra el navegador).
// Igual que el historial, se queda solo en este navegador.

import { leer, escribir, borrar } from './almacenamiento.js'

const CLAVE = 'saber11.enCurso.v1'

// Después de este tiempo un simulacro sin terminar se descarta
const VIGENCIA_MS = 7 * 24 * 60 * 60 * 1000

const esPregunta = q => Boolean(q) && Number.isInteger(q.id) && typeof q.enunciado === 'string' && Array.isArray(q.opciones)

function esValido(d) {
  return Boolean(d) &&
    Array.isArray(d.preguntas) && d.preguntas.length > 0 && d.preguntas.every(esPregunta) &&
    Array.isArray(d.respuestas) &&
    Number.isInteger(d.indice) && d.indice >= 0 && d.indice < d.preguntas.length &&
    d.respuestas.length === d.indice &&
    Boolean(d.config) && typeof d.config === 'object' &&
    Date.now() - new Date(d.fecha).getTime() < VIGENCIA_MS
}

export function obtenerEnCurso() {
  const datos = leer(CLAVE, null)
  if (esValido(datos)) return datos
  if (datos) borrar(CLAVE)
  return null
}

// estado: { config, esRepaso, preguntas, indice, respuestas, seleccion }
export function guardarEnCurso(estado) {
  // Si el navegador no permite guardar, el simulacro sigue funcionando igual
  escribir(CLAVE, { ...estado, fecha: new Date().toISOString() })
}

export function borrarEnCurso() {
  borrar(CLAVE)
}
