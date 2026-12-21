// pruebas.js - Configuración única de cada prueba (color, icono)
// Todos los componentes toman de aquí los colores para que sean consistentes.

export const PRUEBAS = {
  'Lectura Crítica':       { icono: '📚', color: '#e74c3c', bg: 'rgba(231,76,60,.12)' },
  'Matemáticas':           { icono: '🔢', color: '#8e44ad', bg: 'rgba(142,68,173,.12)' },
  'Sociales y Ciudadanas': { icono: '🌍', color: '#16a085', bg: 'rgba(22,160,133,.12)' },
  'Ciencias Naturales':    { icono: '🔬', color: '#27ae60', bg: 'rgba(39,174,96,.12)' },
  'Inglés':                { icono: '🇬🇧', color: '#2980b9', bg: 'rgba(41,128,185,.12)' },
}

const PRUEBA_DEFAULT = { icono: '📌', color: '#64748b', bg: '#f1f5f9' }

export function getPrueba(nombre) {
  return PRUEBAS[nombre] || PRUEBA_DEFAULT
}

// Configuración general del simulacro
export const TIEMPO_POR_PREGUNTA = 60
export const PREGUNTAS_POR_SIMULACRO = 10

// Opciones de práctica que puede elegir el estudiante
export const CANTIDADES = [10, 20, 30, 50]

// Simulacro completo tipo ICFES: 10 preguntas de cada prueba, modo examen
// y un solo reloj de 50 minutos para todo el simulacro (60 s en promedio por pregunta).
export const CONFIG_COMPLETO = {
  pruebas: Object.keys(PRUEBAS),
  dificultad: 'Todas',
  cantidad: 50,
  conTiempo: false,
  tiempoTotal: 50 * 60,
  modo: 'examen',
}

export const DIFICULTADES = ['Todas', 'Baja', 'Media', 'Alta']

// Modo estudio: explicación después de cada pregunta.
// Modo examen: como el ICFES, las respuestas y explicaciones se ven al final.
export const MODOS = {
  estudio: { nombre: 'Estudio', icono: '💡', descripcion: 'Ves la explicación después de cada pregunta.' },
  examen:  { nombre: 'Examen',  icono: '📝', descripcion: 'Como el ICFES: las respuestas se ven al final.' },
}

// Simulacro estándar: todas las pruebas, todas las dificultades, 10 preguntas con tiempo
export const CONFIG_ESTANDAR = {
  pruebas: Object.keys(PRUEBAS),
  dificultad: 'Todas',
  cantidad: PREGUNTAS_POR_SIMULACRO,
  conTiempo: true,
  modo: 'estudio',
}

export function esConfigEstandar(c) {
  return c.dificultad === 'Todas' &&
    c.cantidad === CONFIG_ESTANDAR.cantidad &&
    c.conTiempo && (c.modo ?? 'estudio') === 'estudio' &&
    c.pruebas.length === CONFIG_ESTANDAR.pruebas.length
}
