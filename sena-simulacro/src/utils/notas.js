// notas.js — Notas personales del estudiante en cada pregunta.
import { leer, escribir } from './almacenamiento.js'

export const CLAVE_NOTAS = 'saber11.notas.v1'
export const MAXIMO_CARACTERES = 500

const esNotas = d => d && typeof d === 'object' && !Array.isArray(d) && Object.values(d).every(t => typeof t === 'string')

export function obtenerNotas() {
  return leer(CLAVE_NOTAS, {}, esNotas)
}

// Guarda (o borra, si queda vacía) la nota de una pregunta
export function guardarNota(id, texto) {
  const notas = { ...obtenerNotas() }
  const limpio = String(texto ?? '').trim().slice(0, MAXIMO_CARACTERES)
  if (limpio) notas[id] = limpio
  else delete notas[id]
  escribir(CLAVE_NOTAS, notas)
  return limpio
}

export function guardarNotas(notas) {
  return escribir(CLAVE_NOTAS, esNotas(notas) ? notas : {})
}
