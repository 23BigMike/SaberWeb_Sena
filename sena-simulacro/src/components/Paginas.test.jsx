import { describe, it, expect, beforeAll } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import App from '../App.jsx'
import BancoPreguntas from './BancoPreguntas.jsx'
import questions from '../data/questions.js'
import { AUTOR } from '../data/autor.js'

beforeAll(() => {
  window.matchMedia ??= () => ({ matches: false, addEventListener() {}, removeEventListener() {} })
})

describe('créditos del autor', () => {
  it('el pie de página muestra el nombre del autor', () => {
    render(<App />)
    const pie = screen.getByRole('contentinfo')
    expect(within(pie).getByText(AUTOR.nombre)).toBeInTheDocument()
  })

  it('la página "Acerca del proyecto" muestra al autor', async () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('button', { name: 'Acerca del proyecto' })[0])
    expect(await screen.findByRole('heading', { name: 'Autor del proyecto' })).toBeInTheDocument()
    expect(screen.getAllByText(AUTOR.nombre).length).toBeGreaterThan(1)
  })
})

describe('banco de preguntas', () => {
  it('se abre desde la barra superior', async () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('button', { name: 'Banco de preguntas' })[0])
    expect(await screen.findByRole('heading', { name: /Banco de preguntas/ })).toBeInTheDocument()
  })

  it('filtra, pagina y muestra la explicación', () => {
    render(<BancoPreguntas onVolver={() => {}} />)
    expect(screen.getByText(String(questions.length))).toBeInTheDocument()
    expect(screen.getByText(/Página 1 de/)).toBeInTheDocument()

    fireEvent.change(screen.getByLabelText('Prueba'), { target: { value: 'Matemáticas' } })
    const total = questions.filter(q => q.prueba === 'Matemáticas').length
    expect(screen.getByText(String(total))).toBeInTheDocument()

    const primera = screen.getAllByRole('button', { expanded: false })[0]
    fireEvent.click(primera)
    expect(screen.getByText('Explicación:')).toBeInTheDocument()
  })

  it('avisa cuando no hay resultados', () => {
    render(<BancoPreguntas onVolver={() => {}} />)
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'zzzpalabraquenoexiste' } })
    expect(screen.getByText(/No hay preguntas con esos filtros/)).toBeInTheDocument()
  })
})
