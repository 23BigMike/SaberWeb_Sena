// resumenGrupo.js — Cálculos del panel docente a partir de los resultados de un grupo.
import { PRUEBAS } from '../data/pruebas.js'

const promedio = (valores) => valores.length ? Math.round(valores.reduce((a, b) => a + b, 0) / valores.length) : null

function sumar(destino, origen) {
  for (const [clave, s] of Object.entries(origen ?? {})) {
    if (!s || typeof s.total !== 'number') continue
    destino[clave] ??= { correctas: 0, total: 0 }
    destino[clave].correctas += s.correctas ?? 0
    destino[clave].total += s.total
  }
}

// resultados: filas de la tabla "resultados", de la más reciente a la más antigua
export function resumirGrupo(resultados) {
  const porEstudiante = new Map()
  const porPrueba = {}
  const porHabilidad = {}

  for (const r of resultados) {
    const clave = r.estudiante.trim().toLocaleLowerCase('es')
    if (!porEstudiante.has(clave)) porEstudiante.set(clave, { nombre: r.estudiante, resultados: [] })
    porEstudiante.get(clave).resultados.push(r)
    sumar(porPrueba, r.por_prueba)
    sumar(porHabilidad, r.por_habilidad)
  }

  const estudiantes = [...porEstudiante.values()].map(({ nombre, resultados: rs }) => {
    const globales = rs.map(r => r.puntaje_global).filter(g => typeof g === 'number')
    return {
      nombre,
      intentos: rs.length,
      ultimo: rs[0],
      mejor: Math.max(...rs.map(r => r.porcentaje)),
      promedio: promedio(rs.map(r => r.porcentaje)),
      mejorGlobal: globales.length ? Math.max(...globales) : null,
    }
  }).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))

  return {
    simulacros: resultados.length,
    estudiantes,
    promedio: promedio(resultados.map(r => r.porcentaje)),
    promedioGlobal: promedio(resultados.map(r => r.puntaje_global).filter(g => typeof g === 'number')),
    porPrueba,
    porHabilidad,
  }
}

// CSV para abrir en Excel (separado por punto y coma, como lo usa Excel en español)
export function resultadosACsv(resultados) {
  const pruebas = Object.keys(PRUEBAS)
  const celda = (v) => {
    const texto = v === null || v === undefined ? '' : String(v)
    // Evita que Excel interprete el texto como fórmula
    const seguro = /^[=+\-@]/.test(texto) ? `'${texto}` : texto
    return /[;"\n]/.test(seguro) ? `"${seguro.replace(/"/g, '""')}"` : seguro
  }
  const encabezados = ['Fecha', 'Estudiante', 'Modo', 'Correctas', 'Total', 'Porcentaje', 'Puntaje global (0-500)', ...pruebas.map(p => `${p} (%)`)]
  const filas = resultados.map(r => [
    new Date(r.creado_en).toLocaleString('es-CO'),
    r.estudiante,
    r.modo === 'examen' ? 'Examen' : 'Estudio',
    r.correctas,
    r.total,
    r.porcentaje,
    r.puntaje_global,
    ...pruebas.map(p => {
      const s = r.por_prueba?.[p]
      return s?.total ? Math.round((s.correctas / s.total) * 100) : ''
    }),
  ])
  return '﻿' + [encabezados, ...filas].map(f => f.map(celda).join(';')).join('\r\n')
}
