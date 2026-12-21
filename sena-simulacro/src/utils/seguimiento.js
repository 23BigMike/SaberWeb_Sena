// seguimiento.js — Registro de cada pregunta que el estudiante ha respondido.
//
// Por cada pregunta se guarda: v (veces vista), a (aciertos), f (fallos),
// u (fecha de la última vez) y c (si la última vez acertó).
// Con esto se calcula el estado de cada pregunta (nueva, acertada, fallada),
// la cobertura del banco y el "Repaso inteligente".
import { leer, escribir, borrar } from './almacenamiento.js'
import { mezclar } from './seleccion.js'

export const CLAVE_SEGUIMIENTO = 'saber11.seguimiento.v1'

const esRegistro = r => r && Number.isFinite(r.v) && Number.isFinite(r.a) && Number.isFinite(r.f)
const esSeguimiento = d => d && typeof d === 'object' && !Array.isArray(d) && Object.values(d).every(esRegistro)

export function obtenerSeguimiento() {
  return leer(CLAVE_SEGUIMIENTO, {}, esSeguimiento)
}

// Suma las respuestas de un simulacro (o repaso) al registro
export function registrarRespuestas(respuestas, fecha = new Date().toISOString(), base = obtenerSeguimiento()) {
  const seguimiento = { ...base }
  for (const r of respuestas) {
    const previo = seguimiento[r.preguntaId] ?? { v: 0, a: 0, f: 0 }
    seguimiento[r.preguntaId] = {
      v: previo.v + 1,
      a: previo.a + (r.correcta ? 1 : 0),
      f: previo.f + (r.correcta ? 0 : 1),
      u: fecha,
      c: Boolean(r.correcta),
    }
  }
  escribir(CLAVE_SEGUIMIENTO, seguimiento)
  return seguimiento
}

export function guardarSeguimiento(seguimiento) {
  return escribir(CLAVE_SEGUIMIENTO, seguimiento)
}

export function borrarSeguimiento() {
  borrar(CLAVE_SEGUIMIENTO)
}

// 'nueva' | 'acertada' | 'fallada' (según la última vez que la respondió)
export function estadoPregunta(seguimiento, id) {
  const r = seguimiento[id]
  if (!r) return 'nueva'
  return r.c ? 'acertada' : 'fallada'
}

// Une dos registros (por ejemplo, al importar un respaldo): gana el más reciente
export function combinarSeguimientos(a, b) {
  const resultado = { ...a }
  for (const [id, r] of Object.entries(b)) {
    if (!esRegistro(r)) continue
    const actual = resultado[id]
    if (!actual || (r.u ?? '') > (actual.u ?? '')) resultado[id] = r
  }
  return resultado
}

// Cobertura del banco: cuántas preguntas ha visto, por prueba y en total
export function coberturaBanco(banco, seguimiento) {
  const porPrueba = {}
  for (const q of banco) {
    porPrueba[q.prueba] ??= { vistas: 0, total: 0, falladas: 0 }
    porPrueba[q.prueba].total++
    if (seguimiento[q.id]) {
      porPrueba[q.prueba].vistas++
      if (!seguimiento[q.id].c) porPrueba[q.prueba].falladas++
    }
  }
  const vistas = Object.values(porPrueba).reduce((s, p) => s + p.vistas, 0)
  return { vistas, total: banco.length, porcentaje: banco.length ? Math.round((vistas / banco.length) * 100) : 0, porPrueba }
}

// Aciertos por dificultad a partir del registro de cada pregunta
export function aciertosPorDificultad(banco, seguimiento) {
  const resultado = {}
  for (const q of banco) {
    const r = seguimiento[q.id]
    if (!r) continue
    resultado[q.dificultad] ??= { correctas: 0, total: 0 }
    resultado[q.dificultad].correctas += r.a
    resultado[q.dificultad].total += r.v
  }
  return resultado
}

// Repaso inteligente: primero las que falló la última vez (las que más ha
// fallado van antes), luego las que nunca ha visto y por último las que
// acertó hace más tiempo. Así cada repaso ataca lo que más lo necesita.
export function seleccionInteligente(banco, seguimiento, cantidad = 10, ahora = Date.now()) {
  const puntaje = (q) => {
    const r = seguimiento[q.id]
    if (!r) return 2 + Math.random() * 0.5
    if (!r.c) return 3 + Math.min(r.f, 5) * 0.2 + Math.random() * 0.1
    const dias = (ahora - new Date(r.u ?? 0).getTime()) / 86400000
    return Math.min(dias / 30, 1) + Math.random() * 0.2 - (r.a / Math.max(r.v, 1)) * 0.3
  }
  return mezclar(
    banco.map(q => ({ q, p: puntaje(q) })).sort((x, y) => y.p - x.p).slice(0, cantidad).map(x => x.q)
  )
}
