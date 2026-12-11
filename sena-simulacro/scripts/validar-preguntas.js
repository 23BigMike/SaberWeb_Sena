// Revisa que todas las preguntas del banco estén bien construidas.
// Uso: npm run validar

import questions from '../src/data/questions.js'
import { PRUEBAS, PREGUNTAS_POR_SIMULACRO } from '../src/data/pruebas.js'
import { HABILIDADES, habilidadDe, getHabilidad } from '../src/data/habilidades.js'

const DIFICULTADES = ['Baja', 'Media', 'Alta']
const MINIMO_PREGUNTAS = 100
const errores = []
const ids = new Set()

for (const q of questions) {
  const ref = `Pregunta ${q.id ?? '(sin id)'}`

  if (typeof q.id !== 'number') errores.push(`${ref}: falta un id numérico`)
  else if (ids.has(q.id)) errores.push(`${ref}: id repetido`)
  ids.add(q.id)

  if (!PRUEBAS[q.prueba]) errores.push(`${ref}: prueba desconocida "${q.prueba}"`)
  if (!DIFICULTADES.includes(q.dificultad)) errores.push(`${ref}: dificultad inválida "${q.dificultad}"`)
  if (!q.enunciado?.trim()) errores.push(`${ref}: falta el enunciado`)
  if (!q.explicacion?.trim()) errores.push(`${ref}: falta la explicación`)

  const letras = (q.opciones ?? []).map(o => o.letra)
  if (letras.length < 3) errores.push(`${ref}: debe tener al menos 3 opciones`)
  if (new Set(letras).size !== letras.length) errores.push(`${ref}: hay letras de opción repetidas`)
  if ((q.opciones ?? []).some(o => !o.texto?.trim())) errores.push(`${ref}: hay una opción sin texto`)
  if (!letras.includes(q.respuestaCorrecta)) errores.push(`${ref}: la respuesta correcta "${q.respuestaCorrecta}" no está entre las opciones`)

  // Tablas y gráficas
  if (q.tabla) {
    const { encabezados, filas } = q.tabla
    if (!Array.isArray(encabezados) || !encabezados.length) errores.push(`${ref}: la tabla no tiene encabezados`)
    else if (!Array.isArray(filas) || !filas.length) errores.push(`${ref}: la tabla no tiene filas`)
    else if (filas.some(f => f.length !== encabezados.length)) errores.push(`${ref}: alguna fila de la tabla no tiene ${encabezados.length} celdas`)
  }
  if (q.grafica) {
    const { tipo, etiquetas, series } = q.grafica
    if (!['barras', 'lineas'].includes(tipo)) errores.push(`${ref}: tipo de gráfica inválido "${tipo}"`)
    if (!Array.isArray(etiquetas) || !etiquetas.length) errores.push(`${ref}: la gráfica no tiene etiquetas`)
    else if (!Array.isArray(series) || !series.length) errores.push(`${ref}: la gráfica no tiene series`)
    else if (series.some(s => s.valores?.length !== etiquetas.length || s.valores.some(v => typeof v !== 'number'))) {
      errores.push(`${ref}: cada serie de la gráfica debe tener ${etiquetas.length} valores numéricos`)
    }
  }

  for (const letra of Object.keys(q.explicacionOpciones ?? {})) {
    if (!letras.includes(letra)) errores.push(`${ref}: explicacionOpciones tiene la letra "${letra}", que no es una opción`)
    if (letra === q.respuestaCorrecta) errores.push(`${ref}: explicacionOpciones explica la respuesta correcta "${letra}" como incorrecta`)
  }

  // Habilidad (src/data/habilidades.js)
  const habilidad = getHabilidad(habilidadDe(q.id))
  if (!habilidad) errores.push(`${ref}: no tiene habilidad asignada en src/data/habilidades.js`)
  else if (habilidad.prueba !== q.prueba) errores.push(`${ref}: su habilidad es de ${habilidad.prueba}, no de ${q.prueba}`)
}

// Cada id de habilidades.js debe existir y aparecer una sola vez
const idsBanco = new Set(questions.map(q => q.id))
const idsVistos = new Set()
for (const [clave, h] of Object.entries(HABILIDADES)) {
  for (const id of h.ids) {
    if (!idsBanco.has(id)) errores.push(`habilidades.js: "${clave}" incluye el id ${id}, que no existe en el banco`)
    if (idsVistos.has(id)) errores.push(`habilidades.js: el id ${id} está en más de una habilidad`)
    idsVistos.add(id)
  }
}

if (questions.length < MINIMO_PREGUNTAS) {
  errores.push(`El banco tiene ${questions.length} preguntas; el mínimo es ${MINIMO_PREGUNTAS}`)
}

// Resumen por prueba
const cupo = Math.floor(PREGUNTAS_POR_SIMULACRO / Object.keys(PRUEBAS).length)
console.log(`Banco de preguntas: ${questions.length} en total\n`)
for (const prueba of Object.keys(PRUEBAS)) {
  const delaPrueba = questions.filter(q => q.prueba === prueba)
  const porDif = DIFICULTADES.map(d => `${d}: ${delaPrueba.filter(q => q.dificultad === d).length}`).join(', ')
  console.log(`  ${prueba.padEnd(24)} ${String(delaPrueba.length).padStart(3)}  (${porDif})`)
  if (delaPrueba.length < cupo) errores.push(`${prueba}: tiene menos de ${cupo} preguntas`)
}

if (errores.length) {
  console.error(`\n✗ Se encontraron ${errores.length} problema(s):`)
  errores.forEach(e => console.error(`  - ${e}`))
  process.exit(1)
}
console.log('\n✓ Todas las preguntas son válidas.')
