// busqueda.js — Búsqueda y filtros del explorador del banco de preguntas.
import { habilidadDe } from '../data/habilidades.js'

// Quita tildes y pasa a minúsculas para comparar sin importar cómo se escriba
export function normalizar(texto) {
  return String(texto ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export const habilidadDePregunta = q => q.habilidad ?? habilidadDe(q.id)

// Texto en el que se busca: enunciado, contexto, opciones, explicación y "qué evalúa"
function textoBuscable(q) {
  return normalizar([
    q.id, q.enunciado, q.contexto, q.fuente, q.explicacion, q.evalua,
    ...q.opciones.map(o => o.texto),
  ].join(' '))
}

const indice = new WeakMap()
function textoDe(q) {
  if (!indice.has(q)) indice.set(q, textoBuscable(q))
  return indice.get(q)
}

// Estado de una pregunta para el estudiante
function cumpleEstado(q, estado, seguimiento, marcadas, notas) {
  if (estado === 'todas') return true
  if (estado === 'connota') return Boolean(notas[q.id])
  if (estado === 'guardadas') return marcadas.includes(q.id)
  const r = seguimiento[q.id]
  if (estado === 'nuevas') return !r
  if (estado === 'falladas') return Boolean(r) && !r.c
  if (estado === 'acertadas') return Boolean(r) && r.c
  return true
}

// filtros: { texto, prueba, dificultad, habilidad, recurso: 'todas' | 'tabla' | 'grafica',
//            estado: 'todas' | 'guardadas' | 'connota' | 'nuevas' | 'falladas' | 'acertadas' }
// datos: { seguimiento, marcadas, notas } del estudiante (para filtrar por estado)
export function buscarPreguntas(banco, { texto = '', prueba = 'Todas', dificultad = 'Todas', habilidad = 'Todas', recurso = 'todas', estado = 'todas' } = {}, { seguimiento = {}, marcadas = [], notas = {} } = {}) {
  const palabras = normalizar(texto).split(/\s+/).filter(Boolean)
  return banco.filter(q =>
    cumpleEstado(q, estado, seguimiento, marcadas, notas) &&
    (prueba === 'Todas' || q.prueba === prueba) &&
    (dificultad === 'Todas' || q.dificultad === dificultad) &&
    (habilidad === 'Todas' || habilidadDePregunta(q) === habilidad) &&
    (recurso === 'todas' || (recurso === 'tabla' ? q.tabla : q.grafica)) &&
    palabras.every(p => textoDe(q).includes(p))
  )
}

// Cuenta cuántas preguntas hay por valor de un campo (para las estadísticas del banco)
export function contarPor(banco, campo) {
  const conteo = {}
  for (const q of banco) {
    const valor = typeof campo === 'function' ? campo(q) : q[campo]
    conteo[valor] = (conteo[valor] ?? 0) + 1
  }
  return conteo
}

export function paginar(lista, pagina, porPagina) {
  const totalPaginas = Math.max(1, Math.ceil(lista.length / porPagina))
  const actual = Math.min(Math.max(1, pagina), totalPaginas)
  return {
    items: lista.slice((actual - 1) * porPagina, actual * porPagina),
    pagina: actual,
    totalPaginas,
  }
}
