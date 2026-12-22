// retoDiario.js — Reto del día: 5 preguntas (una de cada prueba) que cambian cada día.
// Todos los estudiantes reciben las mismas preguntas el mismo día, así pueden
// comparar con sus compañeros. Se elige con un sorteo que depende solo de la fecha.
import { leer, escribir } from './almacenamiento.js'
import { diaLocal, calcularRacha } from './logros.js'
import { PRUEBAS } from '../data/pruebas.js'
import { esConteo } from './validaciones.js'

export const CLAVE_RETOS = 'saber11.retos.v1'
export const PREGUNTAS_POR_RETO = Object.keys(PRUEBAS).length

// Número pseudoaleatorio reproducible a partir de un texto (FNV-1a + xorshift)
function generador(semilla) {
  let h = 2166136261
  for (const c of semilla) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return () => {
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5
    return (h >>> 0) / 4294967296
  }
}

export function preguntasDelDia(banco, fecha = new Date()) {
  const azar = generador(`saberweb-${diaLocal(fecha)}`)
  return Object.keys(PRUEBAS).map(prueba => {
    const opciones = banco.filter(q => q.prueba === prueba)
    return opciones[Math.floor(azar() * opciones.length)]
  }).filter(Boolean)
}

export const esReto = (dia, r) => /^\d{4}-\d{2}-\d{2}$/.test(dia) && esConteo(r)
const esRegistro = d => d && typeof d === 'object' && !Array.isArray(d) &&
  Object.entries(d).every(([dia, r]) => esReto(dia, r))

export function obtenerRetos() {
  return leer(CLAVE_RETOS, {}, esRegistro)
}

export function guardarReto(correctas, total, fecha = new Date()) {
  const retos = { ...obtenerRetos(), [diaLocal(fecha)]: { correctas, total } }
  // Se guardan los últimos 120 días
  const dias = Object.keys(retos).sort().slice(-120)
  escribir(CLAVE_RETOS, Object.fromEntries(dias.map(d => [d, retos[d]])))
}

export function retoDeHoy(retos = obtenerRetos(), fecha = new Date()) {
  return retos[diaLocal(fecha)] ?? null
}

// Racha de días seguidos con el reto completado
export function rachaDeRetos(retos = obtenerRetos(), hoy = new Date()) {
  const dias = Object.keys(retos).map(d => ({ fecha: `${d}T12:00:00` }))
  return calcularRacha(dias, hoy)
}
