// habilidades.js — Habilidades (competencias) que evalúa cada prueba y a cuál
// pertenece cada pregunta del banco. Se usa para mostrar "Habilidades a reforzar".
//
// Para Lectura Crítica, Matemáticas y Sociales se usan las competencias que
// describe la guía del ICFES. En Ciencias e Inglés se agrupan por tema, que es
// más claro para el estudiante a la hora de saber qué repasar.
//
// Al agregar una pregunta nueva, añade su id en la habilidad que corresponda
// (`npm run validar` avisa si falta alguna). Las preguntas del banco de repaso
// (src/data/banco/repaso.js) traen su habilidad en el campo `habilidad` y se
// añaden solas al final de este archivo.

import bancoRepaso from './banco/repaso.js'

export const HABILIDADES = {
  'lc-contenido': {
    prueba: 'Lectura Crítica',
    nombre: 'Comprender lo que dice el texto',
    consejo: 'Relee el fragmento exacto que menciona la pregunta y fíjate en el significado de las palabras según el contexto.',
    ids: [3, 103, 104, 106, 114, 119, 127, 129, 134, 136],
  },
  'lc-estructura': {
    prueba: 'Lectura Crítica',
    nombre: 'Entender la estructura y el sentido global',
    consejo: 'Identifica la tesis y la función de cada párrafo; resume el texto en una frase antes de mirar las opciones.',
    ids: [2, 101, 107, 108, 109, 115, 117, 118, 120, 124, 125, 126, 137],
  },
  'lc-evaluar': {
    prueba: 'Lectura Crítica',
    nombre: 'Reflexionar y evaluar textos',
    consejo: 'Pregúntate qué intención tiene el autor, qué pruebas usa y qué afirmación se puede sostener solo con lo que dice el texto.',
    ids: [1, 102, 105, 110, 111, 112, 113, 116, 121, 122, 123, 128, 130, 131, 132, 133, 135],
  },

  'mat-interpretar': {
    prueba: 'Matemáticas',
    nombre: 'Interpretar tablas, gráficas y datos',
    consejo: 'Lee primero el título, los ejes y las unidades. Anota los valores que necesitas antes de calcular.',
    ids: [6, 208, 219, 220, 222, 223, 231, 237],
  },
  'mat-resolver': {
    prueba: 'Matemáticas',
    nombre: 'Plantear y resolver problemas',
    consejo: 'Escribe los datos, decide la operación y comprueba si el resultado tiene sentido (por ejemplo, un porcentaje mayor a 100 %).',
    ids: [4, 201, 202, 203, 204, 205, 206, 207, 209, 210, 212, 213, 214, 215, 217, 218, 224, 226, 227, 228, 229, 230, 233, 234, 235, 236],
  },
  'mat-argumentar': {
    prueba: 'Matemáticas',
    nombre: 'Argumentar y validar procedimientos',
    consejo: 'Revisa cada paso del razonamiento propuesto y busca un contraejemplo para descartar afirmaciones.',
    ids: [5, 211, 216, 221, 225, 232],
  },

  'soc-conocimientos': {
    prueba: 'Sociales y Ciudadanas',
    nombre: 'Constitución, Estado, historia y geografía',
    consejo: 'Repasa los mecanismos de participación y de protección de derechos, las ramas del poder y los organismos de control.',
    ids: [9, 301, 302, 303, 304, 306, 307, 308, 310, 312, 314, 315, 316, 320, 321, 322, 323, 325, 326, 328, 329, 331, 332, 334, 336, 337],
  },
  'soc-perspectivas': {
    prueba: 'Sociales y Ciudadanas',
    nombre: 'Analizar fuentes y perspectivas',
    consejo: 'Identifica quién habla, qué intereses tiene y en qué contexto se produjo cada fuente.',
    ids: [7, 8, 305, 309, 313, 319, 324, 327, 330],
  },
  'soc-sistemico': {
    prueba: 'Sociales y Ciudadanas',
    nombre: 'Pensamiento reflexivo y sistémico',
    consejo: 'Piensa en las consecuencias de una decisión en varias dimensiones: económica, social, ambiental y política.',
    ids: [311, 317, 318, 333, 335],
  },

  'cn-biologia': {
    prueba: 'Ciencias Naturales',
    nombre: 'Biología: seres vivos y ecosistemas',
    consejo: 'Repasa célula, genética, sistemas del cuerpo humano y relaciones entre especies.',
    ids: [12, 401, 403, 404, 412, 413, 414, 415, 419, 428, 429, 430, 431, 437],
  },
  'cn-fisica': {
    prueba: 'Ciencias Naturales',
    nombre: 'Física: movimiento, energía y electricidad',
    consejo: 'Repasa las leyes de Newton, la conservación de la energía, la ley de Ohm y las unidades de medida.',
    ids: [10, 405, 406, 407, 408, 417, 424, 425, 433, 434],
  },
  'cn-quimica': {
    prueba: 'Ciencias Naturales',
    nombre: 'Química: materia y reacciones',
    consejo: 'Repasa mezclas y compuestos, la tabla periódica, el balanceo de ecuaciones y la solubilidad.',
    ids: [409, 410, 411, 421, 422, 423, 435, 436],
  },
  'cn-indagacion': {
    prueba: 'Ciencias Naturales',
    nombre: 'Indagación: experimentos y datos',
    consejo: 'Identifica la variable que cambia, la que se mide y las que se deben mantener iguales en un experimento.',
    ids: [11, 402, 416, 420, 432],
  },
  'cn-sociedad': {
    prueba: 'Ciencias Naturales',
    nombre: 'Ciencia, tecnología y sociedad',
    consejo: 'Relaciona los conceptos científicos con problemas reales como el cambio climático o el uso de la energía.',
    ids: [418, 426, 427],
  },

  'ing-vocabulario': {
    prueba: 'Inglés',
    nombre: 'Avisos y vocabulario',
    consejo: 'Practica avisos públicos y vocabulario cotidiano; cuidado con los falsos cognados (library ≠ librería).',
    ids: [13, 14, 501, 502, 503, 504, 505, 518, 519, 520, 521],
  },
  'ing-conversacion': {
    prueba: 'Inglés',
    nombre: 'Conversaciones cortas',
    consejo: 'Lee la frase completa e imagina la situación: ¿es una pregunta, una invitación, una disculpa?',
    ids: [15, 506, 507, 508, 522, 523, 524],
  },
  'ing-gramatica': {
    prueba: 'Inglés',
    nombre: 'Gramática en contexto',
    consejo: 'Busca pistas de tiempo (yesterday, since, last week) y repasa comparativos y condicionales.',
    ids: [509, 510, 511, 512, 525, 526, 527, 528],
  },
  'ing-lectura': {
    prueba: 'Inglés',
    nombre: 'Comprensión de lectura',
    consejo: 'Lee primero la pregunta y luego busca en el texto la frase que la responde.',
    ids: [16, 513, 514, 515, 516, 517, 529, 530, 531, 532, 533, 534, 535, 536],
  },
}

