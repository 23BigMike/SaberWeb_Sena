// marcadas.js — Preguntas que el estudiante guarda (⭐) para repasarlas después.
import { leer, escribir, borrar } from './almacenamiento.js'

export const CLAVE_MARCADAS = 'saber11.marcadas.v1'
const MAXIMO = 300

const esLista = d => Array.isArray(d) && d.every(Number.isInteger)

export function obtenerMarcadas() {
  return leer(CLAVE_MARCADAS, [], esLista)
}

export function estaMarcada(id, marcadas = obtenerMarcadas()) {
  return marcadas.includes(id)
}

// Agrega o quita una pregunta; devuelve si quedó marcada
export function alternarMarcada(id) {
  const marcadas = obtenerMarcadas()
  const marcada = marcadas.includes(id)
  const nuevas = marcada ? marcadas.filter(m => m !== id) : [id, ...marcadas].slice(0, MAXIMO)
  escribir(CLAVE_MARCADAS, nuevas)
  return !marcada
}

// Lista sin repetidos ni valores extraños, con el máximo permitido
export const depurarMarcadas = (ids) => [...new Set(ids.filter(Number.isInteger))].slice(0, MAXIMO)

export function guardarMarcadas(ids) {
  return escribir(CLAVE_MARCADAS, depurarMarcadas(ids))
}

export function borrarMarcadas() {
  borrar(CLAVE_MARCADAS)
}
