// logros.js — Logros y racha de práctica, calculados a partir del historial.
// No guarda nada nuevo: todo sale de los intentos que ya están en el navegador.

const DIA_MS = 24 * 60 * 60 * 1000

// Fecha local (AAAA-MM-DD) para agrupar los intentos por día
export function diaLocal(fecha) {
  const d = new Date(fecha)
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mm}-${dd}`
}

function diasEntre(a, b) {
  return Math.round((new Date(`${b}T00:00:00`) - new Date(`${a}T00:00:00`)) / DIA_MS)
}

// Racha actual (días seguidos hasta hoy o ayer) y la mejor racha
export function calcularRacha(historial, hoy = new Date()) {
  const dias = [...new Set(historial.map(i => diaLocal(i.fecha)))].sort()
  if (!dias.length) return { actual: 0, mejor: 0, diasPracticados: 0 }

  let mejor = 1
  let seguidos = 1
  for (let i = 1; i < dias.length; i++) {
    seguidos = diasEntre(dias[i - 1], dias[i]) === 1 ? seguidos + 1 : 1
    mejor = Math.max(mejor, seguidos)
  }

  // La racha sigue viva si el último día practicado fue hoy o ayer
  const desdeUltimo = diasEntre(dias[dias.length - 1], diaLocal(hoy))
  const actual = desdeUltimo <= 1 ? seguidos : 0
  return { actual, mejor, diasPracticados: dias.length }
}

const totalRespondidas = h => h.reduce((s, i) => s + (i.total ?? 0), 0)
const pruebasConAciertoAlto = h => {
  const pruebas = new Set()
  for (const i of h) {
    for (const [p, s] of Object.entries(i.porPrueba ?? {})) {
      if (s.total >= 2 && s.correctas === s.total) pruebas.add(p)
    }
  }
  return pruebas.size
}

// Cada logro sabe calcular su avance (0 a meta) a partir del historial
export const LOGROS = [
  { clave: 'primer-paso',   icono: '🚀', titulo: 'Primer paso',        desc: 'Termina tu primer simulacro.',                 meta: 1,   avance: h => h.length },
  { clave: 'constante',     icono: '📅', titulo: 'Constante',          desc: 'Termina 10 simulacros.',                       meta: 10,  avance: h => h.length },
  { clave: 'incansable',    icono: '🏋️', titulo: 'Incansable',         desc: 'Termina 30 simulacros.',                       meta: 30,  avance: h => h.length },
  { clave: 'cien',          icono: '💯', titulo: 'Cien preguntas',     desc: 'Responde 100 preguntas en total.',             meta: 100, avance: totalRespondidas },
  { clave: 'quinientas',    icono: '📚', titulo: 'Maratón',            desc: 'Responde 500 preguntas en total.',             meta: 500, avance: totalRespondidas },
  { clave: 'aprobado',      icono: '✅', titulo: 'Buen nivel',         desc: 'Obtén 70 % o más en un simulacro.',            meta: 1,   avance: h => h.filter(i => i.porcentaje >= 70).length },
  { clave: 'perfecto',      icono: '🏆', titulo: 'Perfecto',           desc: 'Obtén 100 % en un simulacro.',                 meta: 1,   avance: h => h.filter(i => i.porcentaje === 100).length },
  { clave: 'examen',        icono: '📝', titulo: 'Como en el ICFES',   desc: 'Termina 3 simulacros en modo examen.',         meta: 3,   avance: h => h.filter(i => i.modo === 'examen').length },
  { clave: 'trescientos',   icono: '🎯', titulo: 'Meta 300',           desc: 'Alcanza 300 o más de puntaje global estimado.', meta: 1,  avance: h => h.filter(i => (i.global ?? 0) >= 300).length },
  { clave: 'todas',         icono: '🌈', titulo: 'Dominio total',      desc: 'Acierta todo en las 5 pruebas (mín. 2 preguntas cada una).', meta: 5, avance: pruebasConAciertoAlto },
  { clave: 'racha-3',       icono: '🔥', titulo: 'En racha',           desc: 'Practica 3 días seguidos.',                    meta: 3,   avance: h => calcularRacha(h).mejor },
  { clave: 'racha-7',       icono: '⚡', titulo: 'Semana completa',    desc: 'Practica 7 días seguidos.',                    meta: 7,   avance: h => calcularRacha(h).mejor },
]

export function evaluarLogros(historial) {
  return LOGROS.map(({ avance, ...l }) => {
    const valor = Math.min(avance(historial), l.meta)
    return { ...l, valor, obtenido: valor >= l.meta }
  })
}