// Preguntas del banco de repaso: cada una indica su habilidad
for (const q of bancoRepaso) HABILIDADES[q.habilidad]?.ids.push(q.id)

// id de pregunta -> clave de habilidad
const HABILIDAD_POR_PREGUNTA = {}
for (const [clave, h] of Object.entries(HABILIDADES)) {
  for (const id of h.ids) HABILIDAD_POR_PREGUNTA[id] = clave
}

export function habilidadDe(preguntaId) {
  return HABILIDAD_POR_PREGUNTA[preguntaId] ?? null
}

export function getHabilidad(clave) {
  return HABILIDADES[clave] ?? null
}

// Suma aciertos por habilidad a partir de las respuestas de un intento
export function aciertosPorHabilidad(respuestas) {
  const resultado = {}
  for (const r of respuestas) {
    const clave = r.habilidad ?? habilidadDe(r.preguntaId)
    if (!clave) continue
    resultado[clave] ??= { correctas: 0, total: 0 }
    resultado[clave].total += 1
    if (r.correcta) resultado[clave].correctas += 1
  }
  return resultado
}

// Habilidades ordenadas de la más débil a la más fuerte.
// minimo: cuántas preguntas respondidas se necesitan para opinar sobre una habilidad.
export function habilidadesAReforzar(porHabilidad, { minimo = 1, limite = 3, umbral = 70 } = {}) {
  return Object.entries(porHabilidad)
    .filter(([clave, s]) => HABILIDADES[clave] && s.total >= minimo)
    .map(([clave, s]) => ({ clave, ...HABILIDADES[clave], ...s, porcentaje: Math.round((s.correctas / s.total) * 100) }))
    .filter(h => h.porcentaje < umbral)
    .sort((a, b) => a.porcentaje - b.porcentaje || b.total - a.total)
    .slice(0, limite)
}
