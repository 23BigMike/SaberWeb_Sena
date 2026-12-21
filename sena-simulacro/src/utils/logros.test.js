import { describe, it, expect } from 'vitest'
import { calcularRacha, evaluarLogros, diaLocal } from './logros.js'

const intento = (fecha, extra = {}) => ({
  fecha: new Date(fecha).toISOString(), total: 10, correctas: 5, porcentaje: 50, porPrueba: {}, ...extra,
})

describe('calcularRacha', () => {
  it('sin historial no hay racha', () => {
    expect(calcularRacha([])).toEqual({ actual: 0, mejor: 0, diasPracticados: 0 })
  })

  it('cuenta los días seguidos hasta hoy y la mejor racha', () => {
    const h = [
      intento('2026-12-01T10:00'), intento('2026-12-02T10:00'), intento('2026-12-03T10:00'), // 3 seguidos
      intento('2026-12-10T10:00'), intento('2026-12-11T09:00'), intento('2026-12-11T18:00'), // 2 seguidos (mismo día dos veces)
    ]
    const r = calcularRacha(h, new Date('2026-12-12T08:00'))
    expect(r).toEqual({ actual: 2, mejor: 3, diasPracticados: 5 })
  })

  it('la racha actual se pierde si pasó más de un día', () => {
    const h = [intento('2026-12-01T10:00'), intento('2026-12-02T10:00')]
    expect(calcularRacha(h, new Date('2026-12-05T10:00')).actual).toBe(0)
  })

  it('agrupa por día local', () => {
    expect(diaLocal(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05')
  })
})

describe('evaluarLogros', () => {
  it('sin historial ningún logro está obtenido', () => {
    expect(evaluarLogros([]).every(l => !l.obtenido && l.valor === 0)).toBe(true)
  })

  it('desbloquea el primer paso, el 100 % y el modo examen', () => {
    const h = [intento('2026-12-01', { porcentaje: 100, correctas: 10, modo: 'examen', global: 500 })]
    const obtenidos = evaluarLogros(h).filter(l => l.obtenido).map(l => l.clave)
    expect(obtenidos).toEqual(expect.arrayContaining(['primer-paso', 'perfecto', 'aprobado', 'trescientos']))
    expect(obtenidos).not.toContain('examen') // necesita 3
  })

  it('el avance nunca pasa de la meta', () => {
    const h = Array.from({ length: 40 }, (_, i) => intento(`2026-11-${String((i % 28) + 1).padStart(2, '0')}`))
    const constante = evaluarLogros(h).find(l => l.clave === 'constante')
    expect(constante.valor).toBe(10)
    expect(constante.obtenido).toBe(true)
  })
})
