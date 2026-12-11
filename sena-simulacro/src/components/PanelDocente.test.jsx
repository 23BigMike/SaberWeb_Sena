import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import { crearSupabaseFalso } from '../test/supabaseFalso.js'
import { resumirGrupo, resultadosACsv } from '../utils/resumenGrupo.js'

let cliente
vi.mock('../utils/conexion.js', () => ({
  HAY_SUPABASE: true,
  obtenerSupabase: async () => cliente,
}))

const { default: PanelDocente } = await import('./PanelDocente.jsx')

const fila = (estudiante, porcentaje, extra = {}) => ({
  id: `${estudiante}-${porcentaje}-${Math.random()}`,
  estudiante, porcentaje, total: 10, correctas: porcentaje / 10, puntaje_global: null, modo: 'estudio',
  creado_en: '2026-12-01T15:00:00Z',
  por_prueba: { 'Matemáticas': { correctas: porcentaje / 10, total: 10 } },
  por_habilidad: { 'mat-resolver': { correctas: porcentaje / 10, total: 10 } },
  ...extra,
})

describe('Resumen del grupo', () => {
  const filas = [fila('Ana', 80, { puntaje_global: 400 }), fila('ana ', 60), fila('Beto', 30)]

  it('agrupa por estudiante (sin importar mayúsculas) y calcula promedios', () => {
    const r = resumirGrupo(filas)
    expect(r.simulacros).toBe(3)
    expect(r.estudiantes.map(e => [e.nombre, e.intentos, e.promedio, e.mejor])).toEqual([
      ['Ana', 2, 70, 80],
      ['Beto', 1, 30, 30],
    ])
    expect(r.estudiantes[0].mejorGlobal).toBe(400)
    expect(r.promedio).toBe(57)
    expect(r.promedioGlobal).toBe(400)
    expect(r.porPrueba['Matemáticas']).toEqual({ correctas: 17, total: 30 })
  })

  it('el CSV usa punto y coma y protege contra fórmulas de Excel', () => {
    const csv = resultadosACsv([fila('=HYPERLINK("x")', 50)])
    const [encabezado, datos] = csv.replace('﻿', '').split('\r\n')
    expect(encabezado.split(';')[1]).toBe('Estudiante')
    expect(datos).toContain(`"'=HYPERLINK(""x"")"`)
  })
})

describe('Panel docente', () => {
  it('sin sesión muestra el inicio de sesión y traduce los errores', async () => {
    cliente = crearSupabaseFalso()
    render(<PanelDocente onVolver={() => {}} />)

    fireEvent.change(await screen.findByLabelText('Correo'), { target: { value: 'profe@colegio.edu.co' } })
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: 'secreto123' } })
    fireEvent.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(await screen.findByText('Correo o contraseña incorrectos.')).toBeInTheDocument()
  })

  it('al crear cuenta pide confirmar el correo', async () => {
    cliente = crearSupabaseFalso()
    render(<PanelDocente onVolver={() => {}} />)

    fireEvent.click(await screen.findByRole('tab', { name: 'Crear cuenta' }))
    fireEvent.change(screen.getByLabelText('Correo'), { target: { value: 'profe@colegio.edu.co' } })
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: 'secreto123' } })
    fireEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))

    expect(await screen.findByText(/Te enviamos un correo a profe@colegio.edu.co/)).toBeInTheDocument()
    expect(cliente.auth.signUp).toHaveBeenCalledWith(expect.objectContaining({
      options: { emailRedirectTo: expect.stringMatching(/\?docente$/) },
    }))
  })

  it('con sesión muestra los grupos, el código y los resultados', async () => {
    cliente = crearSupabaseFalso({
      sesion: { user: { email: 'profe@colegio.edu.co' } },
      tablas: {
        grupos: { data: [{ id: 'g1', nombre: '11-A', codigo: 'K7M2QX', creado_en: '2026-12-01T00:00:00Z' }], error: null },
        resultados: { data: [fila('Ana', 80), fila('Beto', 40)], error: null },
      },
    })
    render(<PanelDocente onVolver={() => {}} />)

    expect(await screen.findByText('K7M2QX')).toBeInTheDocument()
    expect(screen.getByText(/profe@colegio.edu.co/)).toBeInTheDocument()
    expect(await screen.findByText('Estudiantes', { selector: 'h3' })).toBeInTheDocument()

    const tabla = screen.getByRole('table')
    expect(within(tabla).getByRole('rowheader', { name: 'Ana' })).toBeInTheDocument()
    expect(within(tabla).getByRole('rowheader', { name: 'Beto' })).toBeInTheDocument()
    expect(screen.getByText('Promedio de aciertos').parentElement).toHaveTextContent('60%')
  })
})
