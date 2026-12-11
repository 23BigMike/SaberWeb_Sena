import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Recursos from './Recursos.jsx'
import questions from '../data/questions.js'

describe('Recursos (tablas y gráficas)', () => {
  const conRecursos = questions.filter(q => q.tabla || q.grafica)

  it('el banco incluye preguntas con tablas y con gráficas', () => {
    expect(questions.some(q => q.tabla)).toBe(true)
    expect(questions.some(q => q.grafica)).toBe(true)
  })

  it.each(conRecursos.map(q => [q.id, q]))('la pregunta %i se dibuja sin errores', (_, q) => {
    const { container } = render(<Recursos pregunta={q} />)
    if (q.tabla) expect(container.querySelectorAll('tbody tr')).toHaveLength(q.tabla.filas.length)
    if (q.grafica) {
      const svg = screen.getByRole('img')
      // La descripción para lectores de pantalla incluye los datos
      expect(svg.getAttribute('aria-label')).toContain(q.grafica.etiquetas[0])
      expect(container.innerHTML).not.toContain('NaN')
    }
  })
})
